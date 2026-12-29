import type { DailyQuote } from "../quotes/quote";
import { VirtueLabel } from "./VirtueLabel";
import { PageShell } from "./PageShell";

function formatQuoteDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  if (!year || !month || !day) {
    return "";
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function QuotePage({ date, quote }: DailyQuote) {
  const quoteDate = formatQuoteDate(date);

  return (
    <PageShell centered>
      <div className="flex w-full max-w-[680px] flex-col items-center">
        <h1 className="sr-only">Memento Morning</h1>

        {quoteDate && (
          <time
            dateTime={date}
            className="mb-7 text-[0.68rem] uppercase tracking-[0.26em] text-secondary"
          >
            Today / {quoteDate}
          </time>
        )}

        <VirtueLabel virtue={quote.virtue} />

        <blockquote className="text-[1.35rem] leading-[1.65] sm:text-[1.75rem] sm:leading-[1.7] font-light max-w-[600px] text-primary tracking-tight">
          “{quote.text}”
        </blockquote>

        <p className="text-sm text-secondary mt-8 tracking-wide">
          {quote.source}
        </p>

        <p className="text-[0.95rem] text-reflection mt-12 font-light tracking-wide">
          {quote.question}
        </p>
      </div>
    </PageShell>
  );
}
