#!/usr/bin/env python3
"""Build the Scrivener 1894 Textus Receptus for the parallel reader and Word Study.

The source is Maurice A. Robinson's tagged Textus Receptus (public domain),
pinned at REVISION. Each `parsed/*.UTR` file holds one book: `chapter:verse`
followed by words in Robinson's unaccented transliteration, each followed by a
Strong's number (verbs add a tense-voice-mood code) and a {MORPH} tag. Where
the text has `| A | B |`, A is Stephanus 1550 and B is Scrivener 1894; this
build takes B everywhere. Tags after the closing bar apply to both readings.

Accents, breathings and capitals are borrowed from Nestle 1904 spellings of
the same word (see `supply_accents`); words without a match stay unaccented.
No punctuation is added: the source has none. Nestle 1904's elision mark
(δι’) is kept, and unmatched names are capitalised but stay unaccented.

Writes public/data/original-languages/greek-nt-tr.json (reader text) and
greek-concordance-tr.json (Word Study spans whose lemma indexes point into the
same lemma list as greek-concordance.json).

    python3 -I scripts/original-languages/build-greek-tr.py /path/to/greektext-textus-receptus
"""
import argparse
import collections
import difflib
import hashlib
import json
import os
import re
import tempfile
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'public/data/original-languages'
SOURCE_ID = 'TR1894'
REPOSITORY = 'https://github.com/byztxt/greektext-textus-receptus'
REVISION = '33af6e9361f8db0afd353714d05c75f44e5555b9'
# sha256 over "<file name>\0<sha256 of file>\n" for the 27 files in BOOKS order.
SOURCE_SHA256 = 'eb8c7b936fe83aeb796481fe4e3f1eb6ccb199f35580a8391f4769820b19cd76'
N1904_SHA256 = '3beee6abb6302f691110fe0fc949fc195593b999cf2d0e463c9b573c1bb67150'

BOOKS = [
    ('Matthew', 'MT'), ('Mark', 'MR'), ('Luke', 'LU'), ('John', 'JOH'), ('Acts', 'AC'),
    ('Romans', 'RO'), ('1 Corinthians', '1CO'), ('2 Corinthians', '2CO'), ('Galatians', 'GA'),
    ('Ephesians', 'EPH'), ('Philippians', 'PHP'), ('Colossians', 'COL'), ('1 Thessalonians', '1TH'),
    ('2 Thessalonians', '2TH'), ('1 Timothy', '1TI'), ('2 Timothy', '2TI'), ('Titus', 'TIT'),
    ('Philemon', 'PHM'), ('Hebrews', 'HEB'), ('James', 'JAS'), ('1 Peter', '1PE'), ('2 Peter', '2PE'),
    ('1 John', '1JO'), ('2 John', '2JO'), ('3 John', '3JO'), ('Jude', 'JUDE'), ('Revelation', 'RE'),
]

# Robinson's transliteration; v is final sigma.
TRANSLITERATION = str.maketrans('abgdezhqiklmnxoprstufcywv', 'αβγδεζηθικλμνξοπρστυφχψως')
REFERENCE = re.compile(r'(\d+):(\d+)$')
ALTERNATE_REFERENCE = re.compile(r'\(\d+:\d+\)$')
WORD = re.compile(r'\[?([a-z]+)\]?$')
NUMBER = re.compile(r'\d+$')
MORPH = re.compile(r'\{([A-Z0-9-]+)\}$')


def source_hashes(folder):
    files = {code: hashlib.sha256((folder / f'{code}.UTR').read_bytes()).hexdigest() for _, code in BOOKS}
    combined = hashlib.sha256(''.join(f'{code}.UTR\0{files[code]}\n' for _, code in BOOKS).encode()).hexdigest()
    return combined, files


def transliterate(word):
    assert re.fullmatch(r'[a-z]+', word), word
    assert 'v' not in word[:-1] and not word.endswith('s'), f'Unexpected sigma: {word}'
    return word.translate(TRANSLITERATION)


def split_verses(text):
    """Yield (chapter, verse, tokens) in source order."""
    current, tokens = None, []
    for token in text.split():
        match = REFERENCE.match(token)
        if match:
            if current:
                yield (*current, tokens)
            current, tokens = (int(match[1]), int(match[2])), []
        else:
            assert current, f'Text before the first reference: {token}'
            tokens.append(token)
    if current:
        yield (*current, tokens)


def reading_stream(tokens, reading='B'):
    """Common tokens plus one side of every `| A | B |` variant, in order.

    Alternate verse numbers in parentheses are another edition's verse breaks,
    not text, and are dropped."""
    keep = {'A': (0, 1), 'B': (0, 2)}[reading]
    state, stream = 0, []
    for token in tokens:
        if token == '|':
            state = (state + 1) % 3
        elif ALTERNATE_REFERENCE.match(token):
            continue
        elif state in keep:
            stream.append(token)
    assert state == 0, 'Unclosed variant bars'
    return stream


def parse_words(stream):
    """Group a reading stream into words with their Strong's numbers and morphs.

    Each word is followed by one or more groups `numbers {MORPH}`. In a verb
    group the last number is the tense-voice-mood code; every other number is
    a Strong's number (two for compounds such as 686 1065). 0 means none."""
    words, numbers = [], []

    def close_group(morph):
        nonlocal numbers
        assert words, 'Tag before the first word'
        values = numbers[:-1] if morph and morph.startswith('V-') else numbers
        if morph and morph.startswith('V-'):
            assert len(numbers) == 2 and 5600 <= int(numbers[-1]) < 5800, f'Verb tag: {numbers} {morph}'
        word = words[-1]
        for value in values:
            strong = str(int(value))
            if strong != '0' and strong not in word['strongs']:
                word['strongs'].append(strong)
        word['morphs'].append(morph)
        numbers = []

    for token in stream:
        if NUMBER.match(token):
            numbers.append(token)
        elif MORPH.match(token):
            close_group(MORPH.match(token)[1])
        else:
            match = WORD.match(token)
            assert match, f'Unknown token: {token}'
            assert '[' not in token and ']' not in token, f'Bracketed subscription in the selected reading: {token}'
            if numbers:
                close_group(None)
            words.append({'source': match[1], 'greek': transliterate(match[1]), 'strongs': [], 'morphs': []})
    if numbers:
        close_group(None)
    return words


def parse_book(text, reading='B'):
    verses = []
    for chapter, verse, tokens in split_verses(text):
        verses.append({'chapter': chapter, 'verse': verse, 'words': parse_words(reading_stream(tokens, reading))})
    keys = [(item['chapter'], item['verse']) for item in verses]
    assert len(keys) == len(set(keys)), 'Repeated verse reference'
    return verses


ELISION = '\u2019'  # the elision mark Nestle 1904 uses (δι’)
ELISION_MARKS = ELISION + '\u02bc'
# Elided prepositions and particles (unaccented, ς as σ); Nestle 1904's own
# elided forms are added in `n1904_verses`.
ELIDED = {'δι', 'αλλ', 'απ', 'αφ', 'επ', 'εφ', 'κατ', 'καθ', 'μετ', 'μεθ', 'παρ', 'υπ', 'υφ',
          'αντ', 'ανθ', 'ουδ', 'μηδ',
          'χρησθ'}  # χρηστά before ὁμιλίαι in Menander's line, 1 Corinthians 15:33


def plain(text):
    """Unaccented, lower-case comparison form: ῷ, Ὦ and ω are equal; ς is σ;
    an elision mark is not a letter (δι’ is δι)."""
    decomposed = unicodedata.normalize('NFD', ''.join(ch for ch in text if ch not in ELISION_MARKS))
    return ''.join(ch for ch in decomposed if not unicodedata.combining(ch)).lower().replace('ς', 'σ')


def letters(text):
    """N1904 token without punctuation; a final elision mark stays (δι’)."""
    kept = ''.join(ch for ch in text if unicodedata.category(ch)[0] in 'LM' or ch in ELISION_MARKS)
    assert not any(ch in ELISION_MARKS for ch in kept[:-1]), f'Elision mark inside a word: {text}'
    return kept


def elide(word, form):
    """An unmatched elided preposition or particle takes Nestle 1904's mark."""
    if word['plain'] in ELIDED and word['plain'][-1] not in 'νσρκ' and not form.endswith(tuple(ELISION_MARKS)):
        return form + ELISION
    return form


def capitalise_name(word, form, lemmas):
    """An unmatched name keeps its letters and gains a capital: Robinson's N-PRI
    tag, or a Nestle 1904 lemma written with a capital (Ἰωάνης)."""
    name = 'N-PRI' in word['morphs'] or any(lemma['lemma'][:1].isupper() for lemma in lemmas)
    return form[:1].upper() + form[1:] if name and not form[:1].isupper() else form


GRAVE, ACUTE = '\u0300', '\u0301'
VOWELS = set('αεηιουω')


def positional(text):
    """Spelling with the accent changes that depend only on a word's place in
    a sentence removed: a grave is an acute, a capital is lower case, and an
    acute on the final vowel (as before an enclitic: εἶπέν μοι, ἔν τινι) is
    dropped. Two N1904 spellings with the same result are one spelling."""
    decomposed = list(unicodedata.normalize('NFD', text.lower()).replace(GRAVE, ACUTE))
    vowels = [i for i, ch in enumerate(decomposed) if ch in VOWELS]
    if vowels:
        i = vowels[-1] + 1
        while i < len(decomposed) and unicodedata.combining(decomposed[i]):
            if decomposed[i] == ACUTE:
                del decomposed[i]
                break
            i += 1
    return unicodedata.normalize('NFC', ''.join(decomposed))


def inscription(form):
    """Nestle 1904 prints inscriptions in unaccented capitals (ΙΗΣΟΥΣ)."""
    return not any(ch.islower() for ch in form)


def n1904_verses(corpus, concordance):
    """{(book, chapter, verse): [(form, plain form, strongs set, lemma index)]}."""
    lemmas = concordance['lemmas']
    spans = {book['name']: book['verses'] for book in concordance['books']}
    result = {}
    for book in corpus['books']:
        for chapter in book['chapters']:
            for verse in chapter['verses']:
                words = []
                for start, end, lemma in spans[book['name']][f"{chapter['number']}:{verse['number']}"]:
                    form = letters(verse['text'][start:end])
                    if form.endswith(tuple(ELISION_MARKS)):
                        ELIDED.add(plain(form))
                    if form:
                        words.append((form, plain(form), {str(int(s)) for s in lemmas[lemma]['strongs']}, lemma))
                result[(book['name'], chapter['number'], verse['number'])] = words
    return result


class GlobalForms:
    """Unaccented form + Strong's -> N1904 spelling, used only when unique.

    Spellings that differ only by `positional` accent changes count as one
    spelling; the most frequent of them is used. Inscriptions are left out."""

    def __init__(self, verses):
        self.forms = collections.defaultdict(collections.Counter)
        self.lemmas = collections.defaultdict(collections.Counter)
        self.strong_lemmas = collections.defaultdict(collections.Counter)
        for words in verses.values():
            for form, key, strongs, lemma in words:
                for strong in strongs:
                    if not inscription(form):
                        self.forms[(key, strong)][form] += 1
                    self.lemmas[(key, strong)][lemma] += 1
                    self.strong_lemmas[strong][lemma] += 1

    def spelling(self, key, strongs):
        counts = collections.Counter()
        for strong in strongs:
            counts.update(self.forms.get((key, strong), {}))
        if len({positional(form) for form in counts}) != 1:
            return None, 0
        return max(counts, key=lambda form: (counts[form], form)), len(counts)

    def sentence_capital(self, form, key, strongs):
        """A capital that only starts an N1904 paragraph: the same spelling is
        more often lower case (Καὶ, Ἐν), unlike a name (Ἰησοῦς, Θεός)."""
        if not form[:1].isupper() or inscription(form):
            return False
        same = positional(form)
        upper = lower = 0
        for strong in strongs:
            for other, count in self.forms.get((key, strong), {}).items():
                if positional(other) == same:
                    if other[:1].isupper():
                        upper += count
                    else:
                        lower += count
        return lower > upper

    def lemma(self, key, strong):
        """Most frequent N1904 lemma for this form and number, else for the number."""
        for counts in (self.lemmas.get((key, strong)), self.strong_lemmas.get(strong)):
            if counts:
                return max(counts, key=lambda lemma: (counts[lemma], -lemma))
        return None


def lower_first(form):
    return form[:1].lower() + form[1:]


def final_acute(form):
    """A grave stands only before another word; the last word of a verse takes an acute."""
    decomposed = unicodedata.normalize('NFD', form)
    return unicodedata.normalize('NFC', decomposed.replace(GRAVE, ACUTE)) if GRAVE in decomposed else form


def supply_accents(words, n1904_words, forms):
    """Return [(spelling, kind, matched N1904 lemma or None)] for one verse.

    kind is 'verse' (same unaccented form with a shared Strong's number in the
    same N1904 verse), 'global' (the GlobalForms table has one spelling),
    'global-positional' (it has positional variants of one spelling) or
    'none'. Within the verse the two word sequences are aligned first, so a
    repeated word takes the spelling of its own counterpart. A paragraph
    capital (Καὶ) is kept only where the TR word follows the same word as in
    N1904, or both open their verse; elsewhere it is lower case."""
    compatible = lambda tr, n: tr['plain'] == n[1] and bool(set(tr['strongs']) & n[2])
    for word in words:
        word['plain'] = plain(word['greek'])
    matched = {}
    matcher = difflib.SequenceMatcher(None, [w['plain'] for w in words], [n[1] for n in n1904_words], autojunk=False)
    for block in matcher.get_matching_blocks():
        for offset in range(block.size):
            i, j = block.a + offset, block.b + offset
            if compatible(words[i], n1904_words[j]):
                matched[i] = j
    used = set(matched.values())
    result = []
    for i, word in enumerate(words):
        j = matched.get(i)
        same_context = j is not None and ((i == 0 and j == 0) or (i > 0 and matched.get(i - 1) == j - 1))
        if j is None:
            candidates = [k for k, n in enumerate(n1904_words) if compatible(word, n)]
            unused = [k for k in candidates if k not in used]
            j = (unused or candidates or [None])[0]
            if j is not None:
                used.add(j)
        if j is not None:
            form, kind, lemma = n1904_words[j][0], 'verse', n1904_words[j][3]
        else:
            spelling, variants = forms.spelling(word['plain'], word['strongs'])
            form, kind, lemma = ((spelling, 'global' if variants == 1 else 'global-positional', None) if spelling
                                 else (word['greek'], 'none', None))
        if kind != 'none' and not same_context and forms.sentence_capital(form, word['plain'], word['strongs']):
            form = lower_first(form)
        result.append((form, kind, lemma))
    if result:
        result[-1] = (final_acute(result[-1][0]), *result[-1][1:])
    return result


def load_n1904():
    corpus = json.loads((DATA / 'greek-nt-n1904.json').read_text(encoding='utf-8'))
    concordance = json.loads((DATA / 'greek-concordance.json').read_text(encoding='utf-8'))
    assert corpus['sources'][0]['sha256'] == concordance['sourceSha256'] == N1904_SHA256, 'Unexpected N1904 source'
    return corpus, concordance


def english_references(path=ROOT / 'public/data/translations/KJV.json'):
    corpus = json.loads(path.read_text(encoding='utf-8'))
    names = {name for name, _ in BOOKS}
    return {(book['name'], chapter['number'], verse['number'])
            for book in corpus['books'] if book['name'] in names
            for chapter in book['chapters'] for verse in chapter['verses']}


def build(folder, corpus=None, concordance=None, check_source=True):
    folder = Path(folder) / 'parsed'
    combined, _ = source_hashes(folder)
    if check_source:
        assert combined == SOURCE_SHA256, f'Source files differ from the pinned revision ({combined})'
    if corpus is None:
        corpus, concordance = load_n1904()
    n1904 = n1904_verses(corpus, concordance)
    forms = GlobalForms(n1904)
    base_lemmas = concordance['lemmas']
    lemmas = [dict(lemma) for lemma in base_lemmas]
    appended = {}
    lemma_for_strong = {}

    def strong_lemma(key, strong, matched):
        if matched is not None and strong in {str(int(s)) for s in base_lemmas[matched]['strongs']}:
            return matched
        index = forms.lemma(key, strong)
        if index is not None:
            return index
        if strong not in appended:
            appended[strong] = len(lemmas)
            lemmas.append({'lemma': f'G{strong}', 'strongs': [strong]})
        return appended[strong]

    counts = collections.Counter()
    unaccented = collections.Counter()
    text_books, concordance_books = [], []
    for name, code in BOOKS:
        verses = parse_book((folder / f'{code}.UTR').read_text(encoding='ascii'))
        chapters = collections.OrderedDict()
        spans = {}
        for item in verses:
            words = item['words']
            assert words, f"Empty verse: {name} {item['chapter']}:{item['verse']}"
            spellings = supply_accents(words, n1904.get((name, item['chapter'], item['verse']), []), forms)
            offset, parts, rows = 0, [], []
            for word, (spelling, kind, matched) in zip(words, spellings):
                assert plain(spelling) == word['plain'], (spelling, word['greek'])
                counts[f'accents:{kind}'] += 1
                if kind == 'none':
                    unaccented[word['greek']] += 1
                end = offset + len(spelling)
                indexes = []
                for strong in word['strongs']:
                    index = strong_lemma(word['plain'], strong, matched)
                    if index not in indexes:
                        indexes.append(index)
                if not indexes:
                    counts['words:withoutStrongs'] += 1
                if kind == 'none':
                    named = capitalise_name(word, spelling, [lemmas[i] for i in indexes if i < len(base_lemmas)])
                    elided = elide(word, named)
                    counts['names:capitalised'] += named != spelling
                    counts['elision:added'] += elided != named
                    spelling = elided
                    end = offset + len(spelling)
                elif spelling.endswith(tuple(ELISION_MARKS)):
                    counts['elision:borrowed'] += 1
                for index in indexes:
                    rows.append([offset, end, index])
                    counts['lemmas:appended' if index >= len(base_lemmas) else 'lemmas:n1904'] += 1
                parts.append(spelling)
                offset = end + 1
            text = ' '.join(parts)
            chapters.setdefault(item['chapter'], []).append({'number': item['verse'], 'text': text})
            spans[f"{item['chapter']}:{item['verse']}"] = rows
            counts['words'] += len(words)
            counts['verses'] += 1
        assert list(chapters) == list(range(1, len(chapters) + 1)), f'Chapter order: {name}'
        text_books.append({'name': name, 'sourceId': SOURCE_ID,
                           'chapters': [{'number': number, 'verses': verses} for number, verses in chapters.items()]})
        concordance_books.append({'name': name, 'verses': spans})
    return {'books': text_books, 'concordanceBooks': concordance_books, 'lemmas': lemmas,
            'appended': appended, 'counts': counts, 'unaccented': unaccented, 'sourceSha256': combined}


def verse_differences(books, n1904_corpus, english):
    def references(corpus_books):
        return {(book['name'], chapter['number'], verse['number'])
                for book in corpus_books for chapter in book['chapters'] for verse in chapter['verses']}
    tr = references(books)
    n1904 = references(n1904_corpus['books'])
    label = lambda refs: [f'{b} {c}:{v}' for b, c, v in sorted(refs, key=lambda r: ([n for n, _ in BOOKS].index(r[0]), r[1], r[2]))]
    return {'notInN1904': label(tr - n1904), 'onlyInN1904': label(n1904 - tr),
            'notInEnglish': label(tr - english), 'englishWithoutTR': label(english - tr)}


def source_metadata(result):
    counts = result['counts']
    accents = {
        'method': ('Robinson’s source is unaccented. Accents, breathings and capitals are borrowed from the '
                   'Nestle 1904 spelling of the same word: first the same unaccented form (case and accents '
                   'ignored) with the same Strong’s number in the same Nestle 1904 verse, aligned in word order; '
                   'otherwise a table built from all of Nestle 1904 (unaccented form + Strong’s number → spelling), '
                   'used only when that spelling is unique. Accent changes that depend only on the word’s place '
                   'in a sentence do not count as another spelling (grave for acute, a capital, an acute added '
                   'to the final syllable before an enclitic); the most frequent of them is used. Nestle 1904’s '
                   'capitalised inscriptions are not in the table. A capital that only opens a Nestle 1904 '
                   'paragraph (Καὶ, Ἐν) is kept where the word follows the same word as in Nestle 1904 or both '
                   'open the verse, and is lower case elsewhere. A grave on the last word of a verse becomes '
                   'acute. Nestle 1904’s elision mark is kept (δι’), and added to an unmatched elided preposition or '
                   'particle. Words without a match are left unaccented; a name among them is capitalised (Robinson’s '
                   'N-PRI tag, or a capitalised Nestle 1904 lemma for its Strong’s number). No punctuation is added.'),
        'verseLocal': counts['accents:verse'],
        'global': counts['accents:global'] + counts['accents:global-positional'],
        'globalOneSpelling': counts['accents:global'],
        'globalPositionalVariants': counts['accents:global-positional'],
        'unaccented': counts['accents:none'],
        'unaccentedNamesCapitalised': counts['names:capitalised'],
        'elisionBorrowed': counts['elision:borrowed'],
        'elisionAdded': counts['elision:added'],
        'sourceId': 'N1904',
        'sourceSha256': N1904_SHA256,
    }
    return {
        'id': SOURCE_ID,
        'name': 'Textus Receptus (Scrivener 1894)',
        'language': 'Greek', 'languageCode': 'grc', 'direction': 'ltr',
        'edition': ('Scrivener 1894 Textus Receptus, via Maurice A. Robinson’s tagged Textus Receptus: the second '
                    'reading at every | Stephanus 1550 | Scrivener 1894 | variant.'),
        'url': f'{REPOSITORY}/tree/{REVISION}/parsed',
        'repository': REPOSITORY,
        'revision': REVISION,
        'sha256': result['sourceSha256'],
        'license': 'Public domain',
        'licenseNote': 'Public Domain. Copy freely. (source README)',
        'attribution': ('Frederick H. A. Scrivener, 1894; tagged text by Maurice A. Robinson; maintained by '
                        'Ulrik Sandborg-Petersen.'),
        'versification': 'English (KJV) verse numbers, as given by the source',
        'accents': accents,
    }


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as target:
        target.write((json.dumps(value, ensure_ascii=False, separators=(',', ':')) + '\n').encode())
        temporary = Path(target.name)
    os.chmod(temporary, 0o644)
    os.replace(temporary, path)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('source', type=Path, help='Clone of greektext-textus-receptus at the pinned revision')
    parser.add_argument('--text-output', type=Path, default=DATA / 'greek-nt-tr.json')
    parser.add_argument('--concordance-output', type=Path, default=DATA / 'greek-concordance-tr.json')
    args = parser.parse_args()
    corpus, concordance = load_n1904()
    result = build(args.source, corpus, concordance)
    source = source_metadata(result)
    text = {'translation': 'ORIGINAL', 'name': 'Original languages', 'schemaVersion': 1,
            'coverage': 'New Testament', 'sources': [source], 'books': result['books']}
    index = {'schemaVersion': 1, 'sourceId': SOURCE_ID, 'sourceSha256': result['sourceSha256'],
             'revision': REVISION, 'license': 'Public domain',
             'lemmaSource': {'sourceId': 'N1904', 'sourceSha256': N1904_SHA256,
                             'sharedLemmas': len(concordance['lemmas']),
                             'note': 'Lemma indexes below sharedLemmas are the same as in greek-concordance.json. '
                                     'Later entries are Strong’s numbers Nestle 1904 lacks, labelled by number.'},
             'lemmas': result['lemmas'], 'books': result['concordanceBooks']}
    write_json(args.text_output, text)
    write_json(args.concordance_output, index)
    counts = result['counts']
    differences = verse_differences(result['books'], corpus, english_references())
    print(json.dumps({
        'books': len(result['books']),
        'chapters': sum(len(book['chapters']) for book in result['books']),
        'verses': counts['verses'], 'words': counts['words'],
        'accents': {key: value for key, value in source['accents'].items() if isinstance(value, int)},
        'lemmaSpans': {'n1904': counts['lemmas:n1904'], 'appended': counts['lemmas:appended']},
        'appendedStrongs': sorted(result['appended'], key=int),
        'wordsWithoutStrongs': counts['words:withoutStrongs'],
        'mostCommonUnaccented': result['unaccented'].most_common(15),
        'verseDifferences': differences,
        'bytes': {'text': args.text_output.stat().st_size, 'concordance': args.concordance_output.stat().st_size},
    }, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
