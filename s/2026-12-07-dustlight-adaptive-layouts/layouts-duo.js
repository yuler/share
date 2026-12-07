// iPhone Duo unfolded (scene ≈ 422 × 548, crease at x = 211). Soft crease rule:
// photos and illustrations may span the crease; buttons, text and tappable items never sit on it.
// Left page: x 0–199 · right page: x 223–422.
(function () {
  const { anno, pill, btn, topbar, swipeCard, bin, jar, fan, modeStack, printer, receipt, sticker, shelf, stub, tileGrid, dim } = window.SC;

  const MODES = [["随机", 1204, 1], ["截图", 386, 2], ["大视频", 42, 5], ["往年", 27, 6], ["连拍", 158, 3], ["模糊", 64, 7]];

  window.LAYOUT_RENDERERS["duo-unfolded"] = {
    home() {
      return `
        ${topbar(`<span class="serif" style="font-size:15px">Dustlight</span>${pill("Pro", "amber")}`, "", `${pill("42.8 GB")}${pill("⚙")}`)}
        <div class="scene">
          <div style="left:46px;top:0">${fan(330, 214, 5)}</div>
          ${anno("扇形横跨折痕", "left:4px;top:0")}
          <div style="left:0;top:232px;width:199px;display:flex;flex-direction:column;gap:2px">
            <span class="serif" style="font-size:18px">今日拾光</span>
            <span class="hint">周六 · 15 张 · 约 1 分钟</span>
          </div>
          ${btn("开始扫尘", "primary", "left:223px;top:236px;width:199px;min-height:40px")}
          ${shelf(`
            ${jar(54, { fill: 0.7, count: 312, label: "留光" })}
            ${bin(58, { count: 9, label: "2.4 GB" })}
            ${stub("连续\n6 天", 44)}
          `, "left:0;width:199px;top:330px;height:120px;padding:0 4px 6px")}
          ${sticker("尘榜 #1 · 184 MB", -4, "", "left:30px;top:476px;font-size:10px")}
          ${anno("左页：架子", "left:0;top:318px")}
          <span class="hint" style="left:223px;top:296px">清理模式</span>
          <div style="left:223px;width:199px;top:318px;display:grid;grid-template-columns:repeat(3,1fr);row-gap:10px;justify-items:center">
            ${MODES.map(([l, c, s]) => modeStack(l, c, s, 58)).join("")}
          </div>
          ${anno("右页：模式照片叠", "right:0;top:296px")}
        </div>`;
    },

    swipe() {
      return `
        ${topbar(`${pill("✕")}${pill("今日拾光", "amber")}`, "", `<span class="hint">4 / 15 · 剩 11</span>${pill("↶ 撤销")}`)}
        <div class="scene desk">
          ${swipeCard({ x: 68, y: 6, w: 286, h: 380, left: 11, meta: "11-18 · 东京 · 4.2 MB", countPill: false })}
          ${anno("卡片横跨折痕 · 控件不跨", "left:4px;top:0")}
          <span class="hint" style="left:6px;top:180px">← 扫尘</span>
          <span class="hint" style="right:6px;top:180px">留光 →</span>
          <div style="left:16px;top:414px">${bin(104, { count: 4, label: "尘筐 · 4" })}</div>
          <div style="right:22px;top:418px">${jar(96, { fill: 0.35, count: 7, label: "光瓶 · 7" })}</div>
          ${anno("左拇指", "left:132px;top:470px")}
          ${anno("右拇指", "right:132px;top:470px")}
        </div>`;
    },

    settle() {
      return `
        ${topbar(`${pill("‹")}<span style="font-size:12px;font-weight:800">结算 · 14 张</span>`, "",
          `${jar(24, { fill: 0.4, count: "", label: "" })}${btn("全部救回", "", "min-height:26px;padding:0 10px")}`)}
        <div class="scene">
          ${tileGrid(14, 4, { gap: 24, lift: 5, style: "left:0;right:0;top:0" })}
          ${anno("4 列 · 中缝正好落在折痕", "left:4px;top:-4px")}
          <span class="hint" style="left:0;top:470px;white-space:normal;width:190px;line-height:1.5">点照片抬起预览<br>30 天内可在「最近删除」找回</span>
          <div style="right:0;top:322px">${bin(112, { count: 14, label: "", cta: "确认扫尘" })}</div>
          ${anno("尘筐与 CTA 在右页", "right:0;top:316px")}
        </div>`;
    },

    receipt() {
      return `
        ${topbar(pill("本轮完成", "amber"), "", pill("✕"))}
        <div class="scene desk">
          <div style="left:10px;top:0">${printer(180)}</div>
          <div style="left:22px;top:28px">${receipt(156, 380, { compact: true })}</div>
          ${anno("左页：小票（文字不跨折痕）", "left:0;top:420px")}
          <div style="left:223px;width:199px;top:10px;display:flex;justify-content:space-around">
            ${bin(76, { count: 6, label: "48 MB" })}${jar(70, { fill: 0.55, count: 9, label: "留光 9" })}
          </div>
          ${sticker("连续 7 天", -6, "blue", "left:240px;top:140px")}
          ${sticker("尘榜 #2", 7, "", "left:330px;top:160px")}
          <div style="left:223px;width:199px;top:350px;display:flex;flex-direction:column;gap:8px">
            ${btn("↗ 分享海报", "primary", "min-height:40px")}${btn("再来一轮", "amber")}${btn("回到今日")}
          </div>
        </div>`;
    },

    paywall() {
      return `<div class="scene">
        ${dim(window.LAYOUT_RENDERERS["duo-unfolded"].home())}
        <div class="scrim"></div>
        <div class="sheet" style="left:0;right:0;top:40px;height:480px;display:flex;gap:24px">
          <div class="pw-art" style="flex:1">
            <div style="left:10px;top:40px;transform:rotate(-10deg)">${modeStack("截图", 386, 2, 54)}</div>
            <div style="right:8px;top:300px;transform:rotate(9deg)">${modeStack("视频", 42, 5, 54)}</div>
            <div style="left:50%;top:140px;transform:translateX(-50%)">${jar(120, { fill: 0.92, count: "∞", label: "" })}</div>
          </div>
          <div style="flex:1;padding:22px 14px 18px 0;display:flex;flex-direction:column;gap:8px">
            <span class="hint" style="color:var(--amber)">DUSTLIGHT PRO</span>
            <span class="serif" style="font-size:18px">一次买断<br>永久拾光</span>
            <div class="perk">不限轮数</div>
            <div class="perk">全部模式</div>
            <div class="perk">本机离线</div>
            <div class="price-card" style="margin-top:auto">
              <span class="hint" style="color:var(--amber)">无订阅</span>
              <span class="price">¥38</span>
            </div>
            ${btn("解锁终身版", "primary", "min-height:40px")}
            <span class="hint" style="text-align:center">恢复购买 · 以后再说</span>
          </div>
        </div>
        ${anno("左页插画 · 右页价格", "left:0;top:24px")}
      </div>`;
    }
  };
})();
