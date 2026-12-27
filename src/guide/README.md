---
title: 快速上手
icon: lightbulb
order: 1
index: false
description: 如何登录 MOJ、开始刷题，以及在本地把平台跑起来。
---

# 快速上手

MOJ（**WYK Maths Team — Online Judge**）是香港华仁书院数学队的在线评测平台：题库、自动判题、AI 辅助批改、限时比赛、PK 对战、学习地图与个人进度都在同一个站点里。

- 线上站点：<https://moj.wyk.edu.hk>
- 用户手册：[题库与提交](/user/problems.html)、[判题与状态](/user/judging.html)、[比赛](/user/contest.html)、[PK 对战](/user/pk.html)
- 开发文档：[架构总览](/dev/architecture.html)、[前端约定](/dev/frontend.html)、[后端约定](/dev/backend.html)
- 本机开发：[本地开发](/guide/local-dev.html)、[环境变量](/guide/environment.html)、[部署](/guide/deploy.html)

## 学生：三步开始

1. 打开 <https://moj.wyk.edu.hk>，用学校账号 `sXXXXX@cloud.wyk.edu.hk` 登录；校外账号由管理员手动创建。
2. 进入 **Problems**，选一道题，在输入框里填答案（支持 `1/2`、`sqrt(25)` 这类算式），提交后立刻看到判题结果。
3. 想要更多 Token、主题或 PK 对局？先读 [Token 经济](/user/tokens.html) 和 [比赛](/user/contest.html)。

::: tip 三种提交方式

- **Text submit**：直接填数值答案，立刻判题。
- **Image submit（AI）**：上传手写过程照片，由 AI 批改。
- **Steps submit（AI）**：输入解答步骤，由 AI 批改（消耗 Token）。

:::

## 开发者：本地跑起来

要求 Node.js 24、npm，以及可用的 MongoDB Atlas 连接。

```bash
npm install
# 按 .env.example 创建 .env.local（不要提交）
npm run serve          # http://127.0.0.1:3000
```

接着读：

- [本地开发](/guide/local-dev.html) —— `tools/serve.mjs` 做了什么
- [环境变量](/guide/environment.html) —— 每个变量在哪里配置
- [架构总览](/dev/architecture.html) —— 前端、API 与数据库如何组织

## 这本手册怎么读

| 你是 | 从这里开始 |
|---|---|
| 第一次使用平台的学生 | [用户手册](/user/) |
| 要改页面或接口的开发者 | [开发文档](/dev/) |
| 要新增一篇文档的人 | [文档写作模板](/dev/writing-guide.html) |
