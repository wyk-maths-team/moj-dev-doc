---
title: Local Development
icon: terminal
order: 2
description: Install dependencies, configure .env.local, run the local server, and work on pages and APIs.
---

# Local Development

This page covers running the main MOJ site on your machine, what the local server emulates (and what it does not), and the everyday edit–verify loop.

## Requirements

- Node.js 24 (`package.json` declares `engines.node: 24.x`)
- npm
- A reachable MongoDB Atlas deployment (or a local MongoDB instance) for anything that touches data
- Optional: `vercel` CLI for previewing deployment behaviour, Playwright for authenticated-page tests

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the local environment file. Start from the fully commented `.env.example` and keep it out of Git:

   ```bash
   cp .env.example .env.local
   ```

   At minimum fill `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET`, and `ALLOWED_DOMAIN`. See [Environment Variables](/guide/environment.html) for every option.

3. Start the server:

   ```bash
   npm run serve                 # http://127.0.0.1:3000
   node tools/serve.mjs 3100     # custom port
   PORT=3100 npm run serve       # or set PORT
   ```

4. Open <http://127.0.0.1:3000/index.html> (or the clean URL `/`).

## How `tools/serve.mjs` works

`tools/serve.mjs` is a small Express server that reproduces the production request shape without deploying to Vercel.

- **Binding**: it listens on `127.0.0.1` only. The port comes from the first CLI argument, then `PORT`, then `3000`.
- **Static files**: files in the repository root are served as static assets. HTML responses have `Cache-Control: no-store`; other local files are sent with a one-hour cache header.
- **Clean page URLs**: page rewrites are compiled from the `rewrites` array in `vercel.json` at startup. Only rules whose destination is a local `.html` file are turned into local page rewrites; API rewrites and the global 404 catch-all are skipped. Parameter sources such as `:id` are supported.
- **API routing**: `/api/<name>` imports `api/<name>.js` and calls its default export as a handler `(req, res)`. Only the first path segment selects the module. Unknown endpoint names return a JSON 404. Request bodies are parsed as JSON with a 25 MB limit.
- **AI gateway**: `/ai` and `/ai/*` are mounted on `api/ai.js`, matching the production rewrite.
- **CDN rewriting**: external `src` and `href` URLs in served HTML are rewritten to `/__cdn/x?u=<encoded-url>`. On the first request the server downloads the resource, caches it under `.dev-cache/cdn`, and rewrites CSS `url()` / `@import` references as well. The cache directory is safe to delete.
- **Module reload**: by default each API request imports the entry module with a fresh query string, so edits to an `api/*.js` file are picked up without restarting. ESM dependencies under `lib/` stay cached. **Restart the server (or change port) after editing `lib/`.**
- **Production-like module cache**: `--no-reload` or `SERVE_NO_RELOAD=1` caches modules like Vercel does. Use this for load tests and for reproducing production module-cache behaviour.
- **Timing logs**: `DEV_VERBOSE=1` logs endpoint timings.
- **Not emulated**: Vercel edge headers, production CDN caching, image optimisation, and some rewrites that target non-HTML destinations. Use `vercel dev` or a Preview deployment when those matter.

## Repository map

| Path | Purpose |
|---|---|
| `*.html` | Multi-page application pages. Each page is a standalone HTML file; there is no client-side router or framework. |
| `api/` | Vercel Serverless endpoints, one module per action group. Files beginning with `_` are shared helpers, not routes. `api/admin/`, `api/port/`, and `api/temp/` are grouped directories. |
| `lib/` | Shared server code: MongoDB access, auth, judging, rate limiting, AI helpers, achievements, token/wallet logic, and so on. |
| `assets/js/core/` | Client foundation: transport, auth, preferences, catalog cache, UI helpers, and page bootstrapping. |
| `assets/js/pages/` | Per-page scripts. |
| `assets/js/` | Shared components and bundle artefacts. |
| `assets/css/` | Hand-written CSS, theme tokens, and page styles. |
| `tools/` | Local server, bundling, page generation, audits, and maintenance scripts. Many are locally maintained. |
| `scripts/` | Tracked maintenance tools such as `version-assets.mjs` and `check-syntax.mjs`. |
| `tests/` | Node test suite (`node:test`). |
| `docs/` | Public research notes such as the AI gateway document; large data-oriented folders are kept local. |
| `_template/` | Page and script templates used by the new-page generator. |
| `vercel.json` | Production rewrites, headers, function limits, and the build command. |
| `.env.example` | Documented template for all environment variables. |

## Everyday workflows

### Edit a page

1. Edit the page HTML under the repository root or its page script under `assets/js/pages/`.
2. If a JS or CSS file changed, refresh the asset manifest:

   ```bash
   npm run version:assets
   npm run check:versions
   ```

3. Reload the page. HTML is served with `no-store`; local assets should refresh after the manifest update. Hard-refresh if the browser cached a file.

Assets under `/assets/**` are immutable in production, so every JS/CSS change must pass through the asset versioning flow. See [Asset Versioning](/dev/assets.html).

### Change shared frontend scripts

Shared scripts are split into a head group and a body group and may be served as merged bundles:

```bash
node tools/build-bundle.mjs
node tools/check-bundle-lists.mjs
npm run version:assets
```

Keep `PARTS` in `tools/build-bundle.mjs` in sync with `LISTS` in `assets/js/bundle-loader.js`. See [Frontend Conventions](/dev/frontend.html) for the reason the two groups cannot be merged.

### Add a page

Use the generator so navigation and the route stay consistent:

```bash
node tools/new-page.mjs stats --title "Statistics" --icon fa-chart-simple --public
```

Options:

| Option | Effect |
|---|---|
| `--title "..."` | Display title |
| `--path /custom` | Public route |
| `--icon fa-star` | Sidebar icon |
| `--public` | Public page (no login required) |
| `--admin` | Admin-only page |
| `--no-nav` | Skip the sidebar entry |
| `--no-route` | Skip the `vercel.json` rewrite |
| `--dry` | Print the planned changes only |

The generator copies `_template/page.html` and `_template/page.js`, adds a sidebar entry (`EXTRA_NAV` in `assets/js/sidebar.js`), and inserts a rewrite before the 404 catch-all in `vercel.json`. After generating, run `npm run version:assets`.

### Edit an API endpoint

1. Change `api/<name>.js`; the local server reloads the entry module per request.
2. If you changed shared code under `lib/`, restart `tools/serve.mjs`.
3. Check syntax and run focused tests:

   ```bash
   npm run check:syntax
   node --test tests/<relevant>.test.mjs
   ```

Follow the handler, error, auth, and atomic-write conventions in [Backend Conventions](/dev/backend.html).

### Test pages that require login

- Use Playwright to intercept `**/api/**` requests and return fixture data instead of touching real accounts.
- Do not point local tests at production student data. Use a test database and synthetic accounts where possible.
- The local server has no authentication of its own; authentication is performed by the API endpoints and `lib/auth.js`.

## Common problems

| Symptom | Likely cause | Fix |
|---|---|---|
| `EADDRINUSE` on startup | Another process is using the port | Pass another port: `node tools/serve.mjs 3100` |
| API returns configuration or database errors | `.env.local` missing or wrong | Check `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET`; see [Environment Variables](/guide/environment.html) |
| Changes in `lib/` have no effect | Shared ESM modules stay cached | Restart `tools/serve.mjs` or use a new port |
| Changes in an API file have no effect | Server started with `--no-reload` / `SERVE_NO_RELOAD=1` | Restart without that flag |
| Stale external CSS or fonts | Cached under `.dev-cache/cdn` | Delete `.dev-cache/cdn` (or `.dev-cache`) and reload |
| Clean URL returns 404 | Missing rewrite in `vercel.json` | Add the rewrite (or regenerate the page) and restart the server |
| A page loads without data | Login required, or an API error is shown by `net.js` | Sign in, check the browser error panel, and inspect `/api/...` responses |
| New JS/CSS not visible after deploy | Asset manifest not refreshed or build not run | Run `npm run version:assets`; Vercel's `npm run build` injects hashes |

## Verify before pushing

```bash
npm run check:syntax       # all JS + key JSON syntax gate
npm run check:versions     # asset manifest fresh; source HTML clean
npm test                   # node:test suite
```

See [Testing & Checks](/dev/testing.html) for individual suites and the known stale fixture.

Related: [Environment Variables](/guide/environment.html), [Deployment](/guide/deploy.html), [Architecture](/dev/architecture.html).
