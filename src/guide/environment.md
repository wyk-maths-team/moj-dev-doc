---
title: Environment Variables
icon: gear
order: 3
description: Every MOJ environment variable, grouped by feature, with defaults and sourcing notes.
---

# Environment Variables

The main repository's `.env.example` is the fully commented source of truth. This page groups the variables by feature and highlights the defaults and interactions that matter when running locally or on Vercel.

## Loading order

```bash
cp .env.example .env.local
# edit .env.local; it is gitignored
npm run serve
```

- `tools/serve.mjs` calls `dotenv.config({ path: ['.env.local', '.env'], override: false })`: `.env.local` is read first, then `.env`, and existing process environment values are never overwritten.
- Never commit `.env`, `.env.local`, or real secrets. All values in `.env.example` are placeholders.
- On Vercel, add the same names under **Project Settings → Environment Variables** for Production, Preview, and Development as needed. Environment changes require a redeploy.

## Core server and database

| Variable | Purpose | Default / notes |
|---|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string | Required. Atlas → Database → Connect → Drivers |
| `MONGODB_DB` | Database name | Production uses `wyk_math`; `api/_db.js` falls back to `wyk_math` |
| `JWT_SECRET` | Signs session/setup/reset JWTs | Required; use at least 32 random bytes, e.g. `openssl rand -hex 32` |
| `ALLOWED_DOMAIN` | Only school email domain allowed to sign in | Example: `cloud.wyk.edu.hk` |
| `MAINTENANCE_MODE` | `true` makes API handlers throw a maintenance error | Omit or `false` normally |
| `API_DEBUG` | `1` adds extra debug detail/stack to error responses | Must be on the server; never rely on the client to hide details |
| `DEV_VERBOSE` | `1` logs endpoint timings in the local server | Local only |
| `PORT` | Local dev server port when no CLI argument is passed | `3000` |
| `SERVE_NO_RELOAD` | `1` caches API entry modules like production | Local only; use for load tests |

## Auth, admin, and WebAuthn

| Variable | Purpose |
|---|---|
| `ROOT_LOGIN_SECRETS` | Comma-separated secrets for operator-only login flows; generate random values and share only with maintainers |
| `WEBAUTHN_ORIGIN` | WebAuthn relying-party origin. Local: `http://localhost:3000`; production: `https://moj.wyk.edu.hk` |
| `WEBAUTHN_RP_ID` | WebAuthn relying-party ID. Local: `localhost`; production: `moj.wyk.edu.hk` |
| `TR_ADMIN_USERS` | Comma-separated allowlist for training/admin features (`/api/tr-problems`) |
| `TR_ALLOWED_USERS` | Comma-separated user allowlist for training features |

::: note Auth implementation
Browser sessions are HttpOnly cookies; Bearer tokens remain for non-browser clients. JWTs compare the user's `tokenVersion` against the `tv` claim, so changing the version invalidates existing sessions. See [Security](/dev/security.html).
:::

## MongoDB pool and Atlas monitoring

| Variable | Default | Purpose |
|---|---|---|
| `MONGODB_MAX_POOL` | `5` | Maximum pool size per serverless instance |
| `MONGODB_MAX_CONNECTING` | `2` | Maximum concurrent connection attempts |
| `MONGODB_MAX_IDLE_MS` | `30000` | Idle connection timeout (ms) |
| `MONGODB_WAIT_QUEUE_MS` | `8000` | Wait-queue timeout (ms) |
| `MONGODB_MAX_INFLIGHT` | `16` | Per-instance concurrent requests allowed into the driver |
| `MONGODB_CONNECT_GRACE_MS` | `4000` | Cold-start connection grace window (ms) |
| `MONGODB_GATE_TIMEOUT_MS` | `10000` | Maximum wait for a gate slot (ms) |
| `MONGODB_GATE_MAX_HOLD_MS` | `25000` | Safety limit for holding a gate slot (ms) |
| `MONGODB_ATLAS_PUBLIC_KEY`, `MONGODB_ATLAS_PRIVATE_KEY`, `MONGODB_ATLAS_PROJECT_ID`, `MONGODB_ATLAS_HOST` | — | Atlas Administration API credentials used only by the `/api/status` health panel |

Defaults are conservative for serverless: the pool is small and `wrapHandler` adds per-instance backpressure in front of it. Do not raise limits without checking the single-client invariant in [Backend Conventions](/dev/backend.html).

## AI grading and generation

| Variable | Purpose |
|---|---|
| `DEEPSEEK_API_KEY` | DeepSeek key used for AI grading, difficulty work, and paper generation |
| `WYK_MATHS_API` | Client-facing key for the `/ai` gateway; clients send it as `Authorization: Bearer …` or `x-api-key`. See [AI Gateway](/dev/ai-gateway.html) |
| `DEEPSEEK_API_BASE` | Upstream OpenAI-compatible base URL; default `https://api.deepseek.com` |
| `DEEPSEEK_MODEL`, `DEEPSEEK_VISION_MODEL`, `PAPER_MODEL` | Optional model overrides |
| `ANTHROPIC_API_KEY`, `QWEN_API_KEY` | Optional fallback provider keys |
| `AI_GATEWAY_API_KEY` | Optional Vercel AI Gateway key |
| `PAPER_AI_TIMEOUT_MS`, `PAPER_MIN_COST` | Paper-generation timeout and minimum cost guards |
| `GEO_HINT_PRICE` | Optional price override for geometry hints |
| `FENGDI_API_KEY`, `FENGDI_BASE_URL` | Optional local helper model/agent integration |

## Uploads and media

| Variable | Purpose |
|---|---|
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

Used for uploaded photos, figures, avatars, and other media.

## GitHub static assets and backups

| Variable | Purpose |
|---|---|
| `GITHUB_TOKEN` | Fine-grained token for static-asset publishing; Contents: read/write |
| `GITHUB_IMAGES_TOKEN`, `GITHUB_IMAGES_OWNER`, `GITHUB_IMAGES_REPO`, `GITHUB_IMAGES_BRANCH` | Dedicated target for uploaded images |
| `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH` | General static/bundle fallback target |
| `GITHUB_BACKUP_TOKEN`, `GITHUB_BACKUP_OWNER`, `GITHUB_BACKUP_REPO`, `GITHUB_BACKUP_BRANCH` | Optional database-backup repository |
| `GITHUB_HINTS_TOKEN`, `GITHUB_HINTS_OWNER`, `GITHUB_HINTS_REPO`, `GITHUB_HINTS_BRANCH` | Optional hint-image repository |

Uploaded problem assets are served through jsDelivr from these repositories. Keep tokens least-privileged and scoped to the repository they publish to.

## Microsoft OAuth

| Variable | Purpose |
|---|---|
| `MICROSOFT_CLIENT_ID` | Azure App registration client ID |
| `MICROSOFT_CLIENT_SECRET` | Azure App registration client secret |
| `MICROSOFT_REDIRECT_URI` | OAuth redirect; local example: `http://localhost:3000/api/auth/callback` |
| `MICROSOFT_TENANT` | Tenant ID or `common` |

The redirect URI must match the Azure registration exactly. Update these values when moving between local, preview, and production origins.

## Notifications, bots, and cron

| Variable | Purpose |
|---|---|
| `DISCORD_WEBHOOK_URL` | Discord channel webhook for notifications |
| `CRON_SECRET` | Secret expected in cron requests as `Authorization: Bearer <CRON_SECRET>` |
| `PYBOT_URL`, `PYBOT_TOKEN` | Optional PyBot service URL and shared secret |

## Limits and background jobs

| Variable | Default | Purpose |
|---|---|---|
| `ONLINE_HEARTBEAT_MS` | `180000` | Online-presence heartbeat interval |
| `ONLINE_TIMEOUT_MS` | `240000` | Online-presence expiry |
| `PROBLEM_VERSION_THRESHOLD` | `50` | Problem-write threshold for bumping `metadata.problemsVersion` |
| `PROBLEM_VERSION_WINDOW_MIN` | `60` | Window (minutes) for the version-bump heuristic |
| `HKMHASC_DIR`, `KATEX_DIST` | — | Legacy/local content paths and flags; safe to leave unset in production |
| `TRACK`, `YEAR` | `M0`, `2023` | Legacy/training content defaults |

## Vercel and deployment automation

| Variable | Purpose |
|---|---|
| `VERCEL_TOKEN` | Vercel account token for CLI/automation; not needed by runtime pages |
| `VERCEL_TEAM_ID` | Vercel team ID |
| `VERCEL_OIDC_TOKEN`, `VERCEL`, `AWS_LAMBDA_FUNCTION_NAME` | Injected by the platform; never hard-code real values |
| `BASE`, `PORT_DB_NAME` | Optional internal base override and Postgres database name for maintenance scripts |

## Postgres (optional / legacy)

Only features or tools that use Postgres need these. Vercel Postgres injects most of them automatically:

`DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `PGHOST`, `PGHOST_UNPOOLED`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`, `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING`, `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NO_SSL`, `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE`.

## Docs site only

| Variable | Purpose |
|---|---|
| `DOCS_SITE_URL` | Public URL of the docs site (default `https://moj-dev-doc.vercel.app`). Set to `https://doc.moj.wyk.edu.hk` once the custom domain is attached. It affects theme hostname, canonical/OG URLs, and the sitemap. |

## Rules

- Never commit `.env`, `.env.local`, or real secrets.
- Every server endpoint must reuse the single pool from `lib/mongo.js`; never create a `MongoClient` per request.
- Vercel environment variable changes require a redeploy to take effect.
- Use separate credentials for local development and production; rotate any secret that has been exposed.
- Check the docs site's own deployment separately: it only needs the optional `DOCS_SITE_URL`.

Related: [Local Development](/guide/local-dev.html), [Deployment](/guide/deploy.html), [Backend Conventions](/dev/backend.html).
