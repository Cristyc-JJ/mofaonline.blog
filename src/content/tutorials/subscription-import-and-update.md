---
title: "机场订阅导入、自动更新与策略组配置完整教程"
description: "详解机场订阅链接（Clash YAML / Base64 / sing-box）的区别、一键导入与手动导入方法、定时自动更新设置以及策略组选路技巧。"
keyword: "魔法上网订阅配置"
category: "客户端教程"
updatedAt: "2026-12-15"
author: "魔法上网编辑部"
readingTime: "约 10 分钟"
faq:
  - q: "为什么机场面板里同时有「Clash 订阅」和「通用订阅」？"
    a: "Clash Verge Rev、Mihomo 与 Stash 需要标准的 YAML 配置文件（Clash 订阅）；而 v2rayN 与 Shadowrocket 通常支持 Base64 编码的通用订阅。选错格式会导致导入报错。"
  - q: "订阅更新失败时可以先怎么处理？"
    a: "先关闭当前客户端的系统代理或 TUN 模式再点击更新，或者尝试切换到手机热点、使用机场面板提供的备用订阅域名。"
relatedLinks:
  - label: "12 家机场推荐目录"
    href: "/airports/"
  - label: "边缘节点订阅配置"
    href: "/airports/edgenova/"
  - label: "订阅无法导入排查"
    href: "/troubleshooting/subscription-and-timeout/"
---

## 一、什么是机场订阅链接？

机场订阅链接是一条包含用户鉴权 Token 的 URL。客户端通过访问该地址，自动下载并解析机场最新的服务器节点列表、端口、协议参数以及配套的分流规则，省去了逐条手动输入节点信息的繁琐过程。

## 二、三种常见订阅格式的区别

1. **Clash / Mihomo 订阅（YAML 格式）**：适用于 Clash Verge Rev、Mihomo Party、Clash Meta for Android、Stash。特点是节点与分流策略组、规则集打包在同一个配置文件中。
2. **Base64 通用订阅**：适用于 Shadowrocket、v2rayN、v2rayNG。只包含节点参数列表，分流规则通常由客户端本地配置文件提供。
3. **sing-box 订阅（JSON 格式）**：适用于 sing-box 官方客户端及部分新版壳。

## 三、标准导入与自动更新设置步骤

以 **Clash Verge Rev** 为例：
1. 登录机场面板（如 [边缘节点 EdgeNova](/airports/edgenova/)），复制「Clash 订阅链接」。
2. 打开客户端 → 左侧点击 **「订阅（Profiles）」** → 粘贴链接并点击 **「导入（Import）」**。
3. **点击选中**新生成的配置卡片使其高亮激活。
4. 点击配置卡片右上角设置，将 **自动更新间隔** 设为 `1440` 分钟（每天同步一次），避免节点 IP 变更后无法连通。

## 四、策略组（Proxy Groups）的实用调优

- **日常默认组（Proxy）**：适合手动挑选延迟较低且为 `1x` 倍率的香港、日本或新加坡节点。
- **AI 专用组（AI / OpenAI）**：建议固定选择一条稳定的新加坡或美国节点，不要使用高频自动切换，以降低账号风控概率。
- **漏网之鱼（Final / Match）**：保持指向代理组，确保规则未收录的新兴海外站点也能正常打开。
