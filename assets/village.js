// One sheet about one place, made to be printed: /place/sabhar, written by tools/build-pages.js. The place comes from the finder's list (assets/places.js).
(function () {
  "use strict";
  var W = window.WAYMARK, box = document.getElementById("v-sheet"), at = document.body.dataset.at, want = new URLSearchParams(location.search).get("n") || ""; if (!W || !box) return;
  var el = W.el, p = at ? window.PLACE_NAMES[+at] : window.PLACE_NAMES.filter(function (x) { return x[0] === want; })[0];
  if (p && !at) { location.replace(W.place(p)); return; }
  box.textContent = "";
  document.getElementById("v-print").addEventListener("click", function () { window.print(); });
  if (!p) { box.appendChild(el("h1", null, "Choose a place first")); var c = el("p"), ca = el("a", "btn solid", "Open the place-name finder"); ca.href = "places"; c.appendChild(ca); box.appendChild(c); document.getElementById("v-print").hidden = true; return; }
  var d = W.districts.filter(function (o) { return o[0] === p[3]; })[0], x = d && window.DISTRICT_INFO[d[0]], b = window.BOOK_INFO[p[4]];
  document.title = p[0] + " \u00b7 Waymark Project";
  var head = el("header", "v-head"), mark = document.querySelector(".brand svg").cloneNode(true); head.appendChild(mark); head.appendChild(el("span", null, "Waymark Project")); head.appendChild(el("span", "v-prog", "Bengal Heritage Archive")); box.appendChild(head);
  if (x) { var ban = el("div", "v-ban"), bi = el("img"); bi.src = "img/old/" + x.bg[0] + ".webp"; bi.alt = ""; bi.style.objectPosition = x.bg[1]; ban.appendChild(bi); box.appendChild(ban); }
  var h = el("h1", "notranslate", p[0]); h.translate = false; box.appendChild(h);
  var cols = el("div", "v-cols"), l = el("div", "v-l"), r = el("figure", "v-r"), dl = el("dl"); box.appendChild(cols); cols.appendChild(l); cols.appendChild(r);
  function fact(k, v) { dl.appendChild(el("dt", null, k)); dl.appendChild(el("dd", null, v)); }
  if (p[1].length) fact("Other names", p[1].join(", "));
  if (p[2]) fact("Today\u2019s district", p[2].replace(" (India)", ", India"));
  if (d) fact("Old district", d[1]);
  fact("Described in", b.title + ", " + b.year + ", page " + p[5] + " of the scan"); l.appendChild(dl);
  var found = el("div"); l.appendChild(found);
  var spot = d && window.ATLAS.places[d[0]];
  if (spot) {
    l.appendChild(el("h2", null, "The district in 1781")); var mb = el("div", "v-map"); l.appendChild(mb);
    var m = window.ATLAS.view(mb, spot[0], true); m.jump(spot[1], spot[2], 1000); if (spot[3]) m.ring(spot[1], spot[2]);
    l.appendChild(el("p", "fine", "From James Rennell\u2019s Bengal Atlas." + (spot[3] ? " He wrote " + spot[3] + (spot[4] ? ", " + spot[4] : "") + "." : "")));
  }
  if (x) { l.appendChild(el("h2", null, "People in the district")); l.appendChild(el("p", null, x.pop[0].toLocaleString("en-US") + " in 1872, " + x.pop[4].toLocaleString("en-US") + " in 1911.")); }
  box.appendChild(el("p", "v-care", "Old spellings, borders and scans are hard to match, so this may contain errors. Please check it against the book."));
  var foot = el("footer", "v-foot"); foot.textContent = "waymark.areebuzzaman.com/" + W.place(p) + "  \u00b7  Free to copy and share"; box.appendChild(foot);

  // How often the books name it.
  if (window.WAYMARK_WORDS && window.DecompressionStream) window.WAYMARK_WORDS().then(function (X) {
    return Promise.all([p[0]].concat(p[1]).map(function (n) {
      var ws = n.normalize("NFKD").toLowerCase().replace(/['\u2019]/g, "").match(/[a-z]{3,}/g) || []; if (!ws.length) return [n, 0];
      return Promise.all(ws.map(X.lookup)).then(function (f) { return [n, f.map(function (k) { return k.pages; }).reduce(function (a, c) { var s = new Set(c); return a.filter(function (g) { return s.has(g); }); }).length]; });
    }));
  }).then(function (c) {
    c = c.filter(function (k) { return k[1]; }); if (!c.length) return;
    found.appendChild(el("h2", null, "In our 39 books")); found.appendChild(el("p", null, c.map(function (k) { return k[0] + " is on " + k[1].toLocaleString("en-US") + (k[1] === 1 ? " page" : " pages"); }).join(", ") + "."));
  }).catch(function () {});

  // The page itself, drawn from the book's PDF.
  var base = new URL("assets/pdfjs/", document.baseURI).href, wait = el("p", "fine", "Fetching the page from the book\u2026"); r.appendChild(wait);
  import(base + "pdf.js").then(function (lib) {
    lib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.js";
    return lib.getDocument({ url: new URL(b.files[0][1], document.baseURI).href, disableAutoFetch: true, disableStream: true, rangeChunkSize: 262144, isEvalSupported: false }).promise;
  }).then(function (doc) { return doc.getPage(p[5]); }).then(function (pg) {
    var v = pg.getViewport({ scale: 1 }), cv = el("canvas"); v = pg.getViewport({ scale: 1500 / v.width }); cv.width = v.width; cv.height = v.height;
    return pg.render({ canvasContext: cv.getContext("2d"), viewport: v }).promise.then(function () {
      var im = el("img"); im.alt = "Scan of page " + p[5] + " of " + b.title; im.src = cv.toDataURL("image/jpeg", .85); var a = el("a"); a.href = W.page(p[4], p[5]); a.appendChild(im); r.insertBefore(a, wait); wait.textContent = "The page that describes " + p[0] + "."; box.dataset.ready = "1";
    });
  }).catch(function () { wait.textContent = ""; var a = el("a", null, "Read the page about " + p[0]); a.href = W.page(p[4], p[5]); wait.appendChild(a); box.classList.add("nopage"); });
})();
