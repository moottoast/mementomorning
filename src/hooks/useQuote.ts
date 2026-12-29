import { useState, useEffect } from "react";
import type { Quote } from "../types/quote";

export function useQuote() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuote() {
      const now = new Date();
      const month = now.getMonth() + 1;
      const day = now.getDate();

      try {
        const response = await fetch(`/api/quote?month=${month}&day=${day}`);

        if (!response.ok) {
          throw new Error(`Quote request failed (${response.status}).`);
        }

        const body = (await response.json()) as { quote: Quote | null };
        setQuote(body.quote);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Quote request failed.");
      }

      setLoading(false);
    }

    fetchQuote();
  }, []);

  return { quote, loading, error };
}
