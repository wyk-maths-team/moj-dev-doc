---
title: 后端约定
icon: server
order: 4
description: API 模块、单一 MongoClient 连接池、限流、鉴权与原子写。
---

# 后端约定

## API 模块

- `api/` 下每个 JS 文件对应一个动作组，通常通过 query/body 里的 `action` 或 HTTP 方法区分具体操作。
- 下划线开头的模块（如 `api/_db.js`、`api/_pdb.js`）是共享代码，不作为路由暴露。
- `api/admin/`、`api/port/`、`api/temp/` 是分组目录。
- 共享逻辑放 `lib/`，不要复制粘贴到端点里。

## MongoDB 连接池

所有端点必须使用 `lib/mongo.js` 的**唯一** `MongoClient`，不要按请求新建：

- 并发首次请求共享同一个 connection promise，否则 N 个冷启动会各建一个池。
- 池很小：`maxPoolSize` 5、`maxConnecting` 2、`maxIdleTimeMS` 30 s、`waitQueueTimeoutMS` 8 s。
- 每实例背压：`wrapHandler` 先占坑再进 handler，最多 `MONGODB_MAX_INFLIGHT`（默认 16）个请求同时进入驱动。
- `GET /api/db-health` 可查实时数字，`clientsCreated` 必须恒为 1。

## 限流

`lib/rateLimit.js` 用 Mongo `rate_limits` 集合的单文档原子固定窗口：默认 30 次/秒，超限封 30 秒；`expiresAt` 由 TTL 索引回收。数据库故障时退回进程内 `Map`。`api/submit.js` 另有单题/批量/题量内存配额。

## 鉴权

- JWT 签名的会话 token 带 `tv`（tokenVersion）；用户记录里的 `tokenVersion` 与之不一致即失效。
- 密码使用 bcrypt；学校账号走 Microsoft OAuth，只接受 `ALLOWED_DOMAIN` 域。
- 相关模块：`lib/auth.js`、`lib/session.js`、`api/login.js`、`api/users.js`。

## 原子写

::: warning 不要读改写

商店购买、买能量、每日任务领取、宝箱占坑等写操作必须走原子条件更新（`$inc`、带条件的 `updateOne`、确定性 `_id` 占坑），禁止「先读后写」。否则并发会双花。

:::

AI 批改的 STEPS 任务同样是幂等的：`saveStepsModelResult` 保存模型结果与确定性 `subid`，`finalizeStepsGradingTask` 用 120 秒租约 + checkpoint 幂等写提交、用户状态、首次奖励、竞赛计分、后续钩子、扣费与用量。接口返回 `{ success: true, status: 'processing', taskId }` 时，前端必须继续轮询同一个 `taskId`，不能重试新建任务。

## 主要 API 分组

| 分组 | 文件示例 |
|---|---|
| 提交与判题 | `submit.js`、`submissions.js`、`steps-grade.js`、`image-grade.js` |
| 题库 | `problem.js`、`hint.js`、`solution.js`、`search.js`、`classify.js` |
| 用户与组织 | `users.js`、`organizations.js`、`auth.js`、`login.js`、`messages.js` |
| 比赛与 PK | `contests.js`、`virtual-contest.js`、`pk.js`、`pk-bet.js` |
| 经济与地图 | `token.js`、`token-hub.js`、`game-db.js`、`charge.js` |
| 内容与试卷 | `paper.js`、`render-paper.js`、`course.js`、`knowledge-tree.js`、`skills.js` |
| 管理 | `admin.js`、`api/admin/*` |
| AI 网关 | `ai.js`（见 [AI 网关](/dev/ai-gateway.html)） |
