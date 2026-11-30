---

name: Node.js
url: https://nodejs.org/
open:
tags: [开发文档]
logo: attachments/logos/nodejs-org.webp
description: Node.js 官网是其官方站点，提供 LTS 与 Current 版本下载、npm 说明、API 文档和学习教程。它让 JS 跑在服务端，擅长高并发 I/O 与前后端同构，适合 Web 后端、命令行与全栈开发者。
rss:
permalink:


---

## Node.js 官网是什么：下载版本与文档入口

nodejs.org 是 Node.js 的官方站点，提供 LTS 与 Current 两个版本的下载、npm 使用说明、完整 API 文档和入门教程。Node.js 让 JavaScript 脱离浏览器运行在服务端，基于事件驱动与非阻塞 I/O 模型，擅长处理高并发请求。

## LTS 与 Current 版本怎么选

官网同时提供 LTS（长期支持）和 Current（当前）两个下载选项。LTS 版本经过充分验证、维护周期长，适合生产环境和绝大多数用户；Current 版本包含最新特性，更新快但生命周期短，适合想尝鲜或测试新 API 的开发者。简单原则是：正式项目一律选 LTS，个人试验可以装 Current 体验。

## Node.js 为什么擅长高并发 I/O

Node.js 的核心优势来自事件循环与非阻塞 I/O。传统多线程服务器为每个连接分配线程，连接数一多内存和上下文切换开销就很大；Node.js 用单线程事件循环配合 libuv 线程池处理异步任务，I/O 操作发起后立即返回，完成后通过回调或 Promise 通知。

## npm 与包管理：Node.js 生态的核心

npm 是随 Node.js 一起安装的包管理器，也是世界上最大的软件注册表之一。通过 npm install 可以引入Express、React、TypeScript 等几乎所有前端与后端依赖，package.json 记录项目依赖与脚本，package-lock.json 锁定版本以保证安装一致性。

## Node.js API 文档与学习路径

官网的 Documentation 栏目提供从入门到进阶的完整资料：新手可以从"Getting Started"和官方指南入手，学会创建第一个 HTTP 服务器、理解模块系统；进阶则阅读 API Reference，查 fs、http、stream、events、crypto 等核心模块的细节。

## Node.js 适合哪些场景：后端、CLI 与全栈

Node.js 最典型的用途是 Web 后端与 API 服务，Express、Fastify、NestJS 等框架生态成熟；由于前端也用 JavaScript，前后端同构（SSR）和全栈开发时语言统一，复用代码更方便。命令行工具是另一大场景，npm 让脚手架、构建工具（如 webpack、vite 相关生态）的分发极其便捷。

## Node.js 使用中的注意事项

使用 Node.js 时要留意几件事：一是版本统一，团队和线上环境尽量锁定同一 LTS 版本，避免行为差异；二是依赖治理，定期更新并审计第三方包，防止供应链风险；三是错误处理，异步代码中的 Promise 一定要 catch，未处理的 rejection 可能导致进程异常。
