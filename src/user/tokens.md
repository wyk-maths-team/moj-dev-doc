---
title: Tokens
icon: coins
order: 4
description: Daily and permanent balances, Token Hub quests, AI grading costs, themes, PK stakes, and the daily AI quota.
---

# Tokens

Tokens are the platform's internal currency. They limit expensive features (AI grading, themes, map items) and serve as the stakes in PK matches.

## Two balances

| Balance | Starts at | Behaviour |
|---|---|---|
| `daily` | 30,000 | Refills to 30,000 every day at 00:00 Hong Kong time. Spending draws from here first. Unused daily tokens **do not accumulate**. |
| `global` | 100,000 | Permanent balance. Only used when `daily` is exhausted (for regular spending). Rewards, achievement payouts, PK prizes, and homework deposits land here. |

Some features have stricter rules:

- **PK stakes and PK payouts use `global` only** — daily allowance cannot be staked.
- **Rewards go to `global`**: Token Hub quests, streak milestones, achievements, map chests, and PK prizes.
- **Most spending** (AI grading, themes, map purchases, generated papers) deducts `daily` first, then `global`.

## Earning tokens

### Token Hub daily quests

Open **Token Hub** (`/tokens`) to claim completed quests. Quests reset at 00:00 Hong Kong time and completion is checked on the server from your submissions.

| Quest | Completion | Base reward |
|---|---|---|
| Daily Login | First visit to Token Hub that day — click to claim | 1,000 |
| Daily Challenge | Solve the problem the system assigned to you today | 10,000 |
| Practice Five | Attempt 5 different problems today (wrong answers count) | 1,000 |
| First-Try AC | AC a problem on its very first submission today | 10,000 |
| Breakthrough | First-time AC a problem at least 0.1 above your all-time best difficulty | 20,000 |
| A Step Forward | AC a problem no more than 0.5 below your all-time best | 8,000 |
| Patch a Gap | AC a problem from a skill you have tried but never solved | 9,000 |
| Versatile | AC two problems from different subject areas today | 5,000 |

Rewards scale with your rating: the level multiplier is 1.0 at rating 1000, rises by 0.1 for every 250 rating points, and caps at 1.8 from rating 3000 onward. The final reward is rounded to the nearest 1,000 tokens.

### Submit streaks

Submitting on consecutive days builds a streak. Milestone rewards are paid every 7 days (7, 14, 21, … up to 84 days) and also scale with your rating. For example, the 7-day milestone has a 100,000-token base before level scaling. The current streak and milestones are shown in Token Hub.

### Achievements

There are 65 achievements in 12 groups. Each unlock pays tokens once into your `global` balance:

| Rarity | Reward |
|---|---|
| Common | 5,000 |
| Uncommon | 15,000 |
| Rare | 40,000 |
| Epic | 100,000 |
| Legendary | 250,000 |

See [Achievements & Progress](/user/progress.html) for the full list and conditions.

### Game Map and other sources

- **Game Map daily quests**: claim 60 free energy; solve 3 map tasks for 10,000 tokens (resets daily, Hong Kong time).
- **Chapter chests**: award tokens, with a small chance for a Devil Pass per reward slot.
- **PK matches**: the prize pool is paid out according to the match settlement rules.
- **Homework**: completing an assignment returns your deposit (paid by the administrator up front) into your `global` balance.

## Spending tokens

### AI grading costs

| Mode | Minimum balance required | Final charge |
|---|---|---|
| Image submit (AI) | 3,000 tokens | Based on model usage for the request (falls back to 3,000 if usage is unavailable) |
| Steps submit (AI) | `max(3,000, difficulty × 1,000)` tokens | Based on model usage for the request; the base is doubled during peak hours |

- **Peak hours**: Monday–Friday, 09:00–12:00 and 14:00–18:00 Hong Kong time, multiplier **2×**. Weekends and other hours use the normal rate.
- **Daily AI budget**: steps grading is limited to **400,000 tokens per account per Hong Kong day**. Accounts with rating above **2200** are exempt. Image grading does not use this budget.
- The minimum balance is checked before grading starts; the actual charge is settled after the model returns and may differ from the minimum.
- Tokens are spent `daily` first, then `global`.

### Themes

Changing your theme costs **300,000 tokens** per change, paid from `daily` first and then `global`. Browse themes in **Token Hub** (`/tokens`).

### PK stakes

PK stakes use **permanent (`global`) tokens only**. The minimum stake is **10,000** per match. If an invitation is declined, cancelled, or expires after 10 minutes, the stake is refunded exactly as it was taken.

### Game Map

- **Energy**: 50,000 tokens buys 120 energy. You can buy up to 100 batches per request.
- **Devil Pass**: sold in the map shop. The base price is 100,000 tokens, with bundle prices shown in the shop; the price shown at purchase is authoritative.
- Energy and Devil Pass purchases deduct `daily` first, then `global`.

### Generated papers

Downloading a generated paper at `/genpapers` costs **100,000 tokens** per download. See [Study Materials](/user/study-materials.html).

### Messages

Sending a message from `/messages` costs **1,000 tokens** for the first 30 messages you send in a Hong Kong day; each additional message that day costs **10,000 tokens**. System notices are free.

## Balance safety and rules

- Token changes are applied atomically on the server; concurrent requests cannot double-spend.
- Refunds return tokens to the same bucket they came from.
- Attempting to exploit balance edge cases is audited; balances can be reversed and access can be restricted.
- Balances and daily reset state are server-side; changing local storage does not change your tokens.

## FAQ

| Question | Answer |
|---|---|
| Why did my daily tokens disappear? | They reset at 00:00 Hong Kong time and do not roll over. |
| Why can I not stake in PK? | PK only accepts `global` tokens; check your permanent balance. |
| Why was my steps submission refused before grading? | Your available balance was below `max(3,000, difficulty × 1,000)` or you reached the daily 400,000-token AI budget. |
| Why is steps grading more expensive at some times? | Weekday 09:00–12:00 and 14:00–18:00 Hong Kong time apply a 2× multiplier. |
| Do quest rewards expire? | Claim them from Token Hub; unclaimed quest state resets with the daily reset. |

Related: [Problems & Submission](/user/problems.html), [PK](/user/pk.html), [Game Map](/user/map.html), [Achievements & Progress](/user/progress.html).
