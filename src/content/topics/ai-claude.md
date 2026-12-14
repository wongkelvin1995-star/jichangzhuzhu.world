---
url: /ai/claude/
title: Claude 是什么：官方入口与隐私设置
h1: Claude 使用须知：Anthropic 官方入口、支持地区政策与数据设置
description: Claude 是 Anthropic 开发的 AI 助手。本页依据 2026-12-12 核对的官方页面，整理 claude.com 与 claude.ai 的关系、桌面与手机应用渠道、官方描述的主要能力、支持地区政策的适用对象、隐私政策与模型改进开关，以及故障时如何查看官方状态页。
keyword: Claude
secondary: [Anthropic, Claude官网, Claude支持地区, Claude隐私设置]
section: AI工具百科
kind: topic
parent: /ai/
tags: [ai]
plan: 32
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/ai/, /ai/chatgpt/, /ai/gemini/, /ai/network-issues/]
sources:
  - label: Claude 官方网站（Anthropic，核对日期 2026-12-12）
    url: https://claude.com/
  - label: Claude 下载页（Anthropic，核对日期 2026-12-12）
    url: https://claude.com/download
  - label: Supported Regions Policy（Anthropic，核对日期 2026-12-12）
    url: https://www.anthropic.com/supported-countries
  - label: Consumer Terms of Service（Anthropic，页面显示 2025-10-08 生效，核对日期 2026-12-12）
    url: https://www.anthropic.com/legal/consumer-terms
  - label: Privacy Policy（Anthropic，页面显示 2026-12-10 生效，核对日期 2026-12-12）
    url: https://www.anthropic.com/legal/privacy
  - label: 模型改进隐私设置说明（Anthropic 隐私帮助中心，核对日期 2026-12-12）
    url: https://privacy.claude.com/en/articles/12109829
  - label: Claude Status 状态页（核对日期 2026-12-12）
    url: https://status.claude.com/
  - label: Claude 帮助中心（核对日期 2026-12-12）
    url: https://support.claude.com/en/
faq:
  - q: 关闭 Claude 的模型改进开关后，已经用于训练的数据会被撤回吗？
    a: 不会。Anthropic 的隐私帮助文章说明，关闭后只是新的对话和编程会话不再进入之后的训练；已经开始的训练和训练完成的模型不受影响，被安全机制标记的对话仍可能用于安全相关用途。
    group: AI工具知识
  - q: 公司在支持地区、本人身在不支持的地区，可以使用 Claude 吗？
    a: 按 Anthropic 的支持地区政策，不可以。政策把实际身处不支持地区的个人列为不受支持对象，即使其所属组织位于支持地区也一样；遇到这种情况应遵守政策，不要借用他人账号。
    group: AI工具知识
---

Claude 是 Anthropic 开发的 AI 助手，官方介绍与下载页在 claude.com，网页版应用在 claude.ai，另有 macOS、Windows 桌面端和手机应用。本页根据 2026-12-12 核对的官方页面，整理 Claude 的官方入口、官方描述的主要能力、支持地区政策、隐私政策与数据设置，以及故障时去哪里查看。当前可用的模型与价格以官方页面为准。

## Claude 是什么，由谁开发

“Claude”既是 Anthropic 的模型系列名称，也是面向用户的助手产品名称。日常说的“用 Claude”，通常指在网页、桌面或手机应用里与它对话；开发者则通过 Anthropic 的开发者平台和 API 调用模型。两者适用的条款不同：个人方案适用《Consumer Terms of Service》，企业、团队方案和 API 另有商业条款。

开发方是 Anthropic。claude.com 首页把 Claude 介绍为 Anthropic 打造的 AI 助手，并提到它以“Constitutional AI”（常译作“宪法式 AI”）方法构建；App Store 上 Claude 应用的开发者显示为 Anthropic PBC（2026-12-12 查看）。模型版本更新频繁，本页不写具体版本号。

## 官方入口与官方 App 渠道

- **介绍与下载**：https://claude.com/ ，定价、下载、产品介绍都在这个域名下。
- **网页应用**：https://claude.ai/ ，登录后使用。访问时有时会先出现一次安全验证页面，这是网站的防护机制，不代表访问了错误的网址。
- **桌面端**：下载页 claude.com/download 提供 macOS 与 Windows 版本，Windows 版也在 Microsoft Store 上架；另有面向 Ubuntu、Debian 的 Linux 测试版。
- **手机端**：下载页提供 App Store 链接，也可以用手机访问 claude.ai/mobile 或扫码跳转；帮助中心分别设有 iOS 与 Android 专区。
- **开发者相关**：状态页列出的 Claude Console（platform.claude.com）、Claude API（api.anthropic.com）和编程工具 Claude Code，都是 Anthropic 官方服务。

判断真伪时，网页看域名是否属于 claude.com、claude.ai 或 anthropic.com；应用看开发者是否为 Anthropic。

## 官方描述的主要能力

claude.com 首页对 Claude 能做什么的描述，可以归纳为四类：

1. **处理信息与写作**：阅读和整理大量资料、头脑风暴、生成文字与代码、讲解知识和辅导学习。
2. **动手执行**：联网搜索、创建文件、运行代码、自动处理日常琐事，并可以交接或定时执行任务。
3. **组织与延续**：跨对话的记忆，项目（Projects）与 Artifacts 等整理成果的方式。
4. **连接其他工具**：通过连接器、插件和技能接入外部服务，另有浏览器扩展和面向办公套件的集成。

功能是否可用取决于方案、平台和地区，以官方页面为准。Anthropic 的消费者条款也写明：输出可能不准确，甚至包含实质性错误，在没有独立核实之前不应依赖。

## 账号与支持地区政策

Anthropic 的《Supported Regions Policy》（anthropic.com/supported-countries）规定，Claude.ai 与 Claude 应用、API 与开发者平台、云平台上的 Claude 模型，都只在列出的国家和地区提供，**未列出的即不受支持**。这份政策的适用对象写得比一般的地区限制更细：

- 实际身处不支持地区的个人，即使其所属组织位于支持地区；
- 在不支持地区注册或总部设在那里的实体，及其用户和员工，即使这些人身处支持地区；
- 由不支持地区的个人或实体直接或间接多数持股、控制的实体，及其用户和员工。

换句话说，Anthropic 判断的不只是“从哪里连上来”，还包括使用者实际所在的位置和所属组织的归属。2026-12-12 打开这份清单时，其中有台湾，没有中国内地、香港和澳门；清单可能调整，以官方页面为准。

《Consumer Terms of Service》（页面显示 2025-10-08 生效）与账号相关的规定包括：须年满 18 周岁或所在地规定的最低年龄（取较严格者）；不得与他人分享账号登录信息、API 密钥或账号凭据；须遵守支持地区政策，不得绕过系统或保护措施。

请遵守所在地法律法规及相关服务条款。所在地不在支持清单内时，应当接受限制，不要尝试规避，也不要使用共享或代注册的账号。

## 隐私与数据设置要点

Anthropic 隐私政策页面显示 2026-12-10 生效，适用于其网站、Claude.ai 及其他产品和服务；企业客户通过商业协议处理的内容不在此列。政策列出的个人信息包括：身份与联系方式、支付信息、输入与输出（提示词、上传内容、连接服务中的内容，以及 Claude 的回复和操作）、反馈（点赞或点踩可能连带整段对话）、设备与连接信息、IP 地址、使用日志和 Cookie；进行年龄或身份验证时，还可能涉及验证资料。

关于训练和保存，有几点值得记住：

- **训练默认与退出**：隐私政策写明，除非你在账号设置中选择退出，Anthropic 可能使用输入和输出训练、改进模型；即使退出，被标记为需要安全审查的内容或你主动反馈的内容，仍可能被使用。
- **开关位置**：隐私帮助中心说明，开关在“设置 → 隐私”中，网页端也可直接访问 claude.ai/settings/data-privacy-controls。关闭后，新的对话和编程会话不再用于之后的训练，但已经开始的训练和训练完成的模型不受影响。
- **语音**：隐私政策写明语音音频默认不保留，用于改进的共享默认关闭。
- **删除**：删除的对话会立即从历史中移除，并在 30 天内从后端系统删除。
- **行使权利**：可在隐私设置中管理数据，或发邮件至 privacy@anthropic.com；欧洲经济区、英国和瑞士用户的数据控制者为 Anthropic Ireland, Limited。

> **猪猪提示**：常见误区是以为关掉模型改进开关就等于删除了数据。这个开关管的是“以后能不能拿来训练”；想让某段对话不再保留，要单独删除它。

## 常见问题与网络故障时去哪看

Claude 的官方状态页是 status.claude.com（旧地址 status.anthropic.com 会跳转过来）。2026-12-12 查看时，组件包括 claude.ai、Claude Console、Claude API、Claude Code 以及云平台上的 Claude 服务等，支持通过邮件、短信、Slack、Webhook、RSS 等方式订阅更新。只有网页打不开而 API 正常，或者反过来，都能从分项状态里看出来。

几类常见情况：

- **提示内容被过滤（Output blocked by content filtering policy）**：这是内容策略层面的拦截，帮助中心有专门说明，与网络无关。
- **登录问题**：帮助中心有登录专题文章，组织账号还涉及单点登录设置。
- **页面加载失败或对话中断**：先看状态页，再按本站 [AI 服务网络问题排查](/ai/network-issues/) 的顺序检查本地网络、浏览器和代理设置。

想对照其他工具的政策，可以看 [ChatGPT](/ai/chatgpt/) 与 [Gemini 使用须知](/ai/gemini/)，或回到 [AI工具百科](/ai/) 首页。

## 结论

Claude 的官方入口集中在 claude.com、claude.ai 两个域名和 Anthropic 发布的应用上，模型与价格以官方页面为准。它的支持地区政策按“人在哪里、组织归属哪里”来界定，比单纯看网络位置更严格；中文读者使用前应先核对清单。隐私方面，训练默认开启、可在隐私设置里关闭，删除的对话 30 天内从后端移除。出现故障时，状态页的分项组件是最快的判断依据。
