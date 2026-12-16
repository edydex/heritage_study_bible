import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { expandCompactWordLinks, visibleVerseText } from '../data/originalLanguages'
import { withPsalmSuperscriptionVerse } from '../utils/psalmSuperscriptions'
import { chapterWordAnchors } from './parallelWordAnchors'
import { displayedPsalmsBook, projectPsalmTitleLinks } from './psalmTitleLinks'

const read = path => JSON.parse(readFileSync(resolve(path), 'utf8'))
// Codex's reviewed UKRK links for Psalms 3 and 60, as installed: the
// Ukrainian prints Psalm 3's title inside verse 1 and Psalm 60's as verses 1–2.
const fixture = read('scripts/original-languages/test-data/ukrk-ot-psalms-3-60.json')
const ukrk = read('public/data/translations/UKRK.json').books.find(book => book.name === 'Psalms')
const hebrew = read('public/data/original-languages/hebrew/psalms.json').books[0]
const projected = () => projectPsalmTitleLinks(expandCompactWordLinks(fixture), 'UKRK')
const shown = number => withPsalmSuperscriptionVerse(ukrk.chapters.find(chapter => chapter.number === number), 'Psalms', 'UKRK')
const phrases = entry => entry.groups.map(group => (group.targetRanges || [group.target]).map(range => entry.targetText.slice(...range)).join(' … '))

describe('Psalm titles printed inside a translation verse', () => {
  it('moves the title links to row 0 and rebases verse 1 onto the text the reader shows', () => {
    const data = projected(), chapter = shown(3)
    const title = data.verses['3:0'], body = data.verses['3:1']
    expect(title.targetText).toBe(chapter.verses.find(verse => verse.number === 0).text)
    expect(body.targetText).toBe(visibleVerseText(chapter.verses.find(verse => verse.number === 1).text))
    expect(phrases(title)).toEqual(expect.arrayContaining(['псальму', 'Давид', 'Авесаломом']))
    expect(phrases(body)).toEqual(expect.arrayContaining(['Господи']))
    expect(phrases(body)).not.toContain('Давид')
    // The title keeps the Hebrew words it was linked to: the Hebrew title.
    expect(title.groups.find(group => title.targetText.slice(...group.target) === 'Давид').sourceAnchors)
      .toEqual([expect.objectContaining({ chapter: 3, verse: 0, text: 'לְדָוִ֑ד' })])
    expect(title.review.completeAccounting).toBe(true)
  })

  it('joins a title printed as whole verses into row 0', () => {
    const data = projected(), chapter = shown(60)
    expect(data.verses['60:0'].targetText).toBe(chapter.verses[0].text)
    expect(data.verses['60:1']).toBeUndefined()
    expect(data.verses['60:2']).toBeUndefined()
    expect(phrases(data.verses['60:0'])).toEqual(expect.arrayContaining(['і Йоаб', 'Едоміїв']))
    expect(data.verses['60:3'].targetText).toBe(visibleVerseText(chapter.verses.find(verse => verse.number === 3).text))
  })

  it('links the rows the reader shows to the Hebrew title and verses', () => {
    const links = chapterWordAnchors({ primaryData: projected(), secondaryData: null, primaryBook: displayedPsalmsBook(ukrk, 'UKRK'),
      secondaryBook: hebrew, sourceBook: hebrew, chapter: 3, sourceLanguage: 'Hebrew' })
    expect(links.invalidReferences).toEqual([])
    const title = shown(3).verses[0].text
    expect(links.primary.get('3:0').map(link => title.slice(link.startOffset, link.endOffset))).toContain('Давид')
    // The Hebrew superscription is verse 0 on the Hebrew side.
    expect(links.secondary.get('3:0').map(link => link.label)).toContain('לְדָוִ֑ד ↔ Давид')
  })

  it('leaves a chapter alone when its installed text does not match the title', () => {
    const changed = structuredClone(fixture)
    changed.verses['3:1'].targetText = `X${changed.verses['3:1'].targetText}`
    const data = projectPsalmTitleLinks(expandCompactWordLinks(changed), 'UKRK')
    expect(data.verses['3:0']).toBeUndefined()
    expect(data.verses['3:1'].targetText.startsWith('XСю псальму')).toBe(true)
  })

  it('changes only Psalms, and only translations that print their own titles', () => {
    const genesis = { name: 'Genesis', chapters: [{ number: 1, verses: [{ number: 1, text: 'x' }] }] }
    expect(displayedPsalmsBook(genesis, 'UKRK')).toBe(genesis)
    const data = expandCompactWordLinks(fixture)
    expect(projectPsalmTitleLinks(data, 'BSB')).toBe(data)
    expect(projectPsalmTitleLinks({ ...data, book: 'Proverbs' }, 'UKRK').verses['3:0']).toBeUndefined()
  })
})
