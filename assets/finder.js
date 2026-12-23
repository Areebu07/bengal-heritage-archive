// The place-name finder: /places#q=Maheshkhali. The list comes from the district books (assets/places.js).
// Names that are not on it are matched by sound against every word in the search files, in the visitor's browser.
(function () {
  "use strict";
  var W = window.WAYMARK, LIST = window.PLACE_NAMES, form = document.getElementById("pl-form");
  if (!form || !W || !LIST) return;
  var el = W.el, info = window.BOOK_INFO, box = document.getElementById("pl-q"), out = document.getElementById("pl-out");
  var opts = document.getElementById("pl-list"), status = document.getElementById("pl-status"), map = document.getElementById("pl-map");
  var words = null, run = 0, view = [3, 3, 709, 778], pins = {};
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function flat(s) { return s.normalize("NFKD").toLowerCase().replace(/[^a-z]/g, ""); }
  // How a name sounds: Maiskhal and Moheshkhali, Serajganj and Sirajgunge come out alike.
  function sound(s) {
    s = flat(s).replace(/(gunge|gunj|gonj|ganj)/g, "gnj").replace(/(pore|poor|pour|pur)$/, "pr")
      .replace(/ph/g, "f").replace(/chh|ch/g, "\u0001").replace(/([bdgjkt])h/g, "$1").replace(/sh/g, "s").replace(/z/g, "j").replace(/ck|q/g, "k")
      .replace(/c(?=[eiy])/g, "s").replace(/c/g, "k").replace(/x/g, "ks").replace(/[wv]/g, "b").replace(/\u0001/g, "c");
    var first = /^[aeiouy]/.test(s) ? "a" : "";
    return first + s.replace(/[aeiouyh]/g, "").replace(/(.)\1+/g, "$1");
  }
  function far(a, b) {
    var row = [], i, j; for (j = 0; j <= b.length; j++) row[j] = j;
    for (i = 1; i <= a.length; i++) { var up = row[0]; row[0] = i; for (j = 1; j <= b.length; j++) { var t = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, up + (a[i - 1] === b[j - 1] ? 0 : 1)); up = t; } }
    return row[b.length];
  }
  var ROWS = LIST.map(function (p) { return { p: p, names: [p[0]].concat(p[1]).map(function (n) { return [n, flat(n), sound(n)]; }) }; });

  function match(q) {
    var f = flat(q), s = sound(q);
    if (f.length < 2) return [];
    return ROWS.map(function (r) {
      var best = 99;
      r.names.forEach(function (n, i) {
        var d = n[1] === f ? 0 : n[1].indexOf(f) === 0 ? 1 : f.length > 3 && s.length > 1 && n[2] === s ? 2 + far(f, n[1]) / 20 : f.length > 5 && far(f, n[1]) === 1 ? 3 : 99;
        best = Math.min(best, d + i / 100);
      });
      return { r: r, d: best };
    }).filter(function (m) { return m.d < 99; }).sort(function (a, b) { return a.d - b.d || a.r.p[0].length - b.r.p[0].length; });
  }

  // The map: every old district as a pin. The one a place belongs to lights up and the map moves in.
  map.innerHTML = window.RIVERS;
  W.districts.forEach(function (o) {
    var g = W.svg("a", { "class": "pin", href: "district?id=" + o[0], "aria-label": o[1] }, map);
    W.svg("circle", { cx: o[5], cy: o[6], r: 3 }, g);
    W.svg("text", { x: o[5] + 8, y: o[6] + 4 }, g).textContent = o[0] === "cht" ? "Hill Tracts" : o[1].replace(/ \(.*\)/, "");
    pins[o[0]] = [g, o];
  });
  var turn = 0;
  function go(id) {
    var to = [3, 3, 709, 778], me = ++turn, from = view.slice(), t0 = 0;
    Object.keys(pins).forEach(function (k) { pins[k][0].classList.toggle("here", k === id); });
    if (pins[id]) { var o = pins[id][1]; to = [Math.max(3, Math.min(412, o[5] - 150)), Math.max(3, Math.min(481, o[6] - 150)), 300, 300]; }
    function set(v) { view = v; map.setAttribute("viewBox", v.map(function (k) { return k.toFixed(1); }).join(" ")); }
    if (still) return set(to);
    requestAnimationFrame(function step(t) {
      if (me !== turn) return;
      t0 = t0 || t; var k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3);
      set(from.map(function (a, i) { return a + (to[i] - a) * e; }));
      if (k < 1) requestAnimationFrame(step);
    });
  }

  function link(text, href, cls) { var a = el("a", cls, text); a.href = href; return a; }
  function pages(n) { return n.toLocaleString("en-US") + (n === 1 ? " page" : " pages"); }
  function load() { return words || (words = window.DecompressionStream && window.WAYMARK_WORDS ? window.WAYMARK_WORDS() : Promise.reject()); }
  // The pages where every word of a name appears.
  function mentions(x, name) {
    var ws = name.normalize("NFKD").toLowerCase().replace(/['\u2019]/g, "").match(/[a-z]{3,}/g) || [];
    return Promise.all(ws.map(x.lookup)).then(function (r) {
      return r.map(function (f) { return f.pages; }).reduce(function (a, b) { var s = new Set(b); return a.filter(function (p) { return s.has(p); }); });
    });
  }
  function counts(names, to, me) {
    load().then(function (x) {
      return Promise.all(names.map(function (n) { return mentions(x, n).then(function (p) { return [n, p.length]; }); }));
    }).then(function (all) {
      all = all.filter(function (c) { return c[1]; }).sort(function (a, b) { return b[1] - a[1]; });
      if (me !== run || !all.length) return;
      to.appendChild(el("p", "label", "In all the books"));
      var ul = el("ul", "pl-counts");
      all.forEach(function (c) { var li = el("li"), a = link("", "search#q=" + encodeURIComponent(c[0])), b = el("b", "notranslate", c[0]); b.translate = false; a.appendChild(b); a.appendChild(document.createTextNode(" " + pages(c[1]))); li.appendChild(a); ul.appendChild(li); });
      to.appendChild(ul);
    }).catch(function () {});
  }

  function card(p, me) {
    var c = el("article", "pl-card"), h = el("h2", "notranslate", p[0]), dl = el("dl"), b = info[p[4]], d = W.districts.filter(function (o) { return o[0] === p[3]; })[0];
    h.translate = false; c.appendChild(h);
    function fact(k, v) { dl.appendChild(el("dt", null, k)); var dd = el("dd"); dd.appendChild(typeof v === "string" ? document.createTextNode(v) : v); dl.appendChild(dd); return dd; }
    if (p[1].length) { var dd = fact("Other names", p[1].join(", ")); dd.className = "notranslate"; dd.translate = false; }
    if (p[2]) fact("Today\u2019s district", p[2].replace(" (India)", ", India"));
    if (d) fact("Old district", link(d[1], "district?id=" + d[0]));
    c.appendChild(dl);
    var say = el("blockquote", "pl-say"); c.appendChild(say);
    var act = el("p", "acts"); act.appendChild(link("Read the page about it", W.page(p[4], p[5]), "btn solid")); act.appendChild(link("Make a page to print", "village?n=" + encodeURIComponent(p[0]), "btn")); act.appendChild(el("span", "pl-src", b.title + ", " + b.year)); c.appendChild(act);
    var more = el("div", "pl-more"); c.appendChild(more);
    load().then(function (x) {
      var book = x.books.filter(function (k) { return k[0] === p[4]; })[0][1], at = x.place(book, book[0][1] + p[5] - 1);
      return x.unzip("t/" + at.chunk + ".gz").then(function (t) {
        var text = JSON.parse(t)[at.at], ws = p[0].toLowerCase().replace(/['\u2019]/g, "").match(/[a-z]{3,}/g);
        var s = x.snippet(text, ws); 
        // Start at the entry itself, not in the middle of the one before it.
        var head = [].filter.call(s.querySelectorAll("mark"), function (k) { return k.nextSibling && /^[^a-z]{0,3}(?:\([^)]*\))?\s*[.,:]?\s*[\u2014\u2013-]/.test(k.nextSibling.textContent); })[0];
        while (head && head.previousSibling) head.previousSibling.remove();
        if (me === run && s.querySelector("mark")) { say.appendChild(s); say.appendChild(el("p", "pl-src", "A computer read this text, so some letters are wrong. The page itself is clear.")); } else say.remove();
      });
    }).catch(function () { say.remove(); });
    counts([p[0]].concat(p[1]), more, me);
    return c;
  }

  // Not on the list: words in the books that sound the same.
  function soundsLike(q, me) {
    var s = sound(q), f = flat(q);
    if (s.length < 2 || f.length < 4) { status.textContent = "Type a little more of the name."; return; }
    status.textContent = "Looking through the books for names that sound like " + q + "\u2026";
    var same = { k: "kcq", s: "sc", j: "jz", b: "bvw", f: "fp", a: "aeiouy", c: "c", p: "p" }[s[0]] || s[0];
    load().then(function (x) {
      return Promise.all(x.shards.filter(function (h) { return same.indexOf(h[0]) >= 0; }).map(function (h) { return x.unzip("w/" + h + ".gz"); }));
    }).then(function (files) {
      if (me !== run) return;
      var got = [];
      files.forEach(function (t) { t.split("\n").forEach(function (l) { var i = l.indexOf(" "), w = l.slice(0, i), n = l.split(",").length; if (w.length > 3 && (w === f || (n > 1 && sound(w) === s && far(w, f) <= Math.max(2, f.length / 2.5)))) got.push([w, n]); }); });
      got.sort(function (a, b) { return (b[0] === f) - (a[0] === f) || b[1] - a[1]; });
      if (!got.length) { status.textContent = "No name like " + q + " turned up. Try the nearest market town, or the district."; return; }
      status.textContent = q + " is not one of the " + LIST.length + " places on our list, but these words in the books look or sound like it:";
      var ul = el("ul", "pl-counts big");
      got.slice(0, 12).forEach(function (g) { var li = el("li"), n = g[0][0].toUpperCase() + g[0].slice(1), a = link("", "search#q=" + encodeURIComponent(n)), b = el("b", "notranslate", n); b.translate = false; a.appendChild(b); a.appendChild(document.createTextNode(" " + pages(g[1]))); li.appendChild(a); ul.appendChild(li); });
      out.appendChild(ul);
    }).catch(function () { if (me === run) status.textContent = "The word lists did not load. Check your connection and try again."; });
  }

  function find(q) {
    var me = ++run; q = q.trim(); out.textContent = ""; status.textContent = "";
    document.title = (q ? q + " \u00b7 " : "") + "Place-name finder \u00b7 Waymark Project";
    if (!q) { go(""); return; }
    var m = match(q);
    if (!m.length) { go(""); soundsLike(q, me); return; }
    var top = m.filter(function (x) { return x.d < 1; }); if (!top.length) top = m.slice(0, 1);
    top.slice(0, 4).forEach(function (x) { out.appendChild(card(x.r.p, me)); });
    go(top[0].r.p[3]);
    var rest = m.filter(function (x) { return top.indexOf(x) < 0; }).slice(0, 8);
    if (rest.length) {
      var near = el("div", "s-near"); near.appendChild(el("span", null, "Similar names:"));
      rest.forEach(function (x) { var a = link(x.r.p[0], "#q=" + encodeURIComponent(x.r.p[0]), "chip notranslate"); a.translate = false; near.appendChild(a); });
      out.appendChild(near);
    }
  }
  function read() { var q = new URLSearchParams(location.hash.slice(1)).get("q") || ""; box.value = q; find(q); }

  // Suggestions while typing. The browser's own list does the keyboard work.
  var seen = {};
  LIST.forEach(function (p) { [p[0]].concat(p[1]).forEach(function (n) { if (!seen[n]) { seen[n] = 1; var o = el("option"); o.value = n; opts.appendChild(o); } }); });
  form.addEventListener("submit", function (e) { e.preventDefault(); var to = "#q=" + encodeURIComponent(box.value.trim()); if (location.hash === to) read(); else location.hash = to; box.blur(); });
  box.addEventListener("input", function () { if (seen[box.value]) form.requestSubmit(); });
  window.addEventListener("hashchange", read);
  read();
})();
