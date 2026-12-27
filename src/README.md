---
home: true
icon: house
title: Home
heroImage: /logo.svg
bgImageStyle:
  background-attachment: fixed
heroText: MOJ Docs
tagline: WYK Maths Team's math practice and assessment platform — user guide and developer docs
actions:
  - text: Quick Start
    icon: lightbulb
    link: /guide/
    type: primary

  - text: User Guide
    icon: book
    link: /user/

  - text: Developer Docs
    icon: code
    link: /dev/

highlights:
  - header: User Guide
    description: From registration and problem solving to contests, PK matches, and the game map.
    features:
      - title: Problems & Submission
        icon: book
        details: Text, AI photo, and AI steps submissions, plus numeric and custom-logic problems.
        link: /user/problems.html

      - title: Judging & Verdicts
        icon: circle-check
        details: What Accepted, Partial Score, Wrong Answer, Pending, and System Error mean.
        link: /user/judging.html

      - title: Contests & PK
        icon: trophy
        details: Contest scoring and penalties, and 3-problem, 30-minute PK matches.
        link: /user/contest.html

      - title: Game Map
        icon: map
        details: Push through problem nodes using energy and claim daily quest rewards.
        link: /user/map.html

  - header: Developer Docs
    description: Architecture, conventions, asset versioning, and operations.
    bgImageStyle:
      background-repeat: repeat
      background-size: initial
    features:
      - title: Architecture
        icon: sitemap
        details: Vanilla multi-page frontend + Vercel Serverless Functions + MongoDB Atlas.
        link: /dev/architecture.html

      - title: Frontend Conventions
        icon: palette
        details: No framework, multi-page, CSS variable themes, and two-stage script loading.
        link: /dev/frontend.html

      - title: Backend Conventions
        icon: server
        details: API modules, a single MongoClient pool, rate limiting, and auth.
        link: /dev/backend.html

      - title: Documentation Template
        icon: pen-to-square
        details: Frontmatter, page structure, and checklist for adding a new docs page.
        link: /dev/writing-guide.html
---
