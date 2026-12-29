import { describe, expect, it } from "vitest";
import { quoteFor } from "../../src/quotes/calendar";
import { addDays, daysAround } from "../../src/quotes/days";
import { FALLBACK_QUOTE } from "../../src/quotes/quote";

describe("addDays", () => {
  it("crosses years and daylight saving changes", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2027-03-13", 2)).toBe("2027-03-15");
    expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
  });
});

describe("daysAround", () => {
  const days = daysAround("2027-01-15");

  it("runs in order through the days before and after", () => {
    const at = days.findIndex((day) => day.date === "2027-01-15");
    expect(days[at - 1].date).toBe("2027-01-14");
    expect(days[at + 1].date).toBe("2027-01-16");
    expect(days.map((day) => day.date)).toEqual(
      days.map((day) => day.date).sort()
    );
  });

  it("covers a whole year", () => {
    expect(days).toHaveLength(365);
  });

  it("has each day's own quote and never the fallback", () => {
    for (const { date, quote } of days) {
      expect(quote).toBe(quoteFor(date));
      expect(quote).not.toBe(FALLBACK_QUOTE);
    }
  });
});
