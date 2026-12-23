// Only allow digits, spaces, hyphens, parentheses, and an optional leading '+'
const ALLOWED_PHONE_CHARS_RE = /^\+?[\d\s\-()]+$/;
const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;
const REPEATED_DIGIT_RE = /^(\d)\1{9}$/;

/**
 * Strips formatting separators and optional Indian +91 / leading 0 prefix.
 * Returns empty string if the input is blank.
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Strictly validates an Indian 10-digit mobile number:
 * - Rejects alphabetic or unexpected symbols (e.g. "98470abcde")
 * - Accepts optional +91 or leading 0 prefix with spaces/hyphens/parentheses
 * - Requires starting digit 6-9 and rejects all-identical dummy numbers (e.g. "9999999999")
 */
export function isValidIndianMobile(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed || !ALLOWED_PHONE_CHARS_RE.test(trimmed)) {
    return false;
  }
  const plusCount = (trimmed.match(/\+/g) ?? []).length;
  if (plusCount > 1 || (plusCount === 1 && !trimmed.startsWith('+'))) {
    return false;
  }
  const rawDigits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+') && !rawDigits.startsWith('91')) {
    return false;
  }
  if (rawDigits.length !== 10 && rawDigits.length !== 11 && rawDigits.length !== 12) {
    return false;
  }
  const normalized = normalizePhone(trimmed);
  if (!INDIAN_MOBILE_RE.test(normalized)) {
    return false;
  }
  if (REPEATED_DIGIT_RE.test(normalized)) {
    return false;
  }
  return true;
}

export function formatPhoneDisplay(phone: string): string {
  const cleaned = normalizePhone(phone);
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
}
