# Importing Quotes into Memento Morning

## CSV Format

Your CSV file needs these columns:

```csv
date,quote_text,attribution,reflection,virtue
2027-01-01,"Your quote here, with commas.","Marcus Aurelius, Meditations V.1",Your reflection question?,wisdom
```

**Rules:**
- `date`: format `YYYY-MM-DD`, one row per date
- `virtue`: one of `wisdom`, `courage`, `justice`, `temperance`
- Wrap any field that contains commas in double quotes
- Other columns are ignored

## Import

Try it on your local database first:

```bash
npm run db:migrate
npm run quotes:import -- content/2027-01-01_to_2027-01-31.csv
```

Then load the live one:

```bash
npm run quotes:import -- --remote content/2027-01-01_to_2027-01-31.csv
```

Add `--profile <name>` if you use a Wrangler profile for this Cloudflare account.

You can pass several files at once. Every row in every file is checked before anything is written, and a bad row stops the import with its file and row number.

If a date already has a quote, the import replaces it. There is no need to delete rows first.

## Back Up First

Before a large import, save a copy of the live database:

```bash
npx wrangler d1 export mementomorning --remote --output quotes-backup.sql
```

## Check the Result

Count the rows in a range:

```bash
npx wrangler d1 execute DB --remote --command \
  "SELECT COUNT(*) FROM quotes WHERE date BETWEEN '2027-01-01' AND '2027-01-31'"
```

Find gaps:

```bash
npx wrangler d1 execute DB --remote --command \
  "WITH RECURSIVE days(date) AS (SELECT '2027-01-01' UNION ALL SELECT date(date, '+1 day') FROM days WHERE date < '2027-01-31') SELECT date FROM days WHERE date NOT IN (SELECT date FROM quotes)"
```

## Tips

- Quotes repeat every year. For a given month and day, the newest year wins, so a `2027-01-01` row takes over from `2026-01-01`.
- A day with no quote in any year shows the Seneca fallback.
