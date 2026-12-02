# Barks Woodworks

Website for Dave Barks, trim and finish carpenter in Bozeman, Montana: https://barkswoodworks.com

Astro site, hosted on Cloudflare (Dave's account). Read [AGENTS.md](AGENTS.md) and [SITE.md](SITE.md) before changing anything.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Keys and tokens

None. The site is static files only; no secrets are needed to build or deploy.

Outside the repo, in Dave's Cloudflare account:

- **Worker `forms-email-forwarder`** (edited in the dashboard, not deployed from here). Email Routing sends forms@barkswoodworks.com to it, and it forwards each message to barks.da@gmail.com and charlie@barks.co. Both must stay verified destination addresses. Without it, Tally quote-form notifications stop arriving (submissions are still saved in Tally).
