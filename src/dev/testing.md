---
title: Testing & Checks
icon: bug
order: 7
description: Local test commands, the syntax gate, and the CI workflow.
---

# Testing & Checks

## Commands

| Command | What it runs |
|---|---|
| `npm test` | `node --test tests/*.test.mjs` |
| `npm run check:syntax` | Full-repository JS/JSON syntax gate |
| `npm run check:versions` | Asset manifest freshness and leftover source-HTML checks |
| `npm run test:db` | Mongo pool/concurrency tests (requires a local server) |
| `npm run test:guards` | Guard-related tests |
| `npm run test:errors` | Error-handling tests |
| `npm run test:e2e:hub` | Token Hub end-to-end test |

Run a single test file:

```bash
node --test tests/<name>.test.mjs
```

::: warning Known stale fixture

`npm run test:quests` relies on a local fixture marked as outdated; check whether a failure is related to that known issue.

:::

## CI

`.github/workflows/ci.yml` runs on every push and pull request:

1. Installs dependencies on Node 24 (with npm cache);
2. Runs the syntax gate (all JS plus key JSON);
3. Runs the Chromium/WebKit regression suite.

## Testing principles

- For logged-in pages, use Playwright to intercept `**/api/**` with fixture data; never rely on real student accounts or production data.
- Restart the local server after changing shared `lib/` code; reloading only API entry modules does not refresh shared dependencies.
- Tests and fixtures must not contain real secrets, personal student data, or full problem-bank exports.

Related: [Local Development](/guide/local-dev.html), [Asset Versioning](/dev/assets.html).
