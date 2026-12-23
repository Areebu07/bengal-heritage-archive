#!/usr/bin/env python3
"""Turn tools/places.txt into assets/places.js for the place-name finder.

Usage: python3 tools/build-places.py <folder with one .txt per PDF, pages split by form feeds>

Every name is looked up in the page text of its book, so each one links to the page where the book describes it.
A name that cannot be found is reported and left out.
"""
import difflib, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEXT = pathlib.Path(sys.argv[1])
site = (ROOT / "assets/site.js").read_text()
FILES = json.JSONDecoder().raw_decode(site[site.index('{"daccaallen00alle":[["PDF"'):])[0]


def key(s):
    return re.sub(r"[^a-z]", "", s.lower().replace("&", "a").replace("4", "a"))


def pages(book, start, part=None):
    part = part or (len(FILES[book]) if book in ("dli.ministry.07917", "dli.ministry.07413") else 1)
    text = (TEXT / (pathlib.Path(FILES[book][part - 1][1]).stem + ".txt")).read_text().split("\f")
    return part, [(n, t) for n, t in enumerate(text, 1) if start <= n < start + 75]


def find(name, text):
    """Best page where a line starts with the name: exact headword first, then close spellings, then anywhere."""
    want, best = key(name), (0, 0, "")
    for n, t in text:
        for line in t.split("\n"):
            head = key(line[: len(name) + 6])
            if not head:
                continue
            score = 3 if head.startswith(want) else 2 * difflib.SequenceMatcher(None, want, head[: len(want)]).ratio()
            if re.match(r"\W*[A-Z]", line) and re.search(r"[\u2014\u2013.:-]", line[len(name) - 2: len(name) + 8]):
                score += 0.6
            if line.isupper():
                score -= 1.5
            if score > best[0] + 0.01:
                best = (score, n, line[:60])
    return best


out, district, book = [], None, None
for line in (ROOT / "tools/places.txt").read_text().split("\n"):
    if not line.strip() or line.startswith("#"):
        continue
    if line.startswith("@"):
        district, book, start, *given = line[1:].split()
        part, text = pages(book, int(start), int(given[0]) if given else None)
        continue
    old, other, today, page = (line.split("|") + ["", "", ""])[:4]
    score, n, seen = find(old, text)
    if page:
        n = int(page)
    elif score < 1.6:
        print("NOT FOUND", district, old, round(score, 2), n, seen)
        continue
    if "-v" in sys.argv:
        print(f"{district:12}{old:20}{n:4} {score:.2f} {'(set)' if page else seen}")
    out.append([old, [o.strip() for o in other.split(",") if o.strip() and o.strip() != old], today, district if district != "-" else "", book, part, n])

js = "// Made by tools/build-places.py from tools/places.txt: [name in the book, other spellings, today's district, old district's page, book, part, page]\n"
(ROOT / "assets/places.js").write_text(js + "window.PLACE_NAMES = [\n" + ",\n".join(json.dumps(o, ensure_ascii=False) for o in out) + "\n];\n")
print(len(out), "places")
