#!/usr/bin/env python3
"""Unit checks for ot-review.py and the builder's reviewed chapters (Jonah 1)."""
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


class RoundTrip(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.draft = tool.draft_resource('Jonah', 1)
        cls.text = tool.to_text(cls.draft)

    def test_unchanged_text_reproduces_the_draft_exactly(self):
        resource, problems = tool.from_text(self.text)
        self.assertEqual(problems, [])
        self.assertEqual(resource, self.draft)
        self.assertEqual(tool.to_text(resource), self.text)
        published = read(builder.OUTPUT / 'jonah.json')
        for ref, verse in resource['verses'].items():
            chapter, number = map(int, ref.split(':'))
            entry = builder.published_review_entry(verse, chapter, number, 'resource', 'sha')
            self.assertEqual([ranges(g) for g in entry['groups']], [ranges(g) for g in published['verses'][ref]['groups']], ref)
        decisions = [line for line in self.text.splitlines() if line[:2] in ('g ', 's ', 't ')]
        self.assertEqual(builder.review_drafts(resource), sum(' // draft' in line or ' = draft: ' in line for line in decisions))
        self.assertEqual(builder.review_drafts(resource), len(decisions))

    def test_a_corrected_verse_changes_only_that_verse(self):
        before = 'g 0 = Now + came // draft +connective\ng 1 = the#0 word // draft +connective'
        self.assertIn(before, self.text)
        text = self.text.replace(before, 'g 0 = came // The waw-consecutive opens the verse.\ng 1 = Now the word')
        resource, problems = tool.from_text(text)
        self.assertEqual(problems, [])
        changed = [ref for ref in resource['verses'] if resource['verses'][ref] != self.draft['verses'][ref]]
        self.assertEqual(changed, ['1:1'])
        entry = builder.published_review_entry(resource['verses']['1:1'], 1, 1, 'resource', 'sha')
        english = entry['targetText']
        self.assertEqual([english[slice(*g['target'])] for g in entry['groups']][:2], ['came', 'Now the word'])
        self.assertEqual(entry['groups'][0]['note'], 'The waw-consecutive opens the verse.')
        self.assertTrue(all(g['method'] == builder.REVIEW_METHOD for g in entry['groups']))

    def test_validation_errors_name_their_line(self):
        lines = self.text.splitlines()

        def problems_for(old, new):
            self.assertIn(old, lines)
            return tool.from_text('\n'.join(new if line == old else line for line in lines))[1]

        def line_of(text):
            return lines.index(text) + 1

        joppa = 'g 7 = to#2 Joppa // draft'
        result = problems_for(joppa, 'g 7 = to + Joppa')
        self.assertTrue(any(p.startswith(f'line {line_of(joppa)} (1:3)') and 'add #n' in p for p in result), result)
        result = problems_for('g 3 = to // draft', 'g 2 = to')
        self.assertTrue(any('is already accounted for' in p for p in result), result)
        self.assertTrue(any('Hebrew words not accounted for: 3:' in p for p in result), result)
        result = problems_for('g 3 = to // draft', '')
        self.assertTrue(any(f'line {line_of("@ 1:1")} (1:1): Hebrew words not accounted for: 3:' in p for p in result), result)
        self.assertTrue(any('English words not accounted for: to' in p for p in result), result)
        result = problems_for('g 4 = Jonah // draft', 'g 4 = Jonas')
        self.assertTrue(any("'Jonas' occurs 0 time(s)" in p for p in result), result)
        result = problems_for('g 4 = Jonah // draft', 'g 99 = Jonah')
        self.assertTrue(any('99 is not a Hebrew word number' in p for p in result), result)
        folded = next(line for line in lines if line.startswith('s ') and '(-)' in line)
        result = problems_for(folded, folded.split('=')[0] + '=')
        self.assertTrue(any('needs a reason' in p for p in result), result)
        start = line_of('@ 1:17') - 1
        end = next((i for i in range(start, len(lines)) if not lines[i].strip()), len(lines))
        result = tool.from_text('\n'.join(lines[:start] + lines[end:]))[1]
        self.assertIn('verse 1:17 is missing from the text', result)

    def test_registering_needs_every_draft_line_reviewed(self):
        self.assertTrue(any('draft line(s) left' in p for p in tool.check_resource(self.draft, strict=True)))
        resource, problems = tool.from_text(finished(self.text))
        self.assertEqual(problems, [])
        self.assertEqual(tool.check_resource(resource, strict=True), [])


class RegisteredReviews(unittest.TestCase):
    def test_a_registered_chapter_replaces_the_draft_and_nothing_else(self):
        resource, problems = tool.from_text(finished(tool.to_text(tool.draft_resource('Jonah', 1))))
        self.assertEqual(problems, [])
        with tempfile.TemporaryDirectory() as folder:
            folder = Path(folder)
            output, reviews = folder / 'links', folder / 'reviews'
            shutil.copytree(builder.OUTPUT, output)
            reviews.mkdir()
            path = reviews / 'jonah-1.json'
            path.write_text(json.dumps(resource, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            registry = folder / 'registry.json'
            registry.write_text(json.dumps({'resources': [{'file': 'jonah-1.json', 'sha256': tool.sha(path), 'status': 'accepted'}]}))
            index = builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)
            jonah, draft = read(output / 'jonah.json'), read(builder.OUTPUT / 'jonah.json')
            reviewed = [ref for ref, entry in jonah['verses'].items() if entry.get('review')]
            self.assertEqual(reviewed, [ref for ref in jonah['verses'] if ref.startswith('1:')])
            self.assertEqual(jonah['reviewedChapters'], [1])
            self.assertEqual(jonah['counts']['reviewedVerses'], 17)
            self.assertEqual(index['counts']['reviewedVerses'], 17)
            self.assertEqual(index['reviewedResources'], [{'file': str(path), 'sha256': tool.sha(path)}])
            for ref in jonah['verses']:
                if not ref.startswith('1:'):
                    self.assertEqual(jonah['verses'][ref], draft['verses'][ref])
            self.assertEqual([ranges(g) for g in jonah['verses']['1:3']['groups']], [ranges(g) for g in draft['verses']['1:3']['groups']])
            self.assertTrue(all(g['method'] == builder.REVIEW_METHOD for g in jonah['verses']['1:3']['groups']))
            self.assertTrue(jonah['verses']['1:3']['review']['sourceNotes'])
            for name in ('genesis.json', 'psalms.json'):
                self.assertEqual((output / name).read_bytes(), (builder.OUTPUT / name).read_bytes())
            # Applying again changes nothing.
            before = {p.name: p.read_bytes() for p in output.glob('*.json')}
            builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)
            self.assertEqual(before, {p.name: p.read_bytes() for p in output.glob('*.json')})
            # A file edited after registering is refused.
            path.write_text(path.read_text(encoding='utf-8').replace('"Jonah"', '"Jonah" '), encoding='utf-8')
            with self.assertRaisesRegex(ValueError, 'changed after it was registered'):
                builder.apply_registered_reviews(output, registry=registry, reviews_dir=reviews)


class Register(unittest.TestCase):
    def test_register_records_the_file_and_both_notes(self):
        resource, _ = tool.from_text(finished(tool.to_text(tool.draft_resource('Jonah', 1))))
        with tempfile.TemporaryDirectory() as folder:
            folder = Path(folder)
            saved = builder.REVIEWS, builder.REGISTRY, tool.ROOT
            try:
                builder.REVIEWS, builder.REGISTRY, tool.ROOT = folder / 'reviews', folder / 'registry.json', folder
                builder.REGISTRY.write_text(json.dumps({'schemaVersion': 1, 'resources': []}))
                builder.REVIEWS.mkdir()
                path = builder.REVIEWS / 'jonah-1.json'
                path.write_text(json.dumps(resource, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                for name in ('jonah-1.md', 'jonah-1.peer.md'):
                    (folder / name).write_text('note\n')
                args = type('Args', (), {'book': 'jonah', 'chapter': 1, 'author': 'jonah-1.md', 'peer': 'missing.md', 'no_build': True})
                with self.assertRaisesRegex(SystemExit, 'Missing independentPeer note'):
                    tool.cmd_register(args)
                args.peer = 'jonah-1.peer.md'
                self.assertEqual(tool.cmd_register(args), 0)
                entry = read(builder.REGISTRY)['resources'][0]
                self.assertEqual(entry['sha256'], tool.sha(path))
                self.assertEqual(entry['independentPeer'], {'file': 'jonah-1.peer.md', 'sha256': tool.sha(folder / 'jonah-1.peer.md')})
                # A file with draft lines left is refused.
                path.write_text(json.dumps(tool.draft_resource('Jonah', 1), ensure_ascii=False) + '\n', encoding='utf-8')
                with self.assertRaisesRegex(SystemExit, 'Fix the problems'):
                    tool.cmd_register(args)
            finally:
                builder.REVIEWS, builder.REGISTRY, tool.ROOT = saved


if __name__ == '__main__':
    unittest.main()
