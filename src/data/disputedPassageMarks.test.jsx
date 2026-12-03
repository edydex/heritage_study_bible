import { render } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import VerseText, { TextualAdditionNotes } from '../components/VerseText'
import {
  bracketTextualAdditions,
  textualAdditionLabels,
  textualAdditionNote,
  textualAdditionRanges,
} from './textualAdditions'
import marks from './disputedPassageMarks.json'

const translations = Object.fromEntries(['BSB', 'KJV', 'LSV', 'SYNO-W', 'UKRK'].map(id => [
  id, JSON.parse(readFileSync(`public/data/translations/${id}.json`, 'utf8')),
]))
const chapterOf = (id, book, chapter) => translations[id].books.find(row => row.name === book).chapters.find(row => row.number === chapter)
const textOf = (id, book, chapter, verse) => chapterOf(id, book, chapter).verses.find(row => row.number === verse)?.text || ''

function renderVerse(id, book, chapter, verse) {
  const text = textOf(id, book, chapter, verse)
  const additions = textualAdditionRanges(id, book, chapter, verse, text)
  const { container } = render(<p><VerseText text={text} translationId={id} additions={additions} /></p>)
  const p = container.querySelector('p')
  return {
    opens: p.querySelectorAll('[data-textual-addition="start"]').length,
    closes: p.querySelectorAll('[data-textual-addition="end"]').length,
    visible: p.textContent.replace(/Heritage mark:[^.]*\.\s*|Пометка Heritage:[^.]*\.\s*|Позначка Heritage:[^.]*\.\s*/g, ''),
    p,
  }
}

describe('Heritage marks for disputed passages', () => {
  it('is up to date with the current verse text', () => {
    expect(() => execFileSync('node', ['scripts/build-disputed-passage-marks.mjs', '--check'], { encoding: 'utf8' })).not.toThrow()
    for (const [id, rows] of Object.entries(marks)) {
      for (const [ref, entry] of Object.entries(rows)) {
        const [, book, chapter, verse] = ref.match(/^(.+) (\d+):(\d+)$/)
        expect(entry.text, `${id} ${ref}`).toBe(textOf(id, book, Number(chapter), Number(verse)))
      }
    }
  })

  it('leaves LSV alone: its own text already brackets every one of these passages', () => {
    expect(marks.LSV).toBeUndefined()
    expect(textOf('LSV', 'Mark', 16, 8).endsWith('[[')).toBe(true)
    expect(textOf('LSV', 'Mark', 16, 20).endsWith(']]')).toBe(true)
    expect(textOf('LSV', 'John', 7, 52).endsWith('[[')).toBe(true)
    expect(textOf('LSV', 'John', 8, 11).endsWith(']]')).toBe(true)
    expect(textOf('LSV', 'John', 5, 3)).toContain('[[waiting')
    expect(textOf('LSV', 'Matthew', 17, 21).startsWith('[[')).toBe(true)
  })

  it('shows one pair of brackets around Mark 16:9–20 in the reader, after the KJV paragraph sign', () => {
    const first = renderVerse('KJV', 'Mark', 16, 9)
    expect([first.opens, first.closes]).toEqual([1, 0])
    // The paragraph sign stays outside the bracket.
    expect(first.visible).toMatch(/¶\[\[Now when Jesus was risen/)
    const middle = renderVerse('KJV', 'Mark', 16, 15)
    expect([middle.opens, middle.closes]).toEqual([0, 0])
    const last = renderVerse('KJV', 'Mark', 16, 20)
    expect([last.opens, last.closes]).toEqual([0, 1])
    expect(last.visible.endsWith('Amen.]]')).toBe(true)
    expect(first.p.querySelector('[data-textual-addition="start"]')).toHaveAttribute('title', textualAdditionLabels.KJV.early)
  })

  it('marks John 7:53 and 8:1–11 in each chapter, in every translation that has them', () => {
    for (const id of ['KJV', 'BSB', 'SYNO-W', 'UKRK']) {
      expect([renderVerse(id, 'John', 7, 53).opens, renderVerse(id, 'John', 7, 53).closes], id).toEqual([1, 1])
      expect(renderVerse(id, 'John', 8, 1).opens, id).toBe(1)
      expect(renderVerse(id, 'John', 8, 4).opens + renderVerse(id, 'John', 8, 4).closes, id).toBe(0)
      expect(renderVerse(id, 'John', 8, 11).closes, id).toBe(1)
      expect(renderVerse(id, 'John', 8, 12).opens, id).toBe(0)
    }
  })

  it('quotes a single verse with both brackets', () => {
    const text = textOf('KJV', 'Mark', 16, 16)
    expect(bracketTextualAdditions('KJV', 'Mark', 16, 16, text)).toBe(`[[${text}]]`)
    expect(bracketTextualAdditions('BSB', 'John', 8, 7, textOf('BSB', 'John', 8, 7))).toMatch(/^\[\[.*\]\]$/)
  })

  it('marks the KJV words that Nestle 1904 lacks, like the reviewed Synodal and Kulish marks', () => {
    expect(bracketTextualAdditions('KJV', 'Acts', 8, 37, textOf('KJV', 'Acts', 8, 37))).toMatch(/^\[\[.*\]\]$/)
    expect(bracketTextualAdditions('KJV', '1 John', 5, 7, textOf('KJV', '1 John', 5, 7)))
      .toBe('For there are three that bear record [[in heaven, the Father, the Word, and the Holy Ghost: and these three are one.]]')
    expect(bracketTextualAdditions('KJV', 'Acts', 24, 6, textOf('KJV', 'Acts', 24, 6)))
      .toBe('Who also hath gone about to profane the temple: whom we took, [[and would have judged according to our law.]]')
    const [range] = textualAdditionRanges('KJV', 'Acts', 8, 37, textOf('KJV', 'Acts', 8, 37))
    expect(textualAdditionNote('KJV', range)).toBe(textualAdditionLabels.KJV.note)
  })

  it('keeps Kulish’s separate “Амінь” mark beside the Mark 16 passage', () => {
    const text = textOf('UKRK', 'Mark', 16, 20)
    expect(bracketTextualAdditions('UKRK', 'Mark', 16, 20, text).endsWith('ознаками.]] [[Амінь.]]')).toBe(true)
    expect(bracketTextualAdditions('SYNO-W', 'John', 5, 3, textOf('SYNO-W', 'John', 5, 3)).endsWith('[[ожидающих движения воды,]]')).toBe(true)
  })

  it('explains the marks under the chapter, in the translation’s language', () => {
    const { container } = render(<TextualAdditionNotes bookName="Mark" chapters={[['SYNO-W', chapterOf('SYNO-W', 'Mark', 16)], ['KJV', chapterOf('KJV', 'Mark', 16)]]} />)
    const notes = [...container.querySelectorAll('p')]
    expect(notes.map(p => p.getAttribute('lang'))).toEqual(['ru', 'en'])
    expect(notes[0]).toHaveTextContent('Синайском кодексе')
    const { container: none } = render(<TextualAdditionNotes bookName="Mark" chapters={[['KJV', chapterOf('KJV', 'Mark', 15)].slice(0, 2)]} />)
    // Mark 15:28 is marked in KJV, so Mark 15 has the Nestle note.
    expect(none.textContent).toContain('Nestle 1904')
    const { container: plain } = render(<TextualAdditionNotes bookName="Mark" chapters={[['KJV', chapterOf('KJV', 'Mark', 14)]]} />)
    expect(plain.textContent).toBe('')
  })
})
