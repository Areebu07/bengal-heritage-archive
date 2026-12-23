// The book reader. Address: read?id=<book>&part=<n>&page=<n>&q=<words to mark>. It uses Mozilla's pdf.js (assets/pdfjs)
// and only fetches the pages being read, so a large book opens quickly.
(function () {
  "use strict";
  var box = document.querySelector("[data-reader]"); if (!box) return;
  var W = window.WAYMARK, el = W.el, q = new URLSearchParams(location.search), id = q.get("id"), book = window.BOOK_INFO[id];
  function by(n) { return document.getElementById(n); }
  var sheet = by("rd-sheet"), note = by("rd-note"), num = by("rd-num"), of = by("rd-of"), toc = by("rd-toc"), save = by("rd-save"), prev = by("rd-prev"), next = by("rd-next"), zoom = by("rd-zoom");
  if (!book || !book.files) { note.textContent = "That book is not here. "; var c = el("a", null, "See the catalog"); c.href = "catalog"; note.appendChild(c); box.classList.add("empty"); return; }
  var files = book.files, part = Math.min(files.length, Math.max(1, +q.get("part") || 1)), page = Math.max(1, +q.get("page") || 1), words = (q.get("q") || "").toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; });
  var atlas = /rennell/.test(files[0][1]), lib = null, doc = null, big = false, turn = 0, cache = {};
  document.title = book.title + " \u00b7 Waymark Project";
  var t = by("rd-title"); t.textContent = book.title; t.href = book.page;

  // Contents: the chapters, or just the parts.
  var chaps = (window.CHAPTERS || {})[id] || files.map(function (f, i) { return [i + 1, 1, files.length > 1 ? f[0] : "Start"]; });
  chaps.forEach(function (c, i) { var o = el("option", null, c[2] + (files.length > 1 && window.CHAPTERS[id] ? " (" + files[c[0] - 1][0] + ")" : "")); o.value = i; toc.appendChild(o); });
  function mark() { var at = -1; chaps.forEach(function (c, i) { if (c[0] < part || (c[0] === part && c[1] <= page)) at = i; }); toc.value = at < 0 ? "" : at; }
  toc.addEventListener("change", function () { var c = chaps[toc.value]; if (c) go(c[0], c[1]); });

  function two() { return !big && innerWidth >= 1000 && innerWidth > innerHeight * 1.15; }
  function fail() {
    note.textContent = "This book did not open here. "; var a = el("a", null, "Open the PDF at page " + page); a.href = files[part - 1][1] + "#page=" + page; note.appendChild(a); note.hidden = false; box.classList.add("empty");
  }
  function open(n) {
    if (cache[n]) return cache[n];
    var task = lib.getDocument({ url: files[n - 1][1], disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144, isEvalSupported: false });
    return (cache[n] = task.promise);
  }

  function hit(layer) {
    if (!words.length) return;
    var re = new RegExp("(^|[^a-z])((?:" + words.join("|") + ")(?:s|\u2019s)?)(?![a-z])", "gi");
    [].forEach.call(layer.querySelectorAll("span"), function (s) {
      if (s.children.length) return; var x = s.textContent, m, at = 0, bits = document.createDocumentFragment(), found = false; re.lastIndex = 0;
      while ((m = re.exec(x))) { found = true; var i = m.index + m[1].length; bits.appendChild(document.createTextNode(x.slice(at, i))); bits.appendChild(el("mark", null, m[2])); at = i + m[2].length; }
      if (found) { bits.appendChild(document.createTextNode(x.slice(at))); s.textContent = ""; s.appendChild(bits); }
    });
  }
  function leaf(d, n, w, h, me) {
    var f = el("div", "rd-page"); f.setAttribute("aria-label", "Page " + n); f.setAttribute("role", "group");
    return d.getPage(n).then(function (p) {
      var v = p.getViewport({ scale: 1 }), s = big ? w / v.width : Math.min(w / v.width, h / v.height); v = p.getViewport({ scale: s });
      var c = el("canvas"), k = Math.min(2.5, Math.max(1.5, devicePixelRatio || 1));
      c.width = v.width * k; c.height = v.height * k; f.style.width = v.width + "px"; f.style.height = v.height + "px"; f.style.setProperty("--scale-factor", s); f.appendChild(c);
      if (me !== turn) return f;
      return p.render({ canvasContext: c.getContext("2d"), viewport: v, transform: [k, 0, 0, k, 0, 0] }).promise.then(function () {
        var l = el("div", "textLayer notranslate"); l.translate = false; f.appendChild(l);
        p.getTextContent().then(function (tc) { return new lib.TextLayer({ textContentSource: tc, container: l, viewport: v }).render(); }).then(function () { hit(l); }).catch(function () {});
        return f;
      });
    });
  }
  function show(dir) {
    var me = ++turn; note.hidden = false; note.textContent = "Opening\u2026"; box.classList.add("busy");
    setTimeout(function () { // the 1781 atlas has huge scans
      if (me !== turn || note.hidden || box.classList.contains("empty")) return;
      note.textContent = "Still opening. This page is a very large scan. "; if (atlas) { var a = el("a", null, "Use the quick map instead"); a.href = "atlas"; note.appendChild(a); }
    }, 5000);
    open(part).then(function (d) {
      if (me !== turn) return; doc = d; page = Math.min(page, d.numPages); of.textContent = "of " + d.numPages; num.max = d.numPages; num.value = page; mark();
      var pair = two() && page < d.numPages, room = by("rd-room"), w = room.clientWidth - (innerWidth < 700 ? 0 : 150), h = room.clientHeight - 24;
      if (big) w = Math.min(w, 1100);
      history.replaceState(null, "", "read?id=" + encodeURIComponent(id) + (files.length > 1 ? "&part=" + part : "") + "&page=" + page + (q.get("q") ? "&q=" + encodeURIComponent(q.get("q")) : ""));
      save.href = files[part - 1][1]; prev.disabled = page <= 1 && part <= 1; next.disabled = page + (pair ? 1 : 0) >= d.numPages && part >= files.length;
      return Promise.all((pair ? [page, page + 1] : [page]).map(function (n) { return leaf(d, n, pair ? w / 2 : w, h, me); })).then(function (fs) {
        if (me !== turn) return; sheet.textContent = ""; fs.forEach(function (f) { sheet.appendChild(f); }); sheet.className = "rd-sheet" + (pair ? " pair" : "") + (dir ? dir > 0 ? " fwd" : " back" : ""); void sheet.offsetWidth; sheet.classList.add("in");
        note.hidden = true; box.classList.remove("busy"); room.scrollTop = 0; room.scrollLeft = 0;
        var on = page + fs.length; if (on <= d.numPages && !atlas) d.getPage(on).then(function (p) { p.getOperatorList(); }); // have the next page ready
      });
    }).catch(function () { if (me === turn) fail(); });
  }
  function go(pt, pg, dir) { part = pt; page = pg; show(dir); }
  function step(dir) {
    if (!doc) return; var by = two() ? 2 : 1;
    if (dir > 0) { if (page + by <= doc.numPages) go(part, page + by, 1); else if (part < files.length) go(part + 1, 1, 1); }
    else if (page > 1) go(part, Math.max(1, page - by), -1); else if (part > 1) open(part - 1).then(function (d) { go(part - 1, d.numPages, -1); });
  }
  prev.addEventListener("click", function () { step(-1); }); next.addEventListener("click", function () { step(1); });
  num.addEventListener("change", function () { if (+num.value >= 1) go(part, +num.value); });
  zoom.addEventListener("click", function () { big = !big; zoom.setAttribute("aria-pressed", String(big)); box.classList.toggle("big", big); show(); });
  by("rd-find").addEventListener("submit", function (e) { e.preventDefault(); var v = by("rd-q").value.trim(); if (v) location.href = "search#q=" + encodeURIComponent(v) + "&book=" + encodeURIComponent(id); });
  addEventListener("keydown", function (e) { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === "ArrowRight" || e.key === "PageDown") { step(1); e.preventDefault(); } if (e.key === "ArrowLeft" || e.key === "PageUp") { step(-1); e.preventDefault(); } });
  var sx = 0, sy = 0; sheet.addEventListener("touchstart", function (e) { sx = e.touches.length === 1 ? e.touches[0].clientX : NaN; sy = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (!big && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.6 && !(window.visualViewport && visualViewport.scale > 1.05)) step(dx < 0 ? 1 : -1); });
  var wide = innerWidth, wait; addEventListener("resize", function () { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(wait); wait = setTimeout(function () { show(); }, 250); });

  var base = new URL("assets/pdfjs/", document.baseURI).href;
  import(base + "pdf.js").then(function (m) { lib = m; lib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.js"; show(); }).catch(fail);
})();
