---
title: Backend Conventions
icon: server
order: 4
description: API modules, the single MongoClient pool, rate limiting, auth, and atomic writes.
---

# Backend Conventions

## API modules

- Each JS file under `api/` is one action group, usually distinguishing operations through an `action` field in the query/body or the HTTP method.
- Modules starting with an underscore (such as `api/_db.js` and `api/_pdb.js`) are shared code and are not exposed as routes.
- `api/admin/`, `api/port/`, and `api/temp/` are grouped directories.
- Shared logic belongs in `lib/`; do not copy-paste it into endpoints.

## MongoDB connection pool

Every endpoint must use the **single** `MongoClient` from `lib/mongo.js`; never create one per request:

- Concurrent first requests share the same connection promise, otherwise N cold starts create N pools.
- The pool is small: `maxPoolSize` 5, `maxConnecting` 2, `maxIdleTimeMS` 30 s, `waitQueueTimeoutMS` 8 s.
- Per-instance backpressure: `wrapHandler` reserves a slot before reaching the handler, allowing at most `MONGODB_MAX_INFLIGHT` (default 16) concurrent requests into the driver.
- `GET /api/db-health` shows the live numbers; `clientsCreated` must always be 1.

## Rate limiting

`lib/rateLimit.js` uses an atomic single-document fixed window in the Mongo `rate_limits` collection: by default 30 requests/second, with a 30-second ban when exceeded; `expiresAt` is cleaned up by a TTL index. If the database fails, it falls back to an in-process `Map`. `api/submit.js` adds separate in-memory quotas per problem, batch, and problem count.

## Auth

- Session tokens are signed JWTs carrying `tv` (tokenVersion); if the user record's `tokenVersion` differs, the token is invalid.
- Passwords use bcrypt; school accounts use Microsoft OAuth and only accept the `ALLOWED_DOMAIN` domain.
- Related modules: `lib/auth.js`, `lib/session.js`, `api/login.js`, `api/users.js`.

## Atomic writes

::: warning No read-modify-write

Shop purchases, energy buys, daily quest claims, chest reservations, and similar writes must use atomic conditional updates (`$inc`, conditional `updateOne`, deterministic `_id` reservations). Never read then write; concurrent requests would double-spend.

:::

AI grading of STEPS tasks is also idempotent: `saveStepsModelResult` saves the model result, a deterministic `subid`, and `charge/peak`; `finalizeStepsGradingTask` uses a 120-second lease plus a checkpoint to idempotently write the submission, user state, first-time reward, contest scoring, follow-up hooks, charge, and usage. When an endpoint returns `{ success: true, status: 'processing', taskId }`, the frontend must keep polling the same `taskId` instead of creating a new task.

## Main API groups

| Group | Example files |
|---|---|
| Submission and judging | `submit.js`, `submissions.js`, `steps-grade.js`, `image-grade.js` |
| Problems | `problem.js`, `hint.js`, `solution.js`, `search.js`, `classify.js` |
| Users and organisations | `users.js`, `organizations.js`, `auth.js`, `login.js`, `messages.js` |
| Contests and PK | `contests.js`, `virtual-contest.js`, `pk.js`, `pk-bet.js` |
| Economy and map | `token.js`, `token-hub.js`, `game-db.js`, `charge.js` |
| Content and papers | `paper.js`, `render-paper.js`, `course.js`, `knowledge-tree.js`, `skills.js` |
| Admin | `admin.js`, `api/admin/*` |
| AI gateway | `ai.js` (see [AI Gateway](/dev/ai-gateway.html)) |
