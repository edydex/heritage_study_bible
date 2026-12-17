import importlib.util
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

SPEC = importlib.util.spec_from_file_location(
    'build_bes_ot_links', Path(__file__).with_name('build-bes-ot-links.py')
)
BUILDER = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(BUILDER)


class BesOldTestamentLinksTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        root = Path(os.environ.get('HERITAGE_BES_TEST_ROOT', BUILDER.ROOT))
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
        self.assertIn('0:Salmo 1:de 2:David', chapter)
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
            'groups': [{'sourceTokens': [title_word], 'targetTokens': [[0]]}],
            'unmappedSource': [{
                'tokens': [i for i, (_, _, word) in enumerate(BUILDER.source_word_parts(source_parts))
                           if i != title_word and BUILDER.HEBREW_LETTER.search(word.group())],
                'reason': 'Fixture exercises only the title noun.',
            }],
            'unmappedTarget': [{
                'tokens': list(range(1, len(BUILDER.target_words(raw)))),
                'reason': 'Fixture exercises only the title noun.',
            }],
        }
        resolved = BUILDER.resolve_verse(self.corpus, 'Psalms', ref, row)
        self.assertEqual(resolved['sourceText'], body)
        group = resolved['groups'][0]
        self.assertEqual(group['sourceAnchors'][0]['verse'], 0)
        self.assertEqual(group['sourceAnchors'][0]['text'], BUILDER.source_words(title)[0].group())
        self.assertEqual(raw[slice(*group['target'])], 'Salmo')
        row['additionalSources'][0]['text'] = body
        with self.assertRaisesRegex(ValueError, 'supplemental Hebrew text changed'):
            BUILDER.resolve_verse(self.corpus, 'Psalms', ref, row)

    def test_tokenization_preserves_words_and_javascript_offsets(self):
        text = "¡Año! Se quedó con Noemí, y él se lo dio. 𐤀"
        self.assertEqual([word.group() for word in BUILDER.target_words(text)],
                         ['Año', 'Se', 'quedó', 'con', 'Noemí', 'y', 'él', 'se', 'lo', 'dio', '𐤀'])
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
        verses = self.review('genesis-2')
        BUILDER.check_source_ownership('Genesis', verses)
        recipient = verses['2:5']['groups']
        shifted = [a for g in recipient for a in g.get('sourceAnchors', []) if a['verse'] == 4]
        self.assertEqual(len(shifted), 6)
        self.assertEqual(len(verses['2:4']['review']['movedSource']), 6)
        verses['2:4']['review']['movedSource'][0]['destination'] = '2:6'
        with self.assertRaisesRegex(ValueError, 'no matching decision at 2:6'):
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

    def review(self, name):
        packet = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / (name + '.json'))
        return BUILDER.check(self.corpus, packet)

    def test_variant_uses_only_the_second_occurrence_of_campo(self):
        row = self.review('genesis-4')['4:8']
        self.assertEqual(row['review']['variantReadings']['gen-4-8'], 'follow-S')
        first, second = row['targetText'].index('campo'), row['targetText'].rindex('campo')
        ranges = [r for g in row['groups'] for r in g.get('targetRanges', [g['target']])]
        self.assertFalse(any(a <= first < z for a, z in ranges))
        self.assertTrue(any(a <= second < z for a, z in ranges))
        self.assertTrue(any('gen-4-8' in n['reason'] and n['startOffset'] == first
                            for n in row['review']['targetNotes']))

    def test_only_the_first_verb_moves_into_jonah_2_1(self):
        verses = self.review('jonah-2')
        self.assertEqual(len(verses['2:2']['review']['movedSource']), 1)
        self.assertEqual(verses['2:2']['review']['movedSource'][0]['startOffset'], 0)
        self.assertEqual(verses['2:2']['review']['movedSource'][0]['destination'], '2:1')

    def test_mixed_record_checks_the_chosen_witness_for_an_omission(self):
        packet = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / '2-samuel-12.json')
        key = '2sam-12-14'
        row = packet['verses']['12:14']
        self.assertEqual(row['variantReadings'][key], 'follow-G')
        BUILDER.check(self.corpus, packet)
        row['variantReadings'][key] = 'follow-Q'
        with self.assertRaisesRegex(ValueError, 'name the witness'):
            BUILDER.check(self.corpus, packet)
        row['variantReadings'][key] = 'follow-G'
        row['variantTargetReferences'] = {key: '12:15'}
        with self.assertRaisesRegex(ValueError, 'only a witness addition or substitution'):
            BUILDER.check(self.corpus, packet)

    def test_substitution_across_verses_requires_the_matching_target_gap(self):
        packet = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / '1-samuel-9.json')
        key = '1sam-9-26'
        verses = BUILDER.check(self.corpus, packet)
        self.assertEqual(verses['9:26']['review']['variantTargetReferences'], {key: '9:25'})
        destinations = packet['verses']['9:26']['variantTargetReferences']
        destinations[key] = '9:24'
        with self.assertRaisesRegex(ValueError, 'adjacent Spanish verse'):
            BUILDER.check(self.corpus, packet)
        destinations[key] = '9:25'
        for note in packet['verses']['9:25']['unmappedTarget']:
            note['reason'] = note['reason'].replace(key, key + '0')
        with self.assertRaisesRegex(ValueError, 'name the witness'):
            BUILDER.check(self.corpus, packet)

    def test_addition_in_next_verse_needs_its_own_witness_evidence(self):
        packet = BUILDER.read(self.corpus.root / BUILDER.REVIEWS / '1-samuel-14.json')
        key = '1sam-14-23'
        verses = BUILDER.check(self.corpus, packet)
        self.assertEqual(verses['14:23']['review']['variantTargetReferences'], {key: '14:24'})
        for note in packet['verses']['14:24']['unmappedTarget']:
            note['reason'] = note['reason'].replace(key, '1sam-14-24')
        with self.assertRaisesRegex(ValueError, 'name the witness'):
            BUILDER.check(self.corpus, packet)

    def test_substitution_across_chapters_blocks_a_partial_book_build(self):
        verses = self.review('1-samuel-10')
        with self.assertRaisesRegex(ValueError, 'missing reviewed Spanish verse 11:1'):
            BUILDER.check_source_ownership('1 Samuel', verses)
        verses.update(self.review('1-samuel-11'))
        BUILDER.check_source_ownership('1 Samuel', verses)
        for note in verses['11:1']['review']['targetNotes']:
            note['reason'] = note['reason'].replace('[G]', '[S]').replace('[Q]', '[S]')
        with self.assertRaisesRegex(ValueError, 'name the witness'):
            BUILDER.check_source_ownership('1 Samuel', verses)

    def test_stale_notes_first_pass_or_same_reviewer_block_build(self):
        registry = BUILDER.read(self.corpus.root / BUILDER.REGISTRY)
        registry['reviewedResources'] = registry['reviewedResources'][:1]
        item = registry['reviewedResources'][0]
        with TemporaryDirectory() as temporary:
            path = Path(temporary)
            for key, value in [('firstPassSha256', 'changed'), ('peerSha256', 'changed'),
                               ('authorReviewer', item['peerReviewer'].upper())]:
                altered = dict(registry, reviewedResources=[dict(item, **{key: value})])
                BUILDER.write_json(path / 'registry.json', altered)
                with self.assertRaises(ValueError):
                    BUILDER.build(self.corpus, path / 'registry.json', path / 'out')
                self.assertFalse((path / 'out').exists())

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
