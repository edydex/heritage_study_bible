"""Rebuild only the Spanish BES reading edition, from pinned eBible USFM."""
import hashlib
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public/data"
ARCHIVE = ROOT / "scripts/bible-sources/spabes_usfm.zip"
EDITION = "La Biblia en Español Sencillo 2026"
SOURCE = "https://ebible.org/Scriptures/spabes_usfm.zip"
SHA256 = "f1a1cc59a68d5cbb81b1eacc1512edcaacc3ad081c44cb4e463e02c2ef0d88c8"
# SHA-256 of spabes_vpl.txt (UTF-8 without BOM, LF, one final newline).
VPL_SHA256 = "bf8b20be57783c1668a26cf1677e456599b6a3cde69b4908df35471bc30aae46"
VPL_CODES = dict(zip("SNG EZK JOL NAM MRK JHN PHP JAS 1JN 2JN 3JN".split(),
                     "SOL EZE JOE NAH MAR JOH PHI JAM 1JO 2JO 3JO".split()))
CODES = """GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST
JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL
MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS
1PE 2PE 1JN 2JN 3JN JUD REV""".split()


def check(condition, message):
    if not condition:
        raise ValueError(message)


def plain(text):
    # The publisher's Strong's tags are not reviewed Heritage links.
    text = re.sub(r'\\(\+?w) ([^|\\]+)\|strong="[^"]+"\\\1\*', r'\2', text)
    text = text.replace(r"\qs ", "").replace(r"\qs*", "").strip()
    check("\\" not in text and "|" not in text, f"Unexpected markup near {text[:40]}")
    return text


def read_book(usfm, code, reference, names, titles, layout, vpl):
    name = reference["name"]
    chapters = []
    flow = label = title = None
    for line in usfm.splitlines():
        marker, _, value = line.strip().partition(" ")
        if marker == r"\id":
            check(value.split()[0] == code, f"Unexpected book order at {code}")
        elif marker == r"\toc2":
            names[name] = value
        elif marker in (r"\h", r"\toc1", r"\mt1"):
            continue
        elif marker == r"\c":
            check(not (flow or label or title), f"Unused layout before {code} {value}")
            chapter = int(value)
            verses = []
            chapters.append({"number": chapter, "verses": verses})
        elif marker == r"\d":
            check(code == "PSA" and not verses and not title, "Unexpected title")
            title = plain(value)
            titles[str(chapter)] = {"text": title, "remove": [{"number": 1, "text": title + " "}]}
        elif marker in (r"\qa", r"\sp"):
            label = plain(value)
        elif marker in (r"\p", r"\q1", r"\q2"):
            if not value:
                flow = marker
                continue
            # A continuation of the same verse. VPL includes the speaker in
            # two of these lines. Keep speaker names outside the verse text.
            continuation = plain(value)
            previous = verses[-1]
            offset = len((previous["text"] + " ").encode("utf-16-le")) // 2
            previous["text"] += " " + continuation
            layout.setdefault(key, {}).setdefault("lines", []).append(
                {"offset": offset, **({"label": label} if label else {})})
            vpl[-1] += " " + ((label + " ") if label else "") + continuation
            label = None
        elif marker == r"\v":
            number, _, body = value.partition(" ")
            number = int(number)
            key = f"{name}.{chapter}.{number}"
            text = (title + " " if title else "") + plain(body)
            check(text and (text != "***" or key == "1 Samuel.13.1"), f"Check text at {key}")
            verses.append({"number": number, "text": text})
            vpl.append(f"{VPL_CODES.get(code, code)} {chapter}:{number} {text}")
            meta = {}
            if flow == r"\p" and number > 1:
                meta["breakBefore"] = True
            if flow == r"\q1":
                meta["poetry"] = True
                meta["poetryIndent"] = 1
                if number > 1:
                    meta["lineBefore"] = True
            if label:
                meta["label"] = label
            if meta:
                layout[key] = meta
            flow = label = title = None
        else:
            raise ValueError(f"Unexpected marker in {name}: {marker!r}")

    def grid(rows):
        return [(row["number"], [v["number"] for v in row["verses"]]) for row in rows]

    check(grid(chapters) == grid(reference["chapters"]), f"Reference mismatch in {name}")
    return {"name": name, "chapters": chapters}


def compact(data):
    return json.dumps(data, ensure_ascii=False, separators=(",", ":"))


def pretty(data):
    return json.dumps(data, ensure_ascii=False, indent=2) + "\n"


def main():
    check(hashlib.sha256(ARCHIVE.read_bytes()).hexdigest() == SHA256, "Unexpected BES source revision")
    folder = DATA / "translations"
    references = json.loads((folder / "KJV.json").read_text(encoding="utf-8"))["books"]
    names, titles, layout, vpl = {}, {}, {}, []
    with ZipFile(ARCHIVE) as archive:
        files = sorted(f for f in archive.namelist() if f.endswith(".usfm"))
        check(len(files) == len(references) == len(CODES) == 66, "Incomplete Bible")
        books = [read_book(archive.read(f).decode("utf-8-sig"), code, ref, names, titles, layout, vpl)
                 for f, code, ref in zip(files, CODES, references)]
    check(len(names) == 66 and len(titles) == 116 and len(vpl) == 31102, "Incomplete BES metadata")
    check(hashlib.sha256(("\n".join(vpl) + "\n").encode()).hexdigest() == VPL_SHA256,
          "BES wording differs from the independent eBible verse-per-line export")
    meta = {"translation": "BES", "name": EDITION}
    index = []
    out = folder / "BES"
    out.mkdir(exist_ok=True)
    for book in books:
        name = book["name"]
        filename = name.lower().replace(" ", "-") + ".json"
        index.append({"name": name, "chapters": len(book["chapters"]), "file": filename})
        (out / filename).write_text(compact(book), encoding="utf-8")
    (out / "index.json").write_text(compact({**meta, "books": index}), encoding="utf-8")
    (folder / "BES.json").write_text(compact({**meta, "books": books}), encoding="utf-8")
    source = {"format": "USFM", "provider": "eBible.org", "edition": EDITION,
              "date": "2026-12-07", "url": SOURCE, "archiveSha256": SHA256}
    (DATA / "verse-layout/BES.json").write_text(compact({
        "schemaVersion": 1, "translation": "BES", "source": source, "verses": layout
    }) + "\n", encoding="utf-8")
    app = ROOT / "src/data"
    (app / "spanishBookNames.js").write_text(
        "// Generated from the BES USFM table of contents by scripts/import-bes.py.\n"
        "export const spanishBookNames = " + pretty(names), encoding="utf-8")
    localized = app / "psalm-superscriptions-localized.json"
    superscriptions = json.loads(localized.read_text(encoding="utf-8"))
    superscriptions["BES"] = titles
    localized.write_text(pretty(superscriptions), encoding="utf-8")
    print(f"BES: {len(books)} books, {len(vpl)} references, {len(titles)} Psalm headings, VPL verified.")


if __name__ == "__main__":
    main()
