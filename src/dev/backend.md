---
title: Backend Conventions
icon: server
order: 4
description: Endpoint patterns, unified error handling, auth, MongoDB pool and gate, limits, and atomic writes.
---

# Backend Conventions

Server code lives in `api/` (HTTP handlers) and `lib/` (shared logic). Every endpoint should look the same: validate, authenticate, rate-limit, use the shared database connection, write atomically, and return JSON.

## Endpoint pattern

- Each file under `api/` is one action group, usually selecting an operation through `req.query.action`, a body `action`, or the HTTP method.
- Modules starting with `_` (such as `api/_db.js` and `api/_pdb.js`) are shared helpers and are never exposed as routes by the local server.
- `api/admin/`, `api/port/`, and `api/temp/` hold grouped endpoints.
- Shared logic belongs in `lib/`; do not copy business rules into individual endpoints.
- Export a default handler wrapped with `wrapHandler`:

```js
// api/example.js
import { connectToDatabase } from './_db.js';
import { verifyToken } from '../lib/auth.js';
import { applyRateLimit } from '../lib/rateLimit.js';
import { wrapHandler, sendError } from '../lib/errors.js';

async function handler(req, res) {
  if (!(await applyRateLimit(req, res))) return;
  if (req.method !== 'GET') return sendError(req, res, 'BAD_REQUEST', 'Use GET');

  const user = await verifyToken(req);
  if (!user) return res.status(401).json({ success: false, message: 'Unauthorized' });

  const db = await connectToDatabase();
  const doc = await db.collection('metadata').findOne({ _id: 'example' });
  return res.status(200).json({ success: true, doc });
}

export default wrapHandler(handler);
```

`applyRateLimit(req, res)` handles its own 429 response and returns `false` when the request is blocked. `requestId` is attached to failure responses automatically by the wrapper.

## Responses and errors

Success responses use `{ "success": true, ... }` (a few older endpoints return other shapes; keep clients tolerant). Failure responses should use:

```json
{
  "success": false,
  "message": "Human-readable explanation",
  "code": "BAD_REQUEST",
  "requestId": "..."
}
```

`lib/errors.js` provides the standard codes:

| Code | HTTP | Meaning |
|---|---|---|
| `BAD_REQUEST` | 400 | Invalid request parameters |
| `UNAUTHORIZED` | 401 | Not signed in or session expired |
| `FORBIDDEN` | 403 | Authenticated but not allowed |
| `NOT_FOUND` | 404 | Resource does not exist |
| `CONFLICT` | 409 | State conflict; refresh and retry |
| `RATE_LIMITED` | 429 | Too many requests |
| `BUSY` | 503 | Server or database busy/warming up; retry later (often with `Retry-After: 2`) |
| `CONFIG` | 500 | Missing server configuration |
| `DB_ERROR` | 500 | Database operation failed |
| `GRADE_ERROR` | 500 | Grading service error |
| `INTERNAL` | 500 | Unhandled internal error |
| `UPSTREAM` | 502 | Upstream provider did not respond |
| `TIMEOUT` | 504 | Request timed out |

`wrapHandler` catches unhandled exceptions, turns them into the unified shape, and fills `code`/`requestId` for any `{ success: false }` or 4xx/5xx response body. Real error `detail` is returned only to admin/root; a stack trace is added only when `API_DEBUG=1`. Never put secrets or sensitive hostnames into user-facing messages.

Special cases:

- An active Virtual Contest triggers `VIRTUAL_LOCKED`; the wrapper returns `403` with the current attempt details so the client can redirect back to the attempt.
- Errors after headers are sent cannot be converted to JSON; streaming endpoints should close the stream cleanly.

## Authentication and authorization

- Sessions are HttpOnly cookies; `Authorization: Bearer <token>` remains supported for non-browser clients. `verifyToken(req)` returns the user or `null`.
- Session JWTs include `username`, `role`, and `tv` (which is compared to `users.tokenVersion`). Changing `tokenVersion` revokes existing sessions.
- Setup/reset tokens are signed with the same secret but lack `role`; `verifyToken` rejects them as session tokens.
- Roles used by the API: `student`, `admin`, `root`. Check admin access server-side on every admin action; never rely on hidden UI.
- `verifyToken` also attaches the virtual-contest access lock for active Virtual Contest attempts (admin/root are exempt).
- School/tenant boundaries and per-school data scoping use the user's `schoolId` and submission school snapshots; enforce them server-side.
- Cross-origin mutations using only ambient cookies are rejected by `verifyRequestJwt`; cookies alone are not enough for cross-site writes.

## Database access

- Always use `connectToDatabase()` from `api/_db.js`. It delegates to `getDb` in `lib/mongo.js`; `MAINTENANCE_MODE=true` makes it throw a maintenance error.
- Never create a `MongoClient` in an endpoint. The single client is shared by all endpoints, including the `port/*` subsite code.
- Pool defaults: `maxPoolSize` 5, `maxConnecting` 2, `maxIdleTimeMS` 30 s, `waitQueueTimeoutMS` 8 s. Pool tuning variables are documented in [Environment Variables](/guide/environment.html).
- `wrapHandler` adds a per-instance concurrency gate in front of the driver (default `MONGODB_MAX_INFLIGHT=16`). Cold-start warmup is handled with `Retry-After` responses instead of pushing requests into a full wait queue. Long-running AI endpoints must opt out of the gate with `wrapHandler(handler, { gate: false })` or a policy function so they do not starve other requests.
- `GET /api/db-health` reports pool metrics; `clientsCreated` must stay at **1**.

## Rate limiting and quotas

- `lib/rateLimit.js` provides a distributed fixed window stored in MongoDB's `rate_limits` collection using one atomic document update per key. Defaults: 30 requests per 1-second window, 30-second ban on exceeding the limit. A TTL index removes expired buckets; if MongoDB fails, it falls back to an in-process Map.
- Endpoints add their own quotas where needed. Examples:

  | Limit | Value |
  |---|---|
  | Single text submission | 10 per minute per account |
  | Batch submission | 3 per minute, max 100 problems per batch; 120 problems per minute overall |
  | Virtual contest submissions | 30 per minute per user |
  | Steps AI grading daily budget | 400,000 tokens per Hong Kong day; rating > 2200 exempt |
  | Text answer length | 500 characters |
  | Steps answer length | 10,000 characters |

- Quota failures should include `retryAfter` / `Retry-After` where applicable. Do not rely on client-side checks.

## Atomic writes and idempotency

::: warning No read-modify-write

Token balances, inventory, chests, quests, rewards, and similar values must be changed with atomic conditional updates (`$inc`, aggregation-pipeline updates, conditional `updateOne`, deterministic `_id` reservations). A read-then-write sequence loses updates under concurrency and enables double-spending.
:::

- Use `lib/token.js` / `lib/wallet.js` for token changes: `consumeTokens` deducts daily then global atomically; `deductGlobalOnly` is used for PK stakes; refunds use the recorded `taken` buckets (`refundTokens`).
- Use deterministic IDs or unique indexes for one-time effects: chest claims are keyed by map/user/chapter/index; STEPS submissions use a deterministic `subid` derived from `taskId`; virtual submissions have a unique client key per attempt.
- Multi-document operations that must move value (PK invitations, room settlement) use MongoDB transactions (`withTransaction`) and CAS-style state transitions (`status: 'pending'` filter).
- Never let clients send derived values (scores, tokens, rewards, status) as authoritative. Recompute them server-side.

## Main API groups

| Group | Example modules |
|---|---|
| Submission and judging | `submit.js`, `submissions.js`, `steps-grade.js`, `image-grade.js` |
| Problems and search | `problem.js`, `search.js`, `hint.js`, `solution.js`, `classify.js`, `validate.js` |
| Users and accounts | `users.js`, `auth.js`, `login.js`, `preferences.js`, `messages.js`, `organizations.js` |
| Contests and PK | `contests.js`, `virtual-contest.js`, `pk.js`, `pk-bet.js` |
| Map and economy | `game-db.js`, `token.js`, `token-hub.js`, `charge.js` |
| Learning content | `course.js`, `homework.js`, `paper.js`, `render-paper.js`, `gen-paper.js`, `gen-papers.js`, `skills.js`, `knowledge-tree.js` |
| Operations | `admin.js`, `api/admin/*`, `status.js`, `db-health.js`, `reports.js`, `calendar.js`, `cron.js` |
| AI gateway | `ai.js` (see [AI Gateway](/dev/ai-gateway.html)) |

Related: [Architecture](/dev/architecture.html), [Data Model](/dev/data-model.html), [Security](/dev/security.html).
