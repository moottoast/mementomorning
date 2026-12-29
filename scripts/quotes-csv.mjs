// Turns quote CSVs (ours, or a Supabase table export) into upsert SQL for D1.

const REQUIRED = ["date", "quote_text", "attribution", "reflection", "virtue"];
const VIRTUES = ["wisdom", "courage", "justice", "temperance"];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const input = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < input.length; i++) {
    const char = input[i];

    if (quoted) {
      if (char === '"' && input[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (quoted) throw new Error("Unclosed double quote in CSV.");
  if (field || row.length) rows.push([...row, field]);

  return rows.filter((cells) => cells.some((cell) => cell !== ""));
}

function isRealDate(value) {
  const date = new Date(`${value}T00:00:00Z`);
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().startsWith(value)
  );
}

export function readQuotes(text, name = "CSV") {
  const [header = [], ...rows] = parseCsv(text);
  const missing = REQUIRED.filter((column) => !header.includes(column));
  if (missing.length) {
    throw new Error(`${name}: missing column(s) ${missing.join(", ")}`);
  }

  const seen = new Set();
  return rows.map((cells, index) => {
    const where = `${name}, row ${index + 2}`;
    if (cells.length !== header.length) {
      throw new Error(
        `${where}: expected ${header.length} fields, found ${cells.length}`
      );
    }

    const quote = Object.fromEntries(header.map((key, i) => [key, cells[i]]));
    const empty = REQUIRED.filter((column) => !quote[column].trim());
    if (empty.length) throw new Error(`${where}: empty ${empty.join(", ")}`);
    if (!isRealDate(quote.date)) {
      throw new Error(`${where}: bad date "${quote.date}"`);
    }
    if (!VIRTUES.includes(quote.virtue)) {
      throw new Error(`${where}: bad virtue "${quote.virtue}"`);
    }
    if (seen.has(quote.date)) {
      throw new Error(`${where}: duplicate date ${quote.date}`);
    }
    seen.add(quote.date);
    return quote;
  });
}

const literal = (value) => `'${value.replaceAll("'", "''")}'`;

export function toUpsertSql(quotes) {
  return quotes
    .map(
      (quote) =>
        `INSERT INTO quotes (${REQUIRED.join(", ")}) VALUES (${REQUIRED.map(
          (column) => literal(quote[column])
        ).join(", ")}) ON CONFLICT (date) DO UPDATE SET ${REQUIRED.slice(1)
          .map((column) => `${column} = excluded.${column}`)
          .join(", ")};`
    )
    .join("\n");
}
