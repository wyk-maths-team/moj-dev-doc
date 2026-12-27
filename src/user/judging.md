---
title: Judging & Verdicts
icon: scale-balanced
order: 3
description: The meaning of each verdict, problem states, and common error cases.
---

# Judging & Verdicts

## Verdicts

| Verdict | Meaning |
|---|---|
| **Accepted** | Full credit. The problem state becomes `passed` permanently. |
| **Partial Score** | Only from custom-logic or AI-graded problems. A score between 1 and 99; click the verdict for the breakdown. |
| **Wrong Answer** | Incorrect. The problem state becomes `failed`, which a later Accepted overwrites. |
| **Pending** | An image submission is still waiting for manual/model confirmation (for example, an unreadable image). |
| **System Error** | A configuration issue on our side (non-numeric answer key, judge timeout). An invalid answer format can also trigger it. If the answer is obviously a number, report the problem. |

## Problem states

| State | Meaning |
|---|---|
| `passed` | Permanent once you earn full credit; later wrong attempts cannot undo it. |
| `failed` | Set on the first wrong attempt; overwritten by a later pass. |
| `not_started` | You have never submitted. |

::: warning Admin flags

If a submission is flagged by an administrator for abuse, your solve statistics for that problem are cleared and the submission is marked Wrong Answer. You receive a System Notice.

:::

## Why verdicts are not just right/wrong

The three submission modes fail differently: a numeric judge can only be right or wrong, while an AI grader can award partial credit and suggest approaches. Collapsing every result into "Wrong Answer" would make the result page useless for learning.

## Notes on AI grading

- A score of 100 from the AI grader is recorded as Accepted and written to your problem state.
- If the image is unreadable, the submission stays Pending; a model-provider queue delays the result rather than losing it.
- If AI errors persist after a retry, report the problem to an administrator.

Related: [Problems & Submission](/user/problems.html), [Tokens](/user/tokens.html).
