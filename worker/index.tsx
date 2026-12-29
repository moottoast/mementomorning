import { renderToString } from "react-dom/server";
import { QuotePage } from "../src/components/QuotePage";
import { quoteFor } from "../src/quotes/calendar";
import { localDate, type DailyQuote } from "../src/quotes/quote";

export interface Env {
  ASSETS: Fetcher;
}

const EMPTY_ROOT = '<div id="root"></div>';

function isRealDate(value: string | null): value is string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

function getQuote(request: Request, url: URL) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return Response.json(
      { error: "Method not allowed." },
      { status: 405, headers: { Allow: "GET, HEAD" } }
    );
  }

  const date = url.searchParams.get("date");

  if (!isRealDate(date)) {
    return Response.json(
      { error: "date is required, as YYYY-MM-DD." },
      { status: 400 }
    );
  }

  const daily: DailyQuote = { date, quote: quoteFor(date) };
  return Response.json(daily, {
    headers: { "Cache-Control": "public, max-age=300" },
  });
}

/** Puts today's quote into the home page, using the visitor's time zone. */
async function getHome(request: Request, env: Env) {
  // A conditional request would get an empty 304 for a page that has changed.
  const headers = new Headers(request.headers);
  headers.delete("If-None-Match");
  headers.delete("If-Modified-Since");
  const page = await env.ASSETS.fetch(new Request(request, { headers }));

  if (request.method !== "GET" || page.status !== 200) {
    return page;
  }

  const timeZone = (request.cf?.timezone as string | undefined) ?? "UTC";
  const date = localDate(new Date(), timeZone);
  const daily: DailyQuote = { date, quote: quoteFor(date) };
  const body = renderToString(<QuotePage {...daily} />);
  const data = JSON.stringify(daily).replaceAll("<", "\\u003c");

  const html = (await page.text()).replace(
    EMPTY_ROOT,
    () =>
      `<div id="root">${body}</div>` +
      `<script id="daily-quote" type="application/json">${data}</script>`
  );

  const responseHeaders = new Headers(page.headers);
  responseHeaders.delete("ETag");
  responseHeaders.delete("Content-Length");
  // The page depends on the visitor's date, so it can't be shared or reused.
  responseHeaders.set("Cache-Control", "private, no-store");
  return new Response(html, { headers: responseHeaders });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return getHome(request, env);
    }

    if (url.pathname === "/api/quote") {
      return getQuote(request, url);
    }

    return Response.json({ error: "Not found." }, { status: 404 });
  },
} satisfies ExportedHandler<Env>;
