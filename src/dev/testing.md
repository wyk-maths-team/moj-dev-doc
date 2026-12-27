---
title: Testing & Checks
icon: bug
order: 8
description: Local test commands, the syntax gate, CI, authenticated-page testing, and known fixture caveats.
---

# Testing & Checks

The main repository uses Node's built-in test runner (`node:test`) plus dedicated syntax and asset checks. Tests live in `tests/`; a few Playwright-based scripts live in `dev/` and `tests/`.

## Commands

| Command | What it runs |
|---|---|
| `npm test` | `node --test "tests/*.test.mjs"` |
| `npm run check:syntax` | Full-repository JS/JSON syntax gate (`scripts/check-syntax.mjs`) |
| `npm run check:versions` | Asset manifest freshness and source-HTML cleanliness (`scripts/version-assets.mjs --check`) |
| `npm run test:errors` | Error-handling tests (`tools/test-errors.mjs`) |
| `npm run test:guards` | Guard-related tests (`dev/test-guards.mjs`) |
| `npm run test:db` | Mongo pool/concurrency test (`dev/test-db-concurrency.mjs`) |
| `npm run test:quests` | Quest fixture test (`dev/test-quests.mjs`) — depends on a locally maintained fixture marked stale; failures may be known fixture drift |
| `npm run test:e2e:hub` | Token Hub end-to-end test |
| `npm run indexes:check` | Report missing MongoDB indexes (`tools/ensure-indexes.mjs`) |
| `npm run indexes:apply` | Create missing indexes |

Run a single test file:

```bash
node --test tests/<name>.test.mjs
```

The `test:errors`, `test:guards`, `test:db`, `test:quests`, and `test:e2e:hub` scripts rely on scripts under `dev/` or `tools/`, which are largely local-only and may require environment variables or a running service.

## Syntax gate

`scripts/check-syntax.mjs` parses every JavaScript file in the repository plus key JSON files. The gate runs in `.githooks/pre-commit` and in CI. Use `node --check <file>` for a quick single-file parse during debugging.

## CI

`.github/workflows/ci.yml` runs on every push and pull request:

1. Checkout the repository.
2. Set up Node 24 with npm cache.
3. `npm ci`.
4. `npm run check:syntax`.

The workflow currently runs the syntax gate only; full test suites are run locally or in separate environments. The docs repository has its own workflow that runs `npm ci` and `npm run docs:build`.

## Testing authenticated pages

- Use Playwright to intercept `**/api/**` and return fixture JSON; do not depend on real student accounts.
- Run functional checks against a test database or a local server with synthetic accounts.
- Avoid production data in fixtures; do not commit student information or full problem-bank exports.
- Example interception shape:

  ```js
  await page.route('**/api/**', async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/problem') {
      await route.fulfill({ json: { success: true, problem: { id: 'TEST1', name: 'Fixture' } } });
      return;
    }
    await route.fulfill({ status: 404, json: { success: false, message: 'Not mocked' } });
  });
  ```

- The local server serves HTML with `no-store`; see [Local Development](/guide/local-dev.html).

## Tests worth knowing

- **Judging and status**: `judge-text-answer.test.mjs`, `steps-grading-finalizer.test.mjs`, `submission-status` helpers.
- **Sidebar/navigation**: `sidebar-groups.test.mjs` guards structure and collapse behaviour.
- **Local server routes**: `serve-vercel-rewrites.test.mjs` verifies that `tools/serve.mjs` derives page rewrites from `vercel.json`.
- **Economy and tokens**: `charge-pricing.test.mjs`, `pk-bet-domain.test.mjs`, `token` helpers.
- **AI gateway**: `ai-proxy.test.mjs` covers usage normalisation, SSE tracking, and accounting.
- **Security hardening**: `security-hardening.test.mjs`, `cookie-session-preferences.test.mjs`.
- **Map and UI**: `map-answer-lock.test.mjs`, `pd-geogebra-numberpad.test.mjs`, `pd-hints-accordion.test.mjs`, `problems-list-redesign.test.mjs`.

## When a test fails

1. Confirm the failure is not caused by stale local fixtures (especially `test:quests` or scripts under `dev/`).
2. Check whether the test or the code is the stale side; do not weaken assertions to hide a real regression.
3. For database/integration failures, verify `.env`, MongoDB connectivity, and the local server setup first.

## Docs build as a check

The docs site runs its own build in GitHub Actions: `npm ci` followed by `npm run docs:build`. Locally, run `npm run docs:build` inside `moj-dev-doc` before pushing docs changes. The build fails on invalid frontmatter YAML and broken plugin configuration.

Related: [Local Development](/guide/local-dev.html), [Asset Versioning](/dev/assets.html), [Deployment](/guide/deploy.html).
