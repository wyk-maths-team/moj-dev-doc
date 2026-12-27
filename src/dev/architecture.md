---
title: 架构总览
icon: sitemap
order: 2
description: MOJ 的技术栈、目录结构与请求路径。
---

# 架构总览

MOJ 是原生 JavaScript 多页站点 + Vercel Serverless Functions + MongoDB Atlas 的在线评测平台。

## 技术栈

| 层 | 实现 |
|---|---|
| 客户端 | 原生 JavaScript（ES2020+），**无框架** |
| 样式 | 手写 CSS + CSS 变量做主题 |
| 服务端 | Vercel Serverless Functions（Node 24.x） |
| 数据库 | MongoDB Atlas |
| 判题沙箱 | QuickJS（编译成 WASM），16 MB / 1.5 s 上限 |
| 数学排版 | KaTeX |
| 图表 | amCharts 5（CDN 引入，canvas 渲染） |
| 图标 | Font Awesome |
| 认证 | JWT（用户 `tokenVersion` 对比 claims 的 `tv`）+ bcrypt，支持 Microsoft OAuth |

部署无客户端构建步骤：静态文件按原样部署；共享脚本的可选两段 bundle 由手工脚本生成。

## 目录结构

```text
*.html                    根目录页面（多页应用，非 SPA）
api/                      Vercel Serverless 端点（一个模块一个动作组）
  admin/                  ／后台接口
  port/  temp/            ／独立子站与临时端点
lib/                      服务端共享代码：auth、mongo、判题、AI 等
assets/js/core/           客户端基础：transport、auth、catalog 缓存、偏好
assets/js/pages/          页面专属脚本
assets/css/               手写 CSS 与主题变量
tools/                    本地服务器、bundle、生成与审计脚本
tests/  scripts/          Node 回归测试与语法闸门
docs/                     HKMO 题库、技能树、UI 参考等调研资料
vercel.json               生产路由、缓存头、crons 与函数配置
```

## 一次请求怎么走

1. 浏览器请求根目录 HTML（Vercel rewrite 把 `/problems` 等干净 URL 映射到对应页面）。
2. 页面脚本调用 `/api/<name>`，Vercel 把它映射到 `api/<name>.js`。
3. API 通过 `lib/` 使用鉴权、`lib/mongo.js` 的连接池、判题器或 AI 模型链。
4. 题目、提交、用户状态、比赛与 Token 写入 MongoDB Atlas。
5. 题目配图等大资源走 Cloudinary / `wyk-math-team/static`（jsDelivr）。

## 两条硬约定

::: danger 不要破坏的不变量

1. **唯一 MongoClient** —— 所有端点和共享模块只用 `lib/mongo.js` 提供的连接池，详见[后端约定](/dev/backend.html)。
2. **前端两阶段脚本** —— head 组在 `<head>` 里同步 `document.write`，body 组依赖 DOM；两组不能合并，详见[前端约定](/dev/frontend.html)。

:::

## 关键模块

| 模块 | 职责 |
|---|---|
| `api/submit.js` | 提交判题入口 |
| `api/submissions.js` | 提交记录查询 |
| `api/problem.js` | 题目读写（最大的端点之一） |
| `api/steps-grade.js`、`api/image-grade.js` | AI 步骤/图片批改 |
| `api/contests.js`、`api/virtual-contest.js` | 正式比赛与虚拟参赛 |
| `api/pk.js`、`api/pk-bet.js` | PK 对局与下注 |
| `api/game-db.js` | 学习地图：能量、任务、商店、通行证、宝箱 |
| `api/token.js`、`api/token-hub.js` | 货币与每日任务/主题商店 |
| `lib/mongo.js` | 唯一连接池 |
| `lib/auth.js`、`lib/session.js` | 鉴权与会话 |
| `lib/logic-runner.js` | QuickJS 判题沙箱 |
| `lib/steps-grading-finalizer.js` | STEPS 批改幂等收尾 |
| `lib/model-router.js` | AI 模型路由 |
| `lib/rateLimit.js` | 分布式限流 |
