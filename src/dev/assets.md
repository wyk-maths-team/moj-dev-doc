---
title: 静态资源版本化
icon: fingerprint
order: 6
description: /assets/** 的不可变缓存、按内容 hash 注入版本与两段 bundle。
---

# 静态资源版本化

## 为什么需要版本号

`vercel.json` 对 `/assets/**` 设置了 `Cache-Control: immutable, max-age=31536000`。任何 JS/CSS 改动都必须改变 URL（或加内容 hash），否则用户会长期拿到旧版本。

## 现行机制（按内容 hash 注入）

源码 HTML **不再**手写 `?v=` / `window.__BUILD_V`；版本由构建时注入：

| 命令 | 作用 |
|---|---|
| `npm run version:assets` | 重新计算每个 JS/CSS 的 8 位 SHA-256，写入清单 `lib/asset-versions.js`（含 `BUILD_VERSION`） |
| `npm run check:versions` | 校验清单是否过期，并确认源 HTML 没有残留 `?v=` / `__BUILD_V` |
| `npm run build` | 部署构建：运行 `scripts/version-assets.mjs --in-place`，把 hash map 注入 `bundle-loader.js` 并重写部署工作区 HTML 的引用（不改源文件） |

> 旧路径 `tools/version-assets.mjs` 只是转发到 `scripts/version-assets.mjs` 的薄包装。

## 两段 bundle

- `node tools/build-bundle.mjs` 生成 head / body 两个共享包。
- 修改共享脚本后，保持 `tools/build-bundle.mjs` 的 `PARTS` 与 `assets/js/bundle-loader.js` 的 `LISTS` 同步，并运行 `node tools/check-bundle-lists.mjs`。
- 两段为何不能合并，见[前端约定](/dev/frontend.html)。

## 自动检查

`.githooks/pre-commit` 先跑全仓语法闸门；当 `assets/` 或 HTML 变更且版本清单过期时刷新清单并检查。提交前建议手动再跑一次：

```bash
npm run check:versions
npm run check:syntax
```

## 资源发布到 jsDelivr

题目表述与配图等大资源不在主仓库，而通过 `wyk-math-team/static` 发布并由 jsDelivr 提供：

```text
https://cdn.jsdelivr.net/gh/wyk-math-team/static@main/...
```

相关阅读：[前端约定](/dev/frontend.html)、[部署](/guide/deploy.html)。
