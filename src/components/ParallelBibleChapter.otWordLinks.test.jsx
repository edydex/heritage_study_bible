import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ParallelBibleChapter from './ParallelBibleChapter'
import { HEBREW_READING_STORAGE_KEY } from '../data/hebrewVariants'
import { OT_WORD_LINKS_NOTE, OT_WORD_LINKS_REVIEWED_NOTE } from '../data/originalLanguages'

const read = path => JSON.parse(readFileSync(resolve(path), 'utf8'))
const hebrew = read('public/data/original-languages/hebrew/genesis.json').books[0].chapters
const bsb = read('public/data/translations/BSB.json').books.find(book => book.name === 'Genesis').chapters

// Serve the installed data files the reader fetches.
beforeEach(() => vi.stubGlobal('fetch', vi.fn(async url => {
  const path = resolve('public', String(url).replace(/^\//, ''))
  try { const body = readFileSync(path, 'utf8'); return { ok: true, json: async () => JSON.parse(body) } } catch { return { ok: false } }
})))
afterEach(() => { vi.unstubAllGlobals(); localStorage.clear() })
vi.setConfig({ testTimeout: 30000 })
const LOAD = { timeout: 15000 }

function renderChapter(number) {
  return render(<ParallelBibleChapter bookName="Genesis"
    primaryChapter={bsb.find(chapter => chapter.number === number)}
    secondaryChapter={hebrew.find(chapter => chapter.number === number)}
    primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
    hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />)
}
const jonahHebrew = read('public/data/original-languages/hebrew/jonah.json').books[0].chapters
const jonahBsb = read('public/data/translations/BSB.json').books.find(book => book.name === 'Jonah').chapters
const bsbWord = (container, verse, text) => [...container.querySelectorAll(`[data-translation="BSB"][data-verse="${verse}"] [data-word-link]`)]
  .find(node => node.textContent === text)

describe('Old Testament BSB links beside the Hebrew', () => {
  it('shows the draft note and colors BSB words from the publisher table', async () => {
    const { container } = renderChapter(1)
    expect(await screen.findAllByText(OT_WORD_LINKS_NOTE, {}, LOAD)).toHaveLength(1)
    await waitFor(() => expect(bsbWord(container, 1, 'created')).toHaveAttribute('data-word-paired', 'true'), LOAD)
    expect(screen.getByLabelText('Word links')).toBeChecked()
  })

  it('says per chapter whether its links are reviewed', async () => {
    // Mark Jonah 1 as reviewed in the served file; Jonah 2 stays a draft.
    const jonah = read('public/data/original-languages/bsb-ot-word-links/jonah.json')
    for (const [ref, entry] of Object.entries(jonah.verses)) if (ref.startsWith('1:')) entry.review = { completeAccounting: true }
    const served = fetch.getMockImplementation()
    fetch.mockImplementation(async url => String(url).endsWith('bsb-ot-word-links/jonah.json') ? { ok: true, json: async () => jonah } : served(url))
    const chapter = number => <ParallelBibleChapter bookName="Jonah"
      primaryChapter={jonahBsb.find(item => item.number === number)} secondaryChapter={jonahHebrew.find(item => item.number === number)}
      primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
      hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />
    const { container, rerender } = render(chapter(1))
    expect(await screen.findByText(OT_WORD_LINKS_REVIEWED_NOTE, {}, LOAD)).toHaveAttribute('data-ot-word-links-note', 'reviewed')
    rerender(chapter(2))
    await waitFor(() => expect(container.querySelector('[data-ot-word-links-note]')).toHaveAttribute('data-ot-word-links-note', 'draft'), LOAD)
    expect(screen.getByText(OT_WORD_LINKS_NOTE)).toBeInTheDocument()
  })

  it('drops the link of a Masoretic word hidden behind a preferred reading and restores it with the Masoretic text', async () => {
    const { container } = renderChapter(22)
    const group = await screen.findByRole('radiogroup', { name: 'Hebrew text to show in this chapter' }, LOAD)
    // Genesis 22:13: the Samaritan "one ram" replaces the word the BSB renders "behind" (its "him" is supplied).
    await waitFor(() => expect(container.querySelector('[data-hebrew-preferred="gen-22-13"]')).toBeTruthy(), LOAD)
    await waitFor(() => expect(bsbWord(container, 13, 'ram')).toHaveAttribute('data-word-paired', 'true'), LOAD)
    expect(bsbWord(container, 13, 'behind')).toHaveAttribute('data-word-paired', 'false')
    fireEvent.click(within(group).getByRole('radio', { name: 'Masoretic text' }))
    expect(localStorage.getItem(HEBREW_READING_STORAGE_KEY)).toBe('masoretic')
    await waitFor(() => expect(bsbWord(container, 13, 'behind')).toHaveAttribute('data-word-paired', 'true'))
  })
})
