---
title: Frontend Conventions
icon: palette
order: 3
description: Page anatomy, Page.boot, CSS variable themes, two-stage script loading, bundles, and adding new pages.
---

# Frontend Conventions

The main site is a framework-free multi-page application. Each page is a standalone HTML document with hand-written CSS and JavaScript; there is no client-side router or bundler at runtime.

## Page anatomy

A standard page contains:

1. A `<head>` with character set, theme bootstrap, viewport, title, favicon, styles, and the shared **head** scripts (either inline or via `bundle-loader.js` with `data-part="head"`). Some pages use the `<!-- moj-core-head:start -->` markers so the deployment build can inject a versioned bundle loader.
2. A body with the shell containers:

   ```html
   <div id="appContainer">
     <header class="topbar" id="topbarContainer"></header>
     <aside class="sidebar" id="sidebarContainer"></aside>
     <main class="main-content" id="mainContent">
       <!-- page content is rendered here -->
     </main>
   </div>
   ```

3. Shared **body** scripts after the shell: `auth.js`, `virtual-guard.js`, `core/preferences.js`, `core/catalog-cache.js`, `app.js`, `topbar.js`, `sidebar.js`, `core/polling.js`, `heartbeat.js`, `pk-invite-widget.js`, `pk-notify.js`, followed by the page script.

New pages should follow `_template/page.html` and `_template/page.js`: declare `Page.boot({ title, requireAuth, skeleton })`, then put page logic in `Page.ready(async (user) => { ... })`. Use `API.get`/`API.post` for API calls and `DSHUI.esc()` for any user-controlled text inserted into HTML. Only modify `#mainContent`; the topbar and sidebar are owned by shared components.

```js
Page.boot({ title: 'Statistics', requireAuth: true, skeleton: true });

Page.ready(async (user) => {
  const main = document.getElementById('mainContent');
  const data = await API.get('/api/charts');
  main.textContent = `Hello ${user ? user.displayName : 'guest'}`;
  // render data into #mainContent; escape user text with DSHUI.esc()
});
```

The full template shows the standard skeleton, auth attribute, and error fallback. `assets/js/core/page.js` sets the document title, enforces auth when requested, shows a skeleton screen, and routes uncaught page errors to the shared error reporter.

## Layout and themes

Colours come from two orthogonal sets of CSS variables:

- `data-theme` on `<html>`: `light`, `dark`, or `scifi` content theme.
- `data-nav-theme` on `<html>`: `green` or `blue` for the topbar and sidebar only.

Other visual conventions:

- Radii use three steps (6 / 10 / 14); shadows have three levels, with cyan glows under `scifi`.
- The accent colour is controlled by `--accent`; the base font size is 14px and the font stack starts with Segoe UI.
- Preferences (theme, nav theme, font size, compact mode, animations, 3D buttons, hide difficulty, show tags, PK notifications, statement image rendering, PDF render quality) are synced to `/api/preferences`; `localStorage` is a cache.
- The design intent is a restrained tool-like interface: dense information, minimal decoration, whitespace and thin borders for separation.

## Two-stage script loading

Shared scripts are split into two groups by execution timing. The split is semantic, not stylistic.

| Stage | Scripts | Loading |
|---|---|---|
| **head** | `arch-render.js` + 13 `core/*` modules: `ui`, `net`, `ban-guard`, `latex-doc`, `status-badge`, `script-panel`, `api`, `padstore`, `img`, `radial-menu`, `ban-screen`, `ban-index`, `page` | Synchronous `document.write` in `<head>`; no DOM dependencies |
| **body** | `auth.js`, `virtual-guard.js`, `core/preferences.js`, `core/catalog-cache.js`, `app.js`, `topbar.js`, `sidebar.js`, `core/polling.js`, `heartbeat.js`, `pk-invite-widget.js`, `pk-notify.js` | Requires the DOM and loads in the body |

::: danger Do not merge the two groups

`app.js`'s `initApp()` reads `document.body.classList`; executing it in `<head>` throws and leaves the topbar and sidebar empty. `document.write` is required (not `appendChild`) to preserve synchronous ordering. The bundle builder keeps the same split.
:::

## Bundles and versioning

- `assets/js/bundle-loader.js` chooses between merged bundles and raw files using `localStorage['moj:perf:bundle']`, with `data-part="head"|"body"` selecting the stage.
- The bundle lists live in two places: `PARTS` in `tools/build-bundle.mjs` and `LISTS` in `assets/js/bundle-loader.js`. Keep them in sync; `node tools/check-bundle-lists.mjs` verifies this.
- Build bundles when shared scripts change:

  ```bash
  node tools/build-bundle.mjs
  node tools/check-bundle-lists.mjs
  npm run version:assets
  ```

- After any JS/CSS change, refresh the asset manifest. Source HTML must not contain hand-written `?v=` query strings; the deployment build injects hashes. See [Asset Versioning](/dev/assets.html).

## Adding a page

Use the generator rather than copying files by hand:

```bash
npm run new:page -- stats --title "Statistics" --icon fa-chart-simple --public
```

It creates `<name>.html` and `assets/js/pages/<name>.js` from `_template/`, adds an `EXTRA_NAV` entry in `assets/js/sidebar.js`, and inserts a rewrite before the catch-all in `vercel.json`. Flags: `--title`, `--path`, `--icon`, `--public`, `--admin`, `--no-nav`, `--no-route`, `--dry`.

After generating a page:

1. Edit the page script to implement the UI and API calls.
2. Make sure the page title and `meta requires-auth` value match the intended access level.
3. Run `npm run version:assets`.
4. Test the clean URL locally with `npm run serve`.
5. Add relevant tests and run `npm run check:syntax`.

## Client helpers

| Helper | Purpose |
|---|---|
| `DSHUI` (`core/ui.js`) | Shared UI helpers; `DSHUI.esc()` escapes HTML text |
| `API` / `apiCall` (`core/api.js`, `core/net.js`) | API requests, error panels, `ApiError` with `code` and `requestId` |
| `Page` (`core/page.js`) | `Page.boot` / `Page.ready`, auth guard, skeleton, uncaught error reporting |
| `MojCatalog` (`core/catalog-cache.js`) | Client-side problem catalog cache |
| `core/preferences.js` | Syncs whitelisted preferences with `/api/preferences` |
| `core/status-badge.js` | Renders verdict/status labels consistently |
| `virtual-guard.js` | Virtual Participation lock UI/redirects |

## Special pages

- `doc.html` is intentionally a pure full-page iframe loading the external docs site. It has no main-site topbar, sidebar, or scripts.
- Admin pages use the same shell but typically hide non-admin navigation and require an admin role.

## Related

[Backend Conventions](/dev/backend.html) · [Asset Versioning](/dev/assets.html) · [Local Development](/guide/local-dev.html)
