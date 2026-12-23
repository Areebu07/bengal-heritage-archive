// "Malua": a ballad told by scrolling. The two 1923 drawings are ink on a clear ground, so each step can change
// the colour of the paper behind them, move in close, and in the last scene let the water rise.
(function () {
  "use strict";
  var stage = document.querySelector(".s-stage"); if (!stage) return;
  var pics = [].slice.call(stage.querySelectorAll(".s-pic")), steps = [].slice.call(document.querySelectorAll(".s-step")), sink = document.querySelector(".s-sink"), now = null;
  function place(st) {
    // data-at: which drawing, the point to look at (0 to 1 across and down) and how much of its width to show.
    var a = st.dataset.at.split(",").map(Number), W = stage.clientWidth, H = stage.clientHeight, small = W < 900;
    stage.dataset.mood = st.dataset.mood; stage.classList.toggle("boat", st === sink);
    pics.forEach(function (p, i) {
      p.classList.toggle("on", i === a[0] - 1); if (i !== a[0] - 1) return;
      var r = p.dataset.r / 1, w = Math.max(W, H / r, W / a[3]), h = w * r;
      if (small) w = Math.max(W, H / r, Math.min(W / a[3], H * 1.9 / r)), h = w * r;
      var cx = small || st === steps[0] ? .5 : st.classList.contains("right") ? .32 : .68, cy = small && st !== steps[0] ? .32 : .5;
      var x = Math.min(0, Math.max(W - w, W * cx - a[1] * w)), y = Math.min(0, Math.max(H - h, H * cy - a[2] * h));
      p.style.width = w + "px"; p.style.height = h + "px"; p.style.transform = "translate(" + x + "px," + y + "px)";
    });
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && e.target !== now) { now = e.target; place(now); } }); }, { rootMargin: "-50% 0px -50% 0px" });
  steps.forEach(function (s) { io.observe(s); }); place(steps[0]);
  addEventListener("resize", function () { if (now) place(now); });
  // The water follows the scroll through the last scene.
  function water() {
    var r = sink.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / (r.height - innerHeight * .2)));
    stage.style.setProperty("--p", p.toFixed(4));
  }
  addEventListener("scroll", function () { requestAnimationFrame(water); }, { passive: true }); water();
})();
