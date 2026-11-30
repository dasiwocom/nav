---

name: Neovim
url: https://neovim.io/
open:
tags: [代码编辑]
logo: attachments/logos/neovim-io.webp
description: Neovim 是 Vim 的现代化分支，用 Lua 编写配置、支持异步任务与内置 LSP 客户端，可配合 Treesitter 做精准语法高亮，并能嵌入终端浮动窗口构建轻量 IDE，适合喜欢键盘流、追求高度可定制的开发者与运维人员。
rss:
permalink:

---

## 从 Vim 演进而来

Neovim 在保留 Vim 模态编辑和快捷键肌肉记忆的同时，重构了架构：配置改用 Lua，支持异步 job 和远程插件（RPC），让插件不再阻塞编辑。它默认带 LSP 客户端，配合补全框架可实现代码跳转、诊断和自动补全，无需依赖庞大的图形界面就能获得现代编辑体验。

## Treesitter 与现代化体验

借助 Treesitter 的增量语法解析，Neovim 能做比正则更准确的语法高亮、折叠和代码选择，浮点窗口还能显示文档、终端和诊断信息。通过 lazy.nvim 管理插件，用户可以按需组装出接近 IDE 的编辑环境，同时保持极快的启动速度。

## 适合谁与学习曲线

Neovim 延续了 Vim 陡峭的学习曲线：要习惯正常模式、命令和快捷键组合，但一旦熟练，双手不离键盘的编辑效率很高。它适合终端重度用户、服务器运维和希望深度定制工具链的开发者；新手可先从 kickstart.nvim 等配置模板入门。
