// iPad 13" landscape (scene ≈ 872 × 603 under the top bar). Desk scene: the space around
// the photo holds Dustlight's own objects (Dust Bin, Light Jar, deck, printer) instead of panels.
(function () {
  const { photo, anno, pill, btn, topbar, swipeCard, bin, jar, fan, modeStack, printer, receipt, sticker, shelf, stub, tileGrid, dim } = window.SC;

  const MODES = [
    ["✦ 今日拾光", "15", true],
    ["🎲 随机拾光", "1,204"],
    ["📱 只看截图", "386"],
    ["🎬 大体积视频", "42"],
    ["🗓 往年今日", "27"],
    ["◫ 相似连拍", "158"]
  ];

  function sidebar() {
    return `<div class="sidebar" style="left:0;top:0;bottom:0;width:190px">
      <div class="side-brand"><span class="serif" style="font-size:17px">Dustlight</span>${pill("Pro", "amber")}</div>
      <div class="side-group">模式</div>
      ${MODES.map(([l, c, a]) => `<div class="side-item ${a ? "active" : ""}"><span>${l}</span><span>${c}</span></div>`).join("")}
      <div style="flex:1"></div>
      <div class="side-item"><span>🏆 尘榜与记录</span></div>
      <div class="side-item"><span>⚙ 设置</span></div>
    </div>`;
  }

  window.LAYOUT_RENDERERS["ipad-landscape"] = {
    home() {
      return `<div class="scene">
        ${sidebar()}
        ${anno("窄侧栏 190pt · 原生导航", "left:8px;top:-2px")}
        <div style="left:214px;top:4px;display:flex;flex-direction:column;gap:2px">
          <span class="muted" style="font-size:11px;font-weight:600">周六 · 12 月 5 日</span>
          <span class="serif" style="font-size:24px">今日拾光</span>
        </div>
        ${pill("相册 42.8 GB · 最近删除 1.2 GB", "", "right:0;top:10px")}
        <div style="left:288px;top:60px">${fan(520, 320, 5)}</div>
        ${anno("今日 15 张照片扇形 = 视觉中心", "left:600px;top:66px")}
        ${btn("开始扫尘 · 15 张 · 约 1 分钟", "primary", "left:418px;top:396px;width:260px;min-height:42px;font-size:12px")}
        <span class="hint" style="left:470px;top:446px">冷却中 128 张不会被抽中</span>
        ${shelf(`
          ${jar(86, { fill: 0.7, count: 312, label: "累计留光" })}
          ${bin(92, { count: 9, label: "累计释放 2.4 GB" })}
          ${stub("连续\n6 天\n最佳 9 天", 70)}
          ${sticker("尘榜 #1\n184 MB", 6, "", "margin-bottom:40px")}
        `, "left:236px;right:24px;top:476px;height:140px")}
        ${anno("架子：统计变成实物", "left:236px;top:470px")}
      </div>`;
    },

    swipe() {
      return `
        ${topbar(pill("✕ 退出"), `${pill("今日拾光", "amber")}<div class="progress"><i></i></div><span class="hint">4 / 15</span>`, "")}
        <div class="scene desk">
          ${swipeCard({ x: 260, y: 10, w: 352, h: 470, left: 11 })}
          ${anno("照片卡 3:4 · 约 75% 高", "left:470px;top:4px")}
          ${anno("后面一叠的厚度 = 剩余进度", "left:420px;top:500px")}
          <span class="hint" style="left:72px;top:212px;font-size:13px">← 扫尘</span>
          <i class="dust-mote" style="left:40px;top:262px"></i>
          <i class="dust-mote" style="left:198px;top:250px"></i>
          <i class="dust-mote" style="left:186px;top:440px"></i>
          <div style="left:48px;top:250px">${bin(150, { count: 4, label: "尘筐 · 4 张 · 28 MB" })}</div>
          ${anno("尘筐即扫尘按钮 · 点筐口救回", "left:24px;top:440px")}
          <span class="hint" style="right:92px;top:212px;font-size:13px">留光 →</span>
          <div style="right:56px;top:250px">${jar(140, { fill: 0.35, count: 7, label: "光瓶 · 留光 7 张" })}</div>
          ${anno("光瓶随留光变亮", "right:60px;top:440px")}
          <div style="left:50%;bottom:4px;transform:translateX(-50%);display:flex;gap:8px">
            ${btn("↶ 撤销", "round")}${btn("◎ 预览", "round")}${btn("↗ 分享", "round")}
          </div>
          <span class="hint" style="right:0;bottom:10px;font-weight:600">← → 决定 · ⌘Z 撤销 · 空格 预览</span>
        </div>`;
    },

    settle() {
      return `
        ${topbar(pill("‹ 返回"), `<span style="font-size:13px;font-weight:800">结算 · 尘筐 21 张 · 168 MB</span>`,
          `${jar(28, { fill: 0.4, count: "", label: "" })}${btn("全部救回", "", "min-height:28px")}`)}
        <div class="scene">
          ${tileGrid(21, 6, { gap: 10, lift: 8, style: "left:0;right:0;top:0" })}
          ${anno("网格铺满 · 6 列", "left:4px;top:-4px")}
          ${anno("点照片 = 抬起放大预览", "left:330px;top:150px")}
          <div class="flight" style="left:400px;top:-2px;width:440px;transform:rotate(-8deg)"></div>
          ${anno("救回 → 飞回光瓶", "left:640px;top:4px")}
          <span class="hint" style="left:452px;top:520px;white-space:normal;width:190px;line-height:1.5">确认后进入「最近删除」<br>30 天内都能找回</span>
          <div style="right:40px;top:444px">${bin(112, { count: 21, label: "", cta: "确认扫尘" })}</div>
          ${anno("尘筐坐在右下 · CTA 在它身上", "right:20px;top:428px")}
        </div>`;
    },

    receipt() {
      return `
        ${topbar("", pill("本轮完成", "amber"), pill("✕"))}
        <div class="scene desk">
          <div style="left:286px;top:0">${printer(300)}</div>
          <div style="left:311px;top:50px">${receipt(250, 470)}</div>
          ${anno("小票从打印机吐出", "left:580px;top:12px")}
          ${sticker("连续\n7 天", -9, "blue", "left:196px;top:96px")}
          ${sticker("尘榜 #2\n本周最佳", 8, "", "left:592px;top:110px")}
          <div style="left:92px;top:230px">${bin(130, { count: 6, label: "扫掉 6 张 · 释放 48 MB" })}</div>
          <div style="right:104px;top:236px">${jar(118, { fill: 0.55, count: 9, label: "留光 9 张" })}</div>
          ${anno("左：本轮尘筐  右：本轮光瓶", "left:90px;top:214px")}
          <div style="left:50%;bottom:6px;transform:translateX(-50%);display:flex;gap:10px">
            ${btn("↗ 分享海报", "primary", "min-height:40px")}${btn("再来一轮", "amber", "min-height:40px")}${btn("回到今日", "", "min-height:40px")}
          </div>
        </div>`;
    },

    paywall() {
      return `<div class="scene">
        ${dim(window.LAYOUT_RENDERERS["ipad-landscape"].home())}
        <div class="scrim"></div>
        <div class="sheet" style="left:116px;top:80px;width:640px;height:480px;display:flex">
          <div class="pw-art" style="width:300px">
            <div style="left:30px;top:70px;transform:rotate(-10deg)">${modeStack("截图", 386, 2, 70)}</div>
            <div style="right:26px;top:60px;transform:rotate(9deg)">${modeStack("大视频", 42, 5, 70)}</div>
            <div style="left:50%;top:150px;transform:translateX(-50%)">${jar(150, { fill: 0.92, count: "∞", label: "" })}</div>
            <span class="hint" style="left:50%;bottom:26px;transform:translateX(-50%)">装满光的光瓶 · 解锁全部模式</span>
          </div>
          <div style="flex:1;padding:30px 28px;display:flex;flex-direction:column;gap:10px">
            <span class="hint" style="color:var(--amber);letter-spacing:.1em">DUSTLIGHT PRO</span>
            <span class="serif" style="font-size:24px">一次买断，永久拾光</span>
            ${pill("免费试用剩 2 轮", "ghost", "align-self:flex-start")}
            <div class="perk">每天不限轮数</div>
            <div class="perk">全部清理模式</div>
            <div class="perk">100% 本机离线</div>
            <div class="price-card" style="margin-top:auto">
              <span class="hint" style="color:var(--amber)">首发优惠 · 无订阅</span>
              <span class="price">¥38 <span class="muted" style="font-size:12px">终身</span></span>
            </div>
            ${btn("解锁终身版", "primary", "min-height:42px")}
            <span class="hint" style="text-align:center">恢复购买 · 以后再说</span>
          </div>
        </div>
        ${anno("左插画 · 右价格", "left:120px;top:62px")}
      </div>`;
    }
  };
})();
