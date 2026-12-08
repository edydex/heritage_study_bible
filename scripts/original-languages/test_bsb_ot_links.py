#!/usr/bin/env python3
"""Unit checks for build-bsb-ot-links.py (Old Testament BSB draft links)."""
import importlib.util
import tempfile
import unittest
from decimal import Decimal
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('build_bsb_ot_links', HERE / 'build-bsb-ot-links.py')
builder = importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)

# Jonah 1:1 as installed, and Berean's rows for it (Hebrew order, BSB order).
JONAH = 'וַֽיְהִי֙ דְּבַר־יְהוָ֔ה אֶל־יוֹנָ֥ה בֶן־אֲמִתַּ֖י לֵאמֹֽר׃'
JONAH_BSB = 'Now the word of the LORD came to Jonah son of Amittai, saying,'
JONAH_ROWS = [(1, 3, 'וַֽיְהִי֙', 'came'), (2, 1, 'דְּבַר־', 'Now the word'), (3, 2, 'יְהוָ֔ה', 'of the LORD'),
              (4, 4, 'אֶל־', 'to'), (5, 5, 'יוֹנָ֥ה', 'Jonah'), (6, 6, 'בֶן־', 'son'), (7, 7, 'אֲמִתַּ֖י', 'of Amittai'),
              (8, 8, 'לֵאמֹֽר׃', 'saying')]
WORDS = JONAH.replace('־', '־ ').split()  # the installed words, maqqef kept with the first


def row(heb, bsb, word, english):
    return {'hebSort': Decimal(str(heb)), 'bsbSort': bsb, 'language': 'Hebrew', 'word': word, 'strongs': '', 'english': f' {english} '}


def rows(data):
    return [row(*item) for item in data]


def linked(entry):
    """Hebrew word(s) -> English phrase(s) for each group."""
    source, target = entry['sourceText'], entry['targetText']
    return {' '.join(source[a:b] for a, b in group.get('sourceRanges', [group['source']])):
            ' … '.join(target[a:b] for a, b in group.get('targetRanges', [group['target']])) for group in entry['groups']}


class Tokens(unittest.TestCase):
    def test_split_at_spaces_and_after_maqqef(self):
        tokens = builder.hebrew_tokens('דְּבַר־יְהוָ֔ה אֶל־יוֹנָ֥ה')
        self.assertEqual([t[0] for t in tokens], ['דְּבַר־', 'יְהוָ֔ה', 'אֶל־', 'יוֹנָ֥ה'])
        self.assertEqual(tokens[1][1:], (7, 14))

    def test_letters_ignore_vowels_accents_and_punctuation(self):
        self.assertEqual(builder.letters('לֵאמֹֽר׃'), 'לאמר')
        self.assertEqual(builder.letters('מִפְּנֵ֤י׀'), 'מפני')
        # The table can carry the paragraph letter after the verse end.
        self.assertEqual(builder.table_letters('בְשָׁנָֽה׃פ'), 'בשנה')


class Alignment(unittest.TestCase):
    def test_every_jonah_phrase_links_to_its_own_word(self):
        entry, stats, details = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS), chapter=1, verse=1)
        self.assertNotIn('partial', entry)
        self.assertEqual(linked(entry), {
            'וַֽיְהִי֙': 'came', 'דְּבַר־': 'Now the word', 'יְהוָ֔ה': 'of the LORD', 'אֶל־': 'to', 'יוֹנָ֥ה': 'Jonah',
            'בֶן־': 'son', 'אֲמִתַּ֖י': 'of Amittai', 'לֵאמֹֽר׃': 'saying'})
        group = entry['groups'][1]
        self.assertEqual(group['method'], 'publisher-table-draft')
        start = JONAH.index('דְּבַר־')
        self.assertEqual(group['sourceAnchors'], [{'chapter': 1, 'verse': 1, 'startOffset': start, 'endOffset': start + 7, 'text': 'דְּבַר־'}])
        self.assertEqual(group['source'], [start, start + 7])
        self.assertEqual(len({g['id'] for g in entry['groups']}), len(entry['groups']))
        self.assertEqual(stats['hebrewWordsUnmatched'], 0)

    def test_different_vowels_and_accents_still_align(self):
        unpointed = [(h, b, builder.letters(w) + ('־' if w.endswith('־') else ''), e) for h, b, w, e in JONAH_ROWS]
        entry, _, details = builder.link_verse(JONAH, JONAH_BSB, rows(unpointed), chapter=1, verse=1)
        self.assertEqual(len(entry['groups']), 8)
        self.assertEqual(details['installed'], [])

    def test_a_different_consonant_leaves_that_word_unmatched_and_recorded(self):
        changed = [(h, b, 'יוֹנָך' if e == 'Jonah' else w, e) for h, b, w, e in JONAH_ROWS]
        entry, stats, details = builder.link_verse(JONAH, JONAH_BSB, rows(changed), chapter=1, verse=1)
        self.assertNotIn('Jonah', linked(entry).values())
        self.assertEqual(len(entry['groups']), 7)
        self.assertEqual(details['installed'], ['יוֹנָ֥ה'])
        self.assertEqual(details['table'], ['יוֹנָך'])
        self.assertEqual(entry['partial']['matchedHebrewWords'], 7)
        self.assertEqual(stats['phrasesHebrewUnmatched'], 1)

    def test_repeated_words_without_a_unique_counterpart_stay_unmatched(self):
        entry, stats, details = builder.link_verse('הַמַּ֖יִם הַמַּ֖יִם', 'the waters', [row(1, 1, 'הַמַּ֖יִם', 'the waters')], chapter=1, verse=1)
        self.assertIsNone(entry)
        self.assertEqual(stats['hebrewWordsUnmatched'], 2)

    def test_paragraph_letter_and_word_division_are_resolved_but_recorded(self):
        text = 'אַחֲרֵי כֵ֔ן הָיָ֑ה גָּ֑בֶר'
        table = [row(1, 1, 'אַחֲרֵיכֵ֔ן', 'Afterward'), row(2, 2, 'הָיָ֑ה', 'there was'), row(3, 3, 'גָּ֑בֶרס', 'a man')]
        entry, _, details = builder.link_verse(text, 'Afterward there was a man', table, chapter=1, verse=1)
        self.assertEqual(linked(entry), {'אַחֲרֵי כֵ֔ן': 'Afterward', 'הָיָ֑ה': 'there was', 'גָּ֑בֶר': 'a man'})
        joined = entry['groups'][0]
        after, then = text.index('אַחֲרֵי'), text.index('כֵ֔ן')
        self.assertEqual(joined['sourceRanges'], [[after, after + len('אַחֲרֵי')], [then, then + len('כֵ֔ן')]])
        self.assertEqual(joined['source'], joined['sourceRanges'][0])
        self.assertEqual([a['text'] for a in joined['sourceAnchors']], ['אַחֲרֵי', 'כֵ֔ן'])
        self.assertEqual(details['resolved'], [['אַחֲרֵי כֵ֔ן', 'אַחֲרֵיכֵ֔ן'], ['גָּ֑בֶר', 'גָּ֑בֶרס']])
        # One installed word written as two table words keeps both phrases.
        text = 'כְּדָרלָעֹ֔מֶר'
        table = [row(1, 1, 'כְּדָר־', 'Chedor'), row(2, 2, 'לָעֹ֔מֶר', 'laomer')]
        entry, _, _ = builder.link_verse(text, 'Chedor laomer', table, chapter=1, verse=1)
        self.assertEqual(entry['groups'][0]['targetRanges'], [[0, 6], [7, 13]])

    def test_an_ambiguous_division_is_not_guessed(self):
        self.assertEqual(len(builder.division_parses(['אב', 'ג'], ['אבג'])), 1)
        self.assertEqual(builder.division_parses(['א', 'ב'], ['ג']), [])


class Phrases(unittest.TestCase):
    def test_a_changed_phrase_is_left_unlinked(self):
        entry, stats, details = builder.link_verse(JONAH, JONAH_BSB.replace('word', 'message'), rows(JONAH_ROWS), chapter=1, verse=1)
        self.assertNotIn('דְּבַר־', linked(entry))
        self.assertEqual(stats['phrasesUnmatched'], 1)
        self.assertEqual(details['phrases'], ['Now the word'])

    def test_a_phrase_must_stay_contiguous(self):
        entry, stats, _ = builder.link_verse(JONAH, JONAH_BSB.replace('of the LORD', 'of the great LORD'), rows(JONAH_ROWS), chapter=1, verse=1)
        self.assertNotIn('יְהוָ֔ה', linked(entry))
        self.assertEqual(stats['phrasesUnmatched'], 1)

    def test_untranslated_and_merged_rows_carry_no_link(self):
        text = 'בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם'
        table = [row(1, 1, 'בְּרֵאשִׁ֖ית', 'In the beginning'), row(2, 3, 'בָּרָ֣א', 'created'), row(3, 2, 'אֱלֹהִ֑ים', 'God'),
                 row(4, 4, 'אֵ֥ת', '-'), row(5, 5, 'הַשָּׁמַ֖יִם', 'the heavens')]
        entry, stats, _ = builder.link_verse(text, 'In the beginning God created the heavens.', table, chapter=1, verse=1)
        self.assertNotIn('אֵ֥ת', linked(entry))
        self.assertEqual(linked(entry)['בָּרָ֣א'], 'created')
        self.assertEqual(stats['untranslatedRows'], 1)
        self.assertNotIn('partial', entry)

    def test_markup_inside_a_cell_is_not_english(self):
        self.assertEqual(builder.english_phrase(' and Aram. <p class=|list2|>[The sons of Aram:] '), 'and Aram.  [The sons of Aram:]')

    def test_psalm_titles_align_but_are_never_linked(self):
        title = 'מִזְמ֥וֹר לְדָוִ֑ד'
        table = [row(1, 1, 'מִזְמ֥וֹר', 'A Psalm'), row(2, 2, 'לְדָוִ֑ד', 'of David'), row(3, 3, 'יְ֭הוָה', 'O LORD')]
        entry, stats, _ = builder.link_verse('יְ֭הוָה', 'O LORD', table, title_text=title, chapter=3, verse=1)
        self.assertEqual(linked(entry), {'יְ֭הוָה': 'O LORD'})
        self.assertEqual(stats['titleWords'], 2)
        self.assertNotIn('partial', entry)
        # A title printed inside verse 1 of the installed Hebrew (Psalm 23).
        entry, stats, _ = builder.link_verse(title + ' יְ֭הוָה', 'O LORD', table, chapter=23, verse=1, psalm_first=True)
        self.assertEqual(linked(entry), {'יְ֭הוָה': 'O LORD'})
        self.assertEqual(stats['phrasesPsalmTitle'], 2)
        self.assertEqual(stats['phrasesUnmatched'], 0)


class VariantPlaces(unittest.TestCase):
    def place(self, kind, words=(), neighbours=()):
        def word(start, end):
            return {'chapter': 1, 'verse': 1, 'start': start, 'end': end, 'id': 'x'}
        return {'id': 'jonah-test', 'kind': kind, 'words': [word(*w) for w in words], 'neighbours': [word(*w) for w in neighbours]}

    def test_words_of_a_place_the_bsb_follows_elsewhere_are_not_linked(self):
        start = JONAH.index('יוֹנָ֥ה')
        place = self.place('substitution', words=[(start, start + len('יוֹנָ֥ה'))])
        entry, stats, _ = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS), places=[place], chapter=1, verse=1)
        self.assertNotIn('יוֹנָ֥ה', linked(entry))
        self.assertEqual(entry['variantPlaces'], ['jonah-test'])
        self.assertEqual(stats['phrasesVariantSkipped'], 1)
        self.assertIn('partial', entry)
        # Places in another verse do not apply here.
        entry, _, _ = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS), places=[place], chapter=1, verse=2)
        self.assertIn('יוֹנָ֥ה', linked(entry))

    def test_an_addition_skips_its_anchor_and_a_bracketed_neighbour(self):
        table = [(h, b, w, 'Jonah [the prophet]' if e == 'Jonah' else e) for h, b, w, e in JONAH_ROWS]
        start = JONAH.index('בֶן־')
        place = self.place('addition', neighbours=[(start, start + len('בֶן־'))])
        bsb = JONAH_BSB.replace('Jonah', 'Jonah the prophet')
        entry, _, _ = builder.link_verse(JONAH, bsb, rows(table), places=[place], chapter=1, verse=1)
        self.assertNotIn('בֶן־', linked(entry))
        self.assertNotIn('יוֹנָ֥ה', linked(entry))
        self.assertIn('אֲמִתַּ֖י', linked(entry))


class Table(unittest.TestCase):
    def test_rows_are_grouped_by_verse_with_english_book_names(self):
        header = ['Heb Sort', 'Greek Sort', 'BSB Sort', 'Verse', 'Language', 'WLC', 'WLC2', 'Translit', 'Parsing', 'Parsing',
                  'Str Heb', 'Str Grk', 'VerseId', 'Hdg', 'Crossref', 'Par', 'Space', 'begQ', ' BSB version ', 'pnc', 'endQ',
                  'footnotes', 'End text']
        lines = [header,
                 ['339185', '0', '335187', '14000', 'Hebrew', 'מִזְמ֥וֹר', '', '', '', '', '4210', '', 'Psalm 3:1'] + [''] * 5 + [' A Psalm '] + [''] * 4,
                 ['339186.5', '0', '335188', '14000', 'Hebrew', 'לְדָוִ֑ד', '', '', '', '', '1732', '', ''] + [''] * 5 + [' of David '] + [''] * 4,
                 ['0', '1', '1', '23146', 'Greek', 'Βίβλος', '', '', '', '', '', '976', 'Matthew 1:1'] + [''] * 5 + [' book '] + [''] * 4]
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / 'table.tsv'
            path.write_text('\r\n'.join('\t'.join(line) for line in lines) + '\r\n', encoding='utf-8')
            table = builder.read_table(path)
        self.assertEqual(list(table), [('Psalms', 3, 1)])
        self.assertEqual([r['hebSort'] for r in table[('Psalms', 3, 1)]], [Decimal('339185'), Decimal('339186.5')])
        self.assertEqual(table[('Psalms', 3, 1)][1]['english'], ' of David ')


if __name__ == '__main__':
    unittest.main()
