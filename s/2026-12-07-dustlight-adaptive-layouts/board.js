// Board: every screen × every device posture on one infinite canvas.
// Drag to pan · wheel / trackpad to scroll · ⌘/Ctrl + wheel or pinch to zoom around the cursor.
(function () {
  const DEVICE_ORDER = ["iphone", "duo-folded", "duo-unfolded", "ipad-portrait", "ipad-landscape"];
  const SCREEN_ORDER = ["home", "swipe", "settle", "receipt", "paywall"];
  const MIN_ZOOM = 0.1;
  const MAX_ZOOM = 3;

  // Hardware buttons drawn outside the bezel: [side, offset px, length px].
  const HW = {
    iphone: [["left", 96, 26], ["left", 140, 44], ["left", 194, 44], ["right", 150, 70], ["right", 420, 40]],
    "duo-folded": [["right", 120, 56], ["left", 90, 34]],
    "duo-unfolded": [["right", 90, 56], ["top", 330, 40]],
    "ipad-portrait": [["top", 570, 48], ["right", 40, 40], ["right", 90, 40]],
    "ipad-landscape": [["top", 760, 48], ["top", 40, 40], ["top", 90, 40]]
  };

  const canvasEl = document.getElementById("canvas");
  const boardEl = document.getElementById("board");
  const view = { x: 0, y: 0, z: 1 };

  function hwHtml(deviceId) {
    return HW[deviceId].map(([side, at, len]) => {
      const vertical = side === "left" || side === "right";
      const pos = vertical
        ? `${side}:-4px;top:${at}px;width:4px;height:${len}px`
        : `${side}:-4px;left:${at}px;height:4px;width:${len}px`;
      return `<i class="hw" style="${pos}"></i>`;
    }).join("");
  }

  function frameHtml(deviceId, screenId) {
    const content = window.LAYOUT_RENDERERS[deviceId][screenId]();
    return `
      <div class="frame ${deviceId}">
        ${hwHtml(deviceId)}
        <div class="screen">
          <div class="statusbar"><span>9:41</span><span class="sb-icons">▂▄▆ ◠ ▮</span></div>
          <div class="app">${content}</div>
          ${deviceId === "duo-unfolded" ? `<div class="crease"></div>` : ""}
          <div class="home-ind"></div>
        </div>
        <i class="cam ${deviceId.startsWith("duo") ? "hole" : ""}"></i>
      </div>`;
  }

  function renderBoard() {
    const head = `<div></div>` + DEVICE_ORDER.map((d) => {
      const m = window.DEVICE_META[d];
      return `<div class="col-head"><strong>${m.name}</strong><span>${m.pt} · ${m.badge}</span></div>`;
    }).join("");

    const rows = SCREEN_ORDER.map((s) =>
      `<div class="row-label">${window.SCREEN_SPECS[s].title}</div>` +
      DEVICE_ORDER.map((d) => `<div class="cell">${frameHtml(d, s)}</div>`).join("")
    ).join("");

    boardEl.innerHTML = head + rows;
  }

  const zoomLabelEl = document.getElementById("zoom-label");

  function apply() {
    boardEl.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.z})`;
    zoomLabelEl.textContent = `${Math.round(view.z * 100)}%`;
  }

  function fit() {
    const pad = 40;
    const w = boardEl.offsetWidth;
    const h = boardEl.offsetHeight;
    const z = Math.min((canvasEl.clientWidth - pad * 2) / w, (canvasEl.clientHeight - pad * 2) / h);
    view.z = Math.max(MIN_ZOOM, Math.min(1, z));
    view.x = (canvasEl.clientWidth - w * view.z) / 2;
    view.y = (canvasEl.clientHeight - h * view.z) / 2;
    apply();
  }

  function zoomAt(clientX, clientY, factor) {
    const rect = canvasEl.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const z = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, view.z * factor));
    view.x = px - ((px - view.x) * z) / view.z;
    view.y = py - ((py - view.y) * z) / view.z;
    view.z = z;
    apply();
  }

  canvasEl.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      // Trackpad pinch arrives as ctrl + wheel with small deltas; a mouse notch is ~100.
      // Clamp each event to ±8% so one notch never jumps more than that.
      const step = Math.max(-0.08, Math.min(0.08, -e.deltaY * 0.002));
      zoomAt(e.clientX, e.clientY, 1 + step);
    } else {
      view.x -= e.deltaX;
      view.y -= e.deltaY;
      apply();
    }
  }, { passive: false });

  let drag = null;

  canvasEl.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, id: e.pointerId };
    canvasEl.setPointerCapture(e.pointerId);
    canvasEl.classList.add("dragging");
  });

  canvasEl.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    view.x = drag.vx + e.clientX - drag.x;
    view.y = drag.vy + e.clientY - drag.y;
    apply();
  });

  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    canvasEl.classList.remove("dragging");
  };
  canvasEl.addEventListener("pointerup", endDrag);
  canvasEl.addEventListener("pointercancel", endDrag);

  function zoomCenter(factor) {
    const rect = canvasEl.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
  }

  const toolbarEl = document.getElementById("toolbar");
  // Keep toolbar presses from starting a canvas drag.
  toolbarEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  toolbarEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "out") zoomCenter(1 / 1.2);
    else if (act === "in") zoomCenter(1.2);
    else if (act === "fit") fit();
    else if (act === "actual") zoomCenter(1 / view.z);
  });

  renderBoard();
  fit();
})();
