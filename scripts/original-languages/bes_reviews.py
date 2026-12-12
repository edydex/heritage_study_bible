"""Expand position-based BES chapter decisions into the shared review schema.

One line per verse, then one selector per Spanish word in reading order.
Selectors are zero-based Greek word numbers, + for a group, / for its
study head, = to repeat, - for an explicit gap. Both kinds of gaps must
be explained to the right of |. See docs/BES.md for the complete format.
"""
from collections import defaultdict
import re

WORD = re.compile(r"[^\W_]+(?:['’][^\W_]+)*")
REASONS = {
    's': {
        'article': 'The Greek article has no separate Spanish equivalent here.',
        'implicit': 'The Greek word is understood in the Spanish wording without a separate word.',
        'connective': 'Spanish leaves this Greek connective implicit.',
        'construction': 'The Spanish construction does not express this Greek element separately.',
        'repeated': 'The repeated Greek element is not repeated in Spanish.',
    },
    't': {
        'supplied': 'Supplied by the Spanish construction without a distinct Greek word.',
        'explicit': 'The Spanish makes an implicit element explicit.',
        'idiom': 'Part of a Spanish idiom without a distinct Greek counterpart.',
        'repeated': 'The Spanish repeats wording without another Greek occurrence.',
    },
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def phrase(words, index):
    return {'text': words[index], 'occurrence': words[:index].count(words[index])}


def gap_indices(text):
    for part in text.split(','):
        first, dash, last = part.partition('-')
        yield from range(int(first), int(last if dash else first) + 1)


def parse_verse(line, greek, spanish):
    fields, _, reasons = line.partition('|')
    verse, *choices = fields.split()
    source = greek.split()
    target = WORD.findall(spanish)
    require(len(choices) == len(target), f'{len(choices)} selectors for {len(target)} Spanish words')
    entry = {'sourceText': greek, 'targetText': spanish, 'groups': []}
    if not greek:
        entry['sourceAbsent'] = True
    if not spanish:
        entry['targetAbsent'] = True
    groups, heads = defaultdict(list), defaultdict(lambda: defaultdict(list))
    used, skipped = set(), set()
    previous = None
    for i, choice in enumerate(choices):
        if choice == '=':
            require(previous, 'Repeat needs a preceding selector')
            choice = previous
        previous = choice
        if choice == '-':
            skipped.add(i)
            continue
        indices, slash, head = choice.partition('/')
        ref, _, local = indices.rpartition('@')
        ids = tuple(sorted(map(int, local.split('+'))))
        require(ids[0] >= 0 and len(ids) == len(set(ids)), f'Invalid Greek selector {choice}')
        if not ref:
            require(ids[-1] < len(source), f'No Greek word {ids[-1]}')
            if (ref, ids) not in groups:
                require(used.isdisjoint(ids), f'Greek word assigned twice: {choice}')
                used.update(ids)
        groups[ref, ids].append(phrase(target, i))
        if slash:
            require(int(head) in ids, f'Head outside group: {choice}')
            heads[ref, ids][int(head)].append(phrase(target, i))

    for (ref, ids), phrases in groups.items():
        group = {'sourceTokens': list(ids), 'targetPhrases': phrases}
        if ref:
            ch, v = map(int, ref.split(':'))
            group['sourceReference'] = {'chapter': ch, 'verse': v}
        if (ref, ids) in heads:
            group['studyHeads'] = [
                {'sourceTokens': [head], 'targetPhrases': selectors,
                 'note': 'Reviewed Greek head for this Spanish word within its phrase.'}
                for head, selectors in heads[ref, ids].items()]
        entry['groups'].append(group)
    missing = {'s': set(range(len(source))) - used, 't': skipped}
    for explanation in reasons.strip().strip(';').split(';'):
        if not explanation.strip():
            continue
        selector, _, reason = explanation.strip().partition('=')
        side = selector[0]
        indices = list(gap_indices(selector[1:]))
        require(side in missing and indices and reason.strip(), f'Invalid gap {explanation}')
        for index in indices:
            require(index in missing[side], f'{side}{index} duplicate or not a gap')
            missing[side].remove(index)
        reason = REASONS[side].get(reason.strip(), reason.strip())
        if side == 's':
            move = re.fullmatch(r'moved:(\d+):(\d+) (.+)', reason)
            if move:
                ch, v, why = move.groups()
                entry.setdefault('sourceMoved', []).append({'tokens': indices, 'reason': why,
                    'targetReference': {'chapter': int(ch), 'verse': int(v)}})
            else:
                entry.setdefault('unmappedSource', []).append({'tokens': indices, 'reason': reason})
        else:
            for i in indices:
                entry.setdefault('unmappedTarget', []).append({**phrase(target, i), 'reason': reason})
    for side, tokens in [('s', source), ('t', target)]:
        if missing[side]:
            gaps = ' '.join(f'{side}{i}:{tokens[i]}' for i in sorted(missing[side]))
            raise ValueError(f'Unexplained words: {gaps}')
    return entry


def read_chapter(text, book, chapter, greek, spanish):
    rows = {}
    for line in text.splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        ref = f'{chapter}:{int(line.split()[0])}'
        require(ref not in rows and (ref in greek or ref in spanish), f'Bad reference {book} {ref}')
        try:
            rows[ref] = parse_verse(line, greek.get(ref, ''), spanish.get(ref, ''))
        except ValueError as exc:
            raise ValueError(f'{book} {ref}: {exc}') from exc
    expected = {k for k in set(greek) | set(spanish) if k.startswith(f'{chapter}:')}
    require(set(rows) == expected, f'Incomplete {book} {chapter}: {expected - set(rows)}')
    return {'schemaVersion': 1, 'sourceId': 'N1904', 'targetId': 'BES',
            'book': book, 'chapter': chapter, 'verses': rows}
