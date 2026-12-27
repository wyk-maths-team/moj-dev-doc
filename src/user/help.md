---
title: Help & Feedback
icon: circle-question
order: 11
description: Where to get help, how to report a problem or site bug, what to include, and where credits live.
---

# Help & Feedback

Use the right channel so your report reaches the people who can fix it.

## Self-service help

| Where | What it is for |
|---|---|
| `/guide` | The in-site User Guide |
| `/doc` | This documentation site, embedded in MOJ |
| `/credits` | Acknowledgements and content credits |
| `/messages` | System notices from administrators and user messages |

## Report a problem (problem page)

Use the **Report** button on the problem page when:

- the statement has a typo, missing figure, or garbled OCR text;
- the reference answer looks wrong;
- a judging chain fails or behaves inconsistently;
- you receive a System Error on an answer that is clearly valid.

The report goes to the administrator queue with your username attached.

## Report a site bug (`/feedback`)

The feedback form at <https://moj.wyk.edu.hk/feedback> accepts a description (up to 4,000 characters) and up to **2 screenshots**. Your recent reports are listed on the page. The form requires sign-in so administrators can follow up.

Write a title-like first sentence, then what you did, what you expected, and what actually happened.

## What to include in a report

- The page URL (for example `https://moj.wyk.edu.hk/problems/MC23S411`).
- The problem ID or contest ID, if relevant.
- The submission mode (Text, Image, Steps) and the exact answer or steps you entered.
- The verdict or error message you saw, with the time it happened (Hong Kong time is helpful).
- Your browser and device (for example Chrome on Windows, Safari on iPhone).
- Screenshots when they help — especially for layout bugs, unclear statements, or AI grading results.

::: warning Do not send secrets
Never include your password, session token, API keys, or other people's personal data in a report or screenshot. Administrators never need your password.
:::

## Security issues

Please do not report security vulnerabilities through public GitHub issues. Use the repository's [Security Policy](https://github.com/wyk-maths-team/source-code/blob/main/SECURITY.md) and its private vulnerability reporting link.

## Credits

`/credits` lists the people and tools behind the platform. PDF resources are contributed by Mr Patrick Chung or sourced from publicly available materials. The judging engine and core logic are original developments; the interface draws inspiration from established online judge systems.

## FAQ

| Question | Answer |
|---|---|
| My report got no reply | Problem reports enter a queue reviewed by administrators; check Messages for System Notices. |
| Should I use `/feedback` or `/reports`? | Students should use `/feedback` for site feedback. `/reports` is an administrator view of website reports. |
| I found a security bug | Use private vulnerability reporting via the main repository's Security Policy, not a public issue or feedback post. |
| Can I get help with tokens? | First check [Tokens](/user/tokens.html); for account-specific issues, contact an administrator. |

Related: [Settings & Account](/user/account.html), [Judging & Verdicts](/user/judging.html).
