---
title: Deployment
icon: cloud-arrow-up
order: 4
description: Deploy the MOJ main site and the docs site with Vercel.
---

# Deployment

## Pre-deploy checks

```bash
npm test
npm run check:syntax
npm run check:versions
```

The deployment build command is `npm run build`, which runs `scripts/version-assets.mjs --in-place` to inject content hashes for each JS/CSS file into the deployment workspace HTML (source files do not keep `?v=`). See [Asset Versioning](/dev/assets.html).

## Option A — Vercel Git integration (recommended)

1. Push the repository to GitHub (`wyk-maths-team/source-code`, `main` branch).
2. In the Vercel Dashboard, go to **Add New → Project → Import Git Repository**.
3. Framework Preset: **Other**; Node.js version comes from `package.json` (24.x); Install Command: `npm install`; Build Command: `npm run build`.
4. Add the required variables under **Environment Variables** (at least `MONGODB_URI`, `MONGODB_DB`, `JWT_SECRET`, `ALLOWED_DOMAIN`).
5. Deploy. Every subsequent push to `main` triggers a production deployment.
6. Add `moj.wyk.edu.hk` under **Domains** and configure DNS as Vercel instructs.
7. Update `WEBAUTHN_ORIGIN=https://moj.wyk.edu.hk`, `WEBAUTHN_RP_ID=moj.wyk.edu.hk`, and OAuth redirect URLs, then redeploy.

## Option B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel link
printf '%s' "$MONGODB_URI" | vercel env add MONGODB_URI production
printf '%s' "$MONGODB_DB"  | vercel env add MONGODB_DB production
printf '%s' "$JWT_SECRET"  | vercel env add JWT_SECRET production
vercel --prod
```

Environment variable changes require a redeploy to take effect. Locally, use `vercel dev` or `vercel env pull .env.local` (never commit pulled files).

## Deployment notes

- Large assets such as statements and figures are served from `wyk-math-team/static` via jsDelivr, not from the main repository.
- Bump/refresh `metadata.problemsVersion` after problem-bank writes so serverless catalog caches invalidate.
- Validate IDs, answers, difficulty fields, and image URLs before writing production data.
- Production contains real student accounts and records: protect `.env.local`, Vercel tokens, and production database credentials.

## Docs site deployment

The docs site (this repository) is an independent project with a simpler deployment:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Build Command | `npm run docs:build` |
| Output Directory | `src/.vuepress/dist` |
| Environment variable | `DOCS_SITE_URL` (default `https://moj-dev-doc.vercel.app`; set to `https://doc.moj.wyk.edu.hk` after attaching the custom domain) |

After deployment, attach your custom domain and configure DNS.
