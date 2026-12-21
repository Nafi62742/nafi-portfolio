const DAY_MS: number = 86_400_000;
const ISO_DATE: RegExp = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Converts a `YYYY-MM-DD` date to its UTC midnight timestamp.
 *
 * @param isoDate - Date in `YYYY-MM-DD` form
 * @returns The timestamp, or null when the text is not a real date
 */
function toUtcMidnight(isoDate: string): number | null {
  const match: RegExpExecArray | null = ISO_DATE.exec(isoDate);
  if (!match) {
    return null;
  }
  const date: Date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return date.toISOString().startsWith(isoDate) ? date.getTime() : null;
}

/**
 * Checks that a text is a real calendar date in `YYYY-MM-DD` form.
 *
 * @param value - Text to check
 * @returns True for a real date
 */
export function isIsoDate(value: string): boolean {
  return toUtcMidnight(value) !== null;
}

/**
 * Counts the calendar days from today, in the visitor's time zone, to a date.
 *
 * @param isoDate - Date in `YYYY-MM-DD` form
 * @param now - Current time
 * @returns 0 for today, negative for past dates, or null when the date is invalid
 */
export function daysUntil(isoDate: string, now: Date = new Date()): number | null {
  const target: number | null = toUtcMidnight(isoDate);
  if (target === null) {
    return null;
  }
  const today: number = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target - today) / DAY_MS);
}

/**
 * Formats a date for display, such as "30 Jun 2027".
 *
 * @param isoDate - Date in `YYYY-MM-DD` form
 * @returns The formatted date, or the original text when it is not a date
 */
export function formatIsoDate(isoDate: string): string {
  const target: number | null = toUtcMidnight(isoDate);
  if (target === null) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(target);
}
