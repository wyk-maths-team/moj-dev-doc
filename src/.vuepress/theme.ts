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
    // Workaround for vuepress-theme-hope 2.0.0-rc.112 on VuePress 2.0.0-rc.33:
    // the theme still injects the deprecated router scrollBehavior, so every
    // hash update from active-header-links scrolls the page back to the heading.
    // Disable the scroll-spy until the theme migrates to ScrollRestoration.
    activeHeaderLinks: false,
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
