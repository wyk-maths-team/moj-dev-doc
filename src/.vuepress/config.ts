import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import theme from "./theme.js";

const siteUrl = (process.env.DOCS_SITE_URL ?? "https://moj-dev-doc.vercel.app").replace(/\/$/, "");
const siteDescription =
  "Documentation for the WYK Maths Team (MOJ) online judge: user guide, developer docs, and operations.";
const base = (process.env.BASE as "/" | `/${string}/` | undefined) ?? "/";

export default defineUserConfig({
  base,

  lang: "en-US",
  title: "MOJ Docs",
  description: siteDescription,

  theme,
  // Vite 8 SSR externalizes the @vuepress client packages, which breaks virtual modules
  // such as @internal/routes when Node resolves them. Inline these packages so SSR works.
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
    ["meta", { name: "keywords", content: "WYK Maths Team, MOJ, online judge, math team, problems, judging, contests" }],
    ["meta", { name: "author", content: "WYK Maths Team" }],
    ["meta", { name: "robots", content: "index,follow,max-image-preview:large" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "MOJ Docs" }],
    ["meta", { property: "og:title", content: "MOJ Docs" }],
    ["meta", { property: "og:description", content: siteDescription }],
    ["meta", { property: "og:locale", content: "en_US" }],
    ["meta", { name: "twitter:card", content: "summary" }],
    ["meta", { name: "theme-color", content: "#1f5fa8" }],
    ["link", { rel: "canonical", href: siteUrl }],
  ],
});