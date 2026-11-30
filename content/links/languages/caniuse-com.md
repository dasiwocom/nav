---

name: caniuse
url: https://caniuse.com/
open:
tags: [前端开发, 开发文档]
logo: attachments/logos/caniuse-com.webp
description: Can I use 是查询浏览器兼容性的权威在线工具，覆盖 HTML、CSS、JavaScript 特性在各版本浏览器的支持度，提供全球使用数据与兼容表格，帮助前端判断特性能否安全上线。适合前端工程师与 UI 设计者。
rss:
permalink:


---

## caniuse 是什么？前端为什么离不开浏览器兼容性查询

caniuse 是查询浏览器兼容性的权威在线工具，覆盖 HTML、CSS、JavaScript 各特性在主流浏览器各版本的支持情况。前端开发中"这个特性能不能上线"是几乎每天都会遇到的问题，caniuse 用一张表把 Chrome、Firefox、Safari、Edge 以及移动端浏览器的支持度摆在一起，让开发者不必逐个开浏览器验证。

## caniuse 的兼容性表格与全球使用率怎么看

打开 caniuse，在搜索框输入特性名（如 flexbox、css-grid、aspect-ratio），结果页会给出彩色方块表格。绿色代表完全支持，红色代表不支持，黄绿色表示部分支持或需要前缀，灰色则是数据未知。每个特性还能查看"全球使用率"（Usage Data），按浏览器版本统计真实网民占比，帮助量化兼容性成本。

## 用 caniuse 查 CSS 与 JavaScript 特性的实战例子

举一个具体场景：团队准备把布局从浮动改成 CSS Grid，但产品仍需兼容一部分旧版 Safari。在 caniuse 搜索 css-grid，会看到 Safari 10.1 之前仅部分支持，结合使用率数据就能判断影响面，再决定是加 @supports 降级还是推迟上线。

## caniuse 的 Polyfill 与资源链接怎么用

每个特性详情页下方通常附带 Resources 区块，列出规范文档、MDN 参考、polyfill 方案和相关文章。当 caniuse 显示某浏览器不支持时，这一步尤其有用：可以直接找到对应的填充库（如 core-js、picturefill）或渐进增强写法。

## caniuse 与 MDN 浏览器兼容表的区别

很多开发者会同时用到 caniuse 和 MDN 的兼容性数据。两者都标注支持度，但侧重不同：MDN 的表格紧贴具体 API 文档，适合边查文档边确认；caniuse 更像一个独立的特性数据库，强项是全球使用率统计、历史版本对比和按特性横向检索。

## 哪些人最该把 caniuse 加入收藏夹

caniuse 的核心用户是前端工程师、UI 设计者和前端架构师。设计师想用 backdrop-filter 做毛玻璃效果时，可以先看 caniuse 判断用户能否看到；前端负责人在制定"支持最近两个大版本"的策略时，可以用它量化覆盖人群；做跨端或混合应用开发的团队，则需要核对 WebView 内核版本对应的支持情况。

## 用 caniuse 做兼容性决策时的注意事项

需要注意的是，caniuse 的数据由社区维护，更新存在一定滞后，最新浏览器刚发布的新特性可能还没来得及标注。它的使用率统计反映全球样本，未必等于你的用户群，国内环境还需结合自己的埋点数据判断。另外，"支持"不等于"体验一致"，同一特性在不同引擎上的细节可能有差异。
