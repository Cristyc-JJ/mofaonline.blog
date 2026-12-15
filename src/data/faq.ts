export interface FaqItem {
  id: string;
  category: '入门基础' | '机场与套餐' | '客户端配置' | '线路与协议' | 'AI与流媒体' | '故障排查';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  // 1. 入门基础 (14)
  {
    id: 'faq-01',
    category: '入门基础',
    question: '什么是「魔法上网」？',
    answer: '「魔法上网」是中文互联网社区对合规跨境网络访问技术（如代理协议、加密隧道与智能分流）的通俗称呼，常用于科研检索、跨境办公、访问海外开发文档及 AI 工具。',
  },
  {
    id: 'faq-02',
    category: '入门基础',
    question: '魔法上网的基本工作流程是什么？',
    answer: '本地客户端（如 Clash Verge Rev 或 Shadowrocket）将目标流量加密后发送至中转或专线入口，再由境外节点服务器代为请求目标网站并把结果加密回传给你的设备。',
  },
  {
    id: 'faq-03',
    category: '入门基础',
    question: '什么是「机场」？为什么叫这个名字？',
    answer: '「机场」通常指代提供多地区节点订阅服务的代理服务商。早期代理客户端图标常是一架纸飞机（如 Shadowsocks），因此提供节点起飞通道的平台被社区形象地称为机场。',
  },
  {
    id: 'faq-04',
    category: '入门基础',
    question: '魔法上网和普通浏览器插件有什么区别？',
    answer: '浏览器插件通常只接管单个浏览器的 HTTP/HTTPS 流量；独立代理客户端支持系统级代理和 TUN 虚拟网卡，能接管终端、桌面应用、代码编辑器与移动端 App。',
  },
  {
    id: 'faq-05',
    category: '入门基础',
    question: '新手第一次使用需要准备什么？',
    answer: '通常只需三步：选择一个信誉可靠的机场服务（如本站主推的边缘节点）、下载对应操作系统的主流客户端软件，然后将机场面板的订阅链接导入客户端即可。',
  },
  {
    id: 'faq-06',
    category: '入门基础',
    question: '开启魔法上网会影响国内网站（如微信、淘宝）的打开速度吗？',
    answer: '只要在客户端开启「规则模式（Rule）」而不是「全局模式（Global）」，国内域名和 IP 会直连本地宽带，不经过海外节点，因此不会拖慢国内应用。',
  },
  {
    id: 'faq-07',
    category: '入门基础',
    question: '免费节点和付费机场有什么本质差异？',
    answer: '免费节点通常带宽拥挤、IP 复用度高、随时可能失效，且缺乏隐私与运维保障；付费机场通过专线或优质中转服务器分摊带宽成本，可维护性与响应速度明显更高。',
  },
  {
    id: 'faq-08',
    category: '入门基础',
    question: '魔法上网会泄露我的本地银行密码或内网文件吗？',
    answer: '规范的代理规则会绕过内网段（如 192.168.x.x）与国内金融站点，且访问 HTTPS 网站时端到端 TLS 加密依然生效；但仍建议只使用开源客户端并避免来源不明的破解软件。',
  },
  {
    id: 'faq-09',
    category: '入门基础',
    question: '什么场景适合使用「全局模式」？',
    answer: '当你发现某款冷门海外软件没有被分流规则收录、或者需要临时确认全部流量是否都经过某个特定国家出口 IP 时，可以短暂切换为全局模式，用完建议切回规则模式。',
  },
  {
    id: 'faq-10',
    category: '入门基础',
    question: '为什么不同城市、不同宽带用同一家机场体验不同？',
    answer: '本地运营商（电信、联通、移动、广电及校园网）的国际出口与国内骨干路由策略差异很大，晚高峰时段对中转入口的丢包率也不同，因此体验因人而异。',
  },
  {
    id: 'faq-11',
    category: '入门基础',
    question: '魔法上网需要一直开着吗？',
    answer: '在规则模式下可以长期开启，日常国内流量直连几乎无感知；不过在进行大体积国内网盘下载或在线游戏时，关闭代理或确认直连规则可以避免误走节点流量。',
  },
  {
    id: 'faq-12',
    category: '入门基础',
    question: '订阅链接（Subscription URL）是什么？',
    answer: '订阅链接是一串包含你账户凭证的 URL，客户端通过它自动拉取机场最新的节点地址、端口、加密方式和分流配置，避免节点 IP 变更后手动逐条修改。',
  },
  {
    id: 'faq-13',
    category: '入门基础',
    question: '订阅链接可以发给别人一起用吗？',
    answer: '不建议。订阅链接等同于你的个人流量钥匙，泄露给他人会导致流量被快速消耗，且多数机场对异常多 IP 并发会有风控或封号限制。',
  },
  {
    id: 'faq-14',
    category: '入门基础',
    question: '本站为什么强调「不承诺绝对稳定或永不跑路」？',
    answer: '跨境网络受国际海缆、运营商策略、服务器机房波动等多重客观因素影响，任何宣称 100% 永久稳定的宣传都不符合工程现实，理性评估与月付试错才是稳妥做法。',
  },

  // 2. 机场与套餐 (14)
  {
    id: 'faq-15',
    category: '机场与套餐',
    question: '新手买机场建议选月付还是年付？',
    answer: '强烈建议首次使用先买一个月的入门套餐，在自己常用的宽带、手机网络和晚高峰时段实测 1–2 周后再决定是否续费或升级长周期。',
  },
  {
    id: 'faq-16',
    category: '机场与套餐',
    question: '什么是一次性流量包（不限时套餐）？适合谁？',
    answer: '一次性流量包没有固定的每月清零日期，流量用完为止。非常适合平时用量很少、只偶尔查资料或作为主用机场之外的应急备用线路。',
  },
  {
    id: 'faq-17',
    category: '机场与套餐',
    question: '什么是「流量倍率」？1x 和 2x 有什么区别？',
    answer: '流量倍率决定实际扣除的账户流量比例。使用 1x 节点消耗 1GB 扣除 1GB；使用 2x 节点消耗 1GB 会扣除 2GB。像边缘节点等标称 1x 的节点，流量消耗更直观。',
  },
  {
    id: 'faq-18',
    category: '机场与套餐',
    question: '为什么有些节点会标 0.5x 或 0.2x？',
    answer: '低倍率节点通常是成本较低的直连、冷门地区或普通中转节点，机场通过降倍率鼓励用户分流下载类大流量请求，减轻核心专线的带宽压力。',
  },
  {
    id: 'faq-19',
    category: '机场与套餐',
    question: '100GB 月流量大概能用多久？',
    answer: '如果主要用于网页检索、文档阅读和 AI 对话，100GB 往往绰绰有余；如果每天看 4K 视频或频繁下载大型镜像，建议选择 200GB–500GB 以上档位。',
  },
  {
    id: 'faq-20',
    category: '机场与套餐',
    question: '「不限同时在线设备」是什么意思？',
    answer: '指不限制你名下同时连接的手机、电脑、平板数量，适合多设备用户或家庭自用；但绝大多数服务商仍禁止将账号公开分享或转售给多人。',
  },
  {
    id: 'faq-21',
    category: '机场与套餐',
    question: '边缘节点 EdgeNova 的年付价格为什么有 ¥89 和 ¥98 两种说法？',
    answer: '不同时期的促销活动或第三方收录快照可能记录过不同价格。本站遵循真实核验原则，明确标注该差异，请你在下单前务必以边缘节点官网实时结算页为准。',
  },
  {
    id: 'faq-22',
    category: '机场与套餐',
    question: '购买机场时优惠码怎么使用？',
    answer: '在官网选好套餐进入订单确认页后，找到「优惠码 / Promo Code」输入框，填入对应折扣码并点击验证，确认折后金额无误再付款。',
  },
  {
    id: 'faq-23',
    category: '机场与套餐',
    question: '月付套餐的流量会在什么时候重置？',
    answer: '常见有两种机制：按购买日每 30 天重置，或每月 1 日统一重置。具体规则需在对应机场的用户面板「我的订阅」中查看。',
  },
  {
    id: 'faq-24',
    category: '机场与套餐',
    question: '机场显示的「在线设备数」是如何统计的？',
    answer: '通常由后端节点统计同一时间段内发起连接的独立来源公网 IP 数量。如果你在公司、家里同时挂着设备，可能被计为 2 个在线 IP。',
  },
  {
    id: 'faq-25',
    category: '机场与套餐',
    question: '为什么有些机场不提供免费试用？',
    answer: '开放无门槛免费试用容易吸引大量自动化脚本注册刷流量，影响正常付费用户的线路质量，因此不少专线机场选择取消免费试用或仅保留低价月付。',
  },
  {
    id: 'faq-26',
    category: '机场与套餐',
    question: '本站 12 家机场的排列顺序代表测速排名吗？',
    answer: '不代表。01–12 的顺序属于商业展示与资料索引顺序，其中仅边缘节点为全站唯一主推品牌，其余 11 家为正常收录，不代表任何客观测速排行。',
  },
  {
    id: 'faq-27',
    category: '机场与套餐',
    question: '什么是独享线路（如部分机场的高价企业档）？',
    answer: '独享线路通常分配独立入口或独立出口 IP，不与其他普通用户混用带宽，适合对 IP 纯净度要求极高的跨境电商或企业团队，普通个人用户一般无需购买。',
  },
  {
    id: 'faq-28',
    category: '机场与套餐',
    question: '流量用完了但还没到重置日怎么办？',
    answer: '多数机场支持在面板购买「流量重置包」或临时叠加一个一次性流量包，具体操作视各家面板功能而定。',
  },

  // 3. 客户端配置 (14)
  {
    id: 'faq-29',
    category: '客户端配置',
    question: 'Windows 电脑目前推荐哪款客户端？',
    answer: '推荐使用仍在积极维护的开源客户端 Clash Verge Rev（基于 Mihomo 内核）或 v2rayN（支持 Xray / sing-box 内核），界面清晰且协议兼容性强。',
  },
  {
    id: 'faq-30',
    category: '客户端配置',
    question: 'macOS（Apple Silicon M 系列芯片）用什么软件好？',
    answer: 'Clash Verge Rev 与 Mihomo Party 原生支持 Apple Silicon 架构；如果你偏好轻量原生体验，也可以考虑付费的 ClashX Pro 替代品如 Stash（macOS 版）或 Surge。',
  },
  {
    id: 'faq-31',
    category: '客户端配置',
    question: 'iOS 手机为什么在中国区 App Store 搜不到 Shadowrocket？',
    answer: 'Shadowrocket（小火箭）等网络工具未在中国大陆区 App Store 上架，需要使用非大陆区（如美区、港区、日区）Apple ID 登录后才能购买下载。',
  },
  {
    id: 'faq-32',
    category: '客户端配置',
    question: 'Android 安卓手机推荐哪个客户端？',
    answer: '主流选择包括 Clash Meta for Android（CMFA）、v2rayNG 以及 FlClash / sing-box 官方客户端，均可通过 GitHub Releases 获取安装包。',
  },
  {
    id: 'faq-33',
    category: '客户端配置',
    question: '什么是 Mihomo 内核？它和以前的 Clash 内核有什么关系？',
    answer: 'Mihomo（原 Clash.Meta）是目前活跃维护的 Clash 兼容内核，支持 VLESS、Hysteria 2、TUIC 等新协议以及更完善的 DNS 与分流规则。',
  },
  {
    id: 'faq-34',
    category: '客户端配置',
    question: 'sing-box 内核适合什么人群？',
    answer: 'sing-box 是新一代通用代理平台，性能和内存控制出色，支持几乎所有现代协议，适合愿意花一点时间熟悉配置文件或使用图形壳的用户。',
  },
  {
    id: 'faq-35',
    category: '客户端配置',
    question: 'Clash Verge Rev 中的「系统代理」和「TUN 模式」有什么区别？',
    answer: '系统代理只引导遵循系统环境变量的浏览器和常规软件；TUN 模式会创建虚拟网卡接管几乎所有应用（含终端 CLI、部分游戏与不走系统代理的桌面软件）。',
  },
  {
    id: 'faq-36',
    category: '客户端配置',
    question: '导入订阅后需要手动更新订阅吗？',
    answer: '建议每周或每当发现节点大面积超时时手动点一次更新订阅，也可以在客户端里开启「定时自动更新（如每 24 小时）」以保持节点列表最新。',
  },
  {
    id: 'faq-37',
    category: '客户端配置',
    question: 'Shadowrocket 中「配置」里的全局路由该选「配置」还是「代理」？',
    answer: '日常使用请选择「配置（Config）」，这样才会按照分流规则让国内直连、海外走节点；选「代理」则相当于所有流量强制走节点。',
  },
  {
    id: 'faq-38',
    category: '客户端配置',
    question: '为什么打开客户端后，终端（PowerShell / Terminal）还是连不上 GitHub？',
    answer: '命令行工具默认不读取系统代理设置。你可以开启客户端的 TUN 模式，或者在终端中手动设置 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量。',
  },
  {
    id: 'faq-39',
    category: '客户端配置',
    question: '同一个机场的订阅可以同时导入电脑和手机吗？',
    answer: '可以。在各端客户端里粘贴同一条订阅链接即可同步节点列表，只需注意账户本身的并发设备或 IP 限制即可。',
  },
  {
    id: 'faq-40',
    category: '客户端配置',
    question: '客户端测速显示的延迟（ms）越低就一定越快吗？',
    answer: '延迟（Ping / URL Test）反映的是首包响应时间，不完全等同于吞吐带宽。高并发下载或看 4K 视频还需要看节点的实际带宽余量与丢包率。',
  },
  {
    id: 'faq-41',
    category: '客户端配置',
    question: '客户端里的「自动选择（URL-Test）」策略组好用吗？',
    answer: '适合对延迟敏感但不想频繁手动切节点的日常浏览；不过如果你需要固定某个地区 IP 登录银行或 AI 账号，建议手动锁定具体地区节点，防止频繁漂移。',
  },
  {
    id: 'faq-42',
    category: '客户端配置',
    question: 'Linux 桌面或服务器如何配置魔法上网？',
    answer: 'Linux 桌面端同样支持 Clash Verge Rev（AppImage/deb/rpm）；无图形界面的服务器通常直接运行 Mihomo 或 sing-box 二进制配合 systemd 服务。',
  },

  // 4. 线路与协议 (14)
  {
    id: 'faq-43',
    category: '线路与协议',
    question: 'IPLC 和 IEPL 专线有什么区别？',
    answer: '两者都是跨国点对点专线。IPLC 属于传统国际私有租赁电路（SDH 等链路），IEPL 基于以太网专线架构，灵活性与带宽扩展性通常更强，实际使用中两者均不经过公网国际出口拥堵段。',
  },
  {
    id: 'faq-44',
    category: '线路与协议',
    question: '什么是 BGP 中转？它和纯直连有什么不同？',
    answer: '直连是由你的宽带直接连向海外服务器，晚高峰易丢包；BGP 中转先让你连接国内多线骨干机房入口，再由机房通过优化路由转发至海外节点，稳定性通常显著高于普通直连。',
  },
  {
    id: 'faq-45',
    category: '线路与协议',
    question: 'Shadowsocks 协议现在还安全、还能用吗？',
    answer: '原版裸连 Shadowsocks 在公网直连环境下抗识别能力较弱，但在机场普遍采用的「国内中转 / IPLC 专线 + AEAD 加密」架构下，Shadowsocks 依然以低开销、高兼容性广泛使用。',
  },
  {
    id: 'faq-46',
    category: '线路与协议',
    question: 'Trojan 协议的主要特点是什么？',
    answer: 'Trojan 将代理流量伪装成标准的 HTTPS（TLS 443 端口）网页访问流量，协议结构简洁、握手开销小，与各类客户端兼容性极佳。',
  },
  {
    id: 'faq-47',
    category: '线路与协议',
    question: 'VLESS 和 VMess 有什么区别？',
    answer: 'VLESS 是 VMess 的轻量化演进版本，移除了对系统时间强依赖的复杂加密头，直接依赖外层 TLS/Reality 提供传输安全，转发效率更高。',
  },
  {
    id: 'faq-48',
    category: '线路与协议',
    question: 'Hysteria 2 协议适合什么网络环境？',
    answer: 'Hysteria 2 基于 QUIC（UDP）与自研拥塞控制，在存在一定丢包率或高延迟的公网直连环境下表现突出；但若本地网络严厉限制 UDP，则可能不如 TCP 类协议稳定。',
  },
  {
    id: 'faq-49',
    category: '线路与协议',
    question: '为什么专线机场的延迟通常比普通公网直连低很多？',
    answer: '专线走的是运营商内部独立传输通道，跳数更少且不受公网国际出口高峰期拥堵与 QoS 丢包影响，因此往返延迟（RTT）更低且抖动更小。',
  },
  {
    id: 'faq-50',
    category: '线路与协议',
    question: '什么是「中转节点」的入口和落地？',
    answer: '「入口」是你本地设备首先连接的国内机房 IP，「落地」是最终向目标网站发起请求的海外服务器 IP。节点名称里的地区通常指落地地区。',
  },
  {
    id: 'faq-51',
    category: '线路与协议',
    question: '什么是家宽 / 原生 IP（Residential / Native IP）？',
    answer: '原生 IP 指该 IP 段的注册地与实际服务器所在国一致且属于当地民用或本土 ISP；相比广播 IP 或常见数据中心 IP，原生 IP 较少触发流媒体风控或人机验证。',
  },
  {
    id: 'faq-52',
    category: '线路与协议',
    question: '为什么有时香港节点比美国节点延迟低，但下载速度反而慢？',
    answer: '香港节点用户最集中，晚高峰单机带宽竞争激烈；美国或冷门地区节点虽然物理距离远（延迟高约 130–180ms），但空闲带宽充足时吞吐速度可能更快。',
  },
  {
    id: 'faq-53',
    category: '线路与协议',
    question: '什么是 DNS 泄漏？怎么理解？',
    answer: '当你的设备虽然通过代理访问网站，但域名解析请求（DNS）却直接发给了本地宽带运营商，就会造成 DNS 泄漏，可能导致分流错乱或海外站点判断地区异常。',
  },
  {
    id: 'faq-54',
    category: '线路与协议',
    question: 'Fake-IP 模式和 Redir-Host 模式有什么区别？',
    answer: 'Fake-IP 会立即返回一个虚拟内网 IP 给应用，省去本地等待真实 DNS 解析的时间，响应更快且能有效防止 DNS 泄漏；Redir-Host 则等待真实解析结果，适合极少数对真实 IP 有依赖的软件。',
  },
  {
    id: 'faq-55',
    category: '线路与协议',
    question: '为什么节点名称里会有「IEPL」「BGP」「01」「02」等编号？',
    answer: '同一地区往往部署了多台入口或落地服务器，编号用于区分不同机房或负载均衡实例；遇到某条拥堵时可手动切换到同地区其他编号节点。',
  },
  {
    id: 'faq-56',
    category: '线路与协议',
    question: 'IPv6 对魔法上网有影响吗？',
    answer: '若本地宽带开启了 IPv6 而代理规则或节点未妥善处理 IPv6 流量，偶尔会出现网页卡顿或规则绕过。可在遇到异常时尝试在客户端关闭 IPv6 或配置 IPv6 分流。',
  },

  // 5. AI 与流媒体 (14)
  {
    id: 'faq-57',
    category: 'AI与流媒体',
    question: '为什么用香港节点经常打不开 ChatGPT 或 Claude？',
    answer: '主流 AI 服务（如 OpenAI、Anthropic、Google Gemini）的可用地区列表均不包含中国香港，因此必须切换到新加坡、日本、台湾、美国或欧洲等受支持地区节点。',
  },
  {
    id: 'faq-58',
    category: 'AI与流媒体',
    question: '访问 AI 工具时经常弹出 403 或人机验证怎么办？',
    answer: '这通常是当前节点出口 IP 被大量用户共享导致信誉分下降。尝试切换同机场的美国、新加坡或冷门地区节点，并清理浏览器 Cookie 后重试。',
  },
  {
    id: 'faq-59',
    category: 'AI与流媒体',
    question: '为什么客户端已经连上日本节点，网页端还是提示「地区不可用」？',
    answer: '最常见原因是 AI 域名没有命中代理规则（走了直连），或者浏览器残留了之前的定位缓存/WebRTC 信息。建议检查规则是否包含 `openai.com`、`claude.ai` 等域名并开启无痕窗口测试。',
  },
  {
    id: 'faq-60',
    category: 'AI与流媒体',
    question: '使用 AI 编程工具（如 Cursor、Copilot、CLI）需要注意什么？',
    answer: '桌面端与命令行工具往往不走浏览器插件，建议开启 Clash Verge Rev 的 TUN 模式，并锁定一个稳定的支持地区节点，避免自动测速频繁切换 IP 触发账号风控。',
  },
  {
    id: 'faq-61',
    category: 'AI与流媒体',
    question: '什么是流媒体「非自制剧解锁」与「仅自制剧」？',
    answer: '例如 Netflix 如果检测到数据中心 IP，可能只允许观看平台自制剧；若节点具备原生 IP 或流媒体解锁策略，则能观看该地区的全部版权库内容。',
  },
  {
    id: 'faq-62',
    category: 'AI与流媒体',
    question: '看 YouTube 4K 卡顿，一定是机场带宽不够吗？',
    answer: '不一定。还可能是本地 Wi-Fi 信号弱、浏览器硬件解码未开启、或者选中了高延迟/高负载的单一节点。可在 YouTube 右键「详细统计信息」中查看 Connection Speed。',
  },
  {
    id: 'faq-63',
    category: 'AI与流媒体',
    question: '如何让 Netflix 走新加坡节点，而 ChatGPT 走美国节点？',
    answer: '在 Clash Verge Rev 等客户端中可以使用分流策略组（如专门的 Streaming 组与 AI 组），分别为不同规则集指定不同的出口地区节点。',
  },
  {
    id: 'faq-64',
    category: 'AI与流媒体',
    question: 'Disney+ 对节点 IP 的要求高吗？',
    answer: '相对较高。Disney+ 对数据中心 IP 封锁较严格，普通广播 IP 常无法加载片单，通常需要机场专门配置流媒体解锁出口。',
  },
  {
    id: 'faq-65',
    category: 'AI与流媒体',
    question: 'TikTok 为什么连上节点还是黑屏或无网络连接？',
    answer: 'TikTok 手机端除了检测 IP，还会读取手机 SIM 卡运营商代码（MCC/MNC）及系统区域语言；网页版通常只需干净的海外节点即可访问。',
  },
  {
    id: 'faq-66',
    category: 'AI与流媒体',
    question: 'Spotify 免费版跨区登录需要注意什么？',
    answer: 'Spotify 免费账号每 14 天会校验一次当前 IP 与账号所属国家是否一致，若长期使用日本节点建议将账号地区也设为日本，或定期切换回对应国家节点。',
  },
  {
    id: 'faq-67',
    category: 'AI与流媒体',
    question: '为什么 Google 搜索总是跳出「异常流量」验证码？',
    answer: '同一共享节点下大量用户同时检索会触发 Google reCAPTCHA。切换到人较少的节点（如冷门地区或高编号节点）通常可明显减少验证码频率。',
  },
  {
    id: 'faq-68',
    category: 'AI与流媒体',
    question: 'AI 语音实时对话功能对网络有什么特殊要求？',
    answer: '实时语音通常依赖 WebRTC 或低抖动长连接，需要低延迟且 UDP 转发正常的节点（客户端开启 UDP 转发），避免在节点间频繁自动切换。',
  },
  {
    id: 'faq-69',
    category: 'AI与流媒体',
    question: '流媒体播放时如何避免客户端日志里出现大量无效报错？',
    answer: '确保客户端内核为最新版本，并关闭不必要的 QUIC 阻断冲突规则（部分场景下阻断 UDP 443 反而能加快 YouTube 回退到稳定 TCP 缓冲）。',
  },
  {
    id: 'faq-70',
    category: 'AI与流媒体',
    question: '同一台电脑同时登录多个海外 AI 账号会互相影响吗？',
    answer: '不同浏览器配置（Profile）或无痕窗口之间 Cookie 隔离即可，网络层面只要出口 IP 稳定在受支持地区通常不会冲突。',
  },

  // 6. 故障排查 (14)
  {
    id: 'faq-71',
    category: '故障排查',
    question: '订阅链接导入失败、提示「Network Error」或超时怎么办？',
    answer: '首先检查订阅链接是否复制完整（不要带空格或中文引号）；其次尝试关闭其他代理后再拉取，或使用机场提供的备用订阅域名/离线下载配置文件导入。',
  },
  {
    id: 'faq-72',
    category: '故障排查',
    question: '节点全部显示「Timeout」或无法测出延迟是什么原因？',
    answer: '最常见原因有三个：本地系统时间偏差超过 1–2 分钟（影响 TLS/VMess 校验）、套餐已到期或流量耗尽、或者机场节点域名更新需要重新拉取订阅。',
  },
  {
    id: 'faq-73',
    category: '故障排查',
    question: '为什么系统时间不准会导致魔法上网连不上？',
    answer: 'TLS 证书校验以及部分代理协议（如 VMess）会核对客户端与服务器的时间戳，偏差过大时服务器会直接拒绝握手。开启系统自动同步网络时间即可解决。',
  },
  {
    id: 'faq-74',
    category: '故障排查',
    question: '关闭客户端后浏览器完全上不了网（提示代理服务器拒绝连接）怎么办？',
    answer: '这是因为客户端异常退出时没有清理 Windows/macOS 的系统代理设置。重新打开客户端正常退出，或在系统「网络设置 → 代理」中手动关闭手动代理开关。',
  },
  {
    id: 'faq-75',
    category: '故障排查',
    question: '开启 TUN 模式后本地局域网（如 NAS、打印机）连不上了怎么办？',
    answer: '检查规则中是否包含了内网网段绕过（如 `192.168.0.0/16`、`10.0.0.0/8`、`172.16.0.0/12`），在 Clash 配置的 `tun.route-exclude-address` 中排除内网段即可。',
  },
  {
    id: 'faq-76',
    category: '故障排查',
    question: '提示端口（如 7890）被占用怎么处理？',
    answer: '说明后台已有另一个代理软件或残留内核进程在运行。打开任务管理器结束旧进程，或在客户端设置里将混合端口修改为其他未占用端口（如 7897）。',
  },
  {
    id: 'faq-77',
    category: '故障排查',
    question: '为什么手机切换 Wi-Fi 和 5G 流量后节点会短暂断流？',
    answer: '网络接口切换时原有 TCP/UDP 连接句柄会失效，客户端需要重新建立握手。若超过 10 秒仍无响应，关闭再重新开启一次代理开关即可快速恢复。',
  },
  {
    id: 'faq-78',
    category: '故障排查',
    question: '导入订阅时提示「YAML Parse Error」或格式不支持？',
    answer: '部分机场默认订阅是 Base64 编码（给 v2rayN/Shadowrocket 用），直接导入 Clash 会报格式错。请在机场面板复制「Clash 专用订阅」链接，或确认客户端支持自动转换。',
  },
  {
    id: 'faq-79',
    category: '故障排查',
    question: '开启代理后微信电脑版发不出图片或腾讯会议掉线？',
    answer: '这往往是误开了「全局模式」或使用了不完善的第三方精简规则。切回「规则模式」并更新内置 GeoIP/Geosite 数据库即可解决。',
  },
  {
    id: 'faq-80',
    category: '故障排查',
    question: '测速延迟正常（50ms），但网页一直转圈打不开？',
    answer: '重点排查 DNS 设置。尝试将客户端的 DNS 模式切换为 Fake-IP，或把上游 DNS 更换为国内加密 DNS（如 `223.5.5.5` / `doh.pub`）配合海外 DoH。',
  },
  {
    id: 'faq-81',
    category: '故障排查',
    question: '浏览器提示「ERR_CONNECTION_RESET」或证书警告？',
    answer: '先确认是否开启了杀毒软件的「HTTPS 扫描」功能（容易与代理 TLS 握手冲突），同时检查节点是否支持当前网站所需协议。',
  },
  {
    id: 'faq-82',
    category: '故障排查',
    question: '为什么连接某些游戏加速或语音软件时延迟很高？',
    answer: '游戏与语音高度依赖 UDP 协议。请确认在客户端设置中勾选了「允许 UDP（UDP Relay）」，并优先选择物理距离更近的港台日新节点。',
  },
  {
    id: 'faq-83',
    category: '故障排查',
    question: 'macOS 安装 Clash Verge Rev 后提示「已损坏，无法打开」怎么办？',
    answer: '这是 macOS Gatekeeper 对未公证开源软件的拦截。确认软件来自官方 GitHub Releases 后，可在终端执行 `xattr -cr /Applications/Clash\\ Verge.app` 解除隔离属性。',
  },
  {
    id: 'faq-84',
    category: '故障排查',
    question: '如何彻底确认我的 DNS 是否存在泄漏？',
    answer: '在浏览器访问 `dnsleaktest.com` 或 `ipleak.net` 并运行标准测试，如果结果中只出现你所连接节点所在国家或上游海外公共 DNS，则说明分流与防泄漏配置正常。',
  },
];
