// Search inside the books. Everything runs in the visitor's browser on small files in search/, so
// the words typed are never sent anywhere. The search lives after the # in the address for the same reason.
// meta.json lists the books, w/ holds the word lists by first two letters, t/ holds the page texts.
(function () {
  "use strict";
  var form = document.getElementById("s-form"), box = document.getElementById("s-q"), pick = document.getElementById("s-book");
  var out = document.getElementById("s-out"), status = document.getElementById("s-status"), near = document.getElementById("s-near");
  var info = window.BOOK_INFO || {}, meta = null, stop = {}, books = {}, cache = {}, run = 0;
  // Today's names on the left, the spellings the old books use on the right.
  var OLD = { dhaka: ["dacca"], chattogram: ["chittagong"], comilla: ["tippera"], cumilla: ["comilla", "tippera"], barisal: ["bakarganj", "backergunge"], barishal: ["barisal", "bakarganj", "backergunge"], kolkata: ["calcutta"], bogura: ["bogra"], jashore: ["jessore"], bakerganj: ["bakarganj", "backergunge"], bakarganj: ["backergunge"], mymensingh: ["mymensing"], sylhet: ["silhet"], hindu: ["hindoo"], muslim: ["muhammadan", "musalman", "mahomedan"], muslims: ["muhammadans", "musalmans", "mahomedans"], munshiganj: ["munshiganj", "bikrampur"], cooch: ["kuch"], meghna: ["megna"], brahmaputra: ["brahmaputra", "burrampooter"], ganges: ["ganga"], koran: ["quran"] };

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function plural(n, w) { return n.toLocaleString("en-US") + " " + w + (n === 1 ? "" : "s"); }
  function plain(s) { return s.normalize("NFKD").replace(/[\u0300-\u036f]/g, ""); }
  function terms(q) { return (plain(q).toLowerCase().replace(/['\u2019]/g, "").match(/[a-z]{3,}|\b1[5-9]\d\d\b/g) || []).filter(function (w, i, a) { return a.indexOf(w) === i; }); }

  function unzip(path) {
    if (cache[path]) return cache[path];
    cache[path] = fetch("search/" + path + "?v=" + meta.v).then(function (r) {
      if (!r.ok) throw new Error(path);
      return r.arrayBuffer();
    }).then(function (buf) {
      var b = new Uint8Array(buf);
      if (b[0] !== 31 || b[1] !== 139) return new TextDecoder().decode(b);
      return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
    });
    cache[path].catch(function () { delete cache[path]; });
    return cache[path];
  }

  // The pages that hold a word (with or without a final s), and other words that look like it.
  function lookup(word) {
    var shard = word.slice(0, 2);
    if (meta.shards.indexOf(shard) < 0) return Promise.resolve({ pages: [], near: [] });
    return unzip("w/" + shard + ".gz").then(function (t) {
      var pages = [], like = [];
      t.split("\n").forEach(function (line) {
        var i = line.indexOf(" "), w = line.slice(0, i);
        if (w === word || w === word + "s") {
          var p = 0;
          line.slice(i + 1).split(",").forEach(function (d) { p += parseInt(d, 36); pages.push(p); });
        } else if (word.length > 4 && oneOff(word, w)) like.push([w, line.split(",").length]);
      });
      pages = pages.sort(function (a, b) { return a - b; }).filter(function (p, i, a) { return !i || p !== a[i - 1]; });
      like.sort(function (a, b) { return b[1] - a[1]; });
      // Common words need no help, and a spelling seen once is usually a misreading.
      like = pages.length > 60 ? [] : like.filter(function (x) { return x[1] > 1; });
      return { pages: pages, near: like.slice(0, 6).map(function (x) { return x[0]; }) };
    });
  }
  // True when one added, missing or changed letter turns a into b.
  function oneOff(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    var i = 0; while (i < a.length && a[i] === b[i]) i++;
    if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }

  // The file a page is in: { file, part, page in that PDF, name of its text chunk, place in the chunk }.
  function place(book, g) {
    for (var i = 0; i < book.length; i++) {
      var f = book[i], n = g - f[1];
      if (n >= 0 && n < f[2]) return { file: f[0], part: i, page: n + 1, chunk: f[1] + Math.floor(n / meta.chunk) * meta.chunk, at: n % meta.chunk };
    }
  }

  function snippet(text, words) {
    var flat = plain(text); if (flat.length === text.length) flat = text; else text = flat;
    var re = new RegExp("(^|[^A-Za-z])((?:" + words.map(function (w) { return w.split("").join("['\u2019]?"); }).join("|") + ")(?:['\u2019]?s)?)(?![A-Za-z])", "gi");
    var search = plain(text), use = search.length === text.length ? search : text, hits = [], m;
    while ((m = re.exec(use)) && hits.length < 40) hits.push([m.index + m[1].length, m.index + m[0].length]);
    // Start at the hit with the most different search words close after it.
    var best = 0, most = 0;
    hits.forEach(function (h, i) {
      var seen = {};
      hits.slice(i).forEach(function (k) { if (k[1] < h[0] + 140) seen[use.slice(k[0], k[1]).toLowerCase()] = 1; });
      if (Object.keys(seen).length > most) { most = Object.keys(seen).length; best = i; }
    });
    var from = hits.length ? Math.max(0, hits[best][0] - 90) : 0, to = Math.min(text.length, from + 230);
    if (from) from = text.indexOf(" ", from) + 1;
    if (to < text.length) to = text.lastIndexOf(" ", to);
    var p = el("span", "s-snip notranslate"); p.translate = false;
    var at = from; if (from) p.appendChild(document.createTextNode("\u2026 "));
    hits.forEach(function (h) { if (h[0] < at || h[1] > to) return; p.appendChild(document.createTextNode(text.slice(at, h[0]))); p.appendChild(el("mark", null, text.slice(h[0], h[1]))); at = h[1]; });
    p.appendChild(document.createTextNode(text.slice(at, to) + (to < text.length ? " \u2026" : "")));
    return p;
  }

  function bookResult(id, pages, words) {
    var b = info[id], box = el("article", "s-book"), h = el("h2"), a = el("a", null, b.title), list = el("ul"), shown = 0;
    a.href = b.page; h.appendChild(a); box.appendChild(h);
    box.appendChild(el("p", "s-count", b.year + " \u00b7 found on " + plural(pages.length, "page")));
    box.appendChild(list);
    var more = el("button", "btn"); more.type = "button";
    function show(n) {
      pages.slice(shown, shown + n).forEach(function (g) {
        var p = place(books[id], g), li = el("li"), link = el("a", null, (books[id].length > 1 ? b.files[p.part][0] + ", page " : "Page ") + p.page);
        link.href = window.WAYMARK.page(id, p.part + 1, p.page) + "&q=" + encodeURIComponent(words.join(" "));
        li.appendChild(link); list.appendChild(li);
        unzip("t/" + p.chunk + ".gz").then(function (t) { li.appendChild(snippet(JSON.parse(t)[p.at], words)); }).catch(function () {});
      });
      shown += n;
      more.hidden = shown >= pages.length;
      more.textContent = "Show more pages (" + Math.max(0, pages.length - shown).toLocaleString("en-US") + " left)";
    }
    more.addEventListener("click", function () { var i = shown; show(10); list.children[i].firstChild.focus(); });
    show(3); box.appendChild(more);
    return box;
  }

  function search(q, only) {
    var me = ++run, all = terms(q), words = all.filter(function (w) { return !stop[w]; });
    out.textContent = ""; near.textContent = "";
    if (!q.trim()) { status.textContent = ""; return; }
    if (!words.length) { status.textContent = all.length ? "That word is on nearly every page. Try a rarer one." : "Type a word of three or more English letters, or a year from 1500 to 1999."; return; }
    status.textContent = "Searching\u2026";
    Promise.all(words.map(lookup)).then(function (found) {
      if (me !== run) return;
      var pages = found.map(function (f) { return f.pages; }).reduce(function (a, b) { var s = new Set(b); return a.filter(function (p) { return s.has(p); }); });
      var hits = [];
      meta.books.forEach(function (b) {
        if (only && b[0] !== only) return;
        var mine = pages.filter(function (g) { return place(b[1], g); });
        if (mine.length && info[b[0]]) hits.push([b[0], mine]);
      });
      hits.sort(function (a, b) { return b[1].length - a[1].length; });
      var total = hits.reduce(function (n, h) { return n + h[1].length; }, 0);
      var name = words.join(" + ");
      status.textContent = total ? "\u201c" + name + "\u201d is on " + plural(total, "page") + (only ? " of this book." : " in " + plural(hits.length, "book") + ".") : "No pages found for \u201c" + name + "\u201d" + (only ? " in this book." : ". Old books often spell names differently.");
      hits.forEach(function (h) { out.appendChild(bookResult(h[0], h[1], words)); });
      var tries = [];
      words.forEach(function (w, i) {
        (OLD[w] || []).concat(found[i].near).forEach(function (v) {
          var t = words.slice(); t[i] = v; t = t.join(" ");
          if (v !== w && tries.indexOf(t) < 0) tries.push(t);
        });
      });
      if (tries.length) {
        near.appendChild(el("span", null, "Also try:"));
        tries.slice(0, 8).forEach(function (t) { var a = el("a", "chip notranslate", t); a.translate = false; a.href = address(t, only); near.appendChild(a); });
      }
      if (only) { var wide = el("a", "chip", "Search all books"); wide.href = address(q, ""); near.appendChild(wide); }
    }).catch(function () { if (me === run) status.textContent = "The search files did not load. Check your connection and try again."; });
  }

  function address(q, only) { return "#q=" + encodeURIComponent(q) + (only ? "&book=" + encodeURIComponent(only) : ""); }
  function read() {
    var p = new URLSearchParams(location.hash.slice(1)), q = p.get("q") || "", only = p.get("book") || "";
    box.value = q; pick.value = books[only] ? only : "";
    search(q, pick.value);
  }

  function load() {
    return fetch("search/meta.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error("meta"); return r.json(); }).then(function (m) { meta = m; return m; });
  }

  // The place-name finder borrows the word lists and the page texts.
  if (!form) {
    window.WAYMARK_WORDS = function () { return load().then(function (m) { return { books: m.books, shards: m.shards, unzip: unzip, lookup: lookup, place: place, snippet: snippet }; }); };
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var to = address(box.value.trim(), pick.value);
    if (location.hash === to) read(); else location.hash = to;
  });
  pick.addEventListener("change", function () { if (box.value.trim()) location.hash = address(box.value.trim(), pick.value); });

  if (!window.DecompressionStream) { status.textContent = "This browser is too old for the search. You can still open any book and use its own find tool."; return; }
  load().then(function (m) {
    m.stop.forEach(function (w) { stop[w] = 1; });
    m.books.forEach(function (b) {
      books[b[0]] = b[1];
      if (info[b[0]]) { var o = el("option", null, info[b[0]].title + " (" + info[b[0]].year + ")"); o.value = b[0]; pick.appendChild(o); }
    });
    window.addEventListener("hashchange", read);
    read();
  }).catch(function () { status.textContent = "The search files did not load. Check your connection and try again."; });
})();
