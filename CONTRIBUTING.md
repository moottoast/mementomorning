# Contributing to Memento Morning

Thanks for helping make Memento Morning quieter, clearer, and more useful.

## Local Setup

```bash
npm install
npm run db:migrate
npm run quotes:import -- content/*.csv
npm run dev:api   # in one terminal
npm run dev       # in another
```

No account or keys are needed for local development.

## Before Opening a Pull Request

Run the core checks:

```bash
npm run lint
npm run build
npm test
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
