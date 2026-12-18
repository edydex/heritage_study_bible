#!/usr/bin/env python3
"""Stage automatic MMS verse timings for the BES Spanish recordings.

The recordings are AudioBiblia.org's public-domain La Biblia en Español
Sencillo (2nd edition, 2026), one MP3 per chapter, named
spabes_<book number>_<code>_<chapter>.mp3. The text is the installed
public/data/translations/BES.json; Scripture is never rewritten.

Same method as align-full-text.py (BSB): torchaudio MMS_FA forced alignment in
30-second windows. Spanish words are compared without accents (ñ as n).
Requires PyTorch/TorchAudio 2.8 with CUDA, NumPy and an ffmpeg binary
(--ffmpeg). The MMS weights are CC-BY-NC 4.0 and are not distributed.
Media and results must stay outside the repository.
"""
import argparse
import hashlib
import json
import math
import re
import subprocess
import time
import unicodedata
from pathlib import Path

MODEL_SHA = '20ef12963ab4924bef49ac4fc7f58ad5da2ee43b2c11bc8c853c9b90ecdbc680'
SAMPLE_RATE = 16000
# AudioBiblia's names include spabes_054_1TI_01.mp3 and spabes_20_Pro_01.mp3.
FILE_PATTERN = re.compile(r'spabes_0?(\d{2})_([0-9A-Za-z]{3})_(\d{2,3})\.mp3')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write(path, value):
    temp = path.with_suffix(path.suffix + '.tmp')
    temp.write_text(json.dumps(value, ensure_ascii=False, separators=(',', ':'), allow_nan=False) + '\n')
    temp.replace(path)


def spoken_text(text):
    """Installed verse text without reader markup; '***' marks an omitted verse."""
    if text.strip() == '***':
        return ''
    return re.sub(r'<[^>]+>|\|\|', ' ', text)


def tokens(text):
    plain = unicodedata.normalize('NFD', spoken_text(text).lower())
    plain = ''.join(ch for ch in plain if unicodedata.category(ch) != 'Mn')
    return re.findall('[a-z0-9]+', plain)


def assess(verses, records, duration):
    """Keep exact verse tokens; record conservative rejection reasons explicitly."""
    result, cursor = [], 0
    for verse in verses:
        words = tokens(verse['text'])
        if not words:
            result.append({'verse': verse['number'], 'start': 0, 'end': 0, 'score': 0,
                           'words': 0, 'reasons': ['no-spoken-text']})
            continue
        subset = records[cursor:cursor + len(words)]
        cursor += len(words)
        if [w['text'] for w in subset] != words:
            raise ValueError('Alignment words differ from the reference')
        reasons = []
        if any(not w.isalpha() for w in words):
            reasons.append('numeric-token-needs-review')
        if any(not all(math.isfinite(w[k]) for k in ['start', 'end', 'score'])
               or not 0 <= w['start'] < w['end'] <= duration or not 0 <= w['score'] <= 1
               for w in subset):
            reasons.append('invalid-span')
        if any(a['end'] > b['start'] + .001 for a, b in zip(subset, subset[1:])):
            reasons.append('word-overlap')
        score = sum(w['score'] for w in subset) / len(words)
        if score < .65 or subset[0]['score'] < .3 or subset[-1]['score'] < .3:
            reasons.append('low-confidence')
        start, end = subset[0]['start'], subset[-1]['end']
        if end <= start or not .25 <= len(words) / (end - start) <= 10:
            reasons.append('implausible-duration')
        result.append({'verse': verse['number'], 'start': round(start, 3), 'end': round(end, 3),
                       'score': round(score, 4), 'words': len(words), 'reasons': reasons})
    if cursor != len(records):
        raise ValueError('Extra aligned words')
    spoken = [row for row in result if row['words']]
    for a, b in zip(spoken, spoken[1:]):
        if a['end'] > b['start'] + .001:
            for row in (a, b):
                if 'verse-overlap' not in row['reasons']:
                    row['reasons'].append('verse-overlap')
    return result


def recordings(media):
    found = {}
    for path in sorted(media.rglob('*.mp3')):
        match = FILE_PATTERN.fullmatch(path.name)
        if not match:
            raise ValueError(f'Unexpected recording name {path.name}')
        book, code, chapter = int(match[1]), match[2].upper(), int(match[3])
        found[(book, chapter)] = (path, code)
    return found


def run(args):
    import numpy as np
    import torch
    import torchaudio
    if not torch.__version__.startswith('2.8.') or not torchaudio.__version__.startswith('2.8.'):
        raise ValueError('Use pinned PyTorch and TorchAudio 2.8')
    repo = Path(__file__).resolve().parents[2]
    output = args.output.resolve()
    if output.is_relative_to(repo) or args.media.resolve().is_relative_to(repo):
        raise ValueError('Keep media and results outside the source repository')
    output.mkdir(parents=True, exist_ok=True)
    text = json.loads(args.text.read_text())
    bundle = torchaudio.pipelines.MMS_FA
    model = bundle.get_model().eval().to('cuda')
    checkpoint = Path(torch.hub.get_dir()) / 'checkpoints/model.pt'
    if sha(checkpoint.read_bytes()) != MODEL_SHA:
        raise ValueError('MMS model identity differs')
    tokenizer, aligner = bundle.get_tokenizer(), bundle.get_aligner()
    receptive, stride = 1, 1
    for layer in model.model.feature_extractor.conv_layers:
        receptive += (layer.conv.kernel_size[0] - 1) * stride
        stride *= layer.conv.stride[0]
    assert stride == 320 and receptive == 400 and bundle.sample_rate == SAMPLE_RATE
    provenance = {'engine': 'torchaudio MMS_FA', 'modelSha256': MODEL_SHA, 'modelLicense': 'CC-BY-NC-4.0',
                  'torch': torch.__version__, 'torchaudio': torchaudio.__version__,
                  'pipelineSha256': sha(Path(__file__).read_bytes()), 'coreSeconds': 30, 'contextSeconds': 1}
    write(output / 'model.json', provenance)
    errors, found = [], recordings(args.media)
    for (number, chapter_number), (path, code) in sorted(found.items()):
        if args.stop_file and args.stop_file.exists():
            print('Stopped between recordings; staged results retained.', flush=True)
            break
        book = text['books'][number - 1]
        track_id = f'bes-{number:02d}-{chapter_number:03d}'
        result_path = output / f'{track_id}.json'
        if result_path.exists():
            continue
        started = time.monotonic()
        try:
            chapter = next(c for c in book['chapters'] if c['number'] == chapter_number)
            media = path.read_bytes()
            pcm = subprocess.check_output([args.ffmpeg, '-v', 'error', '-i', str(path), '-f', 'f32le',
                                           '-ac', '1', '-ar', str(SAMPLE_RATE), '-'])
            waveform = torch.from_numpy(np.frombuffer(pcm, dtype=np.float32).copy()).unsqueeze(0)
            length = waveform.shape[1]
            duration = length / SAMPLE_RATE
            emissions, centers = [], []
            core, context = 30 * SAMPLE_RATE, SAMPLE_RATE
            with torch.inference_mode():
                for offset in range(0, length, core):
                    start, end = max(0, offset - context), min(length, offset + core + context)
                    emission, _ = model(waveform[:, start:end].to('cuda'))
                    positions = start + torch.arange(emission.shape[1]) * stride + (receptive - 1) / 2
                    mask = (positions >= offset) & (positions < min(length, offset + core))
                    centers.extend((positions[mask] / SAMPLE_RATE).tolist())
                    emissions.append(emission[0].cpu()[mask])
            words = [word for verse in chapter['verses'] for word in tokens(verse['text'])]
            # Star absorbs the spoken book and chapter heading. Numbers are never
            # spelled out here; their verses are flagged for review instead.
            normalized = ['*'] + [w if w.isalpha() else '*' for w in words] + ['*']
            with torch.inference_mode():
                spans = aligner(torch.cat(emissions), tokenizer(normalized))[1:-1]
            if len(spans) != len(words):
                raise ValueError('Word count differs')
            records = [{'text': word, 'start': max(0, centers[parts[0].start] - .01),
                        'end': min(duration, centers[parts[-1].end - 1] + .01),
                        'score': sum(p.score * len(p) for p in parts) / sum(len(p) for p in parts)}
                       for word, parts in zip(words, spans)]
            verses = assess(chapter['verses'], records, duration)
            write(result_path, {'schemaVersion': 1, 'book': book['name'], 'chapter': chapter_number,
                                'recording': {'file': path.name, 'code': code, 'bytes': len(media),
                                              'sha256': sha(media), 'duration': round(duration, 3)},
                                'textSha256': sha(json.dumps(chapter['verses'], ensure_ascii=False).encode()),
                                'model': provenance, 'verses': verses})
            print(json.dumps({'track': track_id, 'verses': len(verses),
                              'accepted': sum(not v['reasons'] for v in verses),
                              'seconds': round(time.monotonic() - started, 1)}), flush=True)
        except Exception as error:  # keep going; every failure is listed
            errors.append({'track': track_id, 'error': str(error)})
            write(output / 'errors.json', errors)
            print(json.dumps(errors[-1]), flush=True)
    write(output / 'errors.json', errors)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--text', type=Path, required=True, help='public/data/translations/BES.json')
    parser.add_argument('--media', type=Path, required=True, help='folder of spabes_*.mp3 chapter files')
    parser.add_argument('--output', type=Path, required=True)
    parser.add_argument('--ffmpeg', default='ffmpeg')
    parser.add_argument('--stop-file', type=Path)
    run(parser.parse_args())
