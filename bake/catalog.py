"""python3 bake/catalog.py: Project Gutenberg's catalogue as assets/catalog.json, one line for each text, in the order of the shelves.

It reads raw/pg_catalog.csv, from https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv, and writes raw/cjk.txt, the
characters that the East Asian font needs (pyftsubset is in fonttools):

    pyftsubset NotoSerifSC.ttf --text-file=raw/cjk.txt --drop-tables+=vhea,vmtx --output-file=assets/fonts/NotoSerifSC-subset.ttf
"""

import csv
import json
import os
import re

P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
CLASSES = {
    "A": "General Works",
    "B": "Philosophy & Religion",
    "C": "History & Biography",
    "D": "World History",
    "DA": "Britain",
    "DC": "France",
    "DD": "Germany",
    "DG": "Italy",
    "DS": "Asia",
    "DT": "Africa",
    "E": "America",
    "F": "The Americas",
    "G": "Geography & Travel",
    "GR": "Folklore",
    "GV": "Sports & Games",
    "H": "Society",
    "J": "Politics",
    "K": "Law",
    "L": "Education",
    "M": "Music",
    "N": "Fine Arts",
    "NA": "Architecture",
    "P": "Language",
    "PA": "Greek & Latin",
    "PC": "Romance Languages",
    "PE": "English Language",
    "PG": "Slavic Literature",
    "PH": "Finnish & Hungarian",
    "PJ": "Oriental Literature",
    "PL": "East Asian Literature",
    "PN": "Literature & Journals",
    "PQ": "Romance Literature",
    "PR": "English Literature",
    "PS": "American Literature",
    "PT": "Germanic Literature",
    "PZ": "Fiction & Juvenile",
    "Q": "Science",
    "QB": "Astronomy",
    "QH": "Natural History",
    "QK": "Botany",
    "QL": "Zoology",
    "R": "Medicine",
    "S": "Agriculture",
    "T": "Technology",
    "TX": "Domestic Arts",
    "U": "Military Science",
    "V": "Naval Science",
    "Z": "Books & Libraries",
}


def name(c):
    return CLASSES.get(c) or CLASSES.get(c[:1]) or "General Works"


def short(t):
    t = re.sub(r"\s+", " ", t.split("\n")[0].replace("$b", " ")).strip()
    if len(t) > 30:
        t = re.sub(
            r"\s*[,;:]?\s*(vol(ume|\.)|part|no\.|number|tome|band)\s*\.?\s*([0-9ivxlc]+)\b.*$", "", t, flags=re.I
        )
    for cut in (" : ", "; ", ": ", " — ", " - ", " (", ", or ", ", Or ", ". "):
        if len(t) > 52 and cut in t and t.index(cut) > 8:
            t = t[: t.index(cut)]
    if len(t) > 84:
        t = t[:84].rsplit(" ", 1)[0]
    return t.strip(" ,;:.[]\"'“”-—/") or "Untitled"


def volume(t):
    m = re.search(r"\b(?:vol(?:ume|\.)|part|tome|band|book)\s*\.?\s*([0-9]{1,3}|[ivxlc]{1,7})\b", t, flags=re.I)
    return m.group(1).upper() if m else ""


def author(a):
    a = re.sub(r"\[[^\]]*\]", "", a.split(";")[0])
    a = re.sub(r"\([^)]*\)", "", a)
    p = [x.strip() for x in a.split(",")]
    p = [x for x in p if x and not re.search(r"\d{3,4}|BCE|active|century|^Sir$|^Mrs|^graf|^Baron|^Saint|^Lord", x)]
    return (p[0][:26] if p else "", (p[1] + " " + p[0] if len(p) > 1 else p[0] if p else "")[:44])


out = []
for r in csv.DictReader(open(f"{P}/raw/pg_catalog.csv", encoding="utf-8")):
    if r["Type"] != "Text":
        continue
    c = re.match(r"[A-Z]{1,3}", r["LoCC"].split(";")[0].strip())
    c = c.group(0) if c else "A"
    s, full = author(r["Authors"])
    out.append(
        (
            c,
            s.lower(),
            short(r["Title"]),
            volume(r["Title"]),
            s,
            full,
            int(r["Text#"]),
            r["Language"].split(";")[0],
            int(r["Issued"][:4]),
        )
    )
out.sort(
    key=lambda x: (x[0][:1], x[0], x[1], re.sub(r"\W+", "", x[2].lower()), int(x[3]) if x[3].isdigit() else 0, x[6])
)
cls = sorted({x[0] for x in out})
langs = sorted({x[7] for x in out})
full = sorted({x[5] for x in out})
fi = {v: i for i, v in enumerate(full)}
sur = {}
for x in out:
    sur[x[5]] = x[4]
d = {
    "classes": [[c, name(c)] for c in cls],
    "langs": langs,
    "authors": full,
    "surnames": [sur[f] for f in full],
    "titles": [x[2] for x in out],
    "volume": {i: x[3] for i, x in enumerate(out) if x[3]},
    "cls": [cls.index(x[0]) for x in out],
    "author": [fi[x[5]] for x in out],
    "id": [x[6] for x in out],
    "lang": [langs.index(x[7]) for x in out],
    "year": [x[8] for x in out],
}
os.makedirs(f"{P}/assets", exist_ok=True)
json.dump(d, open(f"{P}/assets/catalog.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
cjk = {ch for x in out for ch in x[2] + x[4] + x[5] if ord(ch) > 0x2E80}
open(f"{P}/raw/cjk.txt", "w", encoding="utf-8").write("".join(sorted(cjk)))
print(f"{len(out)} books by {len(full)} authors in {len(langs)} languages, {len(cjk)} East Asian characters")
