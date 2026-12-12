#!/usr/bin/env python3
"""Validate both BES reviews and build only independently accepted N1904 chapter links."""
import argparse
import hashlib
import json
import re
from pathlib import Path

from bes_reviews import read_chapter
from reviewed_link_resources import apply_reviews, compiler, pinned, read, require, sha

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
DATA = ROOT / 'public/data'
ORIGINAL = DATA / 'original-languages'
REVIEWS = HERE / 'reviewed-bes'
REGISTRY = HERE / 'bes-review-status.json'


def slug(name):
    return name.lower().replace(' ', '-')


def dump(value):
    return (json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n').encode()


def target_verses(path, greek):
    corpus = read(path)
    require(corpus['translation'] == 'BES', 'Wrong Spanish edition')
    targets = {}
    for book in corpus['books']:
        name = book['name']
        if name not in greek:
            continue
        shard = DATA / 'translations/BES' / (slug(name) + '.json')
        require(name not in targets and read(shard) == book, f'Unexpected BES shard: {name}')
        targets[name] = {
            f"{chapter['number']}:{verse['number']}": compiler.visible(verse['text'])
            for chapter in book['chapters'] for verse in chapter['verses']
        }
    require(targets.keys() == greek.keys(), 'Missing BES NT book')
    return targets


def accepted_chapters(status, reviews, greek, target):
    require(status['schemaVersion'] == 1 and status['targetId'] == 'BES' and status['sourceId'] == 'N1904',
            'Wrong BES registry')
    passes = {'author': [], 'peer': []}
    chapters = {}
    for item in status['resources']:
        if item['status'] != 'accepted':
            continue
        name, number = item['book'], item['chapter']
        require(name in greek and type(number) is int and number > 0 and f'{number}:1' in target[name],
                'Unknown BES chapter')
        require(number not in chapters.setdefault(name, []), f'Duplicate chapter: {name} {number}')
        chapters[name].append(number)
        stem = f'{slug(name)}-{number}'
        require(item['author']['reviewer'].strip() and item['peer']['reviewer'].strip()
                and item['author']['reviewer'].strip() != item['peer']['reviewer'].strip(),
                f'Independent reviewers required for {stem}')
        for role in passes:
            decision = reviews / role / (stem + '.txt')
            note = decision.with_suffix('.md')
            proof = item[role]
            pinned(decision, proof['sha256'], f'{stem} {role} decisions')
            pinned(note, proof['noteSha256'], f'{stem} {role} notes')
            require(note.read_text(encoding='utf-8').strip(), f'Missing {role} notes for {stem}')
            resource = read_chapter(decision.read_text(encoding='utf-8'), name, number, greek[name], target[name])
            passes[role].append((decision, proof, resource))
    require(chapters, 'No independently accepted chapters')
    return passes, chapters


def addition_ranges(approved, additions):
    # A different pronoun, grammatical expansion or paraphrase is not an addition.
    # Only mark explicitly approved, unlinked words with a textual-variant reason.
    marks = {}
    for _, _, resource in approved:
        for ref, entry in resource['verses'].items():
            key = f"{resource['book']} {ref}"
            if key not in additions:
                continue
            text = entry['targetText']
            spans = [compiler.phrase_range(text, note) for note in entry.get('unmappedTarget', [])
                     if note['reason'].startswith('variant:')]
            expected = additions[key]
            if spans and entry.get('sourceAbsent') and not entry['groups'] and expected == [text]:
                # The complete verse, including punctuation, has no source.
                ranges = [[0, len(text)]]
            else:
                # Match each approved phrase from the reviewed word positions.
                # Punctuation is fine inside a phrase, intervening words are not.
                ranges = []
                pending = sorted(spans, reverse=True)
                for phrase in expected:
                    require(pending, f'Check addition in {key}')
                    start, end = pending.pop()
                    while pending and end < start + len(phrase):
                        left, right = pending.pop()
                        require(not re.search(r'\w', text[end:left]), f'Check addition in {key}')
                        end = right
                    ranges.append([start, end])
                require(not pending, f'Check addition in {key}')
            require(ranges and [text[a:b] for a, b in ranges] == expected, f'Check addition in {key}')
            marks[key] = {'text': text, 'ranges': ranges}
    require(marks.keys() == additions.keys(), 'Unreviewed BES addition')
    return marks


def build(registry=REGISTRY, reviews=REVIEWS):
    require(__debug__, 'Shared word link compiler requires Python assertions')
    target_path = DATA / 'translations/BES.json'
    greek_path = ORIGINAL / 'greek-nt-n1904.json'
    concordance_path = ORIGINAL / 'greek-concordance.json'
    errata = HERE / 'greek-nt-metadata-errata.json'
    pinned(target_path, 'd8386f0fb8394369e0f18fe625ff0c220ea7297c7a9e52160f602f4158d8f390', 'BES 2026')
    pinned(greek_path, '6fd5543a1abdfebf10037a8ed9dfd6b933a34d7ff0ee48e834b86346f4005a55', 'Displayed N1904')
    pinned(concordance_path, '0b5d3d2edfd505b7a97c11749b0a15783af132860b8c5bd94ba6670b7c131da6', 'N1904 concordance')
    source, concordance = read(greek_path), read(concordance_path)
    source_info = source['sources'][0]
    require(source_info['sha256'] == concordance['sourceSha256'], 'N1904 source mismatch')
    pinned(errata, concordance['metadataErrataSha256'], 'N1904 metadata errata')
    greek = compiler.corpus(source)
    target = target_verses(target_path, greek)
    status = read(registry)
    passes, chapters = accepted_chapters(status, reviews, greek, target)
    # Independently enforce complete accounting and cross-verse ownership on both passes.
    for role in ['author', 'peer']:
        books = {name: {'verses': {}, 'unavailable': {}, '_target': target[name]} for name in chapters}
        counts = apply_reviews(books, passes[role], greek, concordance, {})
    provenance = {
        'url': 'https://ebible.org/find/details.php?id=spabes',
        'license': 'Public domain',
        'licenseUrl': 'https://audiobiblia.org/spabes_ab/copyright.htm',
        'attribution': 'La Biblia en Español Sencillo, 2026, Irma Flores, AudioBiblia.org. '
                       'Heritage word links reviewed separately by two coding assistants.',
        'targetSha256': sha(target_path), 'greekSha256': source_info['sha256'],
        'greekCorpusSha256': sha(greek_path), 'greekConcordanceSha256': sha(concordance_path),
        'greekMetadataErrataSha256': sha(errata), 'greekSource': source_info,
    }
    common = {'schemaVersion': 1, 'sourceId': 'N1904', 'targetId': 'BES', 'provenance': provenance}
    manifest = {**common, 'reviewRegistrySha256': sha(registry), 'books': {}, 'counts': counts,
                'reviewedVerseCount': 0, 'reviewedChapterCount': len(passes['peer'])}
    artifacts = {}
    for name, book in books.items():
        verses = book['verses']
        filename = slug(name) + '.json'
        data = dump({**common, 'book': name, 'verses': verses})
        artifacts[filename] = data
        reviewed = len(target[name].keys() & verses.keys())
        manifest['reviewedVerseCount'] += reviewed
        manifest['books'][name] = {
            'file': filename, 'sha256': hashlib.sha256(data).hexdigest(), 'chapters': chapters[name],
            'linkedVerses': sum(bool(verse['groups']) for verse in verses.values()),
            'reviewedTargetVerses': reviewed, 'groups': sum(len(verse['groups']) for verse in verses.values())}
    artifacts['index.json'] = dump(manifest)
    marks = addition_ranges(passes['peer'], status['additions'])
    return {**{ORIGINAL / 'bes-word-links' / k: v for k, v in artifacts.items()},
            ROOT / 'src/data/besReviewedChapters.json': dump(chapters),
            ROOT / 'src/data/besTextAdditions.json': dump(marks)}, manifest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify installed files without writing')
    args = parser.parse_args()
    files, manifest = build()
    for path, data in files.items():
        if args.check:
            require(path.read_bytes() == data, f'Stale BES word links: {path.name}')
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    print(json.dumps({key: manifest[key] for key in ('reviewedVerseCount', 'reviewedChapterCount', 'counts')}))


if __name__ == '__main__':
    main()
