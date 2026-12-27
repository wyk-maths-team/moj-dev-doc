---
title: Achievements & Progress
icon: chart-line
order: 7
description: All 65 achievements in 12 groups, rarity rewards, how rating is calculated, and where to view progress.
---

# Achievements & Progress

Progress is measured in solved problems, tokens, achievements, and a rating derived from the difficulties of the problems you pass. Your grid, rating, and achievements are shown on your profile at `/users/<username>`.

## Achievements

There are **65** achievements in **12** groups. They unlock automatically as you use the platform and pay tokens into your `global` balance. Counts are based on **distinct problems**; repeating the same problem does not add to the count.

### Milestone (9)

`First Blood` (1 AC) · `Getting Started` (10) · `Warming Up` (25) · `Half Century` (50) · `Centurion` (100) · `Double Century` (200) · `Five Hundred` (500) · `Millennium` (1000) · `Two Millenniums` (2000).

### Difficulty (8)

`Beyond Easy` (AC difficulty ≥ 3) · `Rising Challenge` (≥ 4) · `Midway` (≥ 5) · `Into the Deep` (≥ 6) · `Elite Solver` (≥ 7) · `Deep Water` (≥ 8) · `The Summit` (≥ 9) · `Difficulty Hunter` (AC problems from 5 different difficulty tiers).

### Streak (4)

`Hat Trick` (submit 3 days in a row) · `Week Warrior` (7 days) · `Monthly Devotion` (30 days) · `Century Streak` (100 days).

### Efficiency (7)

`One Shot` (first submission of a problem is AC) · `Sharp Shooter` (10 problems solved on first try) · `Perfect Aim` (50 first-try solves) · `Daily Five` (AC 5 different problems in one day) · `Busy Bee` (10 in a day) · `Fifteen Frenzy` (15 in a day) · `Daily Marathon` (20 in a day).

### Fun (3)

`Night Owl` (submit between 00:00 and 04:00 HKT) · `Early Bird` (submit between 05:00 and 07:00 HKT) · `Perfect Day` (a day with at least 5 different problems, all AC).

### Accuracy (7)

`Steady Hand` (solve ratio ≥ 30%) · `Sharp` (≥ 40%) · `Accurate` (≥ 50%) · `Precise` (≥ 60%) · `Meticulous` (≥ 70%) · `Surgical` (≥ 80%) · `Flawless` (≥ 90%). All require at least 20 problems tried; locked achievements show gate progress such as `8/20 tried`.

### Community (8)

`Preacher` (publish your first solution) · `Prolific` (publish 5 solutions) · `Well Liked` (receive 10 likes on your solutions) · `Patron` (like 10 solutions by others) · `Debater` (post 10 discussions) · `Curious Mind` (unlock 10 hints) · `Self-Reliant` (AC 50 problems without ever unlocking a hint) · `Clicked` (unlock a hint and AC that problem the same day).

### Habits (4)

`Weekend Warrior` (AC on a Saturday or Sunday) · `Lunch Break` (AC between 12:00 and 14:00 HKT) · `Last Light` (AC between 23:00 and 24:00 HKT) · `Comeback` (AC a problem again after more than 30 days away).

### AI grading (3)

`First Opinion` (your first AI-graded answer) · `Trusted Grader` (50 AI-graded answers) · `On a Roll` (full marks on 10 AI-graded answers in a row).

### Spending (2)

`Investor` (spend 100,000 tokens on AI grading in total) · `Big Day` (spend 50,000 tokens in a single day).

### PK (5)

`Victor` (win your first PK bet) · `PK Streak` (win 5 PK bets in a row) · `All In` (win a PK bet you staked the maximum on) · `Walkover` (win the whole prize because the opponent never answered) · one hidden PK-related achievement.

### Hidden (5)

Five achievements are hidden/easter eggs (`hidden: true`). Their names and conditions stay undisclosed on the site until unlocked.

### Rarity and rewards

| Rarity | Reward |
|---|---|
| Common | 5,000 |
| Uncommon | 15,000 |
| Rare | 40,000 |
| Epic | 100,000 |
| Legendary | 250,000 |

Locked achievements show a progress bar; special event-triggered achievements show no bar. Unlocking every achievement is worth **3,265,000 tokens** in total. Rewards go into `global`, not `daily`.

## Rating

Rating is derived from the difficulties of the problems you have passed. A new account starts at **1000**, and the rating never drops below 1000.

1. **Difficulty → problem rating (PR)**: difficulties 1–9 map to anchors `[1000, 1200, 1400, 1600, 1900, 2200, 2600, 3000, 3400]`, linearly interpolated between integer levels; difficulties at or above 9 add 400 per level above 9, capped at 4000.
2. **Weighted average**: sort solved PRs descending and weight the i-th value by `0.5^(i / 8)`. The 8th problem contributes half the weight of the first, so extra solves matter but fade smoothly.
3. **Soft cap on the top end**: compare the top PR with the average of the next up to four PRs. If the gap exceeds 200, the effective maximum becomes `refAvg + 200 + 250 × (1 − e^(−(gap − 200) / 250))`, preventing a single lucky solve from dominating.
4. **Core value**: `core = 0.55 × effectiveMax + 0.45 × weightedAvg`.
5. **Confidence scaling**: `confidence = (n + 2) / (n + 5)` (for example 0.5 at 1 solve, 0.8 at 10, 0.971 at 100).
6. **Final rating**: `rating = round(max(1000, 1000 + (core − 1000) × confidence))`.

Rating determines your tier colour, the target difficulty of daily quests, and the difficulty band used to draw PK problems.

## Where to view progress

| Page | What it shows |
|---|---|
| Home | Solved count, total problems, completion percentage |
| Profile `/users/<username>` | A colour-coded grid of every attempted problem plus achievements |
| Leaderboard `/leaderboard` | Ranked by problems passed, with online dots; supports all-time and rolling daily, weekly, and monthly views |
| Charts `/charts` | Cumulative solves over time for every active user; hover for per-date breakdowns |
| Submissions `/submissions` | Filterable history of submissions |
| Contest results `/contest/:id/results` | Public final standings for official contests |

## Counting rules and time zone

- Daily, streak, and achievement day boundaries use **Hong Kong time (UTC+8)**.
- Achievement metrics update from server-side submission events; the profile page shows unlocked achievements and progress.
- Flagged/abusive submissions can have their solve credit removed, affecting totals.

Related: [Tokens](/user/tokens.html), [Judging & Verdicts](/user/judging.html), [Study Materials](/user/study-materials.html).
