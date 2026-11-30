---

name: Zed
url: https://zed.dev/
open:
tags: [代码编辑]
logo: attachments/logos/zed-dev.webp
description: Zed 是用 Rust 编写的高性能开源代码编辑器，强调速度与多人实时协作，支持 LSP、原生 Git、内置调试器、模态编辑和 GPU 加速渲染，并提供 AI Agent 集成与协作会话，适合追求极致响应和团队协作的开发者。
rss:
permalink:

---

## Rust 打造的速度优势

Zed 从底层用 Rust 编写，并自研了 GPU 加速的 UI 框架 GPUI，界面渲染和文件操作都非常流畅。它内置 Tree-sitter 做增量语法解析，语法高亮、括号匹配和大纲更新及时；即使打开大型项目，输入与跳转也能保持低延迟响应。

## 协作与 Git 一体化

Zed 的卖点之一是实时协作：多人可以加入同一会话，像在线文档一样共同编辑、跟随光标讨论。Git 支持是一等公民，暂存、提交、推送、查看 diff 都能在编辑器内完成；此外还有内置终端、REPL、调试器和 Dev Containers 支持。

## 生态与适用人群

Zed 兼容 LSP，可为多数语言提供补全与诊断，并支持模态编辑和文本对象，照顾 Vim 用户习惯。它维护了 Agent Client Protocol 等开放技术，便于接入 AI Agent。目前支持 macOS、Linux 和 Windows，并提供命令行入口，适合看重响应速度和协作体验的团队。
