# Bengal Heritage Archive website

A static multi-page site (no build step): `index.html` (home, with the district map), `catalog.html`, `book.html` (one book), `search.html` (search inside the books), `places.html` (place-name finder), `gallery.html` (old pictures), `district.html`, `atlas.html`, `river.html`, `malua.html`, `dhaka.html`, `closer.html`, `village.html`, `learn.html` (ways to start, classroom sheets, downloads, timeline, glossary), `lesson.html`, `read.html` (see below), `explore.html` (map, stories, population, then and now, quiz), `about.html` (about, standards, family papers, citation, corrections), `governance.html` (legal facts, finances, documents), `contact.html` (FAQ, contact), `privacy.html` and `terms.html`. `guide.html`, `reading-room.html`, `papers.html`, `programs.html`, `finances.html` and `documents.html` only redirect, so old links keep working. Shared styles are in `assets/site.css` and scripts in `assets/site.js`; the book list, hosted-file map and district data are at the top of `site.js`. The language menu sets Google's `googtrans` cookie and reloads; choosing English clears it plus the PDFs in `books/` (about 636 MB in 39 files, one PDF per book, each under GitHub's 100 MB limit). `books/catalog/` holds the hosted copies of the Internet Archive catalog books. GitHub Pages allows 1 GB in all, so avoid adding large files or re-committing PDFs. Fonts load from Google Fonts; everything else is inline.

## Credibility pieces
`about.html` holds the mission, the standards and method, the citation form and the corrections log. Add a dated line to the corrections log (`#corrections`) whenever a card is fixed. `sitemap.xml` and the canonical and social tags use `https://waymark.areebuzzaman.com/`; update them if the address changes. `404.html` is served for unknown paths (`not_found_handling` in `wrangler.jsonc`).

## Status wording
- Contact email is hello@areebuzzaman.com (one address for everything).
- Waymark Project, Inc. is a Maryland nonprofit, recognized by the IRS as a 501(c)(3) public charity (letter dated 30 Nov 2026, effective 2 Nov 2026). No donate button or donation wording until the board passes a resolution.
- Scope: history books only. The site gives no guidance on official or identity documents.
- Keep personal details minimal: no street address, no founder biography.
- Family papers stay offline and undescribed until the family signs off. No photos of living people.

## Address
Best: a free subdomain of an existing domain, such as `waymark.areebuzzaman.com`, pointed at the Cloudflare project (Custom domains). Otherwise use the free `<project>.pages.dev` or `<project>.workers.dev` address.

## Language and theme
The language menu drives the Google Translate widget, with its banner hidden and the menu's own language names kept untranslated. The site opens in light mode for everyone, whatever the device setting. The light/dark button remembers the choice in the browser. Both are in `index.html`.

## Host it free on Cloudflare Pages (recommended)
1. Put `index.html`, `robots.txt` and the `books/` folder in a GitHub repo (for example `bengal-heritage-archive`).
2. Sign in at dash.cloudflare.com, go to Workers & Pages, Create, Pages, Connect to Git.
3. Pick the repo. Framework preset: None. Build command: leave empty. Output directory: `/`.
4. Deploy. The site is live at `<project-name>.pages.dev`. Each push to `main` redeploys.

## Or GitHub Pages
1. In the repo, Settings, Pages.
2. Source: Deploy from a branch, branch `main`, folder `/ (root)`. Save.
3. The site appears at `https://<username>.github.io/<repo>/` in a minute or two. (Free GitHub Pages needs a public repo.)

## Editing the catalog
The books are the `BOOKS` list near the top of `assets/site.js`. Each row is
`[theme, title, author, year, why it matters, link, starred (1 or 0), context note]`.
Hosted PDFs for a book are listed in the `FILES` map, keyed by the Internet Archive id at the end of its link.
Themes: GAZ (places and gazetteers), HIS (history), MAP (maps and census), SOC (people and society), LIT (literature).
Call numbers are generated from theme, year and order.

## Adding a book from our own shelf
Copy the file into `books/` and add a row at the end of the `READING` list in `assets/site.js`, plus its theme in `READ_THEME`. Only add works published in 1930 or earlier. One PDF per book; GitHub refuses any file over 100 MB. Family papers and anything newer stay out until written permission is on file.

## Book overview pages

Each catalog title links to `book.html?id=...`, which `assets/site.js` renders from the book data and `assets/overviews.js`. To add a book, add its row to `BOOKS` in `site.js` and an entry (summary, contents, why it helps, cautions) to `overviews.js`, written from the book's own contents pages.

## Addresses

Links leave out `.html` (`catalog`, not `catalog.html`), and the home page is `./`. GitHub Pages serves both, so old links keep working. To preview the short addresses on your own computer, use a server that adds `.html`, such as `npx serve`.

## Search inside the books

`search.html` and `assets/search.js` search the files in `search/`, which `tools/build-search.py` makes from the text inside the PDFs. Run it again after adding or replacing a book, and commit `search/` with the book. A new PDF needs a text layer first (for example with OCRmyPDF).

## Chapter links

`assets/chapters.js` lists where each chapter starts, by file and PDF page. Check each page against the scan when adding a book.

## Pictures

`assets/gallery.js` lists the pictures in `img/old/`. Most come from the hosted books and carry the book and PDF page. The rest carry their source in words, and `tools/pictures.txt` says where each was found. Every picture has a small `-s.webp` version for tiles. The CSS adds color behind the black and white ones; `"o": 1` keeps a picture's own colors. Only use pictures published before 1931 or marked open access.

`assets/then.js` pairs old pictures with recent photographs in `img/now/`, which come from Wikimedia Commons. Keep each photographer's name and licence with the picture.

## Smaller PDFs

In December 2026 the hosted PDFs were re-compressed from 964 MB to 668 MB. Text is stored in black and white over a plain paper color, and pages with photographs or stains were left as they were. The text layers did not change, so the search files did not need rebuilding. Rennell's atlas keeps its map images; only its very large masks were halved in width and height, so a map opens in about 3 seconds instead of 15.

## Book reader

`places.html` and `assets/finder.js` look up a town or village by today's name. The list is `tools/places.txt`; after editing it, run `python3 tools/build-places.py <folder of page texts>`, which checks each name against its book and writes `assets/places.js`. Names not on the list are matched by sound against the word lists in `search/`.

`read.html?id=<book>&page=<n>&q=<words>` opens a hosted book at a page and marks the words. `assets/reader.js` uses Mozilla's pdf.js (version 4.10.38, in `assets/pdfjs/`, Apache license) and fetches only the pages being read. Chapters, search results and picture captions all link to it.

## District pages, the 1781 atlas and the stories

- `district.html?id=<district>` is drawn by `assets/districts.js`, which holds each district's census counts, quotation, books and pictures. Check every number and quotation against the scan before changing one. `assets/rivers.js` is the shared river map.
- `atlas.html` and `river.html` use `assets/atlas.js`. The maps are three double sheets of Rennell's atlas, joined and cut into 1000-pixel tiles in `img/atlas/`. `PLACES` says where each district is on a sheet.
- The maps slide to a satellite picture (EOxCloudless 2016, CC BY 4.0, credit required) that was bent to fit each sheet: `img/atlas/*-now*.webp`.
- `dhaka.html` uses `assets/walk.js` and `img/dhaka-now.webp` (same source). `closer.html` uses `assets/closer.js`. Place pages (`place/<name>`, made from `village.html`) use `assets/village.js` and are styled for one printed page. `assets/people.js` draws the census circles on `explore.html`, and `assets/home.js` the map slider and the page of the day on the home page.
- `lesson.html?n=<name>` draws a classroom sheet and its answer page from `assets/lessons.js`; each prints on one page, A4 or US Letter. The downloads in `data/` are written by `node tools/build-data.js`: run it after changing `assets/places.js` or the census counts.
- `malua.html` tells one ballad by scrolling (`assets/story.js`). The two drawings in `img/story-malua-*.webp` are ink on a clear ground, so the paper color can change.
- `img/ink-*.webp` (page banners) and `img/frieze.webp` (painted covers) come from the Ain-i-Akbari of 1873 and the History of Bengali Language and Literature of 1911.

## Before you commit

If you changed anything in `assets/`, run `tools/stamp.sh`. It adds a fresh code to the style and script links, so visitors' browsers never mix an old saved style with a new page. Keep the whole site under GitHub Pages' 1 GB limit (`du -sb --exclude=.git .`).

## Design and shared parts

- `assets/site.css` holds the design: color tokens at the top (light and dark), then header, home, components, pages, footer and motion.
- `assets/ui.js` runs the phone menu, the About menu, the progress bar, back to top and the scroll animations. The site works without it, and the "Turn off animations" button in the footer. Motion plays on every computer, whatever its system setting, until a visitor presses that button.
- There is no build step, so the header and footer are repeated in every page. When you change one, change it in all of them.
- The home page's book shelf and its counts are written in `index.html`. Update them when books are added.

## A page for every book, district and place

`book/`, `district/` and `place/` hold one page each for the 44 books, 18 districts and 379 places, so that search engines and shared links can tell them apart. Do not edit them by hand: `tools/stamp.sh` runs `tools/build-pages.js`, which copies `book.html`, `district.html` or `village.html`, gives each copy its own title, description and preview picture, and rewrites `sitemap.xml`. The page names come from the `addresses` lines in `assets/site.js`. Changing them breaks links people have saved. Old addresses such as `district?id=khulna` still work and move to the new ones. After adding a book or district, run `node tools/build-share.js` (needs Playwright) for its preview picture in `img/share/`.

`bangla.html` is a short welcome page written in Bengali, not machine-translated by the language menu. Its text was approved on 23 December 2026; have a fluent reader check any change.
