---
title: Local Development
icon: terminal
order: 2
description: Start the MOJ site and Serverless Functions on your machine.
---

# Local Development

## Requirements

- Node.js 24 (`package.json` declares `engines.node: 24.x`)
- npm
- A reachable MongoDB Atlas instance (or equivalent MongoDB deployment)

## Start

```bash
npm install
# create .env.local from .env.example and fill in real values; never commit it
npm run serve                 # http://127.0.0.1:3000
node tools/serve.mjs 3100     # use a different port
```

`tools/serve.mjs` reproduces the production request shape locally:

- Serves static files and maps `/api/<name>` to `api/<name>.js`.
- Generates clean-URL page rewrites from `vercel.json`; there is no hand-maintained route list.
- Rewrites external HTML `src`/`href` URLs to `/__cdn/x?u=…`, downloads them once, and caches them under `.dev-cache/cdn` (safe to delete); external CSS `url()` and `@import` references are cached too.
- Serves HTML with `no-store`, so page changes appear on refresh.
- Reloads API **entry modules** on every request by default; shared ESM dependencies under `lib/` stay cached. **Restart the server (or use a fresh port) after editing `lib/`.**
- `--no-reload` or `SERVE_NO_RELOAD=1`: cache API modules like production; `DEV_VERBOSE=1` logs endpoint timings.
- `/ai/...` goes to `api/ai.js`, matching the production rewrite.

## Directory overview

| Path | Purpose |
|---|---|
| `*.html` | Multi-page application pages |
| `api/` | Vercel Serverless endpoints, grouped by feature |
| `lib/` | Shared server code: auth, Mongo pool, judging, AI helpers |
| `assets/js/core/` | Client foundation: transport, auth, catalog cache, preferences |
| `assets/js/pages/` | Per-page scripts |
| `assets/css/` | Hand-written CSS and theme variables |
| `tools/` | Local server, bundle, generation, and audit scripts |
| `tests/` | Node test suite (`node:test`) |

## After changing code

```bash
npm run check:syntax      # JS/JSON syntax
npm run version:assets    # refresh the asset manifest
npm test
```

Start a new page with `npm run new:page`:

```bash
node tools/new-page.mjs stats --title "Statistics" --icon fa-chart-simple --public
```

See [Asset Versioning](/dev/assets.html) and [Testing & Checks](/dev/testing.html) for more.

::: warning Authenticated pages

Use Playwright to intercept `**/api/**` with fixture data when testing logged-in pages. Do not rely on real student accounts.

:::
