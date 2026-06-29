# Contributing to Memento Morning

Thanks for helping make Memento Morning quieter, clearer, and more useful.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Supabase URL and anon key to `.env.local`.

## Before Opening a Pull Request

Run the core checks:

```bash
npm run lint
npm run build
npx vitest run
```

If you add a public page, add it to `src/seo/routes.ts` so canonical URLs,
metadata, generated route HTML, and `sitemap.xml` stay in sync.

## Content Contributions

Quote content should follow `content/CONTENT-GUIDE.md`. Keep reflections plain,
brief, and connected to daily practice rather than motivational filler.

## Pull Request Notes

Please describe:

- what changed
- why it changed
- how you tested it
- whether content, database, or deployment steps are required
