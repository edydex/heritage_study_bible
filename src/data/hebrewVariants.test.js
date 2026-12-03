import { describe, expect, it } from 'vitest'
import { hebrewVariantVerseView, indexHebrewVariantData, loadHebrewVariantIndex } from './hebrewVariants'
import anchors from './hebrewVariantAnchors.json'

describe('Hebrew variants in the reader', () => {
  it('adds the preferred reading at the actual OSHB anchor and restores the Masoretic view', async () => {
    const index = await loadHebrewVariantIndex()
    const entries = index.chapters.get('Genesis 4').get(8)
    const source = 'וַיֹּ֥אמֶר קַ֖יִן אֶל־הֶ֣בֶל אָחִ֑יו וַֽיְהִי֙'
    const view = hebrewVariantVerseView(entries, {}, source)
    expect(view.inserts.map(({ type, offset }) => [type, offset])).toEqual([
      ['marker', anchors['01QTj'].end], ['reading', anchors['01QTj'].end],
    ])
    expect(view.inserts[1].detail.variant.text).toBe('נלכה השדה')
    expect(view.concealedRanges).toEqual([])
    expect(hebrewVariantVerseView(entries, { 'gen-4-8': 'masoretic' }, source).inserts.map(entry => entry.type)).toEqual(['marker'])
    const greek = entries[0].detail.record.readings.find(reading => reading.witness === 'G')
    expect(greek.text).toBeNull()
    expect(greek.gloss).toBeTruthy()
  })

  it('keeps Isaiah 53:11 and note-only verses on the Masoretic text', async () => {
    const index = await loadHebrewVariantIndex()
    const [isaiah] = index.chapters.get('Isaiah 53').get(11)
    expect(isaiah).toMatchObject({ type: 'marker', detail: { record: { ref: 'Isaiah 53:11' }, variant: null } })
    expect(isaiah.detail.record.readings.find(reading => reading.witness === 'Q')).toMatchObject({
      gloss: 'light', license: 'CC BY-NC 4.0',
    })
    const entries = index.chapters.get('Genesis 5').get(22)
    expect(hebrewVariantVerseView(entries, {}, 'טקסט').inserts).toEqual([
      expect.objectContaining({ type: 'note', offset: 4, detail: expect.objectContaining({ noteOnly: true }) }),
    ])
  })

  it('conceals an exact omission and leaves the remaining original offsets alone', async () => {
    const index = await loadHebrewVariantIndex()
    const entries = index.chapters.get('Deuteronomy 33').get(28)
    const { start, end } = anchors['05hZ5']
    const view = hebrewVariantVerseView(entries, {}, ' '.repeat(end + 1))
    expect(view.concealedRanges).toContainEqual([start, end])
    expect(view.inserts).toContainEqual(expect.objectContaining({
      type: 'reading', offset: end, detail: expect.objectContaining({ variant: expect.objectContaining({ lacks: true }) }),
    }))
  })

  it('keeps a missing anchor off the verse text and still exposes its record at the verse end', () => {
    const index = indexHebrewVariantData({
      sources: {}, noted: [], variants: [{
        id: 'example', kind: 'addition', ref: 'Genesis 4:8', wordIds: [], afterWordId: 'missing',
        preferred: { reading: 'variant', witnesses: [{ witness: 'G', sigla: 'LXX' }] },
        readings: [{ witness: 'G', sigla: 'LXX', text: 'λόγος' }],
      }],
    }, {})
    const view = hebrewVariantVerseView(index.chapters.get('Genesis 4').get(8), {}, 'אָב')
    expect(view.inserts).toEqual([expect.objectContaining({
      type: 'marker', offset: 3, detail: expect.objectContaining({ anchored: false }),
    })])
    expect(view.concealedRanges).toEqual([])
  })
})
