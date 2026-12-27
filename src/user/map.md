---
title: Game Map
icon: map
order: 8
description: The gamified map — energy, problem nodes, daily quests, the shop, and chests.
---

# Game Map

**Game Map** (`/map`) organises problems into a game-like map: click a problem node to open the problem, and spend energy to progress.

## Energy and problem nodes

- A normal problem costs **1** energy; a boss (gate source) problem costs **3**.
- When you have fewer than 4 energy, clicking a problem node opens the energy purchase panel.
- Daily quests grant free energy and tokens.

## Shop, pass, and chests

- The shop sells energy and items. Purchases, energy buys, and daily quest claims use atomic server-side updates to prevent double spending.
- Chests use deterministic `_id` reservations so they cannot be claimed twice.
- Map data is served by `/api/game-db` (energy, quests, shop, pass, chests, and so on).

## For administrators

Map editors use `map-admin.html` to edit the map and `map-preview.html` to preview layers.

::: tip To be added

This page is a usage skeleton; specific stages, map mechanics, and legend details will be added later.

:::
