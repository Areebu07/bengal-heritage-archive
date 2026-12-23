// James Rennell's Bengal Atlas (1781), close up. Three double sheets, joined from their two halves and cut into
// 1000-pixel tiles in img/atlas/ (<sheet>.webp is the small overview, <sheet>-<column>-<row>.webp the tiles).
// Used by /atlas, /river and the district pages.
(function () {
  "use strict";
  var SHEETS = {
    delta: { w: 6613, h: 4813, name: "The Delta of the Ganges", plate: "Plate I", page: [2, 12] },
    east: { w: 6724, h: 3208, name: "The Low Countries beyond the Ganges", plate: "Plate VI", page: [2, 22] },
    north: { w: 6570, h: 3798, name: "The Northern Provinces of Bengal", plate: "Plate V", page: [2, 20] }
  };
  // Where each district is on the sheets, and the name Rennell wrote there.
  var PLACES = {
    dacca: ["delta", 3640, 880, "Dacca"], mymensingh: ["east", 3340, 930, "Bygonbarry", "the village beside today\u2019s Mymensingh town"], bakarganj: ["delta", 3440, 2720, "Backergunge"],
    tippera: ["delta", 4820, 1190, "Comillah"], noakhali: ["delta", 4330, 2020, "Luckipour", "today\u2019s Lakshmipur"], chittagong: ["delta", 5820, 2970, "Islamabad", "the Mughal name for Chittagong"],
    cht: ["delta", 6200, 2850, "", "Rennell left the hills east of Chittagong almost empty"], khulna: ["delta", 2290, 2250, "Culna"], pabna: ["east", 1850, 2190, "Pubna"], rajshahi: ["east", 750, 1590, "Bauleah", "the old name of Rajshahi town"],
    bogra: ["east", 2080, 840, "Buggoorah"], rangpur: ["north", 3560, 2190, "Rungpour"], dinajpur: ["north", 2740, 2330, "Dinagepour"], jalpaiguri: ["north", 2800, 930, "Jelpigory"],
    murshidabad: ["delta", 330, 190, "Moorshedabad"], nadia: ["delta", 520, 1310, "Nuddea"], "24parganas": ["delta", 470, 2640, "Calcutta"], hooghly: ["delta", 560, 2160, "Hoogly"]
  };
  var T = 1000, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // view(box, sheet, still): a map that can be dragged, zoomed and sent to a spot. still leaves out the controls.
  function view(box, name, still) {
    var me = { sheet: null }, plane = document.createElement("div"), S, tiles = {}, x = 0, y = 0, s = .2, run = 0;
    plane.className = "a-plane"; box.classList.add("atlas"); box.appendChild(plane);
    var NS = "http://www.w3.org/2000/svg", over = document.createElementNS(NS, "svg"); over.setAttribute("class", "a-over"); me.over = over;

    me.load = function (n) {
      name = n; S = SHEETS[n]; me.sheet = n; tiles = {}; plane.textContent = ""; over.textContent = "";
      plane.style.width = S.w + "px"; plane.style.height = S.h + "px";
      var base = new Image(); base.src = "img/atlas/" + n + ".webp"; base.alt = S.name + ", from James Rennell\u2019s Bengal Atlas of 1781"; base.className = "a-base"; base.draggable = false; plane.appendChild(base);
      over.setAttribute("viewBox", "0 0 " + S.w + " " + S.h); plane.appendChild(over); me.fit();
    };
    function fitScale() { return Math.min(box.clientWidth / S.w, box.clientHeight / S.h); }
    function fillScale() { return Math.max(box.clientWidth / S.w, box.clientHeight / S.h); }
    function draw() {
      var W = box.clientWidth, H = box.clientHeight, hw = W / 2 / s, hh = H / 2 / s;
      s = Math.max(fitScale() * .96, Math.min(1.6, s)); hw = W / 2 / s; hh = H / 2 / s;
      x = hw * 2 > S.w ? S.w / 2 : Math.max(hw, Math.min(S.w - hw, x)); y = hh * 2 > S.h ? S.h / 2 : Math.max(hh, Math.min(S.h - hh, y));
      plane.style.transform = "translate(" + (W / 2 - x * s) + "px," + (H / 2 - y * s) + "px) scale(" + s + ")";
      box.style.setProperty("--k", 1 / s);
      if (s * (devicePixelRatio || 1) < .3) return;
      for (var c = Math.max(0, Math.floor((x - hw) / T)); c * T < Math.min(S.w, x + hw); c++) for (var r = Math.max(0, Math.floor((y - hh) / T)); r * T < Math.min(S.h, y + hh); r++) {
        var k = c + "-" + r; if (tiles[k]) continue;
        var im = tiles[k] = new Image(); im.className = "a-tile"; im.alt = ""; im.draggable = false; im.decoding = "async"; im.style.left = c * T + "px"; im.style.top = r * T + "px";
        im.onload = function () { this.classList.add("in"); }; im.onerror = function () { this.remove(); };
        im.src = "img/atlas/" + name + "-" + k + ".webp"; plane.insertBefore(im, over);
      }
    }
    me.fit = function () { run++; x = S.w / 2; y = S.h / 2; s = still ? fillScale() : fitScale(); draw(); };
    // Glide to a spot. wide is how many sheet pixels to show across the box.
    me.fly = function (tx, ty, wide, ms) {
      var go = ++run, x0 = x, y0 = y, s0 = s, s1 = Math.max(fitScale() * .96, box.clientWidth / wide), t0 = 0; ms = ms || 1600;
      if (calm) { x = tx; y = ty; s = s1; draw(); return; }
      // Pull back a little on long journeys, so the eye can follow.
      var far = Math.hypot(tx - x, ty - y) * Math.min(s0, s1) / box.clientWidth, dip = Math.min(.55, far * .35);
      requestAnimationFrame(function step(t) {
        if (go !== run) return; t0 = t0 || t;
        var k = Math.min(1, (t - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        x = x0 + (tx - x0) * e; y = y0 + (ty - y0) * e; s = Math.exp(Math.log(s0) + Math.log(s1 / s0) * e) * (1 - dip * Math.sin(Math.PI * e));
        draw(); if (k < 1) requestAnimationFrame(step);
      });
    };
    me.jump = function (tx, ty, wide) { run++; x = tx; y = ty; s = box.clientWidth / wide; draw(); };
    me.zoom = function (f, px, py) {
      run++; var r = box.getBoundingClientRect(), dx = (px == null ? r.width / 2 : px - r.left) - r.width / 2, dy = (py == null ? r.height / 2 : py - r.top) - r.height / 2, s0 = s;
      s = Math.max(fitScale() * .96, Math.min(1.6, s * f)); x += dx / s0 - dx / s; y += dy / s0 - dy / s; draw();
    };
    me.ring = function (px, py, label) {
      var g = document.createElementNS(NS, "g"); g.setAttribute("class", "a-ring"); g.setAttribute("transform", "translate(" + px + " " + py + ")");
      g.innerHTML = '<g class="a-same"><circle r="34"/><circle r="34" class="a-pulse"/></g>'; over.appendChild(g); return g;
    };
    me.redraw = function () { if (S) draw(); };
    addEventListener("resize", me.redraw);

    if (!still) {
      box.tabIndex = 0; box.setAttribute("role", "application"); box.setAttribute("aria-label", "Map of 1781. Arrow keys move it, plus and minus zoom.");
      var P = {}, gap = 0;
      box.addEventListener("pointerdown", function (e) { if (e.target.closest("button, a, select, .a-panel")) return; P[e.pointerId] = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); run++; gap = 0; box.classList.add("held"); });
      box.addEventListener("pointermove", function (e) {
        var p = P[e.pointerId]; if (!p) return;
        var ids = Object.keys(P), n = ids.length;
        x -= (e.clientX - p[0]) / s / n; y -= (e.clientY - p[1]) / s / n; P[e.pointerId] = [e.clientX, e.clientY];
        if (n === 2) { var a = P[ids[0]], b = P[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) me.zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = d; }
        draw();
      });
      ["pointerup", "pointercancel"].forEach(function (v) { box.addEventListener(v, function (e) { delete P[e.pointerId]; gap = 0; if (!Object.keys(P).length) box.classList.remove("held"); }); });
      box.addEventListener("wheel", function (e) { if (e.target.closest(".a-panel")) return; e.preventDefault(); me.zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), e.clientX, e.clientY); }, { passive: false });
      box.addEventListener("dblclick", function (e) { if (!e.target.closest("button, a, select, .a-panel")) me.zoom(1.8, e.clientX, e.clientY); });
      box.addEventListener("keydown", function (e) {
        if (e.target !== box) return;
        var m = 90 / s, k = { ArrowLeft: [-m, 0], ArrowRight: [m, 0], ArrowUp: [0, -m], ArrowDown: [0, m] }[e.key];
        if (k) { run++; x += k[0]; y += k[1]; draw(); e.preventDefault(); } else if (e.key === "+" || e.key === "=") me.zoom(1.4); else if (e.key === "-") me.zoom(1 / 1.4);
      });
      var z = document.createElement("div"); z.className = "a-zoom";
      [["+", "Zoom in", 1.5], ["\u2212", "Zoom out", 1 / 1.5]].forEach(function (b) { var q = document.createElement("button"); q.type = "button"; q.textContent = b[0]; q.setAttribute("aria-label", b[1]); q.addEventListener("click", function () { me.zoom(b[2]); }); z.appendChild(q); });
      box.appendChild(z);
    }
    if (name) me.load(name);
    return me;
  }
  window.ATLAS = { sheets: SHEETS, places: PLACES, view: view };

  // The atlas page: choose a district and the map glides there.
  var W = window.WAYMARK, box = document.getElementById("atlas"), pick = document.getElementById("a-pick");
  if (!box || !W) return;
  var m = view(box, null), say = document.getElementById("a-say"), tabs = document.getElementById("a-tabs");
  W.districts.slice().sort(function (a, b) { return a[1].localeCompare(b[1]); }).forEach(function (d) { var o = W.el("option", null, d[1]); o.value = d[0]; pick.appendChild(o); });
  Object.keys(SHEETS).forEach(function (k) { var b = W.el("button", null, SHEETS[k].name); b.type = "button"; b.dataset.k = k; b.addEventListener("click", function () { pick.value = ""; m.load(k); tell(); history.replaceState(null, "", "atlas?sheet=" + k); }); tabs.appendChild(b); });
  function tell(id) {
    Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === m.sheet)); });
    say.textContent = "";
    if (!id) { say.appendChild(document.createTextNode("Drag to move, scroll or pinch to zoom.")); return; }
    var p = PLACES[id], d = W.districts.filter(function (x) { return x[0] === id; })[0];
    if (p[3]) { say.appendChild(document.createTextNode("Look for ")); say.appendChild(W.el("b", "notranslate", p[3])); say.appendChild(document.createTextNode((p[4] ? ", " + p[4] : "") + ". ")); }
    else say.appendChild(document.createTextNode(p[4] + ". "));
    var a = W.el("a", null, "More about " + d[1]); a.href = "district?id=" + id; say.appendChild(a);
  }
  function go(id) {
    var p = PLACES[id]; if (!p) return;
    if (m.sheet !== p[0]) m.load(p[0]);
    m.over.textContent = ""; m.ring(p[1], p[2]); m.fly(p[1], p[2], Math.max(620, Math.min(1150, box.clientWidth * .9)), 2200); tell(id);
  }
  pick.addEventListener("change", function () { if (pick.value) { go(pick.value); history.replaceState(null, "", "atlas?id=" + pick.value); } });
  var q = new URLSearchParams(location.search), id = q.get("id");
  if (PLACES[id]) { pick.value = id; m.load(PLACES[id][0]); setTimeout(function () { go(id); }, 500); }
  else { m.load(SHEETS[q.get("sheet")] ? q.get("sheet") : "delta"); tell(); }
})();
