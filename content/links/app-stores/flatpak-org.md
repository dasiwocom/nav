---

name: Flatpak
url: https://flatpak.org/
open:
tags: [应用下载]
logo: attachments/logos/flatpak-org.webp
description: Flatpak 是一套 Linux 桌面应用沙盒与分发框架，让应用自带运行时依赖、与系统发行版解耦。权限按应用精细授予，同一软件可在不同发行版上以相同版本运行，降低跨发行版打包与维护成本，面向 Linux 桌面用户和应用开发者。
rss:
permalink:

---

## 沙盒与运行时如何工作

Flatpak 把应用连同所需库一起打包，依靠统一的运行时避免与系统依赖冲突。每个应用运行在沙盒中，只能访问被明确授权的文件、设备和网络接口。这种设计让同一软件包能在多种 Linux 发行版上跑出一致效果，也降低了开发者为不同发行版重复打包的负担。

## 常用命令与远程仓库

常用命令：flatpak remote-add 添加仓库，flatpak search 搜索，flatpak install 与 remove 安装卸载，flatpak update 统一升级。权限可用 flatpak override 细调。它面向桌面 Linux，另有 Snap 可选。
