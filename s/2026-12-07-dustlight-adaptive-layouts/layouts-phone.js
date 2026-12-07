(function () {
  const { blk, tiles } = window.WF;

  window.LAYOUT_RENDERERS.iphone = {
    home() {
      return `
        ${blk("Nav Bar + Date", { sub: "Dustlight · Pro · Settings", tag: "Header", cls: "solid", style: "min-height:36px" })}
        ${blk("Library Storage Tip", { sub: "Compact storage banner", cls: "amber", style: "min-height:32px" })}
        ${blk("Today Hero Card", { sub: "Peek Photo Fan + 15-Photo CTA", tag: "1-Col", cls: "solid", style: "flex:1.15" })}
        <div class="grid-3">
          ${blk("Streak", { sub: "Stat 1", cls: "solid" })}
          ${blk("Freed", { sub: "Stat 2", cls: "solid" })}
          ${blk("Swept", { sub: "Stat 3", cls: "solid" })}
        </div>
        <div class="col" style="flex:1">
          <div class="blk-sub zone-label">CLEANING MODES · 2×2</div>
          <div class="grid-2 grow">
            ${blk("Random", { cls: "solid" })}
            ${blk("Screenshots", { cls: "solid" })}
            ${blk("Large Videos", { cls: "solid" })}
            ${blk("On This Day", { cls: "solid" })}
          </div>
        </div>
        ${blk("Version Footer", { cls: "dim", style: "min-height:20px;padding:2px" })}
      `;
    },

    swipe() {
      return `
        ${blk("Swipe Header Bar", { sub: "Quit · Progress 4 / 15 · Mode", cls: "solid", style: "min-height:34px" })}
        ${blk("Swipe Card Stack", { sub: "Full-Width 3:4 Portrait Card\n← Dust  |  Keep →", tag: "1-Hand", cls: "solid grow" })}
        ${blk("Bottom Action Dock", { sub: "Dust Bin · Undo · Preview · Light Jar", tag: "Thumb Dock", cls: "amber", style: "min-height:66px" })}
      `;
    },

    settle() {
      return `
        ${blk("Settle Header", { sub: "Review Dust Bin · 6 items", cls: "solid", style: "min-height:36px" })}
        <div class="col grow" style="overflow:hidden">
          <div class="blk-sub zone-label">DUST BIN GRID · 3 COLS</div>
          ${tiles(9, "grid-3", "Photo", 48)}
        </div>
        ${blk("Bottom Confirm Bar", { sub: "30-day safety · Confirm Dust (48 MB)", tag: "CTA", cls: "cta", style: "min-height:64px" })}
      `;
    },

    receipt() {
      return `
        ${blk("Top Nav", { sub: "Back / Edge Swipe", cls: "dim", style: "min-height:28px" })}
        <div class="col grow" style="padding:0 14px">
          ${blk("Thermal Receipt Paper", { sub: "Date · Freed Space · Kept / Swept\nStreak Stamp · Torn Edge", tag: "Centered", cls: "solid grow" })}
        </div>
        ${blk("Rank Sticker", { sub: "本轮第 2 名 · 共 37 轮（满 3 轮且进前 3 才显示）", tag: "Top 3", cls: "amber", style: "min-height:30px" })}
        ${blk("Share Poster CTA", { cls: "cta", style: "min-height:40px" })}
        <div class="grid-2">
          ${blk("Play Again", { cls: "amber", style: "min-height:34px" })}
          ${blk("Home", { cls: "solid", style: "min-height:34px" })}
        </div>
      `;
    },

    paywall() {
      return `
        ${blk("Underlying Home (Dimmed)", { cls: "dim grow" })}
        <div class="modal-backdrop sheet-bottom">
          <div class="modal-sheet">
            ${blk("Eyebrow + Serif Title", { tag: "Bottom Sheet", cls: "solid", style: "min-height:58px" })}
            ${blk("Trial Status Banner", { cls: "amber", style: "min-height:34px" })}
            ${blk("3 Perks Checklist", { sub: "Unlimited · All Modes · Lifetime", cls: "solid grow" })}
            ${blk("Lifetime One-Time Plan", { sub: "Zero Subscriptions · Launch Promo", cls: "amber", style: "min-height:68px" })}
            ${blk("Unlock Lifetime CTA", { cls: "cta", style: "min-height:42px" })}
            ${blk("Restore · Dismiss", { cls: "dim", style: "min-height:22px" })}
          </div>
        </div>
      `;
    }
  };

  window.LAYOUT_RENDERERS["duo-folded"] = {
    home() {
      return `
        ${blk("Compact Cover Bar", { sub: "Dustlight · Pro · ⚙", tag: "Cover", cls: "solid", style: "min-height:30px" })}
        ${blk("Today Quick-Start Card", { sub: "Compact Peek Fan + 1-Tap Start CTA\n(Fits above the fold)", tag: "1-Hand", cls: "solid", style: "flex:1.15" })}
        <div class="grid-3">
          ${blk("Streak", { cls: "solid", style: "min-height:36px" })}
          ${blk("Freed", { cls: "solid", style: "min-height:36px" })}
          ${blk("Storage", { cls: "amber", style: "min-height:36px" })}
        </div>
        <div class="col" style="flex:0.9">
          <div class="blk-sub zone-label">QUICK MODES · COMPACT 2×2</div>
          <div class="grid-2 grow">
            ${blk("Random", { cls: "solid" })}
            ${blk("Screenshots", { cls: "solid" })}
            ${blk("Videos", { cls: "solid" })}
            ${blk("On This Day", { cls: "solid" })}
          </div>
        </div>
      `;
    },

    swipe() {
      return `
        ${blk("Slim Progress Bar", { sub: "✕ · 4 / 15 · Mode", tag: "Tight", cls: "solid", style: "min-height:28px" })}
        ${blk("Full-Bleed Card Stage", { sub: "Compact Cover Photo Card\nSingle-Hand Quick Sweep", tag: "Max Area", cls: "solid grow" })}
        ${blk("Thumb Reach Dock", { sub: "Dust · Undo · Keep (Tighter bottom spacing)", tag: "1-Hand", cls: "amber", style: "min-height:58px" })}
      `;
    },

    settle() {
      return `
        ${blk("Compact Settle Header", { sub: "6 items · Tap to rescue", cls: "solid", style: "min-height:30px" })}
        <div class="col grow" style="overflow:hidden">
          <div class="blk-sub zone-label">DUST BIN · 3 COLS (TIGHT)</div>
          ${tiles(9, "grid-3", "Photo", 40)}
        </div>
        ${blk("Single-Hand Confirm Bar", { sub: "Confirm Dust (48 MB) · 30d safe", tag: "CTA", cls: "cta", style: "min-height:54px" })}
      `;
    },

    receipt() {
      return `
        ${blk("Slim Nav", { sub: "Done", cls: "dim", style: "min-height:24px" })}
        <div class="col grow" style="padding:0 10px">
          ${blk("Compact Thermal Receipt", { sub: "Freed Space · Kept / Swept\nStreak Stamp", tag: "Cover", cls: "solid grow" })}
        </div>
        ${blk("Rank Sticker", { sub: "本轮第 2 名 · 共 37 轮", tag: "Top 3", cls: "amber", style: "min-height:26px;padding:3px" })}
        ${blk("Share Poster CTA", { cls: "cta", style: "min-height:36px" })}
        <div class="grid-2">
          ${blk("Again", { cls: "amber", style: "min-height:32px" })}
          ${blk("Home", { cls: "solid", style: "min-height:32px" })}
        </div>
      `;
    },

    paywall() {
      return `
        ${blk("Underlying Cover Home", { cls: "dim grow" })}
        <div class="modal-backdrop sheet-bottom" style="padding-top:14px">
          <div class="modal-sheet" style="height:95%;padding:10px;gap:6px">
            ${blk("Compact Title + Trial Pill", { tag: "No Scroll", cls: "solid", style: "min-height:48px" })}
            ${blk("3 Perks (Tight Rows)", { sub: "Unlimited · Modes · Offline", cls: "solid grow" })}
            ${blk("Lifetime One-Time Plan", { sub: "Zero Subscriptions", cls: "amber", style: "min-height:54px" })}
            ${blk("Unlock Lifetime CTA", { cls: "cta", style: "min-height:38px" })}
            ${blk("Restore · Dismiss", { cls: "dim", style: "min-height:20px" })}
          </div>
        </div>
      `;
    }
  };
})();
