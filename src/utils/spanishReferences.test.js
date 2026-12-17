import { describe, expect, it } from 'vitest'
import { spanishBookNames } from '../data/spanishBookNames.js'
import { normalizeWord } from '../services/wordStudy.js'
import { parseMassVerseInput } from './massVerseExport.js'
import { getBookReferenceChoices, parseBibleReference } from './parseBibleReference.js'

describe('Spanish Bible references', () => {
  it('accepts every publisher book label and keeps Spanish stress in word studies', () => {
    expect(Object.keys(spanishBookNames)).toHaveLength(66)
    for (const [book, label] of Object.entries(spanishBookNames)) {
      expect(getBookReferenceChoices(label + ' 1:1')).toEqual([{ book, chapter: 1, verse: 1 }])
    }
    expect(normalizeWord('LIBRO\u0301', 'BES')).toBe('libró')
    expect(normalizeWord('libro', 'BES')).not.toBe(normalizeWord('libró', 'BES'))
    expect(normalizeWord('año', 'BES')).not.toBe(normalizeWord('ano', 'BES'))
  })

  it.each([
    ['Génesis 1:1', 'Genesis', 1, 1],
    ['Ge\u0301nesis 1:1', 'Genesis', 1, 1],
    ['GENESIS 1:1', 'Genesis', 1, 1],
    ['Numeros 6:24', 'Numbers', 6, 24],
    ['Cantar de los Cantares 2:1', 'Song of Solomon', 2, 1],
    ['Salmo 23:1', 'Psalms', 23, 1],
    ['Salmos 23:1', 'Psalms', 23, 1],
    ['Ageo 2:9', 'Haggai', 2, 9],
    ['Hageo 2:9', 'Haggai', 2, 9],
    ['Juan 3:16', 'John', 3, 16],
    ['1Juan 3:16', '1 John', 3, 16],
    ['2 Juan 1:3', '2 John', 1, 3],
    ['3 Juan 1:4', '3 John', 1, 4],
    ['2 Crónicas 7:14', '2 Chronicles', 7, 14],
    ['1 Thes 2:12', '1 Thessalonians', 2, 12],
  ])('resolves %s to a canonical book', (input, book, chapter, verse) => {
    const reference = { book, chapter, verse }
    expect(parseBibleReference(input)).toEqual(reference)
    expect(getBookReferenceChoices(input)).toEqual([reference])
  })

  it('keeps ordinary text searches and validates the resolved chapter', () => {
    expect(parseBibleReference('Jesús en Juan 3:16', 'Matthew')).toBeNull()
    expect(getBookReferenceChoices('Jesús en Juan 3:16')).toEqual([])
    expect(getBookReferenceChoices('1 Juan 9:1')).toEqual([
      expect.objectContaining({ book: '1 John', invalidReason: expect.any(String) }),
    ])
  })

  it('uses the same Spanish names in mass export, including ranges and shorthand', () => {
    const makeBook = (name, chapter, verses) => ({
      name,
      chapters: [{ number: chapter, verses: verses.map(number => ({ number, text: 'Texto' })) }],
    })
    const bibleData = { books: [
      makeBook('Song of Solomon', 2, [1, 2]),
      makeBook('1 John', 3, [16, 18]),
    ] }

    const { entries, warnings } = parseMassVerseInput(
      'Cantar de los Cantares 2:1–2; 1 Juan 3:16, 18',
      { bibleData, translationId: 'BES' },
    )

    expect(warnings).toEqual([])
    expect(entries.map(entry => entry.englishRef)).toEqual([
      'Song of Solomon 2:1-2', '1 John 3:16', '1 John 3:18',
    ])
  })
})
