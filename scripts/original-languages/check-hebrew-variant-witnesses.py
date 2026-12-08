#!/usr/bin/env python3
"""Re-check the Q and S readings of the Hebrew variant layer against the transcription datasets.

The datasets are not bundled (CC BY-NC 4.0). Fetch the feature files named in the pilot's
sources.etcbc-dss.files and sources.dt-ucph-sp.files of hebrew-variants.json, at the commits given there, into two
folders, then run:

    python3 -I scripts/original-languages/check-hebrew-variant-witnesses.py DSS_TF_DIR SP_TF_DIR

For every reading and witness check with a `dataset`, the script confirms that:
  - Q: the letters of `text` (or of the transcription) occur, in order, on the scroll lines named,
    and the transcription's letters equal the reading's letters;
  - S: the words occur in the verse of the Samaritan dataset (or the dataset verse named in `verse`).
It exits non-zero on the first mismatch.
"""
import json
import os
import re
import sys
from pathlib import Path

LAYER = Path(__file__).with_name('hebrew-variants.json')
HEB = re.compile('[א-ת]')


def _spec(s):
    out = []
    for part in s.split(','):
        a, _, b = part.partition('-')
        out.extend(range(int(a), int(b or a) + 1))
    return out


def read_tf(path, edge=False):
    out, nxt, header = {}, 1, True
    with open(path, encoding='utf-8') as fh:
        for line in fh:
            line = line.rstrip('\n')
            if header:
                if line.startswith('@'):
                    continue
                header = False
                if line == '':
                    continue
            if '\t' in line:
                ns, val = line.split('\t', 1)
                nodes = _spec(ns)
            else:
                nodes, val = [nxt], line
            if edge:
                val = _spec(val)
                val = (min(val), max(val))
            for n in nodes:
                out[n] = val
            nxt = max(nodes) + 1
    return out


def letters(s):
    return ''.join(HEB.findall(s or ''))


def unshin(s):
    for a in ('שׁ', 'שׂ'):
        s = s.replace(a, 'ש')
    return s.replace('ׁ', '').replace('ׂ', '')


def load_dss(d):
    f = lambda n, e=False: read_tf(os.path.join(d, n + '.tf'), e)  # noqa: E731
    otype, oslots = f('otype'), f('oslots', True)
    spans = {}
    for kind in ('scroll', 'fragment', 'line'):
        labels = f(kind)
        spans[kind] = sorted((oslots[n][0], oslots[n][1], labels.get(n)) for n, t in otype.items() if t == kind)
    full = f('full')

    def container(kind, slot):
        lo, hi = 0, len(spans[kind]) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            a, b, lab = spans[kind][mid]
            if slot < a:
                hi = mid - 1
            elif slot > b:
                lo = mid + 1
            else:
                return lab
        return None

    lines = {}
    for w in sorted(n for n, t in otype.items() if t == 'word'):
        s = oslots[w][0]
        key = (container('scroll', s), container('fragment', s), container('line', s))
        lines.setdefault(key, []).append(full.get(w) or '')
    return lines


def load_sp(d):
    f = lambda n, e=False: read_tf(os.path.join(d, n + '.tf'), e)  # noqa: E731
    otype, oslots = f('otype'), f('oslots', True)
    book, chapter, verse = f('book'), f('chapter'), f('verse')
    verses = sorted((oslots[n][0], oslots[n][1], n) for n, t in otype.items() if t == 'verse')
    chap = sorted((oslots[n][0], oslots[n][1], chapter[n]) for n, t in otype.items() if t == 'chapter')
    bks = sorted((oslots[n][0], oslots[n][1], book[n]) for n, t in otype.items() if t == 'book')
    cons, trailer = f('g_cons_utf8'), f('trailer')

    def find(spans, slot):
        for a, b, lab in spans:
            if a <= slot <= b:
                return lab
    text = {}
    vi = 0
    for w in sorted(n for n, t in otype.items() if t == 'word'):
        s = oslots[w][0]
        while not (verses[vi][0] <= s <= verses[vi][1]):
            vi += 1
        key = f'{find(bks, s)} {find(chap, s)}:{verse[verses[vi][2]]}'
        text[key] = text.get(key, '') + (cons.get(w) or '') + (trailer.get(w) or '')
    return text


def strip_supra(s):
    return re.sub(r'\(\^.*?\^\)', '', s)


def check_q(lines, ds, text, label):
    lab_lines = ds['lines'] if isinstance(ds['lines'], list) else [ds['lines']]
    frags = ds['fragment'] if isinstance(ds['fragment'], list) else [ds['fragment']]
    keys = [(ds['scroll'], fr, str(ln)) for fr in frags for ln in lab_lines]
    missing = [k for k in keys if k not in lines]
    if len(missing) == len(keys):
        raise SystemExit(f'{label}: no lines {keys}')
    joined = ' '.join(' '.join(lines[k]) for k in keys if k in lines)
    tr = ds['transcription'].replace('…', ' ')
    want = letters(text if text else tr)
    if letters(tr) != want:
        raise SystemExit(f'{label}: transcription letters {letters(tr)} != text letters {want}')
    hay = letters(joined) if '(^' in tr else letters(strip_supra(joined))  # keep letters written above the line when the reading uses them
    for part in tr.split('…') if '…' in ds['transcription'] else [tr]:
        if letters(part) not in hay:
            raise SystemExit(f'{label}: {part!r} not on {keys}')


SP_BOOKS = {'Genesis': 'Genesis', 'Exodus': 'Exodus', 'Leviticus': 'Leviticus', 'Numbers': 'Numbers',
            'Deuteronomy': 'Deuteronomy'}


OSIS_SP = {'Gen': 'Genesis', 'Exod': 'Exodus', 'Lev': 'Leviticus', 'Num': 'Numbers', 'Deut': 'Deuteronomy'}


def check_s(sp, v, ds, label):
    # the Samaritan dataset uses Hebrew verse numbers: use hebrewRef when the record has one
    if v.get('hebrewRef'):
        b, c, n = v['hebrewRef'].split('.')
        key = f'{OSIS_SP[b]} {c}:{n}'
    else:
        m = re.match(r'(\w+) (\d+):(\d+)', v['ref'])
        key = f'{SP_BOOKS[m.group(1)]} {m.group(2)}:{m.group(3)}'
    if ds.get('verse'):  # a plus at a verse boundary that the dataset keeps in the previous verse (Numbers 10:10)
        key = ds['verse']
    verse = ' '.join(unshin(sp[key]).split())
    if f' {ds["transcription"]} ' not in f' {verse} ':
        raise SystemExit(f'{label}: {ds["transcription"]!r} not in SP {key}: {verse}')


def main():
    dss_dir, sp_dir = sys.argv[1:3]
    pilot = json.loads(LAYER.read_text(encoding='utf-8'))
    lines, sp = load_dss(dss_dir), load_sp(sp_dir)
    n = 0
    for v in pilot['variants']:
        items = [(r, r.get('text')) for r in v['readings']] + [(c, None) for c in v.get('witnessChecks', [])]
        for r, text in items:
            ds = r.get('dataset')
            if not ds:
                continue
            label = f"{v['id']} {r.get('sigla') or r['witness']}"
            if ds['source'] == 'etcbc-dss':
                check_q(lines, ds, text, label)
            elif ds['source'] == 'dt-ucph-sp':
                check_s(sp, v, ds, label)
            n += 1
    print(f'ok: {n} readings and witness checks match the datasets')


if __name__ == '__main__':
    main()
