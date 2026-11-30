---

name: Arch Linux
url: https://archlinux.org/
open: new-tab
tags: [Linux, 滚动发行, ArchWiki]
logo: attachments/logos/archlinux-org.webp
description: Arch Linux 是坚持简洁与滚动更新的 Linux 发行版，采用 pacman 与 AUR 用户仓库，配有详尽的 ArchWiki。它面向愿意动手配置的高级用户，滚动发布让软件保持较新，适合喜欢定制与深度理解系统的玩家。
rss:
permalink:

---

## 滚动更新与 pacman

Arch 没有传统的大版本升级，系统通过 pacman 持续滚动更新，内核、驱动与应用保持较新状态。日常维护常用 pacman -Syu 同步并升级整个系统；官方提醒更新前查看首页新闻，避免部分需要手动干预的情况导致更新失败。

## AUR 的力量与风险

Arch User Repository（AUR）由用户提交 PKGBUILD 脚本，几乎能找到任何软件，是 Arch 生态最具特色的部分。但 AUR 包未经官方审核，安装前应阅读 PKGBUILD 源码与投票评论；makepkg 从源码构建也要求本地具备编译工具链。

## ArchWiki 的价值

很多人把 ArchWiki 当通用 Linux 技术百科：从 NetworkManager、btrfs 快照到 KDE 配置、内核参数，文档更新快、细节丰富，即使不用 Arch 也常被引用。官网强调 KISS 原则与用户自主配置，适合愿意读文档、享受掌控系统的用户。
