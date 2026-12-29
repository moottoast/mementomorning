# Deploying to Cloudflare

Memento Morning runs as one Cloudflare Worker. It serves the built files in `dist/`, puts the day's quote into the home page, and answers `GET /api/quote?date=YYYY-MM-DD`.

```mermaid
flowchart LR
  B[Browser] -->|home page, /api/quote| W[Worker with the quotes built in]
  B -->|other pages, JS, CSS, font| A[Static assets]
```

There is no database, and there are no secrets or environment variables to set. Quotes change when the site is deployed.

## First deploy

1. Sign in: `npx wrangler login`. If you use Wrangler with more than one Cloudflare account, create a [profile](https://developers.cloudflare.com/workers/wrangler/profiles/) for this one and add `--profile <name>` to every command below that uses `npx wrangler`.
2. Deploy: `npm run deploy`

Wrangler prints a `workers.dev` address. Check it before touching DNS.

## Moving from Vercel and Supabase

The order matters, because Vercel keeps serving the live site until the last step.

1. **Stop Vercel's automatic deploys** before this change is merged to `main`. In the Vercel project, go to **Settings > Git** and disconnect the repository. The current deployment stays up. If Vercel builds the new code, nothing there can supply the quote and visitors get the fallback.
2. **Do the first deploy** above. The old Supabase quotes are not carried over.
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

## Troubleshooting

- **The Seneca fallback quote shows:** the date is missing from its file in `content/quotes/`, or the browser could not reach the site.
- **A quote change is not live:** the change is merged but not deployed. Quote answers are also cached for five minutes.
