export type Locale = 'zh' | 'en' | 'ja';

export const SUPPORTED_LOCALES: Locale[] = ['zh', 'en', 'ja'];

export const LOCALE_META: Record<
  Locale,
  { label: string; shortLabel: string; htmlLang: string; path: string }
> = {
  zh: { label: '简体中文', shortLabel: '中文', htmlLang: 'zh-CN', path: '/' },
  en: { label: 'English', shortLabel: 'EN', htmlLang: 'en', path: '/en/' },
  ja: { label: '日本語', shortLabel: '日本語', htmlLang: 'ja', path: '/ja/' },
};

export interface ShowcaseSlideCopy {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface FeatureTabCopy {
  id: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  spotlight: string;
  imageTransform: string;
}

export interface PricingTierCopy {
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

export interface FaqItemCopy {
  question: string;
  answer: string;
}

export interface PageDictionary {
  meta: {
    title: string;
    description: string;
    skipToContent: string;
  };
  brand: {
    name: string;
    fullTitle: string;
    tagline: string;
    platform: string;
  };
  nav: {
    ariaMain: string;
    ariaMobile: string;
    openMenu: string;
    closeMenu: string;
    downloadCta: string;
    mobileDownloadCta: string;
    langSwitcherLabel: string;
    links: {
      demo: string;
      features: string;
      offline: string;
      pricing: string;
      faq: string;
    };
  };
  hero: {
    headlineStart: string;
    headlineAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    platformHint: string;
    leftCardTitle: string;
    leftCardWords: string;
    leftCardCaption: string;
    rightCardGraph: string;
    rightCardTabs: [string, string, string];
  };
  showcase: {
    tablistLabel: string;
    windowTitlePrefix: string;
    zoomButton: string;
    zoomAriaPrefix: string;
    lightboxLabel: string;
    closePreview: string;
    prevSlide: string;
    nextSlide: string;
    slides: ShowcaseSlideCopy[];
  };
  features: {
    headingLine1: string;
    headingLine2: string;
    intro: string;
    realScreenshotLabel: string;
    spotlightPrefix: string;
    winuiBadge: string;
    tabs: FeatureTabCopy[];
  };
  offline: {
    bezelSubtitle: string;
    imgAlt: string;
    pills: [string, string, string];
    headingLine1: string;
    headingLine2: string;
    p1Before: string;
    p1Strong1: string;
    p1Middle: string;
    p1Strong2: string;
    p1After: string;
    p2Before: string;
    p2Strong: string;
    p2After: string;
    privacyLink: string;
    privacyHref: string;
    faqLink: string;
  };
  pricing: {
    heading: string;
    subtitleParts: {
      beforeTrial: string;
      trialStrong: string;
      beforeAnnual: string;
      annualStrong: string;
      beforeLifetime: string;
      lifetimeStrong: string;
      afterLifetime: string;
    };
    trust: {
      signed: string;
      privacy: string;
      noLockIn: string;
    };
    originalPricePrefix: string;
    trialFootnote: string;
    lifetimeFootnote: string;
    storeCaptionPrefix: string;
    storeName: string;
    storeCaptionSuffix: string;
    policyTrigger: string;
    policies: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
    ];
    modal: {
      closeLabel: string;
      trialLeadBefore: string;
      trialLeadStrong: string;
      trialLeadAfter: string;
      trialDownloadBtn: string;
      trialSocialLead: string;
      trialSocialOr: string;
      steps: [string, string, string];
      channelName: string;
      channelBadge: string;
      channelDesc: string;
      wechatLabel: string;
      copyBtn: string;
      copiedBtn: string;
      copyErrorBtn: string;
      copiedAria: string;
      copyErrorAria: string;
      emailLabel: string;
      emailBtn: string;
      emailSubjectPrefix: string;
      emailBodyPrefix: string;
    };
    tiers: PricingTierCopy[];
  };
  faq: {
    heading: string;
    intro: string;
    xhsLink: string;
    bilibiliLink: string;
    weiboLink: string;
    emailLinkPrefix: string;
    items: FaqItemCopy[];
  };
  community: {
    heading: string;
    subtitle: string;
    xhsName: string;
    xhsDesc: string;
    bilibiliName: string;
    bilibiliDesc: string;
    weiboName: string;
    weiboDesc: string;
    emailName: string;
  };
  footer: {
    taglineSuffix: string;
    colProduct: string;
    colCommunity: string;
    colSupport: string;
    links: {
      demo: string;
      features: string;
      offline: string;
      pricing: string;
      xhs: string;
      bilibili: string;
      weibo: string;
      emailPrefix: string;
      privacy: string;
      faq: string;
      githubIssues: string;
    };
    copyrightSuffix: string;
    backToTop: string;
  };
  mailto: {
    defaultSubject: string;
    defaultBody: string;
  };
}

export const TRANSLATIONS: Record<Locale, PageDictionary> = {
  zh: {
    meta: {
      title: '小瑞实用笔记-日记笔记小说写作一站式工具',
      description:
        '小瑞实用笔记是一款基于 .NET 10 + WinUI 3 + SQLCipher AES-256 打造的 Windows 本地优先加密写作工作台。融合富文本与 Markdown 双引擎、F11 禅意专注模式、一键今日日记与日历索引、整本字数与每日码字目标、右侧设定集对照、双内核 Vim 模式、历史快照与群晖 NAS / WebDAV 端到端加密同步。',
      skipToContent: '跳至正文内容',
    },
    brand: {
      name: '小瑞实用笔记',
      fullTitle: '小瑞实用笔记-日记笔记小说写作一站式工具',
      tagline: '日记 · 笔记 · 小说写作一站式本地加密工具',
      platform: 'Windows 10 / 11 (x64) · 原生 WinUI 3',
    },
    nav: {
      ariaMain: '主导航',
      ariaMobile: '移动端主导航',
      openMenu: '打开导航菜单',
      closeMenu: '关闭导航菜单',
      downloadCta: '微软商店下载',
      mobileDownloadCta: '前往 Microsoft Store 免费试用 7 天',
      langSwitcherLabel: '切换页面语言',
      links: {
        demo: '实景演示',
        features: '核心功能',
        offline: '加密同步',
        pricing: '版本定价',
        faq: '常见问题',
      },
    },
    hero: {
      headlineStart: '提笔记录，',
      headlineAccent: '灵感成章。',
      subtitle:
        '基于 Windows 原生 WinUI 3 与 AES-256 整库加密构建。集富文本与 Markdown 双引擎、F11 禅意模式、今日日记日历、设定集对照与群晖 NAS 端到端同步于一体。',
      primaryCta: 'Microsoft Store 免费试用 7 天',
      secondaryCta: '查看实景界面',
      platformHint: 'Windows 10/11 原生 · 零账号纯本地 · 支持 U 盘便携',
      leftCardTitle: '今日日记',
      leftCardWords: '718 / 2,000 字',
      leftCardCaption: 'Daily Writing',
      rightCardGraph: '[[双链图谱]]',
      rightCardTabs: ['大纲', '对照', '反链'],
    },
    showcase: {
      tablistLabel: '软件界面实景视图切换',
      windowTitlePrefix: '小瑞实用笔记',
      zoomButton: '高清放大预览',
      zoomAriaPrefix: '高清放大查看：',
      lightboxLabel: '软件截图高清预览',
      closePreview: '关闭高清预览',
      prevSlide: '上一张',
      nextSlide: '下一张',
      slides: [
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
      ],
    },
    features: {
      headingLine1: '一本装下，',
      headingLine2: '日记、笔记与长篇创作。',
      intro:
        '告别在好几个编辑器之间来回切换。把灵感随记、技术博客、项目资料与小说手稿统一收纳，既轻量顺手，又足够专业。',
      realScreenshotLabel: '真实桌面端界面截图',
      spotlightPrefix: '当前聚焦：',
      winuiBadge: 'WinUI 3 实景',
      tabs: [
        {
          id: 'notebooks',
          title: '多级笔记本、双引擎大纲与右侧设定对照',
          description:
            '左侧清晰管理多级笔记本与标签，支持列表级整本总字数统计；右侧抽屉一屏聚合 Markdown 与富文本大纲目录、设定集/大纲双篇对照（边看边微调）、反向链接与加密附件，配合力导向知识图谱秒速串联灵感。',
          image: '/images/showcase-outline.png',
          badge: '大纲 · 设定对照 · 反链 · 知识图谱',
          spotlight: '右侧大纲 / 对照 / 反向链接面板展开',
          imageTransform: 'scale-[1.06] origin-right',
        },
        {
          id: 'editor',
          title: '富文本 + Markdown 双引擎，F11 禅意专注写作',
          description:
            '同一套软件混写富文本（单按钮取色、表格、行排序/去重）与 Markdown（行内预览 / 分屏 / 阅读三态、YAML 属性、KaTeX 公式、Mermaid 图表与 150+ 离线 Emoji）。按 F11 一键隐藏全部栏位并开启打字机居中滚动。',
          image: '/images/showcase-split.png',
          badge: '双内核编辑器 · F11 禅意模式 · 打字机居中',
          spotlight: '行内预览 / 分屏 / 阅读三态宽屏视图',
          imageTransform: 'scale-100 origin-center',
        },
        {
          id: 'vim-theme',
          title: '双内核深度 Vim、固定视觉行号与 16 套护眼主题',
          description:
            '富文本与 Markdown 均内置完整 Vim 模式（支持 V 键蓝底选段直通 Windows 剪贴板、:行号置顶直达、中文输入法友好）与不跳变的固定视觉行号；搭配浅色 8 套 + 深色 8 套护眼背景、5 种纸张纹理与行距/字间距精细调节。',
          image: '/images/showcase-clean.png',
          badge: '双内核 Vim · 固定视觉行号 · 16 套护眼主题',
          spotlight: '极简纯白主题 + 底部 Vim NORMAL 状态栏',
          imageTransform: 'scale-[1.05] origin-bottom',
        },
        {
          id: 'diary-novel',
          title: '今日日记日历、每日码字目标与历史快照',
          description:
            '顶部「今日日记」自动按月归档并附月度日历蓝点索引；底部实时追踪每日码字目标与整本总字数；内置 5 分钟自动加密历史快照、纯内存区域截图（Ctrl+Shift+A）与桌面置顶便签，改稿与灵感收集都顺手。',
          image: '/images/showcase-outline.png',
          badge: '今日日记 · 码字目标 · 快照与截屏',
          spotlight: '左上角「今日日记」入口 + 笔记本总字数统计',
          imageTransform: 'scale-[1.12] origin-top-left',
        },
      ],
    },
    offline: {
      bezelSubtitle: 'SQLCIPHER AES-256 · E2EE SYNC',
      imgAlt: '小瑞实用笔记本地加密与纯净离线写作界面',
      pills: ['AES-256 整库加密', '零联网离线沙箱', 'U 盘便携 + NAS'],
      headingLine1: '私密日记与小说手稿，',
      headingLine2: '真正 100% 掌握在自己手里。',
      p1Before: '无需云账号、不怕平台停服与审查。所有正文、区域截图与附件均经 ',
      p1Strong1: 'SQLCipher AES-256 + AES-256-GCM',
      p1Middle: ' 双重加密落盘，磁盘零明文残留；同时支持 ',
      p1Strong2: 'Windows Hello 生物锁',
      p1After: '、单篇独立密码、防崩溃预写日志与 U 盘便携强口令模式。',
      p2Before: '多设备协作时可通过内置的 ',
      p2Strong: '群晖 NAS (WebDAV / SMB) / 通用 WebDAV',
      p2After:
        ' 执行端到端加密（E2EE）4 策略同步，顶部一键触发；也支持随时一键导出标准 Markdown、独立单文件 HTML 或排版精美的 A4 PDF，绝不绑架你的文字。',
      privacyLink: '查看完整中英隐私政策',
      privacyHref: '/privacy#zh',
      faqLink: '加密架构与同步问答',
    },
    pricing: {
      heading: '简单透明定价，先试 7 天再决定',
      subtitleParts: {
        beforeTrial: '下载即享 ',
        trialStrong: '7 天全功能免费试用',
        beforeAnnual: '。满意后可选 ',
        annualStrong: '¥28 / 年订阅',
        beforeLifetime: '，或趁早鸟期 ',
        lifetimeStrong: '¥108 一次买断终身使用',
        afterLifetime: '（原价 ¥168）。',
      },
      trust: {
        signed: '微软商店官方签名',
        privacy: '零账号零遥测',
        noLockIn: '到期绝不锁数据',
      },
      originalPricePrefix: '原价 ¥',
      trialFootnote: 'Microsoft Store 官方发行 · Windows 10 / 11 (x64)',
      lifetimeFootnote: '早鸟名额有限，后续将恢复原价 ¥168',
      storeCaptionPrefix: '已正式上架 ',
      storeName: 'Microsoft Store（微软应用商店）',
      storeCaptionSuffix: ' · 官方数字签名零拦截，支持全球 240 个市场与自动增量更新',
      policyTrigger: '7 天免费试用、早鸟终身买断与数据安全保障说明',
      policies: [
        {
          title: '7 天完整免费试用',
          body: '安装即可免费体验全部写作、加密与同步功能 7 天，确认契合你的日常与创作习惯后再决定付费。',
        },
        {
          title: '早鸟 ¥108 终身有效',
          body: '早鸟期一次买断即可永久使用，无需按年续费；后续版本常规更新同样持续免费获取。',
        },
        {
          title: '数据永不锁定',
          body: '即便 7 天试用或年度订阅到期，您本机加密库中的全部文档依然 100% 可自由查阅、检索与导出。',
        },
      ],
      modal: {
        closeLabel: '关闭弹窗',
        trialLeadBefore: '请通过 ',
        trialLeadStrong: 'Microsoft Store（微软应用商店）',
        trialLeadAfter: '唯一官方渠道免费下载安装（微软官方数字签名、自动增量更新，安装即享 7 天全功能免费试用）：',
        trialDownloadBtn: '前往 Microsoft Store 官方下载',
        trialSocialLead: '想先看实操演示与排版技巧？欢迎关注 ',
        trialSocialOr: ' 或 ',
        steps: ['商店免费安装', '右上角「授权与升级」', '微软收银台开通'],
        channelName: 'Microsoft Store 官方应用商店',
        channelBadge: '唯一官方渠道 · 微软签名',
        channelDesc: '从微软商店免费下载并开启 7 天试用，在应用右上角「... → 授权与升级」直接通过微软官方收银台开通',
        wechatLabel: '售前答疑 / 迁移协助 / 交流群：',
        copyBtn: '复制微信号',
        copiedBtn: '已复制',
        copyErrorBtn: '请手动选中复制',
        copiedAria: '微信号已复制到剪贴板',
        copyErrorAria: '自动复制失败，请手动复制微信号',
        emailLabel: '作者邮箱：',
        emailBtn: '拉起邮箱发信',
        emailSubjectPrefix: '【小瑞实用笔记】',
        emailBodyPrefix: '你好小瑞，我想咨询以下版本相关问题：',
      },
      tiers: [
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
      ],
    },
    faq: {
      heading: '常见问题',
      intro: '还有其他使用疑问、迁移咨询或购买建议？欢迎直接通过社交媒体或邮件找到作者。',
      xhsLink: '在小红书私信咨询',
      bilibiliLink: '在 B站 看实操演示',
      weiboLink: '在微博关注最新动态',
      emailLinkPrefix: '发邮件联系：',
      items: [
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
      ],
    },
    community: {
      heading: '关注官方动态，或直接联系作者',
      subtitle: '版本更新、视频演示、护眼排版技巧与使用建议，欢迎通过以下官方渠道找到我们。',
      xhsName: '小红书',
      xhsDesc: '图文教程与护眼排版',
      bilibiliName: 'B站',
      bilibiliDesc: '视频演示与上手教程',
      weiboName: '微博',
      weiboDesc: '版本快讯与日常互动',
      emailName: '发邮件联系',
    },
    footer: {
      taglineSuffix: '纯本地离线加密运行。',
      colProduct: '产品',
      colCommunity: '社区与联系',
      colSupport: '支持与条款',
      links: {
        demo: '实景界面演示',
        features: '核心写作特性',
        offline: '加密与同步',
        pricing: '版本与定价',
        xhs: '小红书主页',
        bilibili: 'B站主页',
        weibo: '微博主页',
        emailPrefix: '发邮件：',
        privacy: '隐私政策（中/英）',
        faq: '常见问题解答',
        githubIssues: 'GitHub 问题反馈',
      },
      copyrightSuffix: '保留所有权利。',
      backToTop: '返回顶部',
    },
    mailto: {
      defaultSubject: '【小瑞实用笔记】使用咨询与建议反馈',
      defaultBody: '你好小瑞，关于「小瑞实用笔记」我想咨询：\n\n',
    },
  },

  en: {
    meta: {
      title: 'XiaoRui Practical Notes — Local-First Encrypted Diary, Notes & Fiction Studio',
      description:
        'Built natively for Windows 10/11 with .NET 10, WinUI 3, and SQLCipher AES-256 encryption. Combines Rich Text & Markdown dual editors, F11 Zen Focus, Daily Diary calendar, side-by-side reference sheets, dual-engine Vim, version snapshots, and E2EE Synology NAS / WebDAV sync.',
      skipToContent: 'Skip to main content',
    },
    brand: {
      name: 'XiaoRui Notes',
      fullTitle: 'XiaoRui Practical Notes',
      tagline: 'Local-First Encrypted Studio for Diaries, Notes & Novels',
      platform: 'Windows 10 / 11 (x64) · Native WinUI 3',
    },
    nav: {
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      downloadCta: 'Microsoft Store',
      mobileDownloadCta: 'Try Free for 7 Days on Microsoft Store',
      langSwitcherLabel: 'Switch page language',
      links: {
        demo: 'Preview',
        features: 'Features',
        offline: 'Privacy & Sync',
        pricing: 'Pricing',
        faq: 'FAQ',
      },
    },
    hero: {
      headlineStart: 'Write freely. ',
      headlineAccent: 'Own every word.',
      subtitle:
        'Built natively on Windows WinUI 3 with full-vault AES-256 encryption. Unifies Rich Text & Markdown, F11 Zen Focus, Daily Diary calendar, side-by-side worldbuilding sheets, and E2EE Synology NAS sync.',
      primaryCta: 'Try Free 7 Days on Microsoft Store',
      secondaryCta: 'Explore the interface',
      platformHint: 'Native Windows 10/11 · Zero Accounts · USB Portable Mode',
      leftCardTitle: 'Daily Diary',
      leftCardWords: '718 / 2,000 words',
      leftCardCaption: 'Daily Writing',
      rightCardGraph: '[[Knowledge Graph]]',
      rightCardTabs: ['Outline', 'Compare', 'Links'],
    },
    showcase: {
      tablistLabel: 'Switch desktop app preview views',
      windowTitlePrefix: 'XiaoRui Notes',
      zoomButton: 'Zoom Fullscreen',
      zoomAriaPrefix: 'Open full-resolution preview: ',
      lightboxLabel: 'High-resolution app preview',
      closePreview: 'Close preview',
      prevSlide: 'Previous',
      nextSlide: 'Next',
      slides: [
        {
          id: 'outline',
          label: '3-Pane Studio · Outline & Compare',
          shortLabel: 'Outline & Compare',
          title: 'Resizable 3-pane workspace for long-form chapters and reference sheets',
          description:
            'Manage nested notebooks, tags, and the monthly diary calendar on the left; write across multiple tabs with book-level word counts in the center; inspect outlines, side-by-side notes, backlinks, and encrypted attachments on the right.',
          image: '/images/showcase-outline.png',
          highlights: ['Daily Diary & Calendar', 'Outline / Compare / Backlinks', 'Knowledge Graph'],
        },
        {
          id: 'split',
          label: 'Dual-Engine Split · Vim Workflow',
          shortLabel: 'Split View & Vim',
          title: 'Rich Text + Markdown dual engines with instant Inline, Split & Reader modes',
          description:
            'Author Markdown with KaTeX math, Mermaid diagrams, and full dual-engine Vim (Visual selection straight to Windows clipboard & :line jumps), preview live side-by-side, or press F11 for distraction-free Zen mode.',
          image: '/images/showcase-split.png',
          highlights: ['Inline / Split / Reader', 'F11 Zen + Typewriter Mode', 'Full Dual-Engine Vim'],
        },
        {
          id: 'clean',
          label: 'Eye-Care Themes · Daily Word Goals',
          shortLabel: 'Eye-Care & Goals',
          title: '16 light & dark eye-care palettes, 5 paper textures, and daily writing goals',
          description:
            'Customize per-note background tint, paper grain, font family, line height, and letter spacing. Track your daily writing target in the status bar with automatic encrypted revision snapshots every 5 minutes.',
          image: '/images/showcase-clean.png',
          highlights: ['16 Eye-Care Presets', 'Fine Typography Controls', 'Daily Goals + Snapshots'],
        },
      ],
    },
    features: {
      headingLine1: 'One quiet vault for',
      headingLine2: 'diaries, notes, and novels.',
      intro:
        'Stop juggling separate apps for journaling, knowledge bases, and long-form fiction. Keep everything organized in one fast, native Windows workspace.',
      realScreenshotLabel: 'Actual desktop UI screenshot',
      spotlightPrefix: 'Focus area: ',
      winuiBadge: 'Native WinUI 3',
      tabs: [
        {
          id: 'notebooks',
          title: 'Nested notebooks, dual-engine outline & side-by-side reference',
          description:
            'Organize volumes and nested tags with cumulative folder word counts. Open character bios, plot outlines, backlinks, and encrypted attachments in the right drawer to compare and edit without losing context.',
          image: '/images/showcase-outline.png',
          badge: 'Outline · Compare · Backlinks · Graph',
          spotlight: 'Right-side Outline / Compare / Backlinks drawer',
          imageTransform: 'scale-[1.06] origin-right',
        },
        {
          id: 'editor',
          title: 'Rich Text + Markdown dual engines & F11 Zen Focus',
          description:
            'Mix Rich Text (tables, color picker, line sort/dedupe) and Markdown (Inline/Split/Reader views, YAML Front Matter, KaTeX, Mermaid, 150+ offline emojis) in the same vault. Press F11 to hide every chrome bar with typewriter centering.',
          image: '/images/showcase-split.png',
          badge: 'Dual Engine · F11 Zen Mode · Typewriter Scroll',
          spotlight: 'Wide Split-Screen Preview with Inline / Split / Reader switch',
          imageTransform: 'scale-100 origin-center',
        },
        {
          id: 'vim-theme',
          title: 'Deep Vim mode, fixed visual line numbers & 16 eye-care themes',
          description:
            'Both editors support complete Vim navigation, Visual selection synced to the Windows clipboard, :line jumps, and IME-friendly input — paired with 16 light/dark eye-care backgrounds, 5 paper textures, and custom spacing.',
          image: '/images/showcase-clean.png',
          badge: 'Dual-Engine Vim · Visual Line Numbers · 16 Themes',
          spotlight: 'Clean pure-white theme + Vim NORMAL status bar',
          imageTransform: 'scale-[1.05] origin-bottom',
        },
        {
          id: 'diary-novel',
          title: 'One-click Daily Diary, word-count goals, snapshots & capture',
          description:
            'Auto-file daily entries under Diary / YYYY-MM with monthly calendar dots. Stay consistent with daily word targets, 5-minute encrypted snapshots, in-memory region screen capture (Ctrl+Shift+A), and always-on-top sticky notes.',
          image: '/images/showcase-outline.png',
          badge: 'Daily Calendar · Word Goals · Snapshots & Capture',
          spotlight: 'Top-left Daily Diary button + cumulative word counter',
          imageTransform: 'scale-[1.12] origin-top-left',
        },
      ],
    },
    offline: {
      bezelSubtitle: 'SQLCIPHER AES-256 · E2EE SYNC',
      imgAlt: 'XiaoRui Practical Notes local encrypted offline writing interface',
      pills: ['AES-256 Full Vault', 'Offline Sandbox', 'USB Portable + NAS'],
      headingLine1: 'Your private journals & drafts,',
      headingLine2: '100% encrypted on your device.',
      p1Before:
        'No cloud account required and zero vendor shutdown risk. Every note, screenshot, and attachment is stored with ',
      p1Strong1: 'SQLCipher AES-256 + AES-256-GCM',
      p1Middle: ' leaving zero plaintext files on disk — plus ',
      p1Strong2: 'Windows Hello app lock',
      p1After: ', per-note passwords, crash-safe WAL recovery, and passphrase-protected USB portable mode.',
      p2Before: 'Need multi-PC sync? Connect your own ',
      p2Strong: 'Synology NAS (WebDAV / SMB) or any WebDAV server',
      p2After:
        ' with client-side End-to-End Encryption (E2EE) and 4 sync strategies. Export anytime to standard Markdown, standalone HTML, or clean A4 PDF.',
      privacyLink: 'Read full bilingual Privacy Policy',
      privacyHref: '/privacy#en',
      faqLink: 'Encryption & Sync FAQ',
    },
    pricing: {
      heading: 'Simple pricing — try 7 days free first',
      subtitleParts: {
        beforeTrial: 'Start with a ',
        trialStrong: '7-day full-featured free trial',
        beforeAnnual: '. Love it? Choose ',
        annualStrong: '¥28 / year',
        beforeLifetime: ' or lock in ',
        lifetimeStrong: '¥108 lifetime early-bird',
        afterLifetime: ' (reg. ¥168; Microsoft Store auto-converts to your local currency).',
      },
      trust: {
        signed: 'Microsoft Store Signed',
        privacy: 'Zero Accounts & Telemetry',
        noLockIn: 'Never Locks Your Data',
      },
      originalPricePrefix: 'Reg. ¥',
      trialFootnote: 'Official Microsoft Store · Windows 10 / 11 (x64)',
      lifetimeFootnote: 'Limited early-bird offer before returning to ¥168',
      storeCaptionPrefix: 'Officially published on ',
      storeName: 'Microsoft Store',
      storeCaptionSuffix: ' · Signed binary, 240 markets & automatic incremental updates',
      policyTrigger: '7-day trial, early-bird lifetime license & data ownership policy',
      policies: [
        {
          title: 'Full 7-Day Free Trial',
          body: 'Test every editor, encryption, and NAS sync feature completely free for 7 days before deciding.',
        },
        {
          title: 'Early-Bird ¥108 Lifetime',
          body: 'Pay once and use permanently with zero recurring subscriptions and ongoing regular updates included.',
        },
        {
          title: 'Zero Data Lock-In',
          body: 'Even if a trial or subscription ends, all notes in your local encrypted vault remain 100% readable and exportable.',
        },
      ],
      modal: {
        closeLabel: 'Close modal',
        trialLeadBefore: 'Download exclusively from the official ',
        trialLeadStrong: 'Microsoft Store',
        trialLeadAfter: ' (Microsoft-signed, automatic updates, includes a full 7-day free trial):',
        trialDownloadBtn: 'Download from Microsoft Store',
        trialSocialLead: 'Want to see video demos and tips first? Follow us on ',
        trialSocialOr: ' or ',
        steps: ['Install from Store', 'Open "... → License"', 'Checkout via Microsoft'],
        channelName: 'Microsoft Store Official',
        channelBadge: 'Exclusive Official Channel',
        channelDesc:
          'Install free from Microsoft Store for your 7-day trial, then upgrade securely inside the app via "... → License & Upgrade".',
        wechatLabel: 'Pre-sales / Migration / WeChat:',
        copyBtn: 'Copy WeChat ID',
        copiedBtn: 'Copied',
        copyErrorBtn: 'Copy manually',
        copiedAria: 'WeChat ID copied to clipboard',
        copyErrorAria: 'Automatic copy failed, please copy manually',
        emailLabel: 'Author Email:',
        emailBtn: 'Send Email',
        emailSubjectPrefix: '[XiaoRui Notes] Inquiry: ',
        emailBodyPrefix: 'Hi XiaoRui, I have a question regarding ',
      },
      tiers: [
        {
          id: 'trial',
          name: '7-Day Free Trial',
          price: 0,
          unit: '/ 7 days',
          priceNote: 'Full access · No account required',
          modalTag: '7-Day Full Free Trial',
          summary: 'Explore every local encryption, dual-editor, and sync capability risk-free.',
          features: [
            'Rich Text + Markdown dual editors, tabs & visual line numbers',
            'SQLCipher AES-256 vault encryption & Windows Hello lock',
            'F11 Zen focus, Daily Diary calendar & writing word goals',
            'Zero data lock-in — export .md, .html, or PDF anytime',
          ],
          ctaText: 'Download Free · 7-Day Trial',
        },
        {
          id: 'annual',
          name: 'Annual Plan',
          badge: 'Light Choice',
          price: 28,
          unit: '/ yr',
          priceNote: '~¥2.3 / mo · Includes a full year of updates',
          modalTag: 'Annual Plan · ¥28 / yr',
          summary: 'An ultra-light yearly plan for your encrypted knowledge base and fiction studio.',
          features: [
            'Unlocks all journaling, knowledge base & novel writing tools',
            'Dual-engine Vim, Knowledge Graph & side-by-side reference',
            'Synology NAS / WebDAV E2EE sync & USB portable mode',
            'Full updates during term; data stays 100% readable & exportable',
          ],
          ctaText: 'Choose ¥28 / yr Plan',
        },
        {
          id: 'lifetime',
          name: 'Lifetime License',
          badge: 'Early-Bird',
          highlighted: true,
          price: 108,
          originalPrice: 168,
          unit: '/ once',
          priceNote: 'Early-bird offer (reg. ¥168) · Pay once, use forever',
          modalTag: 'Early-Bird Lifetime · One-Time',
          summary: 'One-time purchase during our early-bird launch with zero renewal fees ever.',
          features: [
            'Permanent full access with zero recurring subscriptions',
            'Includes dual-engine Vim, snapshots & 16 eye-care themes',
            'Lifetime NAS / WebDAV E2EE sync & USB passphrase vault',
            'Continuous updates & seamless transfer across Windows PCs',
          ],
          ctaText: 'Lock ¥108 Lifetime Early-Bird',
        },
      ],
    },
    faq: {
      heading: 'FAQ',
      intro: 'Have questions about migration, encryption, or licensing? Reach out directly via social channels or email.',
      xhsLink: 'Message on Xiaohongshu',
      bilibiliLink: 'Watch tutorials on Bilibili',
      weiboLink: 'Follow updates on Weibo',
      emailLinkPrefix: 'Email author: ',
      items: [
        {
          question: 'How are my private journals and drafts protected? Does it work fully offline?',
          answer:
            'Yes — it is 100% local-first with zero accounts required, and the embedded WebView2 sandbox blocks all outbound external requests. Every note, screenshot, and attachment is encrypted via SQLCipher (AES-256) + AES-256-GCM with zero plaintext left on disk, plus Windows Hello lock and per-note passwords.',
        },
        {
          question: 'Can I carry my entire vault on a USB flash drive?',
          answer:
            'Yes! Create a portable.flag file or Data folder alongside the app to activate native Portable Mode. All encrypted databases, backups, and settings stay inside your USB folder without touching the host registry, and you can protect it with a PBKDF2-SHA512 passphrase.',
        },
        {
          question: 'How does multi-PC sync work? Are Synology NAS and WebDAV supported?',
          answer:
            'Built-in End-to-End Encrypted (E2EE) sync encrypts every file locally before upload using your own sync passphrase. It natively supports Synology NAS WebDAV / LAN SMB, generic WebDAV servers, and local/external drives with 4 sync strategies triggered in one click.',
        },
        {
          question: 'What tools are tailored for novel writers and daily diarists?',
          answer:
            'Novelists get F11 zero-chrome Zen Focus, typewriter centering, cumulative book/volume word counts, daily writing target progress, a side-by-side Compare drawer for character/plot sheets, and 5-minute automatic encrypted snapshots. Diarists get one-click Daily Diary monthly filing and calendar dot navigation.',
        },
        {
          question: 'Can I import existing Markdown or HTML files without being locked in?',
          answer:
            'Never locked in. Import multiple .md files (automatically encrypting local relative images), HTML folders, .mknote archives, or legacy SQLite databases with SHA-256 deduplication. Export anytime to standard Markdown with assets, standalone HTML, or clean A4 PDF.',
        },
        {
          question: 'Which operating systems are supported? Are upgrades safe for existing notes?',
          answer:
            'Built natively with .NET 10 + WinUI 3 for Windows 10 / 11 (x64) for fast cold starts, sharp HiDPI rendering, and system tray/global hotkey support. Every upgrade follows strict backward-compatibility guarantees so your notes, themes, and sync settings migrate seamlessly.',
        },
      ],
    },
    community: {
      heading: 'Follow updates or contact the author',
      subtitle: 'Release notes, video walkthroughs, eye-care tips, and feedback — reach out through our official channels.',
      xhsName: 'Xiaohongshu',
      xhsDesc: 'Guides & eye-care styling',
      bilibiliName: 'Bilibili',
      bilibiliDesc: 'Video demos & tutorials',
      weiboName: 'Weibo',
      weiboDesc: 'Release news & updates',
      emailName: 'Email Author',
    },
    footer: {
      taglineSuffix: '100% local-first & encrypted.',
      colProduct: 'Product',
      colCommunity: 'Community',
      colSupport: 'Support & Legal',
      links: {
        demo: 'Live Preview',
        features: 'Core Features',
        offline: 'Privacy & Sync',
        pricing: 'Pricing',
        xhs: 'Xiaohongshu',
        bilibili: 'Bilibili',
        weibo: 'Weibo',
        emailPrefix: 'Email: ',
        privacy: 'Privacy Policy (CN/EN)',
        faq: 'FAQ',
        githubIssues: 'GitHub Issues',
      },
      copyrightSuffix: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    mailto: {
      defaultSubject: '[XiaoRui Notes] Feedback & Inquiry',
      defaultBody: 'Hi XiaoRui, I would like to ask about XiaoRui Practical Notes:\n\n',
    },
  },

  ja: {
    meta: {
      title: 'XiaoRui 実用ノート — 日記・ノート・小説執筆のローカル暗号化ツール',
      description:
        '.NET 10 + WinUI 3 + SQLCipher AES-256 で構築された Windows ネイティブのローカル優先・暗号化執筆スタジオ。リッチテキスト＆Markdown デュアルエンジン、F11 禅集中モード、今日の日記カレンダー、設定集の横並び比較、デュアル Vim、自動スナップショット、Synology NAS / WebDAV E2EE 同期を搭載。',
      skipToContent: '本文へスキップ',
    },
    brand: {
      name: 'XiaoRui 実用ノート',
      fullTitle: 'XiaoRui 実用ノート — 日記・ノート・小説執筆スタジオ',
      tagline: '日記・ノート・小説執筆のためのローカル暗号化ツール',
      platform: 'Windows 10 / 11 (x64) · ネイティブ WinUI 3',
    },
    nav: {
      ariaMain: 'メインナビゲーション',
      ariaMobile: 'モバイルナビゲーション',
      openMenu: 'メニューを開く',
      closeMenu: 'メニューを閉じる',
      downloadCta: 'Microsoft Store',
      mobileDownloadCta: 'Microsoft Store で 7 日間無料体験',
      langSwitcherLabel: '表示言語を切り替え',
      links: {
        demo: '画面プレビュー',
        features: '主な機能',
        offline: '暗号化と同期',
        pricing: '料金プラン',
        faq: 'よくある質問',
      },
    },
    hero: {
      headlineStart: '思いのままに書き、',
      headlineAccent: '作品へと紡ぐ。',
      subtitle:
        'Windows ネイティブ WinUI 3 と AES-256 全庫暗号化で設計。リッチテキスト＆Markdown の二刀流、F11 禅集中モード、今日の日記カレンダー、設定集の横並び対照、Synology NAS の E2EE 同期をひとつに。',
      primaryCta: 'Microsoft Store で 7 日間無料体験',
      secondaryCta: '実画面を見る',
      platformHint: 'Windows 10/11 ネイティブ · アカウント不要 · USB ポータブル対応',
      leftCardTitle: '今日の日記',
      leftCardWords: '718 / 2,000 文字',
      leftCardCaption: 'Daily Writing',
      rightCardGraph: '[[双方向リンク]]',
      rightCardTabs: ['目次', '対照', '被リンク'],
    },
    showcase: {
      tablistLabel: 'デスクトップ画面プレビューの切り替え',
      windowTitlePrefix: 'XiaoRui 実用ノート',
      zoomButton: '高解像度で拡大',
      zoomAriaPrefix: '高解像度プレビューを開く：',
      lightboxLabel: 'アプリ画面の高解像度プレビュー',
      closePreview: 'プレビューを閉じる',
      prevSlide: '前へ',
      nextSlide: '次へ',
      slides: [
        {
          id: 'outline',
          label: '3ペイン構成 · 目次と対照',
          shortLabel: '目次と設定対照',
          title: '自由に幅調整できる 3 ペイン設計で、長編の構成も一望',
          description:
            '左ペインで多階層ノートブック・タグ・月間日記カレンダーを管理し、中央でマルチタブ執筆と巻全体の文字数集計、右ペインで見出しアウトライン・設定集対照・バックリンク・暗号化添付を即座に切り替えられます。',
          image: '/images/showcase-outline.png',
          highlights: ['今日の日記＆カレンダー', '目次 / 対照 / 被リンク', 'ナレッジグラフ'],
        },
        {
          id: 'split',
          label: 'デュアル分割 · Vim 操作',
          shortLabel: '分割表示と Vim',
          title: 'リッチテキスト＋Markdown デュアルエンジン、インライン／分割／閲覧を瞬時に切替',
          description:
            'KaTeX 数式、Mermaid 図表、両エディタ対応の本格 Vim（ビジュアル選択のクリップボード連携・行番号ジャンプ）を搭載。F11 キーひとつで余計な UI をすべて隠す禅集中モードに入れます。',
          image: '/images/showcase-split.png',
          highlights: ['インライン / 分割 / 閲覧', 'F11 禅集中＋タイプライター', '両核フル Vim 対応'],
        },
        {
          id: 'clean',
          label: '目に優しい配色 · 毎日の文字数目標',
          shortLabel: '配色と執筆目標',
          title: '明暗 16 種の目に優しい背景、5 種の紙テクスチャ、毎日の執筆目標バー',
          description:
            'ノートごとに背景色・紙の質感・フォント・行間・字間を細かく調整可能。ステータスバーで「本日の執筆数／目標数」をリアルタイム表示し、5 分ごとの自動暗号化スナップショットで推敲も安心です。',
          image: '/images/showcase-clean.png',
          highlights: ['16 種の護眼テーマ＋5 紙質', '行間・字間の精密調整', '日次目標＋自動スナップショット'],
        },
      ],
    },
    features: {
      headingLine1: '日記も、知識も、長編小説も、',
      headingLine2: '静かなひとつの書斎に。',
      intro:
        'いくつものエディタを行き来する必要はありません。日々のメモ、技術記事、資料、小説原稿をひとつの高速なネイティブアプリに美しく整理できます。',
      realScreenshotLabel: '実際のデスクトップ画面',
      spotlightPrefix: '注目ポイント：',
      winuiBadge: 'WinUI 3 実画面',
      tabs: [
        {
          id: 'notebooks',
          title: '多階層ノートブック・目次アウトライン・右側設定対照',
          description:
            'フォルダ階層ごとの総文字数をリアルタイム集計。右ドロワーに目次、登場人物やプロット設定の横並び対照、バックリンク、暗号化添付を集約し、ナレッジグラフで着想を瞬時に繋ぎます。',
          image: '/images/showcase-outline.png',
          badge: '目次 · 設定対照 · 被リンク · グラフ',
          spotlight: '右側「目次／対照／被リンク」パネル展開時',
          imageTransform: 'scale-[1.06] origin-right',
        },
        {
          id: 'editor',
          title: 'リッチテキスト＋Markdown 両対応＆F11 禅集中モード',
          description:
            '同一保管庫でリッチテキストと Markdown（YAML 属性・KaTeX・Mermaid・150 種以上のオフライン絵文字）を混在執筆。F11 で全バーを隠し、タイプライター中央スクロールで執筆に没頭できます。',
          image: '/images/showcase-split.png',
          badge: 'デュアルエンジン · F11 禅集中 · 中央スクロール',
          spotlight: 'インライン／分割／閲覧のワイド分割ビュー',
          imageTransform: 'scale-100 origin-center',
        },
        {
          id: 'vim-theme',
          title: '両核フル Vim・固定ビジュアル行番号・16 種の目に優しいテーマ',
          description:
            'リッチテキスト・Markdown の両方で日本語 IME に配慮した Vim モードと揺れないビジュアル行番号を搭載。ライト 8 種＋ダーク 8 種の護眼背景と 5 種の紙テクスチャで長時間の執筆も快適です。',
          image: '/images/showcase-clean.png',
          badge: '両核 Vim · 固定行番号 · 16 種テーマ',
          spotlight: '純白ミニマルテーマ＋下部 Vim NORMAL バー',
          imageTransform: 'scale-[1.05] origin-bottom',
        },
        {
          id: 'diary-novel',
          title: 'ワンクリック今日の日記・日次目標・自動スナップショット＆キャプチャ',
          description:
            '「今日の日記」で年月フォルダへ自動整理し、月間カレンダーの青点で過去の記録へ即移動。5 分ごとの自動暗号化履歴、メモリ完結の画面範囲キャプチャ（Ctrl+Shift+A）、最前面付箋も内蔵しています。',
          image: '/images/showcase-outline.png',
          badge: '日記カレンダー · 目標進捗 · 履歴と画面キャプチャ',
          spotlight: '左上の「今日の日記」＋ノートブック総文字数',
          imageTransform: 'scale-[1.12] origin-top-left',
        },
      ],
    },
    offline: {
      bezelSubtitle: 'SQLCIPHER AES-256 · E2EE SYNC',
      imgAlt: 'XiaoRui 実用ノートのローカル暗号化・オフライン執筆画面',
      pills: ['AES-256 全庫暗号化', '完全オフライン保護', 'USB ポータブル＋NAS'],
      headingLine1: '大切な日記も未公開原稿も、',
      headingLine2: '100% 自分の手元で守り抜く。',
      p1Before:
        'クラウド登録不要でサービス終了の不安もゼロ。すべての本文・スクリーンショット・添付ファイルは ',
      p1Strong1: 'SQLCipher AES-256 + AES-256-GCM',
      p1Middle: ' で二重暗号化されディスクに平文を残しません。さらに ',
      p1Strong2: 'Windows Hello 生体認証ロック',
      p1After: '、個別ノートパスワード、クラッシュ復旧ログ、USB ポータブル強パスフレーズ保護にも対応。',
      p2Before: '複数 PC で同期したいときは内蔵の ',
      p2Strong: 'Synology NAS (WebDAV / SMB) や汎用 WebDAV',
      p2After:
        ' でエンドツーエンド暗号化（E2EE）同期をワンクリック実行。標準 Markdown・単一 HTML・美しい A4 PDF への書き出しもいつでも自由です。',
      privacyLink: 'プライバシーポリシーを読む（中/英）',
      privacyHref: '/privacy#en',
      faqLink: '暗号化と同期のよくある質問',
    },
    pricing: {
      heading: 'シンプルな料金体系、まずは 7 日間無料体験',
      subtitleParts: {
        beforeTrial: 'インストール後 ',
        trialStrong: '7 日間すべての機能を無料体験',
        beforeAnnual: ' できます。気に入ったら ',
        annualStrong: '年額 ¥28（人民元基準）',
        beforeLifetime: '、またはアーリーバード限定の ',
        lifetimeStrong: '買い切り ¥108',
        afterLifetime: '（定価 ¥168／Microsoft Store にて現地通貨へ自動換算）をお選びいただけます。',
      },
      trust: {
        signed: 'Microsoft Store 公式署名',
        privacy: 'アカウント・追跡ゼロ',
        noLockIn: '期限後もデータロックなし',
      },
      originalPricePrefix: '定価 ¥',
      trialFootnote: 'Microsoft Store 公式配信 · Windows 10 / 11 (x64)',
      lifetimeFootnote: 'アーリーバード限定価格（終了後は定価 ¥168）',
      storeCaptionPrefix: '公式ストア ',
      storeName: 'Microsoft Store',
      storeCaptionSuffix: ' にて公開中 · 公式署名・世界 240 地域対応・自動差分アップデート',
      policyTrigger: '7 日間無料体験・買い切りライセンス・データ所有権のご案内',
      policies: [
        {
          title: '7 日間の完全無料体験',
          body: 'すべての執筆・暗号化・NAS 同期機能を 7 日間無料でお試しいただいた上でご判断いただけます。',
        },
        {
          title: 'アーリーバード買い切り ¥108',
          body: '一度のご購入で継続課金なし・永久にご利用可能。今後の通常アップデートも引き続き受け取れます。',
        },
        {
          title: 'データは一切ロックしません',
          body: '体験期間やサブスクリプション終了後も、ローカル保管庫内の全ドキュメントは閲覧・検索・書き出し可能です。',
        },
      ],
      modal: {
        closeLabel: 'モーダルを閉じる',
        trialLeadBefore: '唯一の公式配布チャネルである ',
        trialLeadStrong: 'Microsoft Store',
        trialLeadAfter: ' から無料ダウンロードしてください（公式署名・自動更新・7 日間全機能無料体験付き）：',
        trialDownloadBtn: 'Microsoft Store で無料ダウンロード',
        trialSocialLead: '動画デモや活用術を先に見たい方は、公式 ',
        trialSocialOr: ' または ',
        steps: ['ストアから無料導入', '右上「ライセンスとアップグレード」', 'Microsoft 公式決済で有効化'],
        channelName: 'Microsoft Store 公式ストア',
        channelBadge: '唯一の公式チャネル',
        channelDesc:
          'Microsoft Store から無料インストールして 7 日間体験後、アプリ右上の「... → ライセンスとアップグレード」から安全にアップグレードできます。',
        wechatLabel: '購入前相談・移行サポート（WeChat）：',
        copyBtn: 'ID をコピー',
        copiedBtn: 'コピー済み',
        copyErrorBtn: '手動でコピーしてください',
        copiedAria: 'WeChat ID をクリップボードにコピーしました',
        copyErrorAria: '自動コピーに失敗しました。手動でコピーしてください',
        emailLabel: '作者メール：',
        emailBtn: 'メールアプリを起動',
        emailSubjectPrefix: '【XiaoRui 実用ノート】お問い合わせ：',
        emailBodyPrefix: 'こんにちは。以下のプランについて質問があります：',
      },
      tiers: [
        {
          id: 'trial',
          name: '7 日間無料体験',
          price: 0,
          unit: '/ 7日間',
          priceNote: '全機能解放 · アカウント登録不要',
          modalTag: '7 日間・全機能無料体験',
          summary: 'ローカル暗号化・デュアルエディタ・同期機能をすべて無料でお試しいただけます。',
          features: [
            'リッチテキスト＆Markdown 両対応・マルチタブ・固定行番号',
            'SQLCipher AES-256 全庫暗号化＆Windows Hello ロック',
            'F11 禅集中モード・今日の日記カレンダー・日次文字数目標',
            '体験後もデータロックなし・.md / .html / PDF へ自在に出力',
          ],
          ctaText: '無料ダウンロード · 7 日間体験',
        },
        {
          id: 'annual',
          name: '年間プラン',
          badge: '手軽にはじめる',
          price: 28,
          unit: '/ 年',
          priceNote: '月換算 約 ¥2.3（人民元基準）· 年間アップデート込み',
          modalTag: '年間サブスクリプション · ¥28 / 年',
          summary: '負担の少ない年額プランで、暗号化知識庫・小説執筆・NAS 同期をフル活用。',
          features: [
            '日記・ノート・長編小説執筆の全機能をフル解放',
            '両核 Vim・ナレッジグラフ・右側設定集の横並び対照',
            'Synology NAS / WebDAV E2EE 同期＆USB ポータブル対応',
            '契約期間中の機能更新込み・終了後もデータは完全保持',
          ],
          ctaText: '年額 ¥28 プランを選ぶ',
        },
        {
          id: 'lifetime',
          name: '買い切り永久版',
          badge: 'アーリーバード特価',
          highlighted: true,
          price: 108,
          originalPrice: 168,
          unit: '/ 買い切り',
          priceNote: 'アーリーバード限定（定価 ¥168）· 一度きりで永久利用',
          modalTag: 'アーリーバード買い切り · 永久有効',
          summary: '今だけの買い切り特価。毎年の更新費を気にせず、ずっと使える自分の執筆拠点に。',
          features: [
            '全機能を永久解放・毎年の更新料金は一切不要',
            '両核 Vim・自動スナップショット・16 種の護眼テーマ込み',
            'NAS / WebDAV 暗号化同期＆USB 強パスフレーズ保護を永久利用',
            '継続アップデート対応・PC 買い替えや再インストール時も継承',
          ],
          ctaText: '¥108 アーリーバード永久版を確保',
        },
      ],
    },
    faq: {
      heading: 'よくある質問',
      intro: 'データ移行や暗号化、ライセンスについてご不明点があれば、SNS またはメールでお気軽にご連絡ください。',
      xhsLink: 'Xiaohongshu（小紅書）で相談する',
      bilibiliLink: 'Bilibili で操作デモを見る',
      weiboLink: 'Weibo で最新情報をフォロー',
      emailLinkPrefix: 'メールで問い合わせ：',
      items: [
        {
          question: '日記や小説原稿の安全性はどう守られますか？オフラインでも使えますか？',
          answer:
            '100% ローカル優先・アカウント不要で完全オフライン動作し、内蔵 WebView2 サンドボックスは外部通信をすべて遮断します。本文・スクリーンショット・添付ファイルは SQLCipher（AES-256）＋AES-256-GCM で暗号化され平文はディスクに残りません。Windows Hello ロックやノート単位のパスワード保護にも対応しています。',
        },
        {
          question: 'データをまるごと USB メモリに入れて持ち運べますか？',
          answer:
            'はい、ネイティブの「ポータブルモード」に対応しています。アプリと同じ階層に portable.flag または Data フォルダを作成するだけで、暗号化データベース・バックアップ・設定がすべて USB 内に収まり PC 側に痕跡を残しません。PBKDF2-SHA512 パスフレーズ保護も設定できます。',
        },
        {
          question: '複数台の PC で同期できますか？Synology NAS や WebDAV に対応していますか？',
          answer:
            '独自の同期パスフレーズで端末側暗号化してから転送する E2EE 同期エンジンを内蔵しています。Synology NAS（WebDAV / LAN SMB）、汎用 WebDAV、ローカル／外付けドライブに対応し、4 種類の同期ポリシーをワンクリックで実行できます。',
        },
        {
          question: '長編小説や毎日の日記に向けた専用機能はありますか？',
          answer:
            '小説向けには F11 のゼロ UI 禅集中モード、タイプライター中央スクロール、巻全体の総文字数集計、毎日の文字数目標バー、設定集を横に並べて参照できる「対照」パネル、5 分ごとの自動暗号化スナップショットを搭載。日記向けには「今日の日記」自動月別整理とカレンダー索引を備えています。',
        },
        {
          question: '既存の Markdown や HTML を取り込めますか？データはロックされませんか？',
          answer:
            'データがロックされることは一切ありません。複数の .md ファイル（ローカル相対画像も自動暗号化収録）、HTML フォルダ、.mknote、旧 SQLite からの SHA-256 重複判定インポートに対応し、標準 Markdown・単一 HTML・美しい A4 PDF へいつでも書き出せます。',
        },
        {
          question: '対応 OS は何ですか？アップデートで過去ノートが消える心配はありませんか？',
          answer:
            '.NET 10 + WinUI 3 で Windows 10 / 11 (x64) 向けにネイティブ最適化されています（高速起動・高 DPI・システムトレイ＆グローバルホットキー対応）。すべてのバージョンアップは厳格な後方互換性を維持し、過去のノート・テーマ・同期設定を安全に引き継ぎます。',
        },
      ],
    },
    community: {
      heading: '最新情報をフォロー、または作者へ連絡',
      subtitle: 'アップデート情報、動画チュートリアル、執筆Tipsやご要望は、以下の公式チャネルからお気軽にどうぞ。',
      xhsName: '小紅書',
      xhsDesc: 'ガイド＆護眼レイアウト',
      bilibiliName: 'Bilibili',
      bilibiliDesc: '動画デモ＆チュートリアル',
      weiboName: 'Weibo',
      weiboDesc: 'リリース速報＆お知らせ',
      emailName: 'メールで連絡',
    },
    footer: {
      taglineSuffix: '100% ローカル優先・完全暗号化。',
      colProduct: '製品',
      colCommunity: 'コミュニティ',
      colSupport: 'サポート・規約',
      links: {
        demo: '画面プレビュー',
        features: '主な機能',
        offline: '暗号化と同期',
        pricing: '料金プラン',
        xhs: '小紅書（Xiaohongshu）',
        bilibili: 'Bilibili',
        weibo: 'Weibo',
        emailPrefix: 'メール：',
        privacy: 'プライバシーポリシー（中/英）',
        faq: 'よくある質問',
        githubIssues: 'GitHub Issues',
      },
      copyrightSuffix: 'All rights reserved.',
      backToTop: 'トップへ戻る',
    },
    mailto: {
      defaultSubject: '【XiaoRui 実用ノート】お問い合わせ・ご要望',
      defaultBody: 'こんにちは。XiaoRui 実用ノートについて問い合わせがあります：\n\n',
    },
  },
};
