import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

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

    def test_ukrainian_psalm_row_can_link_body_and_hebrew_superscription(self):
        draft = BUILDER.editor(self.corpus, 'Psalms', 3, {'3:1': ['3:1', '3:0']})
        self.assertIn('@ 3:1 <- 3:1,3:0', draft)
        self.assertIn('# Source refs: Ps.3.2', draft)
        self.assertIn('# Source refs: Ps.3.1', draft)
        source, target = self.corpus.book('Psalms')
        body = source['3:1']['text']
        title = source['3:0']['text']
        raw = BUILDER.visible(target['3:1']['text'])
        source_parts = [('3:1', body), ('3:0', title)]
        title_offset = len(BUILDER.source_words(body))
        row = {
            'sourceReference': '3:1',
            'sourceText': body,
            'additionalSources': [{'reference': '3:0', 'text': title}],
            'targetText': raw,
            'groups': [{'sourceTokens': [title_offset], 'targetTokens': [[1]]}],
            'unmappedSource': [{
                'tokens': [i for i, (_, _, word) in enumerate(BUILDER.source_word_parts(source_parts))
                           if i != title_offset and BUILDER.HEBREW_LETTER.search(word.group())],
                'reason': 'Fixture limits correspondence to the title noun.',
            }],
            'unmappedTarget': [{
                'tokens': [i for i in range(len(BUILDER.target_words(raw))) if i != 1],
                'reason': 'Fixture limits correspondence to the title noun.',
            }],
        }
        published = BUILDER.resolve_verse(self.corpus, 'Psalms', '3:1', row)
        self.assertEqual(published['sourceText'], body)
        self.assertEqual(published['groups'][0]['sourceAnchors'][0], {
            'chapter': 3, 'verse': 0, 'startOffset': 0,
            'endOffset': len(BUILDER.source_words(title)[0].group()),
            'text': BUILDER.source_words(title)[0].group(),
        })
        self.assertEqual({n['verse'] for n in published['review']['sourceNotes']}, {0, 1})
        row['additionalSources'][0]['text'] = body
        with self.assertRaisesRegex(ValueError, 'supplemental Hebrew text changed'):
            BUILDER.resolve_verse(self.corpus, 'Psalms', '3:1', row)

    def test_witness_addition_preserves_the_unchanged_hebrew_anchor(self):
        source, target = self.corpus.book('Ecclesiastes')
        ref = '9:2'
        source_text = source[ref]['text']
        target_text = BUILDER.visible(target[ref]['text'])
        row = {
            'sourceReference': ref,
            'sourceText': source_text,
            'targetText': target_text,
            'groups': [{'sourceTokens': [7], 'targetTokens': [[9]]}],
            'unmappedSource': [{
                'tokens': [i for i in range(len(BUILDER.source_words(source_text))) if i != 7],
                'reason': 'Fixture limits linked coverage to the addition boundary.',
            }],
            'unmappedTarget': [
                {'tokens': [10, 11], 'reason': 'eccl-9-2 [G]: Adds and to the bad.'},
                {'tokens': [i for i in range(len(BUILDER.target_words(target_text))) if i not in (9, 10, 11)],
                 'reason': 'Fixture limits linked coverage to the addition boundary.'},
            ],
            'variantReadings': {'eccl-9-2': 'follow-G'},
        }
        published = BUILDER.resolve_verse(self.corpus, 'Ecclesiastes', ref, row)
        start, end = published['groups'][0]['target']
        self.assertEqual(target_text[start:end], 'доброму')
        self.assertEqual(len(published['review']['targetNotes']),
                         len(BUILDER.target_words(target_text)) - 1)
        anchor = self.corpus.variant_anchors['21qQN']
        with patch.dict(self.corpus.variant_anchors, {'21qQN': {**anchor, 'end': anchor['end'] + 100}}):
            with self.assertRaisesRegex(ValueError, 'cannot verify Hebrew addition boundary'):
                BUILDER.resolve_verse(self.corpus, 'Ecclesiastes', ref, row)
        row['unmappedTarget'][0]['reason'] = 'Addition without a witness identifier.'
        with self.assertRaisesRegex(ValueError, 'must name the witness'):
            BUILDER.resolve_verse(self.corpus, 'Ecclesiastes', ref, row)

    def test_witness_addition_can_use_the_previous_verse_final_word(self):
        source, target = self.corpus.book('Nehemiah')
        ref = '9:6'
        source_text = BUILDER.visible(source[ref]['text'])
        target_text = BUILDER.visible(target[ref]['text'])
        row = {
            'sourceReference': ref,
            'sourceText': source_text,
            'targetText': target_text,
            'groups': [{'sourceTokens': [0], 'targetTokens': [[3]]}],
            'unmappedSource': [{
                'tokens': list(range(1, len(BUILDER.source_words(source_text)))),
                'reason': 'Fixture limits coverage to the opening pronoun.',
            }],
            'unmappedTarget': [
                {'tokens': [0, 1, 2], 'reason': 'neh-9-6 [G]: Identifies the speaker as Ezra.'},
                {'tokens': list(range(4, len(BUILDER.target_words(target_text)))),
                 'reason': 'Fixture limits coverage to the opening pronoun.'},
            ],
            'variantReadings': {'neh-9-6': 'follow-G'},
        }
        published = BUILDER.resolve_verse(self.corpus, 'Nehemiah', ref, row)
        self.assertNotIn('sourceReference', published)
        self.assertNotIn('sourceAnchors', published['groups'][0])
        self.assertEqual({note['verse'] for note in published['review']['sourceNotes']}, {6})
        anchor = self.corpus.variant_anchors['16qDj']
        invalid = (
            {**anchor, 'verse': 4},
            {**anchor, 'start': 0, 'end': 1},
        )
        for bad_anchor in invalid:
            with self.subTest(anchor=bad_anchor):
                with patch.dict(self.corpus.variant_anchors, {'16qDj': bad_anchor}):
                    with self.assertRaisesRegex(ValueError, 'cannot verify Hebrew addition boundary'):
                        BUILDER.resolve_verse(self.corpus, 'Nehemiah', ref, row)
        record = self.corpus.variants[('Nehemiah', ref)]['neh-9-6']
        wrong_side = {k: v for k, v in record.items() if k != 'afterWordId'}
        with patch.dict(self.corpus.variants[('Nehemiah', ref)],
                        {'neh-9-6': {**wrong_side, 'beforeWordId': '16qDj'}}):
            with self.assertRaisesRegex(ValueError, 'cannot verify Hebrew addition boundary'):
                BUILDER.resolve_verse(self.corpus, 'Nehemiah', ref, row)

    def test_judges_ranged_addition_can_follow_its_target_verse(self):
        draft = BUILDER.editor(self.corpus, 'Judges', 16, {})
        self.assertEqual(draft.count('# Ranged witness candidate judg-16-13:'), 2)
        sources, targets = self.corpus.book('Judges')
        ref = '16:14'
        original = BUILDER.visible(sources[ref]['text'])
        translated = BUILDER.visible(targets[ref]['text'])
        row = {
            'sourceReference': ref,
            'sourceText': original,
            'targetText': translated,
            'groups': [],
            'unmappedSource': [{
                'tokens': list(range(len(BUILDER.source_words(original)))),
                'reason': 'Fixture exercises only the addition boundaries.',
            }],
            'unmappedTarget': [{
                'tokens': list(range(len(BUILDER.target_words(translated)))),
                'reason': 'judg-16-13 [G]: Fixture exercises witness registration.',
            }],
            'variantReadings': {'judg-16-13': 'follow-G'},
        }
        published = BUILDER.resolve_verse(self.corpus, 'Judges', ref, row)
        self.assertNotIn('sourceReference', published)
        self.assertEqual(published['review']['variantReadings'], {'judg-16-13': 'follow-G'})
        with patch.dict(self.corpus.variant_anchors, {'07B98': {
            **self.corpus.variant_anchors['07B98'], 'verse': 12,
        }}):
            with self.assertRaisesRegex(ValueError, 'cannot verify Hebrew addition boundary'):
                BUILDER.resolve_verse(self.corpus, 'Judges', ref, row)
        with patch.dict(row['variantReadings'], {'neh-7-68': 'uncertain'}):
            with self.assertRaisesRegex(ValueError, 'Record the UKRK decision'):
                BUILDER.resolve_verse(self.corpus, 'Judges', ref, row)

    def test_supplemental_row_does_not_duplicate_its_untouched_variant(self):
        sources, targets = self.corpus.book('Judges')
        ref, extra = '10:11', '10:12'
        source_text = BUILDER.visible(sources[ref]['text'])
        extra_text = BUILDER.visible(sources[extra]['text'])
        target_text = BUILDER.visible(targets[ref]['text'])
        row = {
            'sourceReference': ref,
            'sourceText': source_text,
            'additionalSources': [{'reference': extra, 'text': extra_text}],
            'targetText': target_text,
            'groups': [],
            'unmappedSource': [{
                'tokens': list(range(len(BUILDER.source_words(source_text)) +
                                     len(BUILDER.source_words(extra_text)))),
                'reason': 'Fixture exercises only variant ownership across source rows.',
            }],
            'unmappedTarget': [{
                'tokens': list(range(len(BUILDER.target_words(target_text)))),
                'reason': 'Fixture exercises only variant ownership across source rows.',
            }],
        }
        draft = BUILDER.editor(self.corpus, 'Judges', 10, {ref: [ref, extra]})
        self.assertIn('# Supplemental witness candidate judg-10-12:', draft)
        self.assertEqual(draft.count('# Witness judg-10-12:'), 1)
        result = BUILDER.resolve_verse(self.corpus, 'Judges', ref, row)
        self.assertNotIn('variantReadings', result['review'])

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
