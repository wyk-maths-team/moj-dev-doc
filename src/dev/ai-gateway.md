---
title: AI 网关
icon: network-wired
order: 8
description: /ai 下的 DeepSeek 兼容接口：转发路径、鉴权、流式与用量统计。
---

# AI 网关

MOJ 在 `/ai` 下提供一个带鉴权、兼容 DeepSeek 的转发接口。

## Base URL

```text
https://moj.wyk.edu.hk/ai
```

把它作为 OpenAI 客户端 / harness 的 `baseURL`，API key 填网关访问密钥。

| 客户端请求 | 转发到上游 |
|---|---|
| `POST /ai/chat/completions` | `POST https://api.deepseek.com/chat/completions` |
| `POST /ai/v1/chat/completions` | `POST https://api.deepseek.com/v1/chat/completions` |
| `POST /ai/beta/completions` | `POST https://api.deepseek.com/beta/completions` |
| `GET /ai/models` | `GET https://api.deepseek.com/models` |
| `GET /ai/user/balance` | `GET https://api.deepseek.com/user/balance` |

所有方法、路径、query 与状态码原样透传，上游响应头与响应体字节原样返回；上游主机由服务端配置固定，路径不能把请求重定向到别的主机。

## 鉴权

客户端使用服务端环境变量 `WYK_MATHS_API` 作为 API key：

```http
Authorization: Bearer <WYK_MATHS_API>
```

`x-api-key` 也接受。网关以常量时间比较密钥；缺失或错误返回 HTTP 401 与 OpenAI 风格的 `error` 对象，不会触达 DeepSeek。

网关自己用仅服务端可见的 `DEEPSEEK_API_KEY` 调用上游，上游密钥不会转发给客户端。

## 流式

`"stream": true` 的聊天请求按 SSE 字节流转发；网关会强制上游 `stream_options.include_usage = true`，让最后一块带官方格式的用量，供计费统计。客户端照常收到 `data: ...` 分块与 `data: [DONE]`。

## 用量统计

所有计量用量累加在 MongoDB 的一个元数据文档里：

```text
database:    MONGODB_DB（默认 wyk_math）
collection:  metadata
_id:         "aiProxyUsage"
```

每次完成的上游响应用一次原子 `$inc` + upsert 更新，不做读改写，因此并发不会丢 token 数。

## 示例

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

完整原文见主仓库 [docs/AI-API.md](https://github.com/wyk-maths-team/source-code/blob/main/docs/AI-API.md)。
