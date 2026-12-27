# moj-dev-doc

Documentation site for **WYK Maths Team (MOJ)**, built with [VuePress 2](https://v2.vuepress.vuejs.org/) and [vuepress-theme-hope](https://theme-hope.vuejs.press/). The structure and navigation follow the [BetterGI docs site](https://www.bettergi.com/doc.html).

- Standalone site: <https://moj-dev-doc.vercel.app/>
- Embedded in the main site: <https://moj.wyk.edu.hk/doc> (a full-page iframe rendered by `doc.html` in [wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code))
- Repository: <https://github.com/wyk-maths-team/moj-dev-doc>

Content is derived from the main repository's `README.md`, source code, and internal notes. When documentation and code disagree, **the code and running site win** — update the page rather than changing code to match outdated text.

## At a glance

| Item | Value |
|---|---|
| Framework | VuePress 2 (`2.0.0-rc.33`) + `vuepress-theme-hope` (`2.0.0-rc.112`) |
| Runtime | Node.js 24.x, npm |
| Build output | `src/.vuepress/dist` |
| Primary colour | `#1f5fa8` (blue); green/red/amber reserved for semantic success/error/warning states |
| CI | GitHub Actions runs `npm ci` and `npm run docs:build` |
| Hosting | Vercel project `moj-dev-doc` |
| Main-site integration | `/doc` → `doc.html` → iframe of this site |

## Repository layout

```text
moj-dev-doc/
├── src/
│   ├── .vuepress/
│   │   ├── config.ts           site metadata, head tags, Vite/SSR config
│   │   ├── theme.ts            navbar, sidebar, markdown features, plugins
│   │   ├── navbar.ts           top navigation
│   │   ├── sidebar.ts          sidebar ("structure": generated from folders and `order`)
│   │   ├── styles/
│   │   │   ├── config.scss     primary theme colour
│   │   │   └── index.scss      blue overrides for neutral callouts
│   │   └── public/             logo.svg, favicon.svg, robots.txt, generated sitemap
│   ├── README.md               home page (`home: true`)
│   ├── guide/                  getting started, local dev, env vars, deployment
│   ├── user/                   user guide
│   └── dev/                    developer docs and writing guide
├── scripts/generate-sitemap.mjs
├── templates/doc-page.md       starting point for new pages
├── .github/workflows/build.yml
├── vercel.json
└── package.json
```

## Local development

Requirements: Node.js 24 and npm.

```bash
npm install
npm run docs:dev          # http://localhost:8080
```

Build the static site:

```bash
npm run docs:build        # runs docs:sitemap, then vuepress build src
```

The output is `src/.vuepress/dist`. The dev server also supports `--port`, for example `npm run docs:dev -- --port 8090`. Use `npm run docs:clean-dev` if the Vite cache looks stale.

## Scripts

| Script | Purpose |
|---|---|
| `npm run docs:dev` | Start the local dev server (default port 8080) |
| `npm run docs:clean-dev` | Clear the VuePress cache, then start the dev server |
| `npm run docs:sitemap` | Generate `src/.vuepress/public/sitemap.xml` from all Markdown pages |
| `npm run docs:build` | Generate the sitemap and build the production site |

## Content map

| Folder | Audience | Pages |
|---|---|---|
| `src/guide/` | First-time users and developers | Getting Started, Local Development, Environment Variables, Deployment |
| `src/user/` | Students using the platform | Overview, Problems & Submission, Judging, Tokens, Contests, PK, Game Map, Achievements & Progress, Study Materials, Settings & Account, Help & Feedback |
| `src/dev/` | People changing code | Overview, Architecture, Frontend, Backend, Data Model, Judging & AI Grading, Asset Versioning, Testing, AI Gateway, Security, Documentation Template |

Each folder's `README.md` is the section landing page. Keep the landing pages' tables and links in sync when adding or renaming pages.

## Adding a page

1. Copy `templates/doc-page.md` into `src/guide/`, `src/user/`, or `src/dev/`.
2. Fill in frontmatter: `title`, `icon` (Font Awesome name), `order` (lower first), `description` (required for SEO and link previews), optional `keywords`.
3. Link to it with an `.html` path, for example `/dev/architecture.html`.
4. Add it to the folder's `README.md` index table.
5. Run `npm run docs:dev` to confirm the sidebar entry and order; run `npm run docs:build` before merging.

The sidebar uses `sidebar.ts` → `{ "/": "structure" }`, so no sidebar file edits are needed for pages inside an existing folder. Add a top-level section in `navbar.ts` and create a folder with its own `README.md` (with `index: false`) only when introducing a new section.

## Theme and styling

- **Primary colour**: `src/.vuepress/styles/config.scss` sets `$theme-color: #1f5fa8;`. Theme-hope derives link, hover, button, active-sidebar, home-hero, and code-accent colours from it.
- **Neutral callouts use blue**: `src/.vuepress/styles/index.scss` maps `tip`, `info`, `note`, and `important` hints to the accent variables.
- **Semantic colours stay semantic**: `warning` (amber), `danger`/`caution` (red), success ticks, and wrong-answer crosses keep their meaning.
- **Logo and favicon**: `src/.vuepress/public/logo.svg` and `favicon.svg` use the same blue fill.
- **Brand constants**: site title, description, keywords, `theme-color`, and the GitHub repo links live in `config.ts` and `theme.ts`.

Only add new colours for a semantic reason. Neutral UI should remain in the blue family so the docs site looks like one product with the main site.

## SEO and sitemap

- `DOCS_SITE_URL` overrides the site URL (default `https://moj-dev-doc.vercel.app`); it feeds the theme `hostname`, canonical/OG URL generation, and the sitemap.
- Page `description`, title, and Open Graph tags come from frontmatter through the theme's SEO plugin. Do not repeat global OG/Twitter tags in `config.ts`.
- `scripts/generate-sitemap.mjs` scans all Markdown files under `src/` (excluding `.vuepress`), maps `README.md` to folder URLs and other files to `.html`, and writes `src/.vuepress/public/sitemap.xml`. That file is generated and gitignored.
- Frontmatter `description` values containing `: ` must be quoted, or use an em dash instead. A YAML parse error stops the build at the "preparing data" stage.

## Deployment

The docs site is its own Vercel project:

| Setting | Value |
|---|---|
| Framework Preset | Other |
| Install Command | `npm install` |
| Build Command | `npm run docs:build` |
| Output Directory | `src/.vuepress/dist` |
| Node.js | 24.x (from `package.json` `engines`) |
| Environment variable | `DOCS_SITE_URL` — leave unset while using `https://moj-dev-doc.vercel.app`; set it to the custom domain once attached |

[vercel.json](vercel.json) already declares these settings. Pushes to `main` deploy automatically. GitHub Actions runs `npm ci && npm run docs:build` on pushes and pull requests.

### Custom domain

To serve the docs at `doc.moj.wyk.edu.hk`:

1. Add `doc.moj.wyk.edu.hk` in the Vercel project under **Settings → Domains**.
2. In the Cloudflare zone for `wyk.edu.hk`, add a **CNAME** record: name `doc.moj`, target `cname.vercel-dns.com` (or the target Vercel shows), proxy status **DNS only**.
3. Keep it grey-clouded: Cloudflare's free Universal SSL covers `*.wyk.edu.hk` but not the second-level `doc.moj.wyk.edu.hk`. Vercel issues a certificate for the new hostname directly. If you must keep it proxied, enable Cloudflare Total TLS / Advanced Certificate Manager for the hostname first.
4. Once the domain is valid in Vercel, set `DOCS_SITE_URL=https://doc.moj.wyk.edu.hk` so canonical URLs and the sitemap point at the final host.
5. If the main site's `/doc` iframe should follow the new domain, update its `src` in the main repository's `doc.html` and redeploy.

## Embedding in the main site

The main repository contains a standalone `doc.html` whose body is a single full-viewport iframe pointing at `https://moj-dev-doc.vercel.app/`. A `vercel.json` rewrite maps `/doc` to `/doc.html`, and the Help sidebar group links to `/doc` as **Documentation**.

If the docs URL changes, update the iframe `src` in `doc.html`, redeploy the main site, and keep this repository's `DOCS_SITE_URL` aligned. The iframe page intentionally has no topbar, sidebar, or scripts of its own.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| Build fails with `Unknown file extension ".css"` or `Cannot find package '@internal/routes'` | Vite 8's SSR build externalized VuePress client packages. `viteBundler` in `config.ts` sets `ssr.noExternal` for `@vuepress/*`, `vuepress-theme-hope`, `vuepress-plugin-*`, and `vuepress-shared`. Keep that block when upgrading. |
| Build fails while preparing data with `YAMLException` | Frontmatter has an unquoted colon-space in a value (often `description`). Quote the value or replace `: ` with an em dash. |
| Page not in sidebar | Check the file is under `src/guide`, `src/user`, or `src/dev`, and has numeric `order`. |
| Internal links 404 | VuePress v2 emits `.html` files. Link to `/user/problems.html`, not `/user/problems.md`. |
| Stale search/dev artifacts | Run `npm run docs:clean-dev`. |
| Sitemap missing | Run `npm run docs:sitemap` or `npm run docs:build`; the file is generated and ignored by Git. |
| Custom domain shows a TLS error | The Cloudflare proxy is enabled without a certificate covering the second-level hostname. Switch the record to DNS only or enable Total TLS. |
| Page jumps upward to a heading while scrolling | Known `vuepress-theme-hope@2.0.0-rc.112` issue: the theme injects the deprecated router `scrollBehavior`, so active-header-links hash updates scroll the viewport. `theme.ts` sets `activeHeaderLinks: false` as a workaround; keep it disabled until the theme is upgraded to a release that migrates to `ScrollRestoration`. |

## Relationship with the main repository

This directory is an **independent Git repository** with its own `.git`; it is not part of the main repository's tree. The main repository ignores `moj-dev-doc/` in `.gitignore`. Keep cross-links pointing at public main-repository files or the live site, and never copy secrets, private handbooks, student data, or unreleased problem-bank content into docs pages.
