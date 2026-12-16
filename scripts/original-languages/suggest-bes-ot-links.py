#!/usr/bin/env python3
"""Make a private Hebrew-to-Spanish author worksheet from the two installed editions.

No publisher tags or pre-existing reviews are used for training. Each proposed pair
is a hint, not an accepted decision. Every verse is included, even if it has no hint.
This output deliberately uses a different schema from reader links and review files.
"""
import argparse
from collections import Counter, defaultdict
import importlib.util
from math import exp
from pathlib import Path

spec = importlib.util.spec_from_file_location('bes', Path(__file__).with_name('build-bes-ot-links.py'))
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)


def pairs(corpus):
    concordance = b.read(corpus.root / b.LANGUAGES / 'hebrew-concordance.json')
    b.require(concordance['revision'] == b.HEBREW_REVISION, 'Hebrew concordance changed')
    # Keep the actual verse and word index beside each lemma. Different occurrences
    # of the same lemma remain different choices, even within a single verse.
    codes = {}
    for item in concordance['books']:
        name = item['name']
        source, targets = corpus.book(name)
        for ref, verse in targets.items():
            refs = [ref] if ref in source else []
            if ref.endswith(':1') and ref[:-1] + '0' in source:
                refs.append(ref[:-1] + '0')
            words = []
            for key in refs:
                row = item['verses'].get(key)
                if not row:
                    continue
                text = b.visible(source[key]['text'])
                b.require(row['text'] == text, f'{name} {key}: concordance text changed')
                tokens = b.source_words(text)
                for i, token in enumerate(tokens):
                    ids = tuple(sorted({lemma for a, z, lemmas in row['words']
                                        if a < token.end() and token.start() < z for lemma in lemmas
                                        if not concordance['lemmas'][lemma]['lemma'].startswith('OSHB prefix')}))
                    if ids and b.HEBREW_LETTER.search(token.group()):
                        words.append((key, i, ids))
            spanish = [w.group().casefold() for w in b.target_words(b.visible(verse['text']))]
            yield name, ref, words, [codes.setdefault(word, len(codes)) for word in spanish]


def learn(rows, rounds=5):
    """Sparse lexical EM with a soft positional prior and an unaligned alternative."""
    freq = Counter()
    counts = defaultdict(Counter)
    for _, _, words, tokens in rows:
        freq.update(tokens)
        for lemma in {x[2] for x in words}:
            counts[lemma].update(set(tokens))
    frequency = sum(freq.values())
    background = {t: n / frequency for t, n in freq.items()}
    tables = {}
    for key, seen in counts.items():
        total = sum(seen.values())
        tables[key] = {token: n / total for token, n in seen.items() if n >= 2}
    # One observation can never establish a translation. Suppress singletons
    # and keep article and preposition guesses away from rare content words.
    position = [exp(-3.0 * d / 100) for d in range(101)]
    def candidates(words, tokens):
        n = len(tokens)
        lookup = [(tables[lemma], (i + .5) / len(words)) for i, (_, _, lemma) in enumerate(words)]
        for j, token in enumerate(tokens):
            here = (j + .5) / n
            scores = [(i, prob * position[round(abs(center - here) * 100)])
                      for i, (table, center) in enumerate(lookup) if (prob := table.get(token))]
            yield j, token, scores, background[token] * 2 + sum(s for _, s in scores)
    for _ in range(rounds):
        weights = {key: dict.fromkeys(table, 0.) for key, table in tables.items()}
        for _, _, words, tokens in rows:
            updates = [weights[key] for _, _, key in words]
            for _, token, scores, norm in candidates(words, tokens):
                for i, score in scores:
                    updates[i][token] += score / norm
        for key, table in weights.items():
            denom = sum(table.values()) + 1
            tables[key] = {t: score / denom for t, score in table.items() if score > .02}
    for name, ref, words, tokens in rows:
        hints = []
        for j, token, scores, norm in candidates(words, tokens):
            if not scores:
                continue
            best, score = max(scores, key=lambda pair: pair[1])
            src, i, lemma = words[best]
            if score / norm >= .55 and counts[lemma][token] >= 3:
                hints.append([j, src, i])
        yield name, ref, hints


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=b.ROOT)
    parser.add_argument('--output', required=True, type=Path)
    args = parser.parse_args()
    root = args.root.resolve()
    out = args.output.resolve()
    b.require(not out.is_relative_to(root), 'Keep unreviewed worksheets outside the checkout')
    b.require(not out.exists(), 'Use a new directory for the worksheet')
    corpus = b.Corpus(root)
    rows = list(pairs(corpus))
    packets = defaultdict(dict)
    for name, ref, hints in learn(rows):
        packets[name][ref] = hints
    b.require(set(packets) == set(corpus.sources), 'Missing OT book')
    for name, packet in packets.items():
        b.require(packet.keys() == corpus.book(name)[1].keys(), f'{name}: missing Spanish verse')
        b.write_json(out / (b.slug(name) + '.json'), {
            'kind': 'unreviewed-suggestions', 'book': name,
            'columns': ['spanishWord', 'sourceRef', 'hebrewWord'],
            'suggestions': packet,
        }, compact=True)
    print(len(packets), 'books,', len(rows), 'rows,', sum(len(h) for p in packets.values() for h in p.values()),
          'suggestions. No reviews or reader resources written.')


if __name__ == '__main__':
    main()
