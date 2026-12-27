---
title: 测试与检查
icon: bug
order: 7
description: 本地测试命令、语法闸门与 CI 流程。
---

# 测试与检查

## 命令

| 命令 | 内容 |
|---|---|
| `npm test` | `node --test tests/*.test.mjs` |
| `npm run check:syntax` | 全仓 JS/JSON 语法闸门 |
| `npm run check:versions` | 资源指纹清单与源 HTML 残留检查 |
| `npm run test:db` | Mongo 连接池/并发测试（需要本地服务） |
| `npm run test:guards` | 守卫相关测试 |
| `npm run test:errors` | 错误处理测试 |
| `npm run test:e2e:hub` | Token Hub 端到端测试 |

跑单个测试文件：

```bash
node --test tests/<name>.test.mjs
```

::: warning 已知过时夹具

`npm run test:quests` 依赖的本地夹具已被标记为过时，失败时先确认是否与该已知问题有关。

:::

## CI

`.github/workflows/ci.yml` 在每次 push / pull request 上运行：

1. Node 24（带 npm 缓存）安装依赖；
2. 语法闸门（全部 JS + 关键 JSON）；
3. 后续的 Chromium/WebKit 回归。

## 测试原则

- 需要登录态的页面用 Playwright 拦截 `**/api/**` 返回夹具数据，不要依赖真实学生账号或生产数据。
- 改动共享 `lib/` 后重启本地服务再测；仅重载 API 入口模块不会刷新共享依赖。
- 测试与夹具不要包含真实密钥、学生个人信息或完整题库导出。

相关阅读：[本地开发](/guide/local-dev.html)、[静态资源版本化](/dev/assets.html)。
