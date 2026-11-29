# linkssg

面向链接收藏的静态站点。首页在横幅中提供搜索，下方展示链接卡片。宽屏每行六张，窄屏自动减列。

## 运行

需要 Node.js 18 或更高版本。在项目目录运行：

```powershell
npm ci
npm run build
npm run preview
```

浏览器打开 http://127.0.0.1:4173/。编辑内容后重新执行 `npm run build`，刷新页面即可。发布时把 `dist/` 上传到静态托管的站点根目录。

## 编辑收藏

每条链接对应一个 Markdown 文件。把文件放进 `content/links/<分类 ID>/`，移动文件即可换分类。在 `content/categories.yml` 中维护分类的显示名和顺序。

```yaml
---
name: Can I Use
url: https://caniuse.com/
tags: [CSS, 浏览器兼容性]
description: 查询 Web 特性在各浏览器中的支持情况。
---
```

| 属性 | 用途 |
| --- | --- |
| `name` | 必填，链接名称 |
| `url` | 必填，HTTP 或 HTTPS 网址 |
| `open` | 可选，默认同标签页，可设为 `new-tab` |
| `tags` | 可选，标签列表 |
| `logo` | 可选，网络图片 URL 或站内路径。把本地图片放在 `public/logos/`，例如填写 `/logos/site.svg` |
| `description` | 可选，纯文本介绍。卡片上的简短描述 |
| `rss` | 可选，HTTP 或 HTTPS 订阅地址 |
| `permalink` | 可选，以 `/` 开头的站内详情路径，路径段使用小写字母、数字和连字符 |

属性都写在两条 `---` 之间，详细介绍写在第二条分隔线之后的 Markdown 正文里，可以使用标题、列表和链接。正文也可以留空。默认详情路径由分类 ID 和文件名决定，例如 `/web-dev/caniuse-com/`。指定 `permalink: /caniuse-com/` 后，详情页就使用该地址。构建时会检查路径冲突。

点击卡片进入详情页，点击右上角箭头访问外部网站。分类和标签可以点击筛选。搜索支持名称、网址、摘要、正文和标签。博客示例使用演示地址，可直接替换为自己的收藏。

## 站点设置与插图

在根目录的 `site.yml` 里修改 `name`（站点名称）、`homeTitle`（首页标题）和 `description`（站点简介），然后重新构建。

把正文插图放入 `public/images/`。例如图片文件为 `public/images/caniuse/compatibility.webp`，在 Markdown 正文里写 `![浏览器兼容性表](/images/caniuse/compatibility.webp)`。网站 Logo 可继续放在 `public/logos/`。

## GitHub Pages

推送到 `v5` 后，GitHub Actions 会执行构建并部署 `dist/`。仓库的 Pages 来源使用 GitHub Actions。工作流会读取 Pages 的子路径，因此资源和文章链接可以在项目地址或自定义域名下使用。
