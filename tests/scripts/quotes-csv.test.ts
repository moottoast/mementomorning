// @vitest-environment node
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readQuotes } from "../../scripts/quotes-csv.mjs";

const HEADER = "date,quote_text,attribution,reflection,virtue\n";

describe("readQuotes", () => {
  it("reads every CSV in content/", () => {
    const quotes = readdirSync("content")
      .filter((file) => file.endsWith(".csv"))
      .flatMap((file) => readQuotes(readFileSync(`content/${file}`, "utf8"), file));
    expect(quotes).toHaveLength(114);
  });

  it("reads a Supabase export, with extra columns and quoted line breaks", () => {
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
