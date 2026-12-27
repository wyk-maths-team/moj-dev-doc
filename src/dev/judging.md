---
title: Judging & AI Grading
icon: flask
order: 5
description: Numeric judging, the QuickJS custom judge, and the AI steps/image grading chain.
---

# Judging & AI Grading

## Numeric judging

- Accepts finite numbers within `1e-6` of the stored reference answer.
- Submitted constant expressions in `ans` are evaluated first; non-numeric answers are matched as whitespace-trimmed strings.

## Custom logic

- Author-provided JavaScript logic runs in a QuickJS WebAssembly sandbox: **16 MB memory, 1.5 s** limit.
- A score of 100 is recorded as Accepted.
- Implementation: `lib/logic-runner.js`.

## AI grading

- `/api/steps-grade` and `/api/image-grade` grade written steps and photos through the model chain.
- A model score of 100 writes `userstats.states[pid] = 'passed'` and records an AC submission; image grading records official state too.
- The current model chain uses DeepSeek (`lib/model-router.js`).

### Two-phase, idempotent STEPS

1. `saveStepsModelResult` stores the model result, the deterministic `subid`, and `charge/peak`.
2. `finalizeStepsGradingTask` uses a 120-second lease plus a checkpoint to idempotently write the submission, user state, first-time reward, contest scoring, follow-up hooks, charge, and usage.
3. If the endpoint returns `{ success: true, status: 'processing', taskId }`, the **frontend keeps polling the same `taskId`** (see `map.js:pollStepsGrade` and `pd-extras.js`), not offer a retry that creates a new task.

## Problems without a judge

Problems with neither a numeric `ans` nor custom `logic` need AI grading modes or a proper judge implementation.

Related: [Asset Versioning](/dev/assets.html), [Backend Conventions](/dev/backend.html).
