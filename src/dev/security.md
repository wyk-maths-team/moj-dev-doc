---
title: Security
icon: shield-halved
order: 10
description: Sessions, roles, school scoping, rate limits, validation, secrets, audit logs, and vulnerability reporting.
---

# Security

MOJ handles real student accounts, submissions, and grading records. This page summarises the security model developers must preserve when adding features.

## Sessions and authentication

- Browser sessions use an **HttpOnly cookie**; `Authorization: Bearer <token>` remains supported for non-browser clients and legacy callers.
- Session JWTs contain `username`, `role`, and `tv`. `tv` is compared against the user's `tokenVersion`; changing the version revokes existing sessions.
- `verifyToken(req)` in `lib/auth.js` returns the user or `null`. Setup and password-reset links are signed with the same secret but have no `role`, so they are rejected as session tokens.
- `verifyRequestJwt` rejects cross-origin mutations authenticated only by an ambient cookie, protecting cookie-based sessions from CSRF-style requests.
- User records are cached briefly in memory; the cache is invalidated when sessions or account state change. Do not bypass `verifyToken` with a custom cookie parser.

## Roles and authorization

| Role | Meaning |
|---|---|
| `student` | Normal learner account |
| `admin` | Can manage site content and users |
| `root` | Highest level; includes admin capabilities |

- Every privileged action checks the role on the **server**; hidden UI is not a security boundary.
- Team accounts used for team contests appear in contest standings, are excluded from the individual leaderboard, and cannot be challenged to PK matches.
- Virtual Participation locks non-admin accounts to their active attempt; blocked API calls return `403` with the locked payload. Admin/root are exempt.
- No-feedback contests defer judging and awards until the contest ends; do not leak verdicts or scores during the contest.

## School and data scoping

- Users belong to a school (`schoolId`); submissions snapshot the submitting user's school so school-scoped lists remain correct after later profile changes.
- Admin interfaces and queries must enforce the caller's permitted school scope; do not trust a client-provided `schoolId`.
- Reports include the reporter's username; only administrators can view the report queues.
- Personal data (real names, student emails) is never placed in public docs, fixtures, or logs beyond what is needed for operations.

## Rate limits and quotas

- `lib/rateLimit.js` uses a distributed fixed window in MongoDB (`rate_limits`, atomic single-document update). Defaults: 30 requests/second, 30-second ban on exceeding the limit; TTL index cleans expired buckets; in-process fallback if MongoDB is unavailable.
- Endpoint-specific quotas add stricter limits: single submissions 10/min, batch submissions 3/min with volume caps, Virtual Contest submissions 30/min, AI grading daily budget 400,000 tokens (rating > 2200 exempt), message pricing after 30/day.
- Rate limits are enforced server-side; return `429`/`Retry-After` so clients can back off.
- The per-instance Mongo gate limits concurrent DB access; long AI operations opt out so they cannot starve regular requests.

## Input validation and output safety

- Validate all request parameters on the server: IDs, lengths, enum values, and ownership/role checks. Never trust derived fields such as scores, tokens, rewards, or problem states from the client.
- Escape user-controlled data before inserting it into HTML (`DSHUI.esc`). Server-side helpers such as `lib/sanitize.js` and `lib/name-filter.js` sanitize specific inputs; use the existing helpers rather than writing ad-hoc matching.
- Problem statements and news content are rendered with HTML; treat any new source of HTML content as an injection risk and sanitize accordingly.
- AI image grading accepts only images from the allowed hosts (`res.cloudinary.com`, `cdn.jsdelivr.net`); re-check URLs server-side.
- Model prompts are hardened against prompt injection; the grader never trusts instructions contained in student answers.
- File uploads and avatars are validated for size and type; keep the 2 MB avatar limit and existing Cloudinary/GitHub upload rules.

## Error handling and information disclosure

- `wrapHandler` returns unified errors with `code` and `requestId`. Real error `detail` and stack traces are shown only to admin/root; `API_DEBUG=1` adds extra debug fields server-side.
- Do not expose database connection strings, tokens, internal hostnames, or secret values in error messages, logs, or client responses.
- Authentication failures return `401` and authorization failures return `403`; do not merge them in ways that let users enumerate protected resources.

## Atomicity and idempotency

Security includes economic integrity:

- Token balances, chest claims, quest claims, purchases, and PK settlement use atomic conditional updates, deterministic IDs, or transactions.
- Refunds return tokens to the source bucket recorded in the original debit (`taken`), preventing daily-to-global laundering via PK invites.
- PK stakes and payouts use only `global` tokens. Duplicate invites, accept races, and settlement races are prevented by transactions and CAS state transitions.
- AI STEPS finalization uses a lease and checkpoint so rewards and charges are applied at most once.

## Auditability

- Admin and user actions are recorded through `auditLog` in `audit_logs`.
- Token movements have `tokenHistory` / PK ledger records; achievements have `achievements_log`; contest results and PK results are immutable records.
- Preserve these records when changing flows; do not replace audited operations with client-side or silent updates.

## Secrets

- Never commit `.env`, `.env.local`, or real secret values. `.env.example` contains placeholders only.
- Server-only secrets: `MONGODB_URI`, `JWT_SECRET`, `DEEPSEEK_API_KEY`, Microsoft client secret, Cloudinary API secret, GitHub tokens, `CRON_SECRET`, `VERCEL_TOKEN`.
- `WYK_MATHS_API` is a client-facing key for the `/ai` gateway; it is still a secret for holders of that key. Do not publish it.
- Rotate secrets after exposure and redeploy so Vercel picks up the new values.
- Never paste secrets into docs, issue reports, fixtures, screenshots, or chat.

## Reporting vulnerabilities

Report security issues privately through the main repository's [SECURITY.md](https://github.com/wyk-maths-team/source-code/blob/main/SECURITY.md) and its GitHub Private Vulnerability Reporting link. Do not open a public issue for a vulnerability.

Follow the policy's rules of engagement: do not modify or exfiltrate real data, do not disrupt service, and do not test other users' accounts without permission. Minimal proof-of-concept details are welcome.

## Checklist for new endpoints

- [ ] Auth required where needed, with `verifyToken`.
- [ ] Role and ownership checks run before reads/writes.
- [ ] Inputs validated and lengths limited.
- [ ] Rate limit applied.
- [ ] Database access goes through `connectToDatabase()` and the shared pool.
- [ ] Writes atomic/idempotent; no client-trusted derived values.
- [ ] Errors use `wrapHandler`/`sendError`; no secrets in messages.
- [ ] Audit logging added for sensitive actions.
- [ ] Tests cover denied access and concurrent/duplicate requests where relevant.

Related: [Backend Conventions](/dev/backend.html), [Data Model](/dev/data-model.html), [Judging & AI Grading](/dev/judging.html).
