---
title: Contests
icon: trophy
order: 5
description: Joining contests, scoring penalties, tie-breaking, no-feedback mode, results, and Virtual Contests.
---

# Contests

Contests are scheduled problem sets with a fixed duration, live score tracking, and standings. The contest list is at `/contest`; open a contest for its details, rules, and join button.

## Joining and leaving

- You can join **at any time while a contest is running**.
- You can withdraw yourself **before the start**; withdrawal is disabled once the contest has started.
- Some contests run in a special team mode; the contest page shows your team and participation status.
- Results are public after the contest and can be reviewed by administrators.

## Scoring

### Numeric problems

Your score on a problem starts at 100 on the first Accepted submission. Every incorrect (zero-score) submission made **before** that Accepted reduces the eventual score:

```text
score = 100 × 0.9^(number of prior zero-score wrong attempts)
```

Examples: first try AC = 100; one wrong attempt first = 90; two = 81; three = 72.9; and so on.

- Once a problem is solved, later submissions do not change its score.
- The wrong-attempt count only increases on submissions that score 0; partial-score submissions do not add a penalty.

### Partial-score problems

Your **best score so far** is kept. A partial score does not mark the problem as fully solved; a later AC can still complete it.

## Tie-breaking

1. Higher total score ranks first.
2. If totals are equal, the earlier timestamp of the last Accepted submission ranks first.

## During and after the contest

- The contest page shows your score and state per problem, updated as you submit.
- Wrong attempts are tracked per problem and drive the numeric penalty above.
- After the contest ends, the results page (`/contest/:id/results`) shows full standings and per-problem statistics.
- Contest results are public and remain available for review by administrators.

## No-feedback contests

Some contests run with the administrator-enabled **no-feedback mode**:

- While the contest is running, submissions are stored as **Pending** (`PD`) and are not judged.
- No verdicts, contest scores, problem-state updates, or rewards are applied during the contest.
- AI steps grading is unavailable while the no-feedback contest is active.
- Finishing early is not available in a no-feedback contest.
- When the contest ends, the server finalises all submissions in submission order: judging, contest scoring, problem states, rewards, and post-submit hooks are applied once.
- Results are revealed only after the contest ends.
- The mode cannot be changed after the contest starts.

## Virtual Contests

Virtual Contests let you attempt a published contest at your own pace from `/vc`. Open a contest to start an attempt.

### Rules

- You can start **at any time**, finish early at any time, and retry as many times as you like.
- The attempt runs on a server timer; the deadline is based on the contest duration.
- While an attempt is active, all your submissions in the attempt are stored as **Pending**, and the rest of the site is locked (the Virtual Participation lock) until you finish or the attempt expires.
- Each problem is worth **100 points**; there is **no partial score**.
- Only your **last submission per problem** counts: AC = 100, anything else = 0.
- Penalty counts only certified AC problems and equals the time of that last submission minus your attempt start time.
- Answer length is capped at **500 characters**; submissions are limited to **30 per minute** per user.
- A short server grace period (about 2 seconds) applies after the deadline for in-flight requests.

### Virtual leaderboard

Rows are ranked by:

1. Score, descending.
2. Penalty, ascending (only AC problems count).
3. Finish time, ascending.
4. Username, ascending.

Attempts are kept forever, including empty attempts. `PB` marks your personal best on the board. In-progress attempts appear without a score until settlement.

## FAQ

| Question | Answer |
|---|---|
| Can I join after the start time? | Yes, you can join at any time while the contest is running. |
| Can I withdraw after the contest starts? | No; withdrawal is only possible before the start. |
| Why did my score drop before I solved the problem? | The numeric score is only awarded on the first Accepted, and prior wrong attempts reduce it by 10% each (compounded). |
| Why do I see only Pending in a contest? | It is running in no-feedback mode, or you are in a Virtual Contest attempt; verdicts are applied at settlement. |
| Why can I not open other pages during a Virtual Contest? | The Virtual Participation lock blocks other site activity until you finish or time out. |
| Where are final standings? | At `/contest/:id/results` for official contests, or the contest's leaderboard on `/vc` for Virtual Contests. |

Related: [Problems & Submission](/user/problems.html), [Judging & Verdicts](/user/judging.html), [Tokens](/user/tokens.html).
