---
home: true
icon: house
title: 主页
heroImage: /logo.svg
bgImageStyle:
  background-attachment: fixed
heroText: MOJ 文档
tagline: WYK Maths Team 的数学练习与评测平台 —— 用户手册与开发文档
actions:
  - text: 快速上手
    icon: lightbulb
    link: /guide/
    type: primary

  - text: 用户手册
    icon: book
    link: /user/

  - text: 开发文档
    icon: code
    link: /dev/

highlights:
  - header: 用户手册
    description: 从注册、刷题、比赛到 PK 对战与学习地图。
    features:
      - title: 题库与提交
        icon: book
        details: 文本、图片 AI、步骤 AI 三种作答方式，以及数值题与自定义判题。
        link: /user/problems.html

      - title: 判题与状态
        icon: circle-check
        details: Accepted、Partial Score、Wrong Answer、Pending 与 System Error 分别意味着什么。
        link: /user/judging.html

      - title: 比赛与 PK
        icon: trophy
        details: 限时比赛的计分与罚时，以及 3 题 30 分钟的 PK 对局。
        link: /user/contest.html

      - title: 学习地图
        icon: map
        details: 用能量推进地图上的题珠，领取每日任务奖励。
        link: /user/map.html

  - header: 开发文档
    description: 架构、约定、资源版本化与运维流程。
    bgImageStyle:
      background-repeat: repeat
      background-size: initial
    features:
      - title: 架构总览
        icon: sitemap
        details: 原生多页前端 + Vercel Serverless Functions + MongoDB Atlas。
        link: /dev/architecture.html

      - title: 前端约定
        icon: palette
        details: 无框架、多页、CSS 变量主题与两阶段脚本加载。
        link: /dev/frontend.html

      - title: 后端约定
        icon: server
        details: API 模块、单一 MongoClient 连接池、限流与鉴权。
        link: /dev/backend.html

      - title: 文档写作模板
        icon: pen-to-square
        details: 新增一篇文档页所需的 frontmatter、章节结构与检查清单。
        link: /dev/writing-guide.html
---
