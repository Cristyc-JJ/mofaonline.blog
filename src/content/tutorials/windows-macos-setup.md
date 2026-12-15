---
title: "Windows 与 macOS 魔法上网怎么设置：新手 10 分钟从零配置教程"
description: "专为电脑新手准备的保姆级教程：涵盖系统时间同步、客户端下载、机场订阅导入、规则分流检查以及终端命令行代理配置。"
keyword: "魔法上网教程"
category: "客户端教程"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 9 分钟"
faq:
  - q: "浏览器能打开 Google，为什么 Git Bash、npm、pip 还是报错超时？"
    a: "命令行工具默认不走浏览器的系统代理。最简单的解决办法是在 Clash Verge Rev 中开启 TUN 模式；或者在终端设置 HTTP_PROXY/HTTPS_PROXY 环境变量。"
  - q: "Windows 电脑需要关闭自带的 Defender 防火墙才能用吗？"
    a: "不需要关闭。首次启动客户端时如果弹出防火墙提示，勾选允许访问网络即可。"
relatedLinks:
  - label: "Clash Verge Rev 详细参数说明"
    href: "/tutorials/clash-verge-rev/"
  - label: "边缘节点 EdgeNova 订阅指南"
    href: "/airports/edgenova/"
  - label: "订阅导入与超时故障排查"
    href: "/troubleshooting/subscription-and-timeout/"
---

## 一、配置前的两项准备工作

在下载任何软件之前，花 1 分钟检查以下两件事，能帮你避开 80% 的新手玄学报错：

1. **校准系统时间**：
   - **Windows**：右键右下角时间 →「调整日期和时间」→ 开启“自动设置时间”并点一下“立即同步”。
   - **macOS**：进入「系统设置 → 通用 → 日期与时间」→ 开启“自动设置日期与时间”。
   - *原因*：现代加密协议（TLS、VMess）会校验本地与服务器时间差，偏差超过 90 秒往往直接握手失败。
2. **清理冲突软件**：确保电脑上没有同时开着其他 VPN、浏览器代理插件（如 SwitchyOmega 残留规则）或公司内网安全网关，以免端口相互抢占。

## 二、Windows 电脑 5 步完成连通

1. **获取订阅**：注册并登录机场面板（如本站主推的 [边缘节点 EdgeNova](/airports/edgenova/)），复制你的 **Clash 订阅链接**。
2. **安装客户端**：安装开源客户端 **Clash Verge Rev**（参考 [Clash Verge Rev 教程](/tutorials/clash-verge-rev/)）。
3. **导入并激活订阅**：在左侧「订阅」栏粘贴链接点击导入，并点击选中生成的配置卡片。
4. **测速与选点**：在「代理」栏确认模式为 **规则（Rule）**，点闪电图标测速后选一条延迟较低的 `1x` 节点。
5. **开启系统代理**：在「设置」中打开 **系统代理** 开关，打开 Edge 或 Chrome 浏览器访问目标站点即可。

## 三、macOS（MacBook / iMac）配置要点

macOS 的整体步骤与 Windows 完全一致，仅有两个系统级细节需要注意：

1. **Apple Silicon 与 Intel 芯片区分**：M1/M2/M3/M4 系列 Mac 请务必下载 `aarch64` / `arm64` 版本，运行效率更高且不依赖 Rosetta 转译。
2. **首次打开授权**：如果从 GitHub 下载的开源应用提示“无法验证开发者”，可在终端执行：
   ```bash
   xattr -cr /Applications/Clash\ Verge.app
   ```
   然后重新双击打开即可。

## 四、开发者必看：让终端（PowerShell / macOS Terminal）也走代理

很多工程师在电脑上配好魔法上网后，发现浏览器能上 GitHub，但终端里执行 `git clone` 或 `npm install` 依然卡死。你有两种优雅的解决方式：

### 方式 1：直接开启 TUN 模式（推荐）
在 Clash Verge Rev 的「设置」中启用服务模式并打开 **TUN 模式**。此后所有终端、IDE、Docker 与系统进程都会自动受分流规则接管，国内镜像源依然直连，海外仓库自动走节点。

### 方式 2：临时在当前终端注入代理环境变量
如果不想开启全局 TUN，可以在需要拉取海外资源时临时在终端设置代理端口（假设客户端混合端口为 `7890`）：

- **Windows PowerShell**：
  ```powershell
  $env:HTTP_PROXY="http://127.0.0.1:7890"
  $env:HTTPS_PROXY="http://127.0.0.1:7890"
  ```
- **macOS / Linux Zsh & Bash**：
  ```bash
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  ```

关闭该终端窗口后环境变量自动失效，不影响日常其他命令。
