---
title: "Clash Verge Rev 完整教程：Windows / macOS / Linux 订阅导入与 TUN 设置"
description: "手把手教你安装开源客户端 Clash Verge Rev（基于 Mihomo 内核），完成订阅导入、规则模式设置、TUN 虚拟网卡开启及常见报错处理。"
keyword: "Clash Verge Rev"
category: "客户端教程"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 11 分钟"
faq:
  - q: "Clash Verge Rev 和以前的 Clash for Windows 有什么区别？"
    a: "Clash for Windows 已停止维护，且旧内核不支持 VLESS、Hysteria 2 等新协议；Clash Verge Rev 仍在活跃更新，底层使用 Mihomo 内核，安全性与协议兼容性全面领先。"
  - q: "macOS 打开 Clash Verge Rev 提示已损坏无法打开怎么办？"
    a: "在确认安装包来自官方 GitHub Releases 后，打开 macOS 终端执行 xattr -cr /Applications/Clash\\ Verge.app 即可解除系统隔离限制。"
relatedLinks:
  - label: "Mihomo 与 sing-box 内核指南"
    href: "/tutorials/mihomo-and-singbox/"
  - label: "Windows 与 macOS 从零配置"
    href: "/tutorials/windows-macos-setup/"
  - label: "订阅导入与连接超时排查"
    href: "/troubleshooting/subscription-and-timeout/"
---

## 一、为什么推荐 Clash Verge Rev？

在原版 Clash 与 Clash for Windows 停止更新后，社区主流开源接替者形成了以 **Mihomo（原 Clash.Meta）** 内核为核心的新一代生态，其中 **Clash Verge Rev** 是目前 Windows、macOS 与 Linux 桌面端综合体验最成熟的选择之一：

- **全开源可审计**：源码托管在 GitHub，无来路不明的闭源修改。
- **现代协议全覆盖**：原生支持 Shadowsocks、Trojan、VMess、VLESS（含 Reality）与 Hysteria 2。
- **内置 TUN 虚拟网卡**：无需额外手动折腾第三方网卡驱动，一键即可接管终端、Docker、Cursor 等不走系统代理的软件。
- **自动更新与规则覆写**：支持定时拉取机场最新节点，并支持通过 Script/YAML 覆写补充自定义分流规则。

## 二、下载与安装注意事项

1. **只从官方 GitHub Releases 下载**：避免通过百度搜索结果中的第三方下载站获取安装包，防止捆绑木马或旧版内核。
2. **Windows 版本选择**：常见普通 64 位电脑选择 `x64-setup.exe`；若使用骁龙 ARM 笔记本选择 `arm64` 版本。
3. **macOS 版本选择**：M1/M2/M3/M4 芯片选择 `aarch64.dmg`（Apple Silicon）；旧款 Intel Mac 选择 `x64.dmg`。
4. **安装前关闭其他代理软件**：确保电脑后台没有残留的旧版 Clash 或 v2rayN 占用 `7890` 等默认端口。

## 三、导入机场订阅的详细步骤

1. 登录你所使用的机场用户面板（例如 [边缘节点 EdgeNova](/airports/edgenova/) 或其他收录品牌），在「我的订阅」中找到 **Clash 订阅链接** 并点击复制。
2. 打开 Clash Verge Rev，在左侧导航栏点击 **「订阅（Profiles）」**。
3. 在顶部的 URL 输入框中粘贴刚才复制的订阅链接，点击右侧的 **「导入（Import）」** 按钮。
4. 导入成功后，下方会出现一张新的订阅卡片。**务必用鼠标左键点击选中该卡片**（使其边框高亮，表示已激活当前配置）。
5. 建议点击该卡片右上角的菜单或设置图标，将 **「自动更新间隔」** 设为 `1440` 分钟（每 24 小时自动同步一次最新节点）。

## 四、节点选择与规则模式设置

1. 切换到左侧 **「代理（Proxies）」** 页面。
2. 确认顶部的模式切换为 **「规则（Rule）」**（切勿长期停留在“全局 Global”）。
3. 在策略组中点击右侧的 **「闪电/Wi-Fi 测速图标」**，对所有节点执行一次延迟测试（URL Test）。
4. 根据使用目的选择节点：
   - 日常网页与办公：选择延迟较低、倍率为 `1x` 的香港、日本或新加坡节点。
   - AI 工具（ChatGPT / Claude）：选择新加坡、日本或美国节点。
5. 回到左侧 **「设置（Settings）」** 页面，打开 **「系统代理（System Proxy）」** 开关，此时浏览器即可正常访问海外站点。

## 五、何时需要开启 TUN 模式（虚拟网卡）？

如果你发现浏览器已经能打开 Google，但**终端（PowerShell / Terminal）、Git 拉取、Docker 或桌面 AI 编辑器**依然连接超时，这是因为这些工具不读取系统 HTTP 代理设置。

此时请按如下步骤开启 TUN 模式：
1. 进入 Clash Verge Rev 的 **「设置（Settings）」**。
2. 找到 **「服务模式（Service Mode）」**，点击旁边的安装/启用按钮并授予管理员权限（Windows 弹出 UAC，macOS 输入开机密码）。
3. 服务模式激活后，打开 **「TUN 模式（Tun Mode）」** 开关。
4. 建议在 TUN 设置中确认已勾选 **「自动路由（Auto Route）」** 与 **「严格路由」**（如遇到本地局域网 NAS 访问异常，可在排除网段中加入 `192.168.0.0/16`）。

## 六、常见使用小贴士

- **开机自启**：在设置中勾选“开机自启”与“静默启动”，重启电脑后即可在后台自动就绪。
- **退出前注意**：极少数情况下系统异常关机可能导致“系统代理开关未自动复位”，若下次未开软件却上不了网，只需在 Windows「设置 → 网络和 Internet → 代理」中关闭“使用代理服务器”即可。
