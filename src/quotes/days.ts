import { calendar } from "./calendar";
import type { DailyQuote } from "./quote";

/** The date a number of days away from a YYYY-MM-DD date. */
export function addDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  // UTC has no daylight saving, so every day is the same length.
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

/**
 * The year around a date, half before and half after, in order. Days with no
 * quote yet are left out.
 */
export function daysAround(date: string): DailyQuote[] {
  return Array.from({ length: 365 }, (_, i) => addDays(date, i - 182)).flatMap(
    (each) => {
      const [, month, day] = each.split("-");
      const quote = calendar[month]?.[day];
      return quote ? [{ date: each, quote }] : [];
    }
  );
}
