---
title: Asset Versioning
icon: fingerprint
order: 6
description: Immutable caching under /assets/**, content-hash injection, and the two-part bundle.
---

# Asset Versioning

## Why versions are required

`vercel.json` sets `Cache-Control: immutable, max-age=31536000` for `/assets/**`. Every JS/CSS change must therefore change its URL (or add a content hash), or users keep receiving the old version.

## Current mechanism (content-hash injection)

Source HTML **no longer** hand-writes `?v=` or `window.__BUILD_V`; versions are injected at build time:

| Command | Effect |
|---|---|
| `npm run version:assets` | Recomputes an 8-character SHA-256 for every JS/CSS file and writes the manifest `lib/asset-versions.js` (including `BUILD_VERSION`) |
| `npm run check:versions` | Verifies the manifest is fresh and that source HTML contains no leftover `?v=` / `__BUILD_V` |
| `npm run build` | Deployment build: runs `scripts/version-assets.mjs --in-place`, injects the hash map into `bundle-loader.js`, and rewrites HTML references in the deployment workspace (source files are untouched) |

> The old `tools/version-assets.mjs` path is only a thin wrapper that forwards to `scripts/version-assets.mjs`.

## Two-part bundle

- `node tools/build-bundle.mjs` generates the head and body shared bundles.
- After changing shared scripts, keep `PARTS` in `tools/build-bundle.mjs` in sync with `LISTS` in `assets/js/bundle-loader.js` and run `node tools/check-bundle-lists.mjs`.
- For why the two parts cannot be merged, see [Frontend Conventions](/dev/frontend.html).

## Automation

`.githooks/pre-commit` first runs the full-repository syntax gate; when `assets/` or HTML changes and the manifest is stale, it refreshes and checks it. Before committing, you can also run:

```bash
npm run check:versions
npm run check:syntax
```

## Asset publishing with jsDelivr

Large assets such as statements and figures are not stored in the main repository; they are published through `wyk-math-team/static` and served by jsDelivr:

```text
https://cdn.jsdelivr.net/gh/wyk-math-team/static@main/...
```

Related: [Frontend Conventions](/dev/frontend.html), [Deployment](/guide/deploy.html).
