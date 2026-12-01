#!/usr/bin/env python3
"""Extract the Berean Standard Bible footnotes and the Hebrew variant first pass.

The BSB is public domain. Source: eBible.org's USFM edition (engbsb_usfm.zip). The script reads
the zip directly and places every footnote in the app's BSB verse text.

    python3 -I scripts/original-languages/extract-bsb-footnotes.py ZIP

Writes:
  public/data/translations/BSB-footnotes/<book>.json   every footnote, with the character offset
                                                       in the app's BSB verse after which it stands
  scripts/original-languages/hebrew-variants-first-pass.json
                                                       one entry per Old Testament verse whose BSB note
                                                       cites the Dead Sea Scrolls, the Septuagint or the
                                                       Samaritan Pentateuch, plus the pilot's reviewed places
"""
import hashlib
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BSB_DIR = ROOT / 'public/data/translations/BSB'
OUT_DIR = ROOT / 'public/data/translations/BSB-footnotes'
FIRST_PASS = ROOT / 'scripts/original-languages/hebrew-variants-first-pass.json'
LAYER = ROOT / 'scripts/original-languages/hebrew-variants.json'
SOURCE_URL = 'https://ebible.org/Scriptures/engbsb_usfm.zip'

MARK = '\ue000'
TITLE = re.compile(r'^\\d\b')
SKIP = re.compile(r'^\\(id|h|toc\d|mt\d|ms\d|mr|s\d|r|qa)\b')
PARA = re.compile(r'\\(p|m|q\d|li\d|pmo|pc|qr|b|nb|pi\d?|mi)\b\s*')
NOTE = re.compile(r'\\f \+ \\fr ([^\\]*)\\ft (.*?)\\f\*', re.S)
OT_LAST = 40  # eBible file numbers 02..40 are the Old Testament


def clean_words(s):
    s = re.sub(r'\\w ([^|\\]*)\|[^\\]*\\w\*', r'\1', s)
    s = re.sub(r'\\w ([^\\]*)\\w\*', r'\1', s)
    return re.sub(r'\\it\*?', '', s)


def parse_book(text):
    verses, titles = {}, {}
    ch = None
    cur = None
    for raw in text.split('\n'):
        line = raw.rstrip()
        if not line:
            continue
        m = re.match(r'^\\c (\d+)', line)
        if m:
            ch, cur = int(m.group(1)), None
            continue
        if TITLE.match(line):
            for fm in NOTE.finditer(line):
                titles.setdefault(ch, []).append(
                    {'fr': fm.group(1).strip(), 'text': re.sub(r'\s+', ' ', fm.group(2)).strip()})
            continue
        if SKIP.match(line):
            if NOTE.search(line):
                raise SystemExit(f'footnote in a heading line: {line[:80]}')
            continue
        line = PARA.sub(' ', line)
        parts = re.split(r'\\v (\d+)\s*', line)
        for i, part in enumerate(parts):
            if i % 2 == 1:
                cur = verses.setdefault((ch, int(part)), {'raw': '', 'notes': []})
                continue
            if cur is None:
                continue
            seg = NOTE.sub(lambda fm: cur['notes'].append(
                {'fr': fm.group(1).strip(), 'text': re.sub(r'\s+', ' ', fm.group(2)).strip()}) or MARK,
                clean_words(part))
            cur['raw'] += seg + ' '
    for v in verses.values():
        t = re.sub(r'\s+', ' ', v.pop('raw')).strip()
        t = re.sub(r' *' + MARK + r' *(?=[—)\].,;:!?”’' + MARK + r']|$)', MARK, t)
        t = re.sub(r' *' + MARK, MARK, t)
        offs, clean = [], ''
        for c in t:
            if c == MARK:
                offs.append(len(clean))
            else:
                clean += c
        assert len(offs) == len(v['notes'])
        for n, o in zip(v['notes'], offs):
            n['usfmOffset'] = o
            n['context'] = clean[max(0, o - 40):o]
        v['text'] = clean
    return verses, titles


def anchor_word(text, offset):
    words = re.findall(r"\w(?:[\w’'-]*\w)?", text[:offset])
    return words[-1] if words else ''


# ------------------------------------------------------------------ witnesses in a note
WIT = [
    ('Q', r'\bDSS\b|Dead Sea Scrolls?'),
    ('G', r'\bLXX\b|Septuagint'),
    ('S', r'\bSP\b|Samaritan'),
]
OTHER = [('Syriac', r'Syriac'), ('Vulgate', r'Vulgate'), ('Targum', r'Targum'), ('Old Latin', r'Old Latin'),
         ('Arabic', r'Arabic'), ('Hebrew manuscripts', r'(?:Hebrew|MT) manuscripts?|alternate MT reading')]
QUAL = (r'(?:(?:Most|Some|Many|One|Two|Three|A few|a few|several|Several|one|some|many|most|the|The|other|'
        r'Other|late|Late)\s+)*')
WITNESS = (r'(?:DSS|LXX|SP|MT|Hebrew|Syriac|Vulgate|Arabic|Old Latin|Greek|Targums?(?:\s+(?:Yonaton|Onkelos|'
           r'Jonathan))?|Aramaic Targum)(?:\s+(?:manuscripts?|mss))?')
WITNESS_TOKEN = re.compile(r'^(?:(?:[Ss]ee(?: also)?\s+)?' + QUAL + WITNESS + r'|an alternate MT reading|'
                           r'alternate MT reading|Alternate MT reading|and|also)$')
QGS = r'(?:DSS|LXX|SP|Samaritan|Septuagint)'
MT_CONTRAST = re.compile(r'^(?:MT|Hebrew|most Hebrew manuscripts|Most Hebrew manuscripts|most MT manuscripts)\b'
                         r'(?!\s*(?:$|and\b|,))')


def witnesses(text):
    found = [k for k, p in WIT if re.search(p, text)]
    other = [k for k, p in OTHER if re.search(p, text)]
    return found, other


def is_witness_list(seg):
    seg = re.sub(r'\(.*?\)', ' ', seg).strip().rstrip('.')
    if not seg:
        return False
    parts = [p.strip() for p in re.split(r',|\band\b', seg) if p.strip()]
    return all(WITNESS_TOKEN.match(p) for p in parts)


def classify(text):
    """Return (bsbFollows, noteShape), or (None, reason) for notes left out of the first pass.

    bsbFollows: variant (BSB prints a reading its note credits to Q, G or S) | masoretic (BSB prints the
    Hebrew and the note gives another reading) | other (BSB follows a witness outside Q, G and S) |
    unclear (sorted in review).
    """
    q, _ = witnesses(text)
    if not q:
        return None, None
    segs = [s.strip() for s in text.split(';')]
    seg0_full = segs[0]
    seg0 = re.sub(r'\(.*?\)', ' ', seg0_full).strip()
    paren = ' '.join(re.findall(r'\((.*?)\)', seg0_full))
    if re.match(r'^\S+ is (?:a variant of|another name for)\b', seg0):
        return None, 'name form'
    if re.match(r'^Or\b', seg0) and not any(MT_CONTRAST.match(s) for s in segs[1:]) \
            and not any(re.match(r'^' + QUAL + QGS + r'\b', s) for s in segs[1:]):
        # "Or X; see (also) LXX": an alternative sense the witness supports, or a reading; sort in review
        return 'unclear', 'alternative rendering or reading'
    if re.match(r'^That is,', seg0) and not any(MT_CONTRAST.match(x) for x in segs[1:]):
        return None, 'explanation'
    if is_witness_list(seg0):
        unqualified_mt = re.search(r'(?<!Most )(?<!Some )(?<!Many )(?<!One )(?<!Two )(?<!alternate )'
                                   r'(?<!some )(?<!most )(?<!many )(?<!one )\b(?:Hebrew|MT)\b(?! manuscripts?)', seg0)
        if unqualified_mt or re.match(r'^(Most|most) (Hebrew|MT) manuscripts', seg0):
            return 'masoretic', 'listed'
        if witnesses(seg0)[0]:
            return 'variant', 'see' if re.match(r'^[Ss]ee', seg0) else 'listed'
        if witnesses(paren)[0] and any(MT_CONTRAST.match(s) for s in segs[1:]):
            return 'variant', 'see also'
        return 'other', 'listed'
    # a reading after a witness phrase, in any segment: BSB prints the Hebrew and gives the alternative
    for s in segs:
        if re.match(r'^' + QUAL + r'(?:Hebrew manuscripts and |MT manuscripts and )?' + QGS + r'\b', s) \
                and not re.match(r'^[Ss]ee', s):
            return 'masoretic', 'alternative'
    # BSB prints something else, credits Q/G/S before contrasting the Hebrew
    for i, s in enumerate(segs[1:], 1):
        if MT_CONTRAST.match(s) and witnesses(';'.join(segs[:i]))[0]:
            return 'variant', 'contrast'
    if re.search(r'supplied by .*' + QGS, text):
        return 'variant', 'supplied'
    return 'unclear', 'unclear'


def raw_offset(raw, norm_offset):
    """Map an offset in the whitespace-collapsed text to the app's raw text."""
    kept = []
    prev_space = True
    for i, c in enumerate(raw):
        if c.isspace():
            if not prev_space:
                kept.append(i)
            prev_space = True
        else:
            kept.append(i)
            prev_space = False
    if norm_offset <= 0:
        return 0
    return kept[norm_offset - 1] + 1


def main():
    zpath = Path(sys.argv[1])
    sha = hashlib.sha256(zpath.read_bytes()).hexdigest()
    app_index = json.loads((BSB_DIR.parent / 'BSB.json').read_text())['books']
    slugs = {}
    for f in BSB_DIR.glob('*.json'):
        d = json.loads(f.read_text())
        if 'chapters' in d:
            slugs[d['name']] = (f.stem, {(c['number'], v['number']): v['text']
                                         for c in d['chapters'] for v in c['verses']})
    order = [b['name'] for b in app_index]
    z = zipfile.ZipFile(zpath)
    names = sorted(n for n in z.namelist() if n.endswith('.usfm'))
    assert len(names) == len(order) == 66, (len(names), len(order))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stats = {'notes': 0, 'placed': 0, 'movedVerse': 0, 'unplaced': 0, 'titleNotes': 0}
    first_pass = []
    left_out = []
    for fname, book in zip(names, order):
        num = int(Path(fname).name[:2])
        slug, app = slugs[book]
        verses, titles = parse_book(z.read(fname).decode('utf-8-sig'))
        notes = []
        for (ch, vs), v in sorted(verses.items()):
            for n in v['notes']:
                stats['notes'] += 1
                rec = {'chapter': ch, 'verse': vs, 'fr': n['fr'], 'text': n['text']}
                target = app.get((ch, vs), '')
                if re.sub(r'\s+', ' ', target).strip() == v['text']:
                    rec['offset'] = raw_offset(target, n['usfmOffset'])
                    stats['placed'] += 1
                else:
                    placed = False
                    ctx = n['context'][-25:]
                    for dv in (0, -1, 1):
                        raw = app.get((ch, vs + dv), '')
                        t = re.sub(r'\s+', ' ', raw).strip()
                        if ctx and t.count(ctx) == 1:
                            rec['verse'] = vs + dv
                            rec['offset'] = raw_offset(raw, t.index(ctx) + len(ctx))
                            stats['placed' if dv == 0 else 'movedVerse'] += 1
                            placed = True
                            break
                    if not placed:
                        rec['offset'] = None
                        stats['unplaced'] += 1
                if rec['offset'] is not None:
                    rec['anchor'] = anchor_word(app[(ch, rec['verse'])], rec['offset'])
                q, other = witnesses(n['text'])
                if q or other:
                    rec['witnesses'] = q + other
                notes.append(rec)
                if num <= OT_LAST:
                    follows, kind = classify(n['text'])
                    if kind and not follows:
                        left_out.append({'ref': f'{book} {ch}:{rec["verse"]}', 'reason': kind, 'text': n['text']})
                    if follows:
                        first_pass.append({'book': book, 'chapter': ch, 'verse': rec['verse'], 'note': rec,
                                           'bsbFollows': follows, 'noteShape': kind})
        for ch, tn in sorted(titles.items()):
            for n in tn:
                stats['titleNotes'] += 1
                rec = {'chapter': ch, 'verse': 0, 'fr': n['fr'], 'text': n['text'], 'offset': None,
                       'inTitle': True}
                q, other = witnesses(n['text'])
                if q or other:
                    rec['witnesses'] = q + other
                notes.append(rec)
        notes.sort(key=lambda r: (r['chapter'], r['verse'], r['offset'] if r['offset'] is not None else -1))
        out = {
            'schemaVersion': 1,
            'translation': 'BSB',
            'book': book,
            'source': {'url': SOURCE_URL, 'file': Path(fname).name, 'zipSha256': sha,
                       'license': 'public domain (Berean Standard Bible)'},
            'fields': {'offset': "character offset in the app's BSB verse text after which the note stands; "
                                 'null when it could not be placed', 'anchor': 'the word before the note',
                       'fr': "the note's own reference as printed by the BSB",
                       'witnesses': 'textual witnesses the note names: Q (Dead Sea Scrolls), G (Septuagint), '
                                    'S (Samaritan Pentateuch) and others by name',
                       'inTitle': 'the note stands in a psalm title, which the app does not display'},
            'notes': notes,
        }
        (OUT_DIR / f'{slug}.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n')

    # ---------------------------------------------------------------- first pass
    pilot = json.loads(LAYER.read_text())
    pilot_by_ref = {}
    for v in pilot['variants']:
        m = re.match(r'^(.*?) (\d+):(\d+)', v['ref'])
        if m:
            name = {'Psalm': 'Psalms'}.get(m.group(1), m.group(1))
            pilot_by_ref.setdefault((name, int(m.group(2)), int(m.group(3))), []).append(v['id'])
    entries = {}
    for e in first_pass:
        key = (e['book'], e['chapter'], e['verse'])
        ent = entries.setdefault(key, {
            'id': f"{e['book'].lower().replace(' ', '-')}-{e['chapter']}-{e['verse']}",
            'ref': f"{e['book']} {e['chapter']}:{e['verse']}",
            'status': 'bsb-note',
            'bsbNotes': [],
        })
        q, other = witnesses(e['note']['text'])
        ent['bsbNotes'].append({'text': e['note']['text'], 'offset': e['note']['offset'],
                                'anchor': e['note'].get('anchor'), 'bsbFollows': e['bsbFollows'],
                                'witnesses': q, 'otherWitnesses': other})
    for key, ids in pilot_by_ref.items():
        ent = entries.setdefault(key, {'id': f'{key[0].lower().replace(" ", "-")}-{key[1]}-{key[2]}',
                                       'ref': f'{key[0]} {key[1]}:{key[2]}', 'bsbNotes': []})
        ent['status'] = 'reviewed'
        ent['reviewed'] = ids
    for d in pilot.get('dropped', []):
        m = re.match(r'^(.*?) (\d+):(\d+)', d['ref'])
        key = (m.group(1), int(m.group(2)), int(m.group(3)))
        if key in entries and entries[key]['status'] == 'bsb-note':
            entries[key]['status'] = 'dropped'
            entries[key]['dropped'] = d['reason']
    book_order = {b: i for i, b in enumerate(order)}
    ordered = [entries[k] for k in sorted(entries, key=lambda k: (book_order[k[0]], k[1], k[2]))]
    for ent in ordered:
        follows = {n['bsbFollows'] for n in ent['bsbNotes']}
        ent['bsbPrintsVariant'] = 'variant' in follows
    counts = {
        'entries': len(ordered),
        'reviewed': sum(1 for e in ordered if e['status'] == 'reviewed'),
        'dropped in review': sum(1 for e in ordered if e['status'] == 'dropped'),
        'bsb-note only': sum(1 for e in ordered if e['status'] == 'bsb-note'),
        'BSB prints the variant': sum(1 for e in ordered if e['bsbPrintsVariant']),
        'notes': sum(len(e['bsbNotes']) for e in ordered),
        'notes by bsbFollows': {k: sum(1 for e in ordered for n in e['bsbNotes'] if n['bsbFollows'] == k)
                                for k in ('variant', 'masoretic', 'other', 'unclear')},
        'notes left out (name forms, alternative renderings, explanations)': len(left_out),
        'notes naming Q / G / S': {w: sum(1 for e in ordered for n in e['bsbNotes'] if w in n['witnesses'])
                                   for w in 'QGS'},
    }
    fp = {
        'schemaVersion': 1,
        'id': 'hebrew-variants-first-pass',
        'status': 'first pass; not reviewed except where status is reviewed or dropped',
        'description': ('Every Old Testament verse where a Berean Standard Bible footnote names the Dead Sea '
                        'Scrolls (DSS), the Septuagint (LXX) or the Samaritan Pentateuch (SP), plus the '
                        "places reviewed in hebrew-variants.json. A bsb-note entry gets a quiet marker and BSB's note, never a "
                        'toggle; review turns it into a full record in the variant layer.'),
        'source': {'url': SOURCE_URL, 'zipSha256': sha, 'license': 'public domain (Berean Standard Bible)'},
        'fields': {
            'ref': "the app's English verse numbering",
            'status': ('bsb-note (BSB footnote only, not reviewed) | reviewed (see reviewed: record ids in '
                       'hebrew-variants.json) | dropped (a review pack left it out; see dropped)'),
            'bsbNotes[].text': 'the BSB footnote, verbatim (public domain)',
            'bsbNotes[].offset': "character offset in the app's BSB verse text after which BSB prints the note",
            'bsbNotes[].bsbFollows': ('variant (BSB prints the reading of the witnesses its note lists first) | '
                                      'masoretic (BSB prints the Hebrew and notes another reading) | other (BSB '
                                      'follows a witness outside Q, G and S) | unclear (sort in review)'),
            'bsbNotes[].witnesses': 'Q, G, S named anywhere in the note',
            'bsbPrintsVariant': 'any note on the verse has bsbFollows = variant',
        },
        'counts': counts,
        'entries': ordered,
        'leftOut': left_out,
    }
    FIRST_PASS.write_text(json.dumps(fp, ensure_ascii=False, indent=1) + '\n')
    print(json.dumps({'footnotes': stats, 'firstPass': counts}, ensure_ascii=False))


if __name__ == '__main__':
    main()
