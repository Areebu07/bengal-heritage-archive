// Writes the two downloads on /learn from the lists the site already uses. Run from the repository root: node tools/build-data.js
const fs = require("fs"), vm = require("vm");
const site = "https://waymark.areebuzzaman.com/";
const w = {}; vm.runInNewContext(fs.readFileSync("assets/places.js", "utf8"), { window: w });
const s = fs.readFileSync("assets/site.js", "utf8"), info = fs.readFileSync("assets/districts.js", "utf8");
// Each list is a plain literal in its script, so read it from its first bracket to the matching last one.
function grab(text, start) {
  let i = text.indexOf(start); if (i < 0) throw new Error("not found: " + start);
  i += start.length; const open = text[i], close = open === "[" ? "]" : "}"; let depth = 0, q = "";
  for (let j = i; j < text.length; j++) {
    const c = text[j];
    if (q) { if (c === "\\") j++; else if (c === q) q = ""; continue; }
    if (c === '"') q = c; else if (c === open) depth++; else if (c === close && !--depth) return vm.runInNewContext("(" + text.slice(i, j + 1) + ")", { IA: "", PG: "" });
  }
}
const districts = grab(s, "var DISTRICTS = "), D = grab(info, "var D = "), books = {};
grab(s, "var BOOKS = ").forEach(b => { books[b[5]] = { title: b[1], year: b[3] }; });
const cell = v => /[",\n]/.test(v = String(v)) ? '"' + v.replace(/"/g, '""') + '"' : v;
// The mark at the start tells Excel that the file is UTF-8.
const save = (f, rows) => { fs.writeFileSync("data/" + f, "\ufeff" + rows.map(r => r.map(cell).join(",")).join("\r\n") + "\r\n"); console.log(f, rows.length - 1); };
const name = Object.fromEntries(districts.map(d => [d[0], d[1]]));
fs.mkdirSync("data", { recursive: true });
save("bengal-place-names.csv", [["name_in_old_book", "other_names", "district_today", "old_district", "book", "book_year", "pdf_page", "link"]].concat(
  w.PLACE_NAMES.map(p => [p[0], p[1].join("; "), p[2], name[p[3]], books[p[4]].title, books[p[4]].year, p[5], site + "read?id=" + p[4] + "&page=" + p[5]])));
save("bengal-census-1872-1911.csv", [["district", "districts_today", "people_1872", "people_1881", "people_1891", "people_1901", "people_1911", "source", "pdf_page", "link"]].concat(
  districts.filter(d => D[d[0]]).map(d => [d[1], D[d[0]].now, ...D[d[0]].pop, "Census of India 1911, Bengal, Part II, Table II", 12, site + "read?id=india.history.resource.92566&page=12"])));
