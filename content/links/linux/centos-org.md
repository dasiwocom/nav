---

name: CentOS
url: https://www.centos.org/
open:
tags: [Linux, 系统软件]
logo: attachments/logos/centos-org.svg
description: CentOS 曾是 RHEL 源码重建的社区发行版，以免费、稳定、长期支持的企业级特性闻名；后转向 CentOS Stream，成为 RHEL 上游的滚动预览版。官网提供镜像与迁移指引，适合评估 RHEL 生态或规划替代方案的用户。
rss:
permalink:


---

## CentOS 是什么？从 RHEL 重建到 CentOS Stream

CentOS 曾是最知名的免费企业级 Linux 发行版之一，它通过重建 RHEL（Red Hat Enterprise Linux）的公开源码，提供与 RHEL 高度兼容、免费且长期支持的服务器系统，因此在相当长时间里成为中小企业和生产服务器的常见选择。

## CentOS Linux 与 CentOS Stream 的本质区别

两者的定位完全不同。传统 CentOS Linux 是 RHEL 的下游重建版，在 RHEL 发布后跟进，强调稳定与一致，适合生产环境；CentOS Stream 则是 RHEL 的上游开发分支，更新会先进入 Stream，经过验证后再融入下一个 RHEL 版本，因此版本更"前沿"，但也可能包含尚未最终定型的变更。

## CentOS 停服后有哪些迁移选择

对于原本依赖 CentOS Linux 7/8 的用户，主流选择是迁移到 AlmaLinux、Rocky Linux 等与 RHEL 二进制兼容的社区发行版，它们延续了"免费、稳定、下游重建"的定位，迁移路径相对平滑。另一条路是转向 RHEL 官方订阅以获得商业支持，或是评估 Ubuntu Server、Debian 等其他生态。

## CentOS Stream 适合哪些场景

CentOS Stream 适合希望紧跟 RHEL 技术演进的开发者、参与上游测试与贡献的团队，以及那些需要较新内核和工具链、又愿意承担一定变更风险的环境。对于 RHEL 生态的 ISV（独立软件供应商）来说，在 Stream 上提前验证软件与下一版 RHEL 的兼容性，是很有价值的做法。

## 怎么获取 CentOS 镜像与文档

centos.org 提供 Stream 各版本的 ISO 镜像、云镜像和容器镜像下载，并按架构（x86_64、ARM64 等）分类。官网文档涵盖安装、升级、包管理和从 CentOS Linux 迁移到 Stream 的操作指南，官方 Wiki 和论坛则汇集了大量实践经验和常见问题。

## CentOS 与其他 RHEL 系发行版的对比

在 RHEL 兼容生态里，CentOS Stream、AlmaLinux、Rocky Linux 和 RHEL 本身构成一条光谱：RHEL 提供完整商业支持与长期保障；AlmaLinux 与 Rocky Linux 免费、下游重建、追求稳定；CentOS Stream 位于上游、滚动更新、面向开发与预览。

## 使用 CentOS 生态的注意事项

首先，部署前必须确认自己需要的是 Stream 还是稳定的 RHEL 兼容发行版，二者的更新模式和风险完全不同。其次，Stream 的更新较快，重要环境应订阅安全公告、在测试环境验证后再批量升级。第三，从 CentOS Linux 迁移时，注意第三方软件源的兼容性和内核模块（如某些专有驱动）是否需要重新编译。
