---
title: Frontend Conventions
icon: palette
order: 3
description: Framework-free multi-page structure, theme variables, two-stage scripts, and asset versioning.
---

# Frontend Conventions

## Framework-free multi-page application

- Every page is an `.html` file in the repository root (or a subdirectory), with matching static CSS and JS files.
- New pages are generated from `_template/` with `node tools/new-page.mjs <name>`; the script also wires up navigation and the `vercel.json` route (use `--no-nav`, `--no-route`, or `--dry` to control it).

## Layout and themes

The shell is a **topbar + fixed sidebar + content area**. Colours come from two orthogonal sets of CSS variables:

- `data-theme` (`light` / `dark` / `scifi`): content-area theme.
- `data-nav-theme` (`green` / `blue`): topbar and sidebar only, independently switchable.

Radii use three steps (6 / 10 / 14), shadows use three levels, and under `scifi` the shadows become cyan glows. The accent colour is controlled by `--accent`; the base font size is 14px and the font stack starts with Segoe UI. The overall look is a restrained tool-like interface: dense information, minimal decoration, and separation through whitespace and thin borders.

## Two-stage scripts

Shared scripts are split semantically into two groups (and the bundle follows the same split):

| Stage | Contents | Loading |
|---|---|---|
| **head** | `arch-render.js` + 13 `core/*` modules (ui / net / ban-guard / latex-doc / status-badge / script-panel / api / padstore / img / radial-menu / ban-screen / ban-index / page) | Synchronous `document.write` inside `<head>`; no DOM dependencies |
| **body** | `auth.js`, `core/catalog-cache.js`, `app.js`, `topbar.js`, `sidebar.js`, `core/polling.js`, `heartbeat.js`, `pk-invite-widget.js`, `pk-notify.js` | Requires the DOM and loads in the body |

::: danger Do not merge the two groups

`app.js`'s `initApp()` reads `document.body.classList`; running it in `<head>` throws and leaves the topbar and sidebar empty. `document.write` is also required (not `appendChild`) to keep synchronous execution order.

:::

## Bundles and versioning

- `assets/js/bundle-loader.js` decides between the merged bundle and raw files based on `localStorage['moj:perf:bundle']`, with `data-part="head"|"body"` selecting the stage.
- After changing shared scripts, rebuild with `node tools/build-bundle.mjs` and keep `PARTS` in `tools/build-bundle.mjs` in sync with `LISTS` in `assets/js/bundle-loader.js`, then run `node tools/check-bundle-lists.mjs`.
- After any JS/CSS change, refresh the asset manifest with `npm run version:assets` (see [Asset Versioning](/dev/assets.html)).
