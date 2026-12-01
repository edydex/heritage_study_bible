import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { expect, it } from 'vitest'
import { occurrenceTranslation, greekLemmaIds, greekOccurrences } from './wordStudy'
import { visibleVerseText } from '../data/originalLanguages'
import { checkedAnchorGroups } from './parallelWordAnchors'
import concordance from '../../public/data/original-languages/greek-concordance.json'
import corpus from '../../public/data/original-languages/greek-nt-n1904.json'
import bsb from '../../public/data/translations/BSB.json'
import index from '../../public/data/original-languages/bsb-word-links/index.json'

const mappings = Object.fromEntries(Object.entries(index.books).map(([name, entry]) => [name, JSON.parse(readFileSync(resolve('public/data/original-languages/bsb-word-links', entry.file)))]))
const english = (book, chapter, verse) => bsb.books.find(b => b.name === book)?.chapters.find(c => c.number === chapter)?.verses.find(v => v.number === verse)?.text
const [servant] = greekLemmaIds(concordance, { book: 'Romans', chapter: 1, verse: 1, translationId: 'BSB', sourceRange: [7, 13] })
const occurrences = greekOccurrences(concordance, corpus, servant)
const occurrence = (book, chapter, verse) => occurrences.find(row => row.book === book && row.chapter === chapter && row.verse === verse)

it('checks every new word mapping against the installed source and BSB, including provenance and file hashes', () => {
  let linked = 0, unlinked = 0, groups = 0
  const errors = []
  expect(Object.keys(index.books)).toHaveLength(27)
  for (const book of corpus.books) {
    const data = mappings[book.name], manifest = index.books[book.name]
    const bytes = readFileSync(resolve('public/data/original-languages/bsb-word-links', manifest.file))
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(manifest.sha256)
    expect(data.provenance).toEqual(index.provenance)
    expect(Object.keys(data.verses)).toHaveLength(manifest.linkedVerses)
    expect(Object.keys(data.unavailable)).toHaveLength(manifest.unlinkedVerses)
    const sourceVerses = new Map(book.chapters.flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
    for (const [ref, entry] of Object.entries(data.verses)) {
      const [chapter, verse] = ref.split(':').map(Number)
      const text = english(book.name, chapter, verse) || ''
      const links = checkedAnchorGroups(data, ref, sourceVerses, visibleVerseText(text))
      if (!links || data.unavailable[ref]) errors.push(`${book.name} ${ref}`)
      linked++; groups += entry.groups.length
    }
    for (const chapter of book.chapters) for (const verse of chapter.verses) {
      const ref = `${chapter.number}:${verse.number}`
      if (!data.verses[ref]) {
        if (!data.unavailable[ref]) errors.push(`${book.name} ${ref}: no reason`)
        unlinked++
      }
    }
  }
  expect(errors).toEqual([])
  expect(linked + unlinked).toBeGreaterThanOrEqual(7943)
  expect(groups).toBe(Object.values(index.books).reduce((sum, row) => sum + row.groups, 0))
  expect(groups).toBeGreaterThan(100000)
})

it('retains reviewed phrase correspondences across local Greek and English edition differences', () => {
  const row = occurrence('Revelation', 1, 1)
  expect(mappings.Revelation.verses['1:1'].review.completeAccounting).toBe(true)
  expect(occurrenceTranslation(row, mappings.Revelation, english('Revelation', 1, 1))).toMatchObject({
    status: 'matched', phrases: ['servants', 'to', 'servant'], missingCount: 0,
  })
  const entry = mappings.Romans.verses['4:1']
  expect(entry.review.completeAccounting).toBe(true)
  expect(entry.groups.some(group => entry.sourceText.slice(...group.source) === 'Ἀβραὰμ' && entry.targetText.slice(...group.target) === 'Abraham')).toBe(true)
  expect(entry.groups.some(group => entry.sourceText.slice(...group.source) === 'εὑρηκέναι' && entry.targetText.slice(...group.target) === 'has discovered')).toBe(true)
  // The installed English omits the N1904 phrase “according to the flesh.”
  // Its surviving Greek words must not acquire invented English partners.
  expect(entry.groups.some(group => ['κατὰ', 'σάρκα;'].includes(entry.sourceText.slice(...group.source)))).toBe(false)
  expect(entry.review.sourceNotes.map(note => entry.sourceText.slice(note.startOffset, note.endOffset))).toEqual(expect.arrayContaining(['κατὰ', 'σάρκα;']))
})

it('shows contextual translated phrases across books and preserves repeated instances in one verse', () => {
  for (const [book, chapter, verse, phrases] of [
    ['Matthew', 8, 9, ['servant']], ['Romans', 1, 1, ['a servant']],
    ['Romans', 6, 17, ['slaves']], ['Romans', 6, 19, ['in slavery']],
    ['Revelation', 6, 15, ['slave']],
  ]) {
    const row = occurrence(book, chapter, verse)
    const translation = occurrenceTranslation(row, mappings[book], english(book, chapter, verse))
    expect(translation.status).toBe('matched')
    expect(translation.phrases).toEqual(phrases)
    expect(translation.missingCount).toBe(0)
    if (chapter === 6 && verse === 19) expect(translation.ranges).toHaveLength(2)
  }
})

it('shows full context without inventing a match for a differing edition, omitted source word or changed text', () => {
  const matthewOccurrence = occurrence('Matthew', 18, 27)
  const matthewText = english('Matthew', 18, 27)
  expect(occurrenceTranslation(matthewOccurrence, mappings.Matthew, matthewText)).toMatchObject({
    status: 'matched', phrases: ['His'], missingCount: 0,
  })
  // Keep the missing-link regression independent of the now-complete corpus.
  const entry = structuredClone(mappings.Matthew.verses['18:27'])
  entry.groups = entry.groups.filter(group => !(group.sourceRanges || [group.source]).some(
    ([start, end]) => matthewOccurrence.ranges.some(([from, to]) => start < to && end > from)
  ))
  const unmapped = occurrenceTranslation(matthewOccurrence, { ...mappings.Matthew, verses: { '18:27': entry } }, matthewText)
  expect(unmapped).toMatchObject({ text: visibleVerseText(matthewText), phrases: [], status: 'unmapped', missingCount: matthewOccurrence.count })
  const row = occurrence('Romans', 1, 1)
  expect(occurrenceTranslation(row, mappings.Romans, english('Romans', 1, 1).replace('servant', 'slave')).ranges).toEqual([])
  expect(occurrenceTranslation({ ...row, text: row.text + ' changed' }, mappings.Romans, english('Romans', 1, 1)).ranges).toEqual([])
  expect(occurrenceTranslation(row, mappings.Matthew, english('Romans', 1, 1)).ranges).toEqual([])
})
