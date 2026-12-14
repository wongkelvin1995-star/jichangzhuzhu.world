// 400 个关键词的分组与承接页面（编辑整理）。
// 来源只有三类：总指令列出的词、作者资料库 04 节关键词库、按已上线页面主题扩展的同义/长尾问法。
// 本表不含任何搜索量数据；“竞争风险”为编辑估计，不是工具测量值。
const R = '/recommend/';
export const CLUSTERS = [
  {
    name: '国内机场推荐', quota: 60, items: [
      ['国内机场推荐', R, '总指令'], ['机场推荐', '/', '首页专项指令'], ['2026机场推荐', R], ['2027机场推荐', R], ['年度机场推荐', R], ['好用的机场推荐', R, '作者关键词库'],
      ['稳定机场推荐', R], ['靠谱的机场推荐', R], ['机场排行榜', '/recommend/#ranking', '作者关键词库'], ['2026机场排行榜', '/recommend/#ranking'], ['年度机场排行榜', '/recommend/#ranking', '总指令'], ['机场排名', '/recommend/#ranking'],
      ['机场综合排行', '/recommend/#ranking'], ['机场推荐榜单', '/recommend/#ranking'], ['机场编辑推荐', '/recommend/#ranking'], ['机场选购指南', R], ['机场怎么选', R], ['机场哪家好', R],
      ['哪个机场好用', R], ['翻墙机场推荐', R], ['科学上网机场推荐', R], ['梯子推荐', R, '作者关键词库'], ['好用的机场', '/', '首页专项指令'], ['Clash机场推荐', '/recommend/#clients', '首页专项指令'],
      ['IEPL专线机场推荐', R, '作者关键词库'], ['IPLC专线机场推荐', R, '作者关键词库'], ['原生IP机场推荐', R, '作者关键词库'], ['独享IP机场推荐', R, '作者关键词库'], ['晚高峰不卡的机场', R, '作者关键词库'], ['稳定不掉线的机场推荐', R, '作者关键词库'],
      ['适合长期使用的机场', R, '作者关键词库'], ['长期稳定的老牌机场', '/recommend/#operations', '作者关键词库'], ['iPhone机场推荐', '/recommend/#clients', '作者关键词库'], ['安卓手机机场推荐', '/recommend/#clients', '作者关键词库'], ['Windows电脑机场推荐', '/recommend/#clients', '作者关键词库'], ['Mac机场推荐', '/recommend/#clients', '作者关键词库'],
      ['多设备同时在线的机场', R, '作者关键词库'], ['流媒体解锁机场推荐', R, '作者关键词库'], ['看4K视频用什么机场', R, '作者关键词库'], ['ChatGPT用什么机场', R], ['机场对比', R], ['机场猪猪', '/', '首页专项指令'],
      ['机场客户端支持对比', '/recommend/#clients'], ['机场退款政策对比', '/recommend/#operations'], ['机场节点数量对比', '/recommend/#all-brands'], ['机场稳定性对比', '/recommend/#stability'], ['机场品牌大全', '/providers/', '总指令'], ['机场品牌研究', '/providers/', '首页专项指令'],
      ['机场资料库', '/providers/'], ['机场成立时间', '/providers/'], ['机场综合评分', '/assessment/', '总指令'], ['机场评分标准', '/assessment/'], ['机场测评方法', '/assessment/'], ['机场评分规则', '/assessment/'],
      ['新手第一次买机场怎么选', '/articles/first-purchase-checklist/', '作者关键词库'], ['机场怎么选不踩坑', '/articles/first-purchase-checklist/', '作者关键词库'], ['机场可以试用吗', '/articles/first-purchase-checklist/', '作者关键词库'], ['机场是什么', '/articles/what-is-jichang/'], ['机场是什么意思', '/articles/what-is-jichang/'], ['机场用户面板', '/articles/what-is-jichang/'],
    ],
  },
  {
    name: '网络知识', quota: 50, items: [
      ['网络知识', '/knowledge/', '总指令'], ['网络知识百科', '/knowledge/'], ['网络基础知识', '/knowledge/'], ['机场知识百科', '/knowledge/', '首页专项指令'], ['代理协议', '/knowledge/proxy/'], ['代理协议有哪些', '/knowledge/proxy/'],
      ['代理服务器是什么', '/knowledge/proxy/'], ['SOCKS5是什么', '/knowledge/proxy/'], ['HTTP代理', '/knowledge/proxy/'], ['Shadowsocks是什么', '/knowledge/proxy/'], ['VMess协议', '/knowledge/proxy/'], ['VLESS协议', '/knowledge/proxy/'],
      ['Trojan协议', '/knowledge/proxy/'], ['Hysteria2协议', '/knowledge/proxy/'], ['TUIC协议', '/knowledge/proxy/'], ['代理协议区别', '/knowledge/proxy/'], ['DNS是什么', '/knowledge/dns/'], ['DNS解析过程', '/knowledge/dns/'],
      ['DNS污染', '/knowledge/dns/'], ['DNS劫持', '/knowledge/dns/'], ['加密DNS', '/knowledge/dns/'], ['DoH是什么', '/knowledge/dns/'], ['DoT是什么', '/knowledge/dns/'], ['fake-ip模式', '/knowledge/dns/'],
      ['DNS泄露', '/knowledge/dns/'], ['延迟是什么', '/knowledge/network-quality/'], ['丢包是什么', '/knowledge/network-quality/'], ['网络抖动是什么', '/knowledge/network-quality/'], ['带宽是什么', '/knowledge/network-quality/'], ['延迟和带宽的区别', '/knowledge/network-quality/'],
      ['丢包率', '/knowledge/network-quality/'], ['网络质量指标', '/knowledge/network-quality/'], ['ping值', '/knowledge/network-quality/'], ['网络延迟', '/knowledge/network-quality/', '作者关键词库'], ['RTT往返时间', '/knowledge/network-quality/'], ['测速结果怎么看', '/knowledge/network-quality/'],
      ['规则分流', '/articles/rule-based-routing/'], ['规则分流是什么', '/articles/rule-based-routing/'], ['分流规则', '/articles/rule-based-routing/'], ['全局模式和规则模式', '/articles/rule-based-routing/'], ['直连模式', '/articles/rule-based-routing/'], ['规则集', '/articles/rule-based-routing/'],
      ['节点是什么意思', '/articles/what-is-jichang/'], ['订阅是什么意思', '/articles/what-is-jichang/'], ['机场订阅和节点的关系', '/articles/what-is-jichang/'], ['TUN模式', '/articles/tun-vs-system-proxy/'], ['系统代理', '/articles/tun-vs-system-proxy/'], ['TUN模式和系统代理的区别', '/articles/tun-vs-system-proxy/'],
      ['虚拟网卡模式', '/articles/tun-vs-system-proxy/'], ['网络知识入门', '/knowledge/'],
    ],
  },
  {
    name: '科学上网', quota: 40, items: [
      ['科学上网', '/knowledge/internet/', '总指令'], ['科学上网是什么', '/knowledge/internet/'], ['科学上网原理', '/knowledge/internet/'], ['科学上网知识', '/knowledge/internet/'], ['机场VPN', '/knowledge/internet/', '首页专项指令'], ['科学上网合规', '/knowledge/internet/'],
      ['科学上网注意事项', '/knowledge/internet/'], ['科学上网风险', '/knowledge/internet/'], ['翻墙是什么意思', '/knowledge/internet/'], ['上网工具推荐', '/clients/', '首页专项指令'], ['VPN和代理的区别', '/knowledge/internet/'], ['VPN服务', '/knowledge/internet/', '作者关键词库'],
      ['网络加速器', '/knowledge/internet/', '作者关键词库'], ['加速器和机场的区别', '/knowledge/internet/'], ['代理上网', '/knowledge/internet/'], ['翻墙出海', '/knowledge/overseas/', '总指令'], ['出海网络', '/knowledge/overseas/'], ['跨境电商网络', '/knowledge/overseas/'],
      ['跨境电商用什么IP', '/knowledge/overseas/', '作者关键词库'], ['外贸办公网络加速方案', '/knowledge/overseas/', '作者关键词库'], ['远程办公用什么梯子', '/knowledge/overseas/', '作者关键词库'], ['远程办公网络', '/knowledge/overseas/'], ['海外办公网络', '/knowledge/overseas/'], ['出海业务网络需求', '/knowledge/overseas/'],
      ['外贸网络', '/knowledge/overseas/'], ['海外资料查询', '/knowledge/overseas/'], ['跨境网络合规', '/knowledge/overseas/'], ['固定IP办公', '/knowledge/overseas/'], ['国际出口', '/articles/peak-hour-slowdown/'], ['国际出口带宽', '/articles/peak-hour-slowdown/'],
      ['外网访问慢', '/articles/peak-hour-slowdown/'], ['外网晚上很慢', '/articles/peak-hour-slowdown/'], ['翻墙软件', '/clients/'], ['科学上网工具', '/clients/'], ['科学上网客户端', '/clients/'], ['科学上网节点', '/network/stable-nodes/'],
      ['科学上网订阅', '/subscription/'], ['科学上网免费', '/security/free-nodes/'], ['科学上网安全', '/security/fake-websites/'], ['科学上网新手', '/knowledge/'],
    ],
  },
  {
    name: '魔法梯子', quota: 30, items: [
      ['魔法梯子', '/knowledge/magic/', '总指令'], ['魔法梯子是什么', '/knowledge/magic/'], ['魔法梯子是什么意思', '/knowledge/magic/'], ['魔法上网', '/knowledge/magic/'], ['魔法上网是什么意思', '/knowledge/magic/'], ['梯子是什么意思', '/knowledge/magic/'],
      ['翻墙梯子', '/knowledge/magic/'], ['挂梯子是什么意思', '/knowledge/magic/'], ['开魔法是什么意思', '/knowledge/magic/'], ['梯子和机场的区别', '/knowledge/magic/'], ['机场梯子', '/knowledge/magic/'], ['上网俚语', '/knowledge/magic/'],
      ['机场黑话', '/knowledge/magic/'], ['科学上网俚语', '/knowledge/magic/'], ['魔法网络', '/knowledge/magic/'], ['魔法工具', '/knowledge/magic/'], ['魔法梯子合法吗', '/knowledge/magic/'], ['魔法梯子安全吗', '/knowledge/magic/'],
      ['梯子', '/knowledge/magic/'], ['上网梯子', '/knowledge/magic/'], ['梯子怎么选', R], ['便宜梯子', '/topics/value/'], ['免费梯子', '/security/free-nodes/'], ['梯子跑路', '/security/provider-risk/'],
      ['梯子订阅', '/subscription/'], ['梯子客户端', '/clients/'], ['梯子节点', '/network/stable-nodes/'], ['梯子晚上慢', '/articles/peak-hour-slowdown/'], ['机场和梯子是一回事吗', '/articles/what-is-jichang/'], ['梯子用户面板', '/articles/what-is-jichang/'],
    ],
  },
  {
    name: '客户端', quota: 50, items: [
      ['代理客户端', '/clients/'], ['代理客户端怎么选', '/clients/'], ['代理内核', '/clients/'], ['Clash节点', '/clients/clash/', '总指令'], ['Clash', '/clients/clash/'], ['Clash客户端', '/clients/clash/', '作者关键词库'],
      ['Clash订阅', '/clients/clash/'], ['Clash配置文件', '/clients/clash/'], ['Clash代理组', '/clients/clash/'], ['Clash规则', '/clients/clash/'], ['Clash导入订阅', '/clients/clash/'], ['mihomo', '/clients/clash/'],
      ['Clash Meta', '/clients/clash/'], ['Clash Verge Rev', '/clients/clash/'], ['Clash for Windows停更', '/clients/clash/'], ['Clash内核', '/clients/clash/'], ['FlClash', '/clients/clash/'], ['Clash Party', '/clients/clash/'],
      ['v2rayN', '/clients/v2rayn/', '总指令'], ['v2rayN订阅', '/clients/v2rayn/'], ['v2rayN是什么', '/clients/v2rayn/'], ['机场客户端', '/clients/', '首页专项指令'], ['v2rayN下载渠道', '/clients/v2rayn/'], ['v2rayN订阅分组', '/clients/v2rayn/'],
      ['v2rayNG', '/clients/v2rayn/'], ['Xray内核', '/clients/v2rayn/'], ['sing-box', '/clients/'], ['Hiddify', '/clients/'], ['Shadowrocket', '/clients/shadowrocket/', '总指令'], ['小火箭', '/clients/shadowrocket/', '总指令'],
      ['小火箭怎么下载', '/clients/shadowrocket/'], ['小火箭订阅导入', '/clients/shadowrocket/'], ['小火箭国区', '/clients/shadowrocket/'], ['小火箭共享账号', '/clients/shadowrocket/'], ['iOS代理客户端', '/clients/shadowrocket/'], ['Stash', '/clients/shadowrocket/'],
      ['Quantumult X', '/clients/shadowrocket/'], ['Surge', '/clients/shadowrocket/'], ['Loon', '/clients/shadowrocket/'], ['第三方订阅链接', '/subscription/', '总指令'], ['订阅链接', '/subscription/'], ['订阅链接格式', '/subscription/'],
      ['订阅转换', '/subscription/'], ['订阅链接怎么获取', '/subscription/'], ['订阅更新失败', '/articles/subscription-update-failed/'], ['订阅导入失败', '/articles/subscription-update-failed/'], ['官方客户端和第三方客户端', '/articles/official-vs-third-party-client/'], ['机场官方客户端', '/articles/official-vs-third-party-client/'],
      ['TUN模式怎么开', '/articles/tun-vs-system-proxy/'], ['Windows代理客户端', '/clients/'],
    ],
  },
  {
    name: '稳定节点及线路', quota: 40, items: [
      ['稳定节点', '/network/stable-nodes/', '总指令'], ['稳定节点怎么判断', '/network/stable-nodes/'], ['节点稳定性', '/network/stable-nodes/'], ['网络稳定性', '/network/stable-nodes/', '作者关键词库'], ['节点掉线', '/network/stable-nodes/'], ['节点超时', '/network/stable-nodes/'],
      ['机场节点', '/network/stable-nodes/', '作者关键词库'], ['机场测速', '/network/stable-nodes/', '作者关键词库'], ['IEPL专线机场', '/network/dedicated-lines/', '首页专项指令'], ['IPLC', '/network/dedicated-lines/', '总指令'], ['IEPL', '/network/dedicated-lines/', '总指令'], ['IPLC和IEPL的区别', '/network/dedicated-lines/'],
      ['IPLC专线', '/network/dedicated-lines/', '作者关键词库'], ['IEPL专线', '/network/dedicated-lines/', '作者关键词库'], ['专线机场', '/network/dedicated-lines/'], ['BGP线路', '/network/dedicated-lines/'], ['跨境专线', '/network/dedicated-lines/'], ['原生IP', '/network/ip/', '总指令'],
      ['原生IP是什么', '/network/ip/'], ['住宅IP', '/network/ip/'], ['家宽IP', '/network/ip/'], ['广播IP', '/network/ip/'], ['独享IP', '/network/ip/', '作者关键词库'], ['IP纯净度', '/network/ip/', '作者关键词库'],
      ['IP检测', '/network/ip/', '作者关键词库'], ['出口IP', '/network/ip/'], ['节点延迟截图', '/articles/read-latency-screenshots/'], ['节点延迟怎么看', '/articles/read-latency-screenshots/'], ['延迟测试和速度测试', '/articles/read-latency-screenshots/'], ['节点地区选择', '/articles/node-regions-guide/'],
      ['香港节点和日本节点', '/articles/node-regions-guide/'], ['新加坡节点', '/articles/node-regions-guide/'], ['美国节点', '/articles/node-regions-guide/'], ['节点倍率', '/articles/node-multiplier/'], ['节点倍率是什么', '/articles/node-multiplier/'], ['IPLC专线机场', '/network/dedicated-lines/', '首页专项指令'],
      ['晚高峰变慢', '/articles/peak-hour-slowdown/'], ['晚高峰网速慢', '/articles/peak-hour-slowdown/'], ['中转线路', '/articles/relay-direct-dedicated/'], ['中转和直连的区别', '/articles/relay-direct-dedicated/'],
    ],
  },
  {
    name: 'AI工具', quota: 40, items: [
      ['AI工具', '/ai/', '总指令'], ['AI工具百科', '/ai/'], ['AI工具官方入口', '/ai/'], ['AI工具地区政策', '/ai/'], ['AI工具隐私', '/ai/'], ['ChatGPT', '/ai/chatgpt/', '总指令'],
      ['ChatGPT是什么', '/ai/chatgpt/'], ['ChatGPT官网', '/ai/chatgpt/'], ['ChatGPT官方入口', '/ai/chatgpt/'], ['ChatGPT支持地区', '/ai/chatgpt/'], ['ChatGPT隐私设置', '/ai/chatgpt/'], ['ChatGPT数据训练', '/ai/chatgpt/'],
      ['ChatGPT临时聊天', '/ai/chatgpt/'], ['ChatGPT账号共享', '/ai/chatgpt/'], ['Claude', '/ai/claude/', '总指令'], ['Claude是什么', '/ai/claude/'], ['Claude官网', '/ai/claude/'], ['Claude支持地区', '/ai/claude/'],
      ['Claude隐私设置', '/ai/claude/'], ['Anthropic', '/ai/claude/'], ['Claude下载', '/ai/claude/'], ['Gemini', '/ai/gemini/'], ['Gemini是什么', '/ai/gemini/'], ['Gemini官网', '/ai/gemini/'],
      ['Gemini可用地区', '/ai/gemini/'], ['Gemini隐私', '/ai/gemini/'], ['Gemini登录要求', '/ai/gemini/'], ['DeepSeek', '/ai/deepseek/'], ['DeepSeek是什么', '/ai/deepseek/'], ['DeepSeek官网', '/ai/deepseek/'],
      ['DeepSeek隐私政策', '/ai/deepseek/'], ['DeepSeek API', '/ai/deepseek/'], ['DeepSeek深度思考', '/ai/deepseek/'], ['AI网络问题', '/ai/network-issues/'], ['ChatGPT打不开', '/ai/network-issues/'], ['Claude打不开', '/ai/network-issues/'],
      ['AI对话中断', '/ai/network-issues/'], ['AI工具地区限制', '/ai/network-issues/'], ['AI工具节点选择', '/articles/node-regions-guide/'], ['用AI需要什么网络', '/ai/network-issues/'],
    ],
  },
  {
    name: '套餐价格', quota: 30, items: [
      ['机场价格', '/pricing/', '总指令'], ['机场套餐价格', '/pricing/'], ['机场套餐', '/pricing/', '作者关键词库'], ['机场年付折月', '/pricing/'], ['机场每GB价格', '/pricing/'], ['机场流量包价格', '/pricing/'],
      ['性价比机场', '/topics/value/', '总指令'], ['高性价比机场怎么选', '/topics/value/', '作者关键词库'], ['便宜好用的机场推荐', '/recommend/#per-gb', '作者关键词库'], ['学生党平价机场推荐', '/recommend/#entry', '作者关键词库'], ['月付机场推荐', '/recommend/#entry', '作者关键词库'], ['大流量机场套餐推荐', '/topics/value/', '作者关键词库'],
      ['便宜机场', '/topics/value/'], ['机场套餐怎么选', '/articles/how-to-read-plans/'], ['机场套餐类型', '/articles/how-to-read-plans/'], ['流量重置', '/articles/how-to-read-plans/'], ['每GB成本', '/articles/cost-per-gb/'], ['每GB成本怎么算', '/articles/cost-per-gb/'],
      ['高性价比机场', '/topics/value/', '首页专项指令'], ['第一次买机场', '/articles/first-purchase-checklist/'], ['买机场注意事项', '/articles/first-purchase-checklist/'], ['机场退款', '/articles/first-purchase-checklist/'], ['机场优惠码', '/articles/coupon-and-long-term/'], ['长周期折扣', '/articles/coupon-and-long-term/'],
      ['年付划算吗', '/articles/coupon-and-long-term/'], ['不限时流量包', '/articles/traffic-pack-vs-monthly/'], ['不限时流量套餐机场', '/articles/traffic-pack-vs-monthly/', '作者关键词库'], ['按量付费机场推荐', '/recommend/#prices', '作者关键词库'], ['设备数限制', '/articles/device-limits/'], ['大流量机场', '/topics/value/', '首页专项指令'],
    ],
  },
  {
    name: '网络安全', quota: 30, items: [
      ['跑路机场', '/security/provider-risk/', '总指令'], ['机场跑路', '/security/provider-risk/'], ['机场跑路怎么办', '/security/provider-risk/'], ['如何判断机场跑路', '/security/provider-risk/'], ['机场停运', '/security/provider-risk/'], ['机场失联', '/security/provider-risk/'],
      ['机场风险观察', '/security/provider-risk/', '作者关键词库'], ['机场临时维护', '/security/provider-risk/'], ['永久免费节点', '/security/free-nodes/', '总指令'], ['免费节点', '/security/free-nodes/'], ['免费机场', '/security/free-nodes/'], ['免费节点安全吗', '/security/free-nodes/'],
      ['免费节点风险', '/security/free-nodes/'], ['机场试用', '/security/free-nodes/'], ['假机场官网', '/security/fake-websites/', '总指令'], ['机场官网真假', '/security/fake-websites/'], ['仿冒官网', '/security/fake-websites/'], ['钓鱼网站识别', '/security/fake-websites/'],
      ['相似域名', '/security/fake-websites/'], ['订阅链接泄露', '/articles/subscription-leak/'], ['订阅泄露怎么办', '/articles/subscription-leak/'], ['重置订阅链接', '/articles/subscription-leak/'], ['共享账号风险', '/articles/subscription-leak/'], ['来源不明客户端', '/articles/unknown-client-risk/'],
      ['破解版客户端', '/articles/unknown-client-risk/'], ['客户端安全', '/articles/unknown-client-risk/'], ['低价机场风险', '/security/provider-risk/'], ['网络安全知识', '/security/fake-websites/'], ['防欺骗', '/security/fake-websites/'], ['机场骗局', '/security/fake-websites/'],
    ],
  },
  {
    name: '品牌长尾', quota: 30, items: [
      ['灵动云机场', '/providers/lingdongyun/'], ['灵动云怎么样', '/providers/lingdongyun/'], ['暮光加速机场', '/providers/muguang/'], ['暮光加速怎么样', '/providers/muguang/'], ['微风网络机场', '/providers/weifeng/'], ['微风网络怎么样', '/providers/weifeng/'],
      ['飞猫云机场', '/providers/feimaoyun/'], ['飞猫云怎么样', '/providers/feimaoyun/'], ['大佬云机场', '/providers/dalaoyun/'], ['大佬云怎么样', '/providers/dalaoyun/'], ['FLYV机场', '/providers/flyv/'], ['飞V机场怎么样', '/providers/flyv/'],
      ['浪网机场', '/providers/langwang/'], ['浪网怎么样', '/providers/langwang/'], ['隐形人机场', '/providers/yinxingren/'], ['隐形人机场怎么样', '/providers/yinxingren/'], ['梯子云机场', '/providers/tiziyun/'], ['梯子云怎么样', '/providers/tiziyun/'],
      ['无忧连接机场', '/providers/wuyou/'], ['无忧连接怎么样', '/providers/wuyou/'], ['Firefly机场', '/providers/firefly/'], ['Firefly机场怎么样', '/providers/firefly/'], ['全球云机场', '/providers/quanqiuyun/'], ['全球云怎么样', '/providers/quanqiuyun/'],
      ['唯兔云机场', '/providers/weituyun/'], ['灵猫网络机场', '/providers/lingmao/'], ['跨界云机场', '/providers/kuajieyun/'], ['光速云机场', '/providers/guangsuyun/'], ['极连云机场', '/providers/jilianyun/'], ['宇宙云机场', '/providers/yuzhouyun/'],
    ],
  },
];
