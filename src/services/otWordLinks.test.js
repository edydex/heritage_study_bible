import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { chapterWordAnchors, withoutHiddenSourceWords } from './parallelWordAnchors'
import { hebrewLemmaIds, interactiveWordRanges } from './wordStudy'
import { expandCompactWordLinks, loadHebrewWordLinks } from '../data/originalLanguages'
import concordance from '../../public/data/original-languages/hebrew-concordance.json'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const hebrewBook = name => read(`public/data/original-languages/hebrew/${name.toLowerCase().replaceAll(' ', '-')}.json`).books[0]
const bsbBook = name => read('public/data/translations/BSB.json').books.find(book => book.name === name)
const compact = name => read(`public/data/original-languages/bsb-ot-word-links/${name.toLowerCase().replaceAll(' ', '-')}.json`)
const links = name => expandCompactWordLinks(compact(name))
// Every Old Testament chapter is reviewed now; the draft (publisher-table) form is
// tested on a saved draft of Ezekiel 1-4.
const draftEzekiel = () => read('scripts/original-languages/test-data/bsb-ot-ezekiel-1-4-draft.json')

function chapter(name, number, data = links(name)) {
  const sourceBook = hebrewBook(name), primaryBook = bsbBook(name)
  return { sourceBook, primaryBook, result: chapterWordAnchors({ primaryData: data, secondaryData: null, primaryBook, secondaryBook: sourceBook, sourceBook, chapter: number, sourceLanguage: 'Hebrew' }) }
}
const phrase = (text, link) => text.slice(link.startOffset, link.endOffset)

describe('Old Testament BSB draft links in the parallel reader', () => {
  it('keeps each word of a maqqef-joined Hebrew unit with its own BSB phrase (Jonah 1:1)', () => {
    const { result, primaryBook, sourceBook } = chapter('Jonah', 1)
    expect(result.invalidReferences).toEqual([])
    const english = primaryBook.chapters[0].verses[0].text, hebrew = sourceBook.chapters[0].verses[0].text
    const targets = result.primary.get('1:1')
    const byPhrase = new Map()
    for (const link of targets) byPhrase.set(link.id, [...(byPhrase.get(link.id) || []), phrase(english, link)])
    // The opening "Now" belongs to וַיְהִי (a logged connective repair).
    expect([...byPhrase.values()]).toContainEqual(['Now', 'came'])
    expect([...byPhrase.values()]).toContainEqual(['the word'])
    expect([...byPhrase.values()]).toContainEqual(['of the LORD'])
    // Written unit 2 is דְּבַר־יְהוָ֔ה; take both words from the installed text.
    const unit = hebrew.split(' ')[1], maqqef = unit.indexOf('־') + 1
    const [wordText, lordText] = [unit.slice(0, maqqef), unit.slice(maqqef)]
    const word = result.secondary.get('1:1').find(link => phrase(hebrew, link) === wordText)
    const lord = result.secondary.get('1:1').find(link => phrase(hebrew, link) === lordText)
    expect(word.id).not.toBe(lord.id)
    expect(word.label).toBe(`${wordText} ↔ the word`)
    expect(lord.label).toBe(`${lordText} ↔ of the LORD`)
    // Tapping the Hebrew word before the maqqef selects only its own link.
    const tapped = interactiveWordRanges(hebrew, result.secondary.get('1:1'), { book: 'Jonah', chapter: 1, verse: 1, translationId: 'ORIGINAL' })
      .find(item => item.word === wordText.slice(0, -1))
    expect(tapped).toMatchObject({ paired: true, id: word.id })
  })

  it('leaves the object marker and Psalm title words uncolored', () => {
    const genesis = chapter('Genesis', 1)
    const hebrew = genesis.sourceBook.chapters[0].verses[0].text
    const colored = genesis.result.secondary.get('1:1').map(link => phrase(hebrew, link))
    const [, created, , objectMarker] = hebrew.split(' ')
    expect(colored).toContain(created)
    expect(colored).not.toContain(objectMarker)
    const psalm = chapter('Psalms', 23)
    const psalmHebrew = psalm.sourceBook.chapters[22].verses[0].text
    const psalmColored = psalm.result.secondary.get('23:1').map(link => phrase(psalmHebrew, link))
    expect(psalmColored).not.toContain(psalmHebrew.split(' ')[0])
    expect(psalmColored.length).toBeGreaterThanOrEqual(4)
  })

  it('drops links into Masoretic words hidden behind a preferred reading, and only those', () => {
    const data = links('Genesis')
    const entry = data.verses['22:13']
    // The Samaritan reading replaces the Masoretic word the BSB renders "behind".
    const behind = entry.groups.find(group => entry.targetText.slice(...group.target) === 'behind')
    const hidden = new Map([['22:13', [behind.source]]])
    const filtered = withoutHiddenSourceWords(data, hidden)
    expect(filtered).not.toBe(data)
    expect(data.verses['22:13'].groups.length - filtered.verses['22:13'].groups.length).toBe(1)
    expect(filtered.verses['22:13'].groups.some(group => entry.targetText.slice(...group.target) === 'behind')).toBe(false)
    expect(filtered.verses['22:12']).toBe(data.verses['22:12'])
    expect(withoutHiddenSourceWords(data, new Map())).toBe(data)
    expect(withoutHiddenSourceWords(data, null)).toBe(data)
    const shown = chapter('Genesis', 22, filtered).result
    expect(shown.primary.get('22:13').some(link => phrase(entry.targetText, link) === 'behind')).toBe(false)
    expect(chapter('Genesis', 22).result.primary.get('22:13').some(link => phrase(entry.targetText, link) === 'behind')).toBe(true)
  })

  it('studies the linked Hebrew lemma from a BSB word', () => {
    const { result, primaryBook } = chapter('Genesis', 1)
    const english = primaryBook.chapters[0].verses[0].text
    const created = interactiveWordRanges(english, result.primary.get('1:1'), {
      book: 'Genesis', chapter: 1, verse: 1, translationId: 'BSB', lookupLinks: result.lookupPrimary.get('1:1'),
    }).find(word => word.word === 'created')
    expect(created.paired).toBe(true)
    const ids = hebrewLemmaIds(concordance, created)
    expect(ids.map(id => concordance.lemmas[id].sourceLemma)).toEqual(['1254 a'])
    expect(hebrewLemmaIds(concordance, { ...created, studySourceAnchors: [{ ...created.studySourceAnchors[0], text: 'changed' }] })).toEqual([])
  })
})

describe('compact Old Testament link files', () => {
  it('derive ids, anchors and the default method, and keep explicit values', () => {
    const data = {
      groupDefaults: { method: 'publisher-table-draft' },
      verses: { '1:4': { sourceText: 'אב גד הו', targetText: 'x y', groups: [
        { source: [0, 2], target: [0, 1] },
        { source: [3, 5], sourceRanges: [[3, 5], [6, 8]], target: [2, 3], method: 'publisher-table-draft+folded' },
      ] } },
    }
    const [plain, folded] = expandCompactWordLinks(data).verses['1:4'].groups
    expect(plain).toEqual({ id: 0, method: 'publisher-table-draft', source: [0, 2], target: [0, 1],
      sourceAnchors: [{ chapter: 1, verse: 4, startOffset: 0, endOffset: 2, text: 'אב' }] })
    expect(folded.id).toBe(1)
    expect(folded.method).toBe('publisher-table-draft+folded')
    expect(folded.sourceAnchors.map(anchor => anchor.text)).toEqual(['גד', 'הו'])
    // New Testament files carry explicit anchors and ids; they pass through unchanged.
    const nt = read('public/data/original-languages/bsb-word-links/philemon.json')
    const group = nt.verses['1:1'].groups[0]
    expect(expandCompactWordLinks(nt).verses['1:1'].groups[0]).toEqual(group)
  })

  it('anchor the ranges of a shifted verse in the source verse it names', () => {
    // UKRK Jonah 2:1 is the Hebrew display's 1:17.
    const data = { verses: { '2:1': { sourceReference: { chapter: 1, verse: 17 }, sourceText: 'אב גד', targetText: 'x', groups: [{ source: [3, 5], target: [0, 1] }] } } }
    expect(expandCompactWordLinks(data).verses['2:1'].groups[0].sourceAnchors).toEqual([{ chapter: 1, verse: 17, startOffset: 3, endOffset: 5, text: 'גד' }])
  })

  it('cover a folded word with the phrase that carries it (Ezekiel 4:3, the saved draft)', () => {
    // In the publisher table בֵּינְךָ … וּבֵין are one row, "between yourself".
    const { result, sourceBook } = chapter('Ezekiel', 4, expandCompactWordLinks(draftEzekiel()))
    const hebrew = sourceBook.chapters[3].verses[2].text
    const words = hebrew.split(' ')
    const between = result.secondary.get('4:3').filter(link => [words[8], words[9]].includes(phrase(hebrew, link)))
    expect(between).toHaveLength(2)
    expect(new Set(between.map(link => link.id)).size).toBe(1)
    expect(between[0].label.endsWith('↔ between yourself')).toBe(true)
  })
})

describe('loading Old Testament link files', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('accepts the pinned Hebrew edition and rejects a different source', async () => {
    const data = draftEzekiel()
    vi.stubGlobal('fetch', vi.fn(async url => ({ ok: true, json: async () => (String(url).endsWith('ezekiel.json') ? data : { ...data, book: 'Daniel', provenance: { ...data.provenance, hebrewRevision: 'other' } }) })))
    const loaded = await loadHebrewWordLinks('Ezekiel')
    expect(loaded).toEqual(expandCompactWordLinks(data))
    expect(loaded.verses['2:1'].groups[0]).toMatchObject({ id: 0, method: expect.stringMatching(/^publisher-table-draft/), sourceAnchors: [{ chapter: 2, verse: 1 }] })
    expect(loaded.verses['2:1'].review).toBeUndefined()
    expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/data\/original-languages\/bsb-ot-word-links\/ezekiel\.json$/))
    await expect(loadHebrewWordLinks('Daniel')).rejects.toThrow('Word mapping source does not match.')
    await expect(loadHebrewWordLinks('Ezekiel', 'KJV')).rejects.toThrow()
    await expect(loadHebrewWordLinks('John')).rejects.toThrow()
  })

  it('reports a translation book without a file as not installed', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404 })))
    await expect(loadHebrewWordLinks('Obadiah', 'SYNO-W')).rejects.toMatchObject({ notInstalled: true })
    await expect(loadHebrewWordLinks('Obadiah', 'SYNO-W')).rejects.toMatchObject({ notInstalled: true })
    expect(fetch).toHaveBeenCalledTimes(1)
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 500 })))
    await expect(loadHebrewWordLinks('Obadiah', 'UKRK')).rejects.not.toHaveProperty('notInstalled')
  })

  it('serves the registered pilot chapter Jonah 1 as reviewed, every group explicit-assistant-verse-review', async () => {
    const data = compact('Jonah')
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => data })))
    const loaded = await loadHebrewWordLinks('Jonah')
    const verses = Object.entries(loaded.verses).filter(([ref]) => ref.startsWith('1:'))
    expect(verses).toHaveLength(17)
    for (const [ref, entry] of verses) {
      expect(entry.review, ref).toMatchObject({ completeAccounting: true, resource: 'scripts/original-languages/reviewed-bsb-ot/jonah-1.json' })
      expect(entry.groups.length, ref).toBeGreaterThan(0)
      expect(entry.groups.every(group => group.method === 'explicit-assistant-verse-review'), ref).toBe(true)
    }
    // The reader shows them: every verse resolves, and the links pair both columns.
    const { result } = chapter('Jonah', 1, loaded)
    expect(result.invalidReferences).toEqual([])
    expect(result.primary.get('1:1').length).toBeGreaterThan(0)
  })
})
