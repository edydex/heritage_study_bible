"""The reader receives only the signed-off chapter set, with explicit verse moves."""
import copy
import unittest

from bes_reviews import parse_verse, read_chapter
from reviewed_link_resources import load_module, read

builder = load_module('build_bes_links', 'build-bes-links.py')


class SpanishLinks(unittest.TestCase):
    def test_installed_files_match_two_reviews(self):
        artifacts, manifest = builder.build()
        for path, data in artifacts.items():
            self.assertEqual(path.read_bytes(), data, str(path))
        expected = {path.name for path in artifacts if path.parent.name == 'bes-word-links'}
        actual = {path.name for path in (builder.ORIGINAL / 'bes-word-links').glob('*.json')}
        self.assertEqual(actual, expected)
        self.assertEqual(manifest['reviewedVerseCount'],
                         sum(book['reviewedTargetVerses'] for book in manifest['books'].values()))
        self.assertEqual(manifest['counts']['groups'],
                         sum(book['groups'] for book in manifest['books'].values()))

    def test_unapproved_chapters_or_invalid_evidence_cannot_ship(self):
        status = read(builder.REGISTRY)
        item = next(i for i in status['resources'] if i['book'] == 'Colossians' and i['chapter'] == 1)
        for field in ('status', 'reviewer', 'noteSha256', 'sha256'):
            with self.subTest(field=field), self.assertRaises(ValueError):
                entry = copy.deepcopy(item)
                if field == 'status':
                    entry['status'] = 'draft'
                elif field == 'reviewer':
                    entry['peer'][field] = entry['author'][field]
                else:
                    entry['author'][field] = 'a' * 64
                builder.accepted_chapters({**status, 'resources': [entry]}, builder.REVIEWS,
                                          {'Colossians': {}}, {'Colossians': {'1:1': 'test'}})

    def test_omissions_and_double_ownership_fail(self):
        with self.assertRaisesRegex(ValueError, 'Unexplained'):
            parse_verse('1 0 -', 'α β', 'uno dos')
        with self.assertRaisesRegex(ValueError, 'assigned twice'):
            parse_verse('1 0+1 1', 'α β', 'uno dos')
        with self.assertRaisesRegex(ValueError, 'Incomplete'):
            read_chapter('1 0', 'Test', 1, {'1:1': 'α', '1:2': 'β'}, {'1:1': 'uno'})

    def test_physical_occurrences_remain_distinct(self):
        row = parse_verse('1 0 1 2', 'καὶ ἔτι καὶ', 'y aún y')
        self.assertEqual(row['groups'][2]['targetPhrases'], [{'text': 'y', 'occurrence': 1}])
        self.assertEqual(row['groups'][2]['sourceTokens'], [2])

    def test_selected_additions_do_not_include_substitutions(self):
        marks = read(builder.ROOT / 'src/data/besTextAdditions.json')
        mixed = marks['Hebrews 13:21']
        self.assertEqual([mixed['text'][a:b] for a, b in mixed['ranges']], ['obra'])
        text = marks['Colossians 1:14']
        self.assertEqual([text['text'][a:b] for a, b in text['ranges']], ['por medio de su sangre'])
        self.assertNotIn('Colossians 1:12', marks)
