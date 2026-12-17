#!/usr/bin/env python3
"""Prepare, compile and publish independently reviewed BES Old Testament links."""
import argparse
import hashlib
import json
import re
from tempfile import TemporaryDirectory
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LANGUAGES = Path('public/data/original-languages')
TRANSLATIONS = Path('public/data/translations')
HEBREW = LANGUAGES / 'hebrew'
GLOSS = LANGUAGES / 'bsb-ot-word-links'
REVIEWS = Path('scripts/original-languages/reviewed-bes-ot')
NOTES = Path('docs/word-links/codex-ot/bes')
REGISTRY = REVIEWS.with_name('bes-ot-review-status.json')
CHAPTERS = Path('src/data/besOtReviewedChapters.json')
ARCHIVE = Path('scripts/bible-sources/spabes_usfm.zip')
SPANISH_SHA = 'd8386f0fb8394369e0f18fe625ff0c220ea7297c7a9e52160f602f4158d8f390'
ARCHIVE_SHA = 'f1a1cc59a68d5cbb81b1eacc1512edcaacc3ad081c44cb4e463e02c2ef0d88c8'
VARIANTS = Path('scripts/original-languages/hebrew-variants.json')
VARIANT_ANCHORS = Path('src/data/hebrewVariantAnchors.json')
HEBREW_REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
HEBREW_TOKEN = re.compile(r'[^\s\u05be]+\u05be?')
HEBREW_LETTER = re.compile(r'[\u05d0-\u05ea]')
SPANISH_TOKEN = re.compile(r"[^\W_](?:[^\W_]|[\u0300-\u036f]|['’](?=[^\W_]))*")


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
    return list(SPANISH_TOKEN.finditer(text))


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
        self.target_path = root / TRANSLATIONS / 'BES.json'
        require(sha(self.target_path) == SPANISH_SHA and sha(root / ARCHIVE) == ARCHIVE_SHA,
                'Spanish text or USFM archive changed. Recheck the reviewed chapters before updating pins.')
        self.target = read(self.target_path)
        self.index = read(self.hebrew_index_path)
        require(self.target['translation'] == 'BES', 'Expected the installed BES edition')
        require(self.index['source']['id'] == 'WLC-OSHB'
                and self.index['source']['revision'] == HEBREW_REVISION, 'Installed Hebrew revision changed')
        self.target_books = {item['name']: item for item in self.target['books']}
        self.sources = {item['name']: item for item in self.index['books']}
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
            shard = self.root / TRANSLATIONS / 'BES' / f'{slug(name)}.json'
            require(read(shard) == target_book, f'{name}: installed Spanish monolith and shard differ')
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
        require(rows, f'{book}: no installed BES chapter {chapter}')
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
    # Only registered BSB reviews serve as authoring hints.
    gloss = {ref: entry for ref, entry in gloss.items()
             if entry.get('review', {}).get('completeAccounting') and entry['review'].get('resource')}
    lines = [f'# BES OT {book} {chapter}',
             '# g Hebrew indices = Spanish indices (+ between non-contiguous ranges)',
             '# s Hebrew indices = reason | t Spanish indices = reason',
             '# m Hebrew indices = chapter:verse where the BES accounts for the words',
             '# v variant-id = source-text, follow-G, follow-Q, follow-S, or uncertain']
    for ref in chapter_refs:
        src_ref = reference_map.get(ref, ref if ref in sources else None)
        refs = src_ref if isinstance(src_ref, list) else [src_ref] if src_ref else []
        parts = selected_source_rows(sources, refs)
        target = visible(targets[ref]['text'])
        numbered = source_word_parts(parts)
        words = ' '.join(f'{i}:{word.group()}' for i, (_, _, word) in enumerate(numbered))
        source_label = ','.join(refs) or 'absent'
        lines.extend(['', f'@ {ref} <- {source_label}', f'# HE: {words}',
                      f'# BES: {brief(target, target_words)}'])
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
        required = variant_records(corpus, book, refs[:1])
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


def js_range(text, start, end):
    # The reader slices a JavaScript string in UTF-16 code units.
    return [len(text[:i].encode('utf-16-le')) // 2 for i in (start, end)]


def span(text, word):
    return js_range(text, word.start(), word.end())


def check_target_evidence(record_id, decision, notes):
    marker = re.compile(rf'(?<![\w-]){re.escape(record_id)}(?![\w-])')
    require(any(marker.search(n['reason']) and f'[{decision[-1]}]' in n['reason'] for n in notes),
            f'{record_id}: the unlinked Spanish reading must name the witness')


def check_shifted_readings(verses, *, chapter_only=False):
    for ref, entry in verses.items():
        review = entry['review']
        for key, destination in review.get('variantTargetReferences', {}).items():
            if chapter_only and ref_key(destination)[0] != ref_key(ref)[0]:
                continue  # Verified in each complete review pass before emitting any reader data.
            require(destination in verses, f'{key}: missing reviewed Spanish verse {destination}')
            check_target_evidence(key, review['variantReadings'][key], verses[destination]['review']['targetNotes'])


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
        require(group['targetTokens'], 'Group needs a Spanish phrase')
        targets_spans = []
        for indices in group['targetTokens']:
            require(indices and indices == list(range(indices[0], indices[-1] + 1)),
                    'A Spanish range must contain consecutive words')
            phrase = take(indices, targets_by_index, used_target, 'Spanish')
            targets_spans.append(js_range(target, phrase[0].start(), phrase[-1].end()))
        targets_spans.sort()
        item = {'source': source_ranges[0], 'target': targets_spans[0]}
        if len(source_ranges) > 1:
            item['sourceRanges'] = source_ranges
        if len(targets_spans) > 1:
            item['targetRanges'] = targets_spans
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
                notes.append({**loc, 'startOffset': a, 'endOffset': b, 'reason': note['reason']})
    # A split Hebrew verse occurs in more than one review row. Its words
    # belong to exactly one row each, including words intentionally omitted.
    moves = []
    for move in row.get('movedSource', []):
        destination = move['destination']
        require(destination in targets and destination != ref, 'Invalid BES destination')
        for word_ref, text, token in take(move['tokens'], sources_by_index, used_source, 'moved source'):
            start, end = span(text, token)
            moves.append({'reference': word_ref, 'startOffset': start, 'endOffset': end,
                          'destination': destination})
    require(used_source == sources_by_index.keys() and used_target == targets_by_index.keys(),
            f'Unaccounted for word indices: Hebrew {sorted(sources_by_index.keys() - used_source)}; '
            f'Spanish {sorted(targets_by_index.keys() - used_target)}')
    entry = {'sourceText': source, 'targetText': target, 'groups': sorted(groups, key=lambda g: g['source']),
             'review': {'sourceNotes': sorted(source_notes, key=lambda n: n['startOffset']),
                        'targetNotes': sorted(target_notes, key=lambda n: n['startOffset']),
                        'completeAccounting': True}}
    if moves:
        entry['review']['movedSource'] = moves
    decisions = row.get('variantReadings', {})
    shifted = row.get('variantTargetReferences', {})
    require(shifted.keys() <= decisions.keys(), 'Unknown alternate Spanish reference')
    actual_variants = variant_records(corpus, book, refs[:1])
    optional = variant_records(corpus, book, refs[1:]) | ranged_variant_candidates(corpus, book, refs or [ref])
    require(actual_variants.keys() <= decisions.keys() <= (actual_variants | optional).keys(),
            'Record the BES decision for each registered Hebrew variant')
    actual_variants.update({key: optional[key] for key in decisions.keys() - actual_variants.keys()})
    for record_id, decision in decisions.items():
        record = actual_variants[record_id]
        witnesses = {reading['witness'] for reading in record['readings']}
        require(decision in {'source-text', 'uncertain'} | {f'follow-{witness}' for witness in witnesses},
                f'{record_id}: unknown witness decision')
        # A mixed record can have an omission in one witness and a replacement in another.
        # Only skip target evidence if every reading under that siglum lacks the words.
        selected = [r for r in record['readings'] if 'follow-' + r['witness'] == decision]
        omission = record['kind'] == 'omission' or (bool(selected) and
                    all(r.get('lacks') is True for r in selected))
        if record_id in shifted:
            require(not omission and record['kind'] in {'addition', 'substitution'} and decision.startswith('follow-'),
                    f'{record_id}: only a witness addition or substitution can change target verses')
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
        if not omission:
            if record_id in shifted:
                # Verify adjacency against the full Spanish book, including chapter boundaries.
                refs_in_order = list(targets)
                other = shifted[record_id]
                require(other in targets and abs(refs_in_order.index(other) - refs_in_order.index(ref)) == 1,
                        f'{record_id}: expected an adjacent Spanish verse')
            else:
                check_target_evidence(record_id, decision, target_notes)
    if shifted:
        entry['review']['variantTargetReferences'] = shifted
    if decisions:
        entry['review']['variantReadings'] = decisions
    if source_ref != ref:
        entry.update({'sourceReference': reference} if reference else {'sourceAbsent': True})
    return entry


def check(corpus, resource):
    book, chapter = resource['book'], resource['chapter']
    require((resource['schemaVersion'], resource['sourceId'], resource['targetId']) == (1, 'WLC-OSHB', 'BES'),
            'Wrong review schema or editions')
    require(set(resource['verses']) == set(corpus.chapter(book, chapter)), 'Review must cover an entire BES chapter')
    compiled = {}
    for ref, row in resource['verses'].items():
        try:
            compiled[ref] = resolve_verse(corpus, book, ref, row)
        except (ValueError, KeyError, IndexError) as error:
            raise ValueError(f'{book} {ref}: {error}') from error
    check_shifted_readings(compiled, chapter_only=True)
    return compiled


def compile_editor(corpus, text):
    lines = text.splitlines()
    header = re.fullmatch(r'# BES OT (.+) (\d+)', lines[0])
    require(header, 'Expected a BES OT chapter header')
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
            require(ref in targets and ref not in rows, f'Unknown or repeated BES verse {ref}')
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
            right, mark, destination = right.partition(' @ ')
            if mark:
                current.setdefault('variantTargetReferences', {})[left] = destination
            require(right in {'source-text', 'follow-G', 'follow-Q', 'follow-S', 'uncertain'}
                    and left not in current['variantReadings'], f'Invalid variant decision: {line}')
            current['variantReadings'][left] = right
        else:
            key = 'unmappedSource' if kind == 's' else 'unmappedTarget'
            current[key].append({'tokens': checked_indices(left), 'reason': right})
    resource = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'BES', 'book': book,
                'chapter': chapter, 'verses': rows}
    check(corpus, resource)
    return resource


def check_source_ownership(book, verses, complete_sources=None):
    """Reject duplicate decisions and verify every transfer at its actual destination."""
    check_shifted_readings(verses)
    owners = {}
    transfers = []
    for ref, entry in verses.items():
        home = entry.get('sourceReference')

        def position(anchor):
            return (f"{anchor['chapter']}:{anchor['verse']}", anchor['startOffset'], anchor['endOffset'])

        def claim(key):
            require(key not in owners, f'{book} {ref}: duplicate source word {key} in {owners.get(key)}')
            owners[key] = ref

        source = f"{home['chapter']}:{home['verse']}" if home else ref
        for group in entry['groups']:
            if 'sourceAnchors' in group:
                for anchor in group['sourceAnchors']:
                    claim(position(anchor))
            else:
                for start, end in group.get('sourceRanges', [group['source']]):
                    claim((source, start, end))
        for note in entry['review']['sourceNotes']:
            claim(position(note))
        for move in entry['review'].get('movedSource', []):
            key = move['reference'], move['startOffset'], move['endOffset']
            transfers.append((ref, key, move['destination']))
    for ref, key, destination in transfers:
        require(owners.get(key) == destination,
                f'{book} {ref}: source word {key} has no matching decision at {destination}')

    # Complete BES coverage alone cannot catch a skipped Hebrew verse.
    # Compare physical spans, so split verses and title rows still work.
    if complete_sources is not None:
        for ref, row in complete_sources.items():
            text = visible(row['text'])
            for token in source_words(text):
                if HEBREW_LETTER.search(token.group()):
                    key = (ref, *span(text, token))
                    require(key in owners, f'{book} {ref}: missing Hebrew decision at {key[1:]}')


def build(corpus, registry, output):
    root = corpus.root
    status = read(registry)
    resources = status['reviewedResources']
    require(resources, 'No independently peer-reviewed chapters are registered')
    require((status['schemaVersion'], status['sourceId'], status['targetId']) == (1, 'WLC-OSHB', 'BES'),
            'Unexpected review registry')
    books = {}
    authors = defaultdict(dict)
    approved = {}
    for item in resources:
        review_path = root / REVIEWS / item['file']
        require(review_path.parent == root / REVIEWS and sha(review_path) == item['sha256'],
                f"Unpinned chapter {item['file']}")
        resource = read(review_path)
        name, chapter = resource['book'], resource['chapter']
        chapter_id = f'{slug(name)}-{chapter}'
        require(review_path.name == f'{chapter_id}.json', 'Chapter filename and content disagree')
        first = root / REVIEWS / 'author' / f'{chapter_id}.txt'
        require(sha(first) == item['firstPassSha256'], f'{chapter_id}: first pass changed')
        first_pass = compile_editor(corpus, first.read_text(encoding='utf-8'))
        require((first_pass['book'], first_pass['chapter']) == (name, chapter), 'Mismatched first pass')
        authors[name].update(check(corpus, first_pass))
        approved.setdefault(name, {})[str(chapter)] = {
            'verses': len(resource['verses']), 'sha256': item['sha256'],
        }
        for role, filename in [('author', f'{chapter_id}.author.md'), ('peer', f'{chapter_id}.peer.md')]:
            require(sha(root / NOTES / filename) == item[f'{role}Sha256'], f'Missing or changed {role} note')
        author, peer = (item[key].strip() for key in ('authorReviewer', 'peerReviewer'))
        require(author and peer and author.casefold() != peer.casefold(), 'The peer reviewer must be independent')
        book = books.setdefault(name, {})
        compiled = check(corpus, resource)
        require(not (book.keys() & compiled.keys()), 'Duplicate reviewed BES chapter')
        for ref, entry in compiled.items():
            entry['review'].update({'resource': review_path.relative_to(root).as_posix(), 'sha256': item['sha256']})
            book[ref] = entry
    provenance = {'url': 'https://ebible.org/find/details.php?id=spabes', 'license': 'Public domain',
                  'licenseUrl': 'https://audiobiblia.org/spabes_ab/copyright.htm',
                  'attribution': 'La Biblia en Español Sencillo, 2026. Irma Flores, AudioBiblia.org.',
                  'archiveSha256': ARCHIVE_SHA,
                  'targetSha256': sha(corpus.target_path),
                  'hebrewRevision': HEBREW_REVISION, 'hebrewIndexSha256': sha(corpus.hebrew_index_path),
                  'variantsSha256': sha(root / VARIANTS), 'variantAnchorsSha256': sha(root / VARIANT_ANCHORS),
                  'reviewRegistrySha256': sha(registry)}
    common = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'targetId': 'BES', 'status': 'reviewed',
              'provenance': provenance}
    manifest = {**common, 'books': {}, 'reviewedResources': resources}
    for name, verses in books.items():
        sources, targets = corpus.book(name)
        complete = sources if verses.keys() == targets.keys() else None
        check_source_ownership(name, authors[name], complete)
        check_source_ownership(name, verses, complete)
        filename = f'{slug(name)}.json'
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
        manifest['books'][name] = {
            'file': filename, 'sha256': sha(output / filename),
            'reviewedTargetVerses': len(verses), 'chapters': sorted(map(int, approved[name])),
            'groups': sum(len(entry['groups']) for entry in verses.values()),
            'linkedVerses': sum(bool(entry['groups']) for entry in verses.values()),
        }
    manifest['reviewedChapterCount'] = len(resources)
    manifest['reviewedVerseCount'] = sum(map(len, books.values()))
    write_json(output / 'index.json', manifest, compact=True)
    # Write the gate beside the staged resources, never into the reader during a trial build.
    write_json(output.parent / CHAPTERS.name, approved, compact=True)
    return sum(len(v) for v in books.values())


def verify(corpus):
    """Recompile both passes and verify the packaged resources and reader list."""
    installed = corpus.root / LANGUAGES / 'bes-ot-word-links'
    with TemporaryDirectory() as tmp:
        out = Path(tmp) / installed.name
        count = build(corpus, corpus.root / REGISTRY, out)
        require({p.name for p in installed.glob('*.json')} == {p.name for p in out.glob('*.json')},
                'Unexpected or missing BES Old Testament books')
        for path in out.glob('*.json'):
            require(sha(path) == sha(installed / path.name), f'Stale BES file {path.name}')
        require(sha(out.parent / CHAPTERS.name) == sha(corpus.root / CHAPTERS),
                'Stale Spanish chapter list')
        return count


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
    commands.add_parser('verify')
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
        elif args.command == 'verify':
            print(f'{verify(corpus)} reviewed verses verified')
        elif args.command == 'check':
            print(f'{len(check(corpus, read(args.review)))} verses passed')
        else:
            print(f'{build(corpus, args.registry or args.root / REGISTRY, args.output)} reviewed verses built')
    except (KeyError, ValueError, OSError) as error:
        parser.exit(1, f'{error}\n')


if __name__ == '__main__':
    main()
