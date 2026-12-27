---
title: 开发文档
icon: code
order: 1
index: false
description: MOJ 的架构、约定、资源版本化、测试与文档写作规范。
---

# 开发文档

这一组文档面向要修改平台代码的人：前端页面、Serverless API、判题、部署与文档维护。

## 阅读顺序

1. [架构总览](/dev/architecture.html)：技术栈、目录结构与请求路径。
2. [前端约定](/dev/frontend.html)：多页结构、主题变量与两阶段脚本。
3. [后端约定](/dev/backend.html)：API 模块、Mongo 连接池、限流与原子写。
4. [判题与 AI 批改](/dev/judging.html)：数值判题、QuickJS 沙箱、STEPS 两阶段任务。
5. [静态资源版本化](/dev/assets.html)：`/assets/**` 不可变缓存与 bundle。
6. [测试与检查](/dev/testing.html)：本地测试套件与 CI。
7. [AI 网关](/dev/ai-gateway.html)：`/ai` 的对外兼容接口。
8. [文档写作模板](/dev/writing-guide.html)：新增页面时复制什么、写什么。

::: tip 事实来源的优先级

运行中的代码与配置是最终依据；本手册和主仓库 `README.md` 是与之对齐的说明。发现不一致时，先核对代码，再修文档，不要反过来改代码迁就文档。

:::

## 参考

- 主仓库：[wyk-maths-team/source-code](https://github.com/wyk-maths-team/source-code)
- 对外的项目说明：主仓库 `README.md`
- 内部交接手册与操作细则：主仓库的 `AGENT.md` 与 `private/AGENT-HANDBOOK.md`（本地留存，不随文档站发布）
