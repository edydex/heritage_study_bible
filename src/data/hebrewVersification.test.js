import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { formatHebrewSourceReference, hebrewChapterNumbering, showHebrewVerseNotes } from './hebrewVersification'

function chapters(book) {
  const path = `public/data/original-languages/hebrew/${book}.json`
  const data = JSON.parse(readFileSync(path, 'utf8'))
  return data.books[0].chapters
}

function chapter(book, number) {
  return chapters(book).find(chapter => chapter.number === number)
}

describe('Hebrew versification in English rows', () => {
  it.each([3, 22])('explains the title offset and preserves both references in Psalm %i', number => {
    const psalm = chapter('psalms', number)
    const numbering = hebrewChapterNumbering(psalm, 'Psalms')
    expect(numbering.summary).toBe('Verse numbers follow English Bibles. Hebrew editions count the title as a verse, so their numbers here are one higher.')
    expect(formatHebrewSourceReference(psalm.superscription)).toBe(`Hebrew Ps ${number}:1`)
    expect(formatHebrewSourceReference(psalm.verses[0])).toBe(`Hebrew Ps ${number}:2`)
    expect(showHebrewVerseNotes(psalm.verses[0], numbering)).toBe(false)
  })

  it('describes both Hebrew title verses and keeps qere notes', () => {
    const psalm = chapter('psalms', 51)
    const numbering = hebrewChapterNumbering(psalm, 'Psalms')
    expect(numbering.summary).toBe('Verse numbers follow English Bibles. Hebrew editions count the title as a verse, so their numbers here are two higher.')
    expect(formatHebrewSourceReference(psalm.superscription)).toBe('Hebrew Ps 51:1–2')
    expect(showHebrewVerseNotes(psalm.verses[0], numbering)).toBe(false)
    expect(showHebrewVerseNotes(psalm.verses[1], numbering)).toBe(true)
  })

  it('groups the two parts of Hebrew Psalm 13:6 together in the note', () => {
    const psalm = chapter('psalms', 13)
    const numbering = hebrewChapterNumbering(psalm, 'Psalms')
    expect(numbering.summary).toBe('Hebrew editions count the title as a verse, so their numbers are one higher until English 13:5–6, which is Hebrew 13:6.')
    expect(numbering.ranges).toEqual(['English 13:1–4 = Hebrew 13:2–5', 'English 13:5–6 = Hebrew 13:6a–6b (split)'])
    expect([...numbering.exceptionalVerses]).toEqual([5, 6])
    expect(formatHebrewSourceReference(psalm.verses[5])).toBe('Hebrew Ps 13:6b')
  })

  it.each([25, 119])('omits a numbering note where the labels agree in Psalm %i', number => {
    const psalm = chapter('psalms', number)
    const numbering = hebrewChapterNumbering(psalm, 'Psalms')
    expect(numbering.summary).toBe('')
    expect(numbering.ranges).toEqual([])
    expect(formatHebrewSourceReference(psalm.verses[0])).toBe(`Hebrew Ps ${number}:1`)
    expect(showHebrewVerseNotes(psalm.verses[0], numbering)).toBe(false)
  })

  it('reports both chapter runs in Daniel 4 and keeps the Aramaic label', () => {
    const daniel = chapter('daniel', 4)
    const numbering = hebrewChapterNumbering(daniel, 'Daniel')
    expect(numbering.ranges).toEqual(['English 4:1–3 = Hebrew 3:31–33', 'English 4:4–37 = Hebrew 4:1–34'])
    expect(formatHebrewSourceReference(daniel.verses[3])).toBe('Aramaic Dan 4:1')
    expect(showHebrewVerseNotes(daniel.verses[3], numbering)).toBe(true)
  })

  it.each([
    ['Joel', 3, 'English 3:1–21 = Hebrew 4:1–21'],
    ['Malachi', 4, 'English 4:1–6 = Hebrew 3:19–24'],
  ])('groups regular chapter shifts in %s %i', (book, number, expected) => {
    const shifted = chapter(book.toLowerCase(), number)
    const numbering = hebrewChapterNumbering(shifted, book)
    expect(numbering.summary).toBe(expected)
    expect(numbering.exceptionalVerses.size).toBe(0)
    expect(showHebrewVerseNotes(shifted.verses[1], numbering)).toBe(false)
  })

  it('names the merged verses and the subsequent offset in 1 Kings 22', () => {
    const kings = chapter('1-kings', 22)
    const numbering = hebrewChapterNumbering(kings, '1 Kings')
    expect(numbering.ranges).toEqual(['English 22:43 = Hebrew 22:43–44 (merged)', 'English 22:44–53 = Hebrew 22:45–54'])
    expect(formatHebrewSourceReference(kings.verses[42])).toBe('Hebrew 1Kgs 22:43–44')
    expect(showHebrewVerseNotes(kings.verses[42], numbering)).toBe(true)
    expect(showHebrewVerseNotes(kings.verses[0], numbering)).toBe(false)
  })

  it('classifies all Psalms from their stored verse references', () => {
    const counts = { same: 0, oneHigher: 0, twoHigher: 0, mixed: 0 }
    for (const psalm of chapters('psalms')) {
      const { summary, ranges } = hebrewChapterNumbering(psalm, 'Psalms')
      if (ranges.length === 0) counts.same++
      else if (ranges.length > 1) counts.mixed++
      else if (summary.endsWith('one higher.')) counts.oneHigher++
      else if (summary.endsWith('two higher.')) counts.twoHigher++
    }
    expect(counts).toEqual({ same: 87, oneHigher: 58, twoHigher: 4, mixed: 1 })
  })
})
