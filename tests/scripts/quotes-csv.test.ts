// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readQuotes } from "../../scripts/quotes-csv.mjs";

const HEADER = "date,quote_text,attribution,reflection,virtue\n";

describe("readQuotes", () => {
  it("reads plain and quoted fields", () => {
    const quotes = readQuotes(
      `${HEADER}2026-02-03,"One, two","A, B",r?,wisdom\n2026-02-04,q,a,r?,justice\n`
    );
    expect(quotes).toHaveLength(2);
    expect(quotes[0]).toMatchObject({ quote_text: "One, two", attribution: "A, B" });
  });

  it("ignores extra columns and keeps quoted line breaks", () => {
    const [quote] = readQuotes(
      'id,date,quote_text,attribution,reflection,virtue,created_at\r\nabc,2026-01-02,"Say ""yes"",\nthen go",A,B?,wisdom,2026-05-10 01:02:03+00\r\n'
    );
    expect(quote.quote_text).toBe('Say "yes",\nthen go');
  });

  it.each([
    ["2026-02-30,q,a,r,wisdom", /bad date/],
    ["2026-02-03,q,a,r,patience", /bad virtue/],
    ["2026-02-03,q,,r,wisdom", /empty attribution/],
    ["2026-02-03,q,a,b,r,wisdom", /expected 5 fields/],
    ["2026-02-03,q,a,r,wisdom\n2026-02-03,q,a,r,wisdom", /duplicate date/],
  ])("rejects %s", (row, message) => {
    expect(() => readQuotes(HEADER + row)).toThrow(message);
  });
});
