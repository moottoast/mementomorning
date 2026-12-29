import { useEffect, useState } from "react";
import {
  FALLBACK_QUOTE,
  localDate,
  type DailyQuote,
} from "../quotes/quote";

const CHECK_EVERY_MS = 60_000;

async function loadQuote(date: string): Promise<DailyQuote> {
  const response = await fetch(`/api/quote?date=${date}`);

  if (!response.ok) {
    throw new Error(`Quote request failed (${response.status}).`);
  }

  return (await response.json()) as DailyQuote;
}

/**
 * Starts from the quote the server put in the page, then keeps it on the
 * visitor's own date, including when a tab stays open past midnight.
 */
export function useDailyQuote(initial: DailyQuote | null) {
  const [daily, setDaily] = useState(initial);
  const shownDate = daily?.date;

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const today = localDate();

      if (today === shownDate) {
        return;
      }

      try {
        const next = await loadQuote(today);
        if (!cancelled) setDaily(next);
      } catch {
        // Keep what is on screen. The next check tries again.
        if (!cancelled) {
          setDaily((current) => current ?? { date: "", quote: FALLBACK_QUOTE });
        }
      }
    }

    function checkWhenVisible() {
      if (document.visibilityState === "visible") void check();
    }

    // With no date shown yet, or the wrong one, load right away.
    if (shownDate !== "") void check();
    const timer = setInterval(checkWhenVisible, CHECK_EVERY_MS);
    document.addEventListener("visibilitychange", checkWhenVisible);

    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", checkWhenVisible);
    };
  }, [shownDate]);

  return daily;
}
