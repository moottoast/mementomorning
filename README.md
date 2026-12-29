# Memento Morning

A quiet daily stoic practice. One quote, one moment, each morning.

[Visit Memento Morning](https://mementomorning.com)

Memento Morning serves a single stoic quote each day — no feeds, no streaks, no accounts. You open it, you read it, you sit with it. The quote is the hero, accompanied by a reflection prompt and a subtle virtue label tying it back to one of stoicism's four cardinal virtues: wisdom, courage, justice, and temperance.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4
- **Quotes:** JSON files in [`content/quotes/`](content/quotes)
- **Type:** Newsreader, served from the site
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
```

### Quotes

Each month is one file in [`content/quotes/`](content/quotes). The [Content Guide](content/CONTENT-GUIDE.md) covers the format, sources and quality standards.

### Development

```bash
npm run dev:api   # quotes, on port 8787 (run "npm run build" once first)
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

The Worker picks the quote for the visitor's date, using the time zone Cloudflare gives for the connection, and sends it with the page. In the browser, the app checks the date against the visitor's own clock and fetches another quote if they differ, or when a new day starts in an open tab.

Clicking the date opens a column of days to scroll through, covering half a year each way. The browser downloads the other quotes only then. Days with no quote are left out of the column.

Quotes repeat every year. A day with no quote shows a fallback from Seneca.

## Content Model

Each daily entry has four fields:

| Field | Description |
|-------|-------------|
| `text` | The stoic quote |
| `source` | Author, work and passage (e.g., "Marcus Aurelius, Meditations 5.16") |
| `question` | A prompt connecting the quote to daily life |
| `virtue` | One of: `wisdom`, `courage`, `justice`, `temperance` |

## License

This project is open source under the [MIT License](LICENSE).

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, content guidance, and pull request expectations.

---

Made with love by 13 Guys Named Ed in sunny Clearwater, Florida.
