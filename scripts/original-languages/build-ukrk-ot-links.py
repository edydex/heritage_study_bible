#!/usr/bin/env python3
"""Prepare, compile and publish independently reviewed UKRK Old Testament links."""
import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LANGUAGES = Path('public/data/original-languages')
TRANSLATIONS = Path('public/data/translations')
HEBREW = LANGUAGES / 'hebrew'
GLOSS = LANGUAGES / 'bsb-ot-word-links'
REVIEWS = Path('scripts/original-languages/reviewed-ukrk-ot')
NOTES = Path('docs/word-links/codex-ot/ukrk')
REGISTRY = REVIEWS.with_name('ukrk-ot-review-status.json')
VARIANTS = Path('scripts/original-languages/hebrew-variants.json')
VARIANT_ANCHORS = Path('src/data/hebrewVariantAnchors.json')
HEBREW_REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
HEBREW_TOKEN = re.compile(r'[^\s\u05be]+\u05be?')
HEBREW_LETTER = re.compile(r'[\u05d0-\u05ea]')
UKRAINIAN_TOKEN = re.compile(r"[^\W_](?:[^\W_]|[\u0300-\u036f]|['’](?=[^\W_]))*")


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def write_json(path, value, compact=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    options = {'separators': (',', ':')} if compact else {'indent': 2}
    path.write_text(json.dumps(value, ensure_ascii=False, **options) + '\n', encoding='utf-8')


def visible(text):
    # Match visibleVerseText and the NT compiler. Preserve Bible wording.
    text = re.sub(r'^\s*¶\s*', '', text)
    text = re.sub(r'\s+¶\s+', '\n', text)
    return re.sub(r'</?b>', '', re.sub(r'\s*\|\|\s*', '\n', text))


def slug(book):
    return book.lower().replace(' ', '-')


def source_words(text):
    return list(HEBREW_TOKEN.finditer(text))


def target_words(text):
    return list(UKRAINIAN_TOKEN.finditer(text))


def ref_key(ref):
    return tuple(map(int, ref.split(':')))


def verse_index(book):
    rows = {}
    for chapter in book['chapters']:
        number = chapter['number']
        for verse in chapter['verses']:
            verse_number = verse['number']
            ref = f'{number}:{verse_number}'
            require(ref not in rows and type(number) is int and number > 0 and type(verse_number) is int
                    and verse_number >= 0, f"Invalid reference in {book['name']}: {ref}")
            rows[ref] = verse
    return rows


class Corpus:
    def __init__(self, root):
        self.root = root
        self.hebrew_index_path = root / HEBREW / 'index.json'
        self.target_path = root / TRANSLATIONS / 'UKRK.json'
        self.target = read(self.target_path)
        self.index = read(self.hebrew_index_path)
        require(self.target['translation'] == 'UKRK', 'Expected the installed UKRK edition')
        require(self.index['source']['id'] == 'WLC-OSHB'
                and self.index['source']['revision'] == HEBREW_REVISION, 'Installed Hebrew revision changed')
        self.target_books = {item['name']: item for item in self.target['books']}
        self.sources = {item['name']: item for item in self.index['books']}
        self.variant_anchors = read(root / VARIANT_ANCHORS)
        self.variants = defaultdict(dict)
        for record in read(root / VARIANTS)['variants']:
            name, ref = record['ref'].rsplit(' ', 1)
            self.variants[('Psalms' if name == 'Psalm' else name, ref)][record['id']] = record
        self.books = {}

    def book(self, name):
        if name not in self.books:
            source_meta = self.sources[name]
            source_path = self.root / HEBREW / source_meta['file']
            require(sha(source_path) == source_meta['sha256'], f'{name}: installed Hebrew hash mismatch')
            target_book = self.target_books[name]
            shard = self.root / TRANSLATIONS / 'UKRK' / f'{slug(name)}.json'
            require(read(shard) == target_book, f'{name}: installed Ukrainian monolith and shard differ')
            source_book = read(source_path)['books'][0]
            require(source_book['name'] == name, f'{name}: wrong Hebrew book')
            source_rows = verse_index(source_book)
            for chapter in source_book['chapters']:
                if heading := chapter.get('superscription'):
                    source_rows.setdefault(f"{chapter['number']}:0", heading)
            self.books[name] = (source_rows, verse_index(target_book))
        return self.books[name]

    def chapter(self, book, chapter):
        _, targets = self.book(book)
        rows = [ref for ref in targets if ref_key(ref)[0] == chapter]
        require(rows, f'{book}: no installed UKRK chapter {chapter}')
        return rows


def brief(row, words):
    return ' '.join(f'{i}:{word.group()}' for i, word in enumerate(words(row)))


def editor(corpus, book, chapter, reference_map):
    sources, targets = corpus.book(book)
    refs = corpus.chapter(book, chapter)
    require(reference_map.keys() <= set(refs), 'Reference map contains rows outside this chapter')
    gloss_path = corpus.root / GLOSS / f'{slug(book)}.json'
    gloss = read(gloss_path)['verses'] if gloss_path.is_file() else {}
    lines = [f'# UKRK OT {book} {chapter}',
             '# g Hebrew indices = Ukrainian indices (+ between non-contiguous ranges)',
             '# s Hebrew indices = reason | t Ukrainian indices = reason',
             '# v variant-id = source-text, follow-G, follow-Q, follow-S, or uncertain']
    for ref in refs:
        src_ref = reference_map.get(ref, ref if ref in sources else None)
        require(src_ref is None or src_ref in sources, f'{book} {ref}: unknown source {src_ref}')
        source = visible(sources[src_ref]['text']) if src_ref else ''
        target = visible(targets[ref]['text'])
        lines.extend(['', f"@ {ref} <- {src_ref or 'absent'}", f'# HE: {brief(source, source_words)}',
                      f'# UK: {brief(target, target_words)}'])
        if src_ref:
            lines.append('# Source refs: ' + ', '.join(sources[src_ref].get('sourceRefs', [])))
        hint = gloss.get(src_ref)
        if hint and hint['sourceText'] == source:
            offsets = {w.start(): str(i) for i, w in enumerate(source_words(source))}
            phrases = []
            for group in hint['groups']:
                keys = ','.join(offsets[a] for a, _ in group.get('sourceRanges', [group['source']]))
                words = ' + '.join(hint['targetText'][a:b] for a, b in group.get('targetRanges', [group['target']]))
                phrases.append(f'{keys}:{words}')
            lines.append('# BSB gloss only: ' + ' | '.join(phrases))
        for record in corpus.variants.get((book, src_ref), {}).values():
            readings = '; '.join(f"{row['witness']}: {row.get('gloss', '')}" for row in record['readings'])
            lines.append(f"# Witness {record['id']}: {readings}")
        if src_ref:
            for reading in sources[src_ref].get('variants', []):
                lines.append(f"# Qere: written {reading.get('written') or '(absent)'}; read {reading.get('reading') or '(absent)'}")
    return '\n'.join(lines) + '\n'


def checked_indices(values):
    values = list(map(int, values.split()))
    require(values and sorted(set(values)) == values, 'Word indices must be distinct and increasing')
    return values


def take(indices, words, used, side):
    require(indices and all(type(i) is int for i in indices) and sorted(set(indices)) == indices,
            f'Expected distinct ascending {side} indices')
    require(all(i in words and i not in used for i in indices), f'Unknown or duplicate {side} index')
    used.update(indices)
    return [words[i] for i in indices]


def js_range(text, start, end):
    # The reader slices a JavaScript string in UTF-16 code units.
    return [len(text[:i].encode('utf-16-le')) // 2 for i in (start, end)]


def span(text, word):
    return js_range(text, word.start(), word.end())


def resolve_verse(corpus, book, ref, row):
    sources, targets = corpus.book(book)
    source_ref = row['sourceReference']
    require(source_ref is None or source_ref in sources, f'Unknown Hebrew reference {source_ref}')
    source = visible(sources[source_ref]['text']) if source_ref else ''
    target = visible(targets[ref]['text'])
    require(row['sourceText'] == source and row['targetText'] == target, 'Installed verse text changed')
    sources_by_index = {i: w for i, w in enumerate(source_words(source)) if HEBREW_LETTER.search(w.group())}
    targets_by_index = dict(enumerate(target_words(target)))
    used_source, used_target = set(), set()
    groups, source_notes, target_notes = [], [], []
    reference = dict(zip(('chapter', 'verse'), ref_key(source_ref))) if source_ref else None
    for group in row['groups']:
        words = take(group['sourceTokens'], sources_by_index, used_source, 'Hebrew')
        source_ranges = [span(source, word) for word in words]
        require(group['targetTokens'], 'Group needs a Ukrainian phrase')
        targets_spans = []
        for indices in group['targetTokens']:
            require(indices and indices == list(range(indices[0], indices[-1] + 1)),
                    'A Ukrainian range must contain consecutive words')
            phrase = take(indices, targets_by_index, used_target, 'Ukrainian')
            targets_spans.append(js_range(target, phrase[0].start(), phrase[-1].end()))
        targets_spans.sort()
        item = {'source': source_ranges[0], 'target': targets_spans[0]}
        if len(source_ranges) > 1:
            item['sourceRanges'] = source_ranges
        if len(targets_spans) > 1:
            item['targetRanges'] = targets_spans
        if source_ref != ref:
            item['sourceAnchors'] = [
                {**reference, 'startOffset': a, 'endOffset': b, 'text': word.group()}
                for (a, b), word in zip(source_ranges, words)
            ]
        if group.get('note'):
            item['note'] = group['note']
        groups.append(item)
    for key, text, words, used, notes in (
        ('unmappedSource', source, sources_by_index, used_source, source_notes),
        ('unmappedTarget', target, targets_by_index, used_target, target_notes),
    ):
        for note in row[key]:
            require(note['reason'].strip() and not note['reason'].lower().startswith('draft:'),
                    'A reviewed unlinked word needs a specific reason')
            for word in take(note['tokens'], words, used, key):
                a, b = span(text, word)
                loc = reference if key == 'unmappedSource' else {}
                notes.append({**loc, 'startOffset': a, 'endOffset': b, 'reason': note['reason']})
    require(used_source == sources_by_index.keys() and used_target == targets_by_index.keys(),
            f'Unaccounted for word indices: Hebrew {sorted(sources_by_index.keys() - used_source)}; '
            f'Ukrainian {sorted(targets_by_index.keys() - used_target)}')
    entry = {'sourceText': source, 'targetText': target, 'groups': sorted(groups, key=lambda g: g['source']),
             'review': {'sourceNotes': sorted(source_notes, key=lambda n: n['startOffset']),
                        'targetNotes': sorted(target_notes, key=lambda n: n['startOffset']),
                        'completeAccounting': True}}
    decisions = row.get('variantReadings', {})
    actual_variants = corpus.variants.get((book, source_ref), {})
    require(decisions.keys() == actual_variants.keys(), 'Record the UKRK decision for each registered Hebrew variant')
    for record_id, decision in decisions.items():
        record = actual_variants[record_id]
        witnesses = {reading['witness'] for reading in record['readings']}
        require(decision in {'source-text', 'uncertain'} | {f'follow-{witness}' for witness in witnesses},
                f'{record_id}: unknown witness decision')
        if not decision.startswith('follow-'):
            continue
        ids = record.get('wordIds', [])
        if record['kind'] == 'addition':
            ids = [record[k] for k in ('afterWordId', 'beforeWordId') if record.get(k)]
        for word_id in ids:
            anchor = corpus.variant_anchors.get(word_id)
            require(anchor and anchor['book'] == book and f"{anchor['chapter']}:{anchor['verse']}" == source_ref,
                    f'{record_id}: cannot verify variant anchor {word_id} in the selected Hebrew verse')
            require(any(note['startOffset'] <= anchor['start'] and note['endOffset'] >= anchor['end']
                        and record_id in note['reason'] for note in source_notes),
                    f'{record_id}: matching source words must remain unlinked')
        if record['kind'] != 'omission':
            require(any(record_id in n['reason'] and f'[{decision[-1]}]' in n['reason'] for n in target_notes),
                    f'{record_id}: the unlinked Ukrainian reading must name the witness')
    if decisions:
        entry['review']['variantReadings'] = decisions
    if source_ref != ref:
        entry.update({'sourceReference': reference} if reference else {'sourceAbsent': True})
    return entry


def check(corpus, resource):
    book, chapter = resource['book'], resource['chapter']
    require((resource['schemaVersion'], resource['sourceId'], resource['targetId']) == (1, 'WLC-OSHB', 'UKRK'),
            'Wrong review schema or editions')
    require(set(resource['verses']) == set(corpus.chapter(book, chapter)), 'Review must cover an entire UKRK chapter')
    compiled = {}
    for ref, row in resource['verses'].items():
        try:
            compiled[ref] = resolve_verse(corpus, book, ref, row)
        except (ValueError, KeyError, IndexError) as error:
            raise ValueError(f'{book} {ref}: {error}') from error
    return compiled


def compile_editor(corpus, text):
    lines = text.splitlines()
    header = re.fullmatch(r'# UKRK OT (.+) (\d+)', lines[0])
    require(header, 'Expected a UKRK OT chapter header')
    book, chapter = header[1], int(header[2])
    sources, targets = corpus.book(book)
    rows = {}
    current = None
    for line in lines[1:]:
        if not line or line.startswith('#'):
            continue
        match = re.fullmatch(r'@ (\d+:\d+) <- (\d+:\d+|absent)', line)
        if match:
            ref, src_ref = match.groups()
            src_ref = None if src_ref == 'absent' else src_ref
            require(ref in targets and ref not in rows, f'Unknown or repeated UKRK verse {ref}')
            require(src_ref is None or src_ref in sources, f'Unknown Hebrew verse {src_ref}')
            current = {'sourceReference': src_ref, 'sourceText': visible(sources[src_ref]['text']) if src_ref else '',
                       'targetText': visible(targets[ref]['text']), 'groups': [], 'unmappedSource': [],
                       'unmappedTarget': [], 'variantReadings': {}}
            rows[ref] = current
            continue
        match = re.fullmatch(r'([gstv]) (.+?) = (.+)', line)
        require(match and current is not None, f'Invalid review line: {line}')
        kind, left, right = match.groups()
        if kind == 'g':
            indices, _, note = right.partition(' // ')
            group = {'sourceTokens': checked_indices(left),
                     'targetTokens': [checked_indices(part) for part in indices.split(' + ')]}
            if note:
                group['note'] = note
            current['groups'].append(group)
        elif kind == 'v':
            require(right in {'source-text', 'follow-G', 'follow-Q', 'follow-S', 'uncertain'}
                    and left not in current['variantReadings'], f'Invalid variant decision: {line}')
            current['variantReadings'][left] = right
        else:
            key = 'unmappedSource' if kind == 's' else 'unmappedTarget'
            current[key].append({'tokens': checked_indices(left), 'reason': right})
    resource = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'UKRK', 'book': book,
                'chapter': chapter, 'verses': rows}
    check(corpus, resource)
    return resource


def build(corpus, registry, output):
    root = corpus.root
    status = read(registry)
    resources = status['reviewedResources']
    require(resources, 'No independently peer-reviewed chapters are registered')
    books = {}
    for item in resources:
        review_path = root / REVIEWS / item['file']
        require(review_path.parent == root / REVIEWS and sha(review_path) == item['sha256'],
                f"Unpinned chapter {item['file']}")
        resource = read(review_path)
        name, chapter = resource['book'], resource['chapter']
        chapter_id = f'{slug(name)}-{chapter}'
        require(review_path.name == f'{chapter_id}.json', 'Chapter filename and content disagree')
        for role, filename in [('author', f'{chapter_id}.author.md'), ('peer', f'{chapter_id}.peer.md')]:
            require(sha(root / NOTES / filename) == item[f'{role}Sha256'], f'Missing or changed {role} note')
        author, peer = (item[key].strip() for key in ('authorReviewer', 'peerReviewer'))
        require(author and peer and author.casefold() != peer.casefold(), 'The peer reviewer must be independent')
        book = books.setdefault(name, {})
        compiled = check(corpus, resource)
        require(not (book.keys() & compiled.keys()), 'Duplicate reviewed UKRK chapter')
        for ref, entry in compiled.items():
            entry['review'].update({'resource': review_path.relative_to(root).as_posix(), 'sha256': item['sha256']})
            book[ref] = entry
    provenance = {'url': 'https://ebible.org/find/details.php?id=ukr1871', 'license': 'Public domain',
                  'licenseUrl': 'https://ebible.org/ukr1871/copyright.htm', 'targetSha256': sha(corpus.target_path),
                  'hebrewRevision': HEBREW_REVISION, 'hebrewIndexSha256': sha(corpus.hebrew_index_path),
                  'variantsSha256': sha(root / VARIANTS), 'variantAnchorsSha256': sha(root / VARIANT_ANCHORS),
                  'reviewRegistrySha256': sha(registry)}
    common = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'UKRK', 'status': 'reviewed',
              'provenance': provenance}
    manifest = {**common, 'books': {}, 'reviewedResources': resources}
    for name, verses in books.items():
        filename = f'{slug(name)}.json'
        _, targets = corpus.book(name)
        ordered = dict(sorted(verses.items(), key=lambda i: ref_key(i[0])))
        variants = sorted({record_id for entry in verses.values()
                           for record_id, decision in entry['review'].get('variantReadings', {}).items()
                           if decision.startswith('follow-')})
        unavailable = {ref: ('no-installed-hebrew' if ref in verses else 'not-independently-reviewed')
                       for ref in targets if ref not in verses or verses[ref].get('sourceAbsent')}
        resource = {**common, 'book': name, 'compact': True,
                    'groupDefaults': {'method': 'explicit-assistant-verse-review'}, 'verses': ordered,
                    'unavailable': unavailable, 'variantPlaces': variants}
        write_json(output / filename, resource, compact=True)
        manifest['books'][name] = {'file': filename, 'sha256': sha(output / filename),
                                  'reviewedTargetVerses': len(verses)}
    write_json(output / 'index.json', manifest, compact=True)
    return sum(len(v) for v in books.values())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=ROOT)
    commands = parser.add_subparsers(dest='command', required=True)
    draft = commands.add_parser('draft')
    draft.add_argument('book')
    draft.add_argument('chapter', type=int)
    draft.add_argument('--reference-map', type=Path)
    compile_cmd = commands.add_parser('compile')
    compile_cmd.add_argument('review', type=Path)
    compile_cmd.add_argument('--output', type=Path, required=True)
    check_cmd = commands.add_parser('check')
    check_cmd.add_argument('review', type=Path)
    build_cmd = commands.add_parser('build')
    build_cmd.add_argument('--registry', type=Path)
    build_cmd.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    try:
        corpus = Corpus(args.root)
        if args.command == 'draft':
            print(editor(corpus, args.book, args.chapter, read(args.reference_map) if args.reference_map else {}),
                  end='')
        elif args.command == 'compile':
            resource = compile_editor(corpus, args.review.read_text(encoding='utf-8'))
            write_json(args.output, resource)
            print(f"{len(resource['verses'])} verses compiled with complete accounting")
        elif args.command == 'check':
            print(f'{len(check(corpus, read(args.review)))} verses passed')
        else:
            print(f'{build(corpus, args.registry or args.root / REGISTRY, args.output)} reviewed verses built')
    except (KeyError, ValueError, OSError) as error:
        parser.exit(1, f'{error}\n')


if __name__ == '__main__':
    main()
