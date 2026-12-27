---
title: Architecture
icon: sitemap
order: 2
description: MOJ's tech stack, directory layout, request flows, key modules, and system invariants.
---

# Architecture

MOJ is a framework-free multi-page site backed by Vercel Serverless Functions and MongoDB Atlas. The documentation site is a separate VuePress project embedded in the main site via `/doc`.

## System overview

```text
Browser
  ├── HTML pages (*.html) + /assets/** (static, content-hashed)
  ├── /api/*  ──► Vercel Functions (api/*.js) ──► lib/* ──► MongoDB Atlas
  ├── /ai/*   ──► api/ai.js ──► DeepSeek-compatible upstream
  └── /doc    ──► doc.html (iframe) ──► moj-dev-doc.vercel.app (VuePress)

Static media: Cloudinary (uploaded media) and jsDelivr from wyk-math-team/static
```

## Tech stack

| Layer | Implementation |
|---|---|
| Client | Vanilla JavaScript (ES2020+), multi-page HTML, **no framework** |
| Styling | Hand-written CSS driven by CSS variables and theme attributes |
| Server | Vercel Serverless Functions on Node.js 24.x |
| Database | MongoDB Atlas (production database `wyk_math`) |
| Judge sandbox | QuickJS compiled to WebAssembly (16 MB memory, 1.5 s timeout) |
| Math typesetting | KaTeX |
| Charts | amCharts 5 (CDN, canvas rendering) |
| Icons | Font Awesome |
| Auth | JWT sessions (HttpOnly cookie, Bearer compatibility), bcrypt passwords, Microsoft OAuth |
| AI | DeepSeek models via a provider chain; separate authenticated `/ai` gateway |
| Docs | VuePress 2 + vuepress-theme-hope in the independent `moj-dev-doc` repo |

There is no client build step for the main site: static files deploy as authored. Shared scripts can be merged into an optional two-part bundle, and the deployment build injects per-file asset hashes into HTML.

## Directory layout

```text
*.html                    Root pages (multi-page application; some pages live in subdirectories)
api/                      Vercel Serverless endpoints (one module per action group)
  admin/                  Admin endpoints
  port/  temp/            Standalone subsite and temporary endpoints
lib/                      Shared server code: auth, mongo, judging, AI, game, tokens, etc.
assets/js/core/           Client foundation: UI, networking, auth, preferences, catalog cache, page boot
assets/js/pages/          Per-page scripts
assets/js/                Shared components and bundle outputs
assets/css/               Hand-written CSS and theme tokens
tools/                    Local server, bundle builder, generators, audits, and one-off scripts
scripts/                  Tracked maintenance scripts (asset versioning, syntax gate)
tests/                    Node test suite (node:test) and Playwright-style e2e helpers
docs/                     Public research notes (for example docs/AI-API.md)
_template/                Page and script templates
vercel.json               Rewrites, headers, function limits, build command, crons
package.json              Node 24.x, dependencies, npm scripts
.env.example              Documented environment template
```

## Request flows

### Page load

1. The browser requests a clean URL such as `/problems`; Vercel rewrites it to the matching HTML page (or `tools/serve.mjs` applies the same page rewrites locally).
2. The HTML loads shared CSS and scripts. The **head group** (UI, networking, page boot helpers) executes synchronously; the **body group** (auth, preferences, app shell, topbar, sidebar, polling) runs after the DOM exists.
3. Shared components render the topbar and sidebar into their containers; the page script uses `Page.boot`/`Page.ready` to fetch data and render into `#mainContent`.

### Authenticated API request

1. Page code calls `API.get` / `API.post` to `/api/<module>`. The session cookie (or Bearer token for non-browser clients) travels with the request.
2. The endpoint imports shared modules from `lib/`, calls `verifyToken(req)` when authentication is needed, and uses `connectToDatabase()` to get the shared MongoDB database.
3. `wrapHandler` brackets the handler with the per-instance concurrency gate and normalizes error responses: `{ success: false, code, message, requestId }`.
4. Data is read or written with explicit atomicity rules (see [Backend Conventions](/dev/backend.html)); the response is JSON with `success: true/false`.

### Text submission

1. The page posts `{ problemId, answer }` (plus optional context) to `/api/submit`.
2. The endpoint authenticates, applies the submission quota, validates the answer length and problem ID, and checks contest/virtual/homework restrictions.
3. The problem is loaded (`ans`, optional custom `logic`). Numeric answers are compared within `1e-6`; custom logic runs in the QuickJS sandbox; non-numeric answers use trimmed string matching.
4. The server writes the submission with a single status code (`AC`, `WA`, `PSnn`, `Vnn`, `SE`, or `PD`), updates `userstats` states and counters, and triggers contest scoring, first-AC rewards, achievements, and post-submit hooks.
5. The client displays the verdict from the response; client-side code never decides AC.

### AI grading

1. `/api/steps-grade` checks the problem, token balance, daily AI quota, and no-feedback contest rules, then creates a task in `steps_grading_tasks` and calls the model chain.
2. The model result is saved with a deterministic `subid` and charge; the idempotent finalizer writes the submission, user state, rewards, contest score, charges, and usage with a 120-second lease.
3. The client polls the **same** `taskId` when the response is `{ success: true, status: 'processing', taskId }`.
4. `/api/image-grade` grades one image, records the submission result, updates problem state, and consumes the actual token usage.

## System invariants

::: danger Do not break these

1. **One MongoClient** — every endpoint uses `api/_db.js` / `lib/mongo.js`; never create a client per request. The pool is small and guarded by a per-instance gate.
2. **Two-stage frontend scripts** — do not merge the head group into the body group or move DOM-dependent scripts into `<head>`. See [Frontend Conventions](/dev/frontend.html).
3. **Server-side verdicts and writes** — never trust client-reported scores, tokens, or solve states. Grading hooks and rewards are written by the server in idempotent steps.
4. **Atomic money and inventory** — token deductions, refunds, chest claims, quest claims, and purchases use atomic conditional updates and deterministic IDs.
5. **Asset versions** — `/assets/**` is immutable; source HTML contains no `?v=`; deployment build injects hashes from `lib/asset-versions.js`.

:::

## Key modules

| Module | Responsibility |
|---|---|
| `api/submit.js` | Text submission validation, judging, user stats, contest scoring, post-submit hooks |
| `api/submissions.js` | Submission queries and visibility rules |
| `api/problem.js` | Problem reads and writes (one of the largest endpoints) |
| `api/steps-grade.js`, `api/image-grade.js` | AI grading of steps and images |
| `api/contests.js` | Contest listing, detail, enrolment, scoring, no-feedback finalization |
| `api/virtual-contest.js` | Student-side Virtual Participation API |
| `api/pk.js`, `api/pk-bet.js` | PK room flow, invitations, matching, settlement |
| `api/game-db.js` | Game Map: steles, energy, solves, shop, quests, chests |
| `api/token.js`, `api/token-hub.js` | Token balances, quests, themes |
| `api/ai.js` | Authenticated `/ai` proxy |
| `lib/mongo.js` | The single MongoClient pool and gate |
| `lib/errors.js` | `wrapHandler`, error codes, consistent error responses |
| `lib/auth.js`, `lib/session.js` | Session verification and token helpers |
| `lib/submission.js` | Judge dispatch, status codes, stats and contest scoring |
| `lib/logic-runner.js` | QuickJS sandbox |
| `lib/steps-grading-finalizer.js` | Idempotent STEPS finalization |
| `lib/pk-bet-domain.js` | Pure PK scoring and settlement math |
| `lib/quests.js`, `lib/achievements.js` | Daily quests and achievements |
| `lib/rateLimit.js` | Distributed rate limiting |

## Deployment topology

- **Main project** (`moj`): static pages + `api/*` functions, built with `npm run build` (`scripts/version-assets.mjs --in-place`). Domain: `moj.wyk.edu.hk` (behind Cloudflare in the current setup).
- **Docs project** (`moj-dev-doc`): VuePress build output `src/.vuepress/dist`, live at `moj-dev-doc.vercel.app`; optionally attach `doc.moj.wyk.edu.hk`.
- **Main site `/doc`**: standalone `doc.html` with a full-viewport iframe; route `/doc` is added in `vercel.json`.
- **Static media**: Cloudinary and `wyk-math-team/static` via jsDelivr.

Related: [Frontend Conventions](/dev/frontend.html), [Backend Conventions](/dev/backend.html), [Data Model](/dev/data-model.html), [Deployment](/guide/deploy.html).
