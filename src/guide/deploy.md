---
title: 部署
icon: cloud-arrow-up
order: 4
description: 用 Vercel 部署 MOJ 主站与文档站。
---

# 部署

## 部署前检查

```bash
npm test
npm run check:syntax
npm run check:versions
```

部署时的构建命令是 `npm run build`，它会运行 `scripts/version-assets.mjs --in-place`，把各 JS/CSS 的内容 hash 注入部署工作区的 HTML（源文件本身不保留 `?v=`）。详见[静态资源版本化](/dev/assets.html)。

## 方案 A：Vercel Git 集成（推荐）

1. 把仓库推到 GitHub（`wyk-maths-team/source-code` 的 `main` 分支）。
2. Vercel Dashboard → **Add New → Project → Import Git Repository**。
3. Framework Preset 选 **Other**；Node.js 版本取自 `package.json`（24.x）；Install Command 为 `npm install`；Build Command 设为 `npm run build`。
4. 在 **Environment Variables** 中配置所需变量（至少 `MONGODB_URI`、`MONGODB_DB`、`JWT_SECRET`、`ALLOWED_DOMAIN`）。
5. Deploy。之后每次推送 `main` 都会触发生产部署。
6. 在 **Domains** 绑定 `moj.wyk.edu.hk`，按 Vercel 提示配置 DNS。
7. 更新 `WEBAUTHN_ORIGIN=https://moj.wyk.edu.hk`、`WEBAUTHN_RP_ID=moj.wyk.edu.hk` 与 OAuth 回调地址，然后重新部署。

## 方案 B：Vercel CLI

```bash
npm install -g vercel
vercel login
vercel link
printf '%s' "$MONGODB_URI" | vercel env add MONGODB_URI production
printf '%s' "$MONGODB_DB"  | vercel env add MONGODB_DB production
printf '%s' "$JWT_SECRET"  | vercel env add JWT_SECRET production
vercel --prod
```

环境变量改动后需要重新部署才生效。本地可用 `vercel dev` 或 `vercel env pull .env.local`（拉下来的文件不要提交）。

## 部署注意事项

- 题目表述与配图等大资源通过 jsDelivr 从 `wyk-math-team/static` 提供，不在主仓库。
- 写入题库后刷新 `metadata.problemsVersion`，让服务端目录缓存失效。
- 修改数据库内容前，先校验 ID、答案、难度字段与图片 URL。
- 生产环境包含真实学生账号与记录：保护好 `.env.local`、Vercel token 与生产数据库凭据。

## 文档站部署

文档站（本仓库）是独立项目，部署方式相同但更简单：

| 配置 | 值 |
|---|---|
| Framework Preset | Other |
| Build Command | `npm run docs:build` |
| Output Directory | `src/.vuepress/dist` |
| 环境变量 | `DOCS_SITE_URL`（默认 `https://doc.moj.wyk.edu.hk`） |

部署后绑定文档域名并在 DNS 中配置即可。
