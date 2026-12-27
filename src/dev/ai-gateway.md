---
title: AI Gateway
icon: network-wired
order: 8
description: The /ai DeepSeek-compatible endpoint — path forwarding, auth, streaming, and usage accounting.
---

# AI Gateway

MOJ exposes an authenticated, DeepSeek-compatible passthrough under `/ai`.

## Base URL

```text
https://moj.wyk.edu.hk/ai
```

Use it as the `baseURL` of an OpenAI client or harness, with the gateway access key as the API key.

| Client request | Forwarded upstream |
|---|---|
| `POST /ai/chat/completions` | `POST https://api.deepseek.com/chat/completions` |
| `POST /ai/v1/chat/completions` | `POST https://api.deepseek.com/v1/chat/completions` |
| `POST /ai/beta/completions` | `POST https://api.deepseek.com/beta/completions` |
| `GET /ai/models` | `GET https://api.deepseek.com/models` |
| `GET /ai/user/balance` | `GET https://api.deepseek.com/user/balance` |

All methods, paths, query strings, and status codes pass through unchanged, and upstream headers and body bytes are returned as-is. The upstream host is fixed by server configuration, so paths cannot redirect requests to another host.

## Authentication

Clients use the server environment variable `WYK_MATHS_API` as the API key:

```http
Authorization: Bearer <WYK_MATHS_API>
```

`x-api-key` is also accepted. The gateway compares keys in constant time; a missing or wrong key returns HTTP 401 with an OpenAI-style `error` object and never reaches DeepSeek.

The gateway calls upstream with the server-only `DEEPSEEK_API_KEY`. The upstream key is never forwarded to clients.

## Streaming

Chat requests with `"stream": true` are relayed as SSE bytes; the gateway forces `stream_options.include_usage = true` upstream so the final chunk carries official-format usage for metering. Clients still receive normal `data: ...` chunks and the final `data: [DONE]`.

## Usage accounting

All metered usage accumulates in one MongoDB metadata document:

```text
database:    MONGODB_DB (default: wyk_math)
collection:  metadata
_id:         "aiProxyUsage"
```

Every completed upstream response updates it with one atomic `$inc` plus upsert, with no read-modify-write, so concurrent requests cannot lose token counts.

## Example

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

See the full original document at [docs/AI-API.md](https://github.com/wyk-maths-team/source-code/blob/main/docs/AI-API.md).
