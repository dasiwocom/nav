---

name: UTM
url: https://mac.getutm.app/zh/
open:
tags: [虚拟机]
logo: attachments/logos/mac-getutm-app.webp
description: 开源虚拟机 UTM 基于 QEMU 开发，能在 Intel 与 Apple Silicon 芯片的 Mac 上运行 Windows、Linux 等多种系统，安装只需下载镜像创建实例，支持快照回退与共享文件夹，开发者测试多系统、临时跑 Windows 软件用它就够了，全程不花钱。
rss:
permalink:


---


## UTM 怎么用：在 Mac 上安装 Windows 或 Linux 虚拟机
官网下载安装包后新建虚拟机，选虚拟化或模拟两种模式，指定系统镜像 ISO，分配 CPU 核数、内存和磁盘大小即可开机安装，第一次用建议从社区模板起步，省去分区和驱动折腾。装 Windows 时建议勾选 SPICE 工具，装完分辨率、剪贴板共享和文件夹互通才正常。快照功能可以保存系统状态，折腾坏了一键回退。

## UTM 免费吗：官网版和 App Store 版差在哪
官网版本完全免费开源，App Store 上架版本收费，价格十几美元，功能一致，付费相当于给开发者的赞助，买不买不影响使用，开源协议友好，公司内部部署也没有授权顾虑。iOS 端另有免费的 UTM SE，可在 iPad 上模拟老系统，速度慢，属于尝鲜用途，开发者靠赞助和付费版维持更新，长期维护不用太担心。macOS 大版本发布后偶尔要等它适配，生产机上别急着升级系统。

## M 系列芯片能跑 x86 系统吗：虚拟化与模拟的区别
Apple Silicon 上走虚拟化模式只能运行 ARM 架构系统，如 ARM 版 Linux 和 Windows on ARM，速度接近原生，跑 ARM 版记得选对架构的镜像，动手前先用系统信息确认自己芯片架构，选错模式开不了机；Intel 芯片的 Mac 反过来，虚拟化跑传统 x86 系统很顺。要模拟其他架构得用模拟模式，纯软件翻译，性能大幅缩水，装老系统怀旧可以，日常干活不现实，渲染类任务差距尤其明显。

## UTM 和 Parallels Desktop 对比选哪个
Parallels 商业收费但体验成熟，对 Windows ARM 有驱动级适配，图形性能好，订阅价格逐年上涨也让一些人犹豫；UTM 免费，功能覆盖广，先拿它跑 Linux 门槛为零。UTM 的弱点是没有显卡加速，Windows 客户机界面靠软件渲染，动画卡顿明显，图形工作流差异最大。预算敏感、以 Linux 为主的用户选 UTM，经常跑 Windows 重度软件则 Parallels 更省心。

## UTM 都能装哪些系统
主流选择是 Debian、Ubuntu、Arch 等 ARM Linux 发行版，也支持 FreeBSD、老版 macOS 客户机等偏门玩法，DOS、Windows 98 这类复古系统也能模拟，玩家社区有现成配置包。镜像从发行版官网或微软评估渠道拿，别下来历不明的精简包。

## SPICE 工具和 USB 直通怎么用
装好系统后挂载 SPICE 客户端工具，Windows 里就能调分辨率、共享剪贴板、拖拽文件，体验接近商业软件；USB 菜单里勾选设备即可把 U 盘、加密狗直通给虚拟机，Mac 本机会同时释放该设备。声音、摄像头这类外设兼容性一般，开视频会议别指望太多。

## 用 UTM 有哪些要注意的坑
Windows on ARM 无显卡加速是最大短板；大内存虚拟机记得留足宿主机余量，磁盘建议动态分配，别一开始给满；经常用的虚拟机固定好 CPU 和内存参数，避免和宿主机抢资源；USB 直通、网络桥接等高级功能设置项藏在驱动器配置里，改之前先拍快照。
