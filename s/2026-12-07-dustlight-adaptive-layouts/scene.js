// Mid-fi scene primitives for the large-screen "desk" layouts.
// Mirrors real app components: AnthropomorphicTrashBinView (bin), LightJarView (jar),
// DustReceiptPrinterView (printer + receipt), HomePeekFan (fan), SwipeContainerFanOverlay (deck).
(function () {
  const px = (n) => `${Math.round(n)}px`;

  // Abstract photo placeholder: flat block, alternating tint so neighbours read apart.
  function photo(i, style = "") {
    return `<div class="ph ${i % 2 ? "alt" : ""}" style="${style}"><span>Photo</span></div>`;
  }

  function anno(text, style = "") {
    return `<span class="anno" style="${style}">${text}</span>`;
  }

  function pill(text, cls = "", style = "") {
    return `<span class="pill ${cls}" style="${style}">${text}</span>`;
  }

  function btn(text, cls = "", style = "") {
    return `<div class="btn ${cls}" style="${style}">${text}</div>`;
  }

  function topbar(left, center, right, style = "") {
    return `<div class="tb" style="${style}">
      <div class="tb-side">${left}</div>
      <div class="tb-center">${center}</div>
      <div class="tb-side right">${right}</div>
    </div>`;
  }

  // Swipe card with a visible deck behind it; deck thickness = photos left in the Round.
  function swipeCard({ x, y, w, h, left = 11, meta = "2025-11-18 · 东京 · 4.2 MB", seed = 2, countPill = true }) {
    const layers = Math.min(left, 6);
    const deck = Array.from({ length: layers }, (_, k) => {
      const o = (layers - k) * 4;
      return `<div class="card layer" style="left:${px(x + o * 0.6)};top:${px(y + o)};width:${px(w)};height:${px(h)}"></div>`;
    }).join("");
    return `${deck}
      <div class="card" style="left:${px(x)};top:${px(y)};width:${px(w)};height:${px(h)}">
        ${photo(seed)}
        <div class="card-meta">${pill(meta)}</div>
      </div>
      ${countPill ? pill(`剩 ${left} 张`, "ghost", `position:absolute;left:${px(x + w / 2)};top:${px(y + h + layers * 4 + 8)};transform:translateX(-50%)`) : ""}`;
  }

  // Dust Bin placeholder (AnthropomorphicTrashBinView in the app).
  function bin(s, { count = 4, label = "尘筐", cta = "", style = "" } = {}) {
    return `<div class="obj" style="width:${px(s)};${style}">
      <div class="ph-block dust" style="height:${px(s)}"><b>尘筐</b><small>Dust Bin</small><span class="badge">${count}</span></div>
      ${label ? `<div class="obj-cap">${label}</div>` : ""}
      ${cta ? `<div class="btn primary">${cta}</div>` : ""}
    </div>`;
  }

  // Light Jar placeholder (LightJarView). Inner bar = fill level.
  function jar(s, { fill = 0.4, count = 9, label = "光瓶", style = "" } = {}) {
    return `<div class="obj" style="width:${px(s)};${style}">
      <div class="ph-block amber" style="height:${px(s)}">
        <i class="lvl" style="height:${Math.round(fill * 100)}%"></i>
        ${s >= 40 ? `<b>光瓶 ${count}</b><small>Light Jar</small>` : ""}
      </div>
      ${label ? `<div class="obj-cap">${label}</div>` : ""}
    </div>`;
  }

  // Today's peek fan.
  function fan(w, h, n = 5) {
    const mid = (n - 1) / 2;
    const cw = w * 0.3;
    const items = Array.from({ length: n }, (_, i) => {
      const d = i - mid;
      return `<div class="fan-card" style="bottom:${px(h * 0.16)};width:${px(cw)};height:${px(cw * 1.33)};left:${px(w / 2 - cw / 2 + d * w * 0.13)};transform:rotate(${d * 8}deg) translateY(${px(Math.abs(d) * h * 0.04)})">${photo(i + 1)}</div>`;
    }).join("");
    return `<div class="fan" style="width:${px(w)};height:${px(h)}">${items}</div>`;
  }

  // A mode as a stack of photos; thickness = photos waiting in that mode.
  function modeStack(label, count, seed, w) {
    const layers = Math.max(1, Math.min(4, Math.ceil(count / 40)));
    const back = Array.from({ length: layers }, (_, k) =>
      `<div class="stack-layer" style="transform:translate(${(layers - k) * 3}px,${-(layers - k) * 3}px) rotate(${(layers - k) * 2}deg)"></div>`
    ).join("");
    return `<div class="mstack" style="width:${px(w)}">
      <div class="mstack-pile" style="height:${px(w * 0.82)}">${back}<div class="stack-top">${photo(seed)}</div></div>
      <div class="mstack-label">${label}</div>
      <div class="mstack-count">${count} 张</div>
    </div>`;
  }

  function printer(w) {
    return `<div class="ph-block ink" style="width:${px(w)};height:${px(w * 0.18)}"><b>打印机</b></div>`;
  }

  function receipt(w, h, { compact = false } = {}) {
    const rows = compact ? 4 : 6;
    return `<div class="ph-block paper" style="width:${px(w)};height:${px(h)}">
      <b>热敏小票</b><small>日期 · 扫尘 / 留光 · 释放 MB · 印章</small>
      ${Array.from({ length: rows }, (_, i) => `<i class="line" style="width:${70 - (i % 3) * 12}%"></i>`).join("")}
    </div>`;
  }

  function sticker(text, rot = -6, cls = "", style = "") {
    return `<div class="sticker ${cls}" style="transform:rotate(${rot}deg);${style}">${text}</div>`;
  }

  // Wooden shelf holding the cumulative stat objects.
  function shelf(itemsHtml, style = "") {
    return `<div class="shelf" style="${style}">${itemsHtml}</div>`;
  }

  // Receipt-paper stat stub on the Home shelf. `best` adds the amber stamp (最佳一轮).
  function stub(label, value, sub = "", { w = 96, best = false } = {}) {
    return `<div class="stat-stub ${best ? "best" : ""}" style="width:${px(w)}">
      <span class="ss-label">${label}</span>
      <span class="ss-value">${value}</span>
      ${sub ? `<span class="ss-sub">${sub}</span>` : ""}
      ${best ? `<i class="ss-stamp">最佳</i>` : ""}
    </div>`;
  }

  // The four Home shelf stubs; only 最佳一轮 needs new data (max RoundHistory.freedBytes).
  function statStubs(w) {
    return [
      stub("连续扫尘", "6 天", "", { w }),
      stub("累计释放", "2.4 GB", "共 1,208 张", { w }),
      stub("今日已释放", "48 MB", "", { w }),
      stub("最佳一轮", "184 MB", "12 月 3 日", { w, best: true })
    ].join("");
  }

  // Dust Bin review grid. Tap = move out of the Dust Bin (same as phone); `restored` tiles show 已留光.
  function tileGrid(n, cols, { gap = 8, restored = [], style = "" } = {}) {
    const tiles = Array.from({ length: n }, (_, i) =>
      `<div class="tile ${restored.includes(i) ? "restored" : ""}">${photo(i + 3)}${restored.includes(i) ? `<span class="tile-tag">已留光</span>` : ""}</div>`
    ).join("");
    return `<div class="tgrid" style="grid-template-columns:repeat(${cols},1fr);gap:${px(gap)};${style}">${tiles}</div>`;
  }

  // System context-menu preview (long press / right click): enlarged photo + native menu.
  function ctxPreview(w, style = "") {
    return `<div class="ctx" style="width:${px(w)};${style}">
      <div class="ctx-photo" style="height:${px(w * 0.75)}">${photo(5)}</div>
      <div class="ctx-menu">
        <div><span>移出尘筐</span><span>↺</span></div>
        <div><span>全屏查看</span><span>⤢</span></div>
      </div>
    </div>`;
  }

  function dim(html, style = "") {
    return `<div class="dim-layer" style="${style}">${html}</div>`;
  }

  window.SC = { photo, anno, pill, btn, topbar, swipeCard, bin, jar, fan, modeStack, printer, receipt, sticker, shelf, stub, statStubs, tileGrid, ctxPreview, dim };
})();
