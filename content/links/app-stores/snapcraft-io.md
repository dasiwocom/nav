---

name: Snapcraft
url: https://snapcraft.io/
open:
tags: [应用下载]
logo: attachments/logos/snapcraft-io.webp
description: Snapcraft 是 Canonical 推出的 Linux 应用打包与分发平台，snap 包自带依赖、可跨 Ubuntu 等发行版安装。它提供沙盒隔离、接口权限和按通道管理的自动更新，让开发者一次构建多端发布，用户则获得版本回滚能力。
rss:
permalink:

---

## snap 包的跨发行版思路

Snapcraft 是 Canonical 围绕 snap 格式搭建的打包与分发平台。snap 把应用与依赖一起封装，可安装到 Ubuntu、Debian、Fedora 等发行版，并借助 confinement 沙盒限制权限。对开发者来说，一次构建即可覆盖多个发行版，省去逐发行版适配的麻烦。

## 通道、接口与日常操作

snap 用 stable、candidate、beta、edge 四个通道管理版本，可切换尝鲜或回退。接口机制让应用受控访问摄像头、网络和家目录，snap connections 可查看授权。安装、更新、回滚用 snap install、snap refresh、snap revert 命令即可。
