// James Rennell's Bengal Atlas (1781), close up. Three double sheets, joined from their two halves and cut into
// 1000-pixel tiles in img/atlas/ (<sheet>.webp is the small overview, <sheet>-<column>-<row>.webp the tiles).
// Used by /atlas, /river, /explore and the district pages. <sheet>-now*.webp is the same ground from space, bent to fit the sheet.
(function () {
  "use strict";
  var SHEETS = {
    delta: { w: 6613, h: 4813, name: "The Delta of the Ganges", plate: "Plate I", page: 34 },
    east: { w: 6724, h: 3208, name: "The Low Countries beyond the Ganges", plate: "Plate VI", page: 44 },
    north: { w: 6570, h: 3798, name: "The Northern Provinces of Bengal", plate: "Plate V", page: 42 }
  };
  // Where each district is on the sheets, and the name Rennell wrote there.
  var PLACES = {
    dacca: ["delta", 3640, 880, "Dacca"], mymensingh: ["east", 3340, 930, "Bygonbarry", "the village beside today\u2019s Mymensingh town"], bakarganj: ["delta", 3440, 2720, "Backergunge"],
    tippera: ["delta", 4820, 1190, "Comillah"], noakhali: ["delta", 4330, 2020, "Luckipour", "today\u2019s Lakshmipur"], chittagong: ["delta", 5820, 2970, "Islamabad", "the Mughal name for Chittagong"],
    cht: ["delta", 6200, 2850, "", "Rennell left the hills east of Chittagong almost empty"], khulna: ["delta", 2290, 2250, "Culna"], pabna: ["east", 1850, 2190, "Pubna"], rajshahi: ["east", 750, 1590, "Bauleah", "the old name of Rajshahi town"],
    bogra: ["east", 2080, 840, "Buggoorah"], rangpur: ["north", 3560, 2190, "Rungpour"], dinajpur: ["north", 2740, 2330, "Dinagepour"], jalpaiguri: ["north", 2800, 930, "Jelpigory"],
    murshidabad: ["delta", 330, 190, "Moorshedabad"], nadia: ["delta", 520, 1310, "Nuddea"], "24parganas": ["delta", 470, 2640, "Calcutta"], hooghly: ["delta", 560, 2160, "Hoogly"]
  };
  // Today's towns, placed on the satellite pictures.
  var TOWNS = {
    delta: [["Dhaka", 3676, 797], ["Kolkata", 500, 2656], ["Khulna", 2342, 2248], ["Barishal", 3563, 2426], ["Chattogram", 5763, 2968], ["Cumilla", 4843, 1238], ["Jashore", 1826, 1717], ["Faridpur", 2808, 1036], ["Kushtia", 1725, 578], ["Noakhali", 4692, 2154], ["Cox\u2019s Bazar", 5970, 4362], ["Chandpur", 4039, 1601], ["Pabna", 1913, 422]],
    east: [["Dhaka", 3511, 2599], ["Cumilla", 4662, 3063], ["Faridpur", 2677, 2835], ["Kushtia", 1607, 2356], ["Mymensingh", 3503, 1003], ["Rajshahi", 831, 1607], ["Bogura", 1963, 848], ["Sylhet", 5662, 787], ["Sirajganj", 2457, 1477], ["Tangail", 2786, 1803], ["Brahmanbaria", 4551, 2261], ["Pabna", 1784, 2197]],
    north: [["Bogura", 3795, 3614], ["Rangpur", 3650, 2195], ["Dinajpur", 2766, 2355], ["Jalpaiguri", 2909, 951], ["Siliguri", 2496, 640], ["Cooch Behar", 3950, 1286], ["Dhubri", 4713, 1787], ["Purnia", 1088, 2076], ["English Bazar", 2024, 3325], ["Kurigram", 4216, 2107]]
  };
  var T = 1000, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // view(box, sheet, still): a map that can be dragged, zoomed and sent to a spot. still leaves out the controls.
  function view(box, name, still) {
    var me = { sheet: null }, plane = document.createElement("div"), S, tiles = {}, now = null, clip, bar, cut = 100, x = 0, y = 0, s = .2, run = 0;
    plane.className = "a-plane"; box.classList.add("atlas"); box.appendChild(plane);
    var NS = "http://www.w3.org/2000/svg", over = document.createElementNS(NS, "svg"); over.setAttribute("class", "a-over"); me.over = over;

    me.load = function (n) {
      name = n; S = SHEETS[n]; me.sheet = n; tiles = {}; plane.textContent = ""; over.textContent = "";
      plane.style.width = S.w + "px"; plane.style.height = S.h + "px";
      var base = new Image(); base.src = "img/atlas/" + n + ".webp"; base.alt = S.name + ", from James Rennell\u2019s Bengal Atlas of 1781"; base.className = "a-base"; base.draggable = false; plane.appendChild(base);
      over.setAttribute("viewBox", "0 0 " + S.w + " " + S.h); plane.appendChild(over); if (clip) fillNow(); me.fit();
    };
    function fillNow() {
      now.textContent = ""; now.style.width = S.w + "px"; now.style.height = S.h + "px";
      var base = new Image(); base.src = "img/atlas/" + name + "-now.webp"; base.alt = "The same ground from space today"; base.className = "a-base"; base.draggable = false; now.appendChild(base);
      TOWNS[name].forEach(function (t) { var b = document.createElement("span"); b.className = "a-town notranslate"; b.translate = false; b.textContent = t[0]; b.style.left = t[1] + "px"; b.style.top = t[2] + "px"; now.appendChild(b); });
    }
    function slide(v) { cut = Math.max(0, Math.min(100, v)); box.style.setProperty("--cut", cut + "%"); bar.setAttribute("aria-valuenow", Math.round(cut)); }
    // The satellite picture on the right of a bar that can be dragged.
    me.compare = function (on, asked) {
      if (!clip && on) {
        clip = document.createElement("div"); clip.className = "a-clip"; now = document.createElement("div"); now.className = "a-plane a-now"; clip.appendChild(now); box.insertBefore(clip, plane.nextSibling);
        bar = document.createElement("div"); bar.className = "a-bar"; bar.tabIndex = 0;
        [["role", "slider"], ["aria-label", "Slide between 1781 and today"], ["aria-valuemin", 0], ["aria-valuemax", 100]].forEach(function (a) { bar.setAttribute(a[0], a[1]); });
        bar.innerHTML = "<b>1781</b><i></i><b>Today</b>"; box.appendChild(bar);
        var held = false;
        bar.addEventListener("pointerdown", function (e) { held = true; me.still = true; bar.setPointerCapture(e.pointerId); e.preventDefault(); bar.focus({ preventScroll: true }); });
        bar.addEventListener("pointermove", function (e) { if (held) { var r = box.getBoundingClientRect(); slide((e.clientX - r.left) / r.width * 100); } });
        ["pointerup", "pointercancel"].forEach(function (v) { bar.addEventListener(v, function () { held = false; }); });
        bar.addEventListener("keydown", function (e) { var k = { ArrowLeft: -4, ArrowRight: 4, Home: -100, End: 100 }[e.key]; if (k) { me.still = true; slide(cut + k); e.preventDefault(); e.stopPropagation(); } });
        if (S) { fillNow(); draw(); }
      }
      if (!clip) return;
      clip.hidden = bar.hidden = !on; box.classList.toggle("a-two", !!on);
      if (on) me.sweep(100, 50, 1500, asked);
    };
    // Move the bar by itself, until someone takes hold of it.
    me.sweep = function (a, b, ms, asked) {
      me.still = false; if (calm && !asked) { slide(b); return; } var t0 = 0; slide(a);
      requestAnimationFrame(function step(t) { if (me.still) return; t0 = t0 || t; var k = Math.min(1, (t - t0) / ms); slide(a + (b - a) * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)); if (k < 1) requestAnimationFrame(step); });
    };
    function fitScale() { return Math.min(box.clientWidth / S.w, box.clientHeight / S.h); }
    function fillScale() { return Math.max(box.clientWidth / S.w, box.clientHeight / S.h); }
    function draw() {
      var W = box.clientWidth, H = box.clientHeight, hw = W / 2 / s, hh = H / 2 / s;
      s = Math.max(fitScale() * .96, Math.min(1.6, s)); hw = W / 2 / s; hh = H / 2 / s;
      x = hw * 2 > S.w ? S.w / 2 : Math.max(hw, Math.min(S.w - hw, x)); y = hh * 2 > S.h ? S.h / 2 : Math.max(hh, Math.min(S.h - hh, y));
      plane.style.transform = "translate(" + (W / 2 - x * s) + "px," + (H / 2 - y * s) + "px) scale(" + s + ")";
      if (now) now.style.transform = plane.style.transform;
      box.style.setProperty("--k", 1 / s);
      if (s * (devicePixelRatio || 1) < .3) return;
      for (var c = Math.max(0, Math.floor((x - hw) / T)); c * T < Math.min(S.w, x + hw); c++) for (var r = Math.max(0, Math.floor((y - hh) / T)); r * T < Math.min(S.h, y + hh); r++) {
        tile(c, r, "", plane, over); if (now && !clip.hidden) tile(c, r, "now-", now, now.children[1]);
      }
    }
    function tile(c, r, set, to, before) {
      var k = set + c + "-" + r; if (tiles[k]) return;
      var im = tiles[k] = new Image(); im.className = "a-tile"; im.alt = ""; im.draggable = false; im.decoding = "async"; im.style.left = c * T + "px"; im.style.top = r * T + "px";
      im.onload = function () { this.classList.add("in"); }; im.onerror = function () { this.remove(); };
      im.src = "img/atlas/" + name + "-" + k + ".webp"; to.insertBefore(im, before);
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
      box.addEventListener("pointerdown", function (e) { if (e.target.closest("button, a, select, .a-panel, .a-bar")) return; P[e.pointerId] = [e.clientX, e.clientY]; box.setPointerCapture(e.pointerId); run++; gap = 0; box.classList.add("held"); });
      box.addEventListener("pointermove", function (e) {
        var p = P[e.pointerId]; if (!p) return;
        var ids = Object.keys(P), n = ids.length;
        x -= (e.clientX - p[0]) / s / n; y -= (e.clientY - p[1]) / s / n; P[e.pointerId] = [e.clientX, e.clientY];
        if (n === 2) { var a = P[ids[0]], b = P[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) me.zoom(d / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = d; }
        draw();
      });
      ["pointerup", "pointercancel"].forEach(function (v) { box.addEventListener(v, function (e) { delete P[e.pointerId]; gap = 0; if (!Object.keys(P).length) box.classList.remove("held"); }); });
      box.addEventListener("wheel", function (e) { if (e.target.closest(".a-panel")) return; e.preventDefault(); me.zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), e.clientX, e.clientY); }, { passive: false });
      box.addEventListener("dblclick", function (e) { if (!e.target.closest("button, a, select, .a-panel, .a-bar")) me.zoom(1.8, e.clientX, e.clientY); });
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
  // Start the comparison when the map comes into sight.
  function whenSeen(box, m) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); m.compare(true); } }, { threshold: .5 }); io.observe(box);
  }
  // The satellite picture's licence asks for this line wherever it is shown.
  function credit() {
    var p = document.createElement("p"); p.className = "fine";
    p.innerHTML = 'Satellite picture: <a href="https://cloudless.eox.at">EOxCloudless</a> by EOX IT Services GmbH, 2016, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, bent to fit the old map. Contains modified Copernicus Sentinel data.'; return p;
  }
  window.ATLAS = { sheets: SHEETS, places: PLACES, view: view, whenSeen: whenSeen, credit: credit };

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
  var both = document.getElementById("a-both"), credit = document.getElementById("a-credit");
  function two(on, asked) { m.compare(on, asked); both.setAttribute("aria-pressed", String(on)); both.textContent = on ? "Show only 1781" : "Slide to today"; credit.hidden = !on; }
  both.addEventListener("click", function () { two(both.getAttribute("aria-pressed") !== "true", true); });
  function go(id) {
    var p = PLACES[id]; if (!p) return;
    if (m.sheet !== p[0]) m.load(p[0]);
    m.over.textContent = ""; m.ring(p[1], p[2]); m.fly(p[1], p[2], Math.max(620, Math.min(1150, box.clientWidth * .9)), 2200); tell(id);
  }
  pick.addEventListener("change", function () { if (pick.value) { go(pick.value); history.replaceState(null, "", "atlas?id=" + pick.value); } });
  var q = new URLSearchParams(location.search), id = q.get("id");
  if (PLACES[id]) { pick.value = id; m.load(PLACES[id][0]); setTimeout(function () { go(id); }, 500); }
  else { m.load(SHEETS[q.get("sheet")] ? q.get("sheet") : "delta"); tell(); }
  if (q.has("today")) setTimeout(function () { two(true); }, PLACES[id] ? 2800 : 600);
})();
