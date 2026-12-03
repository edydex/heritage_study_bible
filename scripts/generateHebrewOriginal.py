#!/usr/bin/env python3
"""Import a pinned OSHB witness with UXLC text corrections, preserving readings and explicit BSB refs.

Words, ids, lemmas and morphology come from the pinned Open Scriptures Hebrew
Bible (WLC 4.20). Written text is corrected word by word from the Unicode/XML
Leningrad Codex (UXLC, tanach.us) using scripts/original-languages/
hebrew-uxlc-corrections.json, built by scripts/buildHebrewUxlcCorrections.py.
"""
import argparse, collections, hashlib, json, subprocess, xml.etree.ElementTree as ET
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
CORRECTIONS = ROOT/'scripts/original-languages/hebrew-uxlc-corrections.json'
NS = '{http://www.bibletechnologies.net/2003/OSIS/namespace}'
CODES = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal'.split()
sha = lambda data: hashlib.sha256(data).hexdigest()

def full_text(element):
    """A word's whole text, including nested large, small or suspended letters."""
    out = element.text or ''
    for child in element:
        out += full_text(child) + (child.tail or '')
    return out

def source_units(verse):
    """Only direct written words; qere is a separate reading, never duplicated."""
    units = []
    for child in verse:
        tag = child.tag.removeprefix(NS)
        if tag == 'w':
            units.append({'text': full_text(child).replace('/', ''), 'id': child.get('id'), 'lemma': child.get('lemma'), 'language': 'arc' if (child.get('morph') or '').startswith('A') else 'he', 'variants': []})
        elif tag == 'seg' and units:
            # Maqqef/punctuation stays with its preceding word. Paragraph letters
            # are structure marks, not words to append to the Scripture text.
            if child.get('type') in ('x-maqqef', 'x-sof-pasuq', 'x-paseq', 'x-reversednun'):
                units[-1]['text'] += child.text or ''
        elif tag == 'note' and child.get('type') == 'variant' and units:
            for reading in child.findall(f'{NS}rdg'):
                if reading.get('type') == 'x-qere':
                    text = ' '.join(full_text(w).replace('/', '') for w in reading.findall(f'{NS}w'))
                    if text: units[-1]['variants'].append({'written': units[-1]['text'], 'reading': text})
    if not units: raise ValueError('Empty source verse')
    return units

def render(parts):
    units = [unit for _, part in parts for unit in part]
    text = ''
    for unit in units:
        if text and not text.endswith('־'): text += ' '
        text += unit['text']
    return {'text': text, 'direction': 'rtl', 'languages': sorted({u['language'] for u in units}),
            'sourceRefs': [ref for ref, _ in parts], 'variants': [v for u in units for v in u['variants']]}

def concordance_verse(parts, lemmas, lemma_ids):
    """Preserve OSHB lexical identities; prefixes never masquerade as roots."""
    rendered = render(parts)
    text, words = '', []
    for _, units in parts:
        for unit in units:
            if text and not text.endswith('־'): text += ' '
            start = len(text); text += unit['text']
            components = [part.strip() for part in (unit['lemma'] or '').split('/') if part.strip()]
            # Attached conjunctions/articles/prepositions are not the lexical
            # root. Standalone prefix-only words retain their own source code.
            lexical = [part for part in components if part[0].isdigit()]
            components = lexical or components
            if not components: raise ValueError('Missing source lemma '+str(unit['id']))
            ids = []
            for component in components:
                key = (unit['language'], component)
                if key not in lemma_ids:
                    lemma_ids[key] = len(lemmas)
                    number = component.split(' ')[0].rstrip('+')
                    strongs = [number] if number.isdecimal() else []
                    lemmas.append({'lemma': 'H'+component if strongs else 'OSHB prefix '+component,
                                   'sourceLemma': component, 'language': unit['language'], 'strongs': strongs})
                ids.append(lemma_ids[key])
            words.append([start, len(text), ids])
    if text != rendered['text']: raise ValueError('Concordance text differs')
    if any(ord(char) > 0xffff for char in text): raise ValueError('Review UTF-16 offsets before indexing non-BMP source text')
    return {'text': text, 'words': words, 'sourceRefs': rendered['sourceRefs']}

def apply_corrections(sources, corrections):
    """Replace a word's written text with the UXLC text, checking the OSHB text first."""
    by_id = {row['id']: row for row in corrections['corrections']}
    if len(by_id) != len(corrections['corrections']): raise ValueError('Duplicate correction id')
    applied = set()
    for units in sources.values():
        for unit in units:
            row = by_id.get(unit['id'])
            if not row: continue
            old, new = row['wlc'], row['uxlc']
            if unit['text'] != old: raise ValueError(f"Correction {row['id']} expects {old}, source has {unit['text']}")
            unit['text'] = new
            for variant in unit['variants']:
                suffix = old[len(variant['written']):] if old.startswith(variant['written']) else None
                if suffix is None or not new.endswith(suffix): raise ValueError('Qere anchor changed '+row['id'])
                variant['written'] = new[:len(new)-len(suffix)] if suffix else new
            applied.add(row['id'])
    if applied != set(by_id): raise ValueError(f'Unapplied corrections: {sorted(set(by_id)-applied)[:5]}')
    return len(applied)

def generate(source):
    if subprocess.check_output(['git', '-C', str(source), 'rev-parse', 'HEAD'], text=True).strip() != REVISION:
        raise ValueError('OSHB revision differs from the reviewed source')
    # Dirty source inputs are rejected even if HEAD remains the pinned revision.
    paths = [f'wlc/{code}.xml' for code in CODES] + ['wlc/VerseMap.xml', 'LICENSE.md']
    for path in paths:
        committed = subprocess.check_output(['git', '-C', str(source), 'show', f'{REVISION}:{path}'])
        if committed != (source/path).read_bytes(): raise ValueError(f'Modified source: {path}')
    rows = ET.parse(source/'wlc/VerseMap.xml').findall('.//{http://www.APTBibleTools.com/namespace}verse')
    full = {row.get('wlc'): row.get('kjv') for row in rows if row.get('type') == 'full'}
    sources, order = {}, {}
    for code in CODES:
        for verse in ET.parse(source/f'wlc/{code}.xml').findall(f'.//{NS}verse'):
            ref = verse.get('osisID')
            if not ref: continue
            if ref in sources: raise ValueError('Duplicate source verse')
            order[ref] = len(order); sources[ref] = source_units(verse)
    corrections = json.loads(CORRECTIONS.read_text(encoding='utf-8'))
    if corrections['oshb']['revision'] != REVISION: raise ValueError('Corrections were built for another OSHB revision')
    corrected = apply_corrections(sources, corrections)
    mapped = collections.defaultdict(list)
    for ref, units in sources.items():
        # BSB 1Kgs18:33–34,20:2–3,22:21–22 keep the WLC boundaries, unlike KJV.
        if ref == '1Kgs.22.44': target = '1Kgs.22.43'
        else: target = full.get(ref, ref)
        if ref == 'Isa.63.19':
            # Boundary before לוּא, including עֲלֵיהֶם in 63:19 (nine direct words).
            if units[9]['id'] != '23sJ1' or units[9]['text'] != 'לוּא־': raise ValueError('Isaiah boundary changed')
            mapped['Isa.63.19'].append((ref+'a', units[:9])); mapped['Isa.64.1'].append((ref+'b', units[9:])); continue
        if ref == 'Ps.13.6':
            if not units[6]['text'].startswith('אָשִׁ֥ירָה'): raise ValueError('Psalm boundary changed')
            mapped['Ps.13.5'].append((ref+'a', units[:6])); mapped['Ps.13.6'].append((ref+'b', units[6:])); continue
        mapped[target].append((ref, units))
    superscriptions = collections.defaultdict(list)
    for target, parts in list(mapped.items()):
        if target.startswith('Ps.') and len(parts) > 1:
            parts.sort(key=lambda part: order[part[0]])
            # Numbered Hebrew title verse(s) precede the first body verse. Keep
            # them as a separate source heading, not English verse 1 content.
            superscriptions['.'.join(target.split('.')[:2])] = parts[:-1]
            mapped[target] = parts[-1:]
    allowed_merges = {'1Sam.20.42', '1Kgs.22.43', '1Chr.12.4', 'Num.26.1'}
    for ref, parts in mapped.items():
        if len(parts)>1 and ref not in allowed_merges: raise ValueError('Unreviewed merge '+ref)
        parts.sort(key=lambda part: order.get(part[0], 0))
    index = json.loads((ROOT/'public/data/translations/BSB/index.json').read_text())['books'][:39]
    expected = set(); missing = []; records = 0; languages = collections.Counter(); out = ROOT/'public/data/original-languages/hebrew'; out.mkdir(exist_ok=True)
    uxlc = corrections['uxlc']
    text_corrections = {'source': f"{uxlc['name']} {uxlc['version']} (build {uxlc['build']}, {uxlc['date']})", 'url': uxlc['url'],
      'license': uxlc['license'], 'citation': uxlc['citation'], 'appliedWords': corrected, 'counts': corrections['counts'],
      'policy': corrections['policy'], 'file': 'scripts/original-languages/hebrew-uxlc-corrections.json', 'sha256': sha(CORRECTIONS.read_bytes())}
    # The id and revision stay the OSHB keys the reader already uses; the names describe the corrected text.
    source_metadata = {'id': 'WLC-OSHB', 'name': 'Leningrad Codex (UXLC) · Open Scriptures Hebrew Bible', 'edition': f"Leningrad Codex text as corrected in UXLC {uxlc['version']}, on OSHB's WLC 4.20 words, lemmas and morphology", 'revision': REVISION,
      'url': f'https://github.com/openscriptures/morphhb/tree/{REVISION}/wlc', 'license': 'UXLC biblical Hebrew text: may be copied without restriction; OSHB metadata: CC BY 4.0', 'licenseUrl': 'https://creativecommons.org/licenses/by/4.0/',
      'attribution': 'Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb. Text corrections: ' + uxlc['citation'],
      'adaptation': 'UXLC written-text corrections applied by OSHB word id; direct written readings, separate qere notes, morphology-based language labels, and explicit BSB reference mapping. No Unicode normalization.',
      'textCorrections': text_corrections,
      'files': {p: sha((source/p).read_bytes()) for p in paths}}
    output_index = {'schemaVersion': 1, 'source': source_metadata, 'books': [], 'missing': missing}
    lemmas, lemma_ids, concordance_books = [], {}, []
    for code, meta in zip(CODES,index):
        bsb = json.loads((ROOT/'public/data/translations/BSB'/meta['file']).read_text()); chapters=[]
        concordance_verses = {}
        for chapter in bsb['chapters']:
            verses=[]
            for verse in chapter['verses']:
                ref=f"{code}.{chapter['number']}.{verse['number']}"; expected.add(ref)
                if ref not in mapped:
                    if ref!='Neh.7.68': raise ValueError('Unexpected missing reference '+ref)
                    missing.append(ref); continue
                row={'number':verse['number'], **render(mapped[ref])}
                concordance_verses[f"{chapter['number']}:{verse['number']}"] = concordance_verse(mapped[ref], lemmas, lemma_ids)
                languages.update(row['languages']); verses.append(row); records+=1
            result={'number':chapter['number'],'verses':verses}
            header=superscriptions.get(f"{code}.{chapter['number']}")
            if header:
                result['superscription']=render(header)
                concordance_verses[f"{chapter['number']}:0"] = concordance_verse(header, lemmas, lemma_ids)
            chapters.append(result)
        book={'name':bsb['name'],'sourceId':'WLC-OSHB','chapters':chapters}
        payload={'schemaVersion':1,'translation':'ORIGINAL','sourceId':'WLC-OSHB','books':[book]}
        (out/meta['file']).write_text(json.dumps(payload,ensure_ascii=False,separators=(',',':'))+'\n')
        output_index['books'].append({'name':bsb['name'],'file':meta['file'],'chapters':len(chapters),'sha256':sha((out/meta['file']).read_bytes())})
        concordance_books.append({'name': bsb['name'], 'verses': concordance_verses})
    if set(mapped)-expected: raise ValueError('Unexpected extra references: '+str(set(mapped)-expected))
    # Every written source word appears once (including separately shown titles).
    used=[unit['id'] for parts in list(mapped.values())+list(superscriptions.values()) for _, units in parts for unit in units]
    original=[unit['id'] for units in sources.values() for unit in units]
    if collections.Counter(used)!=collections.Counter(original): raise ValueError('Source words lost or duplicated')
    output_index['counts']={'sourceVerses':len(sources),'displayedVerses':records,'superscriptionChapters':len(superscriptions),'languages':dict(languages),'sourceWords':len(original)}
    (out/'index.json').write_text(json.dumps(output_index,ensure_ascii=False,indent=2)+'\n')
    concordance = {'schemaVersion': 1, 'sourceId': 'WLC-OSHB', 'revision': REVISION,
                  'license': source_metadata['license'],
                  'attribution': source_metadata['attribution'], 'sourceFiles': source_metadata['files'],
                  'textCorrections': text_corrections,
                  'counts': {'words': len(original), 'lemmas': len(lemmas), 'books': len(concordance_books)},
                  'method': 'Written source words and exact OSHB lemma identifiers, separated by Hebrew/Aramaic language. Attached prefix codes omitted when a lexical identifier exists. Homograph suffixes retained. Qere readings remain separate and are not indexed as written words.',
                  'lemmas': lemmas, 'books': concordance_books}
    concordance_path = out.parent/'hebrew-concordance.json'
    concordance_path.write_text(json.dumps(concordance,ensure_ascii=False,separators=(',', ':'))+'\n')
    print(json.dumps(output_index['counts']), 'missing', missing)
    print('concordance', json.dumps(concordance['counts']), 'bytes', concordance_path.stat().st_size)

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--oshb',required=True,type=Path);generate(parser.parse_args().oshb)
