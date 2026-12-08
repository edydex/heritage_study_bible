#!/usr/bin/env python3
"""Review Old Testament BSB word links chapter by chapter.

    python3 -I scripts/original-languages/ot-review.py totext Jonah 1 /tmp/jonah-1.txt
    (edit the text: every Hebrew word and every English word once)
    python3 -I scripts/original-languages/ot-review.py fromtext /tmp/jonah-1.txt
    python3 -I scripts/original-languages/ot-review.py register Jonah 1 \\
        --author docs/word-links/claude-review-notes/bsb-ot/jonah-1.md \\
        --peer docs/word-links/claude-review-notes/bsb-ot/jonah-1.peer.md

totext    writes a chapter as review text. It starts from the reviewed file
          (reviewed-bsb-ot/<book>-<chapter>.json) when there is one, otherwise
          from the publisher-table draft: its groups end in "// draft", and the
          words it leaves unlinked carry "draft:" reasons from the table.
fromtext  turns edited text into reviewed-bsb-ot/<book>-<chapter>.json. Every
          Hebrew word and every English word must be accounted for exactly
          once; problems are reported with their line. Draft lines may remain
          while a review is in progress.
check     checks a reviewed file (--strict: no draft lines left).
register  records a finished file (no draft lines) with its sha256 and the two
          review notes in bsb-ot-review-status.json, then re-applies every
          registered review to the published files (no table needed).

Rules: docs/word-links/claude-review-notes/README-ot.md.
"""
import argparse
import hashlib
import importlib.util
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS = ROOT / 'scripts/original-languages'
spec = importlib.util.spec_from_file_location('build_bsb_ot_links', SCRIPTS / 'build-bsb-ot-links.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

HEADER = re.compile(r'^# Old Testament BSB review: (.+) (\d+)$')
HELP = """# Format: one block per verse, starting "@ chapter:verse". Information lines:
#   HE: the Hebrew verse; TOK: its numbered words (split at spaces and after maqqef);
#   EN: the BSB verse, a repeated word numbered (and#0, and#1).
# Decision lines (every Hebrew word and every EN word exactly once):
#   g 3 4 = phrase + other phrase // optional note   link Hebrew words 3 and 4 to the phrase(s)
#   s 5 = reason                                     Hebrew word(s) left unlinked, with the reason
#   t phrase = reason                                English words left unlinked, with the reason
# A phrase is exact text of the verse; write #n after its first word when that word
# repeats ("the#1 word" starts at the second "the"). Case matters.
# "// draft" ends a link taken from the publisher table and "draft:" starts a reason
# taken from it. Review each one: remove "// draft" (or write your own note), rewrite
# the reason. A chapter registers only when no draft line is left.
# Rules: docs/word-links/claude-review-notes/README-ot.md
"""


def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def book_name(value):
    for name in builder.BOOKS:
        if value.lower() in (name.lower(), builder.book_slug(name)):
            return name
    raise SystemExit(f'Unknown Old Testament book: {value}')


def review_path(book, chapter):
    return builder.REVIEWS / f'{builder.book_slug(book)}-{chapter}.json'


def chapter_texts(book, chapter):
    """[(ref, Hebrew text, BSB text)] for every BSB verse of the chapter."""
    index = read(builder.HEBREW_DIR / 'index.json')
    meta = next(item for item in index['books'] if item['name'] == book)
    hebrew_book = read(builder.HEBREW_DIR / meta['file'])['books'][0]
    bsb_book = next(item for item in read(builder.BSB_PATH)['books'] if item['name'] == book)
    hebrew, english = builder.installed_verses(book, hebrew_book, bsb_book)
    rows = [(ref, hebrew.get(ref, ''), text) for ref, text in english.items() if int(ref.split(':')[0]) == chapter]
    if not rows:
        raise SystemExit(f'{book} has no chapter {chapter}')
    return rows, meta['file']


def draft_resource(book, chapter):
    """The publisher-table draft of a chapter, in review form (from the committed files)."""
    rows, filename = chapter_texts(book, chapter)
    published = read(builder.OUTPUT / filename)
    notes = read(builder.DRAFT_NOTES / filename)['verses']
    verses = {}
    for ref, hebrew, english in rows:
        entry = published['verses'].get(ref)
        if entry and entry.get('review'):
            raise SystemExit(f'{book} {ref} is published as reviewed, but {review_path(book, chapter).name} is missing.')
        tokens = builder.hebrew_tokens(hebrew)
        starts = {start: i for i, (_, start, _) in enumerate(tokens)}
        groups = []
        for group in (entry or {}).get('groups', []):
            draft = 'draft' + ''.join(' +' + flag for flag in group.get('method', '').split('+')[1:] if flag)
            if group.get('method', builder.METHOD_ID).split('+')[0] != builder.METHOD_ID:
                raise SystemExit(f'{book} {ref}: unexpected group method {group.get("method")}')
            targets = group.get('targetRanges', [group['target']])
            groups.append({'sourceTokens': [starts[a] for a, _ in group.get('sourceRanges', [group['source']])],
                           'targetPhrases': [{'text': english[a:b], 'occurrence': selector_occurrence(english, a, b)} for a, b in targets],
                           'draft': draft})
        verse_notes = notes.get(ref, {})
        by_code = {}
        for index, code in verse_notes.get('s', {}).items():
            by_code.setdefault(code, []).append(int(index))
        unmapped_source = [{'tokens': sorted(indexes), 'reason': 'draft: ' + builder.note_text(code)}
                           for code, indexes in sorted(by_code.items(), key=lambda item: min(item[1]))]
        unmapped_target = [{'text': english[a:b], 'occurrence': selector_occurrence(english, a, b),
                            'reason': 'draft: ' + builder.note_text(code)} for a, b, code in verse_notes.get('t', [])]
        verses[ref] = {'sourceText': hebrew, 'targetText': english, 'groups': groups,
                       'unmappedSource': unmapped_source, 'unmappedTarget': unmapped_target}
    return resource_shell(book, chapter, verses)


def resource_shell(book, chapter, verses):
    return {'schemaVersion': 1, 'targetId': 'BSB', 'sourceId': 'WLC-OSHB', 'book': book, 'chapter': chapter,
            'review': {'source': 'Installed Hebrew (UXLC 2.6 on OSHB) and BSB, starting from Berean\'s translation tables; '
                                 'reviewed by Claude (Anthropic), with an independent peer review recorded in the registry.'},
            'verses': verses}


def selector_occurrence(text, start, end):
    return builder.resolve_phrase(text, builder.written_phrase(text, start, end))['occurrence']


def numbered_english(text):
    words = builder.english_spans(text)
    counts = {}
    out, last = [], 0
    for word, start, end in words:
        same = [i for i, (w, _, _) in enumerate(words) if w == word]
        out.append(text[last:end])
        if len(same) > 1:
            out.append(f'#{counts.get(word, 0)}')
            counts[word] = counts.get(word, 0) + 1
        last = end
    out.append(text[last:])
    return ''.join(out)


def to_text(resource):
    lines = [f"# Old Testament BSB review: {resource['book']} {resource['chapter']}", HELP]
    for ref, verse in resource['verses'].items():
        hebrew, english = verse['sourceText'], verse['targetText']
        lines.append(f'@ {ref}')
        lines.append(f'HE: {hebrew}')
        lines.append('TOK: ' + ' '.join(f'{i}:{t}' for i, (t, _, _) in enumerate(builder.hebrew_tokens(hebrew))))
        lines.append(f'EN: {numbered_english(english)}')
        for group in verse['groups']:
            phrases = ' + '.join(builder.written_phrase(english, *builder.phrase_range(english, p)) for p in group['targetPhrases'])
            note = group.get('draft') or group.get('note')
            lines.append(f"g {' '.join(map(str, group['sourceTokens']))} = {phrases}" + (f' // {note}' if note else ''))
        for note in verse['unmappedSource']:
            lines.append(f"s {' '.join(map(str, note['tokens']))} = {note['reason']}")
        for note in verse['unmappedTarget']:
            lines.append(f"t {builder.written_phrase(english, *builder.phrase_range(english, note))} = {note['reason']}")
        lines.append('')
    return '\n'.join(lines)


def from_text(text):
    """(resource, problems). Problems name their line."""
    problems = []
    resource, verses, current, texts = None, {}, None, {}
    tokens, lettered, words, used_tokens, used_words, at_line = [], set(), [], set(), set(), 0

    def close():
        if current is None:
            return
        missing = sorted(lettered - used_tokens)
        if missing:
            problems.append(f'line {at_line} ({ref}): Hebrew words not accounted for: '
                            + ' '.join(f'{i}:{tokens[i][0]}' for i in missing))
        left = [w for k, (w, _, _) in enumerate(words) if k not in used_words]
        if left:
            problems.append(f'line {at_line} ({ref}): English words not accounted for: ' + ' '.join(left))

    ref = None
    for number, raw in enumerate(text.splitlines(), 1):
        line = raw.strip()
        header = HEADER.match(line)
        if header:
            book, chapter = book_name(header.group(1)), int(header.group(2))
            rows, _ = chapter_texts(book, chapter)
            texts = {r: (h, e) for r, h, e in rows}
            resource = resource_shell(book, chapter, verses)
            continue
        if not line or line.startswith('#') or re.match(r'^(HE|TOK|EN):', line):
            continue
        try:
            if resource is None:
                raise ValueError('the first line must be "# Old Testament BSB review: <book> <chapter>"')
            if line.startswith('@'):
                close()
                ref, at_line = line[1:].strip(), number
                if ref not in texts:
                    current = None
                    raise ValueError(f'{resource["book"]} {resource["chapter"]} has no verse {ref}')
                if ref in verses:
                    current = None
                    raise ValueError(f'verse {ref} appears twice')
                hebrew, english = texts[ref]
                current = verses[ref] = {'sourceText': hebrew, 'targetText': english, 'groups': [],
                                         'unmappedSource': [], 'unmappedTarget': []}
                tokens = builder.hebrew_tokens(hebrew)
                lettered = {i for i, t in enumerate(tokens) if builder.letters(t[0])}
                words = builder.english_spans(english)
                used_tokens, used_words = set(), set()
                continue
            if current is None:
                raise ValueError('a decision line needs a verse ("@ chapter:verse") above it')
            kind, rest = line[0], line[1:].strip()
            left, equals, right = rest.partition('=')
            if not equals or kind not in 'gst' or line[1:2] not in (' ', '\t'):
                raise ValueError('expected "g <words> = <phrase>", "s <words> = <reason>" or "t <phrase> = <reason>"')
            right, _, note = right.partition('//') if kind == 'g' else (right, '', '')
            right, note = right.strip(), note.strip()
            english = current['targetText']

            def take_tokens(fields):
                if not fields:
                    raise ValueError('needs Hebrew word numbers')
                indexes = []
                for field in fields:
                    if not field.isdigit() or int(field) not in lettered:
                        raise ValueError(f'{field} is not a Hebrew word number of this verse')
                    index = int(field)
                    if index in used_tokens:
                        raise ValueError(f'Hebrew word {index}:{tokens[index][0]} is already accounted for')
                    used_tokens.add(index)
                    indexes.append(index)
                return indexes

            def take_phrase(written):
                selector = builder.resolve_phrase(english, written)
                start, end = builder.phrase_range(english, selector)
                for k, (w, a, b) in enumerate(words):
                    if a >= start and b <= end:
                        if k in used_words:
                            raise ValueError(f'English word {w!r} is already accounted for')
                        used_words.add(k)
                return selector

            if kind == 'g':
                group = {'sourceTokens': take_tokens(left.split()),
                         'targetPhrases': [take_phrase(p) for p in right.split(' + ') if p.strip()]}
                if not group['targetPhrases']:
                    raise ValueError('a link needs an English phrase')
                if note:
                    group['draft' if builder.is_draft(note) else 'note'] = note
                current['groups'].append(group)
            elif not right:
                raise ValueError('needs a reason after "="')
            elif kind == 's':
                current['unmappedSource'].append({'tokens': take_tokens(left.split()), 'reason': right})
            else:
                current['unmappedTarget'].append({**take_phrase(left), 'reason': right})
        except ValueError as error:
            problems.append(f'line {number} ({ref}): {error}: {raw.strip()[:100]}')
    close()
    if resource is None:
        return None, problems or ['no "# Old Testament BSB review: <book> <chapter>" line']
    for ref in texts:
        if ref not in verses:
            problems.append(f'verse {ref} is missing from the text')
    resource['verses'] = {ref: verses[ref] for ref in texts if ref in verses}
    return resource, problems


def check_resource(resource, strict=False):
    rows, _ = chapter_texts(resource['book'], resource['chapter'])
    problems = []
    for ref, hebrew, english in rows:
        if ref not in resource['verses']:
            problems.append(f'{ref}: missing')
            continue
        problems += [f'{ref}: {problem}' for problem in builder.check_review_verse(resource['verses'][ref], hebrew, english)]
    extra = set(resource['verses']) - {ref for ref, _, _ in rows}
    problems += [f'{ref}: not a verse of the chapter' for ref in sorted(extra)]
    if strict and builder.review_drafts(resource):
        problems.append(f'{builder.review_drafts(resource)} draft line(s) left: review them before registering')
    return problems


def cmd_totext(args):
    book = book_name(args.book)
    path = review_path(book, args.chapter)
    resource = read(path) if path.exists() and not args.draft else draft_resource(book, args.chapter)
    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    Path(args.output).write_text(to_text(resource), encoding='utf-8')
    print(json.dumps({'output': str(args.output), 'from': str(path.relative_to(ROOT)) if path.exists() and not args.draft else 'draft',
                      'verses': len(resource['verses']), 'draftLines': builder.review_drafts(resource)}, ensure_ascii=False))


def cmd_fromtext(args):
    resource, problems = from_text(Path(args.text).read_text(encoding='utf-8'))
    if resource and not problems:
        problems = check_resource(resource)
    if problems:
        print('\n'.join(problems))
        print(json.dumps({'problems': len(problems)}))
        return 1
    output = Path(args.output) if args.output else review_path(resource['book'], resource['chapter'])
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(resource, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'output': str(output), 'verses': len(resource['verses']),
                      'groups': sum(len(v['groups']) for v in resource['verses'].values()),
                      'draftLines': builder.review_drafts(resource), 'problems': 0}, ensure_ascii=False))
    return 0


def cmd_check(args):
    path = Path(args.file) if args.file.endswith('.json') else review_path(book_name(args.file), args.chapter)
    problems = check_resource(read(path), strict=args.strict)
    print('\n'.join(problems) if problems else f'{path.name}: ok')
    return 1 if problems else 0


def cmd_register(args):
    book = book_name(args.book)
    path = review_path(book, args.chapter)
    if not path.exists():
        raise SystemExit(f'Missing {path.relative_to(ROOT)}: run fromtext first.')
    problems = check_resource(read(path), strict=True)
    if problems:
        print('\n'.join(problems))
        raise SystemExit('Fix the problems above before registering.')
    entry = {'file': path.name, 'sha256': sha(path), 'status': 'accepted'}
    for field, note in (('authorReceipt', args.author), ('independentPeer', args.peer)):
        note_path = ROOT / note
        if not note_path.is_file():
            raise SystemExit(f'Missing {field} note: {note}')
        entry[field] = {'file': note, 'sha256': sha(note_path)}
    registry = read(builder.REGISTRY)
    resources = [item for item in registry['resources'] if item['file'] != path.name] + [entry]
    registry['resources'] = sorted(resources, key=lambda item: item['file'])
    builder.REGISTRY.write_text(json.dumps(registry, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'registered': path.name, 'sha256': entry['sha256']}))
    if not args.no_build:
        subprocess.run([sys.executable, '-I', str(SCRIPTS / 'build-bsb-ot-links.py'), '--apply-reviews'], check=True)
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='command', required=True)
    t = sub.add_parser('totext', help='Write a chapter as review text')
    t.add_argument('book')
    t.add_argument('chapter', type=int)
    t.add_argument('output')
    t.add_argument('--draft', action='store_true', help='Start from the publisher-table draft even if a reviewed file exists')
    f = sub.add_parser('fromtext', help='Turn edited review text into reviewed-bsb-ot/<book>-<chapter>.json')
    f.add_argument('text')
    f.add_argument('--output', help='Write here instead of reviewed-bsb-ot/')
    c = sub.add_parser('check', help='Check a reviewed file')
    c.add_argument('file', help='A reviewed .json file, or a book name with a chapter')
    c.add_argument('chapter', type=int, nargs='?')
    c.add_argument('--strict', action='store_true', help='Also refuse draft lines')
    r = sub.add_parser('register', help='Register a finished chapter and re-apply the reviews')
    r.add_argument('book')
    r.add_argument('chapter', type=int)
    r.add_argument('--author', required=True, help='Author note, e.g. docs/word-links/claude-review-notes/bsb-ot/jonah-1.md')
    r.add_argument('--peer', required=True, help='Independent peer note')
    r.add_argument('--no-build', action='store_true', help='Only update the registry')
    args = parser.parse_args()
    return {'totext': cmd_totext, 'fromtext': cmd_fromtext, 'check': cmd_check, 'register': cmd_register}[args.command](args) or 0


if __name__ == '__main__':
    sys.exit(main())
