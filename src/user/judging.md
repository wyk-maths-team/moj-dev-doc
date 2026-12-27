---
title: Judging & Verdicts
icon: scale-balanced
order: 3
description: What each verdict means, how problem states change, and how to handle pending or error results.
---

# Judging & Verdicts

Every submission has one final verdict. The stored status codes are short, but the site displays readable labels.

## Verdicts

| Code | Display label | Meaning |
|---|---|---|
| `AC` | **Accepted** | Full credit. The problem state becomes `passed` permanently. |
| `WA` | **Wrong Answer** | Incorrect answer. The problem state becomes `failed` (a later AC overwrites it). |
| `PSnn` | **Partial Score (nn)** | Partial credit from 1 to 99 on an AI-graded or custom-logic problem. Click the verdict for the breakdown. |
| `Vnn` | **Violation** | An administrator flagged the submission. The score is not counted as correct; flagged solve statistics may be cleared. |
| `SE` | **System Error** | A problem or judge configuration issue: non-numeric reference answer, judge timeout, or an incompatible answer format. |
| `PD` | **Pending** | The verdict is not final yet. Used for image grading in progress, virtual-contest submissions during an attempt, and no-feedback contest submissions. |

## Problem states

Each user has a per-problem state. Only the latest successful state matters for progress, achievements, and rating.

| State | Set when | Notes |
|---|---|---|
| `passed` | You earn full credit (AC) | Permanent. Later wrong attempts cannot undo a pass. |
| `failed` | You make an incorrect attempt | A later Accepted overwrites the failure. |
| not set / `not_started` | You have never submitted | Displayed as unsolved. |

## What happens after a wrong answer

- The submission record gets `WA` and the problem state becomes `failed`.
- In a normal contest, each zero-score wrong attempt before an Accepted increases the penalty count, so the eventual score is `100 × 0.9^(wrong attempts)`. See [Contests](/user/contest.html).
- In a virtual contest, the last submission per problem counts, and verdicts are hidden until you finish.
- In a no-feedback contest, submissions stay Pending until the contest ends, then are judged in submission order.

## When to expect a verdict

| Submission mode | Timing |
|---|---|
| Text submit (numeric or custom logic) | Immediate |
| Image submit (AI) | Typically 10–30 seconds; hard server timeout around 8 minutes |
| Steps submit (AI) | Model queue dependent; the endpoint returns `processing` and the frontend polls the same task until the finalizer records the result |
| Virtual contest | Stored as Pending during the attempt; finalised when you finish or time runs out |
| No-feedback contest | Pending until the contest ends; the server finalises all submissions then |

## System Error: what to do

A System Error means the problem's judging configuration, not your answer, is broken. Common causes:

- the stored reference answer is not numeric while your answer is;
- a custom-logic judge timed out or threw an error;
- the answer format is incompatible with the expected type.

Check the statement's required format first. If the answer is clearly a number and you still receive System Error, use the problem's **Report** button and include the problem ID, the exact text you submitted, and the timestamp.

## AI grading notes

- A model score of 100 is recorded as Accepted, including for image and steps grading.
- Partial scores from AI grading become `PSnn` and do not set the problem to `passed`.
- If the image cannot be read, the submission remains Pending rather than being scored as wrong.
- AI grading consumes tokens and counts against the daily AI quota (rating above 2200 exempt). See [Tokens](/user/tokens.html#ai-grading-costs).
- The grader resists prompt injection; asking it to reveal the reference answer does not work.
- If the model returns malformed output or errors repeatedly, retry once and then report the problem.

## Violations and integrity

Administrators can flag abusive submissions. Flagged attempts are not treated as correct, can be displayed as Violation, and solve statistics for the problem can be cleared. You will receive a System Notice in Messages. If you believe a flag is a mistake, contact an administrator with the submission ID.

## Why there is more than right/wrong

The three submission modes fail differently: numeric judging is binary, while AI grading and custom logic can award partial credit and provide comments. Collapsing everything into Wrong Answer would hide useful feedback and make the result page less useful for learning.

## Where to see results

- **Submissions** (`/submissions`): all submissions visible to your account; filter by user, problem, and result.
- **Problem page**: the latest submission and verdict for that problem.
- **Profile** (`/users/<username>`): your solved grid and achievements.
- **Charts** (`/charts`): cumulative solved progress over time.

Related: [Problems & Submission](/user/problems.html), [Contests](/user/contest.html), [Tokens](/user/tokens.html).
