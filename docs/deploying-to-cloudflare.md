# Deploying to Cloudflare

Memento Morning runs as one Cloudflare Worker. The Worker serves the built files in `dist/` and answers `GET /api/quote?month=M&day=D` from a D1 database.

```mermaid
flowchart LR
  B[Browser] -->|pages, JS, CSS| A[Static assets]
  B -->|/api/quote| W[Worker]
  W --> D[(D1: quotes)]
```

The browser never talks to the database. The API is read only, and there are no secrets or environment variables to set. Quotes are written with Wrangler, which needs a Cloudflare sign-in.

## First deploy

1. Sign in: `npx wrangler login`. If you use Wrangler with more than one Cloudflare account, create a [profile](https://developers.cloudflare.com/workers/wrangler/profiles/) for this one and add `--profile <name>` to every command below that uses `npx wrangler`.
2. Create the database: `npx wrangler d1 create mementomorning`
3. Put the `database_id` it prints in the `d1_databases` entry in `wrangler.jsonc`, and commit it. It is an identifier, not a secret.
4. Create the table: `npm run db:migrate -- --remote`
5. Deploy: `npm run deploy`

Wrangler prints a `workers.dev` address. Check it before touching DNS. Quotes can be loaded any time after this (see [Importing Quotes](importing-quotes.md)).

## Moving from Vercel and Supabase

The order matters, because Vercel keeps serving the live site until the last step.

1. **Stop Vercel's automatic deploys** before this change is merged to `main`. In the Vercel project, go to **Settings > Git** and disconnect the repository. The current deployment stays up. If Vercel builds the new code, the quote request has nothing to answer it and visitors get the fallback quote.
2. **Do the first deploy** above. The new database starts empty: the old Supabase quotes are not carried over. The site shows the fallback quote until new ones are imported.
3. **Add the domain to Cloudflare.** Under **Domains**, choose **Onboard a domain** and enter `mementomorning.com`. Compare the imported records with the Route 53 hosted zone, because the scan can miss some. As of 2026-12-29 public DNS shows:

   | Name | Type | Value |
   |------|------|-------|
   | `mementomorning.com` | A | `216.198.79.1` (Vercel) |
   | `www` | CNAME | `6579821881ad68ad.vercel-dns-017.com` (Vercel) |
   | `mementomorning.com` | TXT | `google-site-verification=…` (keep this one) |

   Set the A and CNAME records to **DNS only** for now, so the site keeps running on Vercel through the nameserver change.
4. **Change the nameservers in AWS.** In the Route 53 console, go to **Registered domains > mementomorning.com > Actions > Edit name servers**. Replace the four `awsdns` servers with the two that Cloudflare assigned, then choose **Update**. DNSSEC is not on for this domain, so there is nothing to turn off first. The registration stays at AWS.
5. **Wait for the domain to show Active** in Cloudflare. Resolvers can hold the old nameservers for up to two days, so leave the Route 53 hosted zone alone until then. Both sets of nameservers point to Vercel in the meantime.
6. **Switch the site to the Worker.** First check that **SSL/TLS > Edge Certificates** shows an active certificate. Delete the A record for `mementomorning.com`, then open the Worker's **Domains** tab and add `mementomorning.com` as a custom domain. Do these back to back.
7. **Point `www` at the main domain.** Change the `www` record to a proxied CNAME to `mementomorning.com`, and add a redirect rule from `www` to the root domain.
8. **Check two zone settings.**
   - Under **SSL/TLS > Edge Certificates**, turn on **Always Use HTTPS**. It is off by default.
   - Cloudflare adds its Web Analytics script to every page of the domain. The privacy page and FAQ describe it, so update them if you turn it off under **Web Analytics > Manage site**.
9. **Check the live site**, then leave Vercel and Supabase in place for a week before deleting them.

**To roll back** after step 6, remove the custom domain from the Worker and put the Vercel A record back as **DNS only**.

## Deploying on every push

Connect the repository under the Worker's **Settings > Builds**:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

Migrations are not part of the build. Run `npm run db:migrate -- --remote` yourself before you merge a change that needs one.

## Troubleshooting

- **The Seneca fallback quote shows:** open `/api/quote?month=M&day=D`. `{"quote":null}` means there is no row for that day. A 500 means the database is missing its table or binding, and the Worker's logs say which.
- **The site looks right but the quote is stale:** quote responses are cached for five minutes.
