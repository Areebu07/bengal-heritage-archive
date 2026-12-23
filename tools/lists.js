// Reads the lists that the site's own scripts hold, for the other tools here. Run those from the repository root.
const fs = require("fs"), vm = require("vm");
const read = f => fs.readFileSync("assets/" + f, "utf8"), site = read("site.js");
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
const w = {}, box = { window: w };
["places.js", "overviews.js"].forEach(f => vm.runInNewContext(read(f), box));
// The page addresses use the site's own functions.
const names = vm.runInNewContext(site.split("/* addresses */")[1].split("/* end addresses */")[0] + "; ({ slug, bookSlug, placeSlugs })");
const L = n => grab(site, "var " + n + " = ");
const FILES = L("FILES"), COVERS = L("COVERS"), RCOVERS = L("RCOVERS"), THEME = L("READ_THEME"), OV = w.OVERVIEWS;
const books = L("BOOKS").map(b => { const id = b[5].split("/").pop(); return { id, theme: b[0], title: b[1], by: b[2], year: b[3], say: OV[id] ? OV[id].s : b[4], inside: OV[id] ? OV[id].i : [], cover: COVERS[id], hosted: !!FILES[id] }; });
L("READING").forEach((r, i) => { if (r) { const id = "read-" + i; books.push({ id, theme: THEME[i], title: r[0], by: r[1], year: r[2], say: OV[id] ? OV[id].s : r[4], inside: OV[id] ? OV[id].i : [], cover: RCOVERS[r[5][0][1]], hosted: true }); } });
books.forEach(b => { b.page = "book/" + names.bookSlug(b.title, b.year, b.theme); });
const byId = Object.fromEntries(books.map(b => [b.id, b])), D = grab(read("districts.js"), "var D = ");
const districts = L("DISTRICTS").map(d => ({ id: d[0], name: d[1], book: byId[d[3]], page: "district/" + names.slug(d[1]), ...D[d[0]] }));
const slugs = names.placeSlugs(w.PLACE_NAMES);
const places = w.PLACE_NAMES.map((p, i) => ({ at: i, name: p[0], other: Array.from(p[1]), today: p[2], old: districts.find(d => d.id === p[3]), book: byId[p[4]], scan: p[5], page: "place/" + slugs[i] }));
for (const list of [books, districts, places]) { const seen = new Set(); list.forEach(x => { if (seen.has(x.page)) throw new Error("two pages want the address " + x.page); seen.add(x.page); }); }
module.exports = { site: "https://waymark.areebuzzaman.com/", books, districts, places };
