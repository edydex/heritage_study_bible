#!/usr/bin/env python3
"""Unit checks for ot-review.py and the builder's reviewed chapters."""
import importlib.util
import json
import shutil
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('ot_review', HERE / 'ot-review.py')
tool = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tool)
builder = tool.builder


def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))


def ranges(group):
    return {key: group[key] for key in ('source', 'target', 'sourceRanges', 'targetRanges') if key in group}


def finished(text):
    """The draft text with every draft marker reviewed away (for registering)."""
    lines = []
    for line in text.splitlines():
        if line.startswith('g ') and ' // draft' in line:
            line = line.split(' // draft')[0]
        elif line.startswith(('s ', 't ')) and ' = draft: ' in line:
            line = line.replace(' = draft: ', ' = ')
        lines.append(line)
    return '\n'.join(lines)


# Every Old Testament chapter is registered now, so the draft tests use a saved
# publisher-table draft of Ezekiel 1-4 (test-data/), put in place of the
# published ezekiel.json in a copy of the output folder. Ezekiel 2:4 has
# "the Lord GOD" for אֲדֹנָי יְהוִה.
DRAFT_FIXTURE = HERE / 'test-data' / 'bsb-ot-ezekiel-1-4-draft.json'
PUBLISHED = builder.OUTPUT
_scratch = None


def setUpModule():
    global _scratch
    _scratch = tempfile.TemporaryDirectory()
    output = Path(_scratch.name) / 'links'
    shutil.copytree(PUBLISHED, output)
    shutil.copyfile(DRAFT_FIXTURE, output / 'ezekiel.json')
    builder.OUTPUT = output


def tearDownModule():
    builder.OUTPUT = PUBLISHED
    _scratch.cleanup()


DRAFT = ('Ezekiel', 2)
DRAFT_FILE = 'ezekiel.json'


class RoundTrip(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.draft = tool.draft_resource(*DRAFT)
        cls.text = tool.to_text(cls.draft)

    def test_unchanged_text_reproduces_the_draft_exactly(self):
        resource, problems = tool.from_text(self.text)
        self.assertEqual(problems, [])
        self.assertEqual(resource, self.draft)
        self.assertEqual(tool.to_text(resource), self.text)
        published = read(builder.OUTPUT / DRAFT_FILE)
        for ref, verse in resource['verses'].items():
            chapter, number = map(int, ref.split(':'))
            entry = builder.published_review_entry(verse, chapter, number, 'resource', 'sha')
            self.assertEqual([ranges(g) for g in entry['groups']], [ranges(g) for g in published['verses'][ref]['groups']], ref)
        decisions = [line for line in self.text.splitlines() if line[:2] in ('g ', 's ', 't ')]
        self.assertEqual(builder.review_drafts(resource), sum(' // draft' in line or ' = draft: ' in line for line in decisions))
        self.assertEqual(builder.review_drafts(resource), len(decisions))

    def test_a_corrected_verse_changes_only_that_verse(self):
        before = 'g 13 = the Lord // draft\ng 14 = GOD // draft'
        self.assertIn(before, self.text)
        text = self.text.replace(before, 'g 13 14 = the Lord GOD // The divine name after Adonai.')
        resource, problems = tool.from_text(text)
        self.assertEqual(problems, [])
        changed = [ref for ref in resource['verses'] if resource['verses'][ref] != self.draft['verses'][ref]]
        self.assertEqual(changed, ['2:4'])
        entry = builder.published_review_entry(resource['verses']['2:4'], 2, 4, 'resource', 'sha')
        english = entry['targetText']
        joined = next(g for g in entry['groups'] if 'sourceRanges' in g)
        self.assertEqual(english[slice(*joined['target'])], 'the Lord GOD')
        self.assertEqual(joined['note'], 'The divine name after Adonai.')
        self.assertTrue(all(g['method'] == builder.REVIEW_METHOD for g in entry['groups']))

    def test_validation_errors_name_their_line(self):
        lines = self.text.splitlines()

        def problems_for(old, new):
            self.assertIn(old, lines)
            return tool.from_text('\n'.join(new if line == old else line for line in lines))[1]

        def line_of(text):
            return lines.index(text) + 1

        them = 'g 10 = to#2 them // draft'
        result = problems_for(them, 'g 10 = to + them')
        self.assertTrue(any(p.startswith(f'line {line_of(them)} (2:4)') and 'add #n' in p for p in result), result)
        result = problems_for('g 12 = says // draft', 'g 11 = says')
        self.assertTrue(any('is already accounted for' in p for p in result), result)
        self.assertTrue(any('Hebrew words not accounted for: 12:' in p for p in result), result)
        result = problems_for('g 12 = says // draft', '')
        self.assertTrue(any(f'line {line_of("@ 2:4")} (2:4): Hebrew words not accounted for: 12:' in p for p in result), result)
        self.assertTrue(any('English words not accounted for: says' in p for p in result), result)
        result = problems_for('g 14 = GOD // draft', 'g 14 = GODS')
        self.assertTrue(any("'GODS' occurs 0 time(s)" in p for p in result), result)
        result = problems_for('g 14 = GOD // draft', 'g 99 = GOD')
        self.assertTrue(any('99 is not a Hebrew word number' in p for p in result), result)
        unlinked = next(line for line in lines if line.startswith('s '))
        result = problems_for(unlinked, unlinked.split('=')[0] + '=')
        self.assertTrue(any('needs a reason' in p for p in result), result)
        start = line_of('@ 2:10') - 1
        end = next((i for i in range(start, len(lines)) if not lines[i].strip()), len(lines))
        result = tool.from_text('\n'.join(lines[:start] + lines[end:]))[1]
        self.assertIn('verse 2:10 is missing from the text', result)

    def test_registering_needs_every_draft_line_reviewed(self):
        self.assertTrue(any('draft line(s) left' in p for p in tool.check_resource(self.draft, strict=True)))
        resource, problems = tool.from_text(finished(self.text))
        self.assertEqual(problems, [])
        self.assertEqual(tool.check_resource(resource, strict=True), [])


class PilotChapters(unittest.TestCase):
    def test_a_registered_pilot_chapter_is_published_and_written_as_reviewed(self):
        jonah = read(builder.OUTPUT / 'jonah.json')
        verses = {ref: entry for ref, entry in jonah['verses'].items() if ref.startswith('1:')}
        self.assertEqual(len(verses), 17)
        for ref, entry in verses.items():
            self.assertEqual(entry['review']['resource'], 'scripts/original-languages/reviewed-bsb-ot/jonah-1.json', ref)
            self.assertTrue(entry['review']['completeAccounting'])
            self.assertTrue(entry['groups'])
            self.assertTrue(all(g['method'] == builder.REVIEW_METHOD for g in entry['groups']), ref)
        self.assertIn(1, jonah['reviewedChapters'])
        # totext starts from the reviewed file, with no draft lines; the draft is not published any more.
        reviewed = read(tool.review_path('Jonah', 1))
        self.assertEqual(builder.review_drafts(reviewed), 0)
        resource, problems = tool.from_text(tool.to_text(reviewed))
        self.assertEqual(problems, [])
        self.assertEqual(resource['verses'], reviewed['verses'])
        with self.assertRaisesRegex(SystemExit, 'published as reviewed'):
            tool.draft_resource('Jonah', 1)


class RegisteredReviews(unittest.TestCase):
    def test_a_registered_chapter_replaces_the_draft_and_nothing_else(self):
        resource, problems = tool.from_text(finished(tool.to_text(tool.draft_resource(*DRAFT))))
        self.assertEqual(problems, [])
        with tempfile.TemporaryDirectory() as folder:
            folder = Path(folder)
            output, reviews = folder / 'links', folder / 'reviews'
            shutil.copytree(builder.OUTPUT, output)
            shutil.copytree(builder.REVIEWS, reviews)  # the registered pilot chapters stay registered
            path = reviews / 'ezekiel-2.json'
            path.write_text(json.dumps(resource, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            others = [entry for entry in read(builder.REGISTRY)['resources'] if not entry['file'].startswith('ezekiel-')]
            entries = others + [{'file': 'ezekiel-2.json', 'sha256': tool.sha(path), 'status': 'accepted'}]
            registry = folder / 'registry.json'
            registry.write_text(json.dumps({'resources': entries}))
            pilot = (read(builder.OUTPUT / 'index.json')['counts']['reviewedVerses']
                     - read(PUBLISHED / DRAFT_FILE)['counts']['reviewedVerses'])
            index = builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)
            ezekiel, draft = read(output / DRAFT_FILE), read(builder.OUTPUT / DRAFT_FILE)
            # Only chapter 2 is reviewed; the rest of the book stays the draft.
            for ref, entry in ezekiel['verses'].items():
                self.assertEqual(bool(entry.get('review')), ref.startswith('2:'), ref)
                if not ref.startswith('2:'):
                    self.assertEqual(entry, draft['verses'][ref], ref)
            self.assertEqual(ezekiel['reviewedChapters'], [2])
            self.assertEqual(ezekiel['counts']['reviewedVerses'], 10)
            self.assertEqual(index['counts']['reviewedVerses'], pilot + 10)
            self.assertIn({'file': str(path), 'sha256': tool.sha(path)}, index['reviewedResources'])
            self.assertEqual([ranges(g) for g in ezekiel['verses']['2:3']['groups']], [ranges(g) for g in draft['verses']['2:3']['groups']])
            self.assertTrue(all(g['method'] == builder.REVIEW_METHOD for g in ezekiel['verses']['2:3']['groups']))
            # Every other book comes out byte for byte the same as published.
            untouched = [path.name for path in sorted(output.glob('*.json')) if path.name not in ('index.json', DRAFT_FILE)]
            self.assertIn('daniel.json', untouched)
            # (their review entries name the copied reviews folder instead of the real one)
            here = str(reviews).encode() + b'/'
            for name in untouched:
                rebuilt = (output / name).read_bytes().replace(here, b'scripts/original-languages/reviewed-bsb-ot/')
                self.assertEqual(rebuilt, (PUBLISHED / name).read_bytes(), name)
            # Applying again changes nothing.
            before = {p.name: p.read_bytes() for p in output.glob('*.json')}
            builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)
            self.assertEqual(before, {p.name: p.read_bytes() for p in output.glob('*.json')})
            # A file edited after registering is refused.
            path.write_text(path.read_text(encoding='utf-8').replace('"Ezekiel"', '"Ezekiel" '), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'changed after it was registered'):
                builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)


class Register(unittest.TestCase):
    def test_register_records_the_file_and_both_notes(self):
        resource, _ = tool.from_text(finished(tool.to_text(tool.draft_resource(*DRAFT))))
        with tempfile.TemporaryDirectory() as folder:
            folder = Path(folder)
            saved = builder.REVIEWS, builder.REGISTRY, tool.ROOT
            draft = tool.draft_resource(*DRAFT)
            try:
                builder.REVIEWS, builder.REGISTRY, tool.ROOT = folder / 'reviews', folder / 'registry.json', folder
                builder.REGISTRY.write_text(json.dumps({'schemaVersion': 1, 'resources': []}))
                builder.REVIEWS.mkdir()
                path = builder.REVIEWS / 'ezekiel-2.json'
                path.write_text(json.dumps(resource, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                for name in ('ezekiel-2.md', 'ezekiel-2.peer.md'):
                    (folder / name).write_text('note\n')
                args = type('Args', (), {'book': 'ezekiel', 'chapter': 2, 'author': 'ezekiel-2.md', 'peer': 'missing.md', 'no_build': True})
                with self.assertRaisesRegex(SystemExit, 'Missing independentPeer note'):
                    tool.cmd_register(args)
                args.peer = 'ezekiel-2.peer.md'
                self.assertEqual(tool.cmd_register(args), 0)
                entry = read(builder.REGISTRY)['resources'][0]
                self.assertEqual(entry['sha256'], tool.sha(path))
                self.assertEqual(entry['independentPeer'], {'file': 'ezekiel-2.peer.md', 'sha256': tool.sha(folder / 'ezekiel-2.peer.md')})
                # A file with draft lines left is refused.
                path.write_text(json.dumps(draft, ensure_ascii=False) + '\n', encoding='utf-8')
                with self.assertRaisesRegex(SystemExit, 'Fix the problems'):
                    tool.cmd_register(args)
            finally:
                builder.REVIEWS, builder.REGISTRY, tool.ROOT = saved


if __name__ == '__main__':
    unittest.main()
