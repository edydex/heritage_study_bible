#!/usr/bin/env python3
"""Prepare, validate and build independently reviewed SYNO-W Old Testament link drafts."""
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
REVIEWS = Path('scripts/original-languages/reviewed-syno-w-ot')
NOTES = Path('docs/word-links/codex-ot/syno-w')
REGISTRY = REVIEWS.with_name('syno-w-ot-review-status.json')
PSALM_TITLES = REVIEWS.with_name('syno-w-ot-psalm-titles.json')
NATIVE_TARGET = TRANSLATIONS / 'SYNO-W-native.json'
FORWARD_MAP = Path('public/data/versification/SYNO-W.canonical-to-native.json')
REVERSE_MAP = Path('public/data/versification/SYNO-W.native-to-canonical.json')
VARIANTS = Path('scripts/original-languages/hebrew-variants.json')
VARIANT_ANCHORS = Path('src/data/hebrewVariantAnchors.json')
WITNESS_SNAPSHOT = {
    'scripts/original-languages/hebrew-variants.json':
        '0aac8895ec12e68ac5573d5ee30b3c06a03d05a317cbee630fd2d1065461a597',
    'src/data/hebrewVariantAnchors.json':
        'b70b42ef24548de8d5417c41300ec07f82a599be99885ddf60671911a5f23904',
}
HEBREW_REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
HEBREW_TOKEN = re.compile(r'[^\s\u05be]+\u05be?')
HEBREW_LETTER = re.compile(r'[\u05d0-\u05ea]')
RUSSIAN_TOKEN = re.compile(r"[^\W_](?:[^\W_]|[\u0300-\u036f]|['’](?=[^\W_]))*")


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
    return list(RUSSIAN_TOKEN.finditer(text))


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
        self.target_path = root / TRANSLATIONS / 'SYNO-W.json'
        self.target = read(self.target_path)
        self.index = read(self.hebrew_index_path)
        require(self.target['translation'] == 'SYNO-W', 'Expected the installed SYNO-W edition')
        require(self.index['source']['id'] == 'WLC-OSHB'
                and self.index['source']['revision'] == HEBREW_REVISION, 'Installed Hebrew revision changed')
        self.target_books = {item['name']: item for item in self.target['books']}
        self.sources = {item['name']: item for item in self.index['books']}
        for filename, digest in WITNESS_SNAPSHOT.items():
            require(sha(root / filename) == digest, f'Pinned witness snapshot changed: {filename}')
        self.variant_anchors = read(root / VARIANT_ANCHORS)
        self.variants = defaultdict(dict)
        self.ranged_variants = defaultdict(list)
        for record in read(root / VARIANTS)['variants']:
            name, ref = record['ref'].rsplit(' ', 1)
            name = 'Psalms' if name == 'Psalm' else name
            if '–' in ref:
                first, last = ref.split('–')
                if ':' not in last:
                    last = f"{first.split(':')[0]}:{last}"
                self.ranged_variants[name].append((ref_key(first), ref_key(last), record))
            else:
                self.variants[(name, ref)][record['id']] = record
        self.books = {}

    def book(self, name):
        if name not in self.books:
            source_meta = self.sources[name]
            source_path = self.root / HEBREW / source_meta['file']
            require(sha(source_path) == source_meta['sha256'], f'{name}: installed Hebrew hash mismatch')
            target_book = self.target_books[name]
            shard = self.root / TRANSLATIONS / 'SYNO-W' / f'{slug(name)}.json'
            require(read(shard) == target_book, f'{name}: installed Russian monolith and shard differ')
            source_book = read(source_path)['books'][0]
            require(source_book['name'] == name, f'{name}: wrong Hebrew book')
            source_rows = verse_index(source_book)
            for chapter in source_book['chapters']:
                if heading := chapter.get('superscription'):
                    source_rows.setdefault(f"{chapter['number']}:0", heading)
            target_rows = verse_index(target_book)
            if name == 'Psalms':
                self.add_psalm_title_rows(source_rows, target_rows)
            self.books[name] = (source_rows, target_rows)
        return self.books[name]

    def add_psalm_title_rows(self, sources, targets):
        native = read(self.root / NATIVE_TARGET)
        require(native['translation'] == 'SYNO-NATIVE', 'Expected native Russian Psalm rows')
        native_rows = verse_index(next(book for book in native['books'] if book['name'] == 'Psalms'))
        native_order = list(native_rows)
        forward = read(self.root / FORWARD_MAP)['map']
        reverse = read(self.root / REVERSE_MAP)['map']
        plan = read(self.root / PSALM_TITLES)
        detached = {coord for coord, target in reverse.items() if coord.startswith('Psalms|') and not target}
        seen = set()
        assigned_headings = set()
        for ref, decision in plan['detached'].items():
            chapter, verse = ref_key(ref)
            source = decision['source']
            require(verse == 0 and ref not in targets and source in sources and ref_key(source)[0] == chapter,
                    f'Psalm {ref}: invalid title coordinates')
            require(source not in assigned_headings, f'Psalm {ref}: source heading used more than once')
            assigned_headings.add(source)
            body_native = ':'.join(forward[f'Psalms|{chapter}|1'][0].split('|')[1:])
            offset = native_order.index(body_native)
            refs = decision['native']
            require(refs and native_order[offset - len(refs):offset] == refs,
                    f'Psalm {ref}: native title must precede the opening body verse')
            native_parts = []
            for native_ref in refs:
                native_key = f"Psalms|{native_ref.replace(':', '|')}"
                require(native_key in detached and native_key not in seen, f'Psalm {ref}: native title already assigned')
                seen.add(native_key)
                native_parts.append((native_ref, visible(native_rows[native_ref]['text'])))
            targets[ref] = {'text': '\n'.join(text for _, text in native_parts),
                            'defaultSourceRefs': [source], 'nativeParts': native_parts}
        require(seen == detached, 'The installed native Psalm title inventory changed')
        for ref, refs in plan['inlineSources'].items():
            require(ref in targets and refs[0] == ref and len(refs) > 1 and all(
                    r in sources and ref_key(r) == (ref_key(ref)[0], 0) for r in refs[1:]),
                    f'Psalm {ref}: invalid inline title source')
            require(not (set(refs[1:]) & assigned_headings), f'Psalm {ref}: inline title already assigned')
            assigned_headings.update(refs[1:])
            targets[ref]['defaultSourceRefs'] = refs
        require({ref for ref in sources if ref_key(ref)[1] == 0} <= assigned_headings,
                'An installed Hebrew Psalm superscription is missing from the review plan')

    def chapter(self, book, chapter):
        _, targets = self.book(book)
        rows = sorted((ref for ref in targets if ref_key(ref)[0] == chapter), key=ref_key)
        require(rows, f'{book}: no installed SYNO-W chapter {chapter}')
        return rows


def brief(row, words):
    return ' '.join(f'{i}:{word.group()}' for i, word in enumerate(words(row)))


def selected_source_rows(sources, refs):
    require(len(set(refs)) == len(refs), 'A source reference can only appear once per target verse')
    require(all(ref in sources for ref in refs), f'Unknown Hebrew reference in {refs}')
    return [(ref, visible(sources[ref]['text'])) for ref in refs]


def source_word_parts(parts):
    return [(ref, text, word) for ref, text in parts for word in source_words(text)]


def variant_records(corpus, book, refs):
    return {key: row for ref in refs for key, row in corpus.variants.get((book, ref), {}).items()}


def ranged_variant_candidates(corpus, book, refs):
    coordinates = [ref_key(ref) for ref in refs]
    return {record['id']: record for first, last, record in corpus.ranged_variants.get(book, [])
            if any(first <= position <= last for position in coordinates)}


def editor(corpus, book, chapter, reference_map):
    sources, targets = corpus.book(book)
    chapter_refs = corpus.chapter(book, chapter)
    require(reference_map.keys() <= set(chapter_refs), 'Reference map contains rows outside this chapter')
    gloss_path = corpus.root / GLOSS / f'{slug(book)}.json'
    gloss = read(gloss_path)['verses'] if gloss_path.is_file() else {}
    lines = [f'# SYNO-W OT {book} {chapter}',
             '# g Hebrew indices = Russian indices (+ between non-contiguous ranges)',
             '# s Hebrew indices = reason | t Russian indices = reason',
             '# m Hebrew indices = target verse where these source words are accounted for',
             '# v variant-id = source-text, follow-G, follow-Q, follow-S, or uncertain']
    for ref in chapter_refs:
        src_ref = reference_map.get(ref, targets[ref].get('defaultSourceRefs', ref if ref in sources else None))
        refs = src_ref if isinstance(src_ref, list) else [src_ref] if src_ref else []
        parts = selected_source_rows(sources, refs)
        target = visible(targets[ref]['text'])
        numbered = source_word_parts(parts)
        words = ' '.join(f'{i}:{word.group()}' for i, (_, _, word) in enumerate(numbered))
        source_label = ','.join(refs) or 'absent'
        lines.extend(['', f'@ {ref} <- {source_label}', f'# HE: {words}',
                      f'# RU: {brief(target, target_words)}'])
        for native_ref, native_text in targets[ref].get('nativeParts', []):
            lines.append(f'# Native RU {native_ref}: {native_text}')
        base = 0
        for source_ref, source in parts:
            lines.append('# Source refs: ' + ', '.join(sources[source_ref].get('sourceRefs', [])))
            source_tokens = source_words(source)
            end = base + len(source_tokens)
            if len(parts) > 1:
                lines.append(f'# Hebrew indices {base}–{end - 1}: {source_ref}')
            hint = gloss.get(source_ref)
            if hint and hint['sourceText'] == source:
                offsets = {w.start(): str(base + i) for i, w in enumerate(source_tokens)}
                phrases = []
                for group in hint['groups']:
                    keys = ','.join(offsets[a] for a, _ in group.get('sourceRanges', [group['source']]))
                    words = ' + '.join(hint['targetText'][a:b] for a, b in group.get('targetRanges', [group['target']]))
                    phrases.append(f'{keys}:{words}')
                label = '# BSB gloss only:' if len(parts) == 1 else f'# BSB gloss only ({source_ref}):'
                lines.append(f"{label} " + ' | '.join(phrases))
            for reading in sources[source_ref].get('variants', []):
                label = '# Qere' if len(parts) == 1 else f'# Qere {source_ref}'
                written = reading.get('written') or '(absent)'
                read_form = reading.get('reading') or '(absent)'
                lines.append(f'{label}: written {written}; read {read_form}')
            base = end
        required_refs = [] if targets[ref].get('nativeParts') and refs and ref_key(refs[0])[1] else refs[:1]
        required = variant_records(corpus, book, required_refs)
        supplemental = variant_records(corpus, book, refs[1:])
        ranged = ranged_variant_candidates(corpus, book, refs or [ref])
        for key, record in (required | supplemental | ranged).items():
            readings = '; '.join(f"{row['witness']}: {row.get('gloss', '')}" for row in record['readings'])
            label = ("Ranged witness candidate" if key in ranged else
                     "Supplemental witness candidate" if key in supplemental else "Witness")
            lines.append(f"# {label} {key}: {readings}")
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


def js_length(text):
    return len(text.encode('utf-16-le')) // 2


def js_range(text, start, end):
    # The reader slices a JavaScript string in UTF-16 code units.
    return [js_length(text[:i]) for i in (start, end)]


def span(text, word):
    return js_range(text, word.start(), word.end())


def native_target_anchor(parts, start, end):
    offset = 0
    for ref, text in parts:
        size = js_length(text)
        if offset <= start < end <= offset + size:
            chapter, verse = ref_key(ref)
            return {'chapter': chapter, 'verse': verse, 'startOffset': start - offset, 'endOffset': end - offset}
        offset += size + 1  # The combined review text uses one newline between native rows.
    raise ValueError('A Russian title span must fit in one installed native row')


def resolve_verse(corpus, book, ref, row):
    sources, targets = corpus.book(book)
    source_ref = row['sourceReference']
    supplemental = row.get('additionalSources', [])
    require(source_ref or not supplemental, 'A combined source needs a primary reference')
    refs = [source_ref, *(part['reference'] for part in supplemental)] if source_ref else []
    parts = selected_source_rows(sources, refs)
    source_texts = dict(parts)
    source = source_texts.get(source_ref, '')
    target = visible(targets[ref]['text'])
    native_parts = targets[ref].get('nativeParts', [])
    require(row['sourceText'] == source and row['targetText'] == target, 'Installed verse text changed')
    require(all(part['text'] == source_texts[part['reference']] for part in supplemental),
            'Installed supplemental Hebrew text changed')
    sources_by_index = {i: part for i, part in enumerate(source_word_parts(parts))
                        if HEBREW_LETTER.search(part[2].group())}
    targets_by_index = dict(enumerate(target_words(target)))
    used_source, used_target = set(), set()
    groups, source_notes, target_notes = [], [], []
    reference = dict(zip(('chapter', 'verse'), ref_key(source_ref))) if source_ref else None
    for group in row['groups']:
        words = take(group['sourceTokens'], sources_by_index, used_source, 'Hebrew')
        source_ranges = [span(text, word) for _, text, word in words]
        require(group['targetTokens'], 'Group needs a Russian phrase')
        targets_spans = []
        for indices in group['targetTokens']:
            require(indices and indices == list(range(indices[0], indices[-1] + 1)),
                    'A Russian range must contain consecutive words')
            phrase = take(indices, targets_by_index, used_target, 'Russian')
            targets_spans.append(js_range(target, phrase[0].start(), phrase[-1].end()))
        targets_spans.sort()
        item = {'source': source_ranges[0], 'target': targets_spans[0]}
        if len(source_ranges) > 1:
            item['sourceRanges'] = source_ranges
        if len(targets_spans) > 1:
            item['targetRanges'] = targets_spans
        if native_parts:
            item['targetAnchors'] = [native_target_anchor(native_parts, *window) for window in targets_spans]
        if source_ref != ref or any(word_ref != source_ref for word_ref, _, _ in words):
            item['sourceAnchors'] = [
                dict(zip(('chapter', 'verse'), ref_key(word_ref)),
                     startOffset=a, endOffset=b, text=word.group())
                for (a, b), (word_ref, _, word) in zip(source_ranges, words, strict=True)
            ]
        if group.get('note'):
            item['note'] = group['note']
        groups.append(item)
    for key, words, used, notes in (
        ('unmappedSource', sources_by_index, used_source, source_notes),
        ('unmappedTarget', targets_by_index, used_target, target_notes),
    ):
        for note in row[key]:
            require(note['reason'].strip() and not note['reason'].lower().startswith('draft:'),
                    'A reviewed unlinked word needs a specific reason')
            for word in take(note['tokens'], words, used, key):
                if key == 'unmappedSource':
                    word_ref, text, token = word
                    loc = dict(zip(('chapter', 'verse'), ref_key(word_ref)))
                else:
                    text, token, loc = target, word, {}
                a, b = span(text, token)
                item = {**loc, 'startOffset': a, 'endOffset': b, 'reason': note['reason']}
                if key == 'unmappedTarget' and native_parts:
                    item['targetAnchor'] = native_target_anchor(native_parts, a, b)
                notes.append(item)
    moves = []
    for move in row.get('movedSource', []):
        destination = move['destination']
        require(destination in targets and destination != ref, 'Invalid destination for moved Hebrew words')
        for word_ref, text, token in take(move['tokens'], sources_by_index, used_source, 'moved source'):
            start, end = span(text, token)
            moves.append({'reference': word_ref, 'startOffset': start, 'endOffset': end,
                          'destination': destination})
    require(used_source == sources_by_index.keys() and used_target == targets_by_index.keys(),
            f'Unaccounted for word indices: Hebrew {sorted(sources_by_index.keys() - used_source)}; '
            f'Russian {sorted(targets_by_index.keys() - used_target)}')
    entry = {'sourceText': source, 'targetText': target, 'groups': sorted(groups, key=lambda g: g['source']),
             'review': {'sourceNotes': sorted(source_notes, key=lambda n: n['startOffset']),
                        'targetNotes': sorted(target_notes, key=lambda n: n['startOffset']),
                        'completeAccounting': True}}
    if native_parts:
        entry['targetVersification'] = 'native'
        entry['targetReferences'] = [dict(zip(('chapter', 'verse'), ref_key(ref))) for ref, _ in native_parts]
    if moves:
        entry['review']['movedSource'] = moves
    decisions = row.get('variantReadings', {})
    required_refs = [] if native_parts and refs and ref_key(refs[0])[1] else refs[:1]
    actual_variants = variant_records(corpus, book, required_refs)
    optional = variant_records(corpus, book, refs[1:]) | ranged_variant_candidates(corpus, book, refs or [ref])
    require(actual_variants.keys() <= decisions.keys() <= (actual_variants | optional).keys(),
            'Record the SYNO-W decision for each registered Hebrew variant')
    actual_variants.update({key: optional[key] for key in decisions.keys() - actual_variants.keys()})
    for record_id, decision in decisions.items():
        record = actual_variants[record_id]
        witnesses = {reading['witness'] for reading in record['readings']}
        require(decision in {'source-text', 'uncertain'} | {f'follow-{witness}' for witness in witnesses},
                f'{record_id}: unknown witness decision')
        if not decision.startswith('follow-'):
            continue
        is_addition = record['kind'] == 'addition'
        if is_addition:
            boundaries = [(key, record[key]) for key in ('afterWordId', 'beforeWordId') if record.get(key)]
            require(boundaries, f'{record_id}: an addition needs a Hebrew boundary')
        else:
            boundaries = [(None, word_id) for word_id in record.get('wordIds', [])]
        for side, word_id in boundaries:
            anchor = corpus.variant_anchors.get(word_id)
            anchor_ref = f"{anchor['chapter']}:{anchor['verse']}" if anchor else None
            require(anchor and anchor['book'] == book,
                    f'{record_id}: cannot verify variant anchor {word_id} in {book}')
            if is_addition:
                # A verse-initial or verse-final insertion can adjoin the neighbouring verse.
                # Its edge token is evidence, never a new display source for this row.
                if anchor_ref in refs:
                    ranges = [span(text, word) for word_ref, text, word in sources_by_index.values()
                              if word_ref == anchor_ref]
                else:
                    positions = [ref_key(r) for r in refs or [ref]]
                    if side == 'afterWordId':
                        adjacent = max((r for r in sources if ref_key(r) < min(positions)),
                                       key=ref_key, default=None)
                    else:
                        adjacent = min((r for r in sources if ref_key(r) > max(positions)),
                                       key=ref_key, default=None)
                    ranges = []
                    if adjacent == anchor_ref:
                        text = visible(sources[anchor_ref]['text'])
                        words = [word for word in source_words(text) if HEBREW_LETTER.search(word.group())]
                        if words:
                            ranges.append(span(text, words[-1] if side == 'afterWordId' else words[0]))
                require(any(a <= anchor['start'] < anchor['end'] <= b for a, b in ranges),
                        f'{record_id}: cannot verify Hebrew addition boundary {word_id}')
                continue
            require(anchor_ref in refs,
                    f'{record_id}: cannot verify variant anchor {word_id} in the selected Hebrew verses')
            require(any(note['chapter'] == anchor['chapter'] and note['verse'] == anchor['verse']
                        and note['startOffset'] <= anchor['start'] and note['endOffset'] >= anchor['end']
                        and record_id in note['reason'] for note in source_notes),
                    f'{record_id}: matching source words must remain unlinked')
        if record['kind'] != 'omission':
            require(any(record_id in n['reason'] and f'[{decision[-1]}]' in n['reason'] for n in target_notes),
                    f'{record_id}: the unlinked Russian reading must name the witness')
    if decisions:
        entry['review']['variantReadings'] = decisions
    if source_ref != ref:
        entry.update({'sourceReference': reference} if reference else {'sourceAbsent': True})
    return entry


def check(corpus, resource):
    book, chapter = resource['book'], resource['chapter']
    require((resource['schemaVersion'], resource['sourceId'], resource['targetId']) == (1, 'WLC-OSHB', 'SYNO-W'),
            'Wrong review schema or editions')
    require(set(resource['verses']) == set(corpus.chapter(book, chapter)), 'Review must cover an entire SYNO-W chapter')
    compiled = {}
    for ref, row in resource['verses'].items():
        try:
            compiled[ref] = resolve_verse(corpus, book, ref, row)
        except (ValueError, KeyError, IndexError) as error:
            raise ValueError(f'{book} {ref}: {error}') from error
    return compiled


def compile_editor(corpus, text):
    lines = text.splitlines()
    header = re.fullmatch(r'# SYNO-W OT (.+) (\d+)', lines[0])
    require(header, 'Expected a SYNO-W OT chapter header')
    book, chapter = header[1], int(header[2])
    sources, targets = corpus.book(book)
    rows = {}
    current = None
    for line in lines[1:]:
        if not line or line.startswith('#'):
            continue
        match = re.fullmatch(r'@ (\d+:\d+) <- ((?:\d+:\d+)(?:,\d+:\d+)*|absent)', line)
        if match:
            ref, src_ref = match.groups()
            refs = src_ref.split(',') if src_ref != 'absent' else []
            require(ref in targets and ref not in rows, f'Unknown or repeated SYNO-W verse {ref}')
            sources_for_row = selected_source_rows(sources, refs)
            source_ref, source_text = sources_for_row[0] if sources_for_row else (None, '')
            current = {'sourceReference': source_ref, 'sourceText': source_text,
                       'targetText': visible(targets[ref]['text']), 'groups': [], 'unmappedSource': [],
                       'unmappedTarget': [], 'variantReadings': {}}
            if len(sources_for_row) > 1:
                current['additionalSources'] = [
                    {'reference': reference, 'text': text} for reference, text in sources_for_row[1:]
                ]
            rows[ref] = current
            continue
        match = re.fullmatch(r'([gstmv]) (.+?) = (.+)', line)
        require(match and current is not None, f'Invalid review line: {line}')
        kind, left, right = match.groups()
        if kind == 'g':
            indices, _, note = right.partition(' // ')
            group = {'sourceTokens': checked_indices(left),
                     'targetTokens': [checked_indices(part) for part in indices.split(' + ')]}
            if note:
                group['note'] = note
            current['groups'].append(group)
        elif kind == 'm':
            current.setdefault('movedSource', []).append({'tokens': checked_indices(left), 'destination': right})
        elif kind == 'v':
            require(right in {'source-text', 'follow-G', 'follow-Q', 'follow-S', 'uncertain'}
                    and left not in current['variantReadings'], f'Invalid variant decision: {line}')
            current['variantReadings'][left] = right
        else:
            key = 'unmappedSource' if kind == 's' else 'unmappedTarget'
            current[key].append({'tokens': checked_indices(left), 'reason': right})
    resource = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'SYNO-W', 'book': book,
                'chapter': chapter, 'verses': rows}
    check(corpus, resource)
    return resource


def check_source_ownership(book, verses):
    accounted = {}
    for ref, entry in verses.items():
        source_ref = entry.get('sourceReference')
        home = f"{source_ref['chapter']}:{source_ref['verse']}" if source_ref else ref
        anchors = []
        for group in entry['groups']:
            if 'sourceAnchors' in group:
                anchors.extend((f"{a['chapter']}:{a['verse']}", a['startOffset'], a['endOffset'])
                               for a in group['sourceAnchors'])
            else:
                anchors.extend((home, a, b) for a, b in group.get('sourceRanges', [group['source']]))
        anchors.extend((f"{note['chapter']}:{note['verse']}", note['startOffset'], note['endOffset'])
                       for note in entry['review']['sourceNotes'])
        for anchor in anchors:
            require(anchor not in accounted, f'{book} {ref}: source word already accounted for in {accounted.get(anchor)}')
            accounted[anchor] = ref
    for ref, entry in verses.items():
        for move in entry['review'].get('movedSource', []):
            anchor = (move['reference'], move['startOffset'], move['endOffset'])
            require(accounted.get(anchor) == move['destination'],
                    f"{book} {ref}: moved source {anchor} is not accounted for in {move['destination']}")


def register_book(corpus, book, reviewers, registry):
    root = corpus.root
    _, targets = corpus.book(book)
    chapters = sorted({ref_key(ref)[0] for ref in targets})
    records = []
    for chapter in chapters:
        chapter_id = f'{slug(book)}-{chapter}'
        file = f'{chapter_id}.json'
        path = root / REVIEWS / file
        digest = sha(path)
        author = root / NOTES / f'{chapter_id}.author.md'
        peer = root / NOTES / f'{chapter_id}.peer.md'
        # The independent read must certify the current resource rather than a previous revision.
        require(digest in re.findall(r'[0-9a-f]{64}', peer.read_text(encoding='utf-8')),
                f'{chapter_id}: peer receipt does not identify the current resource')
        pair = reviewers[str(chapter)]
        author_name, peer_name = (pair[role].strip() for role in ('authorReviewer', 'peerReviewer'))
        require(author_name and peer_name and author_name.casefold() != peer_name.casefold(),
                f'{chapter_id}: independent reviewer required')
        check(corpus, read(path))
        records.append({'file': file, 'sha256': digest, 'authorSha256': sha(author),
                        'peerSha256': sha(peer), 'authorReviewer': author_name, 'peerReviewer': peer_name})
    previous = read(registry)['reviewedResources'] if registry.exists() else []
    current_files = {record['file'] for record in records}
    previous = [record for record in previous if record['file'] not in current_files]
    write_json(registry, {'reviewedResources': previous + records})
    return len(records)


def build(corpus, registry, output):
    root = corpus.root
    status = read(registry)
    resources = status['reviewedResources']
    require(resources, 'No independently peer-reviewed chapters are registered')
    books = {}
    book_records = defaultdict(list)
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
        book_records[name].append(item)
        book = books.setdefault(name, {})
        compiled = check(corpus, resource)
        require(not (book.keys() & compiled.keys()), 'Duplicate reviewed SYNO-W chapter')
        for ref, entry in compiled.items():
            entry['review'].update({'resource': review_path.relative_to(root).as_posix(), 'sha256': item['sha256']})
            book[ref] = entry
    provenance = {'targetSha256': sha(corpus.target_path),
                  'hebrewRevision': HEBREW_REVISION, 'hebrewIndexSha256': sha(corpus.hebrew_index_path),
                  'variantsSha256': sha(root / VARIANTS), 'variantAnchorsSha256': sha(root / VARIANT_ANCHORS),
                  'reviewRegistrySha256': sha(registry)}
    common = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'SYNO-W', 'status': 'reviewed-draft',
              'provenance': provenance}
    manifest = {**common, 'books': {}, 'reviewedResources': resources}
    for name, verses in books.items():
        check_source_ownership(name, verses)
        filename = f'{slug(name)}.json'
        _, targets = corpus.book(name)
        require(verses.keys() == targets.keys(), f'{name}: registered review must cover the entire book')
        ordered = dict(sorted(verses.items(), key=lambda i: ref_key(i[0])))
        variants = sorted({record_id for entry in verses.values()
                           for record_id, decision in entry['review'].get('variantReadings', {}).items()
                           if decision.startswith('follow-')})
        unavailable = {ref: 'no-corresponding-hebrew-row' for ref, entry in verses.items()
                       if entry.get('sourceAbsent')}
        book_registry_digest = hashlib.sha256(json.dumps(
            book_records[name], sort_keys=True, ensure_ascii=False, separators=(',', ':')
        ).encode('utf-8')).hexdigest()
        book_provenance = {key: value for key, value in provenance.items() if key != 'reviewRegistrySha256'}
        book_provenance['bookReviewRecordsSha256'] = book_registry_digest
        native_title_count = sum(row.get('targetVersification') == 'native' for row in ordered.values())
        if native_title_count:
            book_provenance['nativeTitleInputsSha256'] = {
                str(path): sha(root / path) for path in (PSALM_TITLES, NATIVE_TARGET, FORWARD_MAP, REVERSE_MAP)
            }
        resource = {**common, 'provenance': book_provenance, 'book': name, 'compact': True,
                    'groupDefaults': {'method': 'explicit-assistant-verse-review'}, 'verses': ordered,
                    'unavailable': unavailable, 'variantPlaces': variants}
        write_json(output / filename, resource, compact=True)
        manifest['books'][name] = {'file': filename, 'sha256': sha(output / filename),
                                  'reviewedTargetVerses': len(verses) - native_title_count}
        if native_title_count:
            manifest['books'][name]['reviewedNativeTitles'] = native_title_count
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
    check_cmd.add_argument('review', type=Path, nargs='+')
    preview_cmd = commands.add_parser('preview')
    preview_cmd.add_argument('review', type=Path, nargs='+')
    preview_cmd.add_argument('--output', type=Path, required=True)
    register_cmd = commands.add_parser('register-book')
    register_cmd.add_argument('book')
    register_cmd.add_argument('--reviewers', type=Path, required=True)
    register_cmd.add_argument('--registry', type=Path)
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
        elif args.command in {'check', 'preview'}:
            books = defaultdict(dict)
            for path in args.review:
                resource = read(path)
                verses = books[resource['book']]
                chapter = check(corpus, resource)
                require(not (verses.keys() & chapter.keys()), f'Duplicate chapter in {path}')
                verses.update(chapter)
            for name, verses in sorted(books.items()):
                check_source_ownership(name, verses)
                if args.command == 'preview':
                    ordered = dict(sorted(verses.items(), key=lambda item: ref_key(item[0])))
                    write_json(args.output / f'{slug(name)}.json',
                               {'status': 'draft-preview', 'book': name, 'verses': ordered}, compact=True)
                print(f'{name}: {len(verses)} verses passed')
        elif args.command == 'register-book':
            count = register_book(corpus, args.book, read(args.reviewers), args.registry or args.root / REGISTRY)
            print(f'{count} independently reviewed chapters registered')
        else:
            print(f'{build(corpus, args.registry or args.root / REGISTRY, args.output)} reviewed rows built')
    except (KeyError, ValueError, OSError) as error:
        parser.exit(1, f'{error}\n')


if __name__ == '__main__':
    main()
