---
title: Developer Docs
icon: code
order: 1
index: false
description: MOJ architecture, conventions, data model, judging, assets, testing, AI gateway, security, and documentation workflow.
---

# Developer Docs

This section is for people changing MOJ: frontend pages, Serverless APIs, database-backed features, judging, deployment, and documentation. Each page states the rules that must not be broken; the source code remains the final authority.

## Reading order

1. [Architecture](/dev/architecture.html) — tech stack, directory layout, request flow, and system invariants.
2. [Frontend Conventions](/dev/frontend.html) — page anatomy, `Page.boot`, themes, shared scripts, and bundles.
3. [Backend Conventions](/dev/backend.html) — handler wrappers, error format, auth, limits, and atomic writes.
4. [Data Model](/dev/data-model.html) — MongoDB collections, status codes, indexes, and snapshots.
5. [Judging & AI Grading](/dev/judging.html) — numeric judging, the QuickJS sandbox, and STEPS finalization.
6. [Asset Versioning](/dev/assets.html) — immutable asset caching, manifests, and deployment injection.
7. [Testing & Checks](/dev/testing.html) — local test suites, syntax checks, and CI.
8. [AI Gateway](/dev/ai-gateway.html) — the authenticated `/ai` compatibility surface.
9. [Security](/dev/security.html) — sessions, roles, quotas, audit logging, and reporting vulnerabilities.
10. [Documentation Template](/dev/writing-guide.html) — how to add and maintain pages on this docs site.

## Start by task

| Task | Read first |
|---|---|
| Add or change a page | [Frontend Conventions](/dev/frontend.html), [Local Development](/guide/local-dev.html) |
| Add or change an API endpoint | [Backend Conventions](/dev/backend.html), [Data Model](/dev/data-model.html) |
| Change the judge or AI grading | [Judging & AI Grading](/dev/judging.html), [Data Model](/dev/data-model.html) |
| Change shared scripts or CSS | [Frontend Conventions](/dev/frontend.html), [Asset Versioning](/dev/assets.html) |
| Change auth, roles, or quotas | [Security](/dev/security.html), [Backend Conventions](/dev/backend.html) |
| Deploy or debug production | [Deployment](/guide/deploy.html), [Testing & Checks](/dev/testing.html) |
| Edit the docs site | [Documentation Template](/dev/writing-guide.html); repository README in `moj-dev-doc` |

## Source of truth

When sources disagree, resolve in this order:

1. Live runtime behaviour and production configuration.
2. The current source code and `vercel.json` in the main repository.
3. The test suite and fixtures.
4. The main repository's `README.md` and internal handbooks.
5. This docs site's prose.

Update the documentation when the code changes; do not change the code to match a stale page.

## Local quick start

```bash
npm install
cp .env.example .env.local   # fill required values
npm run serve                # http://127.0.0.1:3000
npm run check:syntax
npm test
```

See [Local Development](/guide/local-dev.html), [Environment Variables](/guide/environment.html), and [Testing & Checks](/dev/testing.html).

## Conventions at a glance

- **Frontend**: vanilla multi-page HTML/CSS/JS; use `Page.boot`/`Page.ready`, `API`, and `DSHUI.esc`; never merge the head and body script groups.
- **Backend**: one file per action group; wrap handlers with `wrapHandler`; reuse `connectToDatabase()`/`lib/mongo.js`; authenticate with `verifyToken`; return `{ success: ... }` JSON.
- **Writes**: use atomic conditional updates and idempotency keys; never read-modify-write tokens, chests, or rewards.
- **Judging**: verdicts are stored as single status codes; judging and grading results are written server-side, never trusted from the client.
- **Assets**: no hand-written `?v=` in source HTML; run `npm run version:assets`; let the deployment build inject hashes.
- **Secrets**: never commit `.env*` or real credentials; never put them in docs, fixtures, or screenshots.

## References

- Main repository: [wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code)
- Security policy: [SECURITY.md](https://github.com/wyk-maths-team/source-code/blob/main/SECURITY.md)
- AI gateway original document: [docs/AI-API.md](https://github.com/wyk-maths-team/source-code/blob/main/docs/AI-API.md)
- Docs repository: [wyk-maths-team/moj-dev-doc](https://github.com/wyk-maths-team/moj-dev-doc)
