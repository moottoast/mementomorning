// Usage: npm run quotes:import -- [--remote] [--profile name] file.csv [more.csv ...]
// Writes to the local database unless --remote is given.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { readQuotes, toUpsertSql } from "./quotes-csv.mjs";

const usage =
  "Usage: npm run quotes:import -- [--remote] [--profile name] file.csv [more.csv ...]";

let options;
try {
  options = parseArgs({
    allowPositionals: true,
    options: { remote: { type: "boolean" }, profile: { type: "string" } },
  });
} catch {
  options = { values: {}, positionals: [] };
}

const { values, positionals: files } = options;
const target = values.remote ? "--remote" : "--local";
const profile = values.profile ? ["--profile", values.profile] : [];

if (!files.length) {
  console.error(usage);
  process.exit(1);
}

let quotes;
try {
  // Check every file before writing anything.
  quotes = files.flatMap((file) =>
    readQuotes(readFileSync(file, "utf8"), file)
  );
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

if (!quotes.length) {
  console.error("No quotes found.");
  process.exit(1);
}

const dir = mkdtempSync(path.join(tmpdir(), "quotes-"));
try {
  const sqlFile = path.join(dir, "quotes.sql");
  writeFileSync(sqlFile, toUpsertSql(quotes));
  execFileSync(
    "npx",
    ["wrangler", "d1", "execute", "DB", target, ...profile, "--yes", "--file", sqlFile],
    { stdio: "inherit" }
  );
  console.log(`Imported ${quotes.length} quotes (${target.slice(2)}).`);
} catch {
  process.exitCode = 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
