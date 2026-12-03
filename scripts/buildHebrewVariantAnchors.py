#!/usr/bin/env python3
"""Map reviewed variant word IDs to the exact installed reader text.

Run from the repository with --oshb pointed at the pinned morphhb checkout.
The generated sidecar contains coordinates only. It does not rewrite the
Hebrew corpus, concordance, or reviewed readings.
"""
import argparse
import json
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

import generateHebrewOriginal as hebrew

ROOT = Path(__file__).resolve().parents[1]
CORPUS = ROOT / 'public/data/original-languages/hebrew'
REVIEWED = ROOT / 'scripts/original-languages/hebrew-variants.json'
SIDECAR = ROOT / 'src/data/hebrewVariantAnchors.json'
PUNCTUATION = '־׀׃׆'
SPLITS = {'Ps.13.6': 6, 'Isa.63.19': 9}


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def referenced_ids(variants):
    ids = set()
    for variant in variants:
        ids.update(variant.get('wordIds', []))
        for entry in [variant, *variant['readings']]:
            ids.update(entry[key] for key in ('afterWordId', 'beforeWordId') if entry.get(key))
        example = variant.get('example', {})
        ids.update(example[key] for key in ('firstWordId', 'lastWordId') if example.get(key))
    return ids


def checked_source(oshb, index):
    revision = subprocess.check_output(['git', '-C', str(oshb), 'rev-parse', 'HEAD'], text=True).strip()
    if revision != hebrew.REVISION or revision != index['source']['revision']:
        raise ValueError('Expected the installed OSHB source revision: ' + hebrew.REVISION)
    for relative, digest in index['source']['files'].items():
        if hebrew.sha((oshb / relative).read_bytes()) != digest:
            raise ValueError('OSHB source does not match the installed corpus: ' + relative)

    verses, positions = {}, {}
    for code in hebrew.CODES:
        for verse in ET.parse(oshb / f'wlc/{code}.xml').findall(f'.//{hebrew.NS}verse'):
            reference = verse.get('osisID')
            if not reference:
                continue
            units = hebrew.source_units(verse)
            verses[reference] = units
            for unit in units:
                word_id = unit['id']
                if not word_id or word_id in positions:
                    raise ValueError(f'Missing or duplicate written word ID at {reference}: {word_id}')
                positions[word_id] = len(positions)

    corrections = read_json(hebrew.CORRECTIONS)
    if hebrew.sha(hebrew.CORRECTIONS.read_bytes()) != index['source']['textCorrections']['sha256']:
        raise ValueError('UXLC corrections do not match the installed corpus')
    hebrew.apply_corrections(verses, corrections)
    return verses, positions


def units_for(reference, verses):
    if reference[-1] in 'ab':
        split_at = SPLITS[reference[:-1]]
        units = verses[reference[:-1]]
        return units[:split_at] if reference.endswith('a') else units[split_at:]
    return verses[reference]


def build(oshb):
    index = read_json(CORPUS / 'index.json')
    concordance = read_json(CORPUS.parent / 'hebrew-concordance.json')
    if concordance['revision'] != index['source']['revision']:
        raise ValueError('Hebrew corpus and concordance disagree on the OSHB revision')
    reviewed = referenced_ids(read_json(REVIEWED)['variants'])
    verses, positions = checked_source(oshb, index)
    concordance_by_book = {book['name']: book['verses'] for book in concordance['books']}
    anchors = {}
    for meta in index['books']:
        path = CORPUS / meta['file']
        if hebrew.sha(path.read_bytes()) != meta['sha256']:
            raise ValueError(f'Hebrew corpus shard does not match the index: {path.name}')
        book = read_json(path)['books'][0]
        concordance_verses = concordance_by_book[book['name']]
        for chapter in book['chapters']:
            rows = chapter['verses']
            if chapter.get('superscription'):
                rows = [{'number': 0, **chapter['superscription']}, *rows]
            for row in rows:
                reference = f"{chapter['number']}:{row['number']}"
                entry = concordance_verses[reference]
                units = [unit for ref in row['sourceRefs'] for unit in units_for(ref, verses)]
                if (row['text'] != entry['text'] or row['sourceRefs'] != entry['sourceRefs']
                        or len(units) != len(entry['words'])
                        or row['text'] != hebrew.render([(None, units)])['text']):
                    raise ValueError(f"Hebrew corpus, source and concordance differ at {book['name']} {reference}")
                for unit, (start, unit_end, _) in zip(units, entry['words'], strict=True):
                    word_id = unit['id']
                    if word_id not in reviewed:
                        continue
                    if row['text'][start:unit_end] != unit['text'] or word_id in anchors:
                        raise ValueError(f"Inconsistent offset or duplicate display of {word_id} at {book['name']} {reference}")
                    if len(row['text'].encode('utf-16-le')) != 2 * len(row['text']):
                        raise ValueError(f"Review UTF-16 offsets at {book['name']} {reference}")
                    anchors[word_id] = {
                        'book': book['name'], 'chapter': chapter['number'], 'verse': row['number'],
                        'start': start, 'end': start + len(unit['text'].rstrip(PUNCTUATION)),
                        'unitEnd': unit_end, 'wordIndex': positions[word_id],
                    }

    missing = sorted(reviewed - anchors.keys())
    if missing:
        raise ValueError('Reviewed IDs missing from the installed Hebrew: ' + ', '.join(missing))
    missing = sorted(reviewed - anchors.keys())
    if missing:
        raise ValueError('Reviewed IDs missing from the installed Hebrew: ' + ', '.join(missing))
    SIDECAR.write_text(json.dumps(anchors, ensure_ascii=False, sort_keys=True, separators=(',', ':')) + '\n', encoding='utf-8')
    print(f'Verified {len(anchors)}/{len(reviewed)} reviewed word IDs against the installed Hebrew and concordance.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--oshb', type=Path, required=True)
    build(parser.parse_args().oshb)
