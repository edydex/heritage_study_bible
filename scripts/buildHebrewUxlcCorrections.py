#!/usr/bin/env python3
"""Build the UXLC corrections applied to OSHB's WLC 4.20 words.

UXLC (Unicode/XML Leningrad Codex, tanach.us) continues the Westminster
Leningrad Codex transcription and corrects it against images of the
manuscript. The app keeps Open Scriptures Hebrew Bible (OSHB) words, ids,
lemmas and morphology, and replaces a word's written text with the UXLC text
where they differ in substance. Encoding conventions stay as OSHB has them.

    python3 scripts/buildHebrewUxlcCorrections.py --oshb /path/to/morphhb --uxlc /path/to/UXLC/Books

Policy (also recorded in the output):
- apply: accents, vowels, maqqef, consonants (written text only);
- keep OSHB: combining grapheme joiner and zero-width joiner placement, the
  space before paseq, verses with two accent systems (Exod 20 and Deut 5
  Decalogue; OSHB keeps one and lists the other as alternatives), and verses
  whose word division differs between the two texts;
- qere (read-aloud) readings are not changed; their differences are listed.
"""
import argparse, collections, hashlib, json, re, subprocess, xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'scripts/original-languages/hebrew-uxlc-corrections.json'
REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
NS = '{http://www.bibletechnologies.net/2003/OSIS/namespace}'
CODES = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal'.split()
UXLC_FILES = 'Genesis Exodus Leviticus Numbers Deuteronomy Joshua Judges Ruth Samuel_1 Samuel_2 Kings_1 Kings_2 Chronicles_1 Chronicles_2 Ezra Nehemiah Esther Job Psalms Proverbs Ecclesiastes Song_of_Songs Isaiah Jeremiah Lamentations Ezekiel Daniel Hosea Joel Amos Obadiah Jonah Micah Nahum Habakkuk Zephaniah Haggai Zechariah Malachi'.split()
DECALOGUE = {('Exod', 20, v) for v in range(1, 18)} | {('Deut', 5, v) for v in range(6, 22)}
MARK = re.compile('[֑-ֽ֯׀׃ׅׄ]')
VOWEL = re.compile('[ְ-ׇּֿׁׂ]')
sha = lambda data: hashlib.sha256(data).hexdigest()


def full(el, skip=('x',)):
    """All text of an element, including nested large/small/suspended letters, minus note markers."""
    out = el.text or ''
    for child in el:
        if child.tag.removeprefix(NS) not in skip:
            out += full(child, skip)
        out += child.tail or ''
    return out


def oshb_units(verse):
    units = []
    for child in verse:
        tag = child.tag.removeprefix(NS)
        if tag == 'w':
            units.append({'id': child.get('id'), 'text': full(child).replace('/', ''), 'qere': []})
        elif tag == 'seg' and units and child.get('type') in ('x-maqqef', 'x-sof-pasuq', 'x-paseq', 'x-reversednun'):
            units[-1]['text'] += child.text or ''
        elif tag == 'note' and units and child.get('type') == 'variant':
            for reading in child.findall(f'{NS}rdg'):
                if reading.get('type') == 'x-qere':
                    units[-1]['qere'].append(' '.join(full(w).replace('/', '') for w in reading.findall(f'{NS}w')))
        elif tag == 'note' and units and child.get('type') == 'alternative':
            units[-1]['alternative'] = True
    return units


def uxlc_units(verse):
    units = []
    for child in verse:
        if child.tag in ('w', 'k'):
            units.append({'text': full(child), 'qere': []})
        elif child.tag == 'q' and units:
            units[-1]['qere'].append(full(child))
        elif child.tag == 'reversednun' and units:
            units[-1]['text'] += '׆'
    return units


def norm(text):
    """Keep OSHB's encoding conventions (CGJ/ZWJ placement, no space before paseq)."""
    return text.replace('͏', '').replace('‍', '').replace(' ׀', '׀')


def norm_qere(readings):
    return ' '.join(norm(r).rstrip('׃').rstrip('־') for r in readings)


def classify(a, b):
    if a.replace('־', '') == b.replace('־', ''): return 'maqqef'
    na, nb = MARK.sub('', a), MARK.sub('', b)
    if na == nb: return 'accents'
    if VOWEL.sub('', na) == VOWEL.sub('', nb): return 'vowels'
    if VOWEL.sub('', na).replace('־', '') == VOWEL.sub('', nb).replace('־', ''): return 'vowels+maqqef'
    return 'consonants'


def header_value(header, tag):
    el = header.find(f'.//{tag}')
    return (el.text or '').strip() if el is not None else ''


def build(oshb, uxlc):
    if subprocess.check_output(['git', '-C', str(oshb), 'rev-parse', 'HEAD'], text=True).strip() != REVISION:
        raise ValueError('OSHB revision differs from the pinned source')
    header = ET.parse(uxlc / 'TanachHeader.xml').getroot()
    files = {f'wlc/{code}.xml': sha((oshb / f'wlc/{code}.xml').read_bytes()) for code in CODES}
    files.update({f'UXLC/{name}.xml': sha((uxlc / f'{name}.xml').read_bytes()) for name in UXLC_FILES + ['TanachHeader']})
    corrections, kept, qere = [], [], []
    counts = collections.Counter()
    for code, name in zip(CODES, UXLC_FILES):
        uverses = {}
        for c in ET.parse(uxlc / f'{name}.xml').getroot().iter('c'):
            for v in c.iter('v'):
                uverses[f"{code}.{c.get('n')}.{v.get('n')}"] = uxlc_units(v)
        for verse in ET.parse(oshb / f'wlc/{code}.xml').iter(f'{NS}verse'):
            ref = verse.get('osisID')
            if not ref: continue
            o, u = oshb_units(verse), uverses.pop(ref, None)
            _, chapter, number = ref.split('.')
            if (code, int(chapter), int(number)) in DECALOGUE or any(unit.get('alternative') for unit in o):
                kept.append({'ref': ref, 'reason': 'two accent systems; OSHB keeps one and lists the other as alternatives'}); continue
            if u is None or len(o) != len(u):
                kept.append({'ref': ref, 'reason': f'word division differs (OSHB {len(o)} words, UXLC {len(u) if u else 0})'}); continue
            for a, b in zip(o, u):
                new = norm(b['text'])
                if a['qere']:
                    # UXLC moves trailing sof pasuq, paseq or maqqef to the qere; keep OSHB's punctuation on the written word.
                    trailing = re.search('[׃׀־ ]*$', a['text']).group()
                    new = new.rstrip('׃׀־ ') + trailing
                if new != a['text']:
                    kind = classify(a['text'], new); counts[kind] += 1
                    corrections.append({'id': a['id'], 'ref': ref, 'kind': kind, 'wlc': a['text'], 'uxlc': new})
                if norm_qere(a['qere']) != norm_qere(b['qere']):
                    qere.append({'id': a['id'], 'ref': ref, 'wlc': a['qere'], 'uxlc': [norm(r) for r in b['qere']]})
        if uverses: raise ValueError(f'UXLC verses missing from OSHB: {sorted(uverses)[:5]}')
    payload = {
        'schemaVersion': 1,
        'description': 'Written-text corrections from UXLC applied to Open Scriptures Hebrew Bible (WLC 4.20) words by id. Lemmas, morphology and word ids stay OSHB.',
        'uxlc': {'name': 'Unicode/XML Leningrad Codex', 'version': header_value(header, 'version'), 'build': header_value(header, 'build'),
                 'date': header_value(header, 'date'), 'url': 'https://tanach.us', 'license': 'All biblical Hebrew text, in any format, may be viewed or copied without restriction (tanach.us License page).',
                 'citation': f"Unicode/XML Leningrad Codex: {header_value(header, 'version')} ({header_value(header, 'build')}), Tanach.us Inc., West Redding, CT, USA.",
                 'notWlc': 'tanach.us asks that the UXLC text not be represented as the Westminster Leningrad Codex.'},
        'oshb': {'revision': REVISION, 'url': f'https://github.com/openscriptures/morphhb/tree/{REVISION}/wlc'},
        'policy': {'applied': ['accents', 'vowels', 'maqqef', 'consonants'],
                   'keptAsOshb': ['combining grapheme joiner and zero-width joiner placement', 'no space before paseq',
                                  'verses with two accent systems (Decalogue)', 'verses whose word division differs'],
                   'qere': 'not changed; differences are listed under qereDifferences for review'},
        'sourceFiles': files,
        'counts': {'corrections': len(corrections), **dict(sorted(counts.items())), 'keptVerses': len(kept), 'qereDifferences': len(qere)},
        'corrections': corrections, 'keptVerses': kept, 'qereDifferences': qere,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(json.dumps(payload['counts'], ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--oshb', required=True, type=Path)
    parser.add_argument('--uxlc', required=True, type=Path, help='The UXLC Books directory (with TanachHeader.xml)')
    args = parser.parse_args()
    build(args.oshb, args.uxlc)
