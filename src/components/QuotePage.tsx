import type { DailyQuote } from "../quotes/quote";
import { Link } from "./Link";

function formatQuoteDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function QuotePage({ date, quote }: DailyQuote) {
  const virtue = quote.virtue.charAt(0).toUpperCase() + quote.virtue.slice(1);

  return (
    <div className="page-margins flex min-h-svh flex-col justify-between gap-12 pb-4 pt-7 sm:pb-7 sm:pt-14">
      <header className="flex max-w-[700px] justify-between text-[1.125rem] sm:text-[1.25rem]">
        <p className="italic">{virtue}</p>
        <time className="text-secondary" dateTime={date}>
          {formatQuoteDate(date)}
        </time>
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

      <footer className="flex">
        <Link className="quiet-link text-[1.0625rem]" href="/about">
          Memento Morning
        </Link>
      </footer>
    </div>
  );
}
