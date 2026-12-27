---
title: Settings & Account
icon: gear
order: 9
description: Sign-in, personal settings, messages, team accounts, privacy, and platform rules.
---

# Settings & Account

## Sign-in and registration

- **WYK students**: sign in with your school account `sXXXXX@cloud.wyk.edu.hk` through Microsoft OAuth; only the `cloud.wyk.edu.hk` domain is accepted.
- **Everyone else**: accounts are created manually by an administrator; there is no self-service sign-up.
- Accounts that do not use Microsoft sign-in can change their password in account settings (there are also forgot-password and reset-password pages).

## Per-browser settings

These settings are stored in browser `localStorage` and **do not sync between devices**:

| Setting | Effect |
|---|---|
| Theme | Light, dark, or sci-fi skin |
| Font size | Scales the whole interface |
| 3D buttons | Adds depth and a press animation to every button |
| Animations | Master switch for transitions (also honours the system reduced-motion preference) |
| Compact mode | Tighter spacing with more content on screen |
| Hide difficulty | Hides the `Lv.N` badge |
| Show tags | Toggles tags in the problem list |
| Accept PK requests | Whether incoming PK challenges notify you |

## Account details

- Your display name and avatar are visible to other users; your real name is always shown on your profile.
- Only accounts without Microsoft sign-in can change their password.
- **Messages** (`/messages`) is the internal inbox for administrator notices.
- **Team accounts** are shared logins for team contests. They appear in contest standings but are excluded from the individual leaderboard and cannot be challenged to a PK match.

## Privacy and data

- Your submission content (answer text, uploaded images, solution steps) is stored on the server.
- Other users cannot see your answers until they have solved the problem themselves, except administrators.
- Real names are always shown.

## Platform rules and integrity

- Every action (submission, deletion, administrative change) is written to an audit log.
- Contest results are public and can be reviewed by administrators after the contest.
- The AI grader is hardened against prompt injection: asking it to reveal the reference answer does not work.
- Token balances are audited; exploiting a balance edge case will be reversed and may cost you access.
- Problems may come from OCR imports and occasionally contain formatting glitches; use the **Report** button on the problem page to flag them.
