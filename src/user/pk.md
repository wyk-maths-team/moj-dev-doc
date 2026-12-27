---
title: Player-vs-Player (PK)
icon: handshake
order: 6
description: A three-problem, 30-minute head-to-head match — stakes, answering, settlement, and results.
---

# Player-vs-Player (PK)

PK is a match where both players stake tokens and race over **3 public problems** in **30 minutes**. It is not about solving everything; it is about solving early.

## Sending a challenge

- Open another user's profile and press **Invite**.
- Enter a stake (minimum **10,000**). The amount is deducted immediately and held in the pool.
- If the opponent declines, you cancel, or the invitation expires after **10 minutes**, the stake is refunded exactly as it was taken.
- Outgoing challenges can be viewed and cancelled at `/pk-bet-challenges`.

## Accepting a challenge

- An incoming challenge appears as a notification in the corner of any page, showing the stake (you can turn this off in settings).
- Accepting deducts the same stake; both players must cover it in full, or the match cannot start.

## Match rules

| Rule | Value |
|---|---|
| Duration | 30 minutes |
| Problems | 3 public problems drawn near the difficulty implied by the weighted average rating; target difficulty is capped at 5 |
| Excluded | Any problem either player has already solved |
| Fee | 1% of the pool is taken before settlement (rounded down to whole tokens) |
| Problem score | `round((1.5 + 3 × (1 − T/1800)^1.5) × difficulty² × S)`, where `T` is the second of your last recorded verdict and `S` is its score (AC 100, WA 0, partial 1–99) |
| Which attempt counts | Your **last** recorded verdict per problem (AC, WA, partial, or violation); a later wrong answer replaces an earlier correct one. System errors and Pending manual marking do not erase a previous verdict |
| Winner | Higher total score across the three problems |

## Answering during a match

- The room shows only colour blocks, not statements. Click a block to open `/problems/<id>` in a new tab.
- Every submission you make during the window is counted automatically.
- Block colours: **red** = attempted, scored 0 (retry allowed); **amber** = partial credit; **green** = full credit on that problem; **grey** = not attempted.

## Finishing early

- Either player may press **Announce finish**; the opponent sees that you are ready.
- When **both** press it, the match ends immediately and settles on the submissions made so far. Pressing again withdraws your readiness.

## Settlement

- The pool (both stakes minus the 1% fee) is paid out by score share, with a subsidy for the lower-scoring side when it has fewer permanent (`global`) tokens.
- The lower-scoring side receives `prize × share × F`, and the higher-scoring side receives the remainder (always non-negative); `F` is between 1 and 1.25, rising as the permanent-balance gap widens. Daily quota is ignored for staking and subsidies.
- A score tie is a draw: neither player is marked the winner, but the same payout rule applies with a 50/50 score share.
- Every match produces a permanent result page at `/pk-bet-result?id=…` showing both players' per-problem attempts, times, weights, and payouts. It does not expire.

::: tip

Opening the problem page from a colour block is part of the rules: submissions must be made on the real problem page.

:::

Related: [Tokens](/user/tokens.html), [Judging & Verdicts](/user/judging.html).
