---
title: Getting Started
icon: lightbulb
order: 1
index: false
description: How to sign in to MOJ, start solving problems, and run the platform locally.
---

# Getting Started

MOJ (**WYK Maths Team — Online Judge**) is the online judge for the WYK Maths Team: problems, automatic judging, AI-assisted grading, timed contests, PK matches, the game map, and personal progress all live on one site.

- Live site: <https://moj.wyk.edu.hk>
- User Guide: [Problems & Submission](/user/problems.html), [Judging & Verdicts](/user/judging.html), [Contests](/user/contest.html), [PK](/user/pk.html)
- Developer Docs: [Architecture](/dev/architecture.html), [Frontend](/dev/frontend.html), [Backend](/dev/backend.html)
- Local development: [Local Development](/guide/local-dev.html), [Environment Variables](/guide/environment.html), [Deployment](/guide/deploy.html)

## Students: Start in three steps

1. Open <https://moj.wyk.edu.hk> and sign in with your school account `sXXXXX@cloud.wyk.edu.hk`. External accounts are created manually by an administrator.
2. Go to **Problems**, pick a problem, and enter your answer (expressions such as `1/2` or `sqrt(25)` are supported). The verdict appears immediately after you submit.
3. Want more tokens, themes, or PK matches? Read [Tokens](/user/tokens.html) and [Contests](/user/contest.html) first.

::: tip Three submission modes

- **Text submit**: enter a numeric answer and get an immediate verdict.
- **Image submit (AI)**: upload a photo of your handwritten work for AI grading.
- **Steps submit (AI)**: submit your written steps for AI grading (costs tokens).

:::

## Developers: Run it locally

Requirements: Node.js 24, npm, and a reachable MongoDB Atlas connection.

```bash
npm install
# create .env.local from .env.example (never commit it)
npm run serve          # http://127.0.0.1:3000
```

Next:

- [Local Development](/guide/local-dev.html) — what `tools/serve.mjs` does
- [Environment Variables](/guide/environment.html) — where each variable is configured
- [Architecture](/dev/architecture.html) — how the frontend, API, and database fit together

## How to read this docs site

| You are | Start here |
|---|---|
| A student using the platform for the first time | [User Guide](/user/) |
| A developer changing pages or endpoints | [Developer Docs](/dev/) |
| Someone adding a docs page | [Documentation Template](/dev/writing-guide.html) |
