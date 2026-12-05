import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import BibleChapter from './BibleChapter'

const psalms = JSON.parse(readFileSync(resolve('public/data/translations/BSB-footnotes/psalms.json'), 'utf8'))
const chapter = {
  number: 22,
  verses: [
    { number: 15, text: 'My strength is dried up like a potsherd, and my tongue sticks to the roof of my mouth. You lay me in the dust of death.' },
    { number: 16, text: 'For dogs surround me; a band of evil men encircles me; they have pierced my hands and feet.' },
    { number: 17, text: 'I can count all my bones; they stare and gloat over me.' },
  ],
}

function renderChapter(props = {}) {
  const onVerseClick = vi.fn()
  const view = render(<BibleChapter chapter={chapter} bookName="Psalms" translationId="BSB"
    hasCommentary={() => false} isBookmarked={() => false} onVerseClick={onVerseClick} onBookmarkToggle={() => {}} {...props} />)
  return { ...view, onVerseClick }
}

// Text before a footnote marker, without markers and other ignored labels.
function textBefore(marker) {
  const verse = marker.closest('[data-verse-content]')
  const range = document.createRange()
  range.setStart(verse, 0)
  range.setEndBefore(marker.closest('sup'))
  const content = range.cloneContents()
  content.querySelectorAll('[data-selection-ignore]').forEach(node => node.remove())
  return content.textContent
}

afterEach(() => vi.unstubAllGlobals())

describe('BSB footnotes in single-column reading', () => {
  it.each([
    ['paragraph', true],
    ['verse-by-verse', false],
  ])('places each note at its offset in the %s layout', async (_, verseStacking) => {
    const fetch = vi.fn(async () => ({ ok: true, json: async () => psalms }))
    vi.stubGlobal('fetch', fetch)
    const { container, onVerseClick } = renderChapter({ verseStacking })
    const marker = await screen.findByRole('button', { name: 'BSB footnote 22:16' })
    expect(textBefore(marker)).toBe('For dogs surround me; a band of evil men encircles me; they have pierced my hands and feet.')
    expect(screen.getByRole('button', { name: 'BSB footnote 22:15' })).toBeInTheDocument()
    expect(container.querySelectorAll('[data-bsb-footnote]')).toHaveLength(2)
    fireEvent.click(marker)
    expect(onVerseClick).not.toHaveBeenCalled()
    const dialog = screen.getByRole('dialog', { name: 'BSB footnote 22:16' })
    expect(within(dialog).getByRole('button', { name: 'Septuagint' })).toBeInTheDocument()
  })

  it('shows no BSB notes for another translation or while selecting verses', async () => {
    const fetch = vi.fn(async () => ({ ok: true, json: async () => psalms }))
    vi.stubGlobal('fetch', fetch)
    const kjv = renderChapter({ translationId: 'KJV' })
    expect(kjv.container.querySelector('[data-bsb-footnote]')).toBeNull()
    kjv.unmount()
    const selecting = renderChapter({ selectionMode: true, isVerseSelected: () => false })
    await new Promise(done => setTimeout(done, 0))
    expect(selecting.container.querySelector('[data-bsb-footnote]')).toBeNull()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('reports a failed load and retries', async () => {
    // Another book, so the notes loaded above are not reused from the cache.
    const fetch = vi.fn(async () => ({ ok: false }))
    vi.stubGlobal('fetch', fetch)
    renderChapter({ bookName: 'Job' })
    const retry = await screen.findByRole('button', { name: 'Retry footnotes' })
    expect(fetch.mock.calls[0][0]).toMatch(/data\/translations\/BSB-footnotes\/job\.json$/)
    fetch.mockImplementation(async () => ({ ok: true, json: async () => ({ ...psalms, book: 'Job' }) }))
    fireEvent.click(retry)
    await waitFor(() => expect(screen.getByRole('button', { name: 'BSB footnote 22:16' })).toBeInTheDocument())
    expect(screen.queryByRole('button', { name: 'Retry footnotes' })).not.toBeInTheDocument()
  })
})
