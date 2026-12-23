const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const MAX_ADVANCE_BOOKING_DAYS = 90;

/**
 * Formats a Date object as YYYY-MM-DD in the user's local timezone (avoids UTC drift in IST).
 */
export function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayLocalISO(): string {
  return toLocalISODate(new Date());
}

export function addDaysLocalISO(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return toLocalISODate(date);
}

export function getMaxBookingDateISO(): string {
  return addDaysLocalISO(MAX_ADVANCE_BOOKING_DAYS);
}

export function isValidISODate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  return (
    parsed.getFullYear() === y &&
    parsed.getMonth() === m - 1 &&
    parsed.getDate() === d
  );
}

export function isPastDate(isoDate: string, todayISO = getTodayLocalISO()): boolean {
  if (!isValidISODate(isoDate)) {
    return false;
  }
  return isoDate < todayISO;
}

export function isBeyondMaxBookingWindow(
  isoDate: string,
  maxDateISO = getMaxBookingDateISO(),
): boolean {
  if (!isValidISODate(isoDate)) {
    return false;
  }
  return isoDate > maxDateISO;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isValidISODate(isoDate)) {
    return isoDate;
  }
  const [y, m, d] = isoDate.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
