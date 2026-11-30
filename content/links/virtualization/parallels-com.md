---

name: Parallels Desktop
url: https://www.parallels.cn/pd/
open:
tags: [虚拟机]
logo: attachments/logos/parallels-com.webp
description: 在 Mac 上运行 Windows 的主流虚拟机软件，无需重启即可切换双系统，完整支持 Apple Silicon 芯片运行 ARM 版 Windows 11，配合 Coherence 模式可将两套系统界面融为一体，适合需要在 macOS 里使用 Windows 专属软件、玩老游戏或做开发测试的 Mac 用户。
rss:
permalink:


---


## Parallels Desktop 怎么安装 Windows 11

在官网下载安装包后拖入应用程序文件夹，启动软件选择「安装 Windows」，它会自动从微软服务器拉取对应的 Windows 11 镜像，全程不用手动分区或配置引导，十几分钟就能进入系统桌面。M 系列芯片的 Mac 会自动安装 ARM 版 Windows 11，老款 Intel 机型则装 x64 版本，软件会自行判断，新手几乎零门槛。安装前把磁盘留足，虚拟机镜像加上系统更新至少要预留 60GB。

## Apple Silicon 芯片的 Mac 能用 Parallels 吗

可以，而且是目前体验最好的方案。M1 之后的芯片跑 ARM 版 Windows 11，借助芯片原生性能，日常办公软件响应速度接近原生应用。不过 ARM 版 Windows 无法直接安装传统 x86 应用，只能靠系统自带的模拟层运行，部分老软件和驱动类程序会兼容失败。系统自带模拟层对常见办公软件覆盖不错，浏览器、Office 基本无感。购买前先确认自己依赖的 Windows 软件有没有 ARM 版本、能否模拟运行。

## Parallels Desktop 和 VMware Fusion 哪个更好

两者都支持 Apple Silicon，定位有差异。Parallels 商业化程度高，图形性能调校更好，游戏表现明显占优，Coherence 融合模式能把 Windows 窗口直接混在 macOS 桌面里，几乎忘记虚拟机的存在；VMware Fusion 个人使用已免费，适合预算为零、只偶尔跑测试环境的用户。追求流畅体验选 Parallels，偶尔用用选 Fusion 也不亏。两边支持直接迁移旧虚拟机，之前在 VMware 里建好的系统能整个搬过来，不用重装。

## Parallels Desktop 收费吗，版本怎么区分

软件采用订阅加买断双轨制：标准版按年订阅，覆盖普通用户的需求；Pro 版面向开发者，CPU 和内存分配上限更高，支持嵌套虚拟化、命令行批量管理等高级特性。新用户通常有 14 天全功能试用，到期后不付费虚拟机就无法启动。建议先试用再决定，注意续费价格与首年优惠价可能不同，按年付一般比按月付划算。教育邮箱能申请学生折扣，价格差不多减半，写论文需要 Windows 环境的同学值得一试。

## 在 Mac 上用虚拟机玩游戏流畅吗

取决于游戏类型。ARM 版 Windows 支持主流图形接口，网游和年代稍早的单机大作表现不错，对硬件要求不高的游戏基本能玩；大型 3A 游戏帧数会明显下滑，硬核玩家不如直接备一台 Windows 主机。想要更好的帧数，可以在虚拟机设置里把内存给到 8GB 以上、分配更多 CPU 核心，并关掉不必要的后台同步。手柄插上就能被虚拟机里的 Windows 识别，模拟器玩家体验也不错。

## 哪些场景真的需要装 Parallels

典型需求包括：网银 U 盾、财税软件、政务申报系统等只有 Windows 版的工具；需要 Visual Studio 完整版、SQL Server 的开发测试；偶尔运行公司内部的 Windows 客户端。如果只是想跑个别软件，先查一下有没有 macOS 版或网页版，很多场景其实用不着装整个虚拟机。维护老项目跑 IE 测兼容也是常见用途，快照功能能把环境冻结存档，用完还原。
