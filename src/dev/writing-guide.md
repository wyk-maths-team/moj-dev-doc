---
title: 文档写作模板
icon: pen-to-square
order: 9
description: 新增文档页的 frontmatter、章节骨架、Markdown 能力与检查清单。
---

# 文档写作模板

本页说明如何在文档站里新增一篇页面。复制起点在仓库根目录的 `templates/doc-page.md`。

## 放在哪里

| 目录 | 写给谁 | 例子 |
|---|---|---|
| `src/guide/` | 第一次上手的用户与开发者 | 本地开发、环境变量、部署 |
| `src/user/` | 使用平台的学生 | 题库与提交、Token、PK |
| `src/dev/` | 修改代码的人 | 架构、前端/后端约定、测试 |

URL 规则：

- `src/<dir>/README.md` → `/<dir>/`
- `src/<dir>/<name>.md` → `/<dir>/<name>.html`

文件名用 kebab-case；链接统一写 `.html` 路径，例如 `/dev/architecture.html`。

## Frontmatter

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 页面标题，也用于导航与侧边栏 |
| `icon` | 建议 | Font Awesome 图标名（如 `code`、`book`、`gear`） |
| `order` | 建议 | 同目录内的排序，数字小的在前 |
| `description` | 是 | 一句话说明，用于 SEO 与链接预览 |
| `index: false` | 分组首页 | 目录 README 用它作为分组标题，不重复列出 |
| `keywords` | 可选 | SEO 关键词数组 |

侧边栏由 `src/.vuepress/sidebar.ts` 的 `"/": "structure"` 按目录结构自动生成。只有新增顶层导航入口时才需要改 `src/.vuepress/navbar.ts`。

## 页面骨架

````markdown
---
title: 页面标题
icon: circle-info
order: 10
description: 一句话说明本页解决什么问题。
---

# 页面标题

> 一句话结论：本页讲什么、适合谁、读完能做什么。

## 概览

- 适用对象：
- 前置条件：
- 相关页面：

## 步骤 / 规则

1. 第一步……
2. 第二步……

::: tip 提示
补充说明、易错点、经验。
:::

## 示例

```bash
command --flag
```

## 常见问题

| 现象 | 原因 | 处理 |
|---|---|---|
|  |  |  |
````

## Markdown 能力

主题已启用常用增强：

```markdown
::: tip 提示
:::
::: warning 注意
:::
::: danger 危险 / 不要这样做
:::

行内数学：$a^2 + b^2 = c^2$

- [x] 任务列表
- [ ] 待办
```

代码组（同屏切换）：

````markdown
::: code-tabs
@tab npm
```bash
npm run docs:dev
```

@tab pnpm
```bash
pnpm docs:dev
```
:::
````

## 写作原则

1. **先结论后解释**：开头一句说明本页能解决什么问题。
2. **写给读者**：用「你」或明确角色，不写内部对话口吻。
3. **可复制**：命令、路径、配置用代码块，能直接粘贴运行。
4. **不泄露**：不写密钥、真实学生数据、完整题库导出或未公开题目。示例用占位符，如 `<TOKEN>`、`<DOMAIN>`。
5. **可验证**：涉及行为、数字、路径时对照代码或实际运行结果；不确定就标注「待补充」。
6. **互链**：相关页面用站内链接连起来，减少孤岛页面。

## 新增页面检查清单

- [ ] frontmatter 的 `title`、`icon`、`order`、`description` 已填
- [ ] 文件名与站内链接为 `.html` 路径
- [ ] 在所属目录的 README 索引里加入了链接（若是新主题）
- [ ] `npm run docs:dev` 下页面出现在侧边栏且排序正确
- [ ] `npm run docs:build` 通过
- [ ] 没有密钥、个人信息或未公开题库内容
