import collections
import importlib.util
import json
import os
import tempfile
import unicodedata
import unittest
from pathlib import Path

SPEC = importlib.util.spec_from_file_location('greek_tr', Path(__file__).with_name('build-greek-tr.py'))
tr = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(tr)


def nfc(text):
    """Nestle 1904 writes the acute as oxia (U+1F79); NFC makes it tonos."""
    return unicodedata.normalize('NFC', text)


def words(text, reading='B'):
    return tr.parse_words(tr.reading_stream(text.split(), reading))


class SourceParsing(unittest.TestCase):
    def test_transliteration_and_final_sigma(self):
        self.assertEqual(tr.transliterate('logov'), 'λογος')
        self.assertEqual(tr.transliterate('qeov'), 'θεος')
        self.assertEqual(tr.transliterate('yuchv'), 'ψυχης')
        self.assertEqual(tr.transliterate('cristou'), 'χριστου')
        self.assertEqual(tr.transliterate('xenizesqai'), 'ξενιζεσθαι')
        # Medial sigma is s; v anywhere but the end is not Robinson's text.
        self.assertEqual(tr.transliterate('swsei'), 'σωσει')
        with self.assertRaises(AssertionError):
            tr.transliterate('qeovx')
        with self.assertRaises(AssertionError):
            tr.transliterate('logos')

    def test_verses_split_on_references_but_not_alternate_numbers(self):
        verses = list(tr.split_verses('1:1 en 1722 {PREP}\r\n arch 746 {N-DSF}\n1:2 (1:3) outov 3778 {D-NSM}'))
        self.assertEqual([(c, v) for c, v, _ in verses], [(1, 1), (1, 2)])
        self.assertEqual([w['greek'] for w in words(' '.join(verses[1][2]))], ['ουτος'])

    def test_strongs_and_verb_codes(self):
        [word] = words('hn 1510 5707 {V-IAI-3S}')
        self.assertEqual((word['greek'], word['strongs'], word['morphs']), ('ην', ['1510'], ['V-IAI-3S']))
        # Compounds carry two Strong's numbers; 0 is a placeholder.
        self.assertEqual(words('arage 686 1065 {PRT}')[0]['strongs'], ['686', '1065'])
        self.assertEqual(words('simewn 0 4826 {N-PRI}')[0]['strongs'], ['4826'])
        self.assertEqual(words('eanper 0 1437 4007 {COND}')[0]['strongs'], ['1437', '4007'])
        # Two parsings of one word keep one Strong's number.
        [word] = words('ercomenon 2064 5740 {V-PNP-ASM} 2064 5740 {V-PNP-NSN}')
        self.assertEqual((word['strongs'], word['morphs']), (['2064'], ['V-PNP-ASM', 'V-PNP-NSN']))
        with self.assertRaises(AssertionError):
            words('hn 1510 {V-IAI-3S}')

    def test_scrivener_reading_is_the_second_side_of_every_variant(self):
        text = 'ek 1537 {PREP} | nazaret | nazareq | 3478 {N-PRI} dunatai 1410 5736 {V-PNI-3S}'
        self.assertEqual([(w['greek'], w['strongs']) for w in words(text)],
                         [('εκ', ['1537']), ('ναζαρεθ', ['3478']), ('δυναται', ['1410'])])
        self.assertEqual(words(text, 'A')[1]['greek'], 'ναζαρετ')
        # A reading Scrivener omits, and one only Scrivener has.
        self.assertEqual([w['greek'] for w in words('estin 1510 5719 {V-PAI-3S} | o 3588 {T-NSM} | | qeov 2316 {N-NSM}')],
                         ['εστιν', 'θεος'])
        self.assertEqual([w['greek'] for w in words('legei 3004 5719 {V-PAI-3S} | | oun 3767 {CONJ} | autoiv 846 {P-DPM}')],
                         ['λεγει', 'ουν', 'αυτοις'])
        # Shared Strong's number before the bars, different morph tags inside.
        [word] = words('barnaba 921 | {N-GSM} | {N-DSM} |')
        self.assertEqual((word['strongs'], word['morphs']), (['921'], ['N-DSM']))

    def test_stephanus_subscriptions_and_verse_numbers_are_not_scrivener_text(self):
        text = ('amhn 281 {HEB} | [prov 4314 {PREP} ebraiouv 1445 {A-APM} egrafh 1125 5648 {V-2API-3S} '
                'dia 1223 {PREP} timoqeou] 5095 {N-GSM} | |')
        self.assertEqual([w['greek'] for w in words(text)], ['αμην'])
        self.assertEqual([w['greek'] for w in words('| (23:14) ouai 3759 {INJ} | ouai 3759 {INJ} de 1161 {CONJ} | umin 4771 {P-2DP}')],
                         ['ουαι', 'δε', 'υμιν'])
        with self.assertRaises(AssertionError):
            tr.reading_stream('| a 1 {X} |'.split())


def n1904(*items):
    return [(form, tr.plain(form), set(strongs.split()), lemma) for form, strongs, lemma in items]


class AccentSupply(unittest.TestCase):
    def setUp(self):
        self.table = tr.GlobalForms({
            ('Book', 1, 1): n1904(('Καὶ', '2532', 0), ('καὶ', '2532', 0), ('καί', '2532', 0), ('γῆ', '1093', 1)),
            ('Book', 1, 2): n1904(('γῇ', '1093', 1), ('ΙΗΣΟΥΣ', '2424', 2), ('Ἰησοῦς', '2424', 2), ('Ἰησοῦς', '2424', 2)),
            ('Book', 1, 3): n1904(('εἶπεν', '3004', 3), ('εἶπέν', '3004', 3), ('εἶπον', '3004', 3), ('εἰπόν', '3004', 3)),
        })

    def tr_words(self, *items):
        return [{'greek': greek, 'strongs': strongs.split()} for greek, strongs in items]

    def test_comparison_and_positional_forms(self):
        self.assertEqual(tr.plain('Ὦ ῷ'), 'ω ω')
        self.assertEqual(tr.plain('λόγος'), 'λογοσ')
        self.assertEqual(tr.positional('Καὶ'), tr.positional('καί'))
        self.assertEqual(tr.positional('εἶπέν'), tr.positional('εἶπεν'))
        self.assertEqual(tr.positional('ἔν'), tr.positional('ἐν'))
        self.assertNotEqual(tr.positional('εἶπον'), tr.positional('εἰπόν'))
        self.assertNotEqual(tr.positional('γῆ'), tr.positional('γῇ'))

    def test_global_table_is_used_only_for_one_spelling(self):
        self.assertEqual(self.table.spelling('και', ['2532']), ('καὶ', 3))
        self.assertEqual(self.table.spelling('ιησουσ', ['2424']), ('Ἰησοῦς', 1))  # inscriptions left out
        self.assertEqual(self.table.spelling('ειπεν', ['3004']), ('εἶπεν', 2))
        self.assertEqual(self.table.spelling('ειπον', ['3004']), (None, 0))
        self.assertEqual(self.table.spelling('γη', ['1093']), (None, 0))
        self.assertEqual(self.table.spelling('και', ['9999']), (None, 0))
        self.assertTrue(self.table.sentence_capital('Καὶ', 'και', ['2532']))
        self.assertFalse(self.table.sentence_capital('Ἰησοῦς', 'ιησουσ', ['2424']))

    def test_verse_alignment_borrows_each_words_own_spelling(self):
        verse = n1904(('Καὶ', '2532', 0), ('εἶπεν', '3004', 3), ('Ἰησοῦς', '2424', 2), ('καὶ', '2532', 0), ('γῇ', '1093', 1))
        result = tr.supply_accents(self.tr_words(
            ('και', '2532'), ('ειπεν', '3004'), ('ιησους', '2424'), ('και', '2532'), ('γη', '1093'), ('ειπον', '3004'), ('ξυλον', '3586'),
        ), verse, self.table)
        self.assertEqual([(form, kind) for form, kind, _ in result], [
            ('Καὶ', 'verse'), ('εἶπεν', 'verse'), ('Ἰησοῦς', 'verse'), ('καὶ', 'verse'), ('γῇ', 'verse'),
            ('ειπον', 'none'), ('ξυλον', 'none'),
        ])
        self.assertEqual(result[2][2], 2)

    def test_paragraph_capital_moves_to_lower_case_in_another_context(self):
        verse = n1904(('Καὶ', '2532', 0), ('εἶπεν', '3004', 3))
        result = tr.supply_accents(self.tr_words(('γη', '1093'), ('και', '2532'), ('ειπεν', '3004'), ('και', '2532')), verse, self.table)
        self.assertEqual([form for form, _, _ in result], ['γη', 'καὶ', 'εἶπεν', 'καί'])

    def test_elision_mark_is_kept_and_supplied(self):
        self.assertEqual(tr.letters('δι’'), 'δι’')
        self.assertEqual(tr.letters('αὐτοῦ,'), 'αὐτοῦ')
        self.assertEqual(tr.plain('δι’'), 'δι')
        table = tr.GlobalForms({('Book', 1, 1): n1904(('δι’', '1223', 0))})
        self.assertEqual(tr.supply_accents(self.tr_words(('δι', '1223')), [], table)[0][:2], ('δι’', 'global'))
        elide = lambda greek: tr.elide({'plain': tr.plain(greek)}, greek)
        self.assertEqual([elide(w) for w in ('δι', 'καθ', 'ουδ', 'μηδ', 'αντ', 'χρησθ')], ['δι’', 'καθ’', 'ουδ’', 'μηδ’', 'αντ’', 'χρησθ’'])
        # Whole words ending in a consonant are not elided: ἐξ, οὐχ, names.
        self.assertEqual([elide(w) for w in ('εξ', 'ουχ', 'ουκ', 'δαβιδ', 'δι’')], ['εξ', 'ουχ', 'ουκ', 'δαβιδ', 'δι’'])
        self.assertEqual(tr.ELISION, '\u2019')

    def test_unmatched_names_are_capitalised(self):
        name = lambda greek, morph, *lemmas: tr.capitalise_name({'morphs': [morph]}, greek, [{'lemma': lemma} for lemma in lemmas])
        self.assertEqual(name('δαβιδ', 'N-PRI'), 'Δαβιδ')
        self.assertEqual(name('ιωαννης', 'N-NSM', 'Ἰωάνης'), 'Ιωαννης')
        self.assertEqual(name('γη', 'N-DSF', 'γῆ'), 'γη')
        self.assertEqual(name('ειπον', 'V-2AAI-3P', 'λέγω'), 'ειπον')

    def test_strongs_must_agree(self):
        verse = n1904(('ἐν', '1722', 0))
        self.assertEqual(tr.supply_accents(self.tr_words(('εν', '1520')), verse, self.table)[0][1], 'none')


class BuiltData(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        read = lambda name: json.loads((tr.DATA / name).read_text(encoding='utf-8'))
        cls.text = read('greek-nt-tr.json')
        cls.index = read('greek-concordance-tr.json')
        cls.n1904 = read('greek-nt-n1904.json')
        cls.n1904_index = read('greek-concordance.json')
        cls.verses = {(book['name'], chapter['number'], verse['number']): nfc(verse['text'])
                      for book in cls.text['books'] for chapter in book['chapters'] for verse in chapter['verses']}

    def test_shape_and_source(self):
        self.assertEqual({k: self.text[k] for k in ('translation', 'name', 'schemaVersion', 'coverage')},
                         {k: self.n1904[k] for k in ('translation', 'name', 'schemaVersion', 'coverage')})
        [source] = self.text['sources']
        self.assertEqual((source['id'], source['revision'], source['sha256'], source['license']),
                         ('TR1894', tr.REVISION, tr.SOURCE_SHA256, 'Public domain'))
        self.assertIn('Scrivener 1894', source['edition'])
        accents = source['accents']
        self.assertEqual(accents['verseLocal'] + accents['global'] + accents['unaccented'],
                         sum(len(text.split()) for text in self.verses.values()))
        self.assertEqual(accents['global'], accents['globalOneSpelling'] + accents['globalPositionalVariants'])
        self.assertEqual((accents['unaccentedNamesCapitalised'], accents['elisionBorrowed'], accents['elisionAdded']), (546, 1339, 1))
        self.assertEqual([book['name'] for book in self.text['books']], [name for name, _ in tr.BOOKS])

    def test_verse_numbers_are_the_english_new_testament(self):
        self.assertEqual(set(self.verses), tr.english_references())
        n1904 = {(book['name'], chapter['number'], verse['number'])
                 for book in self.n1904['books'] for chapter in book['chapters'] for verse in chapter['verses']}
        self.assertEqual(n1904 - set(self.verses), {('Mark', 16, 99), ('3 John', 1, 15), ('Revelation', 12, 18)})
        extra = set(self.verses) - n1904
        self.assertIn(('Acts', 8, 37), extra)
        self.assertIn(('2 Corinthians', 13, 14), extra)
        self.assertEqual(len(extra), 17)
        self.assertIn('ἐν τῷ οὐρανῷ ὁ Πατὴρ ὁ λόγος καὶ τὸ Ἅγιον Πνεῦμα', self.verses[('1 John', 5, 7)])
        self.assertTrue(self.verses[('John', 1, 1)].startswith('Ἐν ἀρχῇ ἦν ὁ Λόγος'))
        self.assertTrue(self.verses[('John', 1, 3)].startswith(nfc('πάντα δι’ αὐτοῦ ἐγένετο')))
        self.assertTrue(self.verses[('Matthew', 1, 1)].endswith(nfc('υἱοῦ Δαβιδ υἱοῦ Ἀβραάμ')))
        self.assertIn(nfc('ὅπου ἦν Ιωαννης βαπτίζων'), self.verses[('John', 1, 28)])
        self.assertIn(nfc('ἤθη χρησθ’ ὁμιλίαι'), self.verses[('1 Corinthians', 15, 33)])
        # Scrivener, not Stephanus: Bethabara (John 1:28), ὁ ἐσόμενος (Revelation 16:5).
        self.assertIn('βηθαβαρα', self.verses[('John', 1, 28)])
        self.assertIn('ο εσομενοσ', tr.plain(self.verses[('Revelation', 16, 5)]))
        self.assertNotIn('οσιοσ', tr.plain(self.verses[('Revelation', 16, 5)]))
        # Revelation 13:1 begins with "and I stood" (KJV numbering), not at 12:18.
        self.assertTrue(tr.plain(self.verses[('Revelation', 13, 1)]).startswith('και εσταθην'))
        self.assertFalse(any(ch in text for text in self.verses.values() for ch in ',.;·[]()'))

    def test_concordance_spans_cover_every_word_and_share_the_n1904_lemmas(self):
        shared = self.index['lemmaSource']['sharedLemmas']
        self.assertEqual(shared, len(self.n1904_index['lemmas']))
        self.assertEqual(self.index['lemmas'][:shared], self.n1904_index['lemmas'])
        for lemma in self.index['lemmas'][shared:]:
            self.assertEqual(lemma['lemma'], f"G{lemma['strongs'][0]}")
            self.assertFalse(any(lemma['strongs'][0] in [str(int(s)) for s in other['strongs']] for other in self.n1904_index['lemmas']))
        for book in self.index['books']:
            for key, rows in book['verses'].items():
                chapter, verse = map(int, key.split(':'))
                text = self.verses[(book['name'], chapter, verse)]
                starts = collections.OrderedDict()
                offset = 0
                for word in text.split(' '):
                    starts[offset] = offset + len(word)
                    offset += len(word) + 1
                self.assertEqual(sorted({(start, end) for start, end, _ in rows}), sorted(starts.items()), key)
                self.assertTrue(all(0 <= lemma < len(self.index['lemmas']) for _, _, lemma in rows))

    def test_word_study_identity_follows_strongs(self):
        lemma = lambda reference, word: {nfc(self.index['lemmas'][row[2]]['lemma']) for row in next(
            b for b in self.index['books'] if b['name'] == reference[0])['verses'][f'{reference[1]}:{reference[2]}']
            if self.verses[reference][row[0]:row[1]] == word}
        self.assertEqual(lemma(('John', 1, 1), 'Λόγος'), {'λόγος'})
        self.assertEqual(lemma(('1 John', 5, 7), 'Πατὴρ'), {'πατήρ'})
        self.assertEqual(lemma(('1 John', 5, 7), 'μαρτυροῦντες'), {'μαρτυρέω'})


@unittest.skipUnless(os.environ.get('GREEK_TR_SOURCE'), 'Set GREEK_TR_SOURCE to the pinned source clone to rebuild')
class Rebuild(unittest.TestCase):
    def test_rebuild_matches_committed_files(self):
        with tempfile.TemporaryDirectory() as folder:
            import subprocess, sys
            text, index = Path(folder) / 'text.json', Path(folder) / 'index.json'
            subprocess.run([sys.executable, '-I', str(Path(__file__).with_name('build-greek-tr.py')), os.environ['GREEK_TR_SOURCE'],
                            '--text-output', str(text), '--concordance-output', str(index)], check=True, capture_output=True)
            self.assertEqual(text.read_bytes(), (tr.DATA / 'greek-nt-tr.json').read_bytes())
            self.assertEqual(index.read_bytes(), (tr.DATA / 'greek-concordance-tr.json').read_bytes())


if __name__ == '__main__':
    unittest.main()
