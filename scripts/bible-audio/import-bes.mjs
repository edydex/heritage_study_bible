#!/usr/bin/env node
// Install BES verse timings staged by align-bes.py.
//
//   node scripts/bible-audio/import-bes.mjs --timings /outside-repo/timings --sizes /outside-repo/site-sizes.txt
//
// --sizes lists "<book number> <chapter> <file stem> <bytes> <HTTP status>" for
// AudioBiblia's per-chapter files (https://audiobiblia.org/spabes_ab/GEN01.mp3),
// which the app streams. Their audio frames match the downloadable zips the
// timings were made from; only the MP3 tags differ.
// Writes public/data/audio/bes-audiobiblia/<book>.json and src/data/besAudio.json.
// Only verses with no rejection reason are installed.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { normalizeSpokenText } from '../../src/utils/spokenText.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, value, index, all) => (
  value.startsWith('--') ? [...pairs, [value.slice(2), all[index + 1]]] : pairs), []))
if (!args.timings || !args.sizes) throw new Error('Pass --timings and --sizes')

const EDITION = {
  id: 'bes-audiobiblia',
  title: 'La Biblia en Español Sencillo · AudioBiblia.org',
  sourceUrl: 'https://audiobiblia.org/spabes_ab/spabes.htm',
  licenseUrl: 'https://audiobiblia.org/spabes_ab/copyright.htm',
}
const CODES = 'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ')
const slug = name => name.toLowerCase().replaceAll(' ', '-')
const round = value => Math.round(value * 1000) / 1000

const text = JSON.parse(await readFile(join(root, 'public/data/translations/BES.json'), 'utf8'))
const sizes = new Map((await readFile(args.sizes, 'utf8')).trim().split('\n').map(line => {
  const [book, chapter, stem, bytes, status] = line.trim().split(/\s+/)
  if (status !== '200' || !Number(bytes)) throw new Error(`No AudioBiblia file for ${stem}`)
  return [`${book}:${chapter}`, { stem, bytes: Number(bytes) }]
}))
const staged = new Set(await readdir(args.timings))
const outDir = join(root, 'public/data/audio', EDITION.id)
await mkdir(outDir, { recursive: true })

const books = []
const totals = { chapters: 0, verses: 0, timed: 0, skippedText: 0, missingChapters: [] }
for (const [index, book] of text.books.entries()) {
  const number = index + 1
  const rows = []
  const chapters = {}
  for (const chapter of book.chapters) {
    const size = sizes.get(`${number}:${chapter.number}`)
    if (!size) throw new Error(`No size for ${book.name} ${chapter.number}`)
    const expected = `${CODES[index]}${String(chapter.number).padStart(CODES[index] === 'PSA' ? 3 : 2, '0')}`
    if (size.stem !== expected) throw new Error(`Unexpected file ${size.stem} for ${book.name} ${chapter.number}`)
    const name = `bes-${String(number).padStart(2, '0')}-${String(chapter.number).padStart(3, '0')}.json`
    const spoken = chapter.verses.filter(verse => normalizeSpokenText(verse.text) && verse.text.trim() !== '***')
    totals.chapters += 1
    totals.verses += spoken.length
    if (!staged.has(name)) {
      totals.missingChapters.push(`${book.name} ${chapter.number}`)
      rows.push([size.bytes, null, 0, spoken.length])
      continue
    }
    const result = JSON.parse(await readFile(join(args.timings, name), 'utf8'))
    if (result.book !== book.name || result.chapter !== chapter.number) throw new Error(`Staged result ${name} is for another chapter`)
    const verses = []
    for (const span of result.verses) {
      if (span.reasons.length) continue
      const verse = chapter.verses.find(row => row.number === span.verse)
      const words = normalizeSpokenText(verse?.text || '')
      // The aligner splits at apostrophes; the reader drops them. Skip any
      // verse where the two disagree rather than guess.
      if (!words || words.split(' ').length !== span.words) { totals.skippedText += 1; continue }
      verses.push({ verse: span.verse, start: round(span.start), end: round(span.end), text: words })
    }
    totals.timed += verses.length
    chapters[chapter.number] = { totalVerses: spoken.length, verses }
    rows.push([size.bytes, round(result.recording.duration), verses.length, spoken.length])
  }
  await writeFile(join(outDir, `${slug(book.name)}.json`), JSON.stringify({
    schemaVersion: 1, translation: 'BES', book: book.name, edition: EDITION.id, chapters,
  }) + '\n')
  books.push({ number, book: book.name, slug: slug(book.name), code: CODES[index], chapters: rows })
}
if (totals.missingChapters.length) throw new Error(`Chapters without staged timings: ${totals.missingChapters.join(', ')}`)
await writeFile(join(root, 'src/data/besAudio.json'), JSON.stringify({
  schemaVersion: 1,
  author: 'La Biblia en Español Sencillo · AudioBiblia.org',
  edition: EDITION,
  baseUrl: 'https://audiobiblia.org/spabes_ab/',
  books,
}) + '\n')
console.log(JSON.stringify({ ...totals, missingChapters: totals.missingChapters.length }))
