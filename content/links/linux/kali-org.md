---

name: Kali Linux
url: https://www.kali.org/
open:
tags: [网络安全, Linux]
logo: attachments/logos/kali-org.svg
description: Kali Linux 是 Offensive Security 维护的渗透测试专用发行版，预装数百款安全工具，覆盖信息收集、漏洞利用、密码破解与无线攻击，支持多架构与 live U 盘启动。适合安全从业者、渗透测试人员和红队演练。
rss:
permalink:


---

## Kali Linux 是什么？渗透测试的专用发行版

Kali Linux 是由 Offensive Security 维护的渗透测试专用发行版，预装数百款安全工具，覆盖信息收集、漏洞利用、密码破解、无线攻击、社会工程和取证分析等方向。它基于 Debian，支持多架构，并提供 live U 盘启动方式，方便在目标环境中即插即用。

## Kali Linux 预装了哪些常用工具

Kali 的工具按用途分类组织：信息收集有 Nmap、theHarvester、Maltego；漏洞利用有 Metasploit Framework、sqlmap；Web 应用测试有 Burp Suite、OWASP ZAP；密码攻击有 John the Ripper、hashcat；无线测试有 Aircrack-ng；取证与逆向有 Autopsy、Ghidra 等。

## Kali Linux 的 live U 盘与多架构支持

Kali 提供可启动的 live 镜像，用户可把它写入 U 盘，在不改动目标硬盘的情况下直接运行完整工具集，这对现场测试和临时排查非常方便。它支持 x86、ARM 等多种架构，能在普通 PC、笔记本以及部分 ARM 设备（如树莓派）上运行，也提供虚拟机镜像和云镜像。

## Kali Linux 适合谁：安全从业者与红队

Kali 的核心用户是渗透测试工程师、安全研究员、红队成员以及学习网络安全的学生。企业开展授权的安全评估、漏洞验证和攻防演练时，Kali 常作为标准工具平台。需要强调的是，它是一把"双刃剑"：工具本身中立，但使用必须以获得明确授权为前提，未经许可对他人系统进行扫描或渗透在绝大多数国家和地区都是违法的。

## Kali Linux 与其他发行版的区别

与 Ubuntu、Debian 等通用发行版相比，Kali 的默认配置围绕安全测试优化：预装工具、默认关闭部分服务、使用 root 用户执行敏感操作，并以滚动更新保持工具版本较新。与专注于隐私的发行版（如 Tails）相比，Kali 的目标是主动测试而非匿名浏览。

## 怎么开始学习使用 Kali Linux

建议路径是：先在虚拟机中安装 Kali，熟悉基本命令和工具目录结构；再系统学习网络安全基础知识（TCP/IP、HTTP、常见漏洞原理），避免只会点按钮而不理解结果；随后用自己搭建的靶场环境（如 DVWA、HTB 等合法平台）练习 Nmap、Burp Suite、Metasploit 等工具的使用。

## 使用 Kali Linux 的注意事项

第一，务必在授权范围内使用，任何对非授权系统的测试都可能触犯法律。第二，Kali 默认以 root 登录、工具权限较高，不建议作为日常上网或办公系统使用，以免误操作带来风险。第三， Kali 采用滚动更新，应保持系统及时更新以获取最新的漏洞库和工具版本，同时注意更新后再验证关键工具。
