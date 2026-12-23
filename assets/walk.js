// "A walk through Dhaka in 1906": photographs down the page, and a map beside them that moves to each one.
// x and y are where the place is on img/dhaka-now.webp, in percent. Quotations were checked against the page scans.
(function () {
  "use strict";
  var W = window.WAYMARK, box = document.getElementById("w-map"), list = document.getElementById("w-stops"); if (!W || !box || !list) return;
  var el = W.el, BOOK = "romanceofeastern00brad", pics = {}; window.GALLERY.forEach(function (g) { pics[g.f] = g; });
  var STOPS = [
    { t: "On the Buriganga", x: 60.2, y: 79.9, f: "buriganga-boat", q: "On the banks of the Buriganga the great city of Dacca sprang rapidly into being as the capital of all Bengal.", p: 108 },
    { t: "The Bara Katra", x: 50.9, y: 70.3, f: "bara-katra", q: "The son of the builder of the Taj at Agra, it was small wonder that he set himself to beautify the capital in the East over which he had been called to rule.", p: 305, n: "Shah Shuja, son of Shah Jahan, put up this great gateway facing the river." },
    { t: "The jail", x: 51.5, y: 65.3, f: "dacca-jail", q: "Of the old fort, built by Ibrahim Khan, the third Moghul Viceroy at Dacca, nothing now remains.", p: 305, n: "The central jail stood on the site of the old fort. In this photograph the prisoners are spinning thread." },
    { t: "Lalbagh Fort", x: 44.3, y: 66.2, f: "lalbagh-fort", q: "To a superstitious Court that alone was sufficient to stamp the enterprise as unlucky.", p: 318, n: "The fort was never finished. The Viceroy\u2019s daughter died while it was being built." },
    { t: "The tomb of Pari Bibi", x: 44.0, y: 66.0, f: "pari-bibi", q: "Within the walls of the Fort Peri Bibi lies buried, and over her grave rises the stately mausoleum that the great Viceroy raised to her memory.", p: 318 },
    { t: "The Dhakeshwari temple", x: 45.7, y: 61.9, f: "dhakeshwari", q: "The most celebrated Hindu building in the district, but its origin is shrouded in mystery that none may penetrate.", p: 302, n: "One tradition says the city took its name from this temple." },
    { t: "The Satgumbad mosque", x: 22.3, y: 27.6, f: "satgumbad", q: "The river, fickle in its course like all the rivers of the East, has now receded, leaving a mile or more of low-lying rice land between it and the walls of the mosque by which it once flowed.", p: 321, n: "In 1906 rice fields lay between it and the river. Today the city surrounds it." }
  ];
  var plane = el("div", "w-plane"), im = el("img"); im.src = "img/dhaka-now.webp"; im.alt = ""; plane.appendChild(im);
  var water = el("span", "w-water", "Buriganga"); plane.appendChild(water); box.appendChild(plane);
  var path = W.svg("svg", { viewBox: "0 0 100 83.333", "class": "w-path", preserveAspectRatio: "none" }, plane);
  W.svg("polyline", { points: STOPS.map(function (s) { return s.x + "," + (s.y * .83333).toFixed(2); }).join(" ") }, path);
  STOPS.forEach(function (s, i) {
    s.pin = el("button", "w-pin", String(i + 1)); s.pin.type = "button"; s.pin.tabIndex = -1; s.pin.style.left = s.x + "%"; s.pin.style.top = s.y + "%"; plane.appendChild(s.pin);
    s.pin.addEventListener("click", function () { s.li.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }); });
    var g = pics[s.f], li = s.li = el("li"), fig = el("figure"), a = el("a"), p = el("img"), cap = el("div", "w-say"), src = el("p", "fine"), h = el("h2");
    a.href = W.page(BOOK, g.p); a.setAttribute("aria-label", "See " + s.t + " in the book"); p.src = "img/old/" + s.f + ".webp"; p.width = g.w; p.height = g.h; p.alt = g.n; p.loading = "lazy"; a.appendChild(p); fig.appendChild(a); li.appendChild(fig);
    h.appendChild(el("span", "w-n", String(i + 1))); h.appendChild(document.createTextNode(s.t)); cap.appendChild(h); if (s.n) cap.appendChild(el("p", null, s.n));
    cap.appendChild(el("blockquote", null, "\u201c" + s.q + "\u201d"));
    var pg = el("a", null, "Read this page"); pg.href = W.page(BOOK, s.p); src.appendChild(pg); cap.appendChild(src); li.appendChild(cap); list.appendChild(li);
  });
  var at = -2;
  // Show the whole city first, then come close to each stop.
  function move(i) {
    if (i === at) return; at = i;
    var bw = box.clientWidth, bh = box.clientHeight, fill = Math.max(bw / 1536, bh / 1280), s = i < 0 ? null : STOPS[i], k = fill * (s ? (i === 6 ? 1.7 : 2.3) : 1), w = 1536 * k, h = 1280 * k;
    var x = (s ? s.x : 48) / 100 * w, y = (s ? s.y : 58) / 100 * h;
    plane.style.width = 1536 * fill + "px"; plane.style.height = 1280 * fill + "px"; plane.style.setProperty("--k", fill / k);
    plane.style.transform = "translate(" + Math.min(0, Math.max(bw - w, bw / 2 - x)) + "px," + Math.min(0, Math.max(bh - h, bh / 2 - y)) + "px) scale(" + k / fill + ")";
    STOPS.forEach(function (o, n) { o.pin.classList.toggle("on", n === i); o.li.classList.toggle("on", n === i); });
  }
  var tick = 0;
  function look() {
    tick = 0; var mid = innerHeight * (innerWidth < 900 ? .68 : .5), i = -1;
    STOPS.forEach(function (s, n) { if (s.li.getBoundingClientRect().top < mid) i = n; }); move(i);
  }
  addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(look); }, { passive: true });
  addEventListener("resize", function () { at = -2; look(); }); look();
})();
