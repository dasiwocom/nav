---

name: Rocky Linux
url: https://rockylinux.org/
open:
tags: [Linux, 系统软件]
logo: attachments/logos/rockylinux-org.webp
description: Rocky Linux 是 CentOS 创始人 Gregory Kurtzer 发起的社区发行版，以 1:1 兼容 RHEL 为目标，承诺永久免费、长期维护，被视为 CentOS 精神续作。官网提供镜像与迁移工具，适合需要稳定企业系统的运维。
rss:
permalink:


---

## Rocky Linux 是什么？CentOS 的精神续作

Rocky Linux 是 CentOS 创始人 Gregory Kurtzer 发起的社区发行版，以 1:1 兼容 RHEL（Red Hat Enterprise Linux）为目标，承诺永久免费、长期维护，被广视为 CentOS 停服后的精神续作。

## Rocky Linux 与 RHEL 兼容意味着什么

与 RHEL 二进制兼容，是指 Rocky Linux 基于 RHEL 公开源码重建，软件包、ABI 和系统行为与上游保持一致。因此那些为 RHEL 认证的第三方软件、驱动和运维脚本通常可以直接在 Rocky 上运行，无需重新适配。对企业来说，这意味着可以用接近零的软件迁移成本，获得一个行为一致的稳定平台。

## Rocky Linux 与 AlmaLinux 怎么选

两者是 CentOS 停服后最主要的两个替代选项，都以 1:1 兼容 RHEL、免费、社区治理为共同目标，在软件包层面高度相似，日常使用体验差别不大。差异更多体现在治理结构、发布细节和社区生态上。选型时不必陷入"谁更好"的争论，更实际的做法是评估：你依赖的软件在哪一个上有更明确的认证或案例、你的运维团队更熟悉哪个社区的资源、以及各自的长期维护承诺。

## 怎么从 CentOS 迁移到 Rocky Linux

Rocky Linux 提供迁移工具（如 migrate2rocky），可自动完成仓库替换、包替换和关键配置调整。推荐流程是：先在测试环境克隆或复现现有系统，执行迁移工具并检查日志；验证业务应用、内核模块和第三方代理是否正常工作；确认无误后再在生产环境分批执行，并保持回退方案。

## Rocky Linux 支持哪些平台与架构

Rocky Linux 提供 x86_64 与 ARM64（aarch64）等架构的镜像，并覆盖主流云平台与虚拟化环境，用户可按场景选择 DVD、最小安装或云镜像。服务器场景建议采用最小安装，减少不必要组件以降低攻击面。官网的下载页列出各版本镜像与校验信息，下载后建议校验完整性。

## Rocky Linux 适合谁使用

Rocky Linux 最适合原本使用 CentOS Linux、现在需要免费稳定替代方案的企业运维、托管服务商和开发者。它适合承载 Web 服务、数据库、中间件及内部业务系统，尤其适合依赖 RHEL 生态专有软件的环境。由于与 RHEL 高度一致，它也是学习 RHCSA/RHCE 认证、练习 RHEL 系系统管理的低成本平台。

## 使用 Rocky Linux 的注意事项

首先，免费不等于有商业支持，关键系统应评估是否需要购买第三方支持服务作为保障。其次，迁移后要关注安全更新，及时应用补丁并订阅官方安全公告。第三，启用 EPEL 等第三方仓库时，应控制来源数量，避免依赖冲突。第四，大版本升级前阅读发行说明，在测试环境验证后再推广。
