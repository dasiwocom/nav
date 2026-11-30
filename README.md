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

每条链接对应一个 Markdown 文件。把文件放进 `content/links/<分类 ID>/`，移动文件即可换分类。在根目录 `site.yml` 的 `categories` 中维护分类的显示名和顺序。

新增链接时复制 `content/templates/link.md`，保留全部八个属性。文件名使用网址的域名，去掉开头的 `www.`，将点换成连字符，例如 `cloud.tencent.com` 保存为 `cloud-tencent-com.md`。

```yaml
---
name: Can I Use
url: https://caniuse.com/
open:
tags: [CSS, 浏览器兼容性]
logo:
description: 查询 Web 特性在各浏览器中的支持情况。
rss:
permalink:
---
```

| 属性 | 用途 |
| --- | --- |
| `name` | 必填，链接名称 |
| `url` | 必填，HTTP 或 HTTPS 网址 |
| `open` | 可选，默认同标签页，可设为 `new-tab` |
| `tags` | 可选，标签列表 |
| `logo` | 可选，网络图片 URL、站内路径或库内附件路径，例如 `attachments/logos/site.webp` |
| `description` | 可选，纯文本介绍。卡片上的简短描述 |
| `rss` | 可选，HTTP 或 HTTPS 订阅地址 |
| `permalink` | 可选，以 `/` 开头的站内详情路径，路径段使用小写字母、数字和连字符 |

字段值可以留空。缺少 `name` 或 `url` 的文件作为草稿，构建时跳过。已有链接重命名时，可用 `permalink` 保留原地址。

属性都写在两条 `---` 之间，详细介绍写在第二条分隔线之后的 Markdown 正文里，可以使用标题、列表和链接。正文也可以留空。默认详情路径由文件名决定，例如 `caniuse-com.md` 对应 `/caniuse-com/`。可用 `permalink` 覆盖默认地址。构建时会检查路径冲突。

点击卡片进入详情页，点击卡片右下角的外链图标访问外部网站。分类和标签可以点击筛选。搜索支持名称、网址、摘要、正文和标签。

## 站点设置与插图

在根目录的 `site.yml` 里修改 `name`（站点名称）、`homeTitle`（首页标题）和 `description`（站点简介），然后重新构建。

用 Obsidian 把项目的 `content/` 打开为库。把 Obsidian 的模板文件夹设为 `templates`，新附件位置设为 `attachments`。

- `content/links/` 存放要发布的 Markdown。
- `content/templates/` 存放链接模板，构建时不会发布。
- `content/attachments/` 存放编辑时使用的链接 Logo 和文章插图。
- `public/images/` 存放站点横幅等界面资源，组件图标放在 `public/images/lucide/`。

例如把插图存为 `content/attachments/截图.webp`，正文可用 Obsidian 写法 `![[截图.webp]]`，也可用 Markdown 相对路径 `![截图](../../attachments/截图.webp)`。子目录中的图片可以写 `![[attachments/子目录/截图.webp]]`。链接 Logo 使用 frontmatter，例如 `logo: attachments/logos/site.webp`。构建后这些附件从 `/attachments/` 提供。

## GitHub Pages

推送到 `main` 后，GitHub Actions 会执行构建并部署 `dist/`。仓库的 Pages 来源使用 GitHub Actions。工作流会读取 Pages 的子路径，因此资源和文章链接可以在项目地址或自定义域名下使用。
