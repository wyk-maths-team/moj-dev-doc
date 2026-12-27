---
title: Getting Started
icon: lightbulb
order: 1
index: false
description: What MOJ is, how to sign in, how to submit a first answer, and where to go next.
---

# Getting Started

**MOJ** (WYK Maths Team — Online Judge) is the online judge for the WYK Maths Team. It combines a problem bank, automatic and AI-assisted judging, timed contests, virtual contests, player-vs-player matches, a game-style study map, and personal progress tracking on one site.

- Live site: <https://moj.wyk.edu.hk>
- In-site user guide: <https://moj.wyk.edu.hk/guide>
- This docs site: <https://moj-dev-doc.vercel.app/> (embedded at <https://moj.wyk.edu.hk/doc>)

## What the platform provides

| Area | What you can do |
|---|---|
| Problems & judging | Solve numeric and custom-logic problems with instant verdicts |
| AI grading | Submit a photo of handwritten work or write out solution steps for AI grading |
| Contests | Join scheduled contests with score penalties, tie-breaking, and no-feedback mode |
| Virtual contests | Start a timed attempt at any time, with private feedback until settlement |
| PK matches | Stake permanent tokens on a 30-minute, three-problem head-to-head race |
| Game Map | Move through stele-based chapters using energy, collect chapter chests, and buy items |
| Study materials | Follow courses, complete homework, browse resources, and explore skill maps |
| Progress | Earn tokens, unlock achievements, build rating, and track solves on charts and leaderboards |

## Platform at a glance

| Layer | Implementation |
|---|---|
| Hosting | Vercel Serverless Functions and static files |
| Database | MongoDB Atlas (`wyk_math` in production) |
| Images | Cloudinary for uploaded figures and photos; GitHub CDN for avatars and reports |
| AI grading | DeepSeek models (see the [AI Gateway](/dev/ai-gateway.html) for the separate API surface) |
| Judge sandbox | QuickJS WebAssembly, 16 MB and 1.5 s per custom-logic run |
| Sign-in | Microsoft OAuth for school accounts plus passwords for admin-created accounts |

## Choose your path

| You are | Start with |
|---|---|
| A student using MOJ for the first time | [User Guide](/user/) and [Problems & Submission](/user/problems.html) |
| A student preparing for a contest | [Contests](/user/contest.html), [Tokens](/user/tokens.html), and [PK](/user/pk.html) |
| A developer running the site locally | [Local Development](/guide/local-dev.html) and [Environment Variables](/guide/environment.html) |
| A developer changing code | [Architecture](/dev/architecture.html), [Backend Conventions](/dev/backend.html), [Data Model](/dev/data-model.html) |
| Someone deploying or operating the site | [Deployment](/guide/deploy.html), [Asset Versioning](/dev/assets.html), [Testing & Checks](/dev/testing.html) |
| Someone editing the docs | [Documentation Template](/dev/writing-guide.html) |

## Students: start in three steps

1. Open <https://moj.wyk.edu.hk> and sign in with your school account `sXXXXX@cloud.wyk.edu.hk` through Microsoft. External accounts are created manually by an administrator; there is no self-service sign-up.
2. Open **Problems**, choose a problem, and submit an answer. Expressions such as `1/2` and `sqrt(25)` are evaluated before submission.
3. Check your balance and daily quests in **Tokens** for access to AI grading, themes, and other features. Then try a [contest](/user/contest.html) or [PK match](/user/pk.html).

::: tip Three ways to submit

- **Text submit**: enter a number or expression and receive an instant verdict.
- **Image submit (AI)**: upload one photo of your written work; grading usually takes 10–30 seconds.
- **Steps submit (AI)**: submit your written working for AI grading. This consumes tokens and has a daily AI quota.

:::

## Developers: run it locally

Requirements: Node.js 24, npm, and a reachable MongoDB Atlas connection.

```bash
npm install
# copy .env.example to .env.local and fill in the required values
npm run serve          # http://127.0.0.1:3000
```

Next steps:

- [Local Development](/guide/local-dev.html) — what `tools/serve.mjs` does and where to edit code
- [Environment Variables](/guide/environment.html) — every variable, grouped by feature
- [Architecture](/dev/architecture.html) — how the frontend, API, database, and assets fit together
- [Testing & Checks](/dev/testing.html) — what to run before committing

## Documentation notes

- The in-site [User Guide](https://moj.wyk.edu.hk/guide) and this docs site cover the same product. If they conflict, the live site and code are authoritative.
- The docs site is maintained in the separate repository [moj-dev-doc](https://github.com/wyk-maths-team/moj-dev-doc).
- The main repository's `README.md` is the public project overview; its internal `AGENT.md` is not published with this site.
