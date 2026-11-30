import { z } from "zod";
import { getKolkataTodayDate } from "../utils/reservationId";

export const SUPPORTED_CAFE_LOCATIONS = {
  tumakuru: "HAS#TAG CAFE — Tumakuru (Ashok Nagar)",
  mysuru: "HERITAGE HAS#TAG CAFE — Mysuru",
} as const;

export type SupportedLocationId = keyof typeof SUPPORTED_CAFE_LOCATIONS;

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;
const HTML_TAG_REGEX = /<[^>]*>/g;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_12H_PATTERN = /^([01]?\d):([0-5]\d)\s?(AM|PM)$/i;
const TIME_24H_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;
const IDEMPOTENCY_PATTERN = /^[a-zA-Z0-9_-]{12,128}$/;

/**
 * Strips control characters, HTML tags, and collapses extra whitespace.
 */
export function sanitizePlainText(value: string): string {
  return value
    .replace(CONTROL_CHARS_REGEX, " ")
    .replace(HTML_TAG_REGEX, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normalizes a 12-hour ("07:30 PM") or 24-hour ("19:30") preferred time string
 * into PostgreSQL TIME format ("HH:MM:SS"), or returns null if invalid.
 */
export function normalizePreferredTimeToSqlTime(raw: string): string | null {
  const cleaned = raw.replace(CONTROL_CHARS_REGEX, "").trim();

  const match12 = TIME_12H_PATTERN.exec(cleaned);
  if (match12) {
    const rawHours = Number(match12[1]);
    const minutes = Number(match12[2]);
    const meridiem = match12[3].toUpperCase();
    if (rawHours < 1 || rawHours > 12 || minutes > 59) return null;

    let hours24 = rawHours % 12;
    if (meridiem === "PM") hours24 += 12;

    return `${String(hours24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
  }

  const match24 = TIME_24H_PATTERN.exec(cleaned);
  if (match24) {
    const hours24 = Number(match24[1]);
    const minutes = Number(match24[2]);
    const seconds = match24[3] ? Number(match24[3]) : 0;
    if (hours24 > 23 || minutes > 59 || seconds > 59) return null;

    return `${String(hours24).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  return null;
}

/**
 * Normalises and validates a 10-digit Indian mobile number or E.164 phone number.
 */
export function normalizeMobileNumber(raw: string): string | null {
  const cleaned = raw.replace(CONTROL_CHARS_REGEX, "").trim();
  const digits = cleaned.replace(/[\s\-()+]/g, "");

  if (digits.startsWith("91") && digits.length === 12) {
    const local = digits.slice(2);
    if (/^[6-9]\d{9}$/.test(local)) {
      return `+91 ${local}`;
    }
    return null;
  }

  if (/^[6-9]\d{9}$/.test(digits)) {
    return `+91 ${digits}`;
  }

  if (/^\d{10,15}$/.test(digits)) {
    return cleaned.startsWith("+") ? `+${digits}` : digits;
  }

  return null;
}

/**
 * Checks that YYYY-MM-DD corresponds to an actual calendar date (e.g. rejects Feb 30).
 */
export function isValidCalendarDate(dateStr: string): boolean {
  if (!DATE_PATTERN.test(dateStr)) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

/**
 * Resolves either canonical locationId ("tumakuru" | "mysuru") or exact display name
 * into a supported locationId; rejects unsupported locations.
 */
export function resolveLocationId(raw: string): SupportedLocationId | null {
  const trimmed = raw.trim();
  if (trimmed === "tumakuru" || trimmed === "mysuru") {
    return trimmed;
  }
  if (trimmed === SUPPORTED_CAFE_LOCATIONS.tumakuru) return "tumakuru";
  if (trimmed === SUPPORTED_CAFE_LOCATIONS.mysuru) return "mysuru";
  return null;
}

function getKolkataTimeSeconds(now: Date): number {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  const [hh, mm, ss] = formatted.split(":").map(Number);
  return hh * 3600 + mm * 60 + ss;
}

function sqlTimeToSeconds(sqlTime: string): number {
  const [hh, mm, ss] = sqlTime.split(":").map(Number);
  return hh * 3600 + mm * 60 + ss;
}

export function createReservationRequestSchema(now: Date = new Date()) {
  const today = getKolkataTodayDate(now);
  const currentTimeSeconds = getKolkataTimeSeconds(now);

  return z
    .object({
    locationId: z
      .string({ error: "Please select a valid cafe location." })
      .transform((val, ctx) => {
        const resolved = resolveLocationId(val);
        if (!resolved) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message:
              "Cafe location must be either Tumakuru (Ashok Nagar) or Heritage Mysuru.",
          });
          return z.NEVER;
        }
        return resolved;
      }),

    date: z
      .string({ error: "Please select a reservation date." })
      .trim()
      .refine((val) => isValidCalendarDate(val), {
        message: "Please provide a valid reservation date (YYYY-MM-DD).",
      })
      .refine((val) => val >= today, {
        message: "Reservation date cannot be in the past.",
      }),

    time: z
      .string({ error: "Please select a preferred time." })
      .trim()
      .min(1, "Please select a preferred time.")
      .max(32, "Preferred time is too long.")
      .transform((val, ctx) => {
        const normalized = normalizePreferredTimeToSqlTime(val);
        if (!normalized) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Please select a valid preferred time.",
          });
          return z.NEVER;
        }
        return normalized;
      }),

    guests: z.preprocess(
      (val) =>
        typeof val === "boolean" || val === "" || val === null ? undefined : val,
      z.coerce
        .number({ error: "Number of guests must be a whole number." })
        .int("Number of guests must be a whole number.")
        .min(1, "At least 1 guest is required.")
        .max(30, "Maximum 30 guests per online table enquiry.")
    ),

    customerName: z
      .string({ error: "Please enter your full name." })
      .transform((val) => sanitizePlainText(val))
      .pipe(
        z
          .string()
          .min(2, "Customer name must be at least 2 characters.")
          .max(100, "Customer name cannot exceed 100 characters.")
      ),

    phone: z
      .string({ error: "Please enter your mobile number." })
      .transform((val, ctx) => {
        const normalized = normalizeMobileNumber(val);
        if (!normalized) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Please enter a valid 10-digit mobile number.",
          });
          return z.NEVER;
        }
        return normalized;
      }),

    email: z
      .string()
      .optional()
      .transform((val) =>
        val ? val.replace(CONTROL_CHARS_REGEX, "").trim() : ""
      )
      .refine((val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
        message: "Please enter a valid email address.",
      })
      .refine((val) => val.length <= 254, {
        message: "Email address is too long.",
      }),

    specialRequests: z
      .string()
      .optional()
      .transform((val) => (val ? sanitizePlainText(val) : ""))
      .refine((val) => val.length <= 500, {
        message: "Special requests cannot exceed 500 characters.",
      }),

    idempotencyKey: z
      .string({ error: "Missing submission idempotency key." })
      .trim()
      .refine((val) => IDEMPOTENCY_PATTERN.test(val), {
        message: "Invalid submission idempotency key.",
      }),
    })
    .superRefine((data, ctx) => {
      if (
        data.date === today &&
        sqlTimeToSeconds(data.time) <= currentTimeSeconds
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["time"],
          message: "Please select an upcoming preferred time for today.",
        });
      }
    });
}

export type ValidatedReservationRequest = z.infer<
  ReturnType<typeof createReservationRequestSchema>
>;
