---

name: Flathub
url: https://flathub.org/
open:
tags: [应用下载]
logo: attachments/logos/flathub-org.svg
description: Flathub 是 Linux 桌面最活跃的 Flatpak 应用仓库，汇集 GIMP、VS Code 等应用。应用以沙盒运行、权限可控，依赖由统一运行时提供，一次安装即可在 Fedora、Ubuntu、Arch 上使用。
rss:
permalink:

---

## Linux 桌面的统一应用仓库

Flathub 是 Flatpak 生态中最活跃的远程仓库，收录 GIMP、Blender、Spotify、VS Code 等桌面应用。应用以沙盒运行，权限按需授予，运行时依赖由 Flatpak 统一提供，因此 Fedora、Ubuntu、Arch 用户拿到的往往是同一个版本，不必等发行版自行打包。

## 安装与权限管理要点

装好 flatpak 并添加 Flathub 源后，用 flatpak search 查找、flatpak install 安装。首次运行应用会弹出权限请求，按需求放行摄像头、麦克风或文件系统访问。更新用 flatpak update 一条命令完成，需要时用 flatpak list 查版本再回退。
