// "How Bengal filled up" on /explore: a circle for each district that grows from the census of 1872 to 1911.
(function () {
  "use strict";
  var W = window.WAYMARK, D = window.DISTRICT_INFO, map = document.getElementById("pop-map"); if (!W || !D || !map) return;
  var YEARS = [1872, 1881, 1891, 1901, 1911], range = document.getElementById("pop-range"), play = document.getElementById("pop-play"), say = document.getElementById("pop-say"), big = document.getElementById("pop-year"), sum = document.getElementById("pop-sum");
  var picked = null, run = 0, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function at(p, y) { var i = 0; while (i < 3 && y > YEARS[i + 1]) i++; return p[i] + (p[i + 1] - p[i]) * (y - YEARS[i]) / (YEARS[i + 1] - YEARS[i]); }
  map.innerHTML = window.RIVERS;
  var all = W.districts.map(function (o) {
    var g = W.svg("g", { "class": "pop-c", tabindex: 0, role: "button" }, map), c = W.svg("circle", { cx: o[5], cy: o[6] }, g), name = o[0] === "cht" ? "Hill Tracts" : o[1].replace(/ \(.*\)/, "");
    W.svg("text", { x: o[5], y: o[6] + 4, "text-anchor": "middle" }, g).textContent = name; g.setAttribute("aria-label", name);
    var it = { g: g, c: c, p: D[o[0]].pop, name: name, id: o[0] };
    function tell() { picked = it; all.forEach(function (a) { a.g.classList.toggle("on", a === it); }); words(); }
    g.addEventListener("click", tell); g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { tell(); e.preventDefault(); } });
    return it;
  });
  function words() {
    if (!picked) return; say.textContent = "";
    var a = W.el("a", null, picked.name), p = picked.p, d = Math.round((p[4] / p[0] - 1) * 100); a.href = "district?id=" + picked.id; say.appendChild(a);
    say.appendChild(document.createTextNode(": " + p[0].toLocaleString("en-US") + " people in 1872 and " + p[4].toLocaleString("en-US") + " in 1911, " + (Math.abs(d) < 2 ? "about the same." : Math.abs(d) + "% " + (d > 0 ? "more." : "fewer."))));
  }
  function draw(y) {
    var t = 0, r = Math.round(y);
    all.forEach(function (a) { var n = at(a.p, y); t += n; a.c.setAttribute("r", (Math.sqrt(n / 1e6) * 23).toFixed(2)); a.g.classList.toggle("less", n < a.p[0] * .995); });
    big.textContent = r; sum.textContent = (t / 1e6).toFixed(1) + " million people in these 18 districts"; range.value = r; range.setAttribute("aria-valuetext", String(r));
  }
  // It never starts by itself for visitors who ask for less motion, but it always plays when they press the button.
  function go() {
    var me = ++run, t0 = 0, from = +range.value >= 1911 ? 1872 : +range.value; draw(from); play.textContent = "Pause"; play.dataset.on = "1";
    requestAnimationFrame(function step(t) { if (me !== run) return; t0 = t0 || t; var y = Math.min(1911, from + (t - t0) / 1000 * 5.5); draw(y); if (y < 1911) requestAnimationFrame(step); else stop(); });
  }
  function stop() { run++; play.textContent = +range.value >= 1911 ? "Play again" : "Play"; delete play.dataset.on; }
  play.addEventListener("click", function () { if (play.dataset.on) stop(); else go(); });
  range.addEventListener("input", function () { stop(); draw(+range.value); });
  draw(1872);
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); if (!calm) go(); } }, { threshold: .55 }); io.observe(map);
})();
