// The district pages: /district/noakhali, written by tools/build-pages.js. /district lists them all. Each entry holds
//   now    today's districts on roughly the same ground
//   pop    people counted in 1872, 1881, 1891, 1901 and 1911 (Census of India 1911, Bengal tables, Table II)
//   q      a passage from the district's own book, with the page it is on
//   books  other books that name the district, with the word to search and the number of pages found
//   pics   pictures in assets/gallery.js
//   bg     the picture behind the district's name, and which part of it to keep in view
(function () {
  "use strict";
  var D = {
    dacca: { now: "Dhaka, Gazipur, Manikganj, Munshiganj, Narayanganj and Narsingdi", pop: [1824867, 2087041, 2390816, 2644435, 2960402],
      q: ["A visitor to one of these hamlets in the rains may see a grey-bearded patriarch swimming towards him from the fields and may be asked for alms by an old woman standing in water breast high amongst the jute plants.", 15],
      find: "dacca", books: [["asketchtopograp00taylgoog"], ["romanceofeastern00brad"], ["india.history.resource.77657"], ["notes-on-the-races-castes-and-trades-of-eastern-bengal-by-james-wise-ed-1883"]],
      pics: "lalbagh-fort dhakeshwari pari-bibi satgumbad isha-khan-cannon janmashtami-elephants anchor-sonargaon ferry-dhaleshwari", bg: ["lalbagh-fort", "50% 60%"] },
    mymensingh: { now: "Mymensingh, Jamalpur, Kishoreganj, Netrokona, Sherpur and Tangail", pop: [2354794, 3058322, 3475166, 3918102, 4526422],
      q: ["Except at the ploughing season it is one expanse of vivid green up to the horizon, the whole of which is belted with groups of houses hidden in clusters of graceful bamboos and palms.", 11],
      find: "mymensingh", books: [["easternbengalbal032892mbp"], ["easternbengaibal11dine"], ["india.history.resource.77657"]],
      pics: "chandravati malua-steps kenaram isha-khan-mosque kamala isha-khan-inscription santi madina", bg: ["isha-khan-mosque", "50% 60%"] },
    bakarganj: { now: "Barishal, Barguna, Bhola, Jhalokathi, Patuakhali and Pirojpur", pop: [1887586, 1900889, 2153965, 2291752, 2428911],
      q: ["There is something cheering and inspiriting in the sight of a fleet of white-sailed boats trooping through a long reach of one of the larger rivers.", 34],
      find: "barisal", books: [["india.history.resource.77657"], ["dli.ministry.07400"], ["notes-on-the-races-castes-and-trades-of-eastern-bengal-by-james-wise-ed-1883"]], pics: "storm-wave storm-tracks", bg: ["storm-wave", "0% 62%"] },
    tippera: { now: "Cumilla, Brahmanbaria and Chandpur", pop: [1404045, 1514361, 1782935, 2117991, 2430138],
      q: ["Some of the villages are buried in veritable forests where the stranger may lose his way, and looking round from some high place the horizon is bounded on every side by trees and not a house can be seen.", 13],
      find: "tippera", books: [["dli.ministry.07917"], ["historyofbengali00sendrich"], ["in.ernet.dli.2015.228204"]], pics: "satara-ratna-temple", bg: ["satara-ratna-temple", "50% 42%"] },
    noakhali: { now: "Noakhali, Feni and Lakshmipur", pop: [840376, 820772, 1009693, 1141728, 1302090],
      q: ["Rich groves of areca-nut and coco-nut palms rising out from a dense undergrowth of M\u0101nd\u0101r trees and other shrubs, make every village look like a forest.", 7],
      find: "noakhali", books: [["dli.ministry.07920"], ["in.ernet.dli.2015.228204"], ["districtofbkar00beve"]], pics: "storm-wave noakhali-tiger", bg: ["noakhali-tiger", "50% 45%"] },
    chittagong: { now: "Chattogram and Cox's Bazar", pop: [1127402, 1132341, 1290167, 1353250, 1508433],
      q: ["These sandy jungle-covered hills, and the rivers, meandering through verdant plains interspersed with groves of bamboos and betel-nut palms, present some very picturesque scenery.", 18],
      find: "chittagong", books: [["dli.ministry.07913"], ["districtofbkar00beve"], ["dli.ministry.07917"], ["easternbengaibal11dine"]],
      pics: "chittagong-ship chittagong-sloop sarenga-boats gadhu-boat balam-boat", bg: ["sarenga-boats", "50% 60%"] },
    cht: { now: "Rangamati, Bandarban and Khagrachhari", pop: [69607, 101597, 107286, 124762, 153830],
      q: ["The cultivated areas of the valleys, dotted here and there, appear as islands, carpeted with emerald green, cloth of gold, or sober brown according to the season of the year.", 9],
      find: "hill tracts", books: [["in.ernet.dli.2015.228204"], ["india.history.resource.92556"]], pics: "hill-weaving hill-baskets hill-collection", bg: ["hill-weaving", "50% 58%"] },
    khulna: { now: "Khulna, Bagerhat and Satkhira", pop: [1046878, 1079948, 1177652, 1253043, 1366766],
      q: ["Further south, nearer the sea, is the Sundarbans tract, a region of morasses and swampy islands, most of which are clothed with a dense evergreen forest, while some are covered with salt water at flood tide.", 10],
      find: "khulna", books: [["dli.ministry.07372"], ["india.history.resource.92556"], ["dli.ministry.07416"]], pics: "sixty-dome sixty-dome-plan", bg: ["sixty-dome", "50% 40%"] },
    pabna: { now: "Pabna and Sirajganj", pop: [1211570, 1311649, 1362225, 1421395, 1428586],
      q: ["The steamer traverses a flat green land and swings past village after village screened by dense foliage. At every halting place the crowd of passengers on the banks reveals a cluster of fresh colours.", 9],
      find: "pabna", books: [["dli.csl.3031"], ["dli.ministry.07911"], ["dli.ministry.07413"]], pics: "sara-bridge sara-bridge-river sara-ferry", bg: ["sara-bridge-river", "50% 60%"] },
    rajshahi: { now: "Rajshahi, Natore and most of Naogaon", pop: [1421865, 1449033, 1437859, 1460584, 1480587],
      q: ["At this time of the year it is a curious sight to see boats large and small making their way across country through lanes in the green fields of tall rice that cover the water surface.", 12],
      find: "rajshahi", books: [["dli.ministry.07911"], ["dli.ministry.07417"], ["dli.ministry.07411"]], pics: "paharpur-dig paharpur-plaques paharpur-reliefs paharpur-carving", bg: ["paharpur-dig", "50% 70%"] },
    bogra: { now: "Bogura and Joypurhat", pop: [641281, 686185, 763574, 853504, 983567],
      q: ["One of my objects in visiting this part of the country was to search for the ancient capital which Hiuen Tsiang calls Paundravardhana.", 26, "Alexander Cunningham, on the ruins of Mahasthan"],
      find: "bogra", books: [["dli.ministry.07417"], ["dli.ministry.07919"], ["dli.csl.3031"]], pics: "mahasthan-plan mahasthan-map", bg: ["mahasthan-plan", "50% 12%"] },
    rangpur: { now: "Rangpur, Gaibandha, Kurigram, Lalmonirhat and Nilphamari", pop: [2153061, 2097553, 2065249, 2154115, 2385330],
      q: ["Among the larger birds of the district the splendid white-tailed eagle may often be seen perched on a dead tree ready to pounce on an unwary fish or eel.", 28],
      find: "rangpur", books: [["dli.ministry.07915"], ["dli.ministry.07911"], ["in.ernet.dli.2015.228205"]], pics: "rangpur-vishnu rangpur-water", bg: ["rangpur-vishnu", "50% 40%"] },
    dinajpur: { now: "Dinajpur and Thakurgaon in Bangladesh, and Dakshin Dinajpur with part of Uttar Dinajpur in India", pop: [1429900, 1442320, 1482355, 1566845, 1687863],
      q: ["The villages are embowered in greenery, clumps of wild bamboos are to be seen on all sides, and the banks of the rivers and old tanks are overgrown with thickets of shrubs and bramble.", 21],
      find: "dinajpur", books: [["dli.ministry.07919"], ["dli.ministry.07911"], ["dli.csl.3031"]], pics: "kantanagar-1871 dinajpur-gate-b dinajpur-gate-a dinajpur-palace dinajpur-oil", bg: ["kantanagar-1871", "50% 32%"] },
    jalpaiguri: { now: "Jalpaiguri and Alipurduar in India, and most of Panchagarh in Bangladesh", pop: [416781, 579373, 679623, 786326, 902660],
      q: ["The early cold weather months are delightful; the atmosphere is clear and fine and views of the snows are seen.", 23],
      find: "jalpaiguri", books: [["dli.ministry.07919"], ["india.history.resource.92556"], ["in.ernet.dli.2015.228205"]], pics: "jainti-hills jainti-timber", bg: ["jainti-hills", "50% 60%"] },
    murshidabad: { now: "Murshidabad, India", pop: [1214104, 1226790, 1250946, 1333184, 1372274],
      q: ["The city of Murshid\u0101b\u0101d is as extensive, populous, and rich as the city of London, with this difference, that there are individuals, in the first possessing infinitely greater property than in the last city.", 213, "Robert Clive, after the battle of Plassey"],
      find: "murshidabad", books: [["annalsofruralben01hunt"], ["dli.csl.3031"], ["romanceofeastern00brad"]], pics: "murshidabad-river chowk-procession katra-mosque jaffarganj murshidabad-drawing-room", bg: ["chowk-procession", "50% 50%"] },
    nadia: { now: "Nadia in India, and Kushtia, Chuadanga and Meherpur in Bangladesh", pop: [1492315, 1653589, 1634445, 1658281, 1617846],
      q: ["The district of Nadi\u0101 was, for centuries, famous as a centre of literature and learning.", 44],
      find: "nadia", books: [["dli.ministry.07411"], ["dli.csl.3116"], ["dli.ministry.07372"]], pics: "mulnath-market krishnagar-college krishnagar-church indigo-beating indigo-vats", bg: ["mulnath-market", "50% 50%"] },
    "24parganas": { now: "North and South 24 Parganas, India", pop: [1581448, 1690771, 1891288, 2078359, 2434104],
      q: ["A tiger, in such surroundings, would be rendered conspicuous by his stripes, so the sand dune tiger has almost lost his stripes.", 28],
      find: "parganas", books: [["dli.ministry.07400"], ["india.history.resource.92556"], ["dli.csl.3116"]], pics: "calcutta-suburb-temples khardah-temples barrackpore-rhinoceros barrackpore-house", bg: ["calcutta-suburb-temples", "50% 55%"] },
    hooghly: { now: "Hooghly, India", pop: [1119397, 974773, 1034077, 1049041, 1090097],
      q: ["Above Tribeni the quieter village life predominates\u2014men bathing, women going up and down the bank with water-jars, boats moored alongside or plying on the river.", 12],
      find: "hooghly", books: [["dli.ministry.07372"], ["romanceofeastern00brad"], ["read-3"]], pics: "hooghly-imambara bandel chandernagore chinsurah", bg: ["chinsurah", "50% 60%"] }
  };
  window.DISTRICT_INFO = D;
  var W = window.WAYMARK, box = document.getElementById("district-page");
  if (!box || !W) return;
  var el = W.el, info = window.BOOK_INFO, list = W.districts;
  var id = document.body.dataset.id || new URLSearchParams(location.search).get("id") || "", at = -1;
  list.forEach(function (d, i) { if (d[0] === id) at = i; });
  if (at > -1 && !document.body.dataset.id) { location.replace(W.district(id)); return; }
  box.textContent = "";

  function link(text, href, cls) { var a = el("a", cls, text); a.href = href; return a; }
  function section(h, to, cls) { var s = el("section", "d-sec" + (cls ? " " + cls : "")); s.appendChild(el("h2", null, h)); to.appendChild(s); return s; }

  if (at < 0) {
    box.className = "wrap bp-missing stack";
    box.appendChild(el("h1", null, "Pick a district"));
    var all = el("ul", "d-all");
    list.slice().sort(function (a, b) { return a[1].localeCompare(b[1]); }).forEach(function (d) { var li = el("li"); li.appendChild(link(d[1], W.district(d[0]))); all.appendChild(li); });
    box.appendChild(all);
    return;
  }

  var d = list[at], x = D[id], book = info[d[3]], name = d[1].replace(/ \(.*\)/, ""), files = book.files, chaps = (window.CHAPTERS || {})[d[3]] || [];
  document.title = d[1] + " district \u00b7 Waymark Project";
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", d[1] + " in the old books: its people from 1872 to 1911, its own gazetteer, and what other writers said about it.");

  // Banner: the name and the quotation beside the river map, which moves in on the district.
  var top = el("div", "night d-top"), bg = el("img", "d-bg"), wrap = el("div", "wrap"), say = el("div", "d-say"), crumbs = el("p", "crumbs");
  bg.src = "img/old/" + x.bg[0] + ".webp"; bg.alt = ""; bg.style.objectPosition = x.bg[1]; top.appendChild(bg);
  crumbs.appendChild(link("Explore", "explore")); crumbs.appendChild(document.createTextNode(" / Districts")); say.appendChild(crumbs);
  say.appendChild(el("h1", null, d[1]));
  say.appendChild(el("p", "d-now", "Roughly today\u2019s " + x.now + "."));
  var q = el("figure", "d-quote"), bq = el("blockquote", null, "\u201c" + x.q[0] + "\u201d"), qc = el("figcaption");
  if (x.q[2]) qc.appendChild(document.createTextNode(x.q[2] + ", quoted in the "));
  qc.appendChild(link((x.q[2] ? "" : "The ") + (id === "bakarganj" ? "district history" : "district gazetteer") + " of " + book.year + ", page " + x.q[1], W.page(d[3], x.q[1])));
  q.appendChild(bq); q.appendChild(qc); say.appendChild(q);
  var map = W.svg("svg", { viewBox: "3 3 709 778", "class": "rivers-map d-map", role: "img", "aria-label": "Where " + name + " lies among the rivers of Bengal" });
  map.innerHTML = window.RIVERS;
  list.forEach(function (o) {
    var here = o[0] === id, g = W.svg("a", { "class": "pin" + (here ? " here" : ""), href: W.district(o[0]), "aria-label": o[1] }, map);
    if (here) W.svg("circle", { cx: o[5], cy: o[6], r: 6, "class": "ring" }, g);
    W.svg("circle", { cx: o[5], cy: o[6], r: here ? 5 : 3 }, g);
    W.svg("text", { x: o[5] + 8, y: o[6] + 4 }, g).textContent = o[0] === "cht" ? "Hill Tracts" : o[1].replace(/ \(.*\)/, "");
  });
  var fig = el("div", "d-mapbox"); fig.appendChild(map);
  wrap.appendChild(say); wrap.appendChild(fig); top.appendChild(wrap); box.appendChild(top);
  var from = [3, 3, 709, 778], size = 300, to = [Math.max(3, Math.min(712 - size, d[5] - size / 2)), Math.max(3, Math.min(781 - size, d[6] - size / 2)), size, size];
  function frame(v) { map.setAttribute("viewBox", v.map(function (k) { return k.toFixed(1); }).join(" ")); }
  if (document.documentElement.classList.contains("still")) frame(to);
  else {
    var t0 = 0;
    requestAnimationFrame(function step(t) {
      t0 = t0 || t; var k = Math.max(0, Math.min(1, (t - t0 - 350) / 1700)), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      frame(from.map(function (a, i) { return a + (to[i] - a) * e; }));
      if (k < 1) requestAnimationFrame(step);
    });
  }

  var body = el("div", "wrap d-body"); box.appendChild(body);
  var left = el("div", "d-col"), right = el("div", "d-col"); body.appendChild(left); body.appendChild(right);

  // People counted, 1872 to 1911.
  var years = [1872, 1881, 1891, 1901, 1911], max = Math.max.apply(null, x.pop), pop = section("How many people lived here", left, "d-pop");
  var change = Math.round((x.pop[4] / x.pop[0] - 1) * 100);
  pop.appendChild(el("p", null, "The census counted " + x.pop[4].toLocaleString("en-US") + " people in " + name + " in 1911, " + (change > 1 ? change + "% more than in 1872." : change < -1 ? -change + "% fewer than in 1872." : "about the same as in 1872.")));
  var chart = el("ol", "d-chart");
  years.forEach(function (y, i) {
    var li = el("li"), bar = el("span", "bar"); bar.style.setProperty("--h", (x.pop[i] / max * 100).toFixed(1) + "%"); bar.style.setProperty("--d", i * 90 + "ms");
    li.appendChild(el("b", null, max >= 1e6 ? (x.pop[i] / 1e6).toFixed(2) + "m" : Math.round(x.pop[i] / 1e3) + "k")); li.appendChild(bar); li.appendChild(el("span", "y", y)); li.title = y + ": " + x.pop[i].toLocaleString("en-US");
    chart.appendChild(li);
  });
  pop.appendChild(chart);
  var src = el("p", "fine", "Adjusted by the census office for boundary changes. Source: ");
  src.appendChild(link("Census of India 1911, Table II", W.page("india.history.resource.92566", 12))); src.appendChild(document.createTextNode(".")); pop.appendChild(src);

  // The same ground on Rennell's map of 1781.
  var spot = window.ATLAS && window.ATLAS.places[id];
  if (spot) {
    var old = section("On the map of 1781, and today", left, "d-old"), ob = el("div", "d-atlas");
    old.appendChild(ob);
    var om = window.ATLAS.view(ob, spot[0], true); om.jump(spot[1], spot[2], 1000); if (spot[3]) om.ring(spot[1], spot[2]); window.ATLAS.whenSeen(ob, om);
    old.appendChild(el("p", null, spot[3] ? "James Rennell wrote it “" + spot[3] + "”" + (spot[4] ? ", " + spot[4] : "") + "." : spot[4] + "."));
    old.appendChild(link("Explore this map", "atlas?id=" + id + "&today", "more")); old.appendChild(window.ATLAS.credit());
  }

  // Its own book, open at the chapters people use most.
  var own = section("Its own book", right, "d-own"), oc = el("div", "d-book t-" + (id === "bakarganj" ? "HIS" : "GAZ")), cv = link("", book.page, "d-cover"), od = el("div");
  cv.setAttribute("aria-label", book.title); cv.appendChild(W.cloth({ cover: W.covers[d[3]], eager: true })); oc.appendChild(cv);
  od.appendChild(link(book.title, book.page, "d-title")); od.appendChild(el("p", "fine", String(book.year)));
  var ul = el("ul", "bp-chaps"), want = /people|history|calamit|places A to Z|Situation|trade/i;
  chaps.filter(function (c) { return want.test(c[1]); }).slice(0, 6).forEach(function (c) {
    var li = el("li"); li.appendChild(link(c[1], W.page(d[3], c[0]))); li.appendChild(el("span", null, "p. " + c[0])); ul.appendChild(li);
  });
  od.appendChild(ul); oc.appendChild(od); own.appendChild(oc);

  // Look for a village.
  var find = section("Find a village or a family name", right, "d-find"), f = el("form", "bp-find"), lb = el("label", "sr", "A village or family name"), inp = el("input"), go = el("button", "btn solid", "Search");
  inp.type = "search"; inp.id = "d-q"; lb.htmlFor = "d-q"; inp.placeholder = "Type a name"; inp.autocomplete = "off"; go.type = "submit";
  f.appendChild(lb); f.appendChild(inp); f.appendChild(go); find.appendChild(f);
  f.addEventListener("submit", function (e) { e.preventDefault(); if (inp.value.trim()) location.href = "search#q=" + encodeURIComponent(inp.value.trim()) + "&book=" + encodeURIComponent(d[3]); else inp.focus(); });
  find.appendChild(el("p", null, "This looks through every page of the book above. " + name + " also comes up in these:"));
  var more = el("ul", "d-books");
  x.books.forEach(function (b) { var o = info[b[0]], li = el("li"); if (!o) return; li.appendChild(link(o.title, "search#q=" + encodeURIComponent(x.find) + "&book=" + encodeURIComponent(b[0]))); li.appendChild(el("span", null, String(o.year))); more.appendChild(li); });
  find.appendChild(more);

  var pairs = window.THEN_NOW ? window.THEN_NOW.list.filter(function (o) { return o.d === id; }) : [];
  if (pairs.length) {
    var tn = section("Then and now", body, "d-then"), tb = el("div", "tn-all"); tn.appendChild(tb);
    pairs.forEach(function (o) { window.THEN_NOW.show(tb, o); });
  }

  if (x.pics) {
    var ps = section("Pictures", body, "d-pics"), wall = el("div", "bp-pics d-wall"); ps.appendChild(wall);
    W.pictures(wall, x.pics.split(" ").map(function (n) { return window.GALLERY.filter(function (g) { return g.f === n; })[0]; }).filter(Boolean));
  }

  // The next districts over, by distance on the map.
  var near = section("Next door", body, "d-near"), nl = el("ul", "d-all");
  list.filter(function (o) { return o !== d; }).sort(function (a, b) { return Math.hypot(a[5] - d[5], a[6] - d[6]) - Math.hypot(b[5] - d[5], b[6] - d[6]); }).slice(0, 4)
    .forEach(function (o) { var li = el("li"); li.appendChild(link(o[1], W.district(o[0]))); nl.appendChild(li); });
  near.appendChild(nl);
  var care = el("p", "care", "District borders and spellings have changed, so this may contain errors. Please check it against the books. "); care.appendChild(link("More on accuracy", "terms#accuracy")); body.appendChild(care);
})();
