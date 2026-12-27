---
title: 环境变量
icon: gear
order: 3
description: MOJ 本地与生产环境所需的变量及获取方式。
---

# 环境变量

从带完整注释的 `.env.example` 开始，每个变量都写了用途与获取位置。

```bash
cp .env.example .env.local
# 在 .env.local 里填真实值；它已被 gitignore
npm run serve
```

`tools/serve.mjs` 先加载 `.env.local`，再加载 `.env`，且不覆盖进程环境中已有的值。

## 最低可用配置

| 变量 | 用途 | 从哪里获取 |
|---|---|---|
| `MONGODB_URI` | MongoDB 连接串 | MongoDB Atlas → Database → Connect → Drivers（数据库用户 + 集群主机） |
| `MONGODB_DB` | 数据库名（生产为 `wyk_math`） | Atlas 数据库名 |
| `JWT_SECRET` | 登录/会话 JWT 签名 | `openssl rand -hex 32` 生成 |
| `ALLOWED_DOMAIN` | 限制学校邮箱登录域 | 学校 Microsoft 租户/域，例如 `cloud.wyk.edu.hk` |

## 按功能启用的变量

不用到的功能可以留空：

| 功能 | 变量（示例） |
|---|---|
| AI 批改 / AI 网关 | `DEEPSEEK_API_KEY`、`DEEPSEEK_API_BASE`、`WYK_MATHS_API`，以及其他模型提供商的密钥 |
| 图片上传 | Cloudinary 的 `CLOUDINARY_CLOUD_NAME`、`CLOUDINARY_API_KEY`、`CLOUDINARY_API_SECRET` |
| 静态资源发布 | `GITHUB_TOKEN`、`GITHUB_OWNER`、`GITHUB_REPO`、`GITHUB_BRANCH` |
| Microsoft SSO | `MICROSOFT_CLIENT_ID`、`MICROSOFT_CLIENT_SECRET`、`MICROSOFT_REDIRECT_URI` |
| 部署自动化 | `VERCEL_TOKEN` |
| 连接池调优 | 见 `.env.example` 与 [后端约定](/dev/backend.html) |

## 规则

- 永远不要提交 `.env`、`.env.local` 或真实密钥。
- 所有服务端端点必须复用 `lib/mongo.js` 里的同一个连接池，不要在请求里新建 `MongoClient`。
- 在 Vercel 上到 **Project Settings → Environment Variables** 为 Production / Preview / Development 配置同名变量；改完变量需要重新部署才生效。
- 文档站本身只需要可选的 `DOCS_SITE_URL`（见 [部署](/guide/deploy.html)）。
