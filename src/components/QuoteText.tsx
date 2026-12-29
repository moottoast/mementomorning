import type { Quote } from "../quotes/quote";

/** The quote, its source and its question. */
export function QuoteText({ quote }: { quote: Quote }) {
  return (
    <>
      <blockquote className="text-pretty text-[1.875rem] leading-[1.24] tracking-[-0.015em] sm:text-[2.875rem]">
        {quote.text}
      </blockquote>
      <p className="mt-6 text-[1.125rem] text-secondary sm:mt-[1.875rem]">
        {quote.source}
      </p>
      <p className="mt-9 text-balance text-[1.3125rem] italic leading-[1.45] sm:mt-12">
        {quote.question}
      </p>
    </>
  );
}
