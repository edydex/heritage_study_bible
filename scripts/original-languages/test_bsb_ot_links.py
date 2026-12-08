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
# The table's parsing for those rows (column 8).
JONAH_PARSING = ['Conj-w | V-Qal-ConsecImperf-3ms', 'N-msc', 'N-proper-ms', 'Prep', 'N-proper-ms', 'N-msc', 'N-proper-ms',
                 'Prep-l | V-Qal-Inf']


def row(heb, bsb, word, english, parse='', strongs=''):
    return {'hebSort': Decimal(str(heb)), 'bsbSort': bsb, 'language': 'Hebrew', 'word': word, 'parse': parse,
            'strongs': strongs, 'english': f' {english} '}


def rows(data, parsing=None):
    return [row(*item, parse=parsing[i] if parsing else '') for i, item in enumerate(data)]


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
        # Compact groups: id, sourceAnchors and the default method are derived by the reader.
        group = entry['groups'][1]
        start = JONAH.index('דְּבַר־')
        self.assertEqual(group, {'source': [start, start + 7], 'target': [0, 12]})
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
        self.assertEqual(details['resolved'], [['אַחֲרֵי כֵ֔ן', 'אַחֲרֵיכֵ֔ן'], ['גָּ֑בֶר', 'גָּ֑בֶרס']])
        # One installed word written as two table words keeps both phrases.
        text = 'כְּדָרלָעֹ֔מֶר'
        table = [row(1, 1, 'כְּדָר־', 'Chedor'), row(2, 2, 'לָעֹ֔מֶר', 'laomer')]
        entry, _, _ = builder.link_verse(text, 'Chedor laomer', table, chapter=1, verse=1)
        self.assertEqual(entry['groups'][0]['target'], [0, 13])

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

    def test_untranslated_rows_carry_no_link(self):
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


class FoldedWords(unittest.TestCase):
    TEXT = 'וַיַּבְדֵּ֣ל אֱלֹהִ֔ים בֵּ֥ין הָא֖וֹר וּבֵ֥ין הַחֹֽשֶׁךְ׃'
    ENGLISH = 'and He separated the light from the darkness.'

    def test_a_repeated_word_joins_the_previous_row(self):
        # Genesis 1:4: בֵּין … וּבֵין → "from"; the table marks the first '. . .'.
        table = [row(1, 2, 'וַיַּבְדֵּ֣ל', 'separated'), row(2, 1, 'אֱלֹהִ֔ים', 'and He'),
                 row(3, 6, 'בֵּ֥ין', '. . .', strongs='996'), row(4, 3, 'הָא֖וֹר', 'the light'),
                 row(5, 5, 'וּבֵ֥ין', 'from', strongs='996'), row(6, 7, 'הַחֹֽשֶׁךְ׃', 'the darkness')]
        entry, stats, _ = builder.link_verse(self.TEXT, self.ENGLISH, table, chapter=1, verse=4)
        self.assertEqual(linked(entry)['בֵּ֥ין וּבֵ֥ין'], 'from')
        folded = next(g for g in entry['groups'] if 'sourceRanges' in g)
        self.assertEqual(folded['method'], 'publisher-table-draft+folded')
        self.assertEqual(stats['foldedLinked'], 1)
        self.assertEqual(stats['folded:repeated-word'], 1)

    def test_vvv_joins_the_next_row_only_when_it_is_the_hebrew_neighbour(self):
        text = 'וַיִּקְרָ֧א הָֽאָדָ֛ם שֵׁ֥ם אִשְׁתּ֖וֹ'
        table = [row(1, 2, 'וַיִּקְרָ֧א', 'vvv'), row(2, 1, 'הָֽאָדָ֛ם', 'Adam'), row(3, 3, 'שֵׁ֥ם', 'named'), row(4, 4, 'אִשְׁתּ֖וֹ', 'his wife')]
        entry, stats, _ = builder.link_verse(text, 'Adam named his wife', table, chapter=3, verse=20)
        self.assertNotIn('וַיִּקְרָ֧א שֵׁ֥ם', linked(entry))  # Genesis 3:20: the carrier is two words away
        self.assertEqual(stats['foldedUnlinked'], 1)
        text = 'בְּמוֹרַ֤ד בֵּית־חוֹרֹן֙'
        table = [row(1, 1, 'בְּמוֹרַ֤ד', 'along the descent'), row(2, 2, 'בֵּית־', 'vvv'), row(3, 3, 'חוֹרֹן֙', 'from Beth-horon')]
        entry, _, _ = builder.link_verse(text, 'along the descent from Beth-horon', table, chapter=10, verse=11)
        self.assertEqual(linked(entry)['בֵּית־ חוֹרֹן֙'], 'from Beth-horon')

    def test_negative_and_number_words_need_exactly_one_matching_neighbour(self):
        text = 'לֹ֥א הֵמִ֖יתוּ אִ֑ישׁ'
        table = [row(1, 2, 'לֹ֥א', '. . .', strongs='3808'), row(2, 1, 'הֵמִ֖יתוּ', 'They had not killed'), row(3, 3, 'אִ֑ישׁ', 'anyone')]
        entry, _, _ = builder.link_verse(text, 'They had not killed anyone', table, chapter=30, verse=2)
        self.assertEqual(linked(entry)['לֹ֥א הֵמִ֖יתוּ'], 'They had not killed')
        text = 'עֶשְׂרִים֩ אֶ֨לֶף כֹּ֤ר'
        table = [row(1, 1, 'עֶשְׂרִים֩', '20,000', parse='Number-cp'), row(2, 2, 'אֶ֨לֶף', '. . .', parse='Number-ms'), row(3, 3, 'כֹּ֤ר', 'cors')]
        entry, _, _ = builder.link_verse(text, '20,000 cors', table, chapter=5, verse=11)
        self.assertEqual(linked(entry)['עֶשְׂרִים֩ אֶ֨לֶף'], '20,000')
        # Jeremiah 52:20: the neighbouring phrase has no negative; לֹא stays unlinked.
        text = 'יְהוָ֑ה לֹא־ הָיָ֣ה'
        table = [row(1, 1, 'יְהוָ֑ה', 'of the LORD'), row(2, 2, 'לֹא־', '. . .', strongs='3808'), row(3, 3, 'הָיָ֣ה', 'was beyond measure')]
        entry, stats, _ = builder.link_verse(text, 'of the LORD was beyond measure', table, chapter=52, verse=20)
        self.assertEqual(len(entry['groups']), 2)
        self.assertEqual(stats['foldedUnlinked'], 1)


class Connectives(unittest.TestCase):
    def test_an_opening_connective_moves_to_the_only_waw_word(self):
        entry, stats, details = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS, JONAH_PARSING), chapter=1, verse=1)
        self.assertEqual(linked(entry)['וַֽיְהִי֙'], 'Now … came')
        self.assertEqual(linked(entry)['דְּבַר־'], 'the word')
        self.assertTrue(all(g['method'] == 'publisher-table-draft+connective' for g in entry['groups'][:2]))
        self.assertEqual(stats['connectivesMoved'], 1)
        self.assertEqual(details['connectives'][0] | {}, {
            'connective': 'now', 'from': ['דְּבַר־'], 'fromBefore': ['Now the word'], 'hosts': ['וַֽיְהִי֙ (came)'],
            'status': 'moved', 'fromAfter': 'the word', 'to': 'וַֽיְהִי֙', 'toBefore': 'came', 'toAfter': 'Now … came'})

    def test_an_object_marker_with_only_a_clause_word_gives_it_up(self):
        text = 'וַיִּבְרָ֣א אֱלֹהִ֔ים אֶת־הַתַּנִּינִ֖ם'
        table = [row(1, 2, 'וַיִּבְרָ֣א', 'created', parse='Conj-w | V-Qal-ConsecImperf-3ms'), row(2, 1, 'אֱלֹהִ֔ים', 'God', parse='N-mp'),
                 row(3, 0, 'אֶת־', 'So', parse='DirObjM'), row(4, 3, 'הַתַּנִּינִ֖ם', 'the sea creatures', parse='Art | N-mp')]
        entry, _, _ = builder.link_verse(text, 'So God created the sea creatures', table, chapter=1, verse=21)
        self.assertEqual(linked(entry)['וַיִּבְרָ֣א'], 'So … created')
        self.assertNotIn('אֶת־', linked(entry))

    def test_the_connective_goes_to_the_waw_word_of_its_own_clause(self):
        # Another ו word elsewhere in the verse does not block the move (rule 15).
        parsing = list(JONAH_PARSING)
        parsing[5] = 'Conj-w | N-msc'
        entry, _, details = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS, parsing), chapter=1, verse=1)
        self.assertEqual(linked(entry)['וַֽיְהִי֙'], 'Now … came')
        self.assertEqual(details['connectives'][0]['hosts'], ['וַֽיְהִי֙ (came)'])

    def test_unclear_hosts_are_skipped_and_logged(self):
        # The nearest ו word already shows its conjunction.
        table = [(h, b, w, 'and came' if e == 'came' else e) for h, b, w, e in JONAH_ROWS]
        entry, stats, details = builder.link_verse(JONAH, JONAH_BSB.replace('came', 'and came'), rows(table, JONAH_PARSING), chapter=1, verse=1)
        self.assertEqual(linked(entry)['דְּבַר־'], 'Now the word')
        self.assertEqual(details['connectives'][0]['status'], 'skipped: the ו word shows its own conjunction')
        self.assertEqual(stats['connectivesSkipped'], 1)
        # Another clause: punctuation or another conjunction between them.
        english = JONAH_BSB.replace('of the LORD came', 'of the LORD, and it came')
        entry, _, details = builder.link_verse(JONAH, english, rows(JONAH_ROWS, JONAH_PARSING), chapter=1, verse=1)
        self.assertEqual(details['connectives'][0]['status'], 'skipped: another clause')
        # No ו word before it: nothing moves.
        parsing = list(JONAH_PARSING)
        parsing[0] = 'V-Qal-Perf-3ms'
        _, _, details = builder.link_verse(JONAH, JONAH_BSB, rows(JONAH_ROWS, parsing), chapter=1, verse=1)
        self.assertEqual(details['connectives'][0]['status'], 'skipped: no ו word in the clause')
        # A word that can itself mean "then" keeps it.
        self.assertFalse(builder.may_lose_connective('Adv'))
        self.assertFalse(builder.may_lose_connective('Prep'))
        self.assertTrue(builder.may_lose_connective('DirObjM'))
        self.assertTrue(builder.may_lose_connective('Prep-b | N-fs'))

    def test_however_inside_a_phrase_and_an_untranslated_waw_word(self):
        text = 'וַיָּ֤קָם יוֹנָה֙ לִבְרֹ֣חַ'
        table = [row(1, 2, 'וַיָּ֤קָם', 'got up', parse='Conj-w | V-Qal-ConsecImperf-3ms'),
                 row(2, 1, 'יוֹנָה֙', 'Jonah, however', parse='N-proper-ms'), row(3, 3, 'לִבְרֹ֣חַ', 'to flee', parse='Prep-l | V-Qal-Inf')]
        entry, _, _ = builder.link_verse(text, 'Jonah, however, got up to flee', table, chapter=1, verse=3)
        self.assertEqual(linked(entry), {'וַיָּ֤קָם': 'however … got up', 'יוֹנָה֙': 'Jonah', 'לִבְרֹ֣חַ': 'to flee'})
        # Jonah 1:9: the "and" of "and the dry land" goes to the untranslated וְאֶת־.
        text = 'הַיָּ֖ם וְאֶת־הַיַּבָּשָֽׁה׃'
        table = [row(1, 1, 'הַיָּ֖ם', 'the sea', parse='Art | N-ms'), row(2, 2, 'וְאֶת־', '-', parse='Conj-w | DirObjM'),
                 row(3, 3, 'הַיַּבָּשָֽׁה׃', 'and the dry land', parse='Art | N-fs')]
        entry, _, _ = builder.link_verse(text, 'the sea and the dry land', table, chapter=1, verse=9)
        self.assertEqual(linked(entry)['וְאֶת־'], 'and')
        self.assertEqual(linked(entry)['הַיַּבָּשָֽׁה׃'], 'the dry land')


class Placements(unittest.TestCase):
    def test_bracketed_and_copula_english_is_supplied(self):
        text = 'אָנֹכִ֑י עִבְרִ֖י'
        table = [row(1, 1, 'אָנֹכִ֑י', 'I [am]', parse='Pro-1cs'), row(2, 2, 'עִבְרִ֖י', 'a Hebrew', parse='Adj-ms')]
        entry, _, details = builder.link_verse(text, 'I am a Hebrew', table, chapter=1, verse=9)
        self.assertEqual(linked(entry), {'אָנֹכִ֑י': 'I', 'עִבְרִ֖י': 'a Hebrew'})
        self.assertEqual([(a, b, code) for a, b, code in details['wordNotes']], [[2, 4, 'supplied:bracket']][0:0] + [(2, 4, 'supplied:bracket')])
        text = 'ט֥וֹב מוֹתִ֖י'
        table = [row(1, 1, 'ט֥וֹב', 'It is better', parse='Adj-ms'), row(2, 2, 'מוֹתִ֖י', 'for me to die', parse='N-msc | 1cs')]
        entry, _, details = builder.link_verse(text, 'It is better for me to die', table, chapter=4, verse=3)
        self.assertEqual(linked(entry)['ט֥וֹב'], 'better')
        self.assertEqual(details['wordNotes'][0][2], 'supplied:copula')
        # The copula of a verbal rendering stays ("were … afraid"), and so does BSB's name for a pronoun.
        text = 'גְדוֹלָ֔ה וַיִּֽירְא֤וּ'
        table = [row(1, 1, 'גְדוֹלָ֔ה', 'were even more', parse='Adj-fs'), row(2, 2, 'וַיִּֽירְא֤וּ', 'afraid', parse='Conj-w | V-Qal-ConsecImperf-3mp')]
        entry, _, _ = builder.link_verse(text, 'were even more afraid', table, chapter=1, verse=10)
        self.assertEqual(linked(entry)['גְדוֹלָ֔ה'], 'were even more')
        entry, _, _ = builder.link_verse('אֵלָיו֙', 'to Jonah', [row(1, 1, 'אֵלָיו֙', 'to [Jonah]', parse='Prep | 3ms')], chapter=1, verse=11)
        self.assertEqual(linked(entry)['אֵלָיו֙'], 'to Jonah')

    def test_prefix_and_suffix_english_moves_to_its_word(self):
        # Ruth 1:3 "her two sons": the suffix is on the noun, not on the number.
        text = 'וּשְׁנֵ֥י בָנֶֽיהָ׃'
        table = [row(1, 1, 'וּשְׁנֵ֥י', 'with her two', parse='Conj-w | Number-mdc'), row(2, 2, 'בָנֶֽיהָ׃', 'sons', parse='N-mpc | 3fs')]
        entry, _, details = builder.link_verse(text, 'with her two sons', table, chapter=1, verse=3)
        self.assertEqual(linked(entry), {'וּשְׁנֵ֥י': 'with … two', 'בָנֶֽיהָ׃': 'her … sons'})
        self.assertEqual(details['repairs'][0]['repair'], 'prefix-suffix')
        # "in another field": the ב is on the noun.
        text = 'בְּשָׂדֶ֣ה אַחֵ֔ר'
        table = [row(1, 2, 'בְּשָׂדֶ֣ה', 'field', parse='Prep-b | N-ms'), row(2, 1, 'אַחֵ֔ר', 'in another', parse='Adj-ms')]
        entry, _, _ = builder.link_verse(text, 'in another field', table, chapter=2, verse=8)
        self.assertEqual(linked(entry), {'בְּשָׂדֶ֣ה': 'in … field', 'אַחֵ֔ר': 'another'})
        # Not across punctuation, and not from a word with a preposition of its own.
        text = 'תַּרְשִׁ֔ישָׁה מִלִּפְנֵ֖י'
        table = [row(1, 1, 'תַּרְשִׁ֔ישָׁה', 'to Tarshish', parse='N-proper-fs | 3fs'), row(2, 2, 'מִלִּפְנֵ֖י', 'away from the presence', parse='Prep-m, Prep-l | N-cpc')]
        entry, _, _ = builder.link_verse(text, 'to Tarshish, away from the presence', table, chapter=1, verse=3)
        self.assertEqual(linked(entry)['תַּרְשִׁ֔ישָׁה'], 'to Tarshish')

    def test_a_wish_and_a_name_in_two_words(self):
        text = 'יַעַשׂ יְהוָ֤ה'
        table = [row(1, 2, 'יַעַשׂ', 'show', parse='V-Qal-Imperf.Jus-3ms'), row(2, 1, 'יְהוָ֤ה', 'May the LORD', parse='N-proper-ms')]
        entry, _, _ = builder.link_verse(text, 'May the LORD show', table, chapter=1, verse=8)
        self.assertEqual(linked(entry), {'יַעַשׂ': 'May … show', 'יְהוָ֤ה': 'the LORD'})
        text = 'מִבֵּ֧ית לֶ֣חֶם'
        table = [row(1, 1, 'מִבֵּ֧ית', 'from', parse='Prep-m | N-proper-fs', strongs='1035'), row(2, 2, 'לֶ֣חֶם', 'Bethlehem', parse='N-proper-fs', strongs='1035')]
        entry, _, details = builder.link_verse(text, 'from Bethlehem', table, chapter=1, verse=2)
        self.assertEqual(linked(entry), {'מִבֵּ֧ית לֶ֣חֶם': 'from Bethlehem'})
        self.assertEqual(details['repairs'][0]['repair'], 'name')
        # A repeated name is two mentions (Ruth 4:18 "of Perez: Perez").
        text = 'פָּ֔רֶץ פֶּ֖רֶץ'
        table = [row(1, 1, 'פָּ֔רֶץ', 'of Perez', parse='N-proper-ms', strongs='6557'), row(2, 2, 'פֶּ֖רֶץ', 'Perez', parse='N-proper-ms', strongs='6557')]
        entry, _, _ = builder.link_verse(text, 'of Perez: Perez', table, chapter=4, verse=18)
        self.assertEqual(len(entry['groups']), 2)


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
