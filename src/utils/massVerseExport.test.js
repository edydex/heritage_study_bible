import { describe, expect, it } from 'vitest'
import {
  buildMassExportRows,
  formatMassExportMarkdown,
  formatMassExportPlain,
  parseMassVerseInput,
} from './massVerseExport'
import { sampleBible } from '../test/fixtures/sampleBible'
import ukrainianPsalms from '../../public/data/translations/UKRK/psalms.json'
import russianPsalms from '../../public/data/translations/SYNO-W/psalms.json'
import bereanPsalms from '../../public/data/translations/BSB/psalms.json'
import russianColossians from '../../public/data/translations/SYNO-W/colossians.json'
import russianFirstThessalonians from '../../public/data/translations/SYNO-W/1-thessalonians.json'
import russianSecondThessalonians from '../../public/data/translations/SYNO-W/2-thessalonians.json'
import russianSecondTimothy from '../../public/data/translations/SYNO-W/2-timothy.json'
import russianActs from '../../public/data/translations/SYNO-W/acts.json'
import bereanActs from '../../public/data/translations/BSB/acts.json'

describe('parseMassVerseInput', () => {
  it('parses a single verse reference', () => {
    const { entries, warnings } = parseMassVerseInput('John 3:16', { bibleData: sampleBible })
    expect(warnings).toEqual([])
    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({
      book: 'John',
      startChapter: 3,
      startVerse: 16,
      endChapter: 3,
      endVerse: 16,
    })
  })

  it('parses comma-separated references', () => {
    const { entries } = parseMassVerseInput('Genesis 1:1, John 3:16', { bibleData: sampleBible })
    expect(entries).toHaveLength(2)
    expect(entries[0].book).toBe('Genesis')
    expect(entries[1].book).toBe('John')
  })

  it('accepts numbered book name prefixes without treating their numbers as shorthand verses', () => {
    const bibleData = { books: [russianColossians, russianFirstThessalonians, russianSecondThessalonians, russianSecondTimothy] }
    const { entries, warnings } = parseMassVerseInput('Col 1:13, 4:11\n1 Thes 2:12\n2 Thes 1:5\n2 Tim 4:1,18', { bibleData, translationId: 'SYNO-W' })
    expect(entries.map(entry => entry.englishRef)).toEqual([
      'Colossians 1:13', 'Colossians 4:11', '1 Thessalonians 2:12', '2 Thessalonians 1:5', '2 Timothy 4:1', '2 Timothy 4:18',
    ])
    expect(warnings).toEqual([])
    const ranges = parseMassVerseInput('1Thes2:12-13, 2 THES 1:5-6, 1 Thess 2:12, 2 Thess 1:5', { bibleData, translationId: 'SYNO-W' })
    expect(ranges.entries.map(entry => entry.englishRef)).toEqual([
      '1 Thessalonians 2:12-13', '2 Thessalonians 1:5-6', '1 Thessalonians 2:12', '2 Thessalonians 1:5',
    ])
    expect(ranges.warnings).toEqual([])
  })

  it('parses a verse range within one chapter', () => {
    const { entries } = parseMassVerseInput('Genesis 1:1-3', { bibleData: sampleBible })
    expect(entries[0].verses).toHaveLength(3)
  })

  it('returns warnings for unknown books', () => {
    const { entries, warnings } = parseMassVerseInput('NotABook 1:1', { bibleData: sampleBible })
    expect(entries).toEqual([])
    expect(warnings.length).toBeGreaterThan(0)
  })

  it('returns empty results for blank input', () => {
    expect(parseMassVerseInput('   ', { bibleData: sampleBible })).toEqual({
      entries: [],
      warnings: [],
    })
  })

  it('uses verse 0 only where the selected edition has a title', () => {
    const russian = { bibleData: { books: [russianPsalms] }, translationId: 'SYNO-W' }
    const ukrainian = { bibleData: { books: [ukrainianPsalms] }, translationId: 'UKRK' }
    expect(parseMassVerseInput('Psalms 91:0', russian).entries[0].verses).toEqual([
      { book: 'Psalms', chapter: 91, verse: 0 },
    ])
    expect(parseMassVerseInput('Psalms 98:0', ukrainian).entries).toEqual([])
  })
})

describe('mass export formatting', () => {
  const parsed = parseMassVerseInput('John 3:16', { bibleData: sampleBible })
  const rows = buildMassExportRows(parsed.entries, ['WEB'], { WEB: sampleBible })

  it('builds rows with translation cells', () => {
    expect(rows).toHaveLength(1)
    expect(rows[0].translationCells.WEB[0]).toContain('For God so loved')
    expect(rows[0].localizedLine).toContain('WEB:')
  })

  it('formats plain text export', () => {
    const plain = formatMassExportPlain(rows, ['WEB'])
    expect(plain).toContain('John 3:16')
    expect(plain).toContain('For God so loved')
  })

  it('formats markdown export', () => {
    const markdown = formatMassExportMarkdown(rows, ['WEB'])
    expect(markdown).toContain('|')
    expect(markdown).toContain('John 3:16')
  })

  it('shows each translation reference exactly once on its own line', () => {
    const bibleData = { books: [bereanActs] }
    const translations = ['BSB', 'SYNO-W']
    const parsed = parseMassVerseInput('Acts 1:3', { bibleData, translationId: 'BSB' })
    const actsRows = buildMassExportRows(parsed.entries, translations, { BSB: bibleData, 'SYNO-W': { books: [russianActs] } })
    expect(actsRows[0].localizedLine).toBe('BSB: Acts 1:3\nSYNO-W: Деяния 1:3')
    const markdown = formatMassExportMarkdown(actsRows, translations)
    expect(markdown.split('\n')[2]).toMatch(/^\| BSB: Acts 1:3<br\/>SYNO-W: Деяния 1:3 \|/)
    const plain = formatMassExportPlain(actsRows, translations)
    expect(plain.split('\n').filter(line => !line.startsWith('(3) '))).toEqual([
      'BSB: Acts 1:3', 'SYNO-W: Деяния 1:3',
    ])
  })

  it('exports aligned body references when two numbered title rows moved to verse 0', () => {
    const bibleData = { books: [ukrainianPsalms] }
    const translations = ['UKRK', 'BSB']
    const parsed = parseMassVerseInput('Psalms 60:0-4', { bibleData, translationId: 'UKRK' })
    const [row] = buildMassExportRows(parsed.entries, translations, { UKRK: bibleData, BSB: { books: [bereanPsalms] } })
    expect(row.translationCells.UKRK).toHaveLength(3)
    expect(row.translationCells.UKRK[1]).toMatch(/^\(3\) Боже, ти покинув нас/)
    expect(row.translationCells.BSB[1]).toMatch(/^\(1\) You have rejected us/)
    expect(row.localizedLine).toContain('BSB: Psalms 60:0-2')
  })
})
