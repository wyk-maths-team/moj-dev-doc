---
title: Player-vs-Player (PK)
icon: handshake
order: 6
description: Invitations, permanent-token stakes, three-problem 30-minute matches, scoring, settlement, and result pages.
---

# Player-vs-Player (PK)

PK is a head-to-head race over **3 public problems** in **30 minutes**. Both players stake permanent tokens; the faster and more accurate solver takes the larger share of the prize pool. It is not about finishing everything — it is about solving early and accurately.

## At a glance

| Rule | Value |
|---|---|
| Duration | 30 minutes (1,800 seconds) |
| Problems | 3 public problems selected near the combined rating |
| Stake | Minimum 10,000 whole tokens, **global balance only** |
| Invitation expiry | 10 minutes |
| Fee | 1% of the combined pool, rounded down to whole tokens |
| Problem selection | Band around target difficulty; problems already passed by either player are excluded |
| Winner | Higher total score across the three problems |

## Sending and accepting a challenge

1. Open another user's profile and press **Invite**.
2. Enter a stake. The minimum is **10,000**; the amount is deducted immediately from your **global** balance and held in the pool.
3. The invitation stays pending for **10 minutes**. If the opponent declines, you cancel, or it expires, your stake is refunded exactly as it was taken.
4. Incoming invitations appear as a corner notification on any page (you can turn these off in Settings).
5. Accepting deducts the same stake from the opponent's global balance. Both players must cover the full stake; otherwise the match cannot start.

- Outgoing challenges are listed and cancellable at `/pk-bet-challenges`.
- You can only have one pending PK invitation involving your account at a time.

## How problems are chosen

- Only public problems with IDs starting with `HA`, `IP`, or `MO` are eligible.
- Problems tagged `CHAIN_WARNING` (known judging-chain issues) are never drawn.
- Any problem already passed by either player is excluded, so neither side starts with a free zero.
- Target difficulty is derived from both ratings:

  ```text
  effectiveRating = (0.5 × max(ratingA, ratingB) + 1.5 × min(ratingA, ratingB)) / 2
  targetDifficulty = clamp(floor((effectiveRating − 1000) / 300) + 2, 1, 5)
  ```

  The lower rating carries 75% of the weight. Target difficulty is capped at 5 so elite matches stay decisive.
- The server first looks for problems within ±1.2 difficulty of the target, then widens the band if needed, and finally falls back to the wider eligible pool. It shuffles candidates and picks the three closest to the target.

## Playing the match

- The room shows three **colour blocks**, not statements. Click a block to open `/problems/<id>` in a new tab and answer there.
- Every submission you make during the match window is counted automatically.
- Block colours: **red** = attempted, scored 0 (you may retry); **amber** = partial credit; **green** = full credit on that problem; **grey** = not attempted yet.
- Either player can press **Announce finish**. The opponent sees that you are ready. When **both** players press it, the match ends immediately and settles on submissions made so far. Pressing again withdraws your readiness.

### Score formula

Each problem's score is:

```text
timeFactor = 1.5 + 3 × (1 − T / 1800)^1.5
weighted = round(timeFactor × difficulty² × S)
```

- `T` is the number of seconds from the match start to your **last recorded verdict** on that problem, clamped to 1–1800.
- `S` is the score of that verdict: AC = 100, WA = 0, partial = 1–99. If the verdict scores 0, the time factor is not applied and the weighted score is 0.
- Only the **last recorded verdict per problem** counts (AC, WA, partial, or violation). A later wrong answer replaces an earlier correct one.
- System Errors and Pending/manual marking are not treated as answers and do not erase an earlier verdict.

## Settlement

- The pool is `2 × stake`; the fee is `floor(pool × 1%)`; the prize is `pool − fee`.
- Score shares are `playerScore / combinedScore`; if both players have score 0, shares are 50/50.
- The **weaker side** is the lower-scoring player. On a draw, the lower-rated player is treated as the weaker side for subsidy purposes.
- The weaker side receives `round(prize × weakShare × F)`; the stronger side receives the remainder. `F` is between **1 and 1.25**, based on the gap in permanent (`global`) balances:

  ```text
  gap = (strongGlobal − weakGlobal) / (strongGlobal + weakGlobal)
  F = clamp(1 + 0.25 × max(0, gap), 1, 1.25)
  ```

  `F` is also capped so the subsidy cannot push the weaker side's payout past the available prize ratio (`F ≤ 0.99 / weakShare`).
- A score tie is a draw: neither player is marked the winner, but the same payout rule applies with 50/50 score shares.
- Daily allowance is ignored for both staking and subsidies; only permanent balances count.
- Every match produces a permanent result page at `/pk-bet-result?id=…` showing both players' attempts, times, weights, score, gross payout, and net profit/loss after subtracting the stake. The result does not expire.

## Achievements related to PK

The PK achievement group tracks wins, consecutive wins, maximum-stake wins, walkovers, and a hidden draw condition. See [Achievements & Progress](/user/progress.html).

## FAQ

| Question | Answer |
|---|---|
| Why can I not stake? | PK only uses the `global` balance; the daily balance cannot be staked. |
| What happens if the opponent declines? | The full stake is refunded to your global balance. |
| What if an invitation expires? | After 10 minutes it is refunded automatically. |
| Can I submit from the room? | No. Click a colour block to open the real problem page; only submissions made during the match window count. |
| Do Pending or System Error submissions erase my previous answer? | No. Only a recorded AC/WA/partial/violation replaces the previous verdict. |
| Where can I see past matches? | Each match has a permanent `/pk-bet-result?id=…` page; invitations are listed at `/pk-bet-challenges`. |

Related: [Tokens](/user/tokens.html), [Judging & Verdicts](/user/judging.html).
