# Barks Woodworks

Site-specific rules. The shared rules are in [AGENTS.md](AGENTS.md) (copied from the LLLC repos; the Notion, claim and Review-queue parts don't apply here).

## What it is

Website for **Dave Barks**, Charlie's brother: a master trim and finish carpenter in Bozeman, Montana. Mainly a site Dave can show people, and secondly a way to get found by local builders on Google.

- Who he works for: builders and general contractors on **new builds and additions only** (no remodels or repairs). He installs the materials the builder supplies; he does **not** supply materials. Trim, doors and cabinet installs. He no longer frames (but has the background).
- Pricing: **hourly**, by his choice. Never write "bids by the house" or quote a rate.
- Don't claim "licensed and insured" (Charlie's call, Nov 29, 2026).
- Service area: Bozeman, Belgrade, Livingston, Big Sky, Manhattan, Three Forks, Four Corners, Gallatin Gateway (Gallatin and Park counties). Matches his Google Business Profile.
- Contact: 406-210-3947 (calls and texts), dave@barkswoodworks.com (forwards to his Gmail through Cloudflare Email Routing; his Gmail never appears on the site).

- Live: https://barkswoodworks.com (went live Nov 29, 2026). www and http redirect there with a 301 (Dec 8, 2026).
- Hosting: Dave's own Cloudflare account (not Charlie's LLLC account). Worker `barks-woodworks`, static files only, connected to this repo with Workers Builds (build `npm run build`, deploy `npx wrangler deploy`). Every push to `main` goes live in about 1 to 2 minutes. Every other branch gets a preview at `https://<branch>-barks-woodworks.cf23-690.workers.dev` (kept on by `"preview_urls": true` in `wrangler.jsonc`; without it every deploy to main switched the dashboard Preview toggle off, found Dec 2, 2026. If a preview shows "There is nothing here yet", check barks-woodworks → Domains → Preview toggle); check it, then open a pull request for Charlie.
- The Cloudflare GitHub app only sees repos picked in GitHub → Settings → Applications → Cloudflare Workers and Pages. barks-woodworks was added Nov 29, 2026; without it, pushes don't build and Cloudflare says the project is "disconnected from your Git account".
- Always Use HTTPS is on in Dave's Cloudflare (SSL/TLS → Edge Certificates, turned on Dec 2, 2026), so http redirects to https.
- DNS (Dave's Cloudflare): barkswoodworks.com is a Worker custom domain. www is a proxied placeholder A record (192.0.2.1, nothing behind it) and the Redirect Rule "Redirect from WWW to root" 301s it to barkswoodworks.com, keeping path and query (Dec 8, 2026). Don't make www a Worker custom domain again or add it back to wrangler.jsonc. The MX/SPF/DKIM records belong to Email Routing; don't delete them. The old Namecheap parking and email-forwarding records were removed Nov 29, 2026.
- If a build fails, the live site stays on the last good version; Cloudflare shows "Latest build failed" on the Worker. Nothing else depends on this site.

## Voice

Not the LLLC voice. This is Dave: plain-spoken, dependable, funny. He loves to kid people and is an excellent BBQ cook; a little humor is welcome (the Meet Dave section, the FAQ, the 404). Write to builders first, homeowners second. No em dashes.

## Pages

| Page | Status |
|---|---|
| Home `/` | Live (Nov 29, 2026) |
| Services: `/trim-finish-carpentry/`, `/door-installation/`, `/cabinet-installation/` | Built (Nov 29, 2026). One template, `src/pages/[service].astro`; copy in `src/lib/pages.js` |
| `/for-builders/` | Built (Nov 29, 2026) |
| `/contact/` | Built (Dec 2, 2026). Embeds the Tally quote form; header Contact link and every "Request a quote" button point here |
| Town pages `/trim-carpenter-<town>-mt/` | Bozeman, Belgrade, Livingston built (Nov 29, 2026) from `src/pages/trim-carpenter-[town]-mt.astro`, copy in `src/lib/pages.js`. Only facts Dave has confirmed; add real local projects as he sends them. A new town gets a page only with its own projects or text from Dave; thin copy-paste town pages hurt rankings. Towns without a page show as plain text (`slug` in `src/lib/site.js`). |

Every page has one h1, a unique title, FAQ and breadcrumb schema; the business schema (HomeAndConstructionBusiness, areaServed) is in `Layout.astro`. Every page shares one 1200x630 share image (the cherry kitchen, cropped in `Layout.astro`) with Open Graph and Twitter tags; swap `shareSource` there when a better finished-work photo arrives. The 404 page is `noindex` with no canonical. On the homepage, towns with a page are cards and the rest are one plain sentence, so nothing looks tappable that isn't. The homepage title targets the brand and "builders"; the Bozeman page owns "Trim Carpenter in Bozeman, MT" so they don't compete.

Approved layout: the Claude design canvas "Barks Woodworks — New Site Design" (homepage and the Belgrade town template).

## Data

Business details, towns and services are in `src/lib/site.js` (hand-edited). Photos are in `src/assets/` and go through Astro's image pipeline (WebP, sized).

## Brand

From the wolf logo. Until ACSS is generated these live in `src/styles/acss-standin.css`; copy them into the ACSS dashboard on Barks.co for this site's `acss/settings.json`.

| Role | ACSS role | Value |
|---|---|---|
| Teal (buttons, links) | primary | `oklch(0.52 0.085 190)` |
| Mustard gold (call buttons, eyebrows on dark) | secondary | `oklch(0.79 0.14 75)` |
| Charcoal (dark sections) | base / bg-dark | `oklch(0.2 0.01 230)` |
| Warm off-white page | bg-ultra-light | `oklch(0.97 0.008 80)` |
| Radius | radius | 10px |

Fonts: **Barlow Condensed** 700/800 for headings (self-hosted WOFF2 in `public/fonts/`), **Source Sans 3** variable for body (`@fontsource-variable/source-sans-3`). Inter avoided per design.md.

## ACSS status

**Not generated yet.** `src/styles/acss-standin.css` defines only documented ACSS token names and button classes with this site's values, so components are already written against ACSS. To switch:

1. On Charlie's Mac: set this site's brand values on Barks.co, run `scripts/acss-sync.sh --export`, then `scripts/acss-sync.sh` (see agent-docs/acss-workflow.md).
2. In `Layout.astro`, replace the `acss-standin.css` import with the generated `src/styles/acss/*.css`.
3. Delete `acss-standin.css`. Check the homepage at phone and desktop width; the bridge may need the section content-width rule (agent-docs/acss/widths.md).

This site counts toward Charlie's ACSS license seats (he approved it).

## Quote form (Tally)

- Form `7X2Z72` ("Request a Quote — Barks Woodworks") in a free Tally account signed up as **forms@barkswoodworks.com** (Charlie gets the login codes). Edit questions in Tally; the site only embeds it, so form edits need no deploy. Public link: https://tally.so/r/7X2Z72
- Tally emails each submission to forms@barkswoodworks.com. Cloudflare Email Routing sends forms@ to the Worker `forms-email-forwarder` (in Dave's Cloudflare, not in this repo), which forwards to Dave's Gmail and charlie@barks.co. dave@barkswoodworks.com still forwards straight to Dave.
- Free Tally can't change the notification "To" address; that's why forms@ exists.
- Dec 2, 2026: removed the Remodel choice (and its heads-up text and logic rule) and renamed "Plans or photos" to "Photos". The site doesn't ask people to send plans for a quote.

Before-done answers (AGENTS.md):
1. **When does the live site show it?** Nothing rebuilds. A submission goes straight to Tally and out by email within a minute. The page itself is static.
2. **Schedules?** None involved.
3. **If it fails, who finds out?** Every submission is also kept under Submissions in the Tally account, so a lost email can be recovered. If the forwarder Worker errors, Cloudflare shows it under Email Routing → Activity log. Not yet in a daily health check.
4. **Another site depends on it?** No.
5. **New keys or Workers?** The `forms-email-forwarder` Worker, listed in the README.

## Open items

- Window trim photos have Dave's old red captions burned into the image. Replace with clean photos when he sends new ones.
- Waiting on Dave: recent job photos labeled by town, a builder testimonial.
- Door page's only photo is the kitchen. Use a door photo when Dave sends one.
- Wolf logo source is only 89px wide, a little soft on sharp phones. Replace `src/assets/logo-wolf.jpg` with a ~150px or larger export when one turns up.
- Google Search Console: add the site and submit `https://barkswoodworks.com/sitemap-index.xml`.
- `npm install` prints `npm warn deprecated node-domexception@1.0.0`. It comes from wrangler (wrangler → cloudflare 5.2.0 → formdata-node 4), not this site, and is harmless; it goes away when wrangler moves to `cloudflare` 7 (cloudflare/cloudflare-typescript#2660). An npm override of formdata-node would also silence it but touches wrangler's deploy upload path, so it was left alone (Dec 18, 2026).
