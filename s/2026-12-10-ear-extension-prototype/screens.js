// Ear Browser Extension — 3-Variant Layout Board (A: Action Bar, B: Player Overlay, C: Floating Dock + Toolbar)
(function () {
  const recItems = `
    <div class="yt-rec"><div class="yt-rec-thumb"></div><div class="yt-rec-meta"><div class="bar w110"></div><div class="bar w56"></div></div></div>
    <div class="yt-rec"><div class="yt-rec-thumb"></div><div class="yt-rec-meta"><div class="bar w110"></div><div class="bar w56"></div></div></div>
    <div class="yt-rec"><div class="yt-rec-thumb"></div><div class="yt-rec-meta"><div class="bar w110"></div><div class="bar w56"></div></div></div>
    <div class="yt-rec"><div class="yt-rec-thumb"></div><div class="yt-rec-meta"><div class="bar w110"></div><div class="bar w56"></div></div></div>
  `;

  const browserFrame = ({
    toolbarState = 'active',
    playerOverlay = '',
    actionExtra = '',
    pageOverlay = '',
    extraClass = '',
  }) => `
    <div class="browser ${extraClass}">
      <div class="chrome-top">
        <div class="dots"><i></i><i></i><i></i></div>
        <div class="url-bar">
          <span class="yt-dot"></span>
          <span>youtube.com/<b>watch?v=9bZkp7q19f0</b></span>
        </div>
        <div class="ext-tray">
          <div class="ext-icon muted">···</div>
          <div class="ext-icon ${toolbarState}">E</div>
        </div>
      </div>
      <div class="yt-page">
        <div class="yt-main">
          <div class="yt-player">
            ${playerOverlay}
            <div class="yt-play-mark">▶</div>
            <div class="yt-scrub">
              <div class="yt-bar"><i></i></div>
              <div class="yt-time"><span>04:52 / 14:28</span><span>CC · HD</span></div>
            </div>
          </div>
          <div class="yt-title">How to Build Comprehensible Input Habits with Real Podcasts</div>
          <div class="yt-meta-row">
            <div class="yt-channel">
              <div class="yt-avatar"></div>
              <div class="yt-ch-lines">
                <div class="bar w80"></div>
                <div class="bar w56"></div>
              </div>
            </div>
            <div class="yt-actions">
              <span class="yt-pill">👍 12K</span>
              <span class="yt-pill">↗ Share</span>
              ${actionExtra}
            </div>
          </div>
          <div class="yt-desc">
            <div class="bar w140"></div>
            <div class="bar w110"></div>
          </div>
        </div>
        <div class="yt-side">${recItems}</div>
        ${pageOverlay}
      </div>
    </div>
  `;

  const splitBtn = ({ cls = '', label = '⬇ Ear', arrow = '▾', progress = false }) => {
    if (progress) {
      return `
        <div class="ear-split progress ${cls}">
          <div class="fill"></div>
          <span class="ear-split-main">⏳ 64% · 5.2 MB/s</span>
          <span class="ear-split-arrow">▾</span>
        </div>`;
    }
    return `
      <div class="ear-split ${cls}">
        <span class="ear-split-main">${label}</span>
        <span class="ear-split-arrow">${arrow}</span>
      </div>`;
  };

  const popoverOptions = (posCls) => `
    <div class="ear-pop ${posCls}">
      <div class="pop-head">
        <div class="pop-head-l">
          <span>YouTube 当前页</span>
          <span class="badge-mono">9bZkp7q19f0</span>
        </div>
        <span class="badge-cli">● CLI 已连接</span>
      </div>
      <div class="pop-video">
        <div class="pop-thumb"><i>14:28</i></div>
        <div class="pop-vmeta">
          <div class="pop-vtitle">How to Build Comprehensible Input Habits with Real Podcasts</div>
          <div class="pop-vsub">English Podcast Lab · 720p MP4 · 人工 2 / CC 1</div>
        </div>
      </div>
      <div class="pop-sec">
        <div class="pop-label"><span>清晰度 / 格式</span><span>ear parse</span></div>
        <div class="pill-row">
          <span class="opt-pill">360p</span>
          <span class="opt-pill sel">720p · 48 MB</span>
          <span class="opt-pill">1080p</span>
          <span class="opt-pill">Audio M4A</span>
        </div>
      </div>
      <div class="pop-sec">
        <div class="pop-label"><span>字幕轨道</span><span>优先人工字幕</span></div>
        <div class="pill-row">
          <span class="opt-pill sel">English<span class="tag">人工</span></span>
          <span class="opt-pill">English<span class="tag">CC</span></span>
          <span class="opt-pill">中文<span class="tag">人工</span></span>
          <span class="opt-pill">···</span>
        </div>
      </div>
      <div class="pop-foot">
        <span class="chk-default"><span class="chk-box">✓</span>记住为默认快下模式</span>
        <span class="btn-pri">⬇ 下载到 Ear</span>
      </div>
    </div>
  `;

  const popoverProgress = (posCls) => `
    <div class="ear-pop ${posCls}">
      <div class="pop-head">
        <div class="pop-head-l">
          <span>正在调用 ear download</span>
          <span class="badge-mono">720p · EN 人工</span>
        </div>
        <span class="badge-cli">64%</span>
      </div>
      <div class="prog-track"><i></i></div>
      <div class="prog-meta">
        <span>30.7 / 48.0 MB · 5.2 MB/s</span>
        <span>ETA 00:04</span>
      </div>
      <div class="done-banner">
        <span>✓ 完成后自动写入 Ear 本地库</span>
        <span style="opacity:.75;font-family:var(--mono);font-size:10px">library/9bZkp7q19f0</span>
      </div>
    </div>
  `;

  const popoverSetup = (posCls) => `
    <div class="ear-pop ${posCls}">
      <div class="pop-head">
        <div class="pop-head-l"><span>Ear Native Host 未注册</span></div>
        <span class="badge-cli warn">● 未连接 CLI</span>
      </div>
      <div style="font-size:11px;color:var(--yt-dim);line-height:1.45">
        插件通过 Native Messaging 调用本地 <span class="badge-mono">ear</span> CLI。在终端运行一次即可绑定当前浏览器：
      </div>
      <div class="cmd-box">
        <span class="code">ear extension install</span>
        <span style="color:var(--pri);font-size:10px;font-weight:600">复制</span>
      </div>
      <div class="pop-foot">
        <span class="btn-sec">去官网下载 Ear</span>
        <span class="btn-pri">↻ 重新检测</span>
      </div>
    </div>
  `;

  window.ROWS = [
    {
      id: 'idle',
      no: '01',
      title: 'YouTube 高亮就绪',
      notes: [
        '识别 YouTube 视频页，工具栏图标自动亮品牌蓝 + 绿点',
        '页面内展示 Split Button：左侧默认模式一键快下，右侧 ▾ 展开弹窗',
      ],
    },
    {
      id: 'popover',
      no: '02',
      title: '展开弹窗 · 画质与字幕',
      notes: [
        '复刻桌面端 ClipboardCard：ear parse 解析画质与人工/CC字幕',
        '勾选「记住为默认快下模式」供后续左侧一键直下复用',
      ],
    },
    {
      id: 'downloading',
      no: '03',
      title: '快下进度 & 自动入库',
      notes: [
        '点击左侧按钮立即触发 ear download，按钮内联显示进度与速度',
        '下载完成自动写入 Ear 桌面端本地库（mp4/m4a + captions.json）',
      ],
    },
    {
      id: 'setup',
      no: '04',
      title: '未连接 CLI 引导',
      notes: [
        '首次使用未注册 Native Messaging Host 时的兜底提示',
        '单条命令 ear extension install 一键注册 Chrome/Edge/Firefox',
      ],
    },
  ];

  window.VARIANTS = [
    {
      name: 'A · 标题操作栏融入',
      concept: '将 Split Pill 直接注入 YouTube 标题下方的原生操作栏（点赞 / 分享旁），零遮挡视频画面。',
      traits: [
        '最符合 YouTube 原生视觉秩序，不挡字幕与画面',
        '弹窗紧贴按钮下方展开，视线路径短',
        '需适配 YouTube 操作栏 DOM（可用 MutationObserver 兜底）',
      ],
      screens: {
        idle: () => browserFrame({
          actionExtra: splitBtn({}),
          pageOverlay: `
            <div class="anno" style="top:10px;right:12px"><b>1</b>工具栏高亮（YouTube 命中）</div>
            <div class="anno" style="top:450px;left:340px"><b>2</b>左侧默认快下 · 右侧 ▾ 选画质/字幕</div>
          `,
        }),
        popover: () => browserFrame({
          extraClass: 'row-pop-fit',
          actionExtra: splitBtn({ cls: 'open', arrow: '▴' }),
          pageOverlay: `
            ${popoverOptions('pop-action-bar')}
            <div class="anno" style="top:228px;left:18px"><b>1</b>紧贴操作栏向下展开</div>
          `,
        }),
        downloading: () => browserFrame({
          actionExtra: splitBtn({ progress: true }),
          pageOverlay: `
            ${popoverProgress('pop-toolbar')}
            <div class="anno" style="top:452px;left:315px"><b>1</b>按钮内联进度条，不打断看视频</div>
            <div class="anno" style="top:216px;right:16px"><b>2</b>点工具栏可随时查看详情/入库状态</div>
          `,
        }),
        setup: () => browserFrame({
          toolbarState: 'active warn',
          actionExtra: splitBtn({ cls: 'warn', label: '⚠ 连接 Ear', arrow: '▾' }),
          pageOverlay: popoverSetup('pop-toolbar'),
        }),
      },
    },
    {
      name: 'B · 播放器右上角浮层',
      concept: '在视频播放器右上角悬浮毛玻璃 Split Pill，视频一加载即刻可见，标准/剧场/Shorts 通用。',
      traits: [
        '打开视频第一眼就能看到，无需向下找操作栏',
        '毛玻璃 + 品牌蓝微光，悬浮时高亮、播放时可自动降透明度',
        '弹窗紧贴播放器右上角展开，不挤压下方页面布局',
      ],
      screens: {
        idle: () => browserFrame({
          playerOverlay: `<div class="anchor-player-tr">${splitBtn({ cls: 'glass' })}</div>`,
          pageOverlay: `
            <div class="anno" style="top:54px;left:300px"><b>1</b>播放器右上角毛玻璃高亮，全模式统一</div>
            <div class="anno" style="top:10px;right:12px"><b>2</b>工具栏图标同步亮起</div>
          `,
        }),
        popover: () => browserFrame({
          playerOverlay: `<div class="anchor-player-tr">${splitBtn({ cls: 'glass open', arrow: '▴' })}</div>`,
          pageOverlay: `
            ${popoverOptions('pop-player-tr')}
            <div class="anno" style="bottom:16px;right:16px"><b>1</b>从播放器浮层直接展开，不遮挡操作区</div>
          `,
        }),
        downloading: () => browserFrame({
          playerOverlay: `<div class="anchor-player-tr">${splitBtn({ progress: true })}</div>`,
          pageOverlay: `
            ${popoverProgress('pop-player-tr')}
            <div class="anno" style="top:234px;left:244px"><b>1</b>边看边下，完成后变绿「✓ 已入库」</div>
          `,
        }),
        setup: () => browserFrame({
          toolbarState: 'active warn',
          playerOverlay: `<div class="anchor-player-tr">${splitBtn({ cls: 'warn', label: '⚠ 连接 Ear', arrow: '▾' })}</div>`,
          pageOverlay: popoverSetup('pop-player-tr'),
        }),
      },
    },
    {
      name: 'C · 极简悬浮胶囊 + 工具栏',
      concept: '不侵入 YouTube 内部 DOM，在页面右下角固定 Ear 悬浮胶囊，同时支持浏览器工具栏弹窗。',
      traits: [
        '抗 YouTube 改版能力最强（零依赖内部按钮 DOM 结构）',
        '滚动看评论区时按钮依然触手可及，点击 ▾ 向上展开弹窗',
        '支持在设置中一键隐藏页面胶囊，纯靠工具栏图标使用',
      ],
      screens: {
        idle: () => browserFrame({
          pageOverlay: `
            <div class="anchor-dock-br">${splitBtn({})}</div>
            <div class="anno" style="top:10px;right:12px"><b>1</b>工具栏高亮入口（可单独使用）</div>
            <div class="anno" style="bottom:54px;right:16px"><b>2</b>右下角固定悬浮胶囊，滚评论也能一键下</div>
          `,
        }),
        popover: () => browserFrame({
          pageOverlay: `
            ${popoverOptions('pop-dock-br')}
            <div class="anchor-dock-br">${splitBtn({ cls: 'open', arrow: '▴' })}</div>
            <div class="anno" style="bottom:336px;right:16px"><b>1</b>向上展开弹窗，完全不挡左侧视频</div>
          `,
        }),
        downloading: () => browserFrame({
          pageOverlay: `
            ${popoverProgress('pop-dock-br')}
            <div class="anchor-dock-br">${splitBtn({ progress: true })}</div>
            <div class="anno" style="bottom:230px;right:16px"><b>1</b>胶囊内联进度 + 悬浮卡片双态反馈</div>
          `,
        }),
        setup: () => browserFrame({
          toolbarState: 'active warn',
          pageOverlay: `
            ${popoverSetup('pop-dock-br')}
            <div class="anchor-dock-br">${splitBtn({ cls: 'warn', label: '⚠ 连接 Ear', arrow: '▾' })}</div>
          `,
        }),
      },
    },
  ];
})();
