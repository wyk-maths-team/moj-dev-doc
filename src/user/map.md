---
title: Game Map
icon: map
order: 8
description: How the HA and MO Game Maps work — steles, energy, chapter chests, daily quests, the shop, and the Devil Pass.
---

# Game Map

The **Game Map** (`/map`) turns problem solving into a chapter-based progression: each stele on the map holds a small set of problems, clearing them lights stars, and stars unlock chapter chests.

- Open the map at `/map`; switch between the **HA** and **MO** maps with `?map=HA` or `?map=MO` (the site also exposes `/hall` as a campaign overview).
- The map requires an account; visitors are shown a sign-in prompt.

## Map structure

- A map is split into **seven chapters** shown as a horizontal chapter track.
- Each chapter contains **steles** (problem nodes) connected by paths. A stele holds up to six problems and displays three progress grooves/stars.
- Clearing problems fills the stars for that stele (up to 3 stars per stele). Chapter chests unlock at configured star thresholds — by default one chest every 3 stars.
- Opening a stele shows its problems; clearing every problem on a chapter's steles is the goal of that chapter.

## Energy

Every answer submitted from the map costs energy, including wrong answers: **1 energy** on a normal stele and **3 energy** on a Devil/gate stele. Replaying an already-cleared problem also costs the normal energy.
- If you do not have enough energy, the map opens the energy purchase panel. The energy chip highlights when you have fewer than 4 energy.
- Problems cleared by a **Devil Pass** do not consume energy when the pass is applied.

### How to get energy

| Source | Amount |
|---|---|
| Map daily quest — free energy | 60 energy, once per Hong Kong day |
| Buying energy in the map shop | 120 energy for 50,000 tokens; up to 100 batches per purchase |

## Answering on the map

- Click a stele to open its panel, then pick a problem.
- The map card supports **TEXT** and **STEPS** (AI-graded) modes. The submission goes through the normal site judge; the map verifies the result against your official problem state.
- Clearing a new problem increments the daily map quest progress used for the "Solve 3 tasks" quest.

## Chapter chests

- Chests sit on each chapter track and unlock once you collect enough stars in that chapter. The chapter configuration decides the exact thresholds.
- Claiming is one-time per chapter and chest index; concurrent claim attempts cannot grant the same chest twice.
- A chest rolls ten reward slots. Token amounts use weights `1,1,1,1,1,2,2,2,5,10` divided by 28, multiplied by a random factor between `0.70` and `1.28`.
- Each slot has a **1% chance** to be a **Devil Pass** instead of tokens.
- After slots are rolled, a critical multiplier can apply to all token slots: each crit roll has chance `rating / 10000` (clamped to 2%–90%), chains up to 5 times, and doubles the token reward each time (`2^crit`).
- Chest tokens are paid into your `global` balance.

## Daily quests

Each Hong Kong day the map offers two claimable quests:

| Quest | Reward |
|---|---|
| Daily free energy | 60 energy |
| Solve 3 tasks | 10,000 tokens |

Progress resets at 00:00 HKT. Claims are server-validated and one-time per quest per day.

## Map shop

- **Energy**: 50,000 tokens → 120 energy; up to 100 batches per request.
- **Devil Pass**: base price 100,000 tokens, with bundle tiers and a price that can vary with map progress and time. The price shown in the shop at purchase is authoritative.

Purchases deduct tokens `daily` first and then `global`.

## Devil Pass

A Devil Pass marks one unsolved problem on a Devil (gate) stele as complete, without spending energy.

- One use consumes one pass and targets unsolved problems on gate steles. If you specify a stele, it is preferred, but leftovers can be applied to other gate steles so passes are not wasted on a nearly full stele.
- A pass use can fail: the failure chance is `50% − rating / 10,000` (clamped to 0–50%). On failure the pass is still consumed and nothing is cleared.
- A successfully pass-cleared problem is recorded in `passCleared`. If you later solve that same problem yourself, the attempt counts as an **upsolve**, and there is a **10% chance** to receive a Devil Pass back.
- Pass-cleared problems still count toward stars for chapter chests.

## For administrators

- The map editor is at `/map-admin`; `/map-preview` previews map layers.
- Map data (steles, links, start points, chapter configuration) is served and edited through `/api/game-db` actions such as `state`, `solve`, `use`, `buy`, `buyEnergy`, `claimQuest`, `claim`, `link`, `steles`, and `config`.
- The map data is split by `map` (`HA` or `MO`). Chapter chest thresholds and rewards are stored in the chapter configuration.

## FAQ

| Question | Answer |
|---|---|
| Why did my energy drop after a wrong answer? | Every submission from the map costs energy, even mistakes. |
| Why is a stele node locked? | You need the required progress path or a Devil/gate condition unlocked first; locked nodes show their requirement. |
| I used a Devil Pass and nothing happened | The pass can fail based on your rating; the pass is consumed on failure. |
| I cannot claim a chest | You need enough stars in that chapter, and each chest can be claimed once. |
| Where are my chest tokens? | They are added to your `global` token balance. |

Related: [Tokens](/user/tokens.html), [Problems & Submission](/user/problems.html), [Achievements & Progress](/user/progress.html).
