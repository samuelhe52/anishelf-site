export const locales = ['en', 'zh', 'ja'] as const;
export type Locale = (typeof locales)[number];

export const SITE = 'https://anishelf.konakona.dev';
export const APP_STORE_URL = 'https://apps.apple.com/app/id6759359144';
export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/ns3sR38X';
export const GITHUB_URL = 'https://github.com/samuelhe52/AniShelf';
export const CLI_URL = 'https://github.com/samuelhe52/anishelf-cli';
/** Tagged anishelf-cli release that the install command pins, per the CLI README. */
export const CLI_VERSION = 'v0.2.0';
export const CLI_SKILL_URL =
  'https://github.com/samuelhe52/anishelf-cli/blob/main/skills/anishelf-cli/SKILL.md';
export const ISSUES_URL = 'https://github.com/samuelhe52/AniShelf/issues';
export const CONTACT_EMAIL = 'samuelhe52@outlook.com';
export const X_URL = 'https://x.com/SamuelHe89';
export const BLOG_URL = 'https://blog.konakona.dev';

/**
 * CJK headings mark phrase boundaries with `|` so lines only break between
 * phrases (Safari has no `word-break: auto-phrase`). Strip them for plain text.
 */
export const plain = (s: string) => s.replaceAll('|', '');

export const localePath = (locale: Locale) => (locale === 'en' ? '/' : `/${locale}/`);

/** Long-form pages under `src/content/docs/<locale>/`, in the order they're listed. */
export const docSlugs = ['guide', 'support', 'privacy'] as const;
export type DocSlug = (typeof docSlugs)[number];

/** `path` is relative to the locale root: `''` for the landing page, `'privacy/'` for a doc. */
export const pagePath = (locale: Locale, path = '') => `${localePath(locale)}${path}`;
export const docPath = (locale: Locale, slug: DocSlug) => pagePath(locale, `${slug}/`);

/** BCP 47 tags used for `lang` and `hreflang`. */
export const htmlLang: Record<Locale, string> = { en: 'en', zh: 'zh-Hans', ja: 'ja' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', zh: 'zh_CN', ja: 'ja_JP' };
export const badgeLocale: Record<Locale, 'en-us' | 'zh-cn' | 'ja-jp'> = {
  en: 'en-us',
  zh: 'zh-cn',
  ja: 'ja-jp',
};
export const localeName: Record<Locale, string> = { en: 'English', zh: '简体中文', ja: '日本語' };
export const saverLayoutIds = ['editorial', 'deck', 'timeline', 'wall', 'poster', 'backdrop', 'drift'] as const;
export type SaverLayoutId = (typeof saverLayoutIds)[number];

export const localeShort: Record<Locale, string> = { en: 'EN', zh: '中', ja: '日' };

type Volume = {
  /** Short spine label, written vertically on the shelf. */
  spine: string;
  title: string;
  body: string;
  points?: string[];
};

export type Strings = {
  meta: { title: string; description: string; ogAlt: string };
  nav: {
    features: string;
    cli: string;
    guide: string;
    support: string;
    download: string;
    language: string;
    /** Button that opens the navigation on narrow screens. */
    menu: string;
    skip: string;
  };
  hero: {
    kicker: string;
    titleLines: string[];
    lede: string;
    testflight: string;
    facts: string[];
  };
  shelfLabel: string;
  volumeLabel: (n: number) => string;
  volumes: {
    collect: Volume;
    track: Volume & { statuses: [string, string, string, string] };
    remind: Volume & {
      /** Lock Screen date in the reminder mockup, in the system's own format. */
      lockDate: string;
      now: string;
      airsNow: (episode: string) => string;
      airsIn: (episode: string, minutes: number) => string;
      source: string;
      /** Airing Reminders card beside the Lock Screen, worded as in the app. */
      card: {
        title: string;
        subtitle: string;
        remindMe: string;
        /** The app's default timing preset. */
        timing: string;
        manage: string;
        nextEpisode: string;
      };
    };
    reflect: Volume;
    everywhere: Volume & { exportLabel: string };
    saver: Volume & {
      fine: string;
      guide: string;
      /** Layout names on the showcase's tabs. */
      layouts: Record<SaverLayoutId, string>;
      tabsLabel: string;
      slideAlt: (layout: string) => string;
      pause: string;
      play: string;
    };
    terminal: Volume & {
      install: string;
      /** Copy button on the install command, then its label once copied. */
      copy: string;
      copied: string;
      agents: string;
    };
  };
  notes: {
    title: string;
    items: { title: string; body: string; link?: { label: string; href: string } }[];
  };
  outro: { title: string; body: string; testflight: string };
  docs: {
    /** Label for the row of links between the docs. */
    nav: string;
    toc: string;
  };
  footer: {
    guide: string;
    support: string;
    privacy: string;
    source: string;
    contact: string;
    blog: string;
    /** Community chat entry; only locales with an audience for it set this. */
    community?: string;
    tmdb: string;
    apple: string;
    artwork: string;
  };
  alt: Record<string, string>;
};

const en: Strings = {
  meta: {
    title: 'AniShelf — Track every anime you watch',
    description:
      'AniShelf is a free iPhone, iPad, and Mac app for tracking anime series and films: episode progress, ratings, broadcast reminders, iCloud Sync, and export.',
    ogAlt: 'AniShelf app icon beside the headline “Every anime you’ve watched, all in one place.”',
  },
  nav: {
    features: 'Features',
    cli: 'CLI',
    guide: 'Guide',
    support: 'Support',
    download: 'Download',
    language: 'Language',
    menu: 'Menu',
    skip: 'Skip to content',
  },
  hero: {
    kicker: 'For iPhone, iPad & Mac',
    titleLines: ['Every anime', 'you’ve watched,', 'all in one place.'],
    lede: 'AniShelf is a library for anime series and films. Log progress episode by episode, rate and add notes to what you finish, and get a reminder when a new episode airs.',
    testflight: 'Or join the TestFlight beta',
    facts: ['Free', 'No account', 'Open source'],
  },
  shelfLabel: 'Browse the volumes',
  volumeLabel: (n) => `Vol. ${String(n).padStart(2, '0')}`,
  volumes: {
    collect: {
      spine: 'Collect',
      title: 'Find any anime and add it in seconds.',
      body: 'Search The Movie Database in English, Chinese, or Japanese. Add a whole series, a single season, or a film, or paste a list of titles and TMDb IDs to add them all at once.',
      points: [
        'Three ways to browse: a poster grid, a detailed list, and a gallery carousel',
        'Categories you build by hand or just by describing them, plus favorites, filters, and sorting',
        'Multi-select to change status, score, or dates for many entries at once',
      ],
    },
    track: {
      spine: 'Track',
      title: 'Down to the episode.',
      body: 'Every entry keeps its own watch status, start and finish dates, episode progress, score, and notes, with a note for each episode too. Episode summaries, cast, and TMDb ratings are a tap away.',
      statuses: ['Planned', 'Watching', 'Watched', 'Dropped'],
    },
    remind: {
      spine: 'Remind',
      title: 'Know when the next episode airs.',
      body: 'See broadcast times for currently airing shows, then turn on reminders. AniShelf schedules a notification for each new episode, anywhere from an hour before airtime to an hour after, and you can set the timing per show.',
      lockDate: 'Saturday, August 8',
      now: 'now',
      airsNow: (ep) => `${ep} is airing now.`,
      airsIn: (ep, m) => `${ep} airs in ${m} minutes.`,
      source: 'Broadcast schedules are provided by TVmaze where available.',
      card: {
        title: 'Airing Reminders',
        subtitle: 'Get reminders for upcoming episodes.',
        remindMe: 'Remind Me',
        timing: '15 minutes before',
        manage: 'Manage Reminders',
        nextEpisode: 'Next Episode',
      },
    },
    reflect: {
      spine: 'Reflect',
      title: 'Your watching, in numbers.',
      body: 'Library stats count your entries by watch status and favorites, split them into series, seasons, and films, and total your watch time.',
    },
    everywhere: {
      spine: 'Sync',
      title: 'One library, every device.',
      body: 'iCloud Sync keeps your library, progress, and preferences in step across iPhone, iPad, and Mac. On iPad and Mac, a side panel shows details right beside your library.',
      points: [
        'Private iCloud database. No AniShelf account to create.',
        'Full backups you can restore at any time',
        'Export your library to keep, script, or analyze',
      ],
      exportLabel: 'Export as',
    },
    saver: {
      spine: 'Unwind',
      title: 'Your library, while your Mac rests.',
      body: 'Turn your favorites, a category, or your whole library into a screen saver. Seven layouts, from a magazine cover to a timeline of when you watched each show. As your library changes, the screen saver keeps up on its own.',
      fine: 'On Mac with macOS 26 or later. Set it up in Settings › Screen Saver.',
      guide: 'Set up the screen saver',
      layouts: {
        editorial: 'Editorial Cover',
        deck: 'Deck',
        timeline: 'Timeline',
        wall: 'Cover Wall',
        poster: 'Poster',
        backdrop: 'Backdrop',
        drift: 'Depth Drift',
      },
      tabsLabel: 'Screen saver layouts',
      slideAlt: (layout) => `AniShelf screen saver in the ${layout} layout`,
      pause: 'Pause slideshow',
      play: 'Play slideshow',
    },
    terminal: {
      spine: 'Terminal',
      title: 'Your library, from the command line.',
      body: 'anishelf-cli gives you the ani command for your synced AniShelf library. List, search, summarize, and export it as JSON from any terminal. It’s read-only, so it never changes your library.',
      install: 'Install with uv',
      copy: 'Copy',
      copied: 'Copied',
      agents: 'SKILL.md lets an AI agent install and use ani for you.',
    },
  },
  notes: {
    title: 'Good to know',
    items: [
      {
        title: 'Bring a free TMDb key',
        body: 'AniShelf gets its anime data from The Movie Database. You enter your own API key once, and it’s free for personal use.',
        link: { label: 'How to get a free key', href: `${docPath('en', 'guide')}#api-key` },
      },
      {
        title: 'A tracker, not a player',
        body: 'AniShelf doesn’t stream or download anything. It’s for keeping track of what you watch, wherever you watch it.',
      },
      {
        title: 'Private by default',
        body: 'No ads, no tracking. Your library stays on your device, and in your private iCloud if you turn on sync.',
      },
      {
        title: 'Open source',
        body: 'The whole app is on GitHub under the Apache 2.0 license. Issues and pull requests are welcome.',
        link: { label: 'View the source', href: GITHUB_URL },
      },
    ],
  },
  outro: {
    title: 'Start your collection.',
    body: 'Free on the App Store. Runs on iPhone and iPad with iOS 26 or later, and as a native Mac app on macOS 26 or later.',
    testflight: 'Try new features early on TestFlight',
  },
  docs: {
    nav: 'Help',
    toc: 'On this page',
  },
  footer: {
    guide: 'User Guide',
    support: 'Support',
    privacy: 'Privacy Policy',
    source: 'Source on GitHub',
    contact: 'Contact',
    blog: 'Blog',
    community: 'QQ group 1091018757',
    tmdb: 'This product uses the TMDB API but is not endorsed or certified by TMDB.',
    apple:
      'Apple, the Apple logo, iPhone, iPad, and Mac are trademarks of Apple Inc., registered in the U.S. and other countries. App Store is a service mark of Apple Inc.',
    artwork: 'Anime artwork shown in screenshots belongs to its respective rights holders.',
  },
  alt: {
    icon: 'AniShelf app icon',
    grid: 'AniShelf library as a grid of anime posters',
    list: 'AniShelf library as a list with watch status, episode, and score',
    featured: 'AniShelf gallery view as a carousel of posters',
    detail: 'Anime detail page with TMDb score, episodes, and studio',
    manage: 'Watch management with status, dates, episode progress, and notes',
    stats: 'Library statistics with counts by watch status and favorites',
    ipadGrid: 'AniShelf on iPad with the poster grid and a side panel showing anime details',
    ipadStats: 'AniShelf on iPad showing library statistics and settings',
    macGrid: 'AniShelf on Mac with the sidebar, poster grid, and inspector',
    tmdb: 'The Movie Database (TMDB) logo',
  },
};

const zh: Strings = {
  meta: {
    title: 'AniShelf — 记录你看过的每一部动画',
    description:
      'AniShelf 是一款免费的 iPhone、iPad 与 Mac 应用，用来记录番剧和动画电影：精确到集的进度、评分、新番播出提醒、iCloud 同步与导出。',
    ogAlt: 'AniShelf 应用图标与标题“你看过的每一部动画，都收藏在这里。”',
  },
  nav: {
    features: '功能',
    cli: '命令行',
    guide: '指南',
    support: '支持',
    download: '下载',
    language: '语言',
    menu: '菜单',
    skip: '跳到正文',
  },
  hero: {
    kicker: '适用于 iPhone、iPad 与 Mac',
    titleLines: ['你看过的', '每一部|动画，', '都收藏|在这里。'],
    lede: 'AniShelf 是一个番剧与动画电影资料库。逐集记录进度，为看完的作品评分、写下感想，新一集播出时还会提醒你。',
    testflight: '或加入 TestFlight 测试版',
    facts: ['免费', '无需注册', '开源'],
  },
  shelfLabel: '按卷浏览',
  volumeLabel: (n) => `第 ${n} 卷`,
  volumes: {
    collect: {
      spine: '收藏',
      title: '想追的|动画，|搜一下就能加入。',
      body: '用中文、英文或日文搜索 TMDb。可以添加整部系列、单独某一季或一部电影；也能粘贴一串标题或 TMDb ID，一次性批量添加。',
      points: [
        '三种浏览方式：海报网格、详细列表和轮播图库',
        '手动整理或一句话描述就能创建的分类，加上收藏、筛选与排序',
        '多选条目，批量修改观看状态、评分或日期',
      ],
    },
    track: {
      spine: '追踪',
      title: '精确到每一集。',
      body: '每个条目都有自己的观看状态、起止日期、观看进度、评分和笔记，每一集也能单独记笔记。每集摘要、声优阵容和 TMDb 评分，点一下就能看到。',
      statuses: ['想看', '在看', '已看完', '中断'],
    },
    remind: {
      spine: '提醒',
      title: '新一集，|不再错过。',
      body: '查看连载中番剧的播出时间，并开启提醒。AniShelf 会为每一集新番安排通知，时间可设在播出前后一小时内，每部作品也能单独设置。',
      lockDate: '8月8日 星期六',
      now: '现在',
      airsNow: (ep) => `${ep} 正在播出。`,
      airsIn: (ep, m) => `${ep} 将在 ${m} 分钟后播出。`,
      source: '播出时间来自 TVmaze（如有）。',
      card: {
        title: '播出提醒',
        subtitle: '接收即将播出剧集的提醒。',
        remindMe: '提醒我',
        timing: '提前 15 分钟',
        manage: '管理提醒',
        nextEpisode: '下一集',
      },
    },
    reflect: {
      spine: '回顾',
      title: '回顾|你看过的一切。',
      body: '资料库统计会列出各观看状态和收藏的作品数，按动画系列、单季和电影分类汇总，并显示总观看时长。',
    },
    everywhere: {
      spine: '同步',
      title: '同一个资料库，|每台设备。',
      body: 'iCloud 同步让资料库、观看进度和设置在 iPhone、iPad 与 Mac 之间保持一致。在 iPad 和 Mac 上，详情会显示在资料库旁边的侧边栏里。',
      points: [
        '数据存放在你私有的 iCloud 数据库，无需注册 AniShelf 账号',
        '完整备份，随时恢复',
        '导出资料库，留存、写脚本或做分析都可以',
      ],
      exportLabel: '导出为',
    },
    saver: {
      spine: '屏保',
      title: 'Mac 休息时，|资料库登场。',
      body: '把收藏、某个分类或整个资料库变成屏幕保护程序。七种布局，从杂志封面到按观看时间排列的时间轴。资料库有变化时，屏幕保护程序会自动跟上。',
      fine: '适用于 macOS 26 及更高版本的 Mac。在设置 › 屏幕保护程序中开始设置。',
      guide: '设置屏幕保护程序',
      layouts: {
        editorial: '杂志封面',
        deck: '卡组',
        timeline: '时间轴',
        wall: '海报墙',
        poster: '海报',
        backdrop: '背景图',
        drift: '景深漂移',
      },
      tabsLabel: '屏幕保护程序布局',
      slideAlt: (layout) => `AniShelf 屏幕保护程序：${layout}布局`,
      pause: '暂停轮播',
      play: '播放轮播',
    },
    terminal: {
      spine: '终端',
      title: '在命令行里|翻看资料库。',
      body: 'anishelf-cli 提供 ani 命令，可在任意终端里列出、搜索、统计你已同步的 AniShelf 资料库，或导出为 JSON。它只读取数据，不会改动你的资料库。',
      install: '使用 uv 安装',
      copy: '复制',
      copied: '已复制',
      agents: '把 SKILL.md 交给 AI Agent，它就能替你安装并使用 ani。',
    },
  },
  notes: {
    title: '使用须知',
    items: [
      {
        title: '准备一个免费的 TMDb 密钥',
        body: 'AniShelf 的动画数据来自 The Movie Database，首次使用需要填入你自己的 API Key，个人使用免费。',
        link: { label: '查看申请教程', href: `${docPath('zh', 'guide')}#api-key` },
      },
      {
        title: '它是记录工具，不是播放器',
        body: 'AniShelf 不提供在线播放或下载，只负责记录你在别处看过的番。',
      },
      {
        title: '默认保护隐私',
        body: '没有广告，也不追踪。资料库保存在你的设备上；开启同步后，也只存放在你私有的 iCloud 里。',
      },
      {
        title: '开源',
        body: '完整源代码在 GitHub 上以 Apache 2.0 许可证开源，欢迎提 issue 和 PR。',
        link: { label: '查看源代码', href: GITHUB_URL },
      },
    ],
  },
  outro: {
    title: '开始整理|你的收藏。',
    body: '在 App Store 免费下载。支持 iOS 26 及以上版本的 iPhone 与 iPad，并提供适用于 macOS 26 及以上版本的原生 Mac App。',
    testflight: '在 TestFlight 抢先体验新功能',
  },
  docs: {
    nav: '帮助',
    toc: '本页内容',
  },
  footer: {
    guide: '使用指南',
    support: '支持与反馈',
    privacy: '隐私政策',
    source: 'GitHub 源代码',
    contact: '联系',
    blog: '博客',
    community: 'QQ 交流群 1091018757',
    tmdb: '本产品使用 TMDB API，但未经 TMDB 认可或认证。',
    apple:
      'Apple、Apple 标志、iPhone、iPad 和 Mac 是 Apple Inc. 在美国和其他国家/地区注册的商标。App Store 是 Apple Inc. 的服务商标。',
    artwork: '截图中的动画作品图像版权归各自权利人所有。',
  },
  alt: {
    icon: 'AniShelf 应用图标',
    grid: 'AniShelf 资料库的海报网格视图',
    list: 'AniShelf 资料库的列表视图，显示观看状态、集数和评分',
    featured: 'AniShelf 图库视图中的海报轮播',
    detail: '动画详情页，显示 TMDb 评分、集数和制作公司',
    manage: '观看管理：状态、日期、观看进度与笔记',
    stats: '资料库统计：各观看状态与收藏的数量',
    ipadGrid: 'iPad 上的 AniShelf：海报网格与显示动画详情的侧边栏',
    ipadStats: 'iPad 上的 AniShelf：资料库统计与设置',
    macGrid: 'Mac 上的 AniShelf：侧边栏、海报网格与检查器',
    tmdb: 'The Movie Database（TMDB）标志',
  },
};

const ja: Strings = {
  meta: {
    title: 'AniShelf — 観たアニメを、ぜんぶ記録',
    description:
      'AniShelfは、アニメシリーズや劇場版を記録できる無料のiPhone・iPad・Macアプリです。エピソード単位の進捗、スコア、放送リマインダー、iCloud同期、エクスポートに対応。',
    ogAlt: 'AniShelfのアプリアイコンと見出し「観てきたアニメを、ひとつのライブラリに。」',
  },
  nav: {
    features: '機能',
    cli: 'CLI',
    guide: 'ガイド',
    support: 'サポート',
    download: 'ダウンロード',
    language: '言語',
    menu: 'メニュー',
    skip: '本文へスキップ',
  },
  hero: {
    kicker: 'iPhone・iPad・Mac対応',
    titleLines: ['観てきた|アニメを、', 'ひとつの|ライブラリに。'],
    lede: 'AniShelfは、アニメシリーズと劇場版のためのライブラリ。1話ずつ進捗を残し、観終えた作品にはスコアと感想を。次の話が放送されるときは、そっとお知らせします。',
    testflight: 'TestFlightベータに参加する',
    facts: ['無料', 'アカウント不要', 'オープンソース'],
  },
  shelfLabel: '巻ごとに見る',
  volumeLabel: (n) => `第${n}巻`,
  volumes: {
    collect: {
      spine: '集める',
      title: '気になるアニメは、|検索して|すぐ追加。',
      body: 'The Movie Databaseを日本語・英語・中国語で検索。シリーズ全体、特定のシーズン、劇場版を追加できます。タイトルやTMDb IDをまとめて貼り付ければ、一括追加も。',
      points: [
        'グリッド、リスト、カルーセルのギャラリー。3つの表示で眺められます',
        '手で分けても、言葉で説明するだけでも作れるカテゴリに、お気に入り、フィルター、並べ替え',
        '複数選択で、視聴状況・スコア・日付をまとめて変更',
      ],
    },
    track: {
      spine: '記録する',
      title: '1話ずつ、|きちんと。',
      body: '作品ごとに、視聴状況、開始日と終了日、エピソードの進捗、スコア、ノートを記録。ノートは1話ごとにも残せます。各話のあらすじやキャスト、TMDbのスコアもすぐに確認できます。',
      statuses: ['見たい', '視聴中', '視聴済', '中断'],
    },
    remind: {
      spine: '知らせる',
      title: '新しい話を、|見逃さない。',
      body: '放送中の作品の放送時間を確認して、リマインダーをオンに。新しいエピソードごとに通知を設定します。タイミングは放送の1時間前から1時間後まで、作品ごとに選べます。',
      lockDate: '8月8日(土)',
      now: '今',
      airsNow: (ep) => `${ep}は現在放送中です。`,
      airsIn: (ep, m) => `${ep}は${m}分後に放送されます。`,
      source: '放送スケジュールはTVmazeから取得しています（対応作品のみ）。',
      card: {
        title: '放送リマインダー',
        subtitle: '今後のエピソードのリマインダーを受け取ります。',
        remindMe: 'リマインド',
        timing: '15分前',
        manage: 'リマインダーを管理',
        nextEpisode: '次回',
      },
    },
    reflect: {
      spine: 'ふり返る',
      title: 'これまでの視聴を、|ふり返る。',
      body: 'ライブラリの統計で、視聴状況ごとの作品数とお気に入りの数がひと目でわかります。シリーズ・シーズン・映画の内訳と、合計の再生時間も確認できます。',
    },
    everywhere: {
      spine: '同期',
      title: 'どのデバイスでも、|同じライブラリ。',
      body: 'iCloud同期で、ライブラリ、進捗、設定をiPhone・iPad・Macで同じ状態に保ちます。iPadとMacでは、ライブラリの横にサイドパネルで詳細を表示できます。',
      points: [
        'データはあなた専用のiCloudデータベースに保存。AniShelfのアカウントは不要',
        'いつでも復元できるフルバックアップ',
        'ライブラリをエクスポートして、保存・スクリプト・分析に',
      ],
      exportLabel: 'エクスポート形式',
    },
    saver: {
      spine: '眺める',
      title: 'Macが休むあいだ、|ライブラリが主役に。',
      body: 'お気に入り、カテゴリ、ライブラリ全体をスクリーンセーバにできます。雑誌の表紙のようなレイアウトから、視聴した時期順に並ぶタイムラインまで、7種類のレイアウトから選べます。ライブラリが変わると、スクリーンセーバも自動で追いつきます。',
      fine: 'macOS 26以降のMacで使えます。設定 › スクリーンセーバから設定します。',
      guide: 'スクリーンセーバを設定する',
      layouts: {
        editorial: '雑誌の表紙',
        deck: 'デッキ',
        timeline: 'タイムライン',
        wall: 'カバーウォール',
        poster: 'ポスター',
        backdrop: '背景画像',
        drift: '奥行きドリフト',
      },
      tabsLabel: 'スクリーンセーバのレイアウト',
      slideAlt: (layout) => `AniShelfのスクリーンセーバ（${layout}レイアウト）`,
      pause: 'スライドショーを一時停止',
      play: 'スライドショーを再生',
    },
    terminal: {
      spine: 'ターミナル',
      title: 'ライブラリを、|コマンドラインから。',
      body: 'anishelf-cliのaniコマンドで、同期済みのAniShelfライブラリを、どのターミナルからでも一覧・検索・統計、JSONへエクスポートできます。読み取り専用なので、ライブラリを書き換えることはありません。',
      install: 'uvでインストール',
      copy: 'コピー',
      copied: 'コピーしました',
      agents: 'SKILL.mdをAIエージェントに渡せば、aniのインストールから利用まで任せられます。',
    },
  },
  notes: {
    title: 'ご利用の前に',
    items: [
      {
        title: '無料のTMDbキーを用意',
        body: 'AniShelfのアニメ情報はThe Movie Databaseから取得します。最初にご自身のAPIキーを一度入力してください。個人利用は無料です。',
        link: { label: 'キーの取得方法', href: `${docPath('ja', 'guide')}#api-key` },
      },
      {
        title: '記録アプリです',
        body: 'AniShelfには配信・再生やダウンロードの機能はありません。どこで観た作品でも、記録しておくためのアプリです。',
      },
      {
        title: 'プライバシー重視',
        body: '広告とトラッキングはありません。ライブラリはデバイスに保存され、同期をオンにした場合もあなた専用のiCloudにだけ保存されます。',
      },
      {
        title: 'オープンソース',
        body: 'アプリのソースコードはApache 2.0ライセンスでGitHubに公開しています。IssueやPull Requestも歓迎です。',
        link: { label: 'ソースコードを見る', href: GITHUB_URL },
      },
    ],
  },
  outro: {
    title: 'あなたのコレクションを、|はじめよう。',
    body: 'App Storeで無料。iOS 26以降のiPhone・iPadと、macOS 26以降のMac（ネイティブアプリ）に対応しています。',
    testflight: 'TestFlightで新機能をいち早く',
  },
  docs: {
    nav: 'ヘルプ',
    toc: 'このページの内容',
  },
  footer: {
    guide: 'ユーザーガイド',
    support: 'サポート',
    privacy: 'プライバシーポリシー',
    source: 'GitHubのソースコード',
    contact: 'お問い合わせ',
    blog: 'ブログ',
    tmdb: '本製品はTMDB APIを使用していますが、TMDBによる承認・認定を受けたものではありません。',
    apple:
      'Apple、Appleのロゴ、iPhone、iPad、Macは、米国およびその他の国や地域で登録されたApple Inc.の商標です。App StoreはApple Inc.のサービスマークです。',
    artwork: 'スクリーンショット内のアニメ画像の権利は、各権利者に帰属します。',
  },
  alt: {
    icon: 'AniShelfのアプリアイコン',
    grid: 'AniShelfのライブラリをポスターのグリッドで表示',
    list: '視聴状況・エピソード・スコアを表示したAniShelfのリスト',
    featured: 'ポスターをカルーセルで表示したAniShelfのギャラリー',
    detail: 'TMDbスコア、エピソード数、制作会社を表示した作品の詳細',
    manage: '視聴状況、日付、エピソードの進捗、ノートを編集する視聴管理',
    stats: '視聴状況ごとの数とお気に入りを表示したライブラリの統計',
    ipadGrid: 'iPadのAniShelf。ポスターのグリッドと、作品の詳細を表示するサイドパネル',
    ipadStats: 'iPadのAniShelf。ライブラリの統計と設定',
    macGrid: 'MacのAniShelf。サイドバー、ポスターグリッド、インスペクタ',
    tmdb: 'The Movie Database（TMDB）のロゴ',
  },
};

export const strings: Record<Locale, Strings> = { en, zh, ja };
