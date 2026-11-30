---

name: quartz
url: https://quartz.jzhao.xyz/
open:
tags: [静态建站, 实用资源]
logo: attachments/logos/quartz-jzhao-xyz.webp
description: Quartz 是一款把 Markdown 变成网站的开源静态站点生成器，与 Obsidian 深度兼容，原生支持双向链接、嵌入、反向链接和关系图谱，自带全文搜索和 SPA 路由，适合想把笔记或数字花园发布上网的 Obsidian 用户。
rss:
permalink:

---

## 为笔记公开而生

Quartz 直接读取 Obsidian 库中的 Markdown，双向链接、嵌入和反向链接都能保留，关系图谱也能在网页端重现，省去手动改链接的麻烦。它还内置全文搜索、代码高亮、LaTeX 公式与悬停预览，静态输出配合 SPA 路由让页面切换极快。

## 部署与定制路径

使用前需要 Node 22 与 npm 10，可用 GitHub 模板一键建仓，用 npx quartz create 初始化、npx quartz sync 推送。主题通过 JSX 组件和插件系统调整，可部署到 GitHub Pages 或 Cloudflare 等平台，适合爱动手的笔记博主。
