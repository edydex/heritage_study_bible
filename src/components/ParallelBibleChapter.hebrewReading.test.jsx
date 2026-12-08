import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ParallelBibleChapter from './ParallelBibleChapter'
import { HEBREW_READING_STORAGE_KEY } from '../data/hebrewVariants'

const read = path => JSON.parse(readFileSync(resolve(path), 'utf8'))
const hebrew = read('public/data/original-languages/hebrew/genesis.json').books[0].chapters
const bsb = read('public/data/translations/BSB.json').books.find(book => book.name === 'Genesis').chapters

function renderChapter(number) {
  return render(<ParallelBibleChapter bookName="Genesis"
    primaryChapter={bsb.find(chapter => chapter.number === number)}
    secondaryChapter={hebrew.find(chapter => chapter.number === number)}
    primaryTranslationId="BSB" secondaryTranslationId="ORIGINAL"
    hasCommentary={() => false} isBookmarked={() => false} onVerseClick={() => {}} onBookmarkToggle={() => {}} />)
}

// The variant index is built from the whole layer file; CI machines need more than the default second.
const LOAD = { timeout: 15000 }
vi.setConfig({ testTimeout: 30000 })

const preferred = container => container.querySelectorAll('[data-hebrew-preferred="gen-4-8"]')

beforeEach(() => vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false }))))
afterEach(() => vi.unstubAllGlobals())

describe('the chapter-wide Hebrew reading switch', () => {
  it('switches every variant place at once, remembers the choice and yields to a place’s own choice', async () => {
    const { container } = renderChapter(4)
    const group = await screen.findByRole('radiogroup', { name: 'Hebrew text to show in this chapter' }, LOAD)
    expect(group).toHaveTextContent('Show:Masoretic text·Text most translations follow')
    const masoretic = within(group).getByRole('radio', { name: 'Masoretic text' })
    const most = within(group).getByRole('radio', { name: 'Text most translations follow' })
    expect(most).toBeChecked()
    await waitFor(() => expect(preferred(container).length).toBeGreaterThan(0))
    expect(container.querySelector('[data-hebrew-preferred="gen-4-15"]')).toBeTruthy()

    fireEvent.click(masoretic)
    expect(masoretic).toBeChecked()
    expect(localStorage.getItem(HEBREW_READING_STORAGE_KEY)).toBe('masoretic')
    expect(container.querySelector('[data-hebrew-preferred]')).toBeNull()

    // One place back to its other reading from its dialog.
    fireEvent.click(screen.getAllByRole('button', { name: 'Hebrew variant for Genesis 4:8: Septuagint, Samaritan Pentateuch' })[0])
    const dialog = screen.getByRole('dialog', { name: 'Hebrew readings · Genesis 4:8' })
    expect(within(dialog).getByRole('button', { name: 'Masoretic text' })).toHaveAttribute('aria-pressed', 'true')
    expect(dialog.querySelector('[data-beside-bsb-line]')).toBeNull()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Preferred reading' }))
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(preferred(container).length).toBeGreaterThan(0)
    expect(container.querySelector('[data-hebrew-preferred="gen-4-15"]')).toBeNull()

    // Changing the chapter switch again applies to every place.
    fireEvent.click(most)
    fireEvent.click(masoretic)
    expect(container.querySelector('[data-hebrew-preferred]')).toBeNull()
  })

  it('starts from the remembered reading and is absent where no place prefers a variant', async () => {
    localStorage.setItem(HEBREW_READING_STORAGE_KEY, 'masoretic')
    const first = renderChapter(4)
    const group = await screen.findByRole('radiogroup', { name: 'Hebrew text to show in this chapter' }, LOAD)
    expect(within(group).getByRole('radio', { name: 'Masoretic text' })).toBeChecked()
    expect(first.container.querySelector('[data-hebrew-preferred]')).toBeNull()
    first.unmount()
    renderChapter(2)
    await screen.findAllByRole('button', { name: 'Hebrew variant for Genesis 2:2: Septuagint, Samaritan Pentateuch' }, LOAD)
    expect(screen.queryByRole('radiogroup', { name: 'Hebrew text to show in this chapter' })).not.toBeInTheDocument()
  })
})
