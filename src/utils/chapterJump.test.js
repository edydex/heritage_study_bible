import { describe, expect, it } from 'vitest'
import { parseChapterJump } from './chapterJump'

const genesis = { name: 'Genesis', chapters: 50 }
const psalms = { name: 'Psalms', chapters: 150 }
const jude = { name: 'Jude', chapters: 1 }

describe('chapter box inside a book', () => {
  it('opens a chapter, or a chapter and verse with any separator', () => {
    expect(parseChapterJump('4', genesis)).toEqual({ chapter: 4, verse: null })
    for (const text of ['4 15', '4:15', '4.15', '4,15', ' 4  15 ']) {
      expect(parseChapterJump(text, genesis)).toEqual({ chapter: 4, verse: 15 })
    }
  })

  it('reads one number as a verse in a one-chapter book', () => {
    expect(parseChapterJump('4', jude)).toEqual({ chapter: 1, verse: 4 })
    expect(parseChapterJump('1 4', jude)).toEqual({ chapter: 1, verse: 4 })
  })

  it('allows Psalm titles as verse 0 only in Psalms', () => {
    expect(parseChapterJump('51 0', psalms)).toEqual({ chapter: 51, verse: 0 })
    expect(parseChapterJump('4 0', genesis).error).toBe('Verses start at 1.')
  })

  it('explains chapters out of range and other input', () => {
    expect(parseChapterJump('51', genesis).error).toBe('Genesis has 50 chapters.')
    expect(parseChapterJump('51', genesis, 'Génesis').error).toBe('Génesis has 50 chapters.')
    expect(parseChapterJump('2 3', jude).error).toBe('Jude has 1 chapter.')
    expect(parseChapterJump('four', genesis).error).toMatch(/numbers only/)
    expect(parseChapterJump('', genesis).error).toMatch(/Type a chapter/)
  })
})
