// "The river that moved": the text scrolls over Rennell's map, and each step moves the map or draws a river on it.
(function () {
  "use strict";
  var box = document.getElementById("rv-map"); if (!box || !window.ATLAS) return;
  var m = window.ATLAS.view(box, "east", true), NS = "http://www.w3.org/2000/svg", steps = [].slice.call(document.querySelectorAll(".r-step"));
  // The main river of 1781, traced over the engraving, in the sheet's own pixels.
  var OLD = "M2575 235C2640 300 2600 420 2650 500S2760 690 2880 755S3110 850 3260 845S3560 960 3610 1110S3700 1420 3850 1560S3850 1790 4010 1820S4150 1980 4200 2060S4340 2070 4350 2120S4290 2330 4160 2370S4020 2480 3990 2620S3900 2880 3730 3070";
  // Today's rivers use the site map's projection. This fits it to the grid lines printed on the sheet.
  var FIT = "matrix(11.695 0 0 11.715 -678 -2664)";
  var d = window.RIVERS.match(/class="rv-main" d="([^"]*)"/)[1].split("M").slice(1).map(function (p) { return "M" + p; });
  m.over.innerHTML = '<path class="r-old" pathLength="1" d="' + OLD + '"/><g transform="' + FIT + '"><path class="r-rest" d="' + d.slice(1).join("") + '"/><path class="r-new" pathLength="1" d="' + d[0] + '"/></g>';
  function wide(n) { return innerWidth < 760 ? n * .62 : n; }
  var moves = {
    all: [3362, 1604, 6724], old: [3500, 1500, 4300], small: [2660, 1050, 1300], now: [3150, 1700, 4600], left: [3300, 900, 1500], end: [3362, 1604, 6000]
  };
  var now = "";
  function show(k) {
    if (k === now) return; now = k; box.dataset.step = k;
    var v = moves[k], w = wide(v[2]), side = innerWidth >= 900 && k !== "all" ? w * .17 : 0; // leave room for the text on the left
    m.fly(v[0] - side, v[1] + (innerWidth < 900 && k !== "all" ? w * .35 : 0), w, 1900);
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) show(e.target.dataset.step); }); }, { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach(function (s) { io.observe(s); });
  var pick = document.getElementById("r-pick"), W = window.WAYMARK;
  W.districts.slice().sort(function (a, b) { return a[1].localeCompare(b[1]); }).forEach(function (x) { var o = W.el("option", null, x[1]); o.value = x[0]; pick.appendChild(o); });
  pick.addEventListener("change", function () { if (pick.value) location.href = "atlas?id=" + pick.value; });
})();
