import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { chapterWordAnchors, withoutHiddenSourceWords } from './parallelWordAnchors'
import { hebrewLemmaIds, interactiveWordRanges } from './wordStudy'
import { loadHebrewWordLinks } from '../data/originalLanguages'
import concordance from '../../public/data/original-languages/hebrew-concordance.json'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const hebrewBook = name => read(`public/data/original-languages/hebrew/${name.toLowerCase().replaceAll(' ', '-')}.json`).books[0]
const bsbBook = name => read('public/data/translations/BSB.json').books.find(book => book.name === name)
const links = name => read(`public/data/original-languages/bsb-ot-word-links/${name.toLowerCase().replaceAll(' ', '-')}.json`)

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
    expect([...byPhrase.values()]).toContainEqual(['Now the word'])
    expect([...byPhrase.values()]).toContainEqual(['of the LORD'])
    // Written unit 2 is דְּבַר־יְהוָ֔ה; take both words from the installed text.
    const unit = hebrew.split(' ')[1], maqqef = unit.indexOf('־') + 1
    const [wordText, lordText] = [unit.slice(0, maqqef), unit.slice(maqqef)]
    const word = result.secondary.get('1:1').find(link => phrase(hebrew, link) === wordText)
    const lord = result.secondary.get('1:1').find(link => phrase(hebrew, link) === lordText)
    expect(word.id).not.toBe(lord.id)
    expect(word.label).toBe(`${wordText} ↔ Now the word`)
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
    // The Samaritan reading replaces the Masoretic word the BSB renders "behind him".
    const behind = entry.groups.find(group => entry.targetText.slice(...group.target) === 'behind him')
    const hidden = new Map([['22:13', [behind.source]]])
    const filtered = withoutHiddenSourceWords(data, hidden)
    expect(filtered).not.toBe(data)
    expect(data.verses['22:13'].groups.length - filtered.verses['22:13'].groups.length).toBe(1)
    expect(filtered.verses['22:13'].groups.some(group => entry.targetText.slice(...group.target) === 'behind him')).toBe(false)
    expect(filtered.verses['22:12']).toBe(data.verses['22:12'])
    expect(withoutHiddenSourceWords(data, new Map())).toBe(data)
    expect(withoutHiddenSourceWords(data, null)).toBe(data)
    const shown = chapter('Genesis', 22, filtered).result
    expect(shown.primary.get('22:13').some(link => phrase(entry.targetText, link) === 'behind him')).toBe(false)
    expect(chapter('Genesis', 22).result.primary.get('22:13').some(link => phrase(entry.targetText, link) === 'behind him')).toBe(true)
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

describe('loading Old Testament link files', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('accepts the pinned Hebrew edition and rejects a different source', async () => {
    const data = links('Ruth')
    vi.stubGlobal('fetch', vi.fn(async url => ({ ok: true, json: async () => (String(url).endsWith('ruth.json') ? data : { ...data, book: 'Jonah', provenance: { ...data.provenance, hebrewRevision: 'other' } }) })))
    await expect(loadHebrewWordLinks('Ruth')).resolves.toBe(data)
    expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/data\/original-languages\/bsb-ot-word-links\/ruth\.json$/))
    await expect(loadHebrewWordLinks('Jonah')).rejects.toThrow('Word mapping source does not match.')
    await expect(loadHebrewWordLinks('Ruth', 'KJV')).rejects.toThrow()
    await expect(loadHebrewWordLinks('John')).rejects.toThrow()
  })
})
