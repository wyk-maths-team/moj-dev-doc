# moj-dev-doc

WYK Maths Team（MOJ）的文档站模板，基于 [VuePress 2](https://v2.vuepress.vuejs.org/) + [vuepress-theme-hope](https://theme-hope.vuejs.press/)，结构参照 [BetterGI 文档站](https://www.bettergi.com/doc.html)。

内容依据主仓库 [wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code) 的 `README.md` 与内部说明草拟；标有「待补充」的地方需要在后续迭代中补齐。

## 目录结构

```text
moj-dev-doc/
├── src/
│   ├── .vuepress/
│   │   ├── config.ts        站点配置（标题、SEO、bundler）
│   │   ├── theme.ts         主题配置（导航、侧边栏、markdown 增强）
│   │   ├── navbar.ts        顶部导航
│   │   ├── sidebar.ts       侧边栏（structure：自动按目录生成）
│   │   └── public/          logo、favicon、robots、sitemap
│   ├── README.md            首页（home: true）
│   ├── guide/               快速上手 + 本地开发 / 环境变量 / 部署
│   ├── user/                用户手册
│   └── dev/                 开发文档 + 文档写作模板
├── scripts/generate-sitemap.mjs
├── templates/doc-page.md    新增文档页的复制起点
└── .github/workflows/build.yml
```

## 本地运行

```bash
npm install
npm run docs:dev        # http://localhost:8080
```

构建静态站点：

```bash
npm run docs:build      # 输出到 src/.vuepress/dist
```

## 写作约定

- 新页面：复制 `templates/doc-page.md`，放到 `src/user/`、`src/dev/` 或 `src/guide/`。
- Frontmatter 至少包含 `title`、`icon`、`order`、`description`。
- 侧边栏由 `sidebar.ts` 的 `"/": "structure"` 按目录与 `order` 自动生成；只有新增顶层导航时才需要改 `navbar.ts`。
- 完整说明见 [/dev/writing-guide.html](src/dev/writing-guide.md)。

## 部署到 Vercel

1. 在 Vercel 导入本仓库；
2. Framework Preset 选 **Other**；
3. Build Command：`npm run docs:build`，Output Directory：`src/.vuepress/dist`；
4. 可选环境变量 `DOCS_SITE_URL`（默认 `https://doc.moj.wyk.edu.hk`，用于 sitemap 与 SEO）；
5. 绑定文档域名后部署。

## 与主仓库的关系

本目录是一个**独立 Git 仓库**（自己的 `.git`），不随主仓库提交。主仓库的 `.gitignore` 已忽略 `moj-dev-doc/`。
