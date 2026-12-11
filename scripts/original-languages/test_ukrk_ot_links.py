import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest

SPEC = importlib.util.spec_from_file_location(
    'build_ukrk_ot_links', Path(__file__).with_name('build-ukrk-ot-links.py')
)
BUILDER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(BUILDER)


class UkrainianOldTestamentLinksTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        root = Path(os.environ.get('HERITAGE_UKRK_TEST_ROOT', BUILDER.ROOT))
        cls.corpus = BUILDER.Corpus(root)

    def test_jonah_uses_installed_ukrainian_verse_numbers(self):
        draft = BUILDER.editor(self.corpus, 'Jonah', 1, {})
        self.assertIn('@ 1:16 <- 1:16', draft)
        self.assertNotIn('@ 1:17', draft)
        self.assertIn('# BSB gloss only:', draft)
        self.assertNotIn('\ng ', draft)

    def test_jonah_shift_retains_actual_hebrew_reference(self):
        refs = {'2:1': '1:17', **{f'2:{i + 1}': f'2:{i}' for i in range(1, 11)}}
        draft = BUILDER.editor(self.corpus, 'Jonah', 2, refs)
        self.assertIn('@ 2:1 <- 1:17', draft)
        self.assertIn('# Source refs: Jonah.2.1', draft)
        self.assertIn('@ 2:11 <- 2:10', draft)

        source, target = self.corpus.book('Jonah')
        row = {
            'sourceReference': '1:17',
            'sourceText': source['1:17']['text'],
            'targetText': target['2:1']['text'],
            'groups': [{'sourceTokens': [1], 'targetTokens': [[0]]}],
        }
        hebrew = BUILDER.source_words(row['sourceText'])
        ukrainian = BUILDER.target_words(row['targetText'])
        row['unmappedSource'] = [{'tokens': [i for i in range(len(hebrew)) if i != 1],
                                  'reason': 'Fixture limits coverage to the divine name.'}]
        row['unmappedTarget'] = [{'tokens': list(range(1, len(ukrainian))),
                                  'reason': 'Fixture limits coverage to the divine name.'}]
        published = BUILDER.resolve_verse(self.corpus, 'Jonah', '2:1', row)
        self.assertEqual(published['sourceReference'], {'chapter': 1, 'verse': 17})
        self.assertEqual(published['groups'][0]['sourceAnchors'][0]['text'], hebrew[1].group())
        self.assertEqual(published['groups'][0]['sourceAnchors'][0]['verse'], 17)
        self.assertTrue(published['review']['completeAccounting'])
        row['sourceText'] = source['2:1']['text']
        with self.assertRaisesRegex(ValueError, 'Installed verse text changed'):
            BUILDER.resolve_verse(self.corpus, 'Jonah', '2:1', row)

    def test_psalm_title_word_and_apostrophe_tokenization(self):
        draft = BUILDER.editor(self.corpus, 'Psalms', 23, {})
        self.assertIn('0:מִזְמ֥וֹר 1:לְדָוִ֑ד', draft)
        self.assertIn('0:Псальма 1:Давидова', draft)
        self.assertNotIn('@ 23:0', draft)
        self.assertEqual([w.group() for w in BUILDER.target_words("сім'я, м’ясо, обʼєкт, пе́рший")],
                         ["сім'я", 'м’ясо', 'обʼєкт', 'пе́рший'])
        self.assertEqual(BUILDER.js_range('𐤀 א', 2, 3), [3, 4])

    def test_compile_requires_every_word(self):
        draft = BUILDER.editor(self.corpus, 'Ruth', 1, {})
        self.assertIn('# Witness ruth-1-14:', draft)
        self.assertIn('# Qere: written יעשה;', draft)
        with self.assertRaisesRegex(ValueError, 'Unaccounted for word indices'):
            BUILDER.compile_editor(self.corpus, draft)

    def test_repeated_word_indices_rejected(self):
        used = set()
        with self.assertRaisesRegex(ValueError, 'distinct ascending'):
            BUILDER.take([1, 1], {1: 'test'}, used, 'Hebrew')

    def test_build_requires_a_peer_review_registry(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            registry = root / 'registry.json'
            registry.write_text(json.dumps({'reviewedResources': []}), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'No independently peer-reviewed'):
                BUILDER.build(self.corpus, registry, root / 'out')
            self.assertFalse((root / 'out').exists())


if __name__ == '__main__':
    unittest.main()
