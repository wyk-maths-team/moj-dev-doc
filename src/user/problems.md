---
title: Problems & Submission
icon: book-open
order: 2
description: Submission modes, problem types, difficulty, tags, bookmarks, and similar problems.
---

# Problems & Submission

All problems are in the **Problems** tab. Open a problem to see its statement and submit. Every problem has a unique ID, but IDs may change or disappear, so do not treat them as permanent identifiers.

## Three submission modes

### Text submit

- What you see in the preview is what gets submitted.
- The input box evaluates expressions: `1/2` becomes `0.5`, `sqrt(25)` becomes `5`, and `sin(pi/6)` becomes `0.5`. See MathJS for more symbols.
- Some problems have their own format requirements and may expect strings such as `X+1`.
- Judging is instant; the verdict is Accepted, Wrong Answer, Partial Score, or System Error.
- Answers are capped at **500 characters**. Submissions are rate-limited to **10 per minute** per account (a guard against double-clicks, not a penalty).

### Image submit (AI)

- You may upload **at most 1 image** of your handwritten work; you can replace or remove it before submitting.
- Comments usually arrive after **10–30 seconds**. The hard server timeout is about 8 minutes, so a slow queue delays rather than fails.
- Results are similar to text submissions. If the image is unreadable, the submission stays **Pending** instead of being scored.

### Steps submit (AI)

- Write your solution steps directly; LaTeX is not required. The limit is **10,000 characters**.
- The result is also Accepted, Wrong Answer, or Partial Score.
- This mode **costs tokens**: `difficulty × 3,000`. See [Tokens](/user/tokens.html).
- If you get an AI error, retry. Repeated failures on the same problem usually mean the problem itself is inconsistent; report it to an administrator (see [Reporting problems](#reporting-problems)).

::: warning About AI submissions

Do not submit purely AI-generated solutions. Only use AI to tidy up your own work when it is too messy for the grader to read clearly.

:::

## Problem types

### Numeric

The reference answer is a number. Comparison uses an absolute tolerance of `1e-6`. Accepted formats include `29`, `3.14159`, and `-0.25`; `1/2` or `pi` also work because the input box evaluates them first.

### Custom logic

The problem carries a small judging function for answers that cannot be reduced to one number: sets, ordered pairs, symbolic expressions, or several equivalent forms. These problems usually have a modified submit box or explicit instructions in the statement.

### Difficulty, tags, and bookmarks

- Difficulty is shown as a continuous `Lv.N` badge, roughly `Lv.1.00` to `Lv.9.00+`; `Lv.∞` means no difficulty has been assigned (usually system test problems).
- You can hide the difficulty badge in **Settings**.
- Problems can carry arbitrary tags (Algebra, Geometry, NumberTheory, Combinatorics, and finer ones); filter by tag in the problem list.
- Click **Similar** to see up to 15 problems sharing the most tags, ranked by tag overlap first and difficulty proximity second.
- Star a problem to bookmark it. Bookmarks are listed at `/problems/bookmarked`.

## Reporting problems

For a wrong statement, a broken judging chain, or a System Error on an answer that is clearly a number, use the **Report** button on the problem page. The report reaches the admin queue with your username attached.
