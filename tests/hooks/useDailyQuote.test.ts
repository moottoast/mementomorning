import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useDailyQuote } from "../../src/hooks/useDailyQuote";
import { FALLBACK_QUOTE } from "../../src/quotes/quote";

const day = (date: string) => ({
  date,
  quote: { text: date, source: "A 1", question: "?", virtue: "wisdom" as const },
});
const fetchMock = vi.fn();

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2027, 0, 1, 23, 58) });
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (url: string) =>
    Response.json(day(url.split("date=")[1]))
  );
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

describe("useDailyQuote", () => {
  it("uses the quote in the page without another request", async () => {
    const { result } = renderHook(() => useDailyQuote(day("2027-01-01")));
    await wait(0);
    expect(result.current?.date).toBe("2027-01-01");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("corrects the quote when the server guessed another date", async () => {
    const { result } = renderHook(() => useDailyQuote(day("2027-01-02")));
    await wait(0);
    expect(result.current?.date).toBe("2027-01-01");
  });

  it("moves to the next day in a tab left open", async () => {
    const { result } = renderHook(() => useDailyQuote(day("2027-01-01")));
    await wait(2 * 60_000);
    await wait(60_000);
    expect(result.current?.date).toBe("2027-01-02");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("shows the fallback on failure, then recovers", async () => {
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    const { result } = renderHook(() => useDailyQuote(null));
    await wait(0);
    expect(result.current?.quote).toEqual(FALLBACK_QUOTE);
    await wait(60_000);
    expect(result.current?.date).toBe("2027-01-01");
  });
});
