// Interface layer: menu, progress bar, back-to-top and motion. The site works without it; motion plays for everyone unless they press "Turn off animations" in the footer.
(function () {
  var doc = document.documentElement, top = document.querySelector(".top");
  var calm = document.documentElement.classList.contains("still");

  // Menu (phones) and the submenus
  var menu = document.getElementById("menu"), subs = [].slice.call(document.querySelectorAll(".sub-btn"));
  function set(btn, open) { if (btn) btn.setAttribute("aria-expanded", String(open)); }
  function isOpen(btn) { return !!btn && btn.getAttribute("aria-expanded") === "true"; }
  function setMenu(open) { set(menu, open); doc.classList.toggle("menu-open", open); }
  if (menu) menu.addEventListener("click", function () { setMenu(!isOpen(menu)); });
  subs.forEach(function (sub) {
    var box = sub.closest(".has-sub");
    sub.addEventListener("click", function () { var open = !isOpen(sub); subs.forEach(function (s) { set(s, s === sub && open); }); });
    box.addEventListener("focusout", function (e) { if (e.relatedTarget && !box.contains(e.relatedTarget)) set(sub, false); });
  });
  document.addEventListener("click", function (e) {
    subs.forEach(function (s) { if (isOpen(s) && (!s.closest(".has-sub").contains(e.target) || e.target.closest(".sub a"))) set(s, false); });
    if (isOpen(menu) && (!e.target.closest(".top") || e.target.closest("#site-nav a"))) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    subs.forEach(function (s) { if (isOpen(s)) { set(s, false); if (!isOpen(menu)) s.focus(); } });
    if (isOpen(menu)) { setMenu(false); menu.focus(); }
  });

  // Reading progress and back to top
  var bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
  if (top) top.appendChild(bar);
  var up = document.createElement("button"); up.type = "button"; up.className = "to-top"; up.setAttribute("aria-label", "Back to top"); up.hidden = true;
  up.addEventListener("click", function () { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); });
  document.body.appendChild(up);
  var queued = false;
  function onScroll() {
    queued = false;
    var room = doc.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (room > innerHeight ? Math.min(1, scrollY / room) : 0) + ")";
    up.hidden = scrollY < innerHeight;
    if (top) top.classList.toggle("scrolled", scrollY > 8);
  }
  addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // The choice is kept in this browser; the page reloads so every animation follows it.
  var foot = document.querySelector("footer .f-about");
  if (foot) {
    var sw = document.createElement("button"); sw.type = "button"; sw.className = "f-still"; sw.textContent = calm ? "Turn on animations" : "Turn off animations";
    sw.addEventListener("click", function () { try { if (calm) localStorage.removeItem("motion"); else localStorage.setItem("motion", "off"); } catch (e) {} location.reload(); });
    foot.appendChild(sw);
  }

  if (calm || !("IntersectionObserver" in window) || !Element.prototype.animate) return;

  // Content below the fold rises in once. Anything already on screen is left alone.
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var io = new IntersectionObserver(function (list) {
    var n = 0;
    list.forEach(function (x) {
      if (!x.isIntersecting) return;
      io.unobserve(x.target);
      x.target.classList.remove("rv");
      var line = x.target.classList.contains("stitch");
      x.target.animate(line ? [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }]
        : [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
        { duration: line ? 1100 : 550, delay: line ? 0 : Math.min(n++, 6) * 60, easing: EASE, fill: "backwards" });
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("main .card, main .path, main .guide article, main .stitch, main .sec-head, main .prose, main .tl-card, main details, main .docs, main .shelf li, main .bp-sec, main .access > div, main .pic").forEach(function (e) {
    if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("rv"); io.observe(e); }
  });

  // The rivers draw themselves when the map comes into view
  var box = document.getElementById("home-map-box");
  if (box) { var mo = new IntersectionObserver(function (l) { if (l[0].isIntersecting) { mo.disconnect(); box.classList.add("drawn"); } }, { threshold: .25 }); mo.observe(box); }

  // Small counts tick up on the home page
  document.querySelectorAll(".facts b").forEach(function (b) {
    var end = +b.textContent;
    if (!end || end > 999) return;
    var t0 = null;
    requestAnimationFrame(function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / 1200);
      b.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    });
  });
})();
