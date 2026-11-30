import type { SupabaseClient } from "@supabase/supabase-js";
import {
  createSupabaseServerClient,
  getSupabaseConfigStatus,
  SupabaseConfigurationError,
  type BookingStatus,
  type Database,
  type SupabaseConfigStatus,
} from "./server";
import { generateReservationId } from "../utils/reservationId";
import type { ValidatedReservationRequest } from "../validations/reservationSchema";

export class IdempotencyConflictError extends Error {
  constructor() {
    super(
      "Idempotency key was already used for a different reservation payload."
    );
    this.name = "IdempotencyConflictError";
  }
}

export class SupabaseDatabaseError extends Error {
  public readonly errorCode?: string;

  constructor(message: string, errorCode?: string) {
    super(message);
    this.name = "SupabaseDatabaseError";
    this.errorCode = errorCode;
  }
}

export class SupabaseTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseTimeoutError";
  }
}

export interface PersistedReservationOutput {
  reservationId: string;
  status: "Pending" | "Confirmed" | "Cancelled" | "Completed";
  deduplicated: boolean;
}

export interface SupabaseReservationDeps {
  client?: SupabaseClient<Database>;
  now?: () => Date;
  generateId?: (now?: Date) => string;
}

export interface SupabaseHealthResult {
  ok: boolean;
  status:
    | "ready"
    | "not_configured"
    | "invalid_configuration"
    | "unreachable"
    | "schema_error";
  connectivity:
    | "connected"
    | "not_configured"
    | "invalid_configuration"
    | "unreachable"
    | "schema_missing";
  configuration: SupabaseConfigStatus;
}

function toDisplayStatus(
  dbStatus: BookingStatus
): "Pending" | "Confirmed" | "Cancelled" | "Completed" {
  switch (dbStatus) {
    case "confirmed":
      return "Confirmed";
    case "cancelled":
      return "Cancelled";
    case "completed":
      return "Completed";
    case "pending":
    default:
      return "Pending";
  }
}

/**
 * Inserts a validated reservation into PostgreSQL with atomic UNIQUE(idempotency_key)
 * deduplication across restarts and multiple instances.
 */
export async function createOrRecoverReservation(
  input: ValidatedReservationRequest,
  payloadHash: string,
  deps?: SupabaseReservationDeps
): Promise<PersistedReservationOutput> {
  const client = deps?.client ?? createSupabaseServerClient();
  const now = deps?.now ? deps.now() : new Date();
  const makeId = deps?.generateId ?? generateReservationId;

  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const reservationId = makeId(now);

    const { data, error } = await client
      .from("reservations")
      .insert({
        reservation_id: reservationId,
        location_id: input.locationId,
        reservation_date: input.date,
        preferred_time: input.time,
        number_of_guests: input.guests,
        customer_name: input.customerName,
        mobile_number: input.phone,
        email_address: input.email ? input.email : null,
        special_requests: input.specialRequests ? input.specialRequests : null,
        booking_status: "pending",
        idempotency_key: input.idempotencyKey,
        payload_hash: payloadHash,
      })
      .select("reservation_id, booking_status")
      .single();

    if (!error && data) {
      return {
        reservationId: data.reservation_id,
        status: toDisplayStatus(data.booking_status),
        deduplicated: false,
      };
    }

    // Handle PostgreSQL unique violation (23505) on idempotency_key or reservation_id
    if (error?.code === "23505") {
      const { data: existing, error: lookupError } = await client
        .from("reservations")
        .select("reservation_id, booking_status, payload_hash")
        .eq("idempotency_key", input.idempotencyKey)
        .maybeSingle();

      if (lookupError) {
        throw new SupabaseDatabaseError(
          "Failed to verify existing reservation idempotency record.",
          lookupError.code
        );
      }

      if (existing) {
        if (existing.payload_hash !== payloadHash) {
          throw new IdempotencyConflictError();
        }
        return {
          reservationId: existing.reservation_id,
          status: toDisplayStatus(existing.booking_status),
          deduplicated: true,
        };
      }

      // Collision was on reservation_id; retry with a new reference ID
      if (attempt < maxAttempts) {
        continue;
      }
    }

    throw new SupabaseDatabaseError(
      "Failed to insert reservation into Supabase.",
      error?.code
    );
  }

  throw new SupabaseDatabaseError(
    "Exhausted retries generating unique reservation reference."
  );
}

/**
 * Verifies real Supabase connectivity with a safe read-only head query
 * on public.reservations (returns zero customer rows and exposes no secrets).
 */
export async function checkSupabaseHealth(options?: {
  env?: NodeJS.ProcessEnv;
  client?: SupabaseClient<Database>;
  timeoutMs?: number;
}): Promise<SupabaseHealthResult> {
  const env = options?.env ?? process.env;
  const configuration = getSupabaseConfigStatus(env);

  if (!configuration.configured && !options?.client) {
    return {
      ok: false,
      status: "not_configured",
      connectivity: "not_configured",
      configuration,
    };
  }

  if (
    (!configuration.urlValid || !configuration.secretKeyConfigured) &&
    !options?.client
  ) {
    return {
      ok: false,
      status: "invalid_configuration",
      connectivity: "invalid_configuration",
      configuration,
    };
  }

  let client: SupabaseClient<Database>;
  try {
    client = options?.client ?? createSupabaseServerClient(env);
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) {
      return {
        ok: false,
        status: "invalid_configuration",
        connectivity: "invalid_configuration",
        configuration,
      };
    }
    return {
      ok: false,
      status: "unreachable",
      connectivity: "unreachable",
      configuration,
    };
  }

  const timeoutMs = options?.timeoutMs ?? 5_000;
  let timer: ReturnType<typeof setTimeout> | undefined;

  try {
    const queryPromise = client
      .from("reservations")
      .select("id", { count: "exact", head: true });

    const timeoutPromise = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new SupabaseTimeoutError("Health query timed out")),
        timeoutMs
      );
    });

    const { error } = await Promise.race([queryPromise, timeoutPromise]);

    if (error) {
      const missingTable =
        error.code === "42P01" ||
        error.code === "PGRST205" ||
        error.message?.toLowerCase().includes("does not exist");

      if (missingTable) {
        return {
          ok: false,
          status: "schema_error",
          connectivity: "schema_missing",
          configuration,
        };
      }

      return {
        ok: false,
        status: "unreachable",
        connectivity: "unreachable",
        configuration,
      };
    }

    return {
      ok: true,
      status: "ready",
      connectivity: "connected",
      configuration,
    };
  } catch {
    return {
      ok: false,
      status: "unreachable",
      connectivity: "unreachable",
      configuration,
    };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
