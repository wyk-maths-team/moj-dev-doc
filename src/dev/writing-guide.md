---
title: Documentation Template
icon: pen-to-square
order: 11
description: How to add, structure, style, and verify pages on the MOJ documentation site.
---

# Documentation Template

This page explains how the docs site is organised and how to write a new page. The copy-paste starting point is `templates/doc-page.md` in the `moj-dev-doc` repository.

## Where pages live

| Folder | Audience | Page order (current) |
|---|---|---|
| `src/guide/` | First-time users and developers | Getting Started; Local Development; Environment Variables; Deployment |
| `src/user/` | Students using MOJ | Overview; Problems & Submission; Judging; Tokens; Contests; PK; Achievements & Progress; Game Map; Study Materials; Settings & Account; Help & Feedback |
| `src/dev/` | People changing code | Overview; Architecture; Frontend; Backend; Data Model; Judging & AI Grading; Asset Versioning; Testing & Checks; AI Gateway; Security; Documentation Template |

URL rules:

- `src/<dir>/README.md` → `/<dir>/`
- `src/<dir>/<name>.md` → `/<dir>/<name>.html`

Use kebab-case file names and link with `.html` paths, for example `[Architecture](/dev/architecture.html)`.

## Frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | Yes | Page title in the sidebar, breadcrumb, and title tag |
| `icon` | Recommended | Font Awesome name, e.g. `book`, `code`, `gear`, `database` |
| `order` | Recommended | Sort order within a folder; lower numbers come first |
| `description` | Yes | One-sentence summary; used for SEO and link previews |
| `index: false` | Folder landing pages | Makes the README act as the group heading instead of an extra row |
| `keywords` | Optional | SEO keyword array |
| `home: true` | Home page only | Enables the theme home layout with hero and highlight sections |

::: warning YAML quoting
Values containing a colon followed by a space (for example `description: Endpoint: overview`) are invalid YAML unless quoted. Prefer an em dash: `description: Endpoint — overview`, or wrap the value in quotes.
:::

The sidebar is generated from the folder structure by `sidebar.ts` (`"/": "structure"`). You do not need to edit a sidebar file for pages inside an existing folder. Edit `navbar.ts` only when adding a top-level section; create the folder README with `index: false` and add a navbar entry.

## Page skeleton

````markdown
---
title: Page Title
icon: circle-info
order: 99
description: One sentence describing what this page solves.
---

# Page Title

> One-sentence takeaway: what this page covers, who it is for, and what you can do after reading it.

## Overview

- **Audience:** who this is for.
- **Prerequisites:** what to read or configure first.
- **Related pages:** [Related page](/dev/).

## Steps / Rules

1. First step, with the exact command or action.
2. Second step, with the expected result.

::: tip Tip
Extra context, pitfalls, or practical notes.
:::

## Example

```bash
command --flag
```

## FAQ

| Symptom | Cause | Fix |
|---|---|---|
|  |  |  |

## Next steps

- [Related page](/dev/)
````

Delete sections that do not apply. Keep the conclusion and key facts near the top.

## Markdown features

The theme enables these enhancements (see `theme.ts`):

- **Hint containers** (`tip`, `warning`, `danger`):

  ```markdown
  ::: tip Tip
  Neutral helpful context — rendered in the blue palette.
  :::

  ::: warning Warning
  Something that can go wrong or cost tokens.
  :::

  ::: danger Do not do this
  Destructive or irreversible actions.
  :::
  ```

- **Code tabs** for alternate commands:

  ````markdown
  ::: code-tabs
  @tab npm
  ```bash
  npm run docs:dev
  ```
  
  @tab pnpm
  ```bash
  pnpm docs:dev
  ```
  :::
  ````

- **Inline math** with KaTeX: `$a^2 + b^2 = c^2$`.
- **Task lists**, tables, `mark`, sub/superscript, image sizes, and code fences with language hints.
- Relative page links use `.html`; external links open normally.

## Theme and colour rules

- Primary colour is `#1f5fa8`, set in `src/.vuepress/styles/config.scss`; links, buttons, active navigation, the home hero, and search accents derive from it.
- Neutral callouts (`tip`, `info`, `note`, `important`) are blue via `src/.vuepress/styles/index.scss`.
- **Semantic colours are exceptions**: green for success ticks, red for errors/danger crosses/badges, amber for warnings. Do not use these colours as decoration or for neutral UI.
- Add custom CSS only in `src/.vuepress/styles/index.scss`; avoid inline styles in Markdown.
- Logo/favicon use the same blue fill as the theme.

## Writing rules

1. **Conclusion first**: open with one sentence saying what the page solves.
2. **Write for the reader**: use "you" or a named role; do not write internal conversational notes.
3. **Copy-pasteable commands**: exact paths, flags, and environment variable names in code blocks.
4. **No leaks**: never include real secrets, API keys, student data, full problem-bank exports, or unreleased problems. Use placeholders such as `<TOKEN>` and `<DOMAIN>`.
5. **Verifiable**: check behaviour, limits, numbers, and routes against the code or a real run. Mark "To be added" only when the information is not yet known.
6. **Cross-link**: link related pages and add the new page to the folder README index table.
7. **Consistent names**: use the product names shown on the site — MOJ, Token Hub, Game Map, Contests, Virtual Contests, PK, Devil Pass.
8. **Keep in sync**: when code changes a limit, price, route, or workflow, update the relevant user and developer pages in the same change.

## Preview and validate

```bash
npm install
npm run docs:dev          # http://localhost:8080
npm run docs:build        # production build; must succeed before pushing
```

- The dev server shows the page in the generated sidebar; check its order and title.
- A build failure while preparing data usually means invalid frontmatter YAML (often an unquoted colon).
- Internal links should target `.html` files. The build does not make a missing cross-link obvious, so check added links manually.

## Adding or renaming a top-level section

1. Create `src/<section>/README.md` with `index: false`, a title, icon, and description.
2. Add a navbar entry in `src/.vuepress/navbar.ts`.
3. Add links to the section from `src/README.md` and `src/guide/README.md` if appropriate.
4. Run `npm run docs:build` and check the navbar and sidebar.

Renaming a page changes its URL. Update every internal link and the folder README; there is no automatic redirect configured by default.

## Checklist for a new page

- [ ] Frontmatter has `title`, `icon`, `order`, and `description`.
- [ ] File name is kebab-case; internal links use `.html` paths.
- [ ] Added to the folder README index and cross-linked from related pages.
- [ ] No secrets, personal data, or unreleased problem content.
- [ ] Sentence-level facts verified against the source or running site.
- [ ] `npm run docs:build` passes; page appears in the sidebar in the right order.

Related: [Developer Docs](/dev/), repository README, and `templates/doc-page.md`.
