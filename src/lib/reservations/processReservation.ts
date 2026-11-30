import { timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import {
  createOrRecoverReservation,
  IdempotencyConflictError,
  SupabaseDatabaseError,
  type PersistedReservationOutput,
} from "../supabase/reservations";
import {
  SupabaseConfigurationError,
  type Database,
} from "../supabase/server";
import { checkRateLimit, extractClientIp } from "../security/rateLimit";
import { hashReservationPayload } from "../utils/reservationId";
import {
  createReservationRequestSchema,
  type ValidatedReservationRequest,
} from "../validations/reservationSchema";

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const GENERIC_SUBMISSION_FAILURE =
  "Unable to submit your reservation enquiry. Please try again.";

export interface ReservationHandlerDeps {
  now?: () => Date;
  supabaseClient?: SupabaseClient<Database>;
  persistReservation?: (
    input: ValidatedReservationRequest,
    payloadHash: string
  ) => Promise<PersistedReservationOutput>;
  skipRateLimit?: boolean;
}

function safeSecretMatches(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function isAllowedSameOriginBrowserRequest(request: Request): boolean {
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite !== "same-origin") {
    return false;
  }

  const originHeader = request.headers.get("origin")?.trim();
  if (!originHeader) {
    return false;
  }

  let originUrl: URL;
  try {
    originUrl = new URL(originHeader);
  } catch {
    return false;
  }

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      const expected = new URL(configuredSiteUrl);
      return originUrl.origin === expected.origin;
    } catch {
      return false;
    }
  }

  const hostHeader = request.headers.get("host")?.trim();
  return Boolean(hostHeader && originUrl.host === hostHeader);
}

export async function processReservationRequest(
  request: Request,
  deps?: ReservationHandlerDeps
): Promise<Response> {
  const now = deps?.now ? deps.now() : new Date();

  // Enforce RESERVATION_API_SECRET for external callers while permitting
  // verified same-origin browser submissions from the website form.
  // In production, always fail closed for cross-origin/unauthenticated callers.
  const configuredApiSecret = process.env.RESERVATION_API_SECRET?.trim();
  const providedApiSecret = request.headers.get("x-reservation-secret")?.trim();
  const enforceAccessControl =
    Boolean(configuredApiSecret) || process.env.NODE_ENV === "production";

  if (providedApiSecret) {
    if (
      !configuredApiSecret ||
      !safeSecretMatches(providedApiSecret, configuredApiSecret)
    ) {
      return NextResponse.json(
        { success: false, message: "Unauthorized request." },
        { status: 401 }
      );
    }
  } else if (
    enforceAccessControl &&
    !isAllowedSameOriginBrowserRequest(request)
  ) {
    return NextResponse.json(
      { success: false, message: "Unauthorized request." },
      { status: 401 }
    );
  }

  // Rate limiting
  if (!deps?.skipRateLimit) {
    const clientIp = extractClientIp(request.headers);
    const rate = checkRateLimit(clientIp, { now: now.getTime() });
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many reservation requests. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }
  }

  // Request size check via Content-Length and raw text size
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: "Request payload is too large." },
        { status: 413 }
      );
    }
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { success: false, message: "Request payload is too large." },
      { status: 413 }
    );
  }

  let rawPayload: unknown;
  try {
    rawPayload = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { success: false, message: "Request body must be valid JSON." },
      { status: 400 }
    );
  }

  if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) {
    return NextResponse.json(
      { success: false, message: "Invalid reservation payload." },
      { status: 400 }
    );
  }

  // Server-side Zod validation & sanitisation
  const schema = createReservationRequestSchema(now);
  const parsed = schema.safeParse(rawPayload);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        success: false,
        message: "Please check your reservation details and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const payloadHash = hashReservationPayload({
    locationId: data.locationId,
    date: data.date,
    time: data.time,
    guests: data.guests,
    customerName: data.customerName,
    phone: data.phone,
    email: data.email,
    specialRequests: data.specialRequests,
  });

  try {
    const persisted = deps?.persistReservation
      ? await deps.persistReservation(data, payloadHash)
      : await createOrRecoverReservation(data, payloadHash, {
          client: deps?.supabaseClient,
          now: () => now,
        });

    console.info("[reservations] Enquiry stored in Supabase", {
      reservationId: persisted.reservationId,
      locationId: data.locationId,
      status: persisted.status,
      deduplicated: persisted.deduplicated,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Reservation enquiry submitted successfully.",
        reservationId: persisted.reservationId,
        status: persisted.status,
      },
      {
        status: persisted.deduplicated ? 200 : 201,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    if (error instanceof IdempotencyConflictError) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This submission reference was already used for a different enquiry. Please refresh and submit again.",
        },
        { status: 409 }
      );
    }

    if (error instanceof SupabaseConfigurationError) {
      console.error("[reservations] Supabase integration not configured");
      return NextResponse.json(
        { success: false, message: GENERIC_SUBMISSION_FAILURE },
        { status: 503 }
      );
    }

    if (error instanceof SupabaseDatabaseError) {
      console.error("[reservations] Supabase reservation persistence failed", {
        code: error.errorCode ?? "unknown",
      });
      return NextResponse.json(
        { success: false, message: GENERIC_SUBMISSION_FAILURE },
        { status: 502 }
      );
    }

    console.error("[reservations] Unexpected reservation submission failure");
    return NextResponse.json(
      { success: false, message: GENERIC_SUBMISSION_FAILURE },
      { status: 500 }
    );
  }
}
