// Then and now: an old picture beside a recent photograph of the same place. Used by /explore and the district pages.
//   d district id, old file in img/old/, now file in img/now/, y the two years, slide: the two line up, so one can be drawn over the other
//   by, page, lic: who took the recent photograph, its page on Wikimedia Commons and its licence, which must stay with it
(function () {
  "use strict";
  var el = window.WAYMARK.el, COMMONS = "https://commons.wikimedia.org/wiki/File:";
  var SA4 = ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"];
  var LIST = [
    { d: "dacca", t: "The shrines at Dhakeshwari", n: "The same four shrines in Dhaka, more than a century apart.", old: "dhakeshwari", now: "dhakeshwari", size: [1200, 794], y: [1906, 2018], slide: true,
      by: "Alok Majumdar", page: "4_attached_Shiva_temples_in_Dhakeshwari_National_Temple_(Front_Facing_view).jpg", lic: SA4, made: "cropped and straightened to match" },
    { d: "dinajpur", t: "The Kantanagar temple", n: "Nine towers stood on the roof in 1871. The earthquake of 1897 brought them down.", old: "kantanagar-1871", now: "kantanagar", size: [4, 5], y: [1871, 2014],
      by: "Nurul Imran", page: "Kantanagar_Temple_01.jpg", lic: SA4, made: "cropped" },
    { d: "dacca", t: "The tomb of Pari Bibi", n: "Inside Lalbagh Fort. The grass has become a garden with a long pool.", old: "pari-bibi", now: "pari-bibi", size: [3, 2], y: [1906, 2006],
      by: "Shahnoor Habib Munmun", page: "Dhaka_Lalbagh_Fort_5.JPG", lic: ["public domain", ""], made: "cropped" },
    { d: "khulna", t: "The Sixty Dome Mosque", n: "A corner tower at Bagerhat in 1914, and the front of the mosque today.", old: "sixty-dome", now: "sixty-dome", size: [3, 2], y: [1914, 2022],
      by: "MdAHabib", page: "Front_View_of_Sixty_Dome_Mosque.jpg", lic: SA4, made: "cropped" }
  ];
  function link(t, h) { var a = el("a", null, t); a.href = h; return a; }
  function img(dir, f, alt) { var i = el("img"); i.src = "img/" + dir + "/" + f + ".webp"; i.alt = alt; i.loading = "lazy"; return i; }

  function show(box, x) {
    var fig = el("figure", "tn" + (x.slide ? " tn-slide" : x.size[0] < x.size[1] ? " tn-tall" : "")), pair = el("div", "tn-pair"), cap = el("figcaption"), who = el("p", "fine");
    pair.style.setProperty("--ar", x.size[0] + "/" + x.size[1]);
    [["old", x.old, x.y[0]], ["now", x.now, x.y[1]]].forEach(function (o) {
      var s = el("div", "tn-" + o[0]); s.appendChild(img(o[0], o[1], x.t + " in " + o[2])); s.appendChild(el("b", null, o[2])); pair.appendChild(s);
    });
    if (x.slide) {
      var r = el("input"); r.type = "range"; r.min = 0; r.max = 100; r.value = 50; r.setAttribute("aria-label", "Move between " + x.y[0] + " and " + x.y[1]);
      r.addEventListener("input", function () { pair.style.setProperty("--x", r.value + "%"); });
      pair.appendChild(el("i", "tn-bar")); pair.appendChild(r);
    }
    cap.appendChild(el("h3", null, x.t)); cap.appendChild(el("p", null, x.n));
    who.appendChild(document.createTextNode(x.y[1] + " photograph: " + x.by + ", "));
    who.appendChild(link("Wikimedia Commons", COMMONS + encodeURIComponent(x.page))); who.appendChild(document.createTextNode(", "));
    who.appendChild(x.lic[1] ? link(x.lic[0], x.lic[1]) : document.createTextNode(x.lic[0])); who.appendChild(document.createTextNode(", " + x.made + "."));
    cap.appendChild(who); fig.appendChild(pair); fig.appendChild(cap); box.appendChild(fig);
  }
  window.THEN_NOW = { list: LIST, show: show };
  var all = document.getElementById("then-now");
  if (all) LIST.forEach(function (x) { show(all, x); });
})();
