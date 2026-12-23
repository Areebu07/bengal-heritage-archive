// Writes a page for every book, district and place, and sitemap.xml. tools/stamp.sh runs it; do not edit the pages in book/, district/ and place/ by hand.
// Each page is a copy of book.html, district.html or village.html with its own title, description, preview picture and a plain-text start
// that search engines can read. The site's scripts then draw the full page in its place.
const fs = require("fs"), { site, books, districts, places } = require("./lists.js");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const short = (s, n = 158) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "").replace(/[,;:.]$/, "") + "…";
const num = n => n.toLocaleString("en-US"), today = s => s.replace(" (India)", ", India");
const CARE = "Old spellings, borders and scans are hard to match, so this may contain errors. Please check it against the book.";

function write(from, page, o) {
  let t = fs.readFileSync(from, "utf8");
  const put = (re, v) => { if (!re.test(t)) throw new Error(from + " has no " + re); t = t.replace(re, () => v); };
  const url = site + page, title = esc(o.title + " · Waymark Project"), desc = esc(short(o.desc));
  const pic = fs.existsSync("img/share/" + o.pic + ".jpg") ? site + "img/share/" + o.pic + ".jpg" : site + "img/share/home.jpg";
  t = t.replace(/<link rel="canonical"[^>]*>\n?/, "").replace(/<meta property="og:url"[^>]*>\n?/, "");
  put(/<meta charset="utf-8">/, '<meta charset="utf-8">\n<base href="../">');
  put(/<title>[^<]*<\/title>/, "<title>" + title + '</title>\n<link rel="canonical" href="' + url + '">\n<meta property="og:url" content="' + url + '">');
  put(/<meta name="description"[^>]*>/, '<meta name="description" content="' + desc + '">');
  put(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="' + title + '">');
  put(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="' + desc + '">');
  put(/<meta property="og:image" [^>]*>/, '<meta property="og:image" content="' + pic + '">');
  put(/<meta property="og:image:alt"[^>]*>/, '<meta property="og:image:alt" content="' + esc(o.alt) + '">');
  put(/<\/head>/, '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", ...o.data, url }).replace(/</g, "\\u003c") + "</script>\n<noscript><style>.pre { visibility: visible; }</style></noscript>\n</head>");
  put(/<body( class="[^"]*")?>/, "<body" + (/<body( class="[^"]*")?>/.exec(t)[1] || "") + " data-" + o.key[0] + '="' + esc(o.key[1]) + '">');
  put(/href="#top"/, 'href="' + page + '#top"');
  const box = o.key[0] === "at" ? /(<article class="v-sheet" id="v-sheet">)/ : /(<div id="(?:book|district)-page">)/, open = box.exec(t)[1];
  put(box, open + '<div class="pre wrap">' + o.body + "</div>");
  fs.writeFileSync(page + ".html", t);
}
["book", "district", "place"].forEach(d => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d); });

books.forEach(b => write("book.html", b.page, {
  title: b.title + ", " + b.year, desc: b.say, key: ["id", b.id], pic: b.page.replace("/", "-"), alt: b.title + ", " + b.by + ", " + b.year,
  data: { "@type": "Book", name: b.title, author: b.by, datePublished: String(b.year), description: b.say, isAccessibleForFree: true },
  body: `<h1>${esc(b.title)}</h1><p>${esc(b.by)}, ${b.year}</p><p>${esc(b.say)}</p>` + (b.inside.length ? "<ul>" + b.inside.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>" : "") + (b.hosted ? `<p><a href="read?id=${encodeURIComponent(b.id)}&amp;page=1">Read this book</a></p>` : "")
}));
districts.forEach(d => {
  const near = places.filter(p => p.old === d);
  write("district.html", d.page, {
    title: d.name + " district", key: ["id", d.id], pic: d.page.replace("/", "-"), alt: d.name + " district in the old books",
    desc: `${d.name} district in the old books: its people from 1872 to 1911, the ${d.book.year} ${d.id === "bakarganj" ? "history" : "gazetteer"} free to read, old maps and pictures.`,
    data: { "@type": "Place", name: d.name + " district, Bengal", description: "Roughly today’s " + d.now + "." },
    body: `<h1>${esc(d.name)}</h1><p>Roughly today’s ${esc(d.now)}.</p><blockquote>“${esc(d.q[0])}”</blockquote><p>The census counted ${num(d.pop[0])} people in 1872 and ${num(d.pop[4])} in 1911.</p><p><a href="${d.book.page}">${esc(d.book.title)}, ${d.book.year}</a></p>` +
      (near.length ? "<ul>" + near.map(p => `<li><a href="${p.page}">${esc(p.name)}</a></li>`).join("") + "</ul>" : "") + `<p>${CARE}</p>`
  });
});
places.forEach(p => {
  const where = p.today ? today(p.today) : p.old ? p.old.name : "Bengal", also = p.other.length ? ", also written " + p.other.join(", ") : "";
  write("village.html", p.page, {
    title: p.name + (where.split(",")[0] === p.name ? "" : ", " + where), key: ["at", p.at], pic: p.old ? p.old.page.replace("/", "-") : "", alt: p.old ? p.old.name + " district in the old books" : "Waymark Project",
    desc: `${p.name}${also}, in ${where}. See the page about it in ${p.book.title.replace(/ \(.*\)/, "")}, ${p.book.year}, and its district on an old map.`,
    data: { "@type": "Place", name: p.name, ...(p.other.length ? { alternateName: p.other } : {}), ...(p.today ? { address: today(p.today) } : {}) },
    body: `<h1>${esc(p.name)}</h1>` + (p.other.length ? `<p>Other names: ${esc(p.other.join(", "))}</p>` : "") + (p.today ? `<p>Today’s district: ${esc(today(p.today))}</p>` : "") + (p.old ? `<p>Old district: <a href="${p.old.page}">${esc(p.old.name)}</a></p>` : "") +
      `<p>Described in <a href="read?id=${encodeURIComponent(p.book.id)}&amp;page=${p.scan}">${esc(p.book.title)}, ${p.book.year}, page ${p.scan} of the scan</a>.</p><p>${CARE}</p>`
  });
});

// sitemap.xml: keep the main pages that are there, then list every page made above.
const old = fs.readFileSync("sitemap.xml", "utf8"), day = /<lastmod>([^<]*)/.exec(old)[1];
const main = [...old.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]).filter(u => !/\/(book|district|place)\//.test(u));
fs.writeFileSync("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  main.concat([...books, ...districts, ...places].map(x => site + x.page)).map(u => `  <url><loc>${u}</loc><lastmod>${day}</lastmod></url>`).join("\n") + "\n</urlset>\n");
console.log(books.length + " books, " + districts.length + " districts, " + places.length + " places");
