// Writes the two downloads on /learn from the lists the site already uses. Run from the repository root: node tools/build-data.js
const fs = require("fs"), { site, districts, places } = require("./lists.js");
const cell = v => /[",\n]/.test(v = String(v)) ? '"' + v.replace(/"/g, '""') + '"' : v;
// The mark at the start tells Excel that the file is UTF-8.
const save = (f, rows) => { fs.writeFileSync("data/" + f, "\ufeff" + rows.map(r => r.map(cell).join(",")).join("\r\n") + "\r\n"); console.log(f, rows.length - 1); };
fs.mkdirSync("data", { recursive: true });
save("bengal-place-names.csv", [["name_in_old_book", "other_names", "district_today", "old_district", "book", "book_year", "pdf_page", "link"]].concat(
  places.map(p => [p.name, p.other.join("; "), p.today, p.old ? p.old.name : "", p.book.title, p.book.year, p.scan, site + "read?id=" + p.book.id + "&page=" + p.scan])));
save("bengal-census-1872-1911.csv", [["district", "districts_today", "people_1872", "people_1881", "people_1891", "people_1901", "people_1911", "source", "pdf_page", "link"]].concat(
  districts.filter(d => d.pop).map(d => [d.name, d.now, ...d.pop, "Census of India 1911, Bengal, Part II, Table II", 12, site + "read?id=india.history.resource.92566&page=12"])));
