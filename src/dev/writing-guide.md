---
title: Documentation Template
icon: pen-to-square
order: 9
description: Frontmatter, page skeleton, Markdown features, and checklist for adding a docs page.
---

# Documentation Template

This page explains how to add a new page to the docs site. The starting point is `templates/doc-page.md` at the repository root.

## Where pages live

| Folder | Audience | Examples |
|---|---|---|
| `src/guide/` | First-time users and developers | Local development, environment variables, deployment |
| `src/user/` | Students using the platform | Problems & submission, tokens, PK |
| `src/dev/` | People changing the code | Architecture, frontend/backend conventions, testing |

URL rules:

- `src/<dir>/README.md` → `/<dir>/`
- `src/<dir>/<name>.md` → `/<dir>/<name>.html`

Use kebab-case file names and link with `.html` paths, for example `/dev/architecture.html`.

## Frontmatter

| Field | Required | Description |
|---|---|---|
| `title` | Yes | Page title, also used in navigation and the sidebar |
| `icon` | Recommended | Font Awesome icon name (such as `code`, `book`, `gear`) |
| `order` | Recommended | Sort order within the same folder; lower numbers come first |
| `description` | Yes | One-sentence summary used for SEO and link previews |
| `index: false` | Folder index | Lets a folder README act as the group heading without being listed again |
| `keywords` | Optional | SEO keyword array |

The sidebar is generated from the folder structure by `"/": "structure"` in `src/.vuepress/sidebar.ts`. Only edit `src/.vuepress/navbar.ts` when adding a top-level section.

## Page skeleton

````markdown
---
title: Page Title
icon: circle-info
order: 10
description: One sentence describing what this page solves.
---

# Page Title

> One-sentence takeaway: what this page covers, who it is for, and what you can do after reading it.

## Overview

- Audience:
- Prerequisites:
- Related pages:

## Steps / Rules

1. First step...
2. Second step...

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
````

## Markdown features

Common theme enhancements are enabled:

```markdown
::: tip Tip
:::
::: warning Note
:::
::: danger Do not do this
:::

Inline math: $a^2 + b^2 = c^2$

- [x] Task list item
- [ ] Pending item
```

Tabs that switch in place:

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

## Writing principles

1. **Conclusion first**: open with one sentence stating what the page solves.
2. **Write for the reader**: address "you" or a named role, not an internal conversational tone.
3. **Copy-pasteable**: use code blocks for commands, paths, and configuration so they can be run directly.
4. **No leaks**: never include secrets, real student data, full problem-bank exports, or unreleased problems. Use placeholders such as `<TOKEN>` and `<DOMAIN>`.
5. **Verifiable**: check behaviour, numbers, and paths against code or real runs; mark "To be added" when uncertain.
6. **Cross-link**: connect related pages with internal links to avoid orphan pages.

## Checklist for a new page

- [ ] Frontmatter has `title`, `icon`, `order`, and `description`
- [ ] File name and internal links use `.html` paths
- [ ] Added a link to the folder README index if this is a new topic
- [ ] The page appears in the sidebar in the right position under `npm run docs:dev`
- [ ] `npm run docs:build` passes
- [ ] No secrets, personal data, or unreleased problem-bank content
