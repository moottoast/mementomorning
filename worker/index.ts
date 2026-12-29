export interface Env {
  DB: D1Database;
}

const QUOTE_FOR_DAY = `
  SELECT id, date, quote_text, attribution, reflection, virtue, created_at
  FROM quotes
  WHERE substr(date, 6) = ?
  ORDER BY date DESC
  LIMIT 1
`;

function parsePart(value: string | null, max: number) {
  if (!value || !/^\d{1,2}$/.test(value)) {
    return null;
  }

  const number = Number(value);
  return number >= 1 && number <= max ? String(number).padStart(2, "0") : null;
}

async function getQuote(request: Request, url: URL, env: Env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return Response.json(
      { error: "Method not allowed." },
      { status: 405, headers: { Allow: "GET, HEAD" } }
    );
  }

  const month = parsePart(url.searchParams.get("month"), 12);
  const day = parsePart(url.searchParams.get("day"), 31);

  if (!month || !day) {
    return Response.json(
      { error: "month and day are required." },
      { status: 400 }
    );
  }

  try {
    const quote = await env.DB.prepare(QUOTE_FOR_DAY)
      .bind(`${month}-${day}`)
      .first();

    return Response.json(
      { quote },
      { headers: { "Cache-Control": "public, max-age=300" } }
    );
  } catch (error) {
    console.error("Quote lookup failed", error);
    return Response.json({ error: "Quote lookup failed." }, { status: 500 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/quote") {
      return getQuote(request, url, env);
    }

    return Response.json({ error: "Not found." }, { status: 404 });
  },
} satisfies ExportedHandler<Env>;
