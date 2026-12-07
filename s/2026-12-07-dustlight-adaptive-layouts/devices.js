window.DEVICE_META = {
  iphone: {
    id: "iphone",
    name: 'iPhone 6.9"',
    badge: "Compact Portrait",
    pt: "440 × 956 pt (@3x)",
    ratio: "9 : 19.5 (0.46)",
    posture: "单手竖屏基准",
    principle: "纵向单栏卡片流，全宽 3:4 照片舞台 + 底部拇指 Dock。"
  },
  "duo-folded": {
    id: "duo-folded",
    name: "iPhone Duo · 折叠外屏",
    badge: "Cover Screen",
    pt: "390 × 780 pt (@3x)",
    ratio: "1 : 2.0 (0.50)",
    posture: "单手速扫外屏",
    principle: "比标准 6.9\" 更短更紧凑：收紧顶栏与留白，首屏直达今日拾光与快捷扫尘。"
  },
  "duo-unfolded": {
    id: "duo-unfolded",
    name: "iPhone Duo · 展开内屏",
    badge: "Soft Crease",
    pt: "669 × 951 pt (@3x)",
    ratio: "7 : 10 (0.70)",
    posture: "双手握持 · 软折痕",
    principle: "软折痕：照片、插画可以横跨折痕铺满内屏；按钮、文字和可点元素一律放在左右页内。尘筐在左拇指、光瓶在右拇指。"
  },
  "ipad-portrait": {
    id: "ipad-portrait",
    name: 'iPad 13" 竖屏',
    badge: "Portrait 3:4",
    pt: "1032 × 1376 pt (@2x)",
    ratio: "3 : 4 (0.75)",
    posture: "纵向桌面 · 双拇指下角",
    principle: "桌面场景纵向排：照片或扇形在上，尘筐与光瓶落到两个下角贴近拇指；侧栏收起，模式变成一排照片叠。"
  },
  "ipad-landscape": {
    id: "ipad-landscape",
    name: 'iPad 13" 横屏',
    badge: "Workbench 4:3",
    pt: "1376 × 1032 pt (@2x)",
    ratio: "4 : 3 (1.33)",
    posture: "桌面场景 · 窄侧栏",
    principle: "桌面场景：空白处放 Dustlight 自己的物件（尘筐、光瓶、剩余照片叠、打印机），不再堆信息面板。Home 保留一条窄侧栏。"
  }
};

window.SCREEN_SPECS = {
  home: {
    title: "01 Home 首页",
    iphone: "单栏纵向流：顶栏 → 存储提示 → Today Hero → 3列统计 → 2×2 模式网格。",
    "duo-folded": "紧凑单手外屏：顶栏精简为单行，Today Hero 压紧高度确保一屏可见主 CTA，下方 2×2 紧凑模式芯片。",
    "duo-unfolded": "今日照片扇形横跨折痕放在上半屏；左页放标题与架子（光瓶 = 累计留光、尘筐 = 累计释放、小票存根 = 连续天数），右页放「开始扫尘」和 3×2 模式照片叠。",
    "ipad-portrait": "无侧栏。上：大号今日照片扇形 + 开始扫尘；中：统计架子（光瓶 / 尘筐 / 小票存根 / 尘榜贴纸）；下：一排 6 个模式照片叠，叠的厚度 = 待清理数量。",
    "ipad-landscape": "190pt 窄侧栏放模式导航与尘榜、设置；主区以今日 15 张照片扇形为视觉中心，下接开始扫尘，底部一条架子把统计变成实物。"
  },
  swipe: {
    title: "02 Swipe 滑屏页",
    iphone: "顶栏进度 + 全宽 3:4 卡片堆叠 + 底部单手操作 Dock。",
    "duo-folded": "单手速扫外屏：顶栏极限收紧，留出最大卡片可视面积，底部单手拇指 Dock 紧贴底边。",
    "duo-unfolded": "照片卡横跨折痕尽量做大；尘筐在左下（左拇指），光瓶在右下（右拇指），本身就是扫尘 / 留光按钮；撤销移到顶栏右页。",
    "ipad-portrait": "照片卡占上部约 65%，后面一叠剩余照片表示进度；尘筐、光瓶分居左右下角作为拇指按钮，中间放撤销与预览。",
    "ipad-landscape": "去掉 Inspector：照片卡居中约 75% 高，后面露出剩余照片叠；左侧拟人尘筐（点筐口救回），右侧光瓶随留光变亮；底部浮动撤销 / 预览 / 分享，快捷键提示缩在右下角。"
  },
  settle: {
    title: "03 Settle 结算页",
    iphone: "顶栏 + 3 列待删缩略图网格 + 底部确认条。",
    "duo-folded": "紧凑顶栏 + 3 列高密度网格 + 底部单手确认主按钮。",
    "duo-unfolded": "4 列网格横跨折痕，中缝正好落在折痕上；尘筐与「确认扫尘」放在右页右下；点照片抬起预览，救回飞向顶栏光瓶。",
    "ipad-portrait": "5 列网格铺满；尘筐坐在右下角并带「确认扫尘」；点照片抬起放大预览；救回飞向顶栏光瓶。",
    "ipad-landscape": "6 列网格铺满全屏，不再左右分栏；尘筐坐在右下空位并带「确认扫尘」；点照片抬起成浮层预览；救回的照片飞向顶栏光瓶。"
  },
  receipt: {
    title: "04 Receipt 小票页",
    iphone: "居中热敏纸小票 + 底部海报分享 / 再来一轮 / 回到今日。",
    "duo-folded": "紧凑竖版热敏小票 + 底部主次操作区，单手即可一键分享或再来一轮。",
    "duo-unfolded": "左页：打印机 + 小票（文字不跨折痕）；右页：本轮尘筐与光瓶、尘榜 / 连续天数贴纸、三个操作按钮纵排。",
    "ipad-portrait": "打印机 → 吐出的小票 → 尘筐与光瓶分列两边 → 底部三按钮；贴纸贴在小票两侧。",
    "ipad-landscape": "打印机在顶部正中吐出小票；左边本轮尘筐（释放 MB），右边本轮光瓶（留光张数）；尘榜与连续天数做成贴纸；底部分享海报 / 再来一轮 / 回到今日。"
  },
  paywall: {
    title: "05 Paywall 买断页",
    iphone: "标准底部弹出 Sheet（竖向单栏）。",
    "duo-folded": "紧凑底部 Sheet：收紧权益行距与价格卡高度，无需滚动即可看到终身买断 CTA。",
    "duo-unfolded": "弹窗覆盖内屏：左页插画（装满光的光瓶 + 模式照片叠），右页权益、价格卡与解锁 CTA。",
    "ipad-portrait": "居中单栏弹窗：上方插画，下方标题、权益、价格卡与 CTA。",
    "ipad-landscape": "居中双栏弹窗：左半插画代替大段文字（装满光的光瓶 + 解锁的模式照片叠），右半标题、权益、价格卡与 CTA。"
  }
};

window.WF = {
  blk(title, opts = {}) {
    const { sub = "", tag = "", cls = "", style = "" } = opts;
    return `<div class="blk ${cls}"${style ? ` style="${style}"` : ""}>
      ${tag ? `<span class="blk-tag">${tag}</span>` : ""}
      <div class="blk-title">${title}</div>
      ${sub ? `<div class="blk-sub">${sub}</div>` : ""}
    </div>`;
  },

  tiles(count, colsClass, label = "Photo", minHeight = 38) {
    const items = Array.from({ length: count }, (_, i) =>
      `<div class="blk dim" style="min-height:${minHeight}px;padding:3px;"><div class="blk-sub">${label} ${i + 1}</div></div>`
    ).join("");
    return `<div class="${colsClass}">${items}</div>`;
  }
};

window.LAYOUT_RENDERERS = {};
