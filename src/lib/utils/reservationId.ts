import { createHash, randomBytes } from "node:crypto";

const ID_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

/**
 * Generates a unique reservation reference ID in the format HAS-YYYY-XXXXXX.
 */
export function generateReservationId(now: Date = new Date()): string {
  const year = getKolkataYear(now);
  const bytes = randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  }
  return `HAS-${year}-${suffix}`;
}

/**
 * Computes a deterministic SHA-256 hash of canonicalized reservation fields
 * (excluding idempotencyKey) to detect key reuse with mismatched payloads.
 */
export function hashReservationPayload(payload: Record<string, unknown>): string {
  const canonical = JSON.stringify(
    Object.keys(payload)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        if (key !== "idempotencyKey") acc[key] = payload[key];
        return acc;
      }, {})
  );
  return createHash("sha256").update(canonical).digest("hex");
}

/**
 * Returns today's calendar date (YYYY-MM-DD) in Asia/Kolkata timezone.
 */
export function getKolkataTodayDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function getKolkataYear(now: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(now);
}
