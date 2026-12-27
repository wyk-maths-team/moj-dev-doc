---
title: 本地开发
icon: terminal
order: 2
description: 在本机启动 MOJ 站点与 Serverless Functions。
---

# 本地开发

## 环境要求

- Node.js 24（`package.json` 声明 `engines.node: 24.x`）
- npm
- 可访问的 MongoDB Atlas（或等价的 MongoDB 实例）

## 启动

```bash
npm install
# 以 .env.example 为蓝本创建 .env.local，填入真实值；不要提交
npm run serve                 # http://127.0.0.1:3000
node tools/serve.mjs 3100     # 换一个端口
```

`tools/serve.mjs` 在本地复现生产的请求形态：

- 提供静态文件，并把 `/api/<name>` 映射到 `api/<name>.js`。
- 从 `vercel.json` 的 rewrites 生成干净 URL 的页面重写，无需手工维护路由表。
- 把 HTML 中的外链 `src`/`href` 重写成 `/__cdn/x?u=…`，首次下载后缓存到 `.dev-cache/cdn`（可随时删除）；外链 CSS 里的 `url()` / `@import` 也会被缓存。
- 返回 HTML 时使用 `no-store`，改完刷新即可看到。
- 默认每个请求重载 API **入口模块**；`lib/` 下的共享 ESM 依赖仍被缓存，**改动 `lib/` 后要重启服务（或换端口）**。
- `--no-reload` 或 `SERVE_NO_RELOAD=1`：像生产一样缓存 API 模块；`DEV_VERBOSE=1` 打印端点耗时。
- `/ai/...` 走 `api/ai.js`，与生产 rewrite 一致。

## 目录速览

| 路径 | 作用 |
|---|---|
| `*.html` | 多页应用页面 |
| `api/` | Vercel Serverless 端点，按功能分组 |
| `lib/` | 服务端共享代码：鉴权、Mongo 连接池、判题、AI 辅助 |
| `assets/js/core/` | 客户端基础设施：transport、auth、catalog 缓存、偏好 |
| `assets/js/pages/` | 逐页脚本 |
| `assets/css/` | 手写 CSS 与主题变量 |
| `tools/` | 本地服务器、bundle、审计与生成脚本 |
| `tests/` | Node 测试套件（`node:test`） |

## 改完代码之后

```bash
npm run check:syntax      # JS/JSON 语法
npm run version:assets    # 刷新资源指纹清单
npm test
```

新增页面可从 `npm run new:page` 开始：

```bash
node tools/new-page.mjs stats --title "Statistics" --icon fa-chart-simple --public
```

更多内容见[静态资源版本化](/dev/assets.html)与[测试与检查](/dev/testing.html)。

::: warning 登录态页面

需要登录的页面建议用 Playwright 拦截 `**/api/**` 返回夹具数据来测试，不要依赖真实学生账号。

:::
