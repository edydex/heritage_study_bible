import { readFileSync } from 'node:fs'
import { expect, it, vi } from 'vitest'
import { chapterWordAnchors, occurrenceWordAnchors } from './parallelWordAnchors'
import { hasSpanishWordLinks, loadGreekWordLinks } from '../data/originalLanguages'
import { textualAdditionRanges } from '../data/textualAdditions'
import greek from '../../public/data/original-languages/greek-nt-n1904.json'
import index from '../../public/data/original-languages/bes-word-links/index.json'

const read = path => JSON.parse(readFileSync('public/data/' + path, 'utf8'))
const data = file => read('original-languages/bes-word-links/' + file)

it('covers all Spanish New Testament chapters and numbered verses', () => {
  const books = Object.values(index.books)
  expect(Object.keys(index.books).sort()).toEqual(greek.books.map(book => book.name).sort())
  expect(books).toHaveLength(27)
  expect(index.reviewedChapterCount).toBe(260)
  expect(index.reviewedVerseCount).toBe(7957)
  expect(books.reduce((sum, book) => sum + book.reviewedTargetVerses, 0)).toBe(index.reviewedVerseCount)
})

it.each(greek.books)('validates Spanish $name against the installed Greek and Spanish words', original => {
  const meta = index.books[original.name]
  const links = data(meta.file)
  const target = read('translations/BES/' + meta.file)
  let total = 0
  for (const chapter of original.chapters) {
    const c = chapter.number
    expect(meta.chapters).toContain(c)
    expect(hasSpanishWordLinks(original.name, c)).toBe(true)
    const anchors = chapterWordAnchors({ primaryData: links, secondaryData: null, primaryBook: target,
      secondaryBook: original, sourceBook: original, chapter: c })
    expect(anchors.invalidReferences).toEqual([])
    for (const { number, text } of target.chapters.find(ch => ch.number === c).verses) {
      const ref = c + ':' + number
      const entry = links.verses[ref]
      expect(entry.targetText).toBe(text)
      expect(entry.review.completeAccounting).toBe(true)
      for (const [start, end] of textualAdditionRanges('BES', original.name, c, number, text)) {
        expect(anchors.primary.get(ref)?.some(a => a.startOffset < end && a.endOffset > start) ?? false).toBe(false)
      }
      total++
    }
  }
  expect(total).toBe(meta.reviewedTargetVerses)
})

it('rejects a Spanish book containing a pending chapter or an incomplete verse, then permits a clean retry', async () => {
  const book = data('philemon.json')
  const response = values => ({ ok: true, json: async () => values })
  const request = vi.fn()
    .mockResolvedValueOnce(response({ ...book, verses: { '2:1': book.verses['1:1'] } }))
    .mockResolvedValueOnce(response({ ...book, verses: { '1:1': { ...book.verses['1:1'], review: {} } } }))
    .mockResolvedValueOnce(response(book))
  vi.stubGlobal('fetch', request)
  try {
    await expect(loadGreekWordLinks('Philemon', 'BES')).rejects.toThrow('reviewed chapters')
    await expect(loadGreekWordLinks('Philemon', 'BES')).rejects.toThrow('reviewed chapters')
    await expect(loadGreekWordLinks('Philemon', 'BES')).resolves.toBe(book)
  } finally {
    vi.unstubAllGlobals()
  }
})

it('finds the BES greeting at 3 John 1:14 from the N1904 occurrence in verse 15', () => {
  const book = greek.books.find(b => b.name === '3 John')
  const text = book.chapters[0].verses.find(v => v.number === 15).text
  const occurrence = occurrenceWordAnchors({
    book: book.name, chapter: 1, verse: 15, text, ranges: [[0, 'Εἰρήνη'.length]], count: 1,
  }, data('3-john.json'), read('translations/BES/3-john.json'), book)
  expect(occurrence.contexts).toMatchObject([{ chapter: 1, verse: 14, phrases: ['La paz'] }])
  expect(occurrence.missingCount).toBe(0)
})
