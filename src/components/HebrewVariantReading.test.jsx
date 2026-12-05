import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { besideBsbLine, HebrewVariantDialog, HebrewVariantMarker, hebrewVariantMarkerText } from './HebrewVariantReading'
import { loadHebrewVariantIndex } from '../data/hebrewVariants'

async function recordDetail(chapter, verse, id) {
  const index = await loadHebrewVariantIndex()
  const entry = index.chapters.get(chapter).get(verse).find(item => item.type === 'marker' && item.detail.record.id === id)
  return { index, detail: entry.detail }
}

describe('Hebrew variant markers', () => {
  it('use short witness words, with the full names in the label and title', async () => {
    const { detail } = await recordDetail('Psalms 22', 16, 'ps-22-16')
    expect(hebrewVariantMarkerText(detail)).toEqual({
      badge: 'Scrolls · Greek',
      label: 'Hebrew variant for Psalm 22:16: Dead Sea Scrolls, Septuagint',
    })
    const onOpen = vi.fn()
    render(<HebrewVariantMarker detail={detail} onOpen={onOpen} />)
    const marker = screen.getByRole('button', { name: 'Hebrew variant for Psalm 22:16: Dead Sea Scrolls, Septuagint' })
    expect(marker).toHaveTextContent('Scrolls · Greek')
    expect(marker).toHaveAttribute('title', 'Hebrew variant for Psalm 22:16: Dead Sea Scrolls, Septuagint')
    expect(marker.textContent).not.toMatch(/^[QGS]+$/)
    fireEvent.click(marker)
    expect(onOpen).toHaveBeenCalledWith(detail)
  })

  it('label Samaritan readings and note-only places the same way', async () => {
    const { detail } = await recordDetail('Genesis 4', 8, 'gen-4-8')
    expect(hebrewVariantMarkerText(detail)).toEqual({
      badge: 'Greek · Samaritan',
      label: 'Hebrew variant for Genesis 4:8: Septuagint, Samaritan Pentateuch',
    })
    const index = await loadHebrewVariantIndex()
    const note = index.chapters.get('Genesis 5').get(22).find(item => item.type === 'note').detail
    expect(hebrewVariantMarkerText(note)).toEqual({ badge: 'Greek', label: 'Hebrew witness notes for Genesis 5:22: Septuagint' })
  })
})

describe('the BSB beside the Hebrew', () => {
  it('is named only where it departs from the reading most translations follow', async () => {
    const index = await loadHebrewVariantIndex()
    const record = (chapter, verse, id) => index.chapters.get(chapter).get(verse).find(item => item.detail.record.id === id).detail.record
    // Preferred variant; the BSB keeps the Masoretic text (not mentioned, or only in a note).
    expect(besideBsbLine(record('Genesis 49', 10, 'gen-49-10'), 'BSB')).toBe('The BSB beside this follows the Masoretic text here.')
    expect(besideBsbLine(record('Genesis 22', 13, 'gen-22-13'), 'BSB')).toBe('The BSB beside this follows the Masoretic text here.')
    // Masoretic preferred; the BSB prints the other reading.
    expect(besideBsbLine(record('Genesis 10', 4, 'gen-10-4'), 'BSB')).toBe('The BSB beside this follows the other reading here.')
    // The BSB agrees with most translations, follows neither reading, or is not beside.
    expect(besideBsbLine(record('Genesis 4', 8, 'gen-4-8'), 'BSB')).toBeNull()
    expect(besideBsbLine(record('Genesis 2', 2, 'gen-2-2'), 'BSB')).toBeNull()
    expect(besideBsbLine(record('1 Samuel 10', 19, '1sam-10-19'), 'BSB')).toBeNull()
    expect(besideBsbLine(record('Genesis 49', 10, 'gen-49-10'), 'KJV')).toBeNull()
  })

  it('shows the line in the dialog and keeps translation choices collapsed', async () => {
    const { index, detail } = await recordDetail('Genesis 22', 13, 'gen-22-13')
    const onChoose = vi.fn()
    const { unmount } = render(<HebrewVariantDialog detail={detail} sources={index.sources} choice="variant"
      onChoose={onChoose} onClose={() => {}} besideTranslationId="BSB" />)
    const dialog = screen.getByRole('dialog')
    expect(dialog.querySelector('[data-beside-bsb-line]')).toHaveTextContent('The BSB beside this follows the Masoretic text here.')
    const choices = dialog.querySelector('details[data-translation-choices]')
    expect(choices.open).toBe(false)
    expect(within(choices).getByText('Translation choices').tagName).toBe('SUMMARY')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Masoretic text' }))
    expect(onChoose).toHaveBeenCalledWith('gen-22-13', 'masoretic')
    unmount()
    render(<HebrewVariantDialog detail={detail} sources={index.sources} choice="variant" onChoose={onChoose} onClose={() => {}} besideTranslationId="KJV" />)
    expect(screen.getByRole('dialog').querySelector('[data-beside-bsb-line]')).toBeNull()
  })
})
