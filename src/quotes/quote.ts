export type Virtue = "wisdom" | "courage" | "justice" | "temperance";

export interface Quote {
  text: string;
  source: string;
  question: string;
  virtue: Virtue;
}

/** A calendar day in the visitor's own time zone, as YYYY-MM-DD, and its quote. */
export interface DailyQuote {
  date: string;
  quote: Quote;
}

/** Shown on days that have no quote yet, or when the quote can't be loaded. */
export const FALLBACK_QUOTE: Quote = {
  text: "Begin at once to live, and count each separate day as a separate life.",
  source: "Seneca, Letters 101.10",
  question: "What would make today complete on its own?",
  virtue: "wisdom",
};

export function localDate(now = new Date(), timeZone?: string) {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** "January 2" for 2027-01-02. */
export function formatDate(date: string, month: "long" | "short" = "long") {
  return new Intl.DateTimeFormat("en-US", {
    month,
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function formatVirtue(virtue: Virtue) {
  return virtue.charAt(0).toUpperCase() + virtue.slice(1);
}
