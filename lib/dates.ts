/**
 * Date labels for CV entries. Dates are stored as "YYYY-MM" (or a bare "YYYY"
 * where only the year is known) so they sort naturally; they are formatted for
 * display here rather than in the content files.
 */

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** "2026-04" → "Apr 2026". A bare year is returned unchanged. */
export function formatMonth(value: string): string {
  const [year, month] = value.split("-");
  if (month === undefined) return year;
  const name = MONTHS[Number(month) - 1];
  return name === undefined ? year : `${name} ${year}`;
}

/** "Jul 2024 — Apr 2026", or "Apr 2026 — Present" when end is null. */
export function formatRange(start: string, end: string | null): string {
  const from = formatMonth(start);
  if (end === null) return `${from} — Present`;
  const to = formatMonth(end);
  return from === to ? from : `${from} — ${to}`;
}
