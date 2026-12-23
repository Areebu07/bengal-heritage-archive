// "Look closer": one old engraving at a time, and the picture glides from detail to detail. /closer?p=mint&n=3
// at: middle of the detail and how much of the picture's width to show, in percent. Quotations were checked against the page scans.
(function () {
  "use strict";
  var W = window.WAYMARK, stage = document.getElementById("c-stage"), img = document.getElementById("c-img"), text = document.getElementById("c-text"); if (!W || !stage) return;
  var el = W.el, AIN = "india.history.resource.323";
  var SETS = {
    band: { name: "The Emperor\u2019s band", src: "closer-band", w: 1376, h: 2162, page: 267, alt: "Engraving of the musicians of Akbar\u2019s court with drums, horns, pipes and cymbals", steps: [
      ["The Emperor\u2019s band", "Akbar\u2019s musicians played from midnight on, to mark the hours of the court. This plate shows their instruments.", "", 0, [50, 50, 100]],
      ["The great drums", "The largest was the kuwargah, also called damamah.", "There are eighteen pair of them more or less; and they give a deep sound.", 114, [55, 24, 84]],
      ["Cymbals", "The player in the corner holds the sanj.", "The sanj, or cymbal, of which three pair are used.", 115, [12.5, 13, 36]],
      ["The long horns", "Three shapes of karana, one straight and two curved.", "The Karana is made of gold, silver, brass, and other metals: and they never blow fewer than four.", 115, [28, 59, 62]],
      ["The surna", "A reed pipe. It woke the palace before sunrise.", "The musicians commence to blow the surna, and wake up those that are asleep.", 115, [58, 50, 42]],
      ["The nafir", "A straight trumpet. It kept time for the others.", "The nafir, of the Persian, European, and Indian kinds; they blow some of each kind.", 115, [83, 74, 40]],
      ["The sing", "A horn.", "The sing is of brass, and made in the form of a cow\u2019s horn; they blow two together.", 115, [24, 86, 40]],
      ["The naqqarah", "A pair of smaller drums. Akbar played them himself.", "He is likewise an excellent hand in performing, especially on the naqqarah.", 115, [77, 88, 44]]
    ] },
    mint: { name: "The mint", src: "closer-mint", w: 1320, h: 2133, page: 261, alt: "Engraving of men heating, casting, cutting and striking coins", steps: [
      ["Making money for Akbar", "Every coin passed through many hands. Follow the gold from the fire to the finished coin.", "", 0, [50, 50, 100]],
      ["The slow fire", "Gold plates were packed with salts and brick dust, covered with dried dung, and burned to clean them.", "They set fire to it, and let it gently burn, till the dung is reduced to ashes.", 85, [65, 20, 70]],
      ["The melter", "The clean gold went back into the fire.", "He melts the refined plates of gold, and casts them, as described above, into ingots.", 85, [66, 48, 72]],
      ["The cutter", "The zarrab cut the ingots into round pieces. Workmen in Hindustan did it by hand, without a special anvil.", "So exactly, that there is not the difference of a single hair, which is remarkable enough.", 85, [13, 26, 42]],
      ["The stamp", "One man holds the die. The other swings the hammer.", "He places the round pieces of metal between two dies; and by the strength of the hammerer both sides are stamped.", 86, [28, 75, 62]],
      ["The chest", "The poet Faizi wrote these lines for one of the gold coins.", "This coin, which is an ornament of hope, carries an everlasting stamp, and an immortal name.", 92, [66, 87, 62]]
    ] }
  };
  var q = new URLSearchParams(location.search), key = SETS[q.get("p")] ? q.get("p") : "band", n = 0;
  var tabs = document.getElementById("c-tabs"), dots = document.getElementById("c-dots"), prev = document.getElementById("c-prev"), next = document.getElementById("c-next");
  Object.keys(SETS).forEach(function (k) { var b = el("button", null, SETS[k].name); b.type = "button"; b.dataset.k = k; b.addEventListener("click", function () { open(k, 0); }); tabs.appendChild(b); });
  function frame() {
    var S = SETS[key], a = S.steps[n][4], wide = innerWidth >= 900, bw = stage.clientWidth, bh = stage.clientHeight;
    // Leave the side or the bottom free for the words.
    var left = wide ? Math.min(480, bw * .4) : 0, vw = bw - left, vh = wide ? bh : bh - document.getElementById("c-card").offsetHeight + 12;
    var k = n ? Math.min(vw / (a[2] / 100 * S.w), vh / (a[2] / 100 * S.w * .8)) : Math.min(vw / S.w, vh / S.h) * .96;
    img.style.transform = "translate(" + (left + vw / 2 - a[0] / 100 * S.w * k) + "px," + (vh / 2 - a[1] / 100 * S.h * k) + "px) scale(" + k + ")";
  }
  function show() {
    var S = SETS[key], s = S.steps[n]; text.textContent = "";
    text.appendChild(el("h2", null, s[0])); text.appendChild(el("p", null, s[1]));
    if (s[2]) text.appendChild(el("blockquote", null, "\u201c" + s[2] + "\u201d"));
    var a = el("a", null, s[2] ? "Read this page in the Ain-i-Akbari" : "See the plate in the Ain-i-Akbari, printed in 1873"); a.href = W.page(AIN, s[3] || S.page); var p = el("p", "fine"); p.appendChild(a); text.appendChild(p);
    dots.textContent = ""; S.steps.forEach(function (x, i) { dots.appendChild(el("i", i === n ? "on" : "")); });
    prev.disabled = !n; next.textContent = n < S.steps.length - 1 ? "Next" : key === "band" ? "See the mint" : "See the band";
    [].forEach.call(tabs.children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === key)); });
    frame(); try { history.replaceState(null, "", "closer?p=" + key + (n ? "&n=" + n : "")); } catch (e) {}
  }
  function open(k, i) {
    var S = SETS[k]; key = k; n = Math.max(0, Math.min(S.steps.length - 1, i || 0)); img.className = ""; img.width = S.w; img.height = S.h; img.alt = S.alt; img.src = "img/" + S.src + ".webp"; show();
    void img.offsetWidth; requestAnimationFrame(function () { img.className = "go"; });
  }
  function step(d) { if (n + d >= SETS[key].steps.length) open(key === "band" ? "mint" : "band", 0); else if (n + d >= 0) { n += d; show(); } }
  prev.addEventListener("click", function () { step(-1); }); next.addEventListener("click", function () { step(1); });
  addEventListener("keydown", function (e) { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  addEventListener("resize", frame);
  open(key, +q.get("n"));
})();
