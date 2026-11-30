---

name: ccswitch
url: https://ccswitch.io/
open:
tags: [实用资源]
logo: attachments/logos/ccswitch-io.webp
description: CC Switch 是开源免费的 AI 编程工具供应商管理平台，用一个桌面应用统一管理 Claude Code、Codex、Gemini CLI 等 16 款工具的 API 配置。它内置 90 多种供应商预设、支持格式转换的本地路由与用量统计，适合多工具、多供应商切换的开发者。
rss:
permalink:

---

## 一个界面管十六个工具

CC Switch 解决的是 AI 编程工具的配置碎片化：Claude Code、Codex、OpenCode、Kimi Code 等各有各的配置文件，切换供应商要手改 JSON、TOML 或环境变量。它把这些集中到一个界面，内置 90 多个预设（含 AWS Bedrock、NVIDIA NIM 和社区中转），选一个填 Key 即可切换，且只改动相关字段。

## 路由、用量与安全

它的本地路由能在 Anthropic、OpenAI、Gemini 接口间自动转换，实现在 Claude Code 里用 GPT，并带熔断与故障转移，主供应商异常时自动切备用。用量统计按会话算 Token、缓存命中和成本，供应商卡片直接显示余额。基于 Tauri 2 构建，支持三平台，配置只存在本机，MIT 协议开源、代码可审计。
