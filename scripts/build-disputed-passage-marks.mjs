#!/usr/bin/env node
// Builds src/data/disputedPassageMarks.json: Heritage [[ ]] marks for
// passages whose place in the Greek text is disputed. Display metadata only;
// the verse text files are never changed.
//
//   node scripts/build-disputed-passage-marks.mjs          # write the file
//   node scripts/build-disputed-passage-marks.mjs --check  # fail if stale
//
// Rule: a translation's own brackets stay (LSV brackets all of these itself,
// so it gets nothing here); Heritage adds [[ ]] where the source has none.
// SYNO-W and UKRK words absent from Nestle 1904 are already reviewed in
// synodalTextAdditions.json and ukrkTextAdditions.json; this file adds the
// KJV equivalents and, for every translation, the "early" passages below.
//
// Notes (see textualAdditions.js):
//   absent - the words are not in Nestle 1904 (checked in
//            public/data/original-languages/greek-nt-n1904.json).
//   early  - Nestle 1904 prints the passage but sets it apart ([[ ]] for
//            Mark 16:9-20, parentheses for John 5:3b-4 and 7:53-8:11), and
//            Codex Sinaiticus, among other early manuscripts, lacks it.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outFile = join(root, 'src/data/disputedPassageMarks.json')

const cache = new Map()
function verseText(translationId, book, chapter, verse) {
  if (!cache.has(translationId)) {
    cache.set(translationId, JSON.parse(readFileSync(join(root, `public/data/translations/${translationId}.json`), 'utf8')))
  }
  return cache.get(translationId).books.find(row => row.name === book)
    ?.chapters.find(row => row.number === chapter)
    ?.verses.find(row => row.number === verse)?.text
}

// Whole verse unless `from`/`to` name the exact marked words.
// `open: false` / `close: false` continue a bracket from or into a
// neighbouring verse of the same chapter.
const ABSENT_WHOLE_VERSES = [
  ['Matthew', 17, 21], ['Matthew', 18, 11], ['Matthew', 23, 14],
  ['Mark', 7, 16], ['Mark', 9, 44], ['Mark', 9, 46], ['Mark', 11, 26], ['Mark', 15, 28],
  ['Luke', 17, 36], ['Luke', 23, 17],
  ['Acts', 8, 37], ['Acts', 15, 34], ['Acts', 24, 7], ['Acts', 28, 29],
  ['Romans', 16, 24],
]

const specs = [
  ...ABSENT_WHOLE_VERSES.map(([book, chapter, verse]) => ({ id: 'KJV', book, chapter, verse, note: 'absent' })),
  { id: 'KJV', book: 'Acts', chapter: 24, verse: 6, from: 'and would have judged according to our law.', note: 'absent' },
  { id: 'KJV', book: 'Acts', chapter: 24, verse: 8, to: 'Commanding his accusers to come unto thee:', note: 'absent' },
  { id: 'KJV', book: '1 John', chapter: 5, verse: 7, from: 'in heaven, the Father,', note: 'absent' },
  { id: 'KJV', book: '1 John', chapter: 5, verse: 8, to: 'And there are three that bear witness in earth,', note: 'absent' },
]

function span(id, book, chapter, firstVerse, lastVerse, first = {}, last = {}) {
  for (let verse = firstVerse; verse <= lastVerse; verse += 1) {
    specs.push({
      id, book, chapter, verse, note: 'early',
      ...(verse === firstVerse ? first : { open: false }),
      ...(verse === lastVerse ? last : { close: false }),
    })
  }
}

for (const id of ['KJV', 'BSB', 'SYNO-W', 'UKRK']) {
  // UKRK already marks its closing "Амінь." as absent from Nestle 1904.
  span(id, 'Mark', 16, 9, 20, {}, id === 'UKRK' ? { to: 'ознаками.' } : {})
  span(id, 'John', 7, 53, 53)
  span(id, 'John', 8, 1, 11)
}
span('KJV', 'John', 5, 3, 4, { from: 'waiting for the moving of the water.' })
span('SYNO-W', 'John', 5, 3, 4, { from: 'ожидающих движения воды,' })
span('UKRK', 'John', 5, 3, 4, { from: 'що дожидали движення води.' })

function locate(text, spec) {
  // A leading KJV paragraph sign is not part of the words.
  let start = text.match(/^\s*¶\s*/)?.[0].length || 0
  let end = text.length
  if (spec.from) {
    start = text.indexOf(spec.from)
    if (start < 0 || text.indexOf(spec.from, start + 1) >= 0) throw new Error(`"${spec.from}" not found once`)
  }
  if (spec.to) {
    const at = text.indexOf(spec.to)
    if (at < 0 || text.indexOf(spec.to, at + 1) >= 0) throw new Error(`"${spec.to}" not found once`)
    end = at + spec.to.length
  }
  if (/\s¶\s|\|\||<\/?b>/.test(text)) throw new Error('inline layout markup is not supported in marked verses')
  return [start, end]
}

const result = {}
for (const spec of specs) {
  const ref = `${spec.book} ${spec.chapter}:${spec.verse}`
  const text = verseText(spec.id, spec.book, spec.chapter, spec.verse)
  if (!text) throw new Error(`${spec.id} ${ref} has no text`)
  let range
  try { range = locate(text, spec) } catch (error) { throw new Error(`${spec.id} ${ref}: ${error.message}`) }
  const meta = { ...(spec.note !== 'absent' ? { note: spec.note } : {}), ...(spec.open === false ? { open: false } : {}), ...(spec.close === false ? { close: false } : {}) }
  result[spec.id] ||= {}
  const entry = result[spec.id][ref] ||= { text, ranges: [] }
  entry.ranges.push(Object.keys(meta).length ? [...range, meta] : range)
}

const json = `${JSON.stringify(result, null, 2)}\n`
if (process.argv.includes('--check')) {
  const current = readFileSync(outFile, 'utf8')
  if (current !== json) {
    console.error('src/data/disputedPassageMarks.json is stale; run node scripts/build-disputed-passage-marks.mjs')
    process.exit(1)
  }
  console.log('disputedPassageMarks.json is current')
} else {
  writeFileSync(outFile, json)
  const counts = Object.entries(result).map(([id, rows]) => `${id} ${Object.keys(rows).length}`).join(', ')
  console.log(`Wrote ${outFile} (${counts} verses)`)
}
