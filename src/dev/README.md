---
title: Developer Docs
icon: code
order: 1
index: false
description: MOJ architecture, conventions, asset versioning, testing, and docs writing guide.
---

# Developer Docs

This section is for people changing the platform: frontend pages, Serverless APIs, judging, deployment, and documentation maintenance.

## Reading order

1. [Architecture](/dev/architecture.html): tech stack, directory layout, and request flow.
2. [Frontend Conventions](/dev/frontend.html): multi-page structure, theme variables, and two-stage scripts.
3. [Backend Conventions](/dev/backend.html): API modules, the Mongo pool, rate limiting, and atomic writes.
4. [Judging & AI Grading](/dev/judging.html): numeric judging, the QuickJS sandbox, and the two-phase STEPS task.
5. [Asset Versioning](/dev/assets.html): immutable caching under `/assets/**` and bundles.
6. [Testing & Checks](/dev/testing.html): local test suites and CI.
7. [AI Gateway](/dev/ai-gateway.html): the `/ai` compatibility endpoint.
8. [Documentation Template](/dev/writing-guide.html): what to copy and write when adding a page.

::: tip Source of truth

The running code and configuration are the final authority; this manual and the main repository `README.md` align with them. If they disagree, check the code first and fix the docs, not the code.

:::

## References

- Main repository: [wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code)
- Public project overview: `README.md` in the main repository
- Internal handbook and operating notes: `AGENT.md` and `private/AGENT-HANDBOOK.md` in the main repository (kept locally, not published with this docs site)
