import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ParallelBibleChapter from './ParallelBibleChapter'
import { HEBREW_READING_STORAGE_KEY } from '../data/hebrewVariants'
import { OT_WORD_LINKS_NOTE, OT_WORD_LINKS_REVIEWED_NOTE } from '../data/originalLanguages'
import { withPsalmSuperscriptionVerse } from '../utils/psalmSuperscriptions'
import { registerUhtText } from '../services/uhtText'

const read = path => JSON.parse(readFileSync(resolve(path), 'utf8'))
const hebrew = read('public/data/original-languages/hebrew/genesis.json').books[0].chapters
const bsb = read('public/data/translations/BSB.json').books.find(book => book.name === 'Genesis').chapters

// Serve the installed data files the reader fetches. Every Old Testament chapter is
// reviewed now, so a test can serve the saved publisher-table draft of Ezekiel 1-4.
const DRAFT_EZEKIEL = 'scripts/original-languages/test-data/bsb-ot-ezekiel-1-4-draft.json'
// Codex's UKRK links for Psalms 3 and 60; SYNO-W serves no Old Testament file.
const UKRK_PSALMS = 'scripts/original-languages/test-data/ukrk-ot-psalms-3-60.json'
let serveDraftEzekiel = false
beforeEach(() => vi.stubGlobal('fetch', vi.fn(async url => {
  if (String(url).includes('syno-w-ot-word-links/')) return { ok: false, status: 404 }
  const draft = serveDraftEzekiel && String(url).endsWith('bsb-ot-word-links/ezekiel.json')
  const path = draft ? resolve(DRAFT_EZEKIEL) : String(url).endsWith('ukrk-ot-word-links/psalms.json') ? resolve(UKRK_PSALMS)
    : resolve('public', String(url).replace(/^\//, ''))
  try { const body = readFileSync(path, 'utf8'); return { ok: true, json: async () => JSON.parse(body) } } catch { return { ok: false } }
})))
afterEach(() => { vi.unstubAllGlobals(); localStorage.clear(); serveDraftEzekiel = false })
vi.setConfig({ testTimeout: 30000 })
const LOAD = { timeout: 15000 }

function renderChapter(number) {
  return render(<ParallelBibleChapter bookName="Genesis"
    primaryChapter={bsb.find(chapter => chapter.number === number)}
    secondaryChapter={hebrew.find(chapter => chapter.number === number)}
    primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
    hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />)
}
const chapterOf = (book, number) => ({
  hebrew: read(`public/data/original-languages/hebrew/${book.toLowerCase()}.json`).books[0].chapters.find(item => item.number === number),
  bsb: read('public/data/translations/BSB.json').books.find(item => item.name === book).chapters.find(item => item.number === number),
})
const bsbWord = (container, verse, text) => [...container.querySelectorAll(`[data-translation="BSB"][data-verse="${verse}"] [data-word-link]`)]
  .find(node => node.textContent === text)

describe('Old Testament BSB links beside the Hebrew', () => {
  it('shows the draft note and colors BSB words from the publisher table', async () => {
    serveDraftEzekiel = true
    const { hebrew: secondary, bsb: primary } = chapterOf('Ezekiel', 4)
    const { container } = render(<ParallelBibleChapter bookName="Ezekiel" primaryChapter={primary} secondaryChapter={secondary}
      primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
      hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />)
    expect(await screen.findAllByText(OT_WORD_LINKS_NOTE, {}, LOAD)).toHaveLength(1)
    await waitFor(() => expect(bsbWord(container, 3, 'wall')).toHaveAttribute('data-word-paired', 'true'), LOAD)
    expect(screen.getByLabelText('Word links')).toBeChecked()
  })

  it('says per chapter whether its links are reviewed', async () => {
    // Jonah 1 is registered; Ezekiel 2 is served from the saved draft.
    serveDraftEzekiel = true
    const chapter = (book, number) => {
      const { hebrew: secondary, bsb: primary } = chapterOf(book, number)
      return <ParallelBibleChapter bookName={book} primaryChapter={primary} secondaryChapter={secondary}
        primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
        hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />
    }
    const { container, rerender } = render(chapter('Jonah', 1))
    expect(await screen.findByText(OT_WORD_LINKS_REVIEWED_NOTE, {}, LOAD)).toHaveAttribute('data-ot-word-links-note', 'reviewed')
    rerender(chapter('Ezekiel', 2))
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

describe('Old Testament links of the Ukrainian and Russian translations', () => {
  const props = { hasCommentary: () => false, isBookmarked: () => false, onVerseClick: () => {}, onBookmarkToggle: () => {} }

  it('links a Ukrainian Psalm title, shown as its own row, to the Hebrew title', async () => {
    const ukrk = read('public/data/translations/UKRK.json').books.find(book => book.name === 'Psalms').chapters.find(chapter => chapter.number === 3)
    const secondary = read('public/data/original-languages/hebrew/psalms.json').books[0].chapters.find(chapter => chapter.number === 3)
    const { container } = render(<ParallelBibleChapter bookName="Psalms" primaryChapter={withPsalmSuperscriptionVerse(ukrk, 'Psalms', 'UKRK')}
      secondaryChapter={secondary} primaryTranslationId="UKRK" secondaryTranslationId="ORIGINAL" {...props} />)
    const word = (verse, text) => [...container.querySelectorAll(`[data-translation="UKRK"][data-verse="${verse}"] [data-word-link]`)]
      .find(node => node.textContent === text)
    await waitFor(() => expect(word(0, 'Давид')).toHaveAttribute('data-word-paired', 'true'), LOAD)
    expect(word(1, 'Господи')).toHaveAttribute('data-word-paired', 'true')
    expect(screen.getByText('UKRK: 9 of 9 verses have reviewed word links.')).toBeInTheDocument()
    expect(container.querySelector('[data-ot-word-links-note]')).toBeNull()
  })

  it('gives UHT the same Ukrainian links, moved onto its own text', async () => {
    const uhtText = read('public/data/translations/UHT.json')
    registerUhtText(uhtText)
    const uht = uhtText.books.find(book => book.name === 'Psalms').chapters.find(chapter => chapter.number === 3)
    const secondary = read('public/data/original-languages/hebrew/psalms.json').books[0].chapters.find(chapter => chapter.number === 3)
    const { container } = render(<ParallelBibleChapter bookName="Psalms" primaryChapter={withPsalmSuperscriptionVerse(uht, 'Psalms', 'UHT')}
      secondaryChapter={secondary} primaryTranslationId="UHT" secondaryTranslationId="ORIGINAL" {...props} />)
    const word = (verse, text) => [...container.querySelectorAll(`[data-translation="UHT"][data-verse="${verse}"] [data-word-link]`)]
      .find(node => node.textContent === text)
    await waitFor(() => expect(word(0, 'Давид')).toHaveAttribute('data-word-paired', 'true'), LOAD)
    expect(word(1, 'Господи')).toHaveAttribute('data-word-paired', 'true')
    expect(screen.getByText('UHT: 9 of 9 verses have reviewed word links.')).toBeInTheDocument()
    expect(container.querySelector('[data-ot-word-links-note]')).toBeNull()
  })

  it('shows a book whose links are not installed as plain text, without an error', async () => {
    const synodal = read('public/data/translations/SYNO-W.json').books.find(book => book.name === 'Genesis').chapters.find(chapter => chapter.number === 1)
    render(<ParallelBibleChapter bookName="Genesis" primaryChapter={synodal} secondaryChapter={hebrew.find(chapter => chapter.number === 1)}
      primaryTranslationId="SYNO-W" secondaryTranslationId="ORIGINAL" {...props} />)
    expect(await screen.findByText(/This translation has no word links in this book yet/, {}, LOAD)).toBeInTheDocument()
    expect(screen.queryByText(/Word links could not load/)).toBeNull()
    expect(screen.queryByLabelText('Word links')).toBeNull()
  })
})
