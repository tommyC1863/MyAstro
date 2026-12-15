# Tommy 的博客

基于 [AstroPaper 7.2.1](https://github.com/satnaing/astro-paper) 和 Astro 7 的中文静态博客。主题的 MIT 许可见 [LICENSE-AstroPaper](./LICENSE-AstroPaper)。

## 本地开发

使用受 Astro 7 支持的 Node.js 版本（至少 22.23.4）。在项目根目录执行以下命令。

```sh
npm ci
npm run dev
```

Windows PowerShell 如果禁用脚本，可用 `npm.cmd` 代替 `npm`。已安装依赖的工作目录直接运行 `npm.cmd run dev` 即可。

- `npm run check` 检查 Astro 和 TypeScript。
- `npm run lint` 运行 ESLint。
- `npm run build` 生成静态站点、RSS、站点地图和 Pagefind 索引。
- `npm run preview` 预览构建好的站点。

开发模式下的搜索使用上次构建的索引。增加、修改或删除文章后，重新构建即可刷新搜索结果。

## 写文章

在 `src/content/posts/` 下新建 Markdown 或 MDX 文件。比如 `hello.md` 对应 `/posts/hello/`。

```markdown
---
title: 我的新文章
pubDatetime: 2026-12-15
description: 这篇文章的简短介绍。
tags: ["Astro", "随笔"]
draft: true
---

从这里开始写正文。标题和日期会由主题自动显示。
```

发布时删除 `draft: true` 或改为 `false`。用 `featured: true` 将文章放入首页精选。未指定 `ogImage` 时，构建会使用本地中文字体生成分享图。

## 站点设置

- [astro-paper.config.ts](./astro-paper.config.ts) 管理站名、作者、时区和社交链接。
- [src/pages/index.astro](./src/pages/index.astro) 包含首页介绍。
- [src/content/pages/about.md](./src/content/pages/about.md) 是关于页。
- [src/i18n/lang/zh-cn.ts](./src/i18n/lang/zh-cn.ts) 和 [src/styles/theme.css](./src/styles/theme.css) 管理中文文案和主题色。
- 旧地址 `/blog/` 重定向到 `/posts/`。

正式部署到域名根目录前，在构建环境设置 `SITE_URL` 为完整站点地址（含协议），以便生成正确的 RSS、站点地图和规范链接。未设置时使用本地地址 `http://127.0.0.1:4321/`。构建命令为 `npm run build`，发布目录为 `dist/`。
