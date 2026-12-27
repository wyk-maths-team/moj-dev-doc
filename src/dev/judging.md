---
title: Judging & AI Grading
icon: flask
order: 6
description: Numeric and text judging, the QuickJS sandbox, AI steps/image grading, the two-phase finalizer, quotas, and costs.
---

# Judging & AI Grading

Judging is entirely server-side. The client can render a preview, but the verdict stored in `submissions.status` and the resulting problem state are always written by the server.

## Text judging (numeric and custom logic)

The main judge is `judge({ problem, answer })` in `lib/submission.js`:

1. If `problem.logic` is a non-empty string, run the custom logic sandbox.
2. Otherwise take `problem.ans` (trimmed). If it is a valid constant numeric value, compare numerically; otherwise compare as a string.
3. Empty or invalid reference answers produce a System Error (`SE`).

### Numeric comparison

- `parseNumericAnswerValue` accepts plain numbers and constant arithmetic expressions. It normalises forms such as `√`, `π`, and exact-answer notation, parses with mathjs, and evaluates only safe constant ASTs (max 200 characters). Date-like strings are excluded from numeric parsing.
- Two values are equal when `Math.abs(user - ans) < 1e-6` (absolute tolerance).
- If the reference is numeric but the user's answer cannot be parsed as a number, the result is System Error.
- Submitted client expressions are already evaluated by the UI, but the server still parses the submitted value independently.

### Text comparison

- If the reference answer is not numeric, both answers are stripped of all whitespace (spaces, tabs, newlines, NBSP, full-width spaces) and compared exactly. Matching is case-sensitive and preserves other punctuation.
- An empty reference after trimming is a System Error.

### Custom logic sandbox

- Author-provided JavaScript logic runs in QuickJS compiled to WebAssembly (`lib/logic-runner.js`).
- Limits: **16 MB memory** and **1,500 ms execution** (`EXEC_TIMEOUT_MS`).
- The sandbox receives the reference answer and the student answer and returns a score, comment, and optional system error.
- A score of 100 counts as correct. A timeout or sandbox error becomes `SE`.

## Verdict and status writing

`lib/submission-status.js` is the single definition of stored statuses:

| Code | Meaning |
|---|---|
| `AC` | Full credit (score 100) |
| `WA` | Wrong Answer (score 0) |
| `PSnn` | Partial Score (1–99) |
| `Vnn` | Violation (never counted as correct) |
| `SE` | System Error |
| `PD` | Pending (virtual/no-feedback contest) |

After judging, the server (not the client) updates:

- the submission status and optional score/comment;
- `userstats.states[problemId]` (`passed` on AC, `failed` on a wrong attempt);
- daily/streak/first-try counters used by achievements and quests;
- contest scoring (`applyContestScore`), including the 10%-per-wrong-attempt penalty (`100 × 0.9^prevWrong`);
- first-AC rewards and post-submit hooks (achievements, etc.).

Contest scoring keeps the best partial score, locks special-mode wrong attempts, and only grants the numeric penalty score on a correct answer. Map solves verify that the official `userstats.states[pid]` is `passed` rather than re-judging steps text.

## AI grading

### Steps grading (`/api/steps-grade`)

1. Authenticate and apply rate limits. Check the problem, no-feedback contest rules (steps grading is blocked during an active no-feedback contest), and answer length (max 10,000 characters).
2. Check token balance: the minimum required is `max(3,000, round(difficulty × 1,000))`. Check the daily AI budget (400,000 tokens per Hong Kong day; rating > 2200 exempt).
3. Create a task in `steps_grading_tasks` with a `taskId` and call the model chain (`lib/model-router.js`; current chain uses DeepSeek).
4. Save the model result with `saveStepsModelResult`: deterministic `subid` derived from the task id, usage, and `charge/peak`. The charge base is `max(3,000, difficulty × 1,000)` or actual usage; the price is doubled during peak hours (`lib/pricing.js`: weekdays 09:00–12:00 and 14:00–18:00 HKT; weekends are off-peak).
5. `finalizeStepsGradingTask` runs with a **120-second lease** (`FINALIZE_LOCK_MS`) and checkpoints to write each effect **at most once**: submission, user state, first-AC reward, contest score, post-submit hooks, token charge, and usage.
6. If the endpoint returns `{ success: true, status: 'processing', taskId }`, the client must poll the **same** `taskId` (`map.js:pollStepsGrade`, `pd-extras.js`). Do not create a new task.

A model score of 100 records an AC submission and marks the problem passed. Partial scores become `PSnn`.

### Image grading (`/api/image-grade`)

- Accepts one image URL from the allowed hosts (Cloudinary or jsDelivr).
- Requires at least 3,000 available tokens; the actual charge is the upstream total token usage (fallback 3,000).
- Writes the submission status/comment, updates `userstats`, performs first-AC and post-submit hooks, and records usage.
- If the image cannot be read reliably, the submission stays pending rather than being scored.

### AI safety and failure handling

- Prompts are hardened against prompt injection; revealing the reference answer is disallowed.
- The grader accepts only structured, parsed model output; malformed output or provider failures are surfaced as errors and should be retried.
- AI calls are server-side only; `DEEPSEEK_API_KEY` never reaches the browser.
- The separate `/ai` gateway is documented in [AI Gateway](/dev/ai-gateway.html).

## Costs and quotas

| Rule | Value |
|---|---|
| Steps minimum balance | `max(3,000, difficulty × 1,000)` tokens |
| Steps actual charge | Based on model usage; peak multiplier 2× |
| Image minimum balance | 3,000 tokens |
| Image actual charge | Upstream usage (fallback 3,000) |
| Steps daily AI budget | 400,000 tokens per HKT day; rating > 2200 exempt |
| Steps answer length | 10,000 characters |
| Text answer length | 500 characters |

## Testing

- Judging and status logic are unit-tested (for example `tests/judge-text-answer.test.mjs`, `tests/steps-grading-finalizer.test.mjs`).
- AI proxy usage normalisation and accounting are covered by `tests/ai-proxy.test.mjs`.
- The shared test command and known stale fixtures are listed in [Testing & Checks](/dev/testing.html).

Related: [Data Model](/dev/data-model.html), [Backend Conventions](/dev/backend.html), [Security](/dev/security.html).
