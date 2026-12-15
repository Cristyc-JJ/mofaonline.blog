---
title: "主流代理协议深度对比：VLESS、Trojan、Shadowsocks 与 Hysteria 2"
description: "系统解析四大主流魔法上网代理协议的加密原理、传输特征、客户端兼容性以及不同网络环境下的选择策略。"
keyword: "代理协议"
category: "网络技术"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 10 分钟"
faq:
  - q: "现在还能用 Shadowsocks 吗？是不是过时了？"
    a: "在公网裸连环境下原版 SS 抗特征识别较弱；但在 IPLC/IEPL 专线或国内 BGP 中转机场架构下，Shadowsocks（AEAD 加密）因极低的 CPU 开销与全平台高兼容性，依然被广泛使用。"
  - q: "Hysteria 2 速度很快，为什么有时候连不上？"
    a: "Hysteria 2 基于 QUIC（UDP）协议，部分校园网、公司内网或运营商会对 UDP 流量进行严格限速甚至阻断（QoS），此时切换回基于 TCP/TLS 的 Trojan 或 VLESS 往往更稳定。"
relatedLinks:
  - label: "Mihomo 与 sing-box 客户端指南"
    href: "/tutorials/mihomo-and-singbox/"
  - label: "Clash Verge Rev 教程"
    href: "/tutorials/clash-verge-rev/"
---

## 一、为什么需要了解代理协议？

在浏览机场档案时，你经常会看到 `Shadowsocks`、`Trojan`、`V2Ray (VMess)`、`VLESS`、`Hysteria 2` 等名词。它们决定了**本地客户端与节点服务器之间如何握手、加密和传输数据包**。协议选得对，不仅影响客户端软件能否成功导入，还直接关系到手机端续航、路由器性能以及特定网络环境（如校园网/公司网）的连通率。

## 二、四大主流协议深度解析

### 1. Shadowsocks（AEAD 时代）

- **技术特征**：诞生最早、结构最轻量级的加密代理协议之一，现代机场普遍采用 `aes-128-gcm`、`aes-256-gcm` 或 `chacha20-ietf-poly1305` 等 AEAD 认证加密算法（即 SS-2022 或标准 AEAD）。
- **优点**：加解密开销极低，对手机续航和低性能路由器极其友好；几乎 100% 的客户端都能开箱即用。
- **适用架构**：在中转机房或 IPLC/IEPL 专线隧道内部传输时表现优异；不建议用于未经伪装的公网直连。

### 2. Trojan

- **技术特征**：直接复用标准的 **TLS 1.3 / HTTPS（443 端口）** 加密通道，在握手阶段将代理认证信息藏在标准 HTTPS 请求头中，若遇到非授权探测请求则回落显示正常网页。
- **优点**：天然伪装成正常加密网页流量，无需二次套壳加密，转发效率高，且被 Clash Verge Rev、Shadowrocket、v2rayN、sing-box 等全部主流工具原生支持。

### 3. VLESS（Xray / Mihomo / sing-box 生态主力）

- **技术特征**：VMess 的轻量化演进版本。它本身不负责复杂的载荷加密，而是完全信任外层的 **TLS** 或 **Reality** 传输安全，彻底消除了 VMess 对系统时钟同步的强依赖以及冗余头部开销。
- **优点**：搭配 **XTLS Vision** 或 **Reality** 后在公网环境下抗干扰能力极强，延迟控制优秀。
- **注意**：需要较新的内核（如 Mihomo、Xray-core、sing-box、Shadowrocket），停止维护的老旧 Clash 客户端无法解析 VLESS 节点。

### 4. Hysteria 2（基于 QUIC 的高速协议）

- **技术特征**：摒弃传统 TCP，基于 **UDP / QUIC** 构建并搭载自研 Brutal 拥塞控制算法。
- **优点**：在存在一定丢包率或高延迟的跨洋直连链路上，能大幅压制 TCP 丢包降速问题，吞吐能力惊人。
- **局限**：高度依赖 UDP 通道。在部分对 UDP 严厉限速的高校校园网、酒店 Wi-Fi 或企业防火墙内，Hysteria 2 可能出现断流或根本连不上，此时应切回 Trojan/VLESS。

## 三、协议对比速查表

| 协议名称 | 传输层 | 硬件开销 | 客户端兼容性 | 典型适用场景 |
| :--- | :--- | :--- | :--- | :--- |
| **Shadowsocks** | TCP + UDP | 极低 | 几乎全平台支持 | 专线 / 国内中转机场主力 |
| **Trojan** | TCP (TLS) | 低 | 全部主流现代客户端 | 兼顾稳定性、伪装与通用性 |
| **VLESS** | TCP (TLS/Reality) | 低 | Mihomo / sing-box / Xray / 小火箭 | 现代内核用户、高效率转发 |
| **Hysteria 2** | UDP (QUIC) | 中等 | Mihomo / sing-box / 小火箭 | 高丢包公网直连或大带宽下载 |

## 四、给普通用户的选择建议

- **追求省心与全设备兼容**：优先选择同时提供 **Trojan** 与 **Shadowsocks** 的专线机场（例如本站主推的 [边缘节点 EdgeNova](/airports/edgenova/) 及多数收录品牌），配合 Clash Verge Rev 或 Shadowrocket 几乎零折腾。
- **偏爱最新协议与直连抗丢包**：可选择支持 **VLESS** 与 **Hysteria 2** 的服务（如参考资料中的光年梯、可信云），并确保客户端为最新 Mihomo 或 sing-box 内核。
