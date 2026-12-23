// Draws the preview pictures that show when a page is shared: home.jpg for the main pages, and one for each book and district, img/share/*.jpg, 1200 by 630.
// Needs Playwright. Run from the repository root after adding a book or district, then run tools/stamp.sh: node tools/build-share.js
const fs = require("fs"), path = require("path"), vm = require("vm"), { chromium } = require("playwright"), { books, districts } = require("./lists.js");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const mime = { ".jpg": "jpeg", ".webp": "webp", ".svg": "svg+xml" };
const uri = f => "data:image/" + mime[path.extname(f)] + ";base64," + fs.readFileSync(f).toString("base64");
const mark = uri("img/mark.svg");
const page = body => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,700&family=Hind+Siliguri:wght@400;600&display=block"><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#141838;color:#fbf3e2;font:400 30px/1.35 "Hind Siliguri"}
h1{font:500 88px/1.04 "Bodoni Moda";letter-spacing:-.01em;text-wrap:balance;font-variation-settings:"opsz" 24}.say{position:absolute;left:64px;bottom:120px;right:64px}.sub{margin-top:18px;color:#ffc95c}
.foot{position:absolute;left:64px;right:64px;bottom:40px;display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600}.foot img{width:46px;height:46px;background:#fbf3e2;border-radius:10px;padding:3px}.foot span:last-child{margin-left:auto;font-weight:400;color:#c6c9e2}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:sepia(.25)}.shade{position:absolute;inset:0;background:linear-gradient(rgb(20 24 56/.1),rgb(20 24 56/.55) 45%,rgb(20 24 56/.97) 85%)}
.cover{position:absolute;right:80px;top:56px;height:460px;max-width:380px;object-fit:contain;box-shadow:0 24px 50px rgb(0 0 0/.55);border-radius:6px}.book .say{right:500px;top:64px;bottom:auto}.book.bare .say{right:64px}</style>${body}
<div class="foot"><img src="${mark}"><span>Waymark Project</span><span>waymark.areebuzzaman.com</span></div>`;
// The main picture: the logo and name on the left, the rivers on the right.
const rivers = vm.runInNewContext("var window = {};" + fs.readFileSync("assets/rivers.js", "utf8") + "; window.RIVERS").replace(/<text[\s\S]*?<\/text>/g, "");
const home = `<style>body{background:radial-gradient(circle at 80% 38%,#2a3870 0,#141838 62%)}.map{position:absolute;right:-90px;top:15px;height:600px}.rv-land{fill:#26305c;stroke:#6f7bab}.rv-nbr{fill:none;stroke:#6f7bab;stroke-dasharray:3 3;opacity:.6}.rv-minor,.rv-mid,.rv-main{fill:none;stroke:#7cc4f5;stroke-linecap:round;stroke-linejoin:round}.rv-minor{stroke-width:1.6;opacity:.7}.rv-mid{stroke-width:2.4}.rv-main{stroke-width:4}
.name{position:absolute;left:76px;top:66px}.name svg{display:block;height:124px;margin-left:-2px}.name h1{font-weight:700;font-size:96px;line-height:1.28;margin-top:30px}.name h1 i{font-style:normal;margin-right:-.09em}.name em{display:block;color:#ffc95c}.name p{margin-top:26px;font-size:33px;color:#e4e2ee}.foot{display:none}</style>
<svg class="map" viewBox="3 3 709 778">${rivers}</svg><div class="name"><svg viewBox="74 54 364 420"><path fill="#fbf3e2" fill-rule="evenodd" d="M76 472V236a180 180 0 0 1 360 0v236zM104 273C164 250 224 265 256 308C246 332 214 340 216 366C218 396 262 392 258 420C256 432 241 438 228 444H104zM408 273C348 250 288 265 256 308C260 331 240 338 242 360C244 386 318 382 318 416C318 430 313 438 306 444H408z"/><path fill="#eaa837" d="M174 256a82 82 0 1 1 164 0C305 252 276 275 256 303C236 275 207 252 174 256z"/></svg><h1><i>W</i>aymark <em>Project</em></h1><p>Free old books, maps and pictures of Bengal</p></div>`;
(async () => {
  fs.rmSync("img/share", { recursive: true, force: true }); fs.mkdirSync("img/share");
  const browser = await chromium.launch(), jobs = [["home", home]];
  districts.forEach(d => jobs.push([d.page, `<img class="bg" style="object-position:${d.bg[1]}" src="${uri("img/old/" + d.bg[0] + ".webp")}"><div class="shade"></div><div class="say"><h1>${esc(d.name)}</h1><p class="sub">The district in old books, maps and pictures</p></div>`]));
  books.forEach(b => { const n = b.title.length; jobs.push([b.page, `<div class="book${b.cover ? "" : " bare"}">${b.cover ? `<img class="cover" src="${uri(b.cover)}">` : ""}<div class="say"><h1 style="font-size:${n > 60 ? 50 : n > 34 ? 60 : 78}px">${esc(b.title)}</h1><p class="sub">${esc(b.by)}, ${b.year}</p><p>Free to read</p></div></div>`]); });
  await Promise.all([0, 1, 2, 3].map(async k => {
    const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (let i = k; i < jobs.length; i += 4) { await tab.setContent(page(jobs[i][1]), { waitUntil: "load" }); await tab.evaluate(() => document.fonts.ready); await tab.screenshot({ path: "img/share/" + jobs[i][0].replace("/", "-") + ".jpg", type: "jpeg", quality: 82 }); }
  }));
  await browser.close(); console.log(jobs.length + " pictures");
})();
