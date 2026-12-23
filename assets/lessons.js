// Classroom sheets: /lesson?n=map. Page one is for the class, page two for the teacher, and each prints on one sheet of A4.
// Every fact, number and quotation here was checked against the page scan it links to.
(function () {
  "use strict";
  var W = window.WAYMARK, box = document.getElementById("l-sheets"); if (!W || !box) return;
  var el = W.el, D = window.DISTRICT_INFO, BIRT = "romanceofeastern00brad", CENSUS = "india.history.resource.92566", ATLAS = "bim_eighteenth-century_a-bengal-atlas-containi_rennell-james_1781";
  function num(n) { return n.toLocaleString("en-US"); }
  function link(t, h) { var a = el("a", null, t); a.href = h; return a; }
  function pic(src, cap, cls) { var f = el("figure", cls), i = el("img"); i.src = src; i.alt = cap; f.appendChild(i); f.appendChild(el("figcaption", null, cap)); return f; }
  function table(head, rows) {
    var t = el("table"), h = t.createTHead().insertRow(), b = t.createTBody();
    head.forEach(function (x) { var c = el("th", null, x); c.scope = "col"; h.appendChild(c); });
    rows.forEach(function (r) { var tr = b.insertRow(); r.forEach(function (x, i) { var c = el(i ? "td" : "th", null, x); if (!i) c.scope = "row"; tr.appendChild(c); }); }); return t;
  }
  function passage(t, by) { var q = el("blockquote", null, "\u201c" + t + "\u201d"), c = el("cite", null, by); q.appendChild(c); return q; }

  // Each question is [question, lines to write on, answer for the teacher].
  var L = {
    map: { t: "Read a map from 1781", s: "James Rennell\u2019s map of the country around Dacca.", from: [["A Bengal Atlas, 1781", window.BOOK_INFO[ATLAS].page], ["See this map up close", "atlas?id=dacca"]],
      show: function () { return [pic("img/lesson-map.webp", "Part of James Rennell\u2019s map of the Ganges delta, 1781.", "l-wide")]; },
      q: [
        ["Find the city written in capital letters near the middle of the map. What is it called today?", 1, "Dacca, now spelled Dhaka."],
        ["Find these names: Sabaar, Demrah, Narangunge, Sunergong. Write today\u2019s name next to each.", 2, "Savar, Demra, Narayanganj and Sonargaon."],
        ["What do most of the towns stand beside? What does that tell you about how people travelled?", 2, "Rivers. In this country boats were the main way to move people and goods."],
        ["The right side of the map is nearly empty. Does that mean nobody lived there? Give another reason.", 2, "No. This sheet was made to show the delta. The land beyond the Megna is on another sheet of the same atlas. A gap on a map shows what the mapmaker left out, not what was there."],
        ["Rennell was English. How might that explain his spellings?", 2, "He wrote down Bengali names by ear, using English spelling, and there was no agreed way to do it."]
      ], aim: "Students learn to read a map as a source that somebody made for a purpose.", more: "Open the map on a screen and press \u201cSlide to today\u201d. Ask what has moved and what has stayed." },
    census: { t: "What did the census count?", s: "People in six districts of Bengal, 1872 to 1911.", from: [["Census of India 1911, Bengal, Table II", W.page(CENSUS, 12)], ["See all 18 districts", "explore#people"]],
      show: function () { return [table(["District", "1872", "1891", "1911"], ["mymensingh", "dacca", "rangpur", "chittagong", "hooghly", "jalpaiguri"].map(function (k) { var p = D[k].pop, n = W.districts.filter(function (x) { return x[0] === k; })[0][1].replace(/ \(.*/, ""); return [n, num(p[0]), num(p[2]), num(p[4])]; }))]; },
      q: [
        ["Which district had the most people in 1911?", 1, "Mymensingh, with " + num(D.mymensingh.pop[4]) + "."],
        ["How many people did Dacca gain between 1872 and 1911?", 1, num(D.dacca.pop[4] - D.dacca.pop[0]) + "."],
        ["Which district more than doubled? Which one ended with fewer people than it began with?", 2, "Jalpaiguri more than doubled. Hooghly had " + num(D.hooghly.pop[0] - D.hooghly.pop[4]) + " fewer people."],
        ["Births are one reason a number goes up. Write two other reasons a district\u2019s number could change.", 2, "People moving in or out for work, disease, famine, changed borders, or a more careful count."],
        ["The census was run by the British government. Why might some people not have wanted to be counted?", 2, "There is no single right answer. Students may suggest fear of new taxes, distrust of officials, or not knowing what the count was for."]
      ], aim: "Students read a table, compare numbers, and ask who collected them and why.", more: "Have students draw a line for each district on graph paper, then compare with the moving map on the Explore page." },
    dhaka: { t: "Dhaka then and now", s: "Two buildings, photographed about a hundred years apart.", from: [["The Romance of an Eastern Capital, 1906", window.BOOK_INFO[BIRT].page], ["Walk through Dhaka in 1906", "dhaka"]],
      show: function () { var g = el("div", "l-four"); g.appendChild(pic("img/old/dhakeshwari.webp", "A. Dhakeshwari temple, 1906")); g.appendChild(pic("img/now/dhakeshwari.webp", "B. The same shrines, 2018")); g.appendChild(pic("img/old/pari-bibi.webp", "C. Tomb of Pari Bibi, 1906")); g.appendChild(pic("img/now/pari-bibi.webp", "D. The same tomb, 2006")); return [g]; },
      q: [
        ["Look at A and B. Write two things that are the same and two that have changed.", 3, "Same: the four shrines and their ridged, pointed roofs. Changed: fresh paint, new railings, trimmed plants, and tall buildings behind."],
        ["Look at C and D. What has been added around the tomb?", 1, "A paved garden with a long pool. City buildings now stand behind it."],
        ["Which picture shows a building that somebody is looking after? What is your evidence?", 2, "B and D. The walls and gardens are kept up. In A and C plants grow close to the walls and the plaster is stained."],
        ["In 1906 a writer said the tomb \u201cis reputed the finest building in all Eastern Bengal\u201d. Is that a fact or an opinion?", 2, "An opinion. The word \u201creputed\u201d shows he is passing on what people said."],
        ["What can a photograph not tell you about a place?", 2, "Sounds, smells, what lay outside the frame, who used the building, or why the photograph was taken."]
      ], aim: "Students use photographs as evidence and tell fact from opinion.", more: "Ask each student to find an old photograph of their own street or school and take the same view today." },
    words: { t: "Whose words are these?", s: "Two British officials describe the people of Dacca district.", from: [["Allen, Dacca, 1912", W.page("daccaallen00alle", 15)], ["Bradley-Birt, 1906", W.page(BIRT, 298)]],
      show: function () { return [passage("The people who live in these tracts have become almost amphibious in their habits. In the height of the inundation no land is to be seen and all travelling has to be done by boat.", "A. B. C. Allen, Indian Civil Service, 1912"), passage("Vast crowds, in all their Oriental picturesqueness, gather from far and near, thronging the main streets from end to end. It is like a scene from the middle ages as the time for the great procession draws near.", "B. F. B. Bradley-Birt, Indian Civil Service, 1906")]; },
      q: [
        ["What does each writer describe?", 2, "A: life in low country during the floods. B: the crowds waiting for the Janmashtami procession in Dacca."],
        ["Copy one phrase that gives a fact and one that gives a feeling or a judgment.", 2, "Fact: \u201call travelling has to be done by boat\u201d. Judgment: \u201cOriental picturesqueness\u201d or \u201clike a scene from the middle ages\u201d."],
        ["Who do you think these writers expected to read their books?", 1, "Mostly British officials and readers in Britain. The writers explain local life as something strange to the reader."],
        ["Whose voice is missing?", 1, "The people being described: the villagers, and the crowd at the festival."],
        ["Choose one passage. Write two or three sentences about the same scene as someone who lived there.", 4, "Look for a change in point of view. The flood or festival should become ordinary, personal, or full of meaning, and no longer a curiosity."]
      ], aim: "Students learn to use a colonial source for its facts while noticing its point of view.", more: "Read a page of the ballad of Malua, which came from village singers, and compare how it speaks about people." },
    names: { t: "Old names, new names", s: "Places in Bengal as old books spell them.", from: [["Place-name finder", "places"], ["Download all the names", "learn#data"]],
      show: function () { return [table(["Old books", "", "Today"], [["1. Dacca", "", "a. Palashi"], ["2. Chittagong", "", "b. Cumilla"], ["3. Comilla", "", "c. Tetulia"], ["4. Maiskhal", "", "d. Dhaka"], ["5. Plassey", "", "e. Maheshkhali"], ["6. Titalya", "", "f. Chattogram"]])]; },
      q: [
        ["Draw a line from each old name to today\u2019s name.", 0, "1d, 2f, 3b, 4e, 5a, 6c."],
        ["Which pair looks most alike? Which looks least alike?", 1, "Comilla and Cumilla are the closest. For least alike, accept any choice with a reason."],
        ["Say each pair out loud. Why do you think the spellings are different?", 2, "English writers spelled Bengali sounds by ear, and different writers chose different letters. Some spellings were later changed to match Bengali."],
        ["You want to find a village in a book from 1912, but it is not in the index. What could you try?", 2, "Say the name aloud and try other spellings, look for the nearest town, or look up the district."],
        ["Look up a place your family knows in the place-name finder. Write its old spelling, or a place near it.", 2, "Answers will vary. The finder has 379 places and also matches names by sound."]
      ], aim: "Students learn why one place can have many spellings, and how to search when a name does not turn up.", more: "Collect the class\u2019s family places on one map of Bengal." }
  };
  window.LESSONS = L;

  var key = new URLSearchParams(location.search).get("n"), x = L[key];
  if (!x) { location.replace("learn"); return; }
  document.title = x.t + " \u00b7 Waymark Project";
  document.getElementById("v-print").addEventListener("click", function () { window.print(); });
  function sheet(kind) {
    var s = el("article", "v-sheet l-sheet"), h = el("header", "v-head"); h.appendChild(document.querySelector(".brand svg").cloneNode(true)); h.appendChild(el("span", null, "Waymark Project")); h.appendChild(el("span", "v-prog", kind)); s.appendChild(h); box.appendChild(s); return s;
  }
  var a = sheet("Name ______________________"), t = sheet("For the teacher"), src = el("p", "l-src"), ol = el("ol"), an = el("ol");
  a.appendChild(el("h1", null, x.t)); a.appendChild(el("p", "l-sub", x.s)); x.show().forEach(function (n) { a.appendChild(n); });
  x.q.forEach(function (q) {
    var li = el("li", null, q[0]), r = el("li"); for (var i = 0; i < q[1]; i++) li.appendChild(el("span", "l-line")); ol.appendChild(li);
    r.appendChild(el("b", null, q[0])); r.appendChild(el("p", null, q[2])); an.appendChild(r);
  });
  a.appendChild(ol);
  var foot = el("p", "l-src", "waymark.areebuzzaman.com/learn \u00b7 Free to copy for teaching"); a.appendChild(foot);
  t.appendChild(el("h2", "l-h", x.t)); t.appendChild(el("p", null, x.aim)); t.appendChild(el("h3", null, "Answers")); t.appendChild(an); t.appendChild(el("h3", null, "To go further")); t.appendChild(el("p", null, x.more));
  src.appendChild(document.createTextNode("Sources: ")); x.from.forEach(function (f, i) { if (i) src.appendChild(document.createTextNode(" \u00b7 ")); src.appendChild(link(f[0], f[1])); });
  if (key === "dhaka") src.appendChild(document.createTextNode(". Photograph B by Alok Majumdar, CC BY-SA 4.0, cropped and straightened. Photograph D by Shahnoor Habib Munmun, public domain, cropped. Both from Wikimedia Commons."));
  t.appendChild(src);
})();
