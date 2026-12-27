---
title: Tokens
icon: coins
order: 4
description: Daily and permanent balances, earning and spending tokens, and Token Hub.
---

# Tokens

Tokens are the platform currency. They gate special features such as AI grading and themes, and they are the stakes used in PK matches.

## Two balances

| Balance | Initial value | Behaviour |
|---|---|---|
| `daily` | 30,000 | Refills to 30,000 every day (Hong Kong time); spending draws from here first; unused daily quota **does not** accumulate |
| `global` | 100,000 | Permanent; only touched when `daily` is exhausted; rewards and prize money are paid here |

## Earning

| Source | Amount |
|---|---|
| Daily login | 10,000, once per day |
| Daily quest (solve at least one problem at or above your target difficulty) | 30,000, once per day; target difficulty is derived from your rating |
| Achievement unlocks (one-off) | common 5,000 / uncommon 15,000 / rare 40,000 / epic 100,000 / legendary 250,000 |
| PK prize money | Distributed by the match settlement rules |

## Spending

| Item | Price |
|---|---|
| Steps grading | `difficulty × 3,000` (Lv.4 costs 12,000; Lv.8 costs 24,000) |
| Changing your theme | 300,000 per change |
| PK stake | Minimum 10,000 per match |

Spending order: `daily` first, then `global`.

## Token Hub

`/token-hub` is the entry point for daily quests and the theme shop, where you can claim daily rewards and preview or buy themes.

Related: [PK](/user/pk.html), [Achievements & Progress](/user/progress.html).
