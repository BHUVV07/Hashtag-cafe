import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  BookingStatus,
  CafeLocationId,
  Database,
  ReservationInsert,
  ReservationRow,
  ReservationUpdate,
} from "./database.types";

export type {
  BookingStatus,
  CafeLocationId,
  Database,
  ReservationInsert,
  ReservationRow,
  ReservationUpdate,
};

export class SupabaseConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SupabaseConfigurationError";
  }
}

export interface SupabaseConfigStatus {
  configured: boolean;
  urlValid: boolean;
  publishableKeyConfigured: boolean;
  secretKeyConfigured: boolean;
}

function isValidSupabaseUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

/**
 * Reports whether Supabase environment variables are present and structurally
 * valid without leaking URLs, keys, or tokens.
 */
export function getSupabaseConfigStatus(
  env: NodeJS.ProcessEnv = process.env
): SupabaseConfigStatus {
  const rawUrl = env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
  const secretKey = env.SUPABASE_SECRET_KEY?.trim() ?? "";

  const urlValid = rawUrl ? isValidSupabaseUrl(rawUrl) : false;

  return {
    configured: Boolean(rawUrl && secretKey),
    urlValid,
    publishableKeyConfigured: Boolean(publishableKey),
    secretKeyConfigured: Boolean(secretKey),
  };
}

/**
 * Creates a server-only privileged Supabase client using SUPABASE_SECRET_KEY.
 * Must NEVER be imported or executed in browser/client code.
 */
export function createSupabaseServerClient(
  env: NodeJS.ProcessEnv = process.env
): SupabaseClient<Database> {
  if (typeof window !== "undefined") {
    throw new Error(
      "createSupabaseServerClient cannot be invoked in browser code."
    );
  }

  const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const supabaseSecretKey = env.SUPABASE_SECRET_KEY?.trim() ?? "";

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new SupabaseConfigurationError(
      "Supabase reservation database environment variables are not configured."
    );
  }

  if (!isValidSupabaseUrl(supabaseUrl)) {
    throw new SupabaseConfigurationError(
      "NEXT_PUBLIC_SUPABASE_URL must be a valid HTTPS URL."
    );
  }

  return createClient<Database>(supabaseUrl, supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
