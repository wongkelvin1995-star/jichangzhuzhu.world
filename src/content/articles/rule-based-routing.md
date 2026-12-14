---
title: 规则分流是什么：规则类型与三种代理模式
h1: 规则分流怎么工作？匹配顺序、常见规则类型，以及规则、全局、直连三种模式的区别
description: 规则分流决定每个连接是走代理、直连还是被拒绝。本文以 mihomo 官方文档为准，说明规则从上到下匹配的原理，对照 DOMAIN、GEOIP、RULE-SET、MATCH 等常用规则类型，解释三种代理模式的区别、国内网站为什么通常直连，以及规则冲突与规则集更新失败的排查思路。
category: 网络基础知识
keyword: 规则分流
secondary: [分流规则, 规则模式, 全局模式, 直连模式]
tags: [internet, clash]
plan: 8
featured: false
publishDate: 2026-12-12
updatedDate: 2026-12-12
related: [/clients/clash/, /knowledge/dns/, /articles/tun-vs-system-proxy/, /articles/what-is-jichang/]
sources:
  - label: "mihomo 官方文档：路由规则 rules（2026-12-12 核对）"
    url: https://wiki.metacubex.one/config/rules/
  - label: "mihomo 官方文档：规则集合 rule-providers（2026-12-12 核对）"
    url: https://wiki.metacubex.one/config/rule-providers/
  - label: "mihomo 官方文档：通用配置 mode 与 GEO 相关选项（2026-12-12 核对）"
    url: https://wiki.metacubex.one/config/general/
  - label: "MetaCubeX/mihomo GitHub 仓库（仓库状态 2026-12-12 核对）"
    url: https://github.com/MetaCubeX/mihomo
---

规则分流，就是客户端对每一个连接逐条对照规则列表，决定它走某个代理节点、直接连接，还是被拒绝。以 mihomo 内核为例，规则按从上到下的顺序匹配，排在上面的优先，命中一条就按它的策略处理，最后一条 MATCH 兜底。这样国内网站可以直连，只有需要的流量才经过节点。

## 规则分流的原理：一个连接是怎么被分配的

每条规则由规则类型、匹配内容、策略三部分组成，部分规则还能附加参数。下面是一个按官方文档写法整理的示例：

```yaml
rules:
  - DOMAIN,ad.com,REJECT
  - DOMAIN-SUFFIX,google.com,PROXY
  - RULE-SET,providername,PROXY
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,PROXY
```

策略可以是 DIRECT（直连）、REJECT（拒绝），也可以是你在配置里定义的代理组名称。上例中的 PROXY 只是示例名称，官方文档的示例里也用 auto、proxy 这类名字。

匹配过程分三步：

1. 连接到来时，内核从第一条规则开始往下比对；
2. 遇到第一条命中的规则，就按它的策略处理，后面的不再看。官方文档提到一个例外：UDP 连接命中的节点不支持 UDP 时，会继续往下匹配；
3. 前面都没命中，就由最后的 MATCH 接住。

**域名和 IP 的区别**：浏览器访问网站时，内核拿到的往往是域名。域名类规则可以直接比对；遇到 GEOIP、IP-CIDR 这类 IP 规则时，内核要先把域名解析成 IP 才能比较。给 IP 规则加上 no-resolve，表示不为这条规则做解析；官方文档也说明，如果前面的规则已经触发过解析，带 no-resolve 的 IP 规则仍会参与匹配。解析本身的原理见[DNS 是怎么工作的](/knowledge/dns/)。

## 常用规则类型对照

| 类型 | 匹配什么 | 官方文档示例 | 要注意的地方 |
| --- | --- | --- | --- |
| DOMAIN | 完整域名 | `DOMAIN,ad.com,REJECT` | 只匹配这个域名本身 |
| DOMAIN-SUFFIX | 域名及其子域名 | `DOMAIN-SUFFIX,google.com,auto` | google.com 与 www.google.com 都会命中 |
| DOMAIN-KEYWORD | 包含关键词的域名 | `DOMAIN-KEYWORD,google,auto` | 范围宽，所有含该词的域名都会命中 |
| GEOIP | 目标 IP 的国家或地区代码 | `GEOIP,CN,DIRECT` | 需要 IP，依赖 GeoIP 数据库 |
| IP-CIDR | 目标 IP 所在网段 | `IP-CIDR,127.0.0.0/8,DIRECT,no-resolve` | IPv6 用 IP-CIDR6 |
| RULE-SET | 引用一个规则集 | `RULE-SET,providername,proxy` | 规则集要先在 rule-providers 中定义 |
| MATCH | 所有连接 | `MATCH,auto` | 放在最后兜底 |

官方文档还列出了 GEOSITE、DOMAIN-REGEX、PROCESS-NAME、AND / OR / NOT 等更多类型，用法以文档为准。

## 规则模式、全局模式、直连模式

配置里的 mode 选项有三个值，官方文档的描述和实际效果如下：

| 模式 | 官方文档描述 | 实际效果 | 适合什么时候 |
| --- | --- | --- | --- |
| rule | 规则匹配（默认值） | 按 rules 逐条分流 | 日常使用 |
| global | 全局代理，需要在 GLOBAL 策略组选择代理或策略 | 所有连接都走所选的节点 | 临时排查某网站打不开是不是规则没命中 |
| direct | 全局直连 | 所有连接都不走代理 | 临时关闭代理效果而不退出客户端 |

要区分的是：模式决定“进入客户端的连接怎么分配”，而“连接会不会进入客户端”由系统代理或 TUN 决定，见[TUN 模式与系统代理的区别](/articles/tun-vs-system-proxy/)。

> **猪猪提示**：全局模式适合排查问题，用完记得切回规则模式，否则国内网站也会绕道节点，既慢又费流量。

## 为什么国内网站通常不走代理

- **路径更短**：国内服务器直连就在国内，绕到境外节点再回来，路径变长，延迟变高。
- **节省流量**：机场多按流量计费，国内视频走代理会白白消耗套餐流量。
- **内容分发更合适**：不少网站用 CDN 按访问者 IP 分配服务器，走代理可能被分到境外节点，反而变慢或看到境外版本的页面。
- **减少账号验证**：一些国内服务可能对境外 IP 登录要求额外验证。

所以很多配置会把国内域名和 `GEOIP,CN` 指向 DIRECT。

## 常见问题：规则冲突与规则集更新失败

### 写了规则却不生效

1. **上面有更宽的规则先命中**：例如 DOMAIN-KEYWORD,google 写在 DOMAIN-SUFFIX,google.com 之前且策略不同，后者就轮不到。把更具体的规则往上放。
2. **规则集已包含该域名**：RULE-SET 排在手写规则前面时，同样会先命中。
3. **IP 规则没有生效**：连接是域名、规则是 IP 类，又加了 no-resolve，就不会为它解析；需要按 IP 匹配时，调整 no-resolve 或改用域名规则。
4. **节点不支持 UDP**：UDP 连接会继续往下匹配，可能落到别的规则上。

排查时，可以看客户端的连接或日志页面（如果提供），确认每个连接命中了哪条规则。

### 规则集更新失败

规则集在 rule-providers 中定义，常用字段有 type（http、file、inline）、url、path、interval（更新间隔，单位秒）、proxy（下载时使用的代理）、behavior（domain、ipcidr、classical）和 format（yaml、text、mrs）。更新失败时，可以依次检查：

- **地址能否访问**：规则集托管在境外时，直连下载可能失败，可以用 proxy 字段指定下载所用的策略；
- **behavior 与 format 是否和文件一致**：官方文档说明 mrs 格式目前只支持 domain 和 ipcidr；
- **path 是否在允许的目录**：出于安全考虑，path 要在启动时 -d 指定的主目录之内，其他位置需通过 SAFE_PATHS 环境变量放行；
- **GeoIP 数据**：GEOIP 规则依赖数据库文件，可以用 geox-url 自定义下载地址，用 geo-auto-update 与 geo-update-interval（单位小时）控制自动更新。

官方文档没有写明下载失败时是否继续使用本地已有的文件，这一点待核实，本文不作推断。

另外，很多机场提供的配置或官方客户端已经内置分流规则，例如[飞V](/providers/flyv/)的品牌资料写明其官方客户端“分流规则已内置”（资料时间 2026-12-09）。自己修改前，先备份原配置。

## 凯文的整理

规则分流的核心只有一句：从上到下，命中即止，MATCH 兜底。理解了这一点，规则冲突多半能靠调整顺序解决；规则集更新失败，则从地址、格式、路径三方面排查。规则语法会随内核版本更新，本文按 2026-12-12 核对的 mihomo 官方文档整理，以文档最新版本为准，客户端层面的更多细节可以看[Clash客户端知识](/clients/clash/)。使用相关网络服务时，请遵守所在地法律法规及相关服务条款。
