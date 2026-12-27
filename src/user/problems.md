---
title: Problems & Submission
icon: book-open
order: 2
description: Finding problems, the three submission modes, limits, problem types, tags, bookmarks, and similar problems.
---

# Problems & Submission

All problems are listed under **Problems** (`/problems`). Open a problem to read its statement, see its tags and difficulty, and submit an answer. Each problem has a unique ID, but IDs can change or disappear over time — do not rely on them as permanent identifiers.

## Finding problems

- Use the filters in the problem list to narrow by tags, difficulty, or status.
- Every problem shows a difficulty badge such as `Lv.4.25` when difficulty has been assigned; `Lv.∞` means no difficulty is available (usually system-test problems). You can hide the badge in Settings.
- Problems can carry arbitrary tags (for example Algebra, Geometry, NumberTheory, Combinatorics, plus finer topics). The problem-list filters are driven by these tags.
- Use **Similar** on a problem to see up to 15 problems sharing the most tags: tag overlap is ranked first, then difficulty proximity.
- Use the star on a problem to bookmark it. Your bookmarks are listed at `/problems/bookmarked`.
- If a problem statement looks broken, use the **Report** button on the problem page.

## Three submission modes

Not every problem offers all three modes. The submit area only shows the modes configured for that problem.

### Text submit

- The preview shows exactly what will be submitted.
- The input evaluates expressions before submission: `1/2` becomes `0.5`, `sqrt(25)` becomes `5`, and `sin(pi/6)` becomes `0.5`. The full operator set follows MathJS.
- Some problems expect a string or expression shape rather than a plain number; follow any special instructions in the statement.
- Numeric judging is immediate. The verdict is Accepted, Wrong Answer, Partial Score, or System Error.
- Accepted means your value differs from the stored reference by less than `1e-6` (absolute tolerance).
- Answers are capped at **500 characters**.
- Single submissions are limited to **10 per minute per account**. If you submit an answer sheet/batch, those have separate limits (3 batches per minute, at most 100 problems per batch, and 120 problems per minute across singles and batches).

### Image submit (AI)

- Upload up to **1 image** of your handwritten work. You can replace or remove it before submitting.
- The image is sent for AI grading. Comments normally arrive in **10–30 seconds**; the hard server timeout is about 8 minutes, so a slow model queue delays the result rather than cancelling it.
- If the image is unreadable, the submission stays **Pending** instead of receiving a score.
- A full score (100) is recorded as Accepted; partial scores and wrong answers follow the same semantics as other modes.
- Image grading **uses tokens**: you need at least **3,000** available tokens to submit, and the actual charge is based on the model usage for that request. Image grading does not use the steps-grading daily AI budget.

### Steps submit (AI)

- Type your solution steps directly. LaTeX is not required.
- The limit is **10,000 characters**.
- The result can be Accepted, Partial Score, or Wrong Answer.
- Before submitting, you need at least `max(3,000, difficulty × 1,000)` available tokens. The final charge is derived from actual model usage for the request; during peak hours the base charge is doubled. See [Tokens](/user/tokens.html#ai-grading-costs).
- Each account has a **daily AI grading quota** of 400,000 tokens (Hong Kong time). Accounts with rating above 2200 are exempt from the quota.
- While a no-feedback contest is running, AI steps grading is unavailable for contest attempts. See [Contests](/user/contest.html#no-feedback-contests).
- If an AI error occurs, retry once. If the same problem keeps failing, report it to an administrator — repeated failures usually indicate an inconsistent problem rather than a transient error.

::: warning About AI submissions

Do not submit purely AI-generated solutions. AI cleanup is intended only for making your own working readable when the grader might misread it.

:::

## Problem types

### Numeric

The reference answer is a number. Comparison uses an absolute tolerance of `1e-6`. Formats such as `29`, `3.14159`, and `-0.25` are accepted. Entering `1/2` or `pi` also works because the input box evaluates expressions before submission. If the problem expects a non-numeric string, it will say so in the statement.

### Custom logic

The problem carries a small judging function for answers that cannot be reduced to a single number: sets, ordered pairs, symbolic expressions, or several equivalent forms. These problems often use a modified submit box or include special instructions. A custom-logic result of 100 is Accepted; intermediate scores are Partial Score; a logic timeout or error becomes System Error.

### Difficulty

Difficulty is a continuous numeric level shown as `Lv.N`, roughly from `Lv.1.00` to `Lv.9.00+`. Values around 1–2 are routine, 3–4 competition standard, and 5+ hard Olympiad territory. `Lv.∞` means difficulty has not been assigned. You can hide the badge in **Settings**.

### Tags, bookmarks, and similar problems

- Tags describe topic areas and finer skills. Use the filter in the problem list to focus on a tag.
- Clicking **Similar** shows up to 15 related problems ranked by tag overlap first and difficulty proximity second.
- Bookmarked problems are listed at `/problems/bookmarked`.

## Submission limits at a glance

| Limit | Value |
|---|---|
| Text answer length | 500 characters |
| Steps answer length | 10,000 characters |
| Images per submission | 1 |
| Single submissions | 10 per minute per account |
| Batch submissions (when offered) | 3 per minute; up to 100 problems per batch |
| Total problem volume | 120 problems per minute across singles and batches |
| Image grading minimum balance | 3,000 tokens |
| Steps grading minimum balance | `max(3,000, difficulty × 1,000)` tokens |
| Daily AI grading quota | 400,000 tokens (rating > 2200 exempt) |

::: tip Rate limits are not penalties
The submission limits exist to stop double-clicks and runaway retries. Wait for the displayed `Retry-After` or about a minute before trying again.
:::

## Reporting problems

Use the **Report** button on the problem page when a statement is wrong, the judging chain behaves unexpectedly, or you get a System Error on an answer that is clearly valid. Reports enter the administrator queue with your username attached. For site-wide bugs, use <https://moj.wyk.edu.hk/feedback> instead.

## FAQ

| Symptom | Explanation / action |
|---|---|
| System Error on a numeric answer | The reference answer or your format may be non-numeric. Check the statement, then report the problem with the ID and what you entered. |
| `Too many submissions` / 429 | You reached the per-minute limit; wait for the reset window. |
| Image submission stays Pending | The image could not be read reliably. Retake the photo with clearer writing and lighting. |
| Steps submit is unavailable | It may be disabled for this problem or blocked during a no-feedback contest. |
| I cannot see my answer after submitting | Answers are stored for review; other users cannot see them until they solve the problem themselves, and administrators can always review submissions. |
| Problem ID no longer exists | IDs can change when the problem bank is re-imported. Search by name or ask an administrator. |

Related: [Judging & Verdicts](/user/judging.html), [Tokens](/user/tokens.html), [Help & Feedback](/user/help.html).
