---

name: AlmaLinux
url: https://almalinux.org/
open:
tags: [Linux, 系统软件]
logo: attachments/logos/almalinux-org.webp
description: AlmaLinux 是社区拥有、永久免费的企业级 Linux，由 AlmaLinux OS 基金会治理，与 RHEL 二进制兼容，是 CentOS 停服后的稳定替代。支持 x86_64、ARM 及主流云平台，适合需要长期稳定服务器的企业与运维。
rss:
permalink:

---

## 为何诞生与如何治理

CentOS Linux 稳定版停止开发后，AlmaLinux 由 CloudLinux 发起并于 2021 年交由非营利的 AlmaLinux OS 基金会治理，承诺永久免费、社区主导。2023 年起其目标从下游重建 RHEL 调整为保持与 RHEL 二进制兼容，应用与内核模块可无缝运行。

## 迁移与安全工具

官网提供 almalinux-deploy 脚本，可将 CentOS 7/8 原地迁移为 AlmaLinux，跨大版本升级则用 ELevate 工具。安全方面提供 Errata 勘误、GPG 签名、OpenSCAP/OVAL 合规审计与 SBOM 软件物料清单，9.2 版还通过了 FIPS 140-3 认证。

## 版本与镜像选择

AlmaLinux 8 系列维护到 2029 年、9 系列到 2032 年，适合长期生产部署。官网提供 ISO、云镜像（AWS、Azure、GCP 等）、容器镜像、Vagrant 盒子及树莓派、WSL 版本，x86_64、aarch64、ppc64le、s390x 多架构覆盖。
