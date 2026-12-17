import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { uhtRevisions } from './uhtRevisions'
import { modernizeZhelekhivka, translationDisplayText } from '../utils/translationDisplay'

const ukrk = JSON.parse(readFileSync('public/data/translations/UKRK.json', 'utf8'))
const words = text => text.match(/[а-яєіїґ́ʼ’']+/giu) || []

describe('UHT revision history', () => {
  it('counts the words and verses that revision 1 changes', () => {
    let verses = 0
    let changed = 0
    for (const book of ukrk.books) for (const chapter of book.chapters) for (const verse of chapter.verses) {
      const before = words(verse.text)
      const after = words(modernizeZhelekhivka(verse.text))
      const count = before.filter((word, index) => word !== after[index]).length
      changed += count
      if (count) verses += 1
    }
    const [revision] = uhtRevisions.filter(row => row.number === 1)
    expect({ words: changed, verses }).toEqual({ words: revision.words, verses: revision.verses })
  })

  it('shows the example as UHT displays it', () => {
    const { example } = uhtRevisions.find(row => row.number === 1)
    const psalm = ukrk.books.find(book => book.name === 'Psalms').chapters.find(chapter => chapter.number === 23)
    const verse = psalm.verses.find(row => row.number === 4).text
    expect(verse).toContain(example.before)
    expect(translationDisplayText('UHT', verse)).toContain(example.after)
    expect(translationDisplayText('UKRK', verse)).toContain(example.before)
  })
})
