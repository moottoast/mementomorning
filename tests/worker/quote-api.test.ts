// @vitest-environment node
// Runs the Worker against a real local D1 database built from migrations/.
import { readFileSync } from "node:fs";
import { getPlatformProxy } from "wrangler";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import worker, { type Env } from "../../worker/index";
import { readQuotes, toUpsertSql } from "../../scripts/quotes-csv.mjs";

let env: Env;
let dispose: () => Promise<void>;

async function run(sql: string) {
  const statements = sql
    .replace(/^--.*$/gm, "")
    .split(/;\s*(?:\n|$)/)
    .filter((statement) => statement.trim());
  await env.DB.batch(statements.map((statement) => env.DB.prepare(statement)));
}

function get(path: string, init?: RequestInit) {
  const handler = worker.fetch as unknown as (
    request: Request,
    env: Env
  ) => Promise<Response>;
  return handler(new Request(`https://example.com${path}`, init), env);
}

const csv = (rows: string) =>
  `date,quote_text,attribution,reflection,virtue\n${rows}`;

beforeAll(async () => {
  const proxy = await getPlatformProxy<Env>({ persist: false });
  env = proxy.env;
  dispose = proxy.dispose;
  await run(readFileSync("migrations/0001_create_quotes.sql", "utf8"));
  await run(
    toUpsertSql(
      readQuotes(
        csv(
          `2026-03-04,"Old, but it's fine",A,B?,wisdom\n2027-03-04,Newer,A,B?,courage`
        )
      )
    )
  );
}, 30_000);

afterAll(() => dispose?.());

describe("GET /api/quote", () => {
  it("returns the most recent year for a month and day", async () => {
    const response = await get("/api/quote?month=3&day=4");
    expect(response.status).toBe(200);
    expect((await response.json()).quote).toMatchObject({
      date: "2027-03-04",
      quote_text: "Newer",
      virtue: "courage",
    });
  });

  it("returns null when the day has no quote", async () => {
    expect(await (await get("/api/quote?month=3&day=5")).json()).toEqual({
      quote: null,
    });
  });

  it.each(["", "?month=3", "?month=13&day=1", "?month=3&day=32", "?month=x&day=1"])(
    "rejects a bad date: %s",
    async (query) => {
      expect((await get(`/api/quote${query}`)).status).toBe(400);
    }
  );

  it("is read only", async () => {
    const response = await get("/api/quote?month=3&day=4", { method: "POST" });
    expect(response.status).toBe(405);
  });

  it("updates an existing date on re-import", async () => {
    await run(
      toUpsertSql(readQuotes(csv(`2027-03-04,"Fixed, it's better",A,B?,justice`)))
    );
    const { quote } = await (await get("/api/quote?month=3&day=4")).json();
    expect(quote.quote_text).toBe("Fixed, it's better");
  });
});
