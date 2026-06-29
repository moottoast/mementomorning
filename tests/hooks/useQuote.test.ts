import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useQuote } from "../../src/hooks/useQuote";

vi.mock("../../src/lib/supabase", () => {
  const mockRpc = vi.fn();
  const state = {
    supabase: { rpc: mockRpc } as { rpc: typeof mockRpc } | null,
  };
  return {
    get supabase() {
      return state.supabase;
    },
    __mockRpc: mockRpc,
    __setSupabase: (supabase: typeof state.supabase) => {
      state.supabase = supabase;
    },
  };
});

import { __mockRpc, __setSupabase } from "../../src/lib/supabase";

function mockSupabaseResponse(data: unknown, error: unknown = null) {
  (__mockRpc as ReturnType<typeof vi.fn>).mockResolvedValue({ data, error });
}

function setSupabase(supabase: { rpc: typeof __mockRpc } | null) {
  (
    __setSupabase as (supabase: { rpc: typeof __mockRpc } | null) => void
  )(supabase);
}

describe("useQuote", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setSupabase({ rpc: __mockRpc });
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

    mockSupabaseResponse([mockQuote]);

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.quote).toEqual(mockQuote);
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("sets error when query fails", async () => {
    mockSupabaseResponse(null, { message: "Network error" });

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.error).toBe("Network error");
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("sets quote to null when no data returned", async () => {
    mockSupabaseResponse([]);

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it("sets an error when Supabase is not configured", async () => {
    setSupabase(null);

    const { result } = renderHook(() => useQuote());

    await waitFor(() => {
      expect(result.current.error).toBe("Supabase is not configured.");
    });
    expect(result.current.quote).toBeNull();
    expect(result.current.loading).toBe(false);
  });
});
