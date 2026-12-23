// The home page's map slider, and its page of the day.
(function () {
  "use strict";
  var W = window.WAYMARK, two = document.getElementById("home-two"), day = document.getElementById("day"); if (!W) return;
  if (two && window.ATLAS) {
    var m = window.ATLAS.view(two, "east", true); m.jump(3000, 1500, innerWidth < 700 ? 1700 : 5000);
    window.ATLAS.whenSeen(two, m); two.parentNode.appendChild(window.ATLAS.credit());
  }
  if (!day || !window.GALLERY) return;
  // Every third day brings a passage about a district, the other days a picture from one of the hosted books.
  var el = W.el, D = window.DISTRICT_INFO, now = new Date(), n = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  var pics = window.GALLERY.filter(function (g) { return g.b && g.w >= 900; }), dist = W.districts.filter(function (d) { return D[d[0]]; });
  var fig = el("a", "day-pic"), im = el("img"), txt = el("div", "stack"), more = el("a", "btn solid");
  txt.appendChild(el("p", "label", now.toLocaleDateString("en-US", { month: "long", day: "numeric" }))); txt.appendChild(el("h2", null, "Today\u2019s page"));
  if (n % 3 === 0) {
    var d = dist[n / 3 * 5 % dist.length], x = D[d[0]]; im.src = "img/old/" + x.bg[0] + ".webp"; im.alt = ""; im.style.objectPosition = x.bg[1];
    txt.appendChild(el("blockquote", null, "\u201c" + x.q[0] + "\u201d")); txt.appendChild(el("p", null, (x.q[2] ? x.q[2] + ", quoted in the book on " : "From the book on ") + d[1] + ", " + window.BOOK_INFO[d[3]].year + "."));
    more.textContent = "Read the page"; more.href = W.page(d[3], x.q[1]); fig.href = "district?id=" + d[0]; fig.setAttribute("aria-label", d[1] + " district");
  } else {
    var g = pics[(n - Math.floor(n / 3)) * 7 % pics.length], b = window.BOOK_INFO[g.b]; im.src = "img/old/" + g.f + ".webp"; im.alt = g.t;
    txt.appendChild(el("p", "day-t", g.t)); txt.appendChild(el("p", null, g.n)); txt.appendChild(el("p", "fine", "From " + b.title + ", " + b.year + "."));
    more.textContent = "See it in the book"; more.href = fig.href = W.page(g.b, g.p); fig.setAttribute("aria-label", g.t);
  }
  im.loading = "lazy"; fig.appendChild(im); var p = el("p"); p.appendChild(more); txt.appendChild(p); day.appendChild(fig); day.appendChild(txt); document.getElementById("today").hidden = false;
})();
