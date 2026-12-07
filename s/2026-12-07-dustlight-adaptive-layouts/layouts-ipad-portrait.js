// iPad 13" portrait (scene ≈ 645 × 830 under the top bar). Same desk scene as landscape,
// stacked vertically: Dust Bin and Light Jar drop to the two bottom corners, next to the thumbs.
(function () {
  const { anno, pill, btn, topbar, swipeCard, bin, jar, fan, modeStack, printer, receipt, sticker, shelf, stub, tileGrid, dim } = window.SC;

  const MODES = [["随机", 1204, 1], ["截图", 386, 2], ["大视频", 42, 5], ["往年今日", 27, 6], ["相似连拍", 158, 3], ["模糊照片", 64, 7]];

  const brandBar = () => topbar(`<span class="serif" style="font-size:17px">Dustlight</span>${pill("Pro", "amber")}`, "", pill("⚙"));

  window.LAYOUT_RENDERERS["ipad-portrait"] = {
    home() {
      return `
        ${brandBar()}
        <div class="scene">
          <div style="left:0;top:0;display:flex;flex-direction:column;gap:2px">
            <span class="muted" style="font-size:11px;font-weight:600">周六 · 12 月 5 日</span>
            <span class="serif" style="font-size:22px">今日拾光</span>
          </div>
          ${pill("相册 42.8 GB · 最近删除 1.2 GB", "", "right:0;top:8px")}
          <div style="left:92px;top:30px">${fan(460, 300, 5)}</div>
          ${btn("开始扫尘 · 15 张 · 约 1 分钟", "primary", "left:182px;top:356px;width:280px;min-height:42px;font-size:12px")}
          <span class="hint" style="left:50%;top:406px;transform:translateX(-50%)">冷却中 128 张不会被抽中</span>
          ${shelf(`
            ${jar(84, { fill: 0.7, count: 312, label: "累计留光" })}
            ${bin(90, { count: 9, label: "累计释放 2.4 GB" })}
            ${stub("连续\n6 天\n最佳 9 天", 70)}
            ${sticker("尘榜 #1\n184 MB", 6, "", "margin-bottom:40px")}
          `, "left:0;right:0;top:446px;height:160px")}
          ${anno("架子：统计变成实物", "left:0;top:440px")}
          <span class="hint" style="left:0;top:640px">清理模式 · 叠得越厚，待清理越多</span>
          <div style="left:0;right:0;top:666px;display:flex;justify-content:space-between">
            ${MODES.map(([l, c, s]) => modeStack(l, c, s, 96)).join("")}
          </div>
          ${anno("侧栏收起 · 模式变成一排照片叠", "right:0;top:636px")}
        </div>`;
    },

    swipe() {
      return `
        ${topbar(pill("✕ 退出"), `${pill("今日拾光", "amber")}<div class="progress"><i></i></div><span class="hint">4 / 15</span>`, "")}
        <div class="scene desk">
          ${swipeCard({ x: 120, y: 10, w: 405, h: 540, left: 11 })}
          ${anno("照片卡占上部约 65%", "left:400px;top:4px")}
          <span class="hint" style="left:24px;top:270px;font-size:13px">← 扫尘</span>
          <span class="hint" style="right:24px;top:270px;font-size:13px">留光 →</span>
          <div style="left:34px;top:636px">${bin(140, { count: 4, label: "尘筐 · 4 张" })}</div>
          <div style="right:40px;top:642px">${jar(128, { fill: 0.35, count: 7, label: "光瓶 · 7 张" })}</div>
          <div style="left:50%;top:690px;transform:translateX(-50%);display:flex;flex-direction:column;gap:8px">
            ${btn("↶ 撤销", "round")}${btn("◎ 预览", "round")}
          </div>
          ${anno("尘筐 / 光瓶 = 两个拇指按钮", "left:200px;top:640px")}
        </div>`;
    },

    settle() {
      return `
        ${topbar(pill("‹ 返回"), `<span style="font-size:13px;font-weight:800">结算 · 21 张 · 168 MB</span>`,
          `${jar(28, { fill: 0.4, count: "", label: "" })}${btn("全部救回", "", "min-height:28px")}`)}
        <div class="scene">
          ${tileGrid(21, 5, { gap: 10, lift: 7, style: "left:0;right:0;top:0" })}
          ${anno("网格铺满 · 5 列", "left:4px;top:-4px")}
          <span class="hint" style="left:0;bottom:12px;white-space:normal;width:260px;line-height:1.5">点照片抬起预览 · 右上角 ↺ 救回<br>确认后进入「最近删除」，30 天内可找回</span>
          <div style="right:20px;bottom:0">${bin(150, { count: 21, label: "", cta: "确认扫尘 · 168 MB" })}</div>
        </div>`;
    },

    receipt() {
      return `
        ${topbar("", pill("本轮完成", "amber"), pill("✕"))}
        <div class="scene desk">
          <div style="left:172px;top:0">${printer(300)}</div>
          <div style="left:197px;top:50px">${receipt(250, 420)}</div>
          ${sticker("连续\n7 天", -9, "blue", "left:70px;top:150px")}
          ${sticker("尘榜 #2\n本周最佳", 8, "", "right:66px;top:120px")}
          <div style="left:70px;top:510px">${bin(124, { count: 6, label: "释放 48 MB" })}</div>
          <div style="right:80px;top:516px">${jar(112, { fill: 0.55, count: 9, label: "留光 9 张" })}</div>
          ${anno("打印机 → 小票 → 尘筐 / 光瓶 → 按钮", "left:0;top:0")}
          <div style="left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:10px">
            ${btn("↗ 分享海报", "primary", "min-height:42px")}${btn("再来一轮", "amber", "min-height:42px")}${btn("回到今日", "", "min-height:42px")}
          </div>
        </div>`;
    },

    paywall() {
      return `<div class="scene">
        ${dim(window.LAYOUT_RENDERERS["ipad-portrait"].home())}
        <div class="scrim"></div>
        <div class="sheet" style="left:88px;top:110px;width:470px;height:620px;display:flex;flex-direction:column">
          <div class="pw-art" style="height:240px">
            <div style="left:70px;top:50px;transform:rotate(-10deg)">${modeStack("截图", 386, 2, 66)}</div>
            <div style="right:70px;top:46px;transform:rotate(9deg)">${modeStack("大视频", 42, 5, 66)}</div>
            <div style="left:50%;top:26px;transform:translateX(-50%)">${jar(150, { fill: 0.92, count: "∞", label: "" })}</div>
          </div>
          <div style="flex:1;padding:20px 30px;display:flex;flex-direction:column;gap:9px">
            <span class="hint" style="color:var(--amber);letter-spacing:.1em">DUSTLIGHT PRO</span>
            <span class="serif" style="font-size:22px">一次买断，永久拾光</span>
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
        ${anno("单栏：插画在上 · 价格在下", "left:92px;top:92px")}
      </div>`;
    }
  };
})();
