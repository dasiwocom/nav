---

name: ReactOS
url: https://reactos.org/
open:
tags: [系统软件]
logo: attachments/logos/reactos-org.webp
description: ReactOS 是开源的 Windows 兼容系统，目标是从零重写 Windows NT 架构，让应用与驱动无需虚拟机即可原生运行。它采用 GPL 许可证并借鉴 Wine 部分代码，尚处 alpha 阶段，适合技术爱好者研究兼容性与测试。
rss:
permalink:


---

## ReactOS 是什么？从零重写的开源 Windows 兼容系统

ReactOS 是一个开源的 Windows 兼容操作系统，目标是从零重写 Windows NT 架构，让应用程序与驱动无需虚拟机即可原生运行。它采用 GPL 许可证，并借鉴了 Wine 项目的部分代码，目前仍处于 alpha 开发阶段。

## ReactOS 与 Wine 有什么区别

很多人会混淆两者。Wine 是运行在 Linux 等系统上的兼容层，把 Windows API 调用翻译成宿主系统的调用，程序仍运行在 Linux 内核之上；ReactOS 则目标是完整的操作系统，包含自己的内核、驱动模型和系统组件，让 Windows 程序直接运行在这个内核上。

## ReactOS 为什么还在 alpha 阶段

Windows NT 架构极其庞大，内核、驱动模型、系统 DLL、图形子系统和大量 API 的细节都需要重新实现并验证，工作量以人年计。ReactOS 由志愿者和少量贡献者推动，进展相对缓慢，目前更接近技术验证与爱好者项目，尚未达到日常桌面系统的成熟度。

## ReactOS 能运行哪些软件

由于目标是 Windows 兼容，ReactOS 在理想情况下可以运行大量 Win32 应用程序。社区会测试并维护一份兼容性列表，标注哪些软件可以正常运行、哪些存在问题。一些轻量工具、经典游戏和简单应用表现较好，而依赖复杂驱动、现代图形 API 或深度系统集成的软件往往问题较多。

## ReactOS 适合谁：爱好者与研究者

ReactOS 适合操作系统技术爱好者、研究 Windows 架构与兼容技术的学生和开发者，以及喜欢折腾复古计算体验的玩家。它适合用于学习、实验和技术研究：你可以在虚拟机中观察一个 NT 风格系统如何从零构建，也可以通过阅读源码理解内核与 API 的实现。

## ReactOS 与其他系统的对比

与 Linux 相比，ReactOS 追求的是 Windows 兼容而非 Unix 传统，技术路线完全不同；与 Wine 相比，它更底层、更完整，但也更不成熟；与商业 Windows 相比，它是自由软件、代码透明，但功能与稳定性差距巨大。还有一种相关方案是在虚拟机中运行 Windows，相比之下更稳定但受许可限制。

## 使用 ReactOS 的注意事项

由于处于 alpha 阶段，务必在虚拟机或备用机器上安装体验，不要在存有重要数据的主力机上部署。安装前备份数据，并确保虚拟化环境（如 VirtualBox、QEMU）的配置符合官方建议。遇到问题时，reactos.org 的文档、论坛和 bug 跟踪系统是主要求助渠道，提交问题时应提供详细的环境与复现步骤。
