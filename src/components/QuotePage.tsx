import type { Ref } from "react";
import { formatDate, formatVirtue, type DailyQuote } from "../quotes/quote";
import { Link } from "./Link";
import { QuoteText } from "./QuoteText";

interface QuotePageProps extends DailyQuote {
  dateRef?: Ref<HTMLButtonElement>;
  /** Hides the page, also from the keyboard and screen readers. */
  hidden?: boolean;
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
  hidden = false,
  onDateHover,
  onDateClick,
  onToday,
}: QuotePageProps) {
  return (
    <div
      className={`page-margins flex min-h-svh flex-col justify-between gap-12 pb-4 pt-7 sm:pb-7 sm:pt-14 ${hidden ? "invisible" : ""}`}
      data-view="page"
    >
      <header className="flex max-w-[700px] items-center justify-between text-[1.125rem] sm:text-[1.25rem]">
        <p className="italic" data-morph="virtue">{formatVirtue(quote.virtue)}</p>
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
            <time data-morph="date" data-morph-key={date} dateTime={date}>
              {formatDate(date)}
            </time>
          </button>
        )}
      </header>

      <main className="max-w-[700px]">
        <h1 className="sr-only">Memento Morning</h1>
        <div data-morph="quote" data-morph-key={quote.text}>
          <QuoteText quote={quote} />
        </div>
      </main>

      <footer
        className="flex max-w-[700px] items-center justify-between text-[1.0625rem]"
        data-fade
      >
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
