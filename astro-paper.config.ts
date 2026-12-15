import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: process.env.SITE_URL || "http://127.0.0.1:4321/",
    title: "Tommy 的博客",
    description: "Tommy 的个人博客，记录 C++ 开发、前端学习和用 Astro 搭建博客的过程。",
    author: "Tommy",
    profile: "https://github.com/zhuoCheng9248",
    lang: "zh-cn",
    timezone: "Asia/Shanghai",
  },
  posts: { perPage: 8, perIndex: 4 },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/zhuoCheng9248",
      linkTitle: "我的 GitHub 主页",
    },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?body=" },
  ],
});
