# Memento Morning

A quiet daily stoic practice. One quote, one moment, each morning.

[Visit Memento Morning](https://mementomorning.com)

Memento Morning serves a single stoic quote each day — no feeds, no archives, no accounts. You open it, you read it, you sit with it. The quote is the hero, accompanied by a reflection prompt and a subtle virtue label tying it back to one of stoicism's four cardinal virtues: wisdom, courage, justice, and temperance.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4
- **Data:** Cloudflare D1 (SQLite)
- **Icons:** Phosphor Icons (light weight)
- **Hosting:** Cloudflare Workers

## Public Pages

The production site includes a few crawlable foundation pages:

- [Home](https://mementomorning.com/)
- [About](https://mementomorning.com/about)
- [What Is Memento Mori?](https://mementomorning.com/memento-mori)
- [FAQ](https://mementomorning.com/faq)
- [Privacy Policy](https://mementomorning.com/privacy)

Canonical URLs, Open Graph metadata, structured data, route HTML files, `sitemap.xml`, and `robots.txt` are generated during the Vite build from the public route manifest in [`src/seo/routes.ts`](src/seo/routes.ts).

## Getting Started

### Prerequisites

- Node.js 22.19+

A Cloudflare account is only needed to deploy.

### Setup

```bash
npm install
npm run db:migrate
```

This creates a local D1 database from [`migrations/`](migrations/), with no quotes in it. The site shows a fallback quote until you [import some](docs/importing-quotes.md).

### Content Development

The [`content/`](content/) folder is the working space for drafting and reviewing quotes before import. It includes a [Content Guide](content/CONTENT-GUIDE.md) with schema rules, quality standards, and coverage goals, plus an [Agent Prompts](content/AGENT-PROMPTS.md) reference for using AI agents to help develop content at scale.

### Importing Quotes

See the [Importing Quotes Guide](docs/importing-quotes.md) for instructions on loading finalized content from CSV files into D1.

### Development

```bash
npm run dev:api   # quote API on port 8787
npm run dev       # site with hot reload, in a second terminal
```

To run the built site exactly as Cloudflare serves it, use `npm run preview`.

### Deploying

See the [Deployment Guide](docs/deploying-to-cloudflare.md) for deploying to Cloudflare, including the move from Vercel and Supabase.

### Tests

```bash
npm test
```

### Technical SEO Checks

```bash
npm run preview
```

After preview starts, verify:

- `http://localhost:8787/sitemap.xml`
- `http://localhost:8787/robots.txt`
- Direct route loads such as `http://localhost:8787/about`

## How It Works

The app determines the visitor's local date, then asks the Worker for the most recent quote matching that month and day. This allows year-over-year rotation — add quotes for 2027 and they'll automatically take priority over 2026 entries for the same dates.

If no quote exists for today, a fallback quote from Seneca is displayed.

## Content Model

Each daily entry has four fields:

| Field | Description |
|-------|-------------|
| `quote_text` | The stoic quote |
| `attribution` | Source (e.g., "Marcus Aurelius, Meditations V.16") |
| `reflection` | A prompt connecting the quote to daily life |
| `virtue` | One of: `wisdom`, `courage`, `justice`, `temperance` |

## License

This project is open source under the [MIT License](LICENSE).

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, content guidance, and pull request expectations.

---

Made with love by 13 Guys Named Ed in sunny Clearwater, Florida.
