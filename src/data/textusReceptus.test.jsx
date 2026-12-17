import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  NESTLE_1904, TEXTUS_RECEPTUS, greekNtSources, originalSourceForBook, readStoredGreekSource, storeGreekSource,
} from './originalLanguages'
import { loadTranslation } from './translations'
import { interactiveWordRanges, sourceVerseWords, studyWord } from '../services/wordStudy'
import ParallelBibleChapter from '../components/ParallelBibleChapter'
import Header from '../components/Header'
import WordStudyDialog from '../components/WordStudyDialog'

const read = path => JSON.parse(readFileSync(resolve(path), 'utf8'))
const files = {
  'greek-nt-tr.json': read('public/data/original-languages/greek-nt-tr.json'),
  'greek-concordance-tr.json': read('public/data/original-languages/greek-concordance-tr.json'),
  'greek-nt-n1904.json': read('public/data/original-languages/greek-nt-n1904.json'),
  'KJV.json': read('public/data/translations/KJV.json'),
  'BSB.json': read('public/data/translations/BSB.json'),
}
const chapter = (corpus, book, number) => corpus.books.find(item => item.name === book).chapters.find(item => item.number === number)
const verseText = (corpus, book, number, verse) => chapter(corpus, book, number).verses.find(item => item.number === verse).text
// Nestle 1904 spellings (and so the TR's) write the acute as oxia; compare in NFC.
const nfc = text => text.normalize('NFC')
const wordAt = (text, word, context) => interactiveWordRanges(text, [], context).find(item => nfc(item.word) === nfc(word))

let requests
beforeEach(() => {
  requests = []
  localStorage.clear()
  vi.stubGlobal('fetch', vi.fn(async url => {
    requests.push(String(url))
    const name = Object.keys(files).find(file => String(url).endsWith(`/${file}`))
    return name ? { ok: true, json: async () => files[name] } : { ok: false, status: 404 }
  }))
})
afterEach(() => vi.unstubAllGlobals())

describe('the Greek New Testament source choice', () => {
  it('defaults to Nestle 1904 and remembers a valid choice', () => {
    expect(greekNtSources.map(source => source.name)).toEqual(['Nestle 1904', 'Textus Receptus (Scrivener 1894)'])
    expect(readStoredGreekSource()).toBe(NESTLE_1904)
    storeGreekSource(TEXTUS_RECEPTUS)
    expect(localStorage.getItem('heritage-greek-nt-source')).toBe('TR1894')
    expect(readStoredGreekSource()).toBe(TEXTUS_RECEPTUS)
    localStorage.setItem('heritage-greek-nt-source', 'unknown')
    expect(readStoredGreekSource()).toBe(NESTLE_1904)
  })

  it('still works when storage is unavailable', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    try {
      expect(readStoredGreekSource()).toBe(NESTLE_1904)
      expect(() => storeGreekSource(TEXTUS_RECEPTUS)).not.toThrow()
    } finally { getItem.mockRestore(); setItem.mockRestore() }
  })

  it('names the chosen source with its licence and leaves the Old Testament alone', () => {
    expect(originalSourceForBook('John').id).toBe('N1904')
    expect(originalSourceForBook('John', TEXTUS_RECEPTUS)).toMatchObject({
      id: 'TR1894', title: 'Textus Receptus (Scrivener 1894) · Maurice A. Robinson',
      license: 'Public domain. Accents supplied from Nestle 1904 forms.',
    })
    expect(originalSourceForBook('John', TEXTUS_RECEPTUS).url).toContain('33af6e9361f8db0afd353714d05c75f44e5555b9')
    expect(originalSourceForBook('Genesis', TEXTUS_RECEPTUS).id).toBe('WLC-OSHB')
  })

  it('loads the TR file for the New Testament and caches it apart from Nestle 1904', async () => {
    const tr = await loadTranslation('ORIGINAL', 'John', { greekSource: TEXTUS_RECEPTUS })
    expect(tr.sources[0].id).toBe('TR1894')
    expect(nfc(verseText(tr, '1 John', 5, 7))).toContain(nfc('ὁ Πατὴρ ὁ λόγος καὶ τὸ Ἅγιον Πνεῦμα'))
    const n1904 = await loadTranslation('ORIGINAL', 'John')
    expect(n1904.sources[0].id).toBe('N1904')
    expect(await loadTranslation('ORIGINAL', 'Acts', { greekSource: TEXTUS_RECEPTUS })).toBe(tr)
    expect(requests.filter(url => url.endsWith('/greek-nt-tr.json'))).toHaveLength(1)
  })
})

describe('Word Study on a Textus Receptus word', () => {
  const tr = files['greek-nt-tr.json']

  it('opens the lemma through the TR concordance with every TR occurrence', async () => {
    const text = verseText(tr, '1 John', 5, 7)
    const word = wordAt(text, 'Πατὴρ', { book: '1 John', chapter: 5, verse: 7, translationId: 'ORIGINAL', greekSourceId: TEXTUS_RECEPTUS })
    const result = await studyWord(word)
    expect(result).toMatchObject({ kind: 'lemma', sourceId: 'TR1894', scope: 'Greek New Testament · Textus Receptus (Scrivener 1894)' })
    expect(result.groups.map(group => nfc(group.lemma))).toEqual([nfc('πατήρ')])
    expect(result.groups[0].strongs).toEqual(['3962'])
    const rows = result.groups[0].results
    const comma = rows.find(row => row.book === '1 John' && row.chapter === 5 && row.verse === 7)
    expect(comma.text).toBe(text)
    expect(comma.ranges.map(range => nfc(text.slice(...range)))).toEqual([nfc('Πατὴρ')])
    // TR-only verses are occurrences too; Nestle 1904 has no Acts 8:37.
    const believe = await studyWord(wordAt(verseText(tr, 'Acts', 8, 37), 'Φίλιππος', { book: 'Acts', chapter: 8, verse: 37, translationId: 'ORIGINAL', greekSourceId: TEXTUS_RECEPTUS }))
    expect(believe.groups[0].results.some(row => row.book === 'Acts' && row.verse === 37)).toBe(true)
    expect(requests.some(url => url.endsWith('/greek-concordance.json'))).toBe(false)
  })

  it('keeps the elision mark in the text and studies the elided word', async () => {
    const text = verseText(tr, 'John', 1, 3)
    expect(nfc(text)).toMatch(/^πάντα δι’ αὐτοῦ ἐγένετο/)
    const through = wordAt(text, 'δι', { book: 'John', chapter: 1, verse: 3, translationId: 'ORIGINAL', greekSourceId: TEXTUS_RECEPTUS })
    expect(text.slice(through.endOffset, through.endOffset + 1)).toBe('\u2019')
    const result = await studyWord(through)
    expect(result.groups.map(group => nfc(group.lemma))).toEqual([nfc('διά')])
    expect(nfc(verseText(tr, 'John', 1, 28))).toContain('ὅπου ἦν Ιωαννης βαπτίζων')
  })

  it('labels Strong’s numbers Nestle 1904 lacks by number', async () => {
    const text = verseText(tr, 'John', 1, 28)
    const result = await studyWord(wordAt(text, 'βηθαβαρα', { book: 'John', chapter: 1, verse: 28, translationId: 'ORIGINAL', greekSourceId: TEXTUS_RECEPTUS }))
    expect(result.groups.map(group => [group.lemma, group.strongs])).toEqual([['G962', ['962']]])
  })

  it('shows BSB wording, not Ukrainian, beside TR occurrences', async () => {
    const text = verseText(tr, '1 John', 5, 7)
    const word = wordAt(text, 'Πατὴρ', { book: '1 John', chapter: 5, verse: 7, translationId: 'ORIGINAL', greekSourceId: TEXTUS_RECEPTUS, comparisonTranslationId: 'UKRK' })
    render(<WordStudyDialog word={word} onClose={() => {}} />)
    const dialog = screen.getByRole('dialog')
    await waitFor(() => expect(within(dialog).getByLabelText('Verse wording')).toHaveValue('BSB'))
    expect(within(dialog).queryByRole('option', { name: /Ukrainian/ })).not.toBeInTheDocument()
    await waitFor(() => expect(dialog.querySelector('[data-occurrence-translation="BSB"]')).toBeTruthy())
  })

  it('offers the TR verse for an English word beside the TR', async () => {
    const english = wordAt(verseText(files['KJV.json'], '1 John', 5, 7), 'Father', { book: '1 John', chapter: 5, verse: 7, translationId: 'KJV', greekSourceId: TEXTUS_RECEPTUS })
    const words = await sourceVerseWords(english)
    expect(words.map(item => nfc(item.word))).toContain(nfc('Πατὴρ'))
    expect(words.every(item => item.translationId === 'ORIGINAL' && item.greekSourceId === 'TR1894')).toBe(true)
  })
})

describe('the Original column in Textus Receptus mode', () => {
  const kjv = files['KJV.json']
  const props = (greekSourceId, onGreekSourceChange) => ({
    bookName: 'John', primaryChapter: chapter(kjv, 'John', 1),
    secondaryChapter: chapter(greekSourceId === TEXTUS_RECEPTUS ? files['greek-nt-tr.json'] : files['greek-nt-n1904.json'], 'John', 1),
    primaryTranslationId: 'KJV', secondaryTranslationId: 'ORIGINAL', greekSourceId, onGreekSourceChange,
    hasCommentary: () => false, isBookmarked: () => false, onVerseClick: vi.fn(), onBookmarkToggle: vi.fn(),
  })

  it('shows the source and licence, hides word links and keeps Word Study', async () => {
    const choose = vi.fn()
    const { container } = render(<ParallelBibleChapter {...props(TEXTUS_RECEPTUS, choose)} />)
    expect(container.querySelector('[data-original-source="TR1894"]')).toHaveTextContent(
      'Textus Receptus (Scrivener 1894) · Maurice A. Robinson. Public domain. Accents supplied from Nestle 1904 forms.')
    expect(screen.getByText('Word links are not available for the Textus Receptus yet.')).toBeInTheDocument()
    expect(screen.queryByLabelText('Word links')).not.toBeInTheDocument()
    expect(screen.queryByText('Greek comparison: Nestle 1904 (critical text).')).not.toBeInTheDocument()
    const group = screen.getByRole('radiogroup', { name: 'Greek New Testament text' })
    expect(within(group).getByRole('radio', { name: 'Textus Receptus (Scrivener 1894)' })).toBeChecked()
    fireEvent.click(within(group).getByRole('radio', { name: 'Nestle 1904' }))
    expect(choose).toHaveBeenCalledWith('N1904')
    // No word-link mappings are requested for the TR.
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(requests.some(url => url.includes('-word-links/'))).toBe(false)
    expect(container.querySelector('[data-word-pattern]')).toBeNull()

    const logos = [...container.querySelectorAll('[data-translation="ORIGINAL"] [data-word-link]')].find(node => nfc(node.textContent) === nfc('Λόγος'))
    fireEvent.click(logos)
    expect(screen.getByRole('region', { name: 'Selected word match' })).toHaveTextContent(`“${logos.textContent}”: word links are not available for the Textus Receptus yet.`)
    fireEvent.click(screen.getByRole('button', { name: 'Study word' }))
    const dialog = await screen.findByRole('dialog', { name: `Word study: ${logos.textContent}` })
    await waitFor(() => expect(dialog).toHaveTextContent('Greek New Testament · Textus Receptus (Scrivener 1894)'))
    await waitFor(() => expect(dialog).toHaveTextContent('Greek shown: Textus Receptus (Scrivener 1894), accents supplied from Nestle 1904 forms.'))
    expect(dialog).toHaveTextContent('G3056')
    await waitFor(() => expect(dialog).toHaveTextContent('Greek · TR 1894'))
    expect(dialog.querySelector('select')).toHaveValue('KJV')
  })

  it('keeps Nestle 1904 and its word links as the default', () => {
    const choose = vi.fn()
    const { container } = render(<ParallelBibleChapter {...props(NESTLE_1904, choose)} />)
    expect(container.querySelector('[data-original-source="N1904"]')).toHaveTextContent('Nestle 1904 · Biblical Humanities. Greek text: public domain. Morphology: CC0.')
    expect(screen.getByLabelText('Word links')).toBeInTheDocument()
    expect(screen.queryByText('Word links are not available for the Textus Receptus yet.')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('radio', { name: 'Textus Receptus (Scrivener 1894)' }))
    expect(choose).toHaveBeenCalledWith('TR1894')
  })
})

it('offers the New Testament Greek text in the parallel selector', () => {
  const choose = vi.fn()
  render(<Header translationId="KJV" onTranslationChange={() => {}} parallelSecondaryId="ORIGINAL" greekSourceId="N1904"
    onGreekSourceChange={choose} onParallelEnable={() => {}} onParallelDisable={() => {}} />)
  fireEvent.click(screen.getByTitle('Enable parallel mode'))
  const fieldset = screen.getByRole('group', { name: 'New Testament Greek text' })
  expect(within(fieldset).getByRole('radio', { name: 'Nestle 1904 (default, with word links)' })).toBeChecked()
  fireEvent.click(within(fieldset).getByRole('radio', { name: 'Textus Receptus (Scrivener 1894)' }))
  expect(choose).toHaveBeenCalledWith('TR1894')
  // The picker lists starred translations and the original languages, then All translations.
  expect(screen.getByRole('button', { name: /Original languages/ })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /All translations/ })).toBeInTheDocument()
})
