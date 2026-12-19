import { readFileSync } from 'node:fs'
import { beforeAll, describe, expect, it } from 'vitest'
import { buildUht } from '../../scripts/uht/build-core.mjs'
import { revisions } from '../../scripts/uht/revisions.mjs'
import { applyEdits, replacementEdits, startAlignment } from '../utils/textAlignment'
import { expandCompactWordLinks, verseWordLinks } from '../data/originalLanguages'
import { textualAdditionRanges } from '../data/textualAdditions'
import { withPsalmSuperscriptionVerse } from '../utils/psalmSuperscriptions'
import { savedSegmentInText, toStoredSelection } from '../utils/textSelection'
import { projectPsalmTitleLinks } from './psalmTitleLinks'
import { registerUhtText, uhtWordLinks } from './uhtText'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const ukrk = read('public/data/translations/UKRK.json')
const greek = read('public/data/original-languages/greek-nt-n1904.json')

// Revision 1 keeps every offset, so the installed UHT cannot show that later
// revisions keep things lined up. This test-only revision changes lengths the
// way the planned spelling revisions will: it joins the separate reflexive
// ся, adds the apostrophe after a labial (імя → імʼя), shortens a word in
// Psalm titles (зложив → склав) and adds a word to one verse.
const lengthChanging = {
  number: 2,
  edits: (text, ref) => [
    ...(ref === 'Matthew 6:9' ? [[text.length, text.length, ' Амінь.']] : []),
    ...replacementEdits(text, / ся(?![\p{L}\p{M}])/gu, () => 'ся'),
    ...replacementEdits(text, /(?<=[аеиіоуяюєї])[бпвмф](?=[яюєї])/gu, match => match[0] + 'ʼ'),
    ...replacementEdits(text, /зложив/gu, () => 'склав'),
  ],
}
const allRevisions = [...revisions, lengthChanging]
const respell = text => allRevisions.reduce((state, revision) => applyEdits(state, revision.edits(state.text)), startAlignment(text)).text

let uht
beforeAll(() => {
  uht = buildUht({
    ukrk,
    additions: read('src/data/ukrkTextAdditions.json'),
    marks: read('src/data/disputedPassageMarks.json').UKRK,
    titles: read('src/data/psalm-superscriptions-localized.json').UKRK,
    revisions: allRevisions,
  })
  registerUhtText(uht)
})

const chapterOf = (data, book, number) => data.books.find(row => row.name === book).chapters.find(row => row.number === number)
const verseOf = (data, book, chapter, verse) => chapterOf(data, book, chapter)?.verses.find(row => row.number === verse)?.text

describe('UHT revisions that change lengths', () => {
  it('build the revised text with an alignment for every changed verse', () => {
    expect(verseOf(uht, 'Matthew', 6, 9)).toBe('Тим же то моліться ось як: Отче наш, що на небі! Нехай святиться імʼя твоє. Амінь.')
    expect(uht.alignment['Matthew 6:9'].length).toBeGreaterThan(0)
    expect(Object.keys(uht.alignment).length).toBeGreaterThan(1000)
    expect(uht.revisions[2].verses).toBe(Object.keys(uht.alignment).length)
  })

  it('move every UKRK New Testament word link onto the revised words', () => {
    let checked = 0, moved = 0
    for (const book of ['Jude', 'Philemon', 'John']) {
      const links = read(`public/data/original-languages/ukrk-word-links/${book.toLowerCase()}.json`)
      const shown = uhtWordLinks(links)
      expect(shown.targetId).toBe('UHT')
      for (const [ref, entry] of Object.entries(links.verses)) {
        const [chapter, verse] = ref.split(':').map(Number)
        const source = verseOf(greek, book, chapter, verse)
        if (source == null) continue
        const base = verseWordLinks(links, chapter, verse, source, verseOf(ukrk, book, chapter, verse))
        if (!base) continue
        const text = verseOf(uht, book, chapter, verse)
        expect(verseWordLinks(shown, chapter, verse, source, text), `${book} ${ref}`).not.toBeNull()
        if (uht.alignment[`${book} ${ref}`]) moved++
        entry.groups.forEach((group, index) => {
          const before = (group.targetRanges || [group.target]).map(range => entry.targetText.slice(...range))
          const after = (shown.verses[ref].groups[index].targetRanges || [shown.verses[ref].groups[index].target]).map(range => text.slice(...range))
          expect(after, `${book} ${ref} group ${index}`).toEqual(before.map(respell))
        })
        checked++
      }
    }
    expect(checked).toBeGreaterThan(900)
    expect(moved).toBeGreaterThan(30)
  })

  it('keep a Psalm title and the rest of its verse lined up, with their links', () => {
    const title = uht.psalmTitles[3]
    expect(title.text).toBe('Сю псальму склав Давид, як втікав перед своїм сином Авесаломом.')
    const rows = withPsalmSuperscriptionVerse(chapterOf(uht, 'Psalms', 3), 'Psalms', 'UHT').verses
    expect(rows[0]).toMatchObject({ number: 0, text: title.text })
    expect(rows[1].text.startsWith('Господи!')).toBe(true)

    const ukrkLinks = expandCompactWordLinks(read('public/data/original-languages/ukrk-ot-word-links/psalms.json'))
    const before = projectPsalmTitleLinks(ukrkLinks, 'UKRK').verses
    const after = projectPsalmTitleLinks(uhtWordLinks(ukrkLinks), 'UHT').verses
    expect(after['3:0'].targetText).toBe(rows[0].text)
    expect(after['3:1'].targetText).toBe(rows[1].text)
    for (const ref of ['3:0', '3:1']) {
      const slices = (verses, entry) => verses[ref].groups.map(group => entry.slice(...group.target))
      expect(slices(after, after[ref].targetText), ref).toEqual(slices(before, before[ref].targetText).map(respell))
    }
  })

  it('keep saved highlights on their words, in both UKRK and UHT', () => {
    const ukrkText = verseOf(ukrk, 'Matthew', 6, 9), uhtText = verseOf(uht, 'Matthew', 6, 9)
    const at = (text, word) => [text.indexOf(word), text.indexOf(word) + word.length]
    const segment = (translationId, text, word) => {
      const [startOffset, endOffset] = at(text, word)
      return { book: 'Matthew', chapter: 6, verse: 9, translationId, startOffset, endOffset, selectedText: word }
    }
    // Saved in UKRK, read in UHT.
    expect(savedSegmentInText(segment('UKRK', ukrkText, 'імя'), 'UHT', uhtText)).toMatchObject({ selectedText: 'імʼя' })
    // Saved in UHT: stored in UKRK's offsets and shown on the same words in both.
    const selection = { segments: [segment('UHT', uhtText, 'святиться імʼя')], translationId: 'UHT' }
    const [stored] = toStoredSelection(selection).segments
    expect(ukrkText.slice(stored.startOffset, stored.endOffset)).toBe('святить ся імя')
    expect(savedSegmentInText(stored, 'UHT', uhtText).selectedText).toBe('святиться імʼя')
    expect(savedSegmentInText(stored, 'UKRK', ukrkText).startOffset).toBe(stored.startOffset)
    // An inserted apostrophe goes with its letter, so it keeps UKRK offsets.
    const [apostrophe] = toStoredSelection({ segments: [segment('UHT', uhtText, 'ʼ')] }).segments
    expect(ukrkText.slice(apostrophe.startOffset, apostrophe.endOffset)).toBe('м')
    // A word only UHT has: no UKRK offsets, so it stays with UHT's text.
    const [added] = toStoredSelection({ segments: [segment('UHT', uhtText, 'Амінь')] }).segments
    expect(added.uhtOffsets).toBe(true)
    expect(savedSegmentInText(added, 'UKRK', ukrkText)).toBeNull()
    expect(savedSegmentInText(added, 'UHT', uhtText).selectedText).toBe('Амінь')
  })

  it('keep a highlight in a Psalm title row and the row after it', () => {
    const rows = withPsalmSuperscriptionVerse(chapterOf(uht, 'Psalms', 3), 'Psalms', 'UHT').verses
    const ukrkRows = withPsalmSuperscriptionVerse(chapterOf(ukrk, 'Psalms', 3), 'Psalms', 'UKRK').verses
    const highlight = (verse, text, word) => ({ book: 'Psalms', chapter: 3, verse, translationId: 'UKRK',
      startOffset: text.indexOf(word), endOffset: text.indexOf(word) + word.length, selectedText: word })
    expect(savedSegmentInText(highlight(0, ukrkRows[0].text, 'Давид'), 'UHT', rows[0].text).selectedText).toBe('Давид')
    expect(savedSegmentInText(highlight(1, ukrkRows[1].text, 'Господи'), 'UHT', rows[1].text).selectedText).toBe('Господи')
  })

  it('carry the [[ ]] marks onto the revised words', () => {
    let moved = 0
    for (const [ref, entry] of Object.entries(read('src/data/ukrkTextAdditions.json'))) {
      const marks = uht.textAdditions[ref]
      if (!marks || !uht.alignment[ref]) continue
      expect(marks.ranges.map(([start, end]) => marks.text.slice(start, end))).toEqual(entry.ranges.map(([start, end]) => respell(entry.text.slice(start, end))))
      moved++
    }
    expect(moved).toBeGreaterThan(20)
    const [book, chapter, verse] = ['Matthew', 6, 13]
    expect(textualAdditionRanges('UHT', book, chapter, verse, verseOf(uht, book, chapter, verse)).length).toBeGreaterThan(0)
  })
})
