---
title: Data Model
icon: database
order: 5
description: MongoDB collections, submission status codes, idempotency keys, indexes, caches, and data-safety rules.
---

# Data Model

MOJ stores its data in one MongoDB database (`MONGODB_DB`, production `wyk_math`). Collections are created on demand; indexes are managed explicitly by `lib/indexes.js`. See [Backend Conventions](/dev/backend.html) for connection and write rules.

## Collection map

The lists below group the collections used in the codebase by domain. Some older or feature-specific collections remain for compatibility.

### Identity, profile, and economy

| Collection | Purpose / notable fields |
|---|---|
| `users` | Account record: username, role, displayName, realName, schoolId, profile image, token balances (`token.daily`, `token.global`), `tokenVersion`, `aiDaily`, `dailyQuests`, `streakDays`, `lastActiveDate`, ban fields. |
| `userdata` | Per-user application data such as preference values (`prefs`), selected theme, and similar state. |
| `userstats` | Per-user problem states (`states.<problemId>` = `passed` / `failed`), daily solve set, first-try/streak counters, rating cache fields. |
| `schools` | School/organisation metadata. |
| `teams` | Team records for special team contests (contestId, members, captain, locked state). |
| `tokenHistory` | Token award/deduction history for auditing. |
| `ratingHistory` | Rating snapshots/changes. |
| `achievements_log` | Achievement unlock history and reward audit. |

### Problems, skills, and community content

| Collection | Purpose / notable fields |
|---|---|
| `problems` | Problem documents: `id`, `name`, statement content/figures, answer fields (`ans`, `exact`), optional custom `logic`, `difficulty`, `tags`, `public`, and figures/media references. |
| `problem_vectors` | Skill/taxonomy vectors per problem. |
| `skills`, `skill_edges` | Skill taxonomy nodes and their relationships. |
| `definitions`, `settings`, `metadata` | Platform configuration and singleton documents; `metadata` holds counters/flags such as `problemsVersion` and `aiProxyUsage`. |
| `solutions`, `solutionLikes`, `discussions` | Community solutions, likes, and discussions. |
| `hintPurchases` | Hint unlock/purchase records. |
| `reports`, `submission_reports`, `web_reports` | Problem reports, submission reports, and website feedback reports. |
| `messages` | User messages and system notices. |
| `updates` | Site announcements. |

### Judging, learning, and papers

| Collection | Purpose / notable fields |
|---|---|
| `submissions` | One document per submission: unique `subid`, username, problemId, answer/type, `status` code, timestamp, `schoolId` snapshot, contest/virtual fields, AI model usage fields when applicable. |
| `steps_grading_tasks` | AI steps-grading task records (taskId, status, result, charge/peak, lease/checkpoint fields). |
| `ai_grade_logs` | AI grading logs. |
| `courses`, `courseProgress` | Course content and per-user lesson progress. |
| `homeworks` | Assignments with problem lists, deposits, targets, multipliers, and due dates. |
| `papers`, `paperMarks`, `genpapers` | Exam papers, marking data, and generated paper records. |
| `calendar_tasks` | Per-user calendar tasks. |
| `dsesubmissions`, `dseImageViews`, `tr-problems`, `tutor_threads`, `igem_reports` | Supporting collections for DSE training and related tools. |

### Contests and tournaments

| Collection | Purpose |
|---|---|
| `contests` | Official contest definitions (problems, participants, startTime, duration, special/noFeedback flags, etc.). |
| `contest_results` | Per-contest, per-user, per-problem scores, wrong attempts, and locked state. |
| `virtual_contests` | Published Virtual Contest definitions and snapshots. |
| `virtual_attempts` | Per-user Virtual Contest attempts, timers, scores, penalties, and settlement state. |
| `leaderboardView` | Leaderboard helper/view data. |

### PK matches

| Collection | Purpose |
|---|---|
| `pk_bet_invitations` | PK challenge invitations (id, from/to, stake, taken buckets, status, expiresAt, roomId). |
| `pk_bet_rooms` | Active/settled rooms (players, problemIds/difficulties, timing, prize). |
| `pk_bet_results` | Permanent per-match results; unique by room and id. |
| `pk_bet_ledger` | Token movements for invites, stakes, payouts, and fees. |
| `pk_rooms`, `pk_invitations`, `pkproblems`, `pksubmissions` | Older/non-betting PK data. |

### Game Map and economy

| Collection | Purpose |
|---|---|
| `game_map` | Map/chapter configuration and metadata. |
| `game_steles` | Stele nodes with their problem lists. |
| `game_progress` | Per-user map progress by stele: `cleared`, `passCleared`, `upsolved`. |
| `game_daily` | Per-user daily map quest state and claims. |

### Operations and auxiliary

| Collection | Purpose |
|---|---|
| `rate_limits` | Distributed rate-limit buckets (TTL index on `expiresAt`). |
| `audit_logs` | Audit trail of user and admin actions. |
| `counters` | Sequence/counter documents. |
| `lab_runs` | Internal lab/experiment runs. |
| `port_drafts`, `port_problems`, `port_settings`, `port_submissions`, `port_tasks`, `port_userstats` | Standalone port subsite data. |

## Submission status encoding

Each submission stores one status string in `submissions.status`. The single source of truth is `lib/submission-status.js`:

| Stored value | Meaning |
|---|---|
| `AC` | Accepted (score 100) |
| `WA` | Wrong Answer (score 0) |
| `PSnn` | Partial Score, 1–99 (`PS60` = 60) |
| `Vnn` | Violation with the original score base (never counted as correct) |
| `SE` | System Error |
| `PD` | Pending — virtual contest or no-feedback contest submission awaiting settlement |

`parseStatus` handles legacy records too; unknown values are treated as WA with `lost: true` for migration review. Encoding uses `encodeStatus({ score, correct, systemError, violation })`.

## Key document rules

- **`submissions` snapshots `schoolId`** at submission time so school-scoped queries stay stable after account changes.
- **`users.token`** has two buckets, `daily` and `global`. Daily resets at 00:00 HKT; rewards generally go to `global`; PK stakes use `global` only.
- **`userstats.states`** is the authoritative per-user problem state for rating, achievements, and map verification.
- **Unique/idempotent keys**: `submissions.subid`; Virtual Contest attempt keys; `pk_bet_results` unique keys; deterministic chest claim `_id`; AI STEPS `subid` derived from `taskId`.
- **Atomicity**: token writes, chest claims, quest claims, purchases, and PK ledger changes must use atomic updates or transactions. Never implement them as read-modify-write.
- **Snapshots and public visibility**: statements are hidden from non-admin users until rules allow; problem visibility is controlled by the `public` flag and admin-only endpoints.

## Indexes

`lib/indexes.js` contains the `INDEX_PLAN`: each entry lists a collection, key pattern, optional index options, and the query that justifies it. Highlights:

- `rate_limits.expiresAt` TTL index for automatic cleanup.
- Unique indexes for PK ids/results, virtual attempt ids, and virtual submissions' client keys.
- Query indexes for submissions by status/time and school/time, messages by user/read, and virtual attempt leaderboards.

Indexes are not created on every cold start because that would burn Atlas operation quota. Two entry points share the plan:

```bash
npm run indexes:check     # report missing indexes
npm run indexes:apply     # create missing indexes
```

Both read `.env` via `node --env-file=.env` and run `tools/ensure-indexes.mjs`. After deploying a new index, an admin can also trigger the same plan through the database-health endpoint.

## Caches and derived data

- **Server-side problem catalog cache** (`lib/problemCache.js`, etc.): difficulty maps and catalog data are cached for a short time; bump/refresh `metadata.problemsVersion` after problem-bank writes so caches invalidate.
- **Rating cache**: computed rating is cached on `userstats` and invalidated when the user's passed problems change.
- **Client caches**: the browser caches the problem catalog and preferences; preferences sync through `/api/preferences`, and cached problem data is refreshed against the server version.
- **Map**: the `/api/game-db` state action returns steles, links, user progress, claims, energy, quests, and shop configuration together; the map page renders from this state.

## Data-safety rules

- Never commit database dumps, real student data, full problem-bank exports, or secrets.
- Validate IDs, answers, difficulty fields, and media URLs before writing production data.
- Prefer reversible changes; take a backup and use precise filters when running maintenance scripts.
- Do not edit production collections directly without understanding the affected caches, indexes, and audit trail.

Related: [Backend Conventions](/dev/backend.html), [Judging & AI Grading](/dev/judging.html), [Asset Versioning](/dev/assets.html).
