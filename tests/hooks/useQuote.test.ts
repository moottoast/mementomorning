import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useQuote } from "../../src/hooks/useQuote";

const mockFetch = vi.fn();

describe("useQuote", () => {
  beforeEach(() => {
    mockFetch.mockReset();
    vi.stubGlobal("fetch", mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns a quote for today's date", async () => {
    const mockQuote = {
      id: "abc-123",
      date: "2026-05-10",
      quote_text: "Test quote",
      attribution: "Test Author",
      reflection: "Test reflection?",
      virtue: "wisdom",
      created_at: "2026-05-10T00:00:00Z",
    };
    mockFetch.mockResolvedValue(Response.json({ quote: mockQuote }));

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.quote).toEqual(mockQuote);
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();

    const now = new Date();
    expect(mockFetch).toHaveBeenCalledWith(
      `/api/quote?month=${now.getMonth() + 1}&day=${now.getDate()}`
    );
  });

  it("sets error when the request fails", async () => {
    mockFetch.mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.error).toBe("Network error");
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("sets error when the server responds with an error", async () => {
    mockFetch.mockResolvedValue(Response.json({ error: "x" }, { status: 500 }));

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.error).toBe("Quote request failed (500).");
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("sets quote to null when no data returned", async () => {
    mockFetch.mockResolvedValue(Response.json({ quote: null }));

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.error).toBeNull();
  });
});
