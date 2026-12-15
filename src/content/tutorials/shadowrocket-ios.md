---
title: "Shadowrocket（小火箭）iOS 完整教程：下载、订阅导入与分流路由设置"
description: "iPhone 与 iPad 用户必备的 Shadowrocket（小火箭）配置指南：涵盖非大陆区 App Store 获取方式、订阅拉取、连通性测试与全局路由选择。"
keyword: "Shadowrocket"
category: "客户端教程"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 10 分钟"
faq:
  - q: "Shadowrocket 在中国区 App Store 搜不到怎么办？"
    a: "网络代理工具未在中国大陆区 App Store 上架，需要切换至美区、港区或日区等非大陆区 Apple ID 登录后购买下载。切勿在设备「系统设置」的 iCloud 里登录他人共享账号，只需在 App Store 商店内切换即可。"
  - q: "Shadowrocket 首页的「全局路由」应该选哪一项？"
    a: "日常使用务必选择「配置（Config）」，这样才能按规则让国内 App 直连、海外流量走代理；选「代理」则是全局强制走节点，会消耗大量国内视频流量。"
relatedLinks:
  - label: "Windows 与 macOS 从零配置"
    href: "/tutorials/windows-macos-setup/"
  - label: "12 家机场推荐与筛选"
    href: "/airports/"
  - label: "连接失败与超时排查"
    href: "/troubleshooting/subscription-and-timeout/"
---

## 一、Shadowrocket 简介与安全下载原则

**Shadowrocket**（中文社区俗称“小火箭”）是 iOS 与 iPadOS 平台上装机率极高的轻量网络工具。它对 Shadowsocks、Trojan、VMess、VLESS、Hysteria 2 等协议都有非常成熟的支持，而且在后台常驻时耗电量极低。

### 下载前必须遵守的安全原则

1. **只通过官方 App Store 购买下载**（售价通常为 $2.99 美元），不要轻信第三方网页提供的“企业签名免费安装版”或描述文件，以免设备隐私受损。
2. **切勿在 iPhone「设置 → 顶部 Apple ID（iCloud）」登录陌生人的账号**：如果借用或使用海外 Apple ID，**仅在 App Store 应用商店右上角头像处退出并登录**，下载完成后立即切回自己的大陆区 Apple ID 即可，避免被远程锁机。

## 二、导入机场订阅的两种方法

### 方法 A：在浏览器一键导入（最省事）

1. 用 iPhone 自带的 **Safari 浏览器** 登录机场官网面板（例如 [边缘节点 EdgeNova](/airports/edgenova/)）。
2. 在订阅页面点击 **「一键导入到 Shadowrocket」** 按钮，系统会弹窗询问是否“在 Shadowrocket 中打开”，点击允许即可自动拉取节点。

### 方法 B：手动复制订阅链接导入

1. 在机场面板复制「通用订阅链接 / Shadowrocket 订阅」。
2. 打开 Shadowrocket，点击右上角的 **「+」** 号。
3. 将 **「类型（Type）」** 改为 **`Subscribe`**（不要选成单节点 Shadowsocks 或 Trojan）。
4. 在 **「URL」** 一栏粘贴订阅链接，「备注」可填写机场名称，点击右上角 **「完成」**。
5. 建议在 Shadowrocket 底部进入 **「设置 → 订阅」**，开启 **「打开时更新」**，这样每次打开 App 都会自动同步最新节点。

## 三、全局路由与分流规则设置（关键！）

很多 iOS 新手导入节点后，发现打开抖音、微信、淘宝变慢了，核心原因就是没有把全局路由设为「配置」：

1. 在 Shadowrocket 首页找到 **「全局路由（Global Routing）」**。
2. 点进去将其设置为 **「配置（Config）」**（注意：不是“代理”，也不是“直连”）。
3. 切换到底部 **「配置（Config）」** 标签页，确保当前有一个活跃的默认配置文件（通常机场下发的订阅自带或使用小火箭内置默认规则即可；若需更精细的 AI 与流媒体分流，可使用社区维护的 `default.conf`）。

## 四、节点测速与连接验证

1. 回到 Shadowrocket **「首页」**，点击下方的 **「连通性测试（Connectivity Test）」**，等待几秒钟。
2. 节点右侧会出现绿色的延迟数字（如 `68 ms`）；若全部显示 `超时`，请先检查手机时间是否为“自动设置”，并尝试切换手机 Wi-Fi/5G 重新测试。
3. 点选一个延迟较低、且符合你当前需求的节点（如日常用香港/日本，使用 ChatGPT/Claude 选新加坡或美国）。
4. 打开最顶部的 **连接开关**，首次开启时系统会弹出“添加 VPN 配置”提示，点击允许并输入锁屏密码即可。

## 五、手机端常见使用技巧

- **Wi-Fi 与 5G 切换断流**：iPhone 从室内 Wi-Fi 走到室外切换 5G 时，网络底层接口变化可能导致短暂断流，只需关闭再打开一次小火箭顶部开关即可秒连。
- **开启按需连接（On Demand）**：在 Shadowrocket「设置 → 按需连接」中可配置自动保持通道，但一般日常按需手动开关已足够稳定省电。
