import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import theme from "./theme.js";

const siteUrl = (process.env.DOCS_SITE_URL ?? "https://doc.moj.wyk.edu.hk").replace(/\/$/, "");
const siteDescription =
  "WYK Maths Team（MOJ）在线评测平台文档：用户手册、开发文档与运维指南。";
const base = (process.env.BASE as "/" | `/${string}/` | undefined) ?? "/";

export default defineUserConfig({
  base,

  lang: "zh-CN",
  title: "MOJ 文档",
  description: siteDescription,

  theme,
  // Vite 8 的 SSR 构建会把 @vuepress 客户端包外置，导致其中的虚拟模块（如 @internal/routes）
  // 在 Node 侧解析失败。强制把这些包内联，构建阶段才能正常做 SSR 渲染。
  bundler: viteBundler({
    viteOptions: {
      ssr: {
        noExternal: [
          /@vuepress\//,
          /vuepress-theme-hope/,
          /vuepress-plugin-/,
          /vuepress-shared/,
        ],
      },
    },
  }),

  head: [
    ["meta", { name: "keywords", content: "WYK Maths Team, MOJ, online judge, 数学队, 题库, 判题, 比赛" }],
    ["meta", { name: "author", content: "WYK Maths Team" }],
    ["meta", { name: "robots", content: "index,follow,max-image-preview:large" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "MOJ 文档" }],
    ["meta", { property: "og:title", content: "MOJ 文档" }],
    ["meta", { property: "og:description", content: siteDescription }],
    ["meta", { property: "og:locale", content: "zh_CN" }],
    ["meta", { name: "twitter:card", content: "summary" }],
    ["meta", { name: "theme-color", content: "#1d71a5" }],
    ["link", { rel: "canonical", href: siteUrl }],
  ],
});
