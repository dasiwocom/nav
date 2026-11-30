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

## CC Switch 是什么：AI 编程工具供应商管理平台

CC Switch 是开源免费的 AI 编程工具供应商管理平台，用一个桌面应用统一管理 Claude Code、Codex、Gemini CLI 等 16 款工具的 API 配置。它内置 90 多种供应商预设、支持格式转换的本地路由与用量统计，基于 Tauri 构建、跨平台且 MIT 开源。对同时使用多款 AI 编程工具、需要频繁切换供应商的开发者来说，它是省心又高效的配置中枢。它把过去散落在多个配置文件里的设置集中到一处，切换成本大幅降低。

## CC Switch 支持哪些 AI 编程工具

在侧栏就能切换 16 款工具，包括 Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、OpenCode、OpenClaw、Copilot CLI 与 WorkBuddy 等。每款工具各自维护配置，切换供应商时只改动需要改的字段，其余设置原样保留。这种设计避免了手动编辑多个配置文件的繁琐，也让多工具并行的开发者能集中管理。工具之间彼此独立，切换一个不会影响其他工具的使用状态。

## CC Switch 的 90+ 供应商预设怎么用

CC Switch 内置 90 多种供应商预设，涵盖官方服务、AWS Bedrock、NVIDIA NIM 与各类社区中转服务。用户选一个预设、填入自己的 API Key 即可一键切换，不必再手改 JSON、TOML 或 .env 文件。切换前会自动备份原有配置，解析失败时停止写入，避免把配置写坏。对常试用不同模型服务的开发者，这大大降低了试错成本。预设会随社区更新补充，遇到新服务可直接从列表中选择。

## CC Switch 的本地路由与格式转换

CC Switch 提供直连、路由、聚合三种模式。直连模式下工具像手动配置一样直接请求供应商，不经过中间服务；需要跨模型调用时开启本地路由，它能自动转换 Anthropic、OpenAI、Gemini 的接口格式，让你在 Claude Code 里用 GPT、在 Codex 里用 Claude。熔断器与故障转移队列会在主供应商异常时自动切换到备用。路由按需开启，日常直连不会引入额外延迟或中间环节。

## CC Switch 的用量统计与会话管理

CC Switch 能从会话记录中统计 Token 消耗、缓存命中与成本，支持按日期筛选和自定义模型价格，不开本地路由也能用。供应商卡片与托盘会显示订阅额度和余额，花销一目了然。它还集中管理 MCP、Skills 与提示词，添加一次即可按工具勾选同步，并支持浏览各工具的会话历史、复制恢复命令。成本统计按模型细分，方便对比不同供应商的性价比。

## CC Switch 适合谁用：隐私与安全

CC Switch 适合多工具、多供应商切换的开发者，以及需要控制 API 成本的小团队。它遵循低侵入与合规原则：配置写进各工具官方文件，不修改客户端、不注入代码、不装 shell hook；配置与 API Key 只存本机，云同步仅上传到用户自己配置的 WebDAV 或 S3。停用或卸载后工具照常可用，隐私可控是其重要优势。卸载前可导出配置，未来重装时能快速恢复熟悉的工作环境。
