import type { Ref } from "react";
import { formatDate, formatVirtue, type DailyQuote } from "../quotes/quote";
import { Link } from "./Link";

interface QuotePageProps extends DailyQuote {
  dateRef?: Ref<HTMLButtonElement>;
  /** Hides the page from the keyboard and screen readers. */
  inert?: boolean;
  /** Runs when a click on the date looks likely, to load the dates early. */
  onDateHover?: () => void;
  onDateClick?: () => void;
  /** Given when the page shows a day other than today. */
  onToday?: () => void;
}

export function QuotePage({
  date,
  quote,
  dateRef,
  inert,
  onDateHover,
  onDateClick,
  onToday,
}: QuotePageProps) {
  return (
    <div
      className="page-margins flex min-h-svh flex-col justify-between gap-12 pb-4 pt-7 sm:pb-7 sm:pt-14"
      inert={inert}
    >
      <header className="flex max-w-[700px] items-center justify-between text-[1.125rem] sm:text-[1.25rem]">
        <p className="italic">{formatVirtue(quote.virtue)}</p>
        {date && (
          <button
            aria-haspopup="dialog"
            className="quiet-button"
            onClick={onDateClick}
            onFocus={onDateHover}
            onPointerEnter={onDateHover}
            ref={dateRef}
            title="See other days"
            type="button"
          >
            <time dateTime={date}>{formatDate(date)}</time>
          </button>
        )}
      </header>

      <main className="max-w-[700px]">
        <h1 className="sr-only">Memento Morning</h1>
        <blockquote className="text-pretty text-[1.875rem] leading-[1.24] tracking-[-0.015em] sm:text-[2.875rem]">
          {quote.text}
        </blockquote>
        <p className="mt-6 text-[1.125rem] text-secondary sm:mt-[1.875rem]">
          {quote.source}
        </p>
        <p className="mt-9 text-balance text-[1.3125rem] italic leading-[1.45] sm:mt-12">
          {quote.question}
        </p>
      </main>

      <footer className="flex max-w-[700px] items-center justify-between text-[1.0625rem]">
        <Link className="quiet-link" href="/about">
          Memento Morning
        </Link>
        {onToday && (
          <button className="quiet-button" onClick={onToday} type="button">
            Back to today
          </button>
        )}
      </footer>
    </div>
  );
}
