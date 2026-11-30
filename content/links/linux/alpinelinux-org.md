---

name: Alpine Linux
url: https://alpinelinux.org/
open:
tags: [Linux, 系统软件]
logo: attachments/logos/alpinelinux-org.svg
description: Alpine Linux 是基于 musl libc 与 BusyBox 的轻量安全发行版，基础镜像数 MB，采用只读根文件系统和 APK 包管理。因体积小、攻击面低，它是 Docker 容器和嵌入式设备的热门选择，适合追求精简的运维与开发者。
rss:
permalink:

---

## 轻量的代价与取舍

Alpine 用 musl libc 替代 glibc、用 BusyBox 整合常用命令，把基础系统压到几 MB，容器镜像也远小于 Debian 系。代价是与 glibc 生态存在兼容性差异，部分预编译二进制、DNS 解析行为和字体渲染与主流发行版不同，迁移时需测试验证。

## 安全设计

默认以只读根文件系统（tmpfs）运行，系统重启后回到初始状态，减少持久化篡改风险；包管理用 apk，工具精简、依赖清晰。官网提供强化内核与相关安全选项，适合对安全基线要求高的场景。

## 典型用途

Alpine 常作为 Docker 官方镜像的基础层，用来构建极小容器；也活跃于路由器、防火墙和嵌入式设备。官网文档覆盖从 U 盘启动安装到 APK 使用、从容器调优到 init 系统，是运维做最小化部署时的实用参考。
