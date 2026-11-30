/**
 * Combines class names cleanly without requiring an external merge dependency.
 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}

/**
 * Formats an Indian Rupee price consistently for menu display.
 */
export function formatINR(amount: number): string {
  return `₹${amount}`;
}

/**
 * Validates a 10-digit Indian mobile number or international phone format.
 */
export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, "");
  if (digits.startsWith("91") && digits.length === 12) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return /^[6-9]\d{9}$/.test(digits) || /^\d{10,15}$/.test(digits);
}

/**
 * Returns today's date string in YYYY-MM-DD using the local timezone.
 */
export function getLocalTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
