---
title: Settings & Account
icon: gear
order: 10
description: Sign-in options, synced preferences, profile and avatar rules, password, messages, team accounts, storage, and privacy.
---

# Settings & Account

Account settings live at `/settings`. Preferences are synced to the server through `/api/preferences` and cached in browser `localStorage`, so they follow your account across devices when you are signed in.

## Sign-in and registration

- **WYK students**: sign in with the school account `sXXXXX@cloud.wyk.edu.hk` through Microsoft OAuth. Only the configured school domain (`ALLOWED_DOMAIN`) is accepted.
- **Everyone else**: accounts are created manually by an administrator; there is no self-service sign-up.
- Password-based accounts have sign-in, forgot-password, reset-password, and set-up-password pages. Microsoft accounts do not use a local password.
- Sessions are carried in an HttpOnly cookie (with Bearer tokens kept for non-browser clients); changing the account's token version invalidates existing sessions.

## Preferences

The Settings page offers the following options:

| Setting | Options / effect |
|---|---|
| Theme | `Light`, `Dark`, or `Sci-Fi` content theme |
| Color theme | `Green` or `Blue` for the topbar and sidebar only |
| Font size | 14px, 16px, 18px, or 20px; scales the interface |
| Compact mode | Tighter spacing and more content on screen |
| Animations | Master switch for transitions; also honours the system reduced-motion preference |
| 3D buttons | Adds depth and a press animation to buttons |
| Genshin icons | Uses Primogem/Mora images for tokens |
| Random problem animation | Enables the animated effect when opening a random problem |
| Hide difficulty | Hides the `Lv.N` badge |
| Show tags on problem list | Toggles tag display in the problem list |
| Accept PK requests | Whether incoming PK challenges notify you (`pkInviteEnabled`) |
| Render statements as images | Stops copying, selecting, and right-click saving on statements |
| PDF render quality | Slider for PDF rendering scale; higher is sharper but uses more memory |

Additional preferences used by individual tools (`uiType`, `paperFast`, `paperUltra`, `pdfRenderScale`, `osScale`, and similar) are stored through the same preference endpoint. Press **Save Settings** after changing options.

Preferences are validated server-side against a whitelist; unsupported keys or invalid values are rejected.

## Profile and account

- **Display name**: shown to other users. Keep it respectful and appropriate, at most 50 characters, without impersonation, offensive terms, or embedded code. Violations can be changed by administrators.
- **Avatar**: use a clean, appropriate image. The upload limit is 2 MB; avoid offensive, illegal, or impersonating images. Violating avatars can be removed by administrators.
- **Real name**: where provided, the real name is always shown on your profile and cannot be hidden by settings.
- **Password**: available only for accounts that do not sign in through Microsoft. Use the Change Password section in Settings.
- **Messages** (`/messages`): your inbox. It carries System Notices from administrators and user-to-user messages. Quick text is limited to `Wake`, `Ok`, or `Trivial`; you can also send a problem or submission reference. Sending a message costs 1,000 tokens for the first 30 messages in a Hong Kong day, then 10,000 tokens each.
- **Team accounts**: shared logins for team contests. They appear in contest standings but are excluded from the individual leaderboard and cannot be challenged to a PK match.

## Storage and cache

The **Storage & Cache** section of Settings lets you inspect and clean local data:

| Control | Effect |
|---|---|
| Local Storage Usage | Shows how much browser storage the site is using |
| Clear Browser Cache | Unregisters service workers and forces a reload of the latest scripts and styles from the server |
| Delete Local Data | Removes local drawing pads, cached problem lists, and cached preferences. Account preferences are restored from the server. It does **not** sign you out |
| Delete Drawing Storage (IndexedDB) | Removes the whole `wyk_pads` IndexedDB database |
| Delete by Category | Clears one kind of local data without touching the rest; does not sign you out |
| Draft retention | Drawing drafts older than the chosen number of days (default 30) are deleted automatically; **Purge expired** removes them now |

## Privacy and data

- Your submission content — answer text, uploaded images, and solution steps — is stored on the server.
- Other users cannot see your answers until they have solved the problem themselves; administrators can always review them.
- Real names are always shown.
- Reports and feedback include your username so administrators can follow up.

## Platform rules and integrity

- Every action — submission, deletion, administrative change — is written to an audit log.
- Contest results are public and can be reviewed by administrators after the contest.
- The AI grader is hardened against prompt injection: asking it to reveal the reference answer does not work.
- Token balances are audited; exploiting a balance edge case may be reversed and can cost you access.
- Administrators can flag abusive submissions; flagged solves can be removed from your statistics and marked as Wrong Answer or Violation.
- Problems may come from OCR imports and occasionally contain formatting glitches; use the **Report** button on a problem page to flag them.

## FAQ

| Question | Answer |
|---|---|
| Why did my settings change on another device? | Preferences are synced to your account on the server; the local cache is only a copy. |
| Why can I not change my password? | Accounts using Microsoft OAuth do not have a local password. |
| I cleared local data and lost my drawings | Drawing drafts are local; the storage tools are explicit about what they delete. |
| How do I stop PK challenge pop-ups? | Turn off **Accept PK requests** in Settings. |

Related: [Help & Feedback](/user/help.html), [Tokens](/user/tokens.html), [PK](/user/pk.html).
