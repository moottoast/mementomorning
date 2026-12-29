import { describe, expect, it } from "vitest";
import { calendar, quoteFor } from "../../src/quotes/calendar";
import { FALLBACK_QUOTE, localDate } from "../../src/quotes/quote";

const VIRTUES = ["wisdom", "courage", "justice", "temperance"];
const entries = Object.entries(calendar).flatMap(([month, days]) =>
  Object.entries(days).map(([day, quote]) => ({ id: `${month}-${day}`, ...quote }))
);

// December starts on the 29th until the rest of the month is written.
const fullMonths = Object.keys(calendar).filter((month) => month !== "12");

describe("quote files", () => {
  it.each(fullMonths)("month %s has a quote for every day", (month) => {
    // 2028 is a leap year, so February needs 29.
    const days = new Date(Date.UTC(2028, Number(month), 0)).getUTCDate();
    expect(Object.keys(calendar[month]).sort()).toEqual(
      Array.from({ length: days }, (_, i) => String(i + 1).padStart(2, "0"))
    );
  });

  it.each(entries)("$id is complete", (entry) => {
    expect(entry.text.trim()).not.toBe("");
    expect(entry.source).toMatch(/\d/);
    expect(entry.question).toMatch(/\?$/);
    expect(VIRTUES).toContain(entry.virtue);
  });

  it("never repeats a quote or a passage", () => {
    expect(new Set(entries.map((entry) => entry.text)).size).toBe(entries.length);
  });
});

describe("quoteFor", () => {
  it("returns the same quote every year", () => {
    expect(quoteFor("2031-01-02")).toBe(quoteFor("2027-01-02"));
    expect(quoteFor("2027-01-02").source).toBe("Seneca, Letters 2.2");
  });

  it("falls back when a month has no quotes yet", () => {
    expect(quoteFor("2027-13-01")).toBe(FALLBACK_QUOTE);
  });
});

describe("localDate", () => {
  it("uses the visitor's time zone", () => {
    const now = new Date("2027-01-01T03:00:00Z");
    expect(localDate(now, "America/New_York")).toBe("2026-12-31");
    expect(localDate(now, "Asia/Tokyo")).toBe("2027-01-01");
  });
});
