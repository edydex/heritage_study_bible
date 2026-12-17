import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { hasSpanishWordLinks, loadHebrewWordLinks } from '../data/originalLanguages'
import { chapterWordAnchors } from './parallelWordAnchors'
import { displayedPsalmsBook } from './psalmTitleLinks'
import { loadOccurrenceTranslations, occurrenceKey } from './wordStudy'
import index from '../../public/data/original-languages/bes-ot-word-links/index.json'
import approved from '../data/besOtReviewedChapters.json'

const read = file => JSON.parse(readFileSync('public/data/' + file, 'utf8'))
const load = name => read('original-languages/bes-ot-word-links/' + name + '.json')
const source = name => read('original-languages/hebrew/' + name + '.json').books[0]
const response = data => ({ ok: true, json: async () => data })
const installed = url => response(read(url.split('data/')[1]))

it('refuses extra, missing, partial and stale Spanish OT reviews before caching a book', async () => {
  const raw = load('ruth')
  const bad = [
    data => { data.verses['5:1'] = data.verses['1:1'] },
    data => { delete data.verses['1:1'] },
    data => { data.verses['1:1'].review.completeAccounting = false },
    data => { data.verses['1:1'].review.sha256 = 'old' },
  ]
  const fetch = vi.fn(async url => installed(url))
  vi.stubGlobal('fetch', fetch)
  try {
    for (const change of bad) {
      const data = structuredClone(raw)
      change(data)
      fetch.mockResolvedValueOnce(response(data))
      await expect(loadHebrewWordLinks('Ruth', 'BES')).rejects.toThrow('reviewed chapters')
    }
    await expect(loadHebrewWordLinks('Ruth', 'BES')).resolves.toMatchObject({ book: 'Ruth' })
  } finally { vi.unstubAllGlobals() }
})

it('lists exactly the approved Spanish Old Testament books', () => {
  expect(Object.keys(approved)).toEqual(Object.keys(index.books))
  expect(Object.keys(approved)).toHaveLength(39)
  expect(index.reviewedChapterCount).toBe(929)
  expect(index.reviewedVerseCount).toBe(23145)
})

it.each(Object.entries(index.books))('matches Spanish wording and Hebrew anchors throughout %s', async (book, meta) => {
  vi.stubGlobal('fetch', vi.fn(async url => installed(url)))
  try {
    const name = meta.file.slice(0, -5)
    const original = source(name)
    const target = displayedPsalmsBook(read('translations/BES/' + meta.file), 'BES')
    const data = await loadHebrewWordLinks(book, 'BES')
    let count = 0
    for (const chapter of target.chapters) {
      const c = chapter.number
      expect(hasSpanishWordLinks(book, c)).toBe(true)
      const anchors = chapterWordAnchors({ primaryData: data, secondaryData: null,
        sourceBook: original, primaryBook: target, secondaryBook: original, chapter: c, sourceLanguage: 'Hebrew' })
      expect(anchors.invalidReferences).toEqual([])
      for (const verse of chapter.verses) {
        const entry = data.verses[c + ':' + verse.number]
        expect(entry.targetText).toBe(verse.text)
        expect(entry.review.completeAccounting).toBe(true)
        if (verse.number > 0) {
          const noMatch = (book === '1 Samuel' && c === 13 && verse.number === 1) ||
            (book === 'Nehemiah' && c === 7 && verse.number === 68)
          expect(entry.groups.length > 0).toBe(!noMatch)
          count++
        }
      }
    }
    expect(count).toBe(meta.reviewedTargetVerses)
  } finally { vi.unstubAllGlobals() }
})

it('finds a Spanish Psalm title, its body, and a context-only verse without borrowing matches', async () => {
  const psalms = source('psalms')
  const text = psalms.chapters[22].verses[0].text
  const first = { book: 'Psalms', chapter: 23, verse: 1, count: 1, text }
  const pending = { book: '1 Samuel', chapter: 13, verse: 1, count: 1, text: source('1-samuel').chapters[12].verses[0].text, ranges: [[0, 1]] }
  const words = [...text.matchAll(/\S+/g)]
  const fetch = vi.fn(async url => installed(url))
  vi.stubGlobal('fetch', fetch)
  try {
    for (const [word, verse, phrase] of [[0, 0, 'Salmo'], [3, 1, 'mi pastor']]) {
      const row = { ...first, ranges: [[words[word].index, words[word].index + words[word][0].length]] }
      const { results, failed } = await loadOccurrenceTranslations([row, pending], 'WLC-OSHB', 'BES')
      expect(failed).toBe(false)
      expect(results[occurrenceKey(row)].contexts).toMatchObject([{ chapter: 23, verse, phrases: [phrase] }])
      expect(results[occurrenceKey(pending)].status).toBe('missing-verse')
    }
    expect(fetch.mock.calls.flat().some(url => url.includes('greek-nt'))).toBe(false)
  } finally { vi.unstubAllGlobals() }
})
