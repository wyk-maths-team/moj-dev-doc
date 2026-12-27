---
title: 前端约定
icon: palette
order: 3
description: 无框架多页结构、主题变量、两阶段脚本加载与资源版本化。
---

# 前端约定

## 无框架多页应用

- 每个页面是根目录（或子目录）里的一个 `.html`；样式和脚本都有对应的静态文件。
- 新页面由 `node tools/new-page.mjs <name>` 从 `_template/` 生成，脚本会同时接好导航与 `vercel.json` 路由（可用 `--no-nav`、`--no-route`、`--dry` 控制）。

## 布局与主题

界面骨架是**顶栏 + 固定侧边栏 + 内容区**。配色由两组正交的 CSS 变量驱动：

- `data-theme`（`light` / `dark` / `scifi`）：内容区主题。
- `data-nav-theme`（`green` / `blue`）：只影响 topbar 与 sidebar，可独立换色。

圆角统一 6 / 10 / 14 三档，阴影三档且 `scifi` 下换成青色光晕，强调色由 `--accent` 单点控制；字号基准 14px，字体栈以 Segoe UI 打头。整体是克制的工具型界面：信息密度高、装饰少、靠留白与细边框分区。

## 两阶段脚本

共享脚本被语义性地拆成两组（bundle 也按此拆）：

| 段 | 内容 | 加载方式 |
|---|---|---|
| **head** | `arch-render.js` + 13 个 `core/*`（ui / net / ban-guard / latex-doc / status-badge / script-panel / api / padstore / img / radial-menu / ban-screen / ban-index / page） | `<head>` 内同步 `document.write`，无 DOM 依赖 |
| **body** | `auth.js`、`core/catalog-cache.js`、`app.js`、`topbar.js`、`sidebar.js`、`core/polling.js`、`heartbeat.js`、`pk-invite-widget.js`、`pk-notify.js` | 需要 DOM，在 body 加载 |

::: danger 不要合并两组

`app.js` 的 `initApp()` 要读 `document.body.classList`；若在 `<head>` 执行会抛错，导致 topbar / sidebar 全空。`document.write` 也是必需的（不是 `appendChild`），才能保持同步按序执行。

:::

## bundle 与版本号

- `assets/js/bundle-loader.js` 根据 `localStorage['moj:perf:bundle']` 决定加载合并包还是原始文件，`data-part="head"|"body"` 区分两段。
- 改共享脚本时用 `node tools/build-bundle.mjs` 重建，并同步 `tools/build-bundle.mjs` 的 `PARTS` 与 `assets/js/bundle-loader.js` 的 `LISTS`，然后 `node tools/check-bundle-lists.mjs` 校验。
- 任何 JS/CSS 改动后必须刷新资源指纹：`npm run version:assets`（详见[静态资源版本化](/dev/assets.html)）。
