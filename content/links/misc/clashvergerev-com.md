---

name: clashvergerev
url: https://clashvergerev.com/
open:
tags: [网络安全, 实用资源]
logo: attachments/logos/clashvergerev-com.webp
description: clashvergerev 是 Clash Verge Rev 的中文文档站，介绍这款基于 Tauri、内置 Mihomo 内核的跨平台代理客户端，提供下载、安装、订阅导入、规则合并与排错教程。它面向 Windows、macOS、Linux 用户，适合需要配置代理与远程办公环境的用户查阅。
rss:
permalink:

---

## 从下载到上手

站点把新手指引拆成三步：先到下载页按系统选包（Windows 一般选 x64-setup.exe，苹果芯片选 aarch64.dmg），再按安装教程完成安装，最后在订阅页导入订阅链接并开启系统代理。macOS 首次打开需在终端执行一条授权命令，这些坑在常见问题里都有对应解法，照着做基本能一次成功。

## 配置增强与排错

Clash Verge Rev 只内置 Clash.Meta（Mihomo）内核，TUN、规则与脚本能力开箱即用。进阶用法是通过 Merge（YAML）和 Script（JavaScript）对订阅做无侵入增强，右键即可编辑合并；系统代理守卫会在异常退出时自动恢复网络，避免断网。升级后配置消失、TUN 授权失败等问题，文档也给出了具体处理步骤。
