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
  - header: Getting Started
    description: New to MOJ or to this documentation site? Start here.
    features:
      - title: Quick Start
        icon: lightbulb
        details: What MOJ is, how to sign in, how to submit a first answer, and where to go next.
        link: /guide/

      - title: Local Development
        icon: terminal
        details: Install dependencies, create .env.local, and run the site and Serverless Functions on Node 24.
        link: /guide/local-dev.html

      - title: Deployment
        icon: cloud-arrow-up
        details: Deploy the main site and docs site with Vercel, attach domains, and maintain the /doc iframe.
        link: /guide/deploy.html

  - header: User Guide
    description: From registration and problem solving to contests, PK matches, the game map, and study materials.
    features:
      - title: Problems & Submission
        icon: book
        details: Text, AI image, and AI steps submissions, plus numeric and custom-logic problems.
        link: /user/problems.html

      - title: Judging & Verdicts
        icon: circle-check
        details: Accepted, Partial Score, Wrong Answer, Pending, Violation, and System Error explained.
        link: /user/judging.html

      - title: Tokens & Token Hub
        icon: coins
        details: Daily and permanent balances, quests, AI grading costs, themes, and balance rules.
        link: /user/tokens.html

      - title: Contests & PK
        icon: trophy
        details: Contest scoring, no-feedback mode, virtual contests, and three-problem PK matches.
        link: /user/contest.html

      - title: Game Map
        icon: map
        details: Energy, steles, chapter chests, daily quests, the shop, and the Devil Pass.
        link: /user/map.html

      - title: Study Materials
        icon: graduation-cap
        details: Course lessons, homework deposits, resources, skill maps, and generated papers.
        link: /user/study-materials.html

  - header: Developer Docs
    description: Architecture, conventions, data, and the workflows needed to change MOJ safely.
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
        details: Page anatomy, Page.boot, CSS variable themes, and the two-stage script/bundle system.
        link: /dev/frontend.html

      - title: Backend Conventions
        icon: server
        details: Handler wrappers, error format, auth, the single MongoClient pool, limits, and atomic writes.
        link: /dev/backend.html

      - title: Data Model
        icon: database
        details: The database, MongoDB collection groups, submission status codes, and index management.
        link: /dev/data-model.html

      - title: Judging & AI Grading
        icon: flask
        details: Numeric judging, the QuickJS sandbox, STEPS finalization, and AI grading quotas.
        link: /dev/judging.html

      - title: Documentation Template
        icon: pen-to-square
        details: Frontmatter, page structure, Markdown features, and the checklist for adding a docs page.
        link: /dev/writing-guide.html
---

