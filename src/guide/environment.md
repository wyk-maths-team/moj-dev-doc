---
title: Environment Variables
icon: gear
order: 3
description: Variables required by MOJ in local and production environments, and where to get them.
---

# Environment Variables

Start from the fully commented `.env.example`, which documents each variable's purpose and source.

```bash
cp .env.example .env.local
# fill .env.local with real values; it is gitignored
npm run serve
```

`tools/serve.mjs` loads `.env.local` first, then `.env`, without overriding values already present in the process environment.

## Minimum required configuration

| Variable | Purpose | Where to get it |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | MongoDB Atlas → Database → Connect → Drivers (database user + cluster host) |
| `MONGODB_DB` | Database name (production: `wyk_math`) | Atlas database name |
| `JWT_SECRET` | Signs login/session JWTs | Generate with `openssl rand -hex 32` |
| `ALLOWED_DOMAIN` | Restricts school-email login domain | School Microsoft tenant/domain, e.g. `cloud.wyk.edu.hk` |

## Feature-specific variables

Leave these blank until the feature is used:

| Feature | Variables (examples) |
|---|---|
| AI grading / AI gateway | `DEEPSEEK_API_KEY`, `DEEPSEEK_API_BASE`, `WYK_MATHS_API`, plus keys for other model providers |
| Image uploads | Cloudinary `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| Static asset publishing | `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` |
| Microsoft SSO | `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET`, `MICROSOFT_REDIRECT_URI` |
| Deployment automation | `VERCEL_TOKEN` |
| Pool tuning | See `.env.example` and [Backend Conventions](/dev/backend.html) |

## Rules

- Never commit `.env`, `.env.local`, or real secrets.
- Every server endpoint must reuse the single pool from `lib/mongo.js`; never create a `MongoClient` per request.
- On Vercel, add the same names under **Project Settings → Environment Variables** for Production / Preview / Development. Changes require a redeploy to take effect.
- This docs site only needs the optional `DOCS_SITE_URL` (see [Deployment](/guide/deploy.html)).
