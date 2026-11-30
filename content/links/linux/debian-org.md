---

name: Debian
url: https://www.debian.org/
open: new-tab
tags: [Linux, 服务器, 开源]
logo: attachments/logos/debian-org.webp
description: Debian 是志愿者维护的自由软件发行版，坚持社会契约与自由软件指导方针，以严谨的软件包政策著称。它提供 stable、testing、sid 三档版本与 apt 包管理，是 Ubuntu 的上游，适合重视自由与稳定的服务器及桌面用户。
rss:
permalink:


---

## Debian 是什么？自由软件与稳定性并重的发行版

Debian 是一个由全球志愿者维护的自由软件发行版，坚持《Debian 社会契约》与《Debian 自由软件指导方针》（DFSG），以严谨的软件包政策和稳定性著称。它是许多发行版的上游，其中最有名的就是 Ubuntu。

## Debian 的 stable、testing 与 sid 三档版本怎么选

Debian 的版本体系是其独特设计：stable（稳定版）经过大量测试，软件版本较旧但极其可靠，适合生产服务器；testing（测试版）汇集了即将进入下一稳定版的软件包，更新较快且相对稳定，适合愿意尝鲜的用户；sid（不稳定版）是开发分支，软件最新但风险最高，主要面向开发者和贡献者。

## Debian 的自由软件原则意味着什么

Debian 对自由的坚持不是口号，而是写入社会契约的具体政策：默认系统只包含符合 DFSG 的自由软件，固件、专有驱动等非自由组件被单独放在 non-free 仓库中，用户可按需启用。这种立场带来两个结果：一是系统构成透明、可审计，避免闭源组件带来的隐私与合规问题；二是某些硬件（如部分无线网卡、显卡）装上 Debian 后需要手动添加非自由固件才能正常工作。

## apt 与 dpkg：Debian 的包管理怎么工作

Debian 使用 dpkg 作为底层包管理工具，apt 系列命令（apt-get、apt）作为上层前端，负责从仓库获取并解决依赖。常用操作包括 apt update 更新索引、apt install 安装、apt upgrade 升级、apt remove 卸载。

## Debian 为什么是 Ubuntu 的上游

Ubuntu 基于 Debian 的 testing/sid 分支构建，继承其包管理系统和大量基础软件包，再加入自己的桌面体验、发布周期与商业支持。这种关系意味着 Debian 的稳定性与自由原则间接影响了 Ubuntu 生态；许多在 Ubuntu 上验证过的经验可以回溯到 Debian 文档。

## 哪些场景适合选择 Debian

Debian 最大的优势在于稳定与可预测，因此非常适合服务器场景：Web 服务、邮件服务器、数据库和各类基础设施都能长期稳定运行，加上漫长的支持周期和轻量资源占用，在 VPS 和云主机上尤其常见。桌面方面，Debian 提供 GNOME、KDE、Xfce 等多种版本，适合喜欢纯净环境、不追新的用户。

## 使用 Debian 的注意事项

使用 Debian 时，首先要根据需求选对版本分支，生产环境基本应锁定 stable，并在升级大版本前阅读官方发行说明。其次，默认仓库不含非自由固件，安装前最好确认硬件是否需要额外固件包，特别是无线网卡和某些显卡。第三，stable 的软件版本较旧，若需要新版应用，可评估 backports 仓库或容器方式，而非盲目切换到 testing/sid。
