# moj-dev-doc

Documentation site for WYK Maths Team (MOJ), built with [VuePress 2](https://v2.vuepress.vuejs.org/) and [vuepress-theme-hope](https://theme-hope.vuejs.press/). The structure follows the [BetterGI docs site](https://www.bettergi.com/doc.html).

Content is based on `README.md` and internal notes in the main repository [wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code). Items marked "To be added" need more detail in later iterations.

## Structure

```text
moj-dev-doc/
├── src/
│   ├── .vuepress/
│   │   ├── config.ts        site config (title, SEO, bundler)
│   │   ├── theme.ts         theme config (navbar, sidebar, markdown)
│   │   ├── navbar.ts        top navigation
│   │   ├── sidebar.ts       sidebar ("structure": generated from folders)
│   │   └── public/          logo, favicon, robots, sitemap
│   ├── README.md            home page (home: true)
│   ├── guide/               getting started, local dev, env, deploy
│   ├── user/                user guide
│   └── dev/                 developer docs and page template
├── scripts/generate-sitemap.mjs
├── templates/doc-page.md    starting point for new pages
└── .github/workflows/build.yml
```

## Local development

```bash
npm install
npm run docs:dev        # http://localhost:8080
```

Build the static site:

```bash
npm run docs:build      # output: src/.vuepress/dist
```

## Writing docs

- Copy `templates/doc-page.md` into `src/user/`, `src/dev/`, or `src/guide/`.
- Frontmatter should include `title`, `icon`, `order`, and `description`.
- The sidebar is generated from folders and `order` via `sidebar.ts` (`"/": "structure"`). Only edit `navbar.ts` when adding a top-level section.
- See the full guide at [/dev/writing-guide.html](src/dev/writing-guide.md).

## Deploying to Vercel

1. Import this repository in Vercel.
2. Framework Preset: **Other**.
3. Build Command: `npm run docs:build`; Output Directory: `src/.vuepress/dist`.
4. Optional environment variable `DOCS_SITE_URL` (default `https://moj-dev-doc.vercel.app`; set it to `https://doc.moj.wyk.edu.hk` once the custom domain is attached).
5. Attach the domain and deploy.

## Relationship to the main repository

This directory is an **independent Git repository** with its own `.git`, so it is not committed with the main repository. The main repository ignores `moj-dev-doc/` in `.gitignore`.
