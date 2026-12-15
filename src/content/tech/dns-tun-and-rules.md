---
title: "DNS 防泄漏、Fake-IP、TUN 虚拟网卡与分流规则工程详解"
description: "深入理解魔法上网客户端如何通过 Fake-IP 与 DoH 防止 DNS 泄漏，以及 TUN 模式与 Geosite/GeoIP 规则集如何实现毫秒级精准分流。"
keyword: "DNS 泄漏"
category: "网络技术"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 11 分钟"
faq:
  - q: "普通用户应该选 Fake-IP 还是 Redir-Host？"
    a: "绝大多数用户推荐默认的 Fake-IP 模式：它响应更快、能彻底避免本地 DNS 泄漏，且对 Mihomo/Clash 规则分流最友好。"
  - q: "开启 TUN 模式后本地局域网设备（如 192.168.1.1 路由器）打不开怎么办？"
    a: "确保在 TUN 配置中保留内网私网网段排除（192.168.0.0/16、10.0.0.0/8、172.16.0.0/12），并让规则首条匹配局域网直连（GEOIP,PRIVATE,DIRECT）。"
relatedLinks:
  - label: "Clash Verge Rev 完整教程"
    href: "/tutorials/clash-verge-rev/"
  - label: "DNS 泄漏与 AI 403 排查"
    href: "/troubleshooting/dns-leak-and-ai-blocked/"
---

## 一、为什么“能连上节点”却依然可能 DNS 泄漏？

在浏览器输入一个网址时，电脑首先要把域名（例如 `claude.ai`）翻译成 IP 地址，这一步叫做 **DNS 解析**。

如果客户端分流配置不严谨，你的设备虽然把网页数据发给了海外节点，但 **DNS 查询请求却直接发给了本地宽带运营商的传统 UDP 53 端口**。这不仅可能导致域名被污染解析到错误 IP（网页一直转圈或证书报错），还会让远端站点察觉到你的真实地区解析特征，这就是常说的 **DNS 泄漏（DNS Leak）**。

## 二、Fake-IP 与加密 DNS 如何解决泄漏？

现代 Mihomo 与 sing-box 客户端主要通过两项机制彻底封堵 DNS 泄漏：

### 1. Fake-IP 机制（虚拟 IP 映射）

当系统请求解析 `google.com` 时，Fake-IP 引擎**不会立刻去等远端真实 DNS 结果**，而是瞬间返回一个保留虚拟内网 IP（例如 `198.18.0.12`）给浏览器。浏览器随后向该虚拟 IP 发起连接，数据包进入代理内核后，内核再把原始域名直接交给海外落地节点去远端解析并访问。
- **优势一**：省去了本地等待境外 DNS 往返的耗时，网页首屏响应明显更快。
- **优势二**：本地宽带运营商完全看不到你查询的海外域名，从根本上杜绝 DNS 泄漏。

### 2. 分流式加密 DNS（DoH / DoT）

对于需要真实 IP 判定的规则（如 `GEOIP,CN,DIRECT`）：
- **国内域名（`nameserver`）**：交给国内加密 DNS（如阿里 `https://dns.alidns.com/dns-query` 或腾讯 `https://doh.pub/dns-query`），确保淘宝、微信等国内站点拿到最精准的本地 CDN 节点，不走弯路。
- **海外域名（`fallback`）**：通过代理通道交由海外 DoH（如 Cloudflare `1.1.1.1` 或 Google `8.8.8.8`）解析。

## 三、系统代理 vs TUN 虚拟网卡模式

| 对比维度 | 系统代理（System Proxy） | TUN 虚拟网卡模式 |
| :--- | :--- | :--- |
| **接管层级** | 应用层（HTTP / SOCKS5 环境变量） | 操作系统网络层（L3 虚拟网卡驱动） |
| **浏览器支持** | 完整支持 | 完整支持 |
| **终端 CLI / Git / Docker** | 默认不走，需手动配置环境变量 | 自动全面接管 |
| **桌面 AI 工具 / 游戏客户端** | 部分软件会绕过系统代理 | 统一受分流规则控制 |
| **权限要求** | 普通用户权限即可 | 需安装服务模式 / 管理员权限 |

## 四、分流规则（Rule）的匹配优先级

在 Clash / Mihomo 配置中，规则是**自上而下逐条匹配**的，一旦命中即停止向下检索：
1. **私有局域网直连**（`IP-CIDR,192.168.0.0/16,DIRECT` 等）：保证 NAS、打印机、本地开发服务器 `localhost` 毫秒级直连。
2. **自定义精确域名 / 进程规则**：例如指定特定 AI 域名走 `AI` 策略组。
3. **海外主流平台规则集**（Geosite）：如 Google、GitHub、OpenAI、YouTube 走对应策略组。
4. **中国大陆域名与 IP 直连**（`GEOSITE,CN,DIRECT` 与 `GEOIP,CN,DIRECT`）：确保国内流量零损耗直连。
5. **兜底规则（`MATCH,Proxy`）**：未收录的冷门海外域名默认走代理，保证新网站也能直接打开。
