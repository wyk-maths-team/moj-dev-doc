---
title: Deployment
icon: cloud-arrow-up
order: 4
description: Deploy the MOJ main site and docs site with Vercel, configure domains, and verify production.
---

# Deployment

MOJ runs as two Vercel projects:

| Project | Purpose | Default URL |
|---|---|---|
| `moj` (main site) | Static pages + `api/*` Serverless Functions from `wyk-maths-team/source-code` | <https://moj.wyk.edu.hk> |
| `moj-dev-doc` (docs) | VuePress documentation site from `wyk-maths-team/moj-dev-doc` | <https://moj-dev-doc.vercel.app/> |

The main site's `/doc` route is a full-page iframe that loads the docs project. The two projects deploy independently.

## Pre-deploy checks (main site)

```bash
npm test
npm run check:syntax
npm run check:versions
```

- `npm test` runs the Node test suite. See [Testing & Checks](/dev/testing.html) for known caveats.
- `check:versions` must report the asset manifest as fresh and source HTML as clean.
- The deployment build command, declared in `vercel.json`, is `npm run build`. It runs `scripts/version-assets.mjs --in-place`, injecting per-file content hashes into HTML and `bundle-loader.js` in the deployment workspace. Source files keep no `?v=` query strings. See [Asset Versioning](/dev/assets.html).

## Main site: Vercel Git integration (recommended)

1. Push the repository to GitHub (`wyk-maths-team/source-code`, branch `main`).
2. In the Vercel Dashboard, choose **Add New → Project → Import Git Repository**.
3. Configure the project:

   | Setting | Value |
   |---|---|
   | Framework Preset | Other |
   | Root Directory | `./` |
   | Install Command | `npm install` |
   | Build Command | `npm run build` (already in `vercel.json`) |
   | Output Directory | `.` (already in `vercel.json`) |
   | Node.js | 24.x (from `package.json` `engines`) |

4. Add the environment variables needed by the features you use. At minimum: `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET`, `ALLOWED_DOMAIN`. See [Environment Variables](/guide/environment.html) for the complete list.
5. Deploy. Every subsequent push to `main` triggers a production deployment; other branches create preview deployments.
6. Add `moj.wyk.edu.hk` under **Domains** and configure DNS as Vercel instructs.
7. Update `WEBAUTHN_ORIGIN=https://moj.wyk.edu.hk`, `WEBAUTHN_RP_ID=moj.wyk.edu.hk`, and the Microsoft OAuth redirect URI to the production origin, then redeploy.

## Main site: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel link
printf '%s' "$MONGODB_URI" | vercel env add MONGODB_URI production
printf '%s' "$MONGODB_DB"  | vercel env add MONGODB_DB production
printf '%s' "$JWT_SECRET"  | vercel env add JWT_SECRET production
vercel --prod
```

Add the remaining variables the same way or in the Dashboard. Environment variable changes require a redeploy to take effect. Locally, use `vercel dev` or `vercel env pull .env.local`; never commit pulled files.

## Main site: post-deploy verification

1. Open <https://moj.wyk.edu.hk> and confirm the home page loads with the expected theme and navigation.
2. Check a few public pages (`/guide`, `/credits`, `/doc`) and a signed-in flow with a test account.
3. Confirm the API and database pool are healthy:

   ```bash
   curl -s https://moj.wyk.edu.hk/api/db-health
   ```

   `clientsCreated` should stay at **1**.
4. Confirm the docs iframe: `https://moj.wyk.edu.hk/doc` should render the docs home page inside a full-viewport iframe.
5. Confirm asset hashes in the deployed HTML differ from the previous deployment when JS/CSS changed.

## Main site: deployment notes

- Large assets such as statements and figures are served from `wyk-math-team/static` via jsDelivr, not from the main repository.
- Bump or refresh `metadata.problemsVersion` after problem-bank writes so serverless catalog caches invalidate.
- Validate problem IDs, answers, difficulty fields, and image URLs before writing production data.
- Production contains real student accounts and records: protect `.env.local`, Vercel tokens, and production database credentials.
- `api/steps-grade.js` and `api/image-grade.js` export `maxDuration: 300`; `vercel.json` also sets long durations for paper rendering, paper generation, recalculation, virtual contests, and `/api/ai`.
- The main site is served through Cloudflare in front of Vercel in production; the origin still needs valid production environment variables and domains.

## Docs site deployment

The docs repository is an independent project:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Root Directory | `./` |
| Install Command | `npm install` |
| Build Command | `npm run docs:build` |
| Output Directory | `src/.vuepress/dist` |
| Node.js | 24.x |
| Environment variable | `DOCS_SITE_URL` — optional; defaults to `https://moj-dev-doc.vercel.app` |

These values are declared in the docs repository's `vercel.json`. GitHub Actions (`.github/workflows/build.yml`) runs `npm ci` and `npm run docs:build` on pushes and pull requests to `main`.

Production branch is `main`. To preview locally, run `npm run docs:dev` or `npm run docs:build` in the docs repository.

### Custom docs domain

To serve the docs at `doc.moj.wyk.edu.hk`:

1. In the docs Vercel project, open **Settings → Domains** and add `doc.moj.wyk.edu.hk`.
2. In the Cloudflare zone for `wyk.edu.hk`, add:

   | Field | Value |
   |---|---|
   | Type | `CNAME` |
   | Name | `doc.moj` |
   | Target | `cname.vercel-dns.com` (or the target Vercel shows) |
   | Proxy status | **DNS only** |
   | TTL | Auto |

3. Keep the record grey-clouded. Cloudflare's free Universal SSL covers `*.wyk.edu.hk` but not the second-level `doc.moj.wyk.edu.hk`; Vercel can then issue a certificate directly for the new hostname. If you need the Cloudflare proxy, enable Total TLS / Advanced Certificate Manager for that hostname first.
4. Once Vercel reports the domain as valid, set `DOCS_SITE_URL=https://doc.moj.wyk.edu.hk` in the Vercel project environment and redeploy so canonical URLs and the sitemap use the final host.
5. If the main site's `/doc` iframe should use the custom domain, change the iframe `src` in `doc.html` in the main repository and redeploy the main site.

## Main site `/doc` integration

The main repository contains:

- `doc.html` — a minimal standalone page whose body is a single full-viewport iframe loading `https://moj-dev-doc.vercel.app/`. It deliberately has no main-site topbar, sidebar, or scripts.
- a rewrite in `vercel.json`: `/doc` → `/doc.html`.
- a **Documentation** link in the Help group of `assets/js/sidebar.js` pointing at `/doc`.

During local development, `tools/serve.mjs` loads the `/doc` rewrite from `vercel.json` and serves `doc.html`; the iframe still loads the deployed docs site, so the docs site must be reachable in the browser.

## Rollback

- Vercel keeps immutable deployments. In the dashboard, open **Deployments**, select the last known-good deployment, and promote/roll it back to production.
- A Git revert plus a new push is the durable way to roll back source changes; avoid rewriting shared branch history.
- Database writes made by the bad deployment are not rolled back by Vercel — check affected collections and use the project's audit/backup procedures.

## Deployment troubleshooting

| Symptom | Check |
|---|---|
| Main build fails before deploy | `npm run check:syntax`, `npm run build` locally, and the Vercel build log |
| Pages load but API fails | Required env variables, `api/db-health`, and Vercel function logs |
| `/doc` shows the site's 404 page | The `/doc` rewrite or `doc.html` is missing in the deployed commit; Vercel deployment finished? |
| `/doc` shows the iframe but the docs site errors | Check the docs Vercel project and `https://moj-dev-doc.vercel.app/` directly |
| Docs build passes but the deployed site is old | Confirm the docs Vercel project is connected to `main` and watching `wyk-maths-team/moj-dev-doc` |
| Custom docs domain has a TLS error | Cloudflare proxy with Universal SSL and a second-level hostname — use DNS only or Total TLS |
| Content-Security-Policy blocks iframe | Ensure frame embedding is not blocked for the docs origin |
