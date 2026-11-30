---

name: WireGuard
url: https://www.wireguard.com/
open:
tags: [网络安全, 实用资源]
logo: attachments/logos/wireguard-com.webp
description: WireGuard 是一款现代开源 VPN 协议，采用 ChaCha20、Curve25519 等新式加密算法，代码量远小于传统方案，已合入 Linux 内核，以连接快、切换网络不断线和配置简洁著称，适合注重性能与可审计性的运维和隐私用户。
rss:
permalink:

---

## 精简设计带来的性能

WireGuard 用约几千行代码实现完整 VPN 功能，攻击面小、便于审计，密钥交换采用 Noise 框架与现代密码学套件。它工作在 UDP 之上，握手快、延迟低，从 Wi-Fi 切到蜂窝网络时能平滑重连，手机日常使用体验明显好于传统协议。

## 配置与部署要点

配置只需公私钥和 AllowedIPs 等少量字段，跨平台客户端覆盖 Windows、macOS、Linux、iOS 和 Android。它本身不内置混淆和流量伪装，在受限网络里可能需要额外方案；部署时要妥善保管私钥并规划好路由，适合自建网关和远程组网场景。
