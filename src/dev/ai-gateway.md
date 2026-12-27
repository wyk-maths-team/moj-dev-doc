---
title: AI Gateway
icon: network-wired
order: 9
description: The authenticated DeepSeek-compatible /ai surface — forwarding, keys, streaming, usage accounting, errors, and client examples.
---

# AI Gateway

MOJ hosts a separate, authenticated API surface under `/ai` that is compatible with DeepSeek/OpenAI clients. It is implemented by `api/ai.js` and `lib/ai-proxy.js`.

## Base URL

```text
https://moj.wyk.edu.hk/ai
```

Use it as the `baseURL` of an OpenAI-compatible client or harness, and use the gateway key as the API key.

| Client request | Forwarded upstream |
|---|---|
| `POST /ai/chat/completions` | `POST https://api.deepseek.com/chat/completions` |
| `POST /ai/v1/chat/completions` | `POST https://api.deepseek.com/v1/chat/completions` |
| `POST /ai/beta/completions` | `POST https://api.deepseek.com/beta/completions` |
| `GET /ai/models` | `GET https://api.deepseek.com/models` |
| `GET /ai/user/balance` | `GET https://api.deepseek.com/user/balance` |

All methods, paths, query strings, request bodies, response status codes, response headers, and response bytes pass through. The upstream host is fixed by server configuration; request paths cannot redirect traffic to another host.

## Authentication

Clients authenticate with the key stored in the server environment variable `WYK_MATHS_API`:

```http
Authorization: Bearer <WYK_MATHS_API>
```

- `x-api-key` is also accepted.
- Keys are compared in constant time.
- Missing or incorrect keys receive HTTP **401** with an OpenAI-style `error` object and never reach DeepSeek.

The gateway itself calls upstream with the server-only `DEEPSEEK_API_KEY`. That upstream key is never forwarded to clients.

| Variable | Purpose |
|---|---|
| `WYK_MATHS_API` | Key clients send to this gateway (store it in the client, not in source control) |
| `DEEPSEEK_API_KEY` | Official DeepSeek key used only by the server |
| `DEEPSEEK_API_BASE` | Upstream base URL, normally `https://api.deepseek.com` |

## Examples

Non-streaming request:

```bash
curl https://moj.wyk.edu.hk/ai/chat/completions \
  -H "Authorization: Bearer $WYK_MATHS_API" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-flash",
    "messages": [{"role":"user","content":"Reply with exactly: OK"}],
    "stream": false
  }'
```

Streaming request (SSE):

```bash
curl -N https://moj.wyk.edu.hk/ai/chat/completions \
  -H "Authorization: Bearer $WYK_MATHS_API" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "deepseek-flash",
    "messages": [{"role":"user","content":"Say hello"}],
    "stream": true
  }'
```

OpenAI-compatible client:

```js
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://moj.wyk.edu.hk/ai",
  apiKey: process.env.WYK_MATHS_API,
});

const response = await client.chat.completions.create({
  model: "deepseek-flash",
  messages: [{ role: "user", content: "Reply with exactly: OK" }],
});
```

The upstream API decides which model IDs are valid. The gateway does not rename models, alter messages, tools, temperature, reasoning options, or JSON responses.

## Streaming

- For `"stream": true`, the gateway relays Server-Sent Events byte-for-byte as they arrive.
- It forces `stream_options.include_usage = true` on `chat/completions` requests so the final usage chunk is present and can be metered.
- The client still receives normal `data: ...` chunks and the final `data: [DONE]`.
- If the client disconnects mid-stream, the gateway keeps draining upstream to capture usage and account for the request, and waits for the atomic database update before closing.

## Usage accounting

All metered usage accumulates in one MongoDB metadata document:

```text
database:    MONGODB_DB (default wyk_math)
collection:  metadata
_id:         "aiProxyUsage"
```

Each completed upstream response updates the document with a single atomic `$inc` + upsert; there is no read-modify-write, so concurrent requests cannot lose token counts.

| Field | Meaning |
|---|---|
| `requests` | Upstream responses handled by the gateway |
| `httpErrors` | Upstream responses with HTTP status ≥ 400 |
| `promptTokens` | Input tokens (`prompt_tokens`) |
| `completionTokens` | Output tokens (includes reasoning tokens when reported) |
| `totalTokens` | `total_tokens`, or input + output if omitted |
| `cacheHitTokens` | Prompt cache hits (`prompt_cache_hit_tokens` / `prompt_tokens_details.cached_tokens`) |
| `cacheMissTokens` | Prompt cache misses, or prompt tokens minus cache hits |
| `meteredResponses` | Responses that contained a usage object |
| `responsesWithoutUsage` | Successful completions that returned no usage |
| `updatedAt`, `createdAt`, `lastDurationMs` | Last write time, first write time, and latest upstream duration |

Non-stream JSON responses are parsed for `usage`. SSE streams are parsed incrementally while being relayed. Error responses without usage increment `requests` and `httpErrors` but add zero tokens. Non-completion utility endpoints such as `/models` increment only request counters.

## Errors and limits

| Condition | Response |
|---|---|
| Invalid or missing gateway key | `401` with OpenAI-compatible error JSON |
| Missing server configuration | `503`, without exposing secrets |
| Upstream HTTP error | Upstream status and body passed through |
| Network failure before an upstream response | `502` with OpenAI-style error JSON and a failed request counter |
| Vercel function duration | `maxDuration: 300` seconds (`api/ai.js`) |
| Local development | `tools/serve.mjs` mounts the same handler at `/ai` |

## Implementation

- `api/ai.js` — HTTP proxy, authentication, request forwarding, streaming relay, metering hooks.
- `lib/ai-proxy.js` — usage normalisation, SSE usage tracker, atomic metadata accumulator.
- `vercel.json` — `/ai` and `/ai/:path*` rewrites and the function duration rule.
- `tests/ai-proxy.test.mjs` — unit coverage for usage normalisation, split SSE chunks, atomic `$inc`, and the routing/auth contract.
- Original reference: [docs/AI-API.md](https://github.com/wyk-maths-team/source-code/blob/main/docs/AI-API.md).

## Operational notes

- Gateway keys are secrets: keep them in `.env.local` or the client's secret manager, never in docs, fixtures, or front-end code.
- The gateway is metered but not rate-limited by tokens itself; upstream provider limits still apply.
- Rotate `WYK_MATHS_API` by updating the Vercel environment variable and redeploying; update every client that holds the key.

Related: [Environment Variables](/guide/environment.html), [Backend Conventions](/dev/backend.html), [Security](/dev/security.html).
