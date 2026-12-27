import { hopeTheme } from "vuepress-theme-hope";
import navbar from "./navbar.js";
import sidebar from "./sidebar.js";

const hostname = (process.env.DOCS_SITE_URL ?? "https://moj-dev-doc.vercel.app").replace(/\/$/, "");

export default hopeTheme({
  hostname,

  author: {
    name: "WYK Maths Team",
    url: "https://moj.wyk.edu.hk",
  },

  logo: "/logo.svg",

  repo: "wyk-maths-team/source-code",
  docsRepo: "wyk-maths-team/moj-dev-doc",
  docsDir: "src",
  docsBranch: "main",

  navbar,
  sidebar,

  displayFooter: true,
  footer: "WYK Maths Team · MOJ Docs",

  metaLocales: {
    editLink: "Edit this page on GitHub",
  },

  markdown: {
    align: true,
    attrs: true,
    codeTabs: true,
    demo: true,
    figure: true,
    imgLazyload: true,
    imgSize: true,
    include: true,
    mark: true,
    math: true,
    sub: true,
    sup: true,
    tabs: true,
    tasklist: true,
    vPre: true,
  },

  plugins: {
    seo: {
      canonical: (page: { path: string }) => `${hostname}${page.path}`,
    },
    icon: {
      assets: "fontawesome-with-brands",
    },
    slimsearch: {
      indexContent: true,
      suggestion: true,
    },
    readingTime: false,
  },
});
