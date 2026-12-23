import importlib.util
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

SPEC = importlib.util.spec_from_file_location(
    'build_lsv_ot_links', Path(__file__).with_name('build-lsv-ot-links.py')
)
BUILDER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(BUILDER)


class LsvOldTestamentLinksTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        root = Path(os.environ.get('HERITAGE_LSV_TEST_ROOT', BUILDER.ROOT))
        cls.corpus = BUILDER.Corpus(root)

    def test_draft_uses_installed_verse_numbers_and_reviewed_glosses(self):
        chapter = BUILDER.editor(self.corpus, 'Jonah', 1, {})
        self.assertIn('@ 1:17 <- 1:17', chapter)
        self.assertIn('# Source refs: Jonah.2.1', chapter)
        self.assertIn('# BSB gloss only:', chapter)
        self.assertNotIn('\ng ', chapter)

    def test_psalm_title_is_present_in_raw_first_verse(self):
        chapter = BUILDER.editor(self.corpus, 'Psalms', 23, {})
        self.assertIn('0:מִזְמ֥וֹר 1:לְדָוִ֑ד', chapter)
        self.assertIn('0:A 1:PSALM 2:OF 3:DAVID', chapter)
        self.assertNotIn('@ 23:0', chapter)

    def test_psalm_can_link_a_separately_installed_hebrew_title(self):
        source, target = self.corpus.book('Psalms')
        ref = '3:1'
        body = source[ref]['text']
        title = source['3:0']['text']
        raw = BUILDER.visible(target[ref]['text'])
        source_parts = [(ref, body), ('3:0', title)]
        title_word = len(BUILDER.source_words(body))
        row = {
            'sourceReference': ref,
            'sourceText': body,
            'additionalSources': [{'reference': '3:0', 'text': title}],
            'targetText': raw,
            'groups': [{'sourceTokens': [title_word], 'targetTokens': [[0, 1]]}],
            'unmappedSource': [{
                'tokens': [i for i, (_, _, word) in enumerate(BUILDER.source_word_parts(source_parts))
                           if i != title_word and BUILDER.HEBREW_LETTER.search(word.group())],
                'reason': 'Fixture exercises only the title noun.',
            }],
            'unmappedTarget': [{
                'tokens': list(range(2, len(BUILDER.target_words(raw)))),
                'reason': 'Fixture exercises only the title noun.',
            }],
        }
        resolved = BUILDER.resolve_verse(self.corpus, 'Psalms', ref, row)
        self.assertEqual(resolved['sourceText'], body)
        group = resolved['groups'][0]
        self.assertEqual(group['sourceAnchors'][0]['verse'], 0)
        self.assertEqual(group['sourceAnchors'][0]['text'], BUILDER.source_words(title)[0].group())
        self.assertEqual(raw[slice(*group['target'])], 'A PSALM')
        row['additionalSources'][0]['text'] = body
        with self.assertRaisesRegex(ValueError, 'supplemental Hebrew text changed'):
            BUILDER.resolve_verse(self.corpus, 'Psalms', ref, row)

    def test_tokenization_preserves_words_and_javascript_offsets(self):
        text = "YHWH [is] my shepherd; David’s father's well-being."
        self.assertEqual([word.group() for word in BUILDER.target_words(text)],
                         ['YHWH', 'is', 'my', 'shepherd', 'David’s', "father's", 'well', 'being'])
        self.assertEqual(BUILDER.js_range('𐤀 א', 2, 3), [3, 4])

    def test_unreviewed_chapter_cannot_compile(self):
        draft = BUILDER.editor(self.corpus, 'Ruth', 1, {})
        self.assertIn('# Witness ruth-1-14:', draft)
        with self.assertRaisesRegex(ValueError, 'Unaccounted for word indices'):
            BUILDER.compile_editor(self.corpus, draft)

    def test_repeated_word_indices_rejected(self):
        with self.assertRaisesRegex(ValueError, 'distinct ascending'):
            BUILDER.take([1, 1], {1: 'test'}, set(), 'Hebrew')

    def test_genesis_split_has_one_owner_for_each_hebrew_word(self):
        packet = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / 'genesis-8.json')
        verses = BUILDER.check(self.corpus, packet)
        BUILDER.check_source_ownership('Genesis', verses)
        lead = verses['8:15']['groups']
        self.assertTrue(any(a['verse'] == 16 for g in lead for a in g.get('sourceAnchors', [])))
        split = verses['8:16']
        self.assertEqual(split['sourceReference'], {'chapter': 8, 'verse': 17})
        self.assertEqual(len(split['review']['movedSource']), 6)
        self.assertEqual(len(verses['8:17']['review']['movedSource']), 15)
        split['review']['movedSource'][0]['destination'] = '8:15'
        with self.assertRaisesRegex(ValueError, 'no matching decision at 8:15'):
            BUILDER.check_source_ownership('Genesis', verses)

    def test_source_gap_cannot_own_a_word_already_linked_in_another_verse(self):
        owner = {'groups': [{'source': [0, 4]}], 'review': {'sourceNotes': []}}
        other = {'groups': [], 'review': {'sourceNotes': [
            {'chapter': 1, 'verse': 2, 'startOffset': 0, 'endOffset': 4},
        ]}}
        with self.assertRaisesRegex(ValueError, 'duplicate source word'):
            BUILDER.check_source_ownership('Test', {'1:2': owner, '1:3': other})

    def test_completed_book_cannot_skip_a_hebrew_row(self):
        sources, _ = self.corpus.book('Jonah')
        verses = {}
        for chapter in range(1, 5):
            review = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / f'jonah-{chapter}.json')
            verses.update(BUILDER.check(self.corpus, review))
        BUILDER.check_source_ownership('Jonah', verses, sources)
        del verses['1:17']
        with self.assertRaisesRegex(ValueError, 'Jonah 1:17: missing Hebrew decision'):
            BUILDER.check_source_ownership('Jonah', verses, sources)

    def test_split_and_join_around_jacobs_sons_keeps_the_two_lists_separate(self):
        review = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / 'genesis-35.json')
        verses = BUILDER.check(self.corpus, review)
        BUILDER.check_source_ownership('Genesis', verses)
        row = verses['35:23']
        previous = [a for group in row['groups'] for a in group.get('sourceAnchors', [])]
        self.assertEqual(len(previous), 5)
        self.assertEqual({(a['chapter'], a['verse']) for a in previous}, {(35, 22)})
        self.assertEqual(len(verses['35:22']['review']['movedSource']), 5)

    def test_build_requires_independent_review_registration(self):
        with TemporaryDirectory() as temporary:
            root = Path(temporary)
            registry = root / 'registry.json'
            registry.write_text(json.dumps({'reviewedResources': []}), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'No independently peer-reviewed'):
                BUILDER.build(self.corpus, registry, root / 'out')
            self.assertFalse((root / 'out').exists())


if __name__ == '__main__':
    unittest.main()
