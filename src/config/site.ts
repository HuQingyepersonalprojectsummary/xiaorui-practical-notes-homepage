/**
 * 小瑞实用笔记-日记笔记小说写作一站式工具 · 站点与发布配置中心
 * ------------------------------------------------------------
 * 修改本文件即可一键替换你的小红书、Twitter(X)、GitHub、下载地址与购买链接。
 */

export const SITE_CONFIG = {
  brandName: '小瑞实用笔记',
  fullTitle: '小瑞实用笔记-日记笔记小说写作一站式工具',
  brandEn: 'XiaoRui Practical Notes',
  tagline: '日记 · 笔记 · 小说写作一站式本地加密工具',
  description:
    '小瑞实用笔记是一款基于 .NET 10 + WinUI 3 + SQLCipher AES-256 打造的 Windows 本地优先加密写作工作台。融合富文本与 Markdown 双引擎、F11 禅意专注模式、一键今日日记与日历索引、整本字数与每日码字目标、右侧设定集对照、双内核 Vim 模式、历史快照与群晖 NAS / WebDAV 端到端加密同步。',
  version: 'v1.3.1',
  releaseDate: '2026',
  platform: 'Windows 10 / 11 (x64) · 原生 WinUI 3',

  /** 社交媒体链接（可按需替换为个人主页 URL） */
  socials: {
    xiaohongshu: {
      name: '小红书',
      handle: '@小瑞实用笔记',
      url: 'https://www.xiaohongshu.com/user/profile/your-xiaohongshu-id',
      description: '软件更新日志、护眼排版与写作技巧分享',
    },
    twitter: {
      name: 'Twitter / X',
      handle: '@xiaorui_notes',
      url: 'https://x.com/your_twitter_handle',
      description: '独立开发进度、版本动态与写作工作流分享',
    },
    github: {
      name: 'GitHub',
      handle: 'vicky-clair/xiaorui-mknote',
      url: 'https://github.com/vicky-clair/xiaorui-mknote',
      description: '源码动态、问题反馈、功能建议与版本发布',
    },
    bilibili: {
      name: 'B站',
      handle: '小瑞实用笔记',
      url: 'https://space.bilibili.com/your-bilibili-uid',
      description: '视频上手教程、小说写作与 NAS 同步实战演示',
    },
    email: 'cmhujunrui@126.com',
    wechatId: 'xiaorui_notes_kf',
  },

  /** 生成拉起系统邮箱客户端的 mailto 链接 */
  getMailtoHref(
    subject = '【小瑞实用笔记】使用咨询与建议反馈',
    body = '你好小瑞，关于「小瑞实用笔记」我想咨询：\n\n'
  ) {
    const params = new URLSearchParams({ subject, body });
    return `mailto:cmhujunrui@126.com?${params.toString().replace(/\+/g, '%20')}`;
  },

  /** 软件下载链接（唯一官方通道：Microsoft Store 微软应用商店） */
  downloads: {
    microsoftStore: 'https://apps.microsoft.com/detail/9NMZJ78TTWFV',
    releases: 'https://github.com/vicky-clair/xiaorui-mknote/releases',
    changelog: '#features',
  },

  /** 购买渠道链接（唯一官方渠道：Microsoft Store 应用内安全开通） */
  checkoutChannels: [
    {
      id: 'microsoft-store',
      name: 'Microsoft Store 官方应用商店',
      badge: '唯一官方渠道 · 微软签名',
      description: '从微软商店免费下载并开启 7 天试用，在应用右上角「... → 授权与升级」直接通过微软官方收银台开通',
      url: 'https://apps.microsoft.com/detail/9NMZJ78TTWFV',
      accent: 'emerald' as const,
    },
  ],
};

export interface ShowcaseSlide {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'outline',
    label: '三栏全景 · 大纲与对照',
    shortLabel: '大纲与设定对照',
    title: '可自由拖动三栏工作台，长篇大纲与设定集一屏掌控',
    description:
      '左侧管理多级笔记本与标签、一键进入「今日日记」与月度日历；中间支持多标签并行写作与整本总字数统计；右侧随时切换双引擎大纲目录、设定集对照、反向链接与加密附件。',
    image: '/images/showcase-outline.png',
    highlights: ['今日日记 + 月度日历', '大纲 / 对照 / 反链 / 附件', '知识图谱'],
  },
  {
    id: 'split',
    label: '双引擎分屏 · Vim 键盘流',
    shortLabel: '分屏与 Vim',
    title: '富文本 + Markdown 双内核，行内预览 / 分屏 / 阅读秒切',
    description:
      '左侧支持 Markdown 源码、KaTeX 公式、Mermaid 图表与双内核 Vim（支持 V 键蓝底选段直通 Windows 剪贴板、:行号精准跳转），右侧实时渲染，还可按 F11 一键进入纯净禅意写作模式。',
    image: '/images/showcase-split.png',
    highlights: ['行内预览 / 分屏 / 阅读', 'F11 禅意模式 + 打字机居中', '双内核完整 Vim'],
  },
  {
    id: 'clean',
    label: '护眼排版 · 每日码字目标',
    shortLabel: '护眼与码字目标',
    title: '16 套深浅护眼背景、5 种纸感纹理与每日码字进度条',
    description:
      '每篇笔记可独立定制浅色/深色护眼背景、纸张纹理、系统字体、行距与字间距；底部实时追踪「今日已写 / 目标字数」与全笔记本总字数，搭配单篇历史快照改稿无忧。',
    image: '/images/showcase-clean.png',
    highlights: ['16 套护眼预设 + 5 种纸纹', '行距/字间距精细调节', '每日码字目标 + 历史快照'],
  },
];

export interface PricingTier {
  id: 'trial' | 'annual' | 'lifetime';
  name: string;
  badge?: string;
  highlighted?: boolean;
  price: number;
  originalPrice?: number;
  unit: string;
  priceNote: string;
  modalTag: string;
  summary: string;
  features: string[];
  ctaText: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'trial',
    name: '7 天免费试用',
    price: 0,
    unit: '/ 7天',
    priceNote: '全功能零门槛体验 · 无需注册账号',
    modalTag: '7 天全功能免费试用',
    summary: '完整开放全部本地加密写作、双引擎编辑与同步能力，先满意再决定。',
    features: [
      '富文本 + Markdown 双引擎、多标签与固定视觉行号',
      'SQLCipher AES-256 整库加密与 Windows Hello 锁',
      'F11 禅意模式、今日日记日历与每日码字目标',
      '试用期满绝不锁数据，随时导出 .md / .html / PDF',
    ],
    ctaText: '免费下载 · 试用 7 天',
  },
  {
    id: 'annual',
    name: '年度订阅版',
    badge: '轻量之选',
    price: 28,
    unit: '/ 年',
    priceNote: '折合仅 ¥2.3 / 月 · 含全年迭代更新',
    modalTag: '年度订阅 · ¥28 / 年',
    summary: '超轻门槛，全年畅享完整本地加密知识库、长篇写作与私有云同步。',
    features: [
      '解锁全部日记、知识库与长篇小说创作功能',
      '双内核 Vim、双链图谱与右侧设定集/大纲对照',
      '群晖 NAS / WebDAV 端到端加密同步与 U 盘便携',
      '订期内持续更新，到期后数据仍 100% 可读可导出',
    ],
    ctaText: '选择 ¥28 / 年订阅',
  },
  {
    id: 'lifetime',
    name: '终身买断版',
    badge: '限时早鸟价',
    highlighted: true,
    price: 108,
    originalPrice: 168,
    unit: '/ 终身',
    priceNote: '早鸟限时特惠（原价 ¥168）· 一次付费永久使用',
    modalTag: '早鸟限时买断 · 终身有效',
    summary: '早鸟期一次买断永久畅享，无任何后续年费或云存储续费焦虑。',
    features: [
      '永久解锁全站核心功能，彻底告别年费续订',
      '完整包含双内核 Vim、历史快照与 16 套护眼主题',
      '永久支持 NAS / WebDAV 加密同步与 U 盘强口令',
      '持续获取版本迭代升级，支持重装换机延续使用',
    ],
    ctaText: '锁定 ¥108 早鸟终身版',
  },
];

export const FAQ_ITEMS = [
  {
    question: '我的日记和小说手稿怎么保证安全？不联网能正常用吗？',
    answer:
      '软件 100% 本地离线优先，不需要注册任何云账号，且内置 WebView2 离线沙箱强制拦截外部网络请求。全部笔记、截图与图片附件采用 SQLCipher（AES-256）整库加密 + AES-256-GCM 逐对象密文入库，磁盘不残留任何明文图片或文本；还支持 Windows Hello 应用锁、单篇笔记独立密码加密以及回收站隐私锁。',
  },
  {
    question: '支持把全部数据装进 U 盘随身携带吗？',
    answer:
      '支持原生「便携模式」！只需在程序目录同级新建 portable.flag 文件或 Data 文件夹，所有加密数据库、自动备份与配置都会收口到 U 盘目录内，不在宿主机注册表或系统盘留痕；并可在偏好设置中为便携库启用 PBKDF2-SHA512 强口令保护，U 盘不慎遗失也无法被离线读取。',
  },
  {
    question: '多台电脑之间如何同步？支持群晖 NAS 或私有网盘吗？',
    answer:
      '内置端到端加密（E2EE）多策略同步引擎，所有数据在离开本机前均用你的独立同步口令加密为密文，远端无法窥探明文。原生支持群晖 NAS WebDAV / 局域网 SMB 共享、通用 WebDAV 服务器与本地/移动硬盘目录，并提供「双向同步（墓碑防复活）」「保留两者只增不删」「本地为主镜像」「远端为主恢复」4 种策略，顶部一键即可同步。',
  },
  {
    question: '写长篇小说和日常日记分别有哪些专属优化？',
    answer:
      '写小说时可按 F11 开启零栏位禅意专注模式 + 打字机居中滚动，在笔记列表直接查看整本（含子卷）总字数，用底部每日码字目标进度条督促日更，并在右侧「对照」面板钉选人物设定集/剧情大纲边写边改，配合 5 分钟自动加密历史快照随时回滚；写日记时点击「今日日记」自动按月归档，下拉月度日历蓝点回溯每一天。',
  },
  {
    question: '可以从本地 Markdown 文件、HTML 文件夹或旧数据库导入吗？数据会被锁定吗？',
    answer:
      '绝不锁定数据。导入支持多选 .md / .markdown 文件（自动加密收录本地相对路径图片）、网页 HTML 文件夹、.mknote 单文件归档与旧版 SQLite 数据库，并内置严格 SHA-256 全一致判重防止重复导入；导出支持单篇导出 .md（附带 assets 图片）、独立单文件 .html、一键排版导出 A4 PDF，以及按笔记本或全库批量导出。',
  },
  {
    question: '目前支持哪些系统？升级新版会丢失历史笔记吗？',
    answer:
      '软件基于 .NET 10 + WinUI 3 原生打造，专注优化 Windows 10 / 11 (x64) 桌面体验（毫秒级冷启动、原生高 DPI 与系统托盘/全局热键集成）。所有版本升级严格遵守向后兼容零数据丢失契约，直接覆盖安装即可无缝继承全部历史笔记、附件、背景主题与同步配置。',
  },
];
