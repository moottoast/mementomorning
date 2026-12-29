// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker, { type Env } from "../../worker/index";

const PAGE = '<html><body><div id="root"></div></body></html>';
const assets = vi.fn();

function get(path: string, init?: RequestInit, timezone?: string) {
  const request = new Request(`https://example.com${path}`, init);
  Object.defineProperty(request, "cf", { value: { timezone } });
  const handler = worker.fetch as unknown as (
    request: Request,
    env: Env
  ) => Promise<Response>;
  return handler(request, { ASSETS: { fetch: assets } } as unknown as Env);
}

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2027-01-02T03:00:00Z") });
  assets.mockImplementation(
    async () => new Response(PAGE, { headers: { ETag: '"x"' } })
  );
});

afterEach(() => {
  vi.useRealTimers();
});

describe("GET /", () => {
  it("sends the quote for the visitor's own date", async () => {
    const tokyo = await (await get("/", {}, "Asia/Tokyo")).text();
    expect(tokyo).toContain("To be everywhere is to be nowhere.");
    expect(tokyo).toContain("Saturday, January 2");

    const newYork = await (await get("/", {}, "America/New_York")).text();
    expect(newYork).toContain("Friday, January 1");
    expect(newYork).toContain('"date":"2027-01-01"');
  });

  it("is never cached or answered with a 304", async () => {
    const response = await get("/", { headers: { "If-None-Match": '"x"' } });
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(response.headers.get("ETag")).toBeNull();
    expect(assets.mock.lastCall![0].headers.get("If-None-Match")).toBeNull();
  });
});

describe("GET /api/quote", () => {
  it("returns the quote for a date", async () => {
    const body = await (await get("/api/quote?date=2028-01-02")).json();
    expect(body).toMatchObject({
      date: "2028-01-02",
      quote: { source: "Seneca, Letters 2.2", virtue: "wisdom" },
    });
  });

  it.each(["", "?date=", "?date=2027-02-30", "?date=2027-1-1", "?date=x"])(
    "rejects a bad date: %s",
    async (query) => {
      expect((await get(`/api/quote${query}`)).status).toBe(400);
    }
  );

  it("is read only", async () => {
    const init = { method: "POST" };
    expect((await get("/api/quote?date=2027-01-02", init)).status).toBe(405);
  });
});
