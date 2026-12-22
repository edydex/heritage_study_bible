import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { uhtRevisions } from './uhtRevisions'
import counts from './uhtRevisionCounts.json'

const verseOf = (file, book, chapter, verse) => JSON.parse(readFileSync(file, 'utf8')).books.find(row => row.name === book)
  .chapters.find(row => row.number === chapter).verses.find(row => row.number === verse).text

describe('UHT revision history', () => {
  it('is built from UKRK and the current revisions', () => {
    // Fails when UKRK, a revision or the build changes without a rebuild.
    expect(execFileSync('node', ['scripts/uht/build-uht.mjs', '--check'], { encoding: 'utf8' })).toContain('current')
  })

  it('shows each revision with the counts the build recorded', () => {
    for (const revision of uhtRevisions.filter(row => row.number > 0)) {
      expect({ words: revision.words, verses: revision.verses }).toEqual(counts[revision.number])
    }
    expect(counts[1]).toEqual({ words: 34481, verses: 19189 })
  })

  it('shows the example as UHT reads it', () => {
    const { example } = uhtRevisions.find(row => row.number === 1)
    expect(verseOf('public/data/translations/UKRK.json', 'Psalms', 23, 4)).toContain(example.before)
    expect(verseOf('public/data/translations/UHT.json', 'Psalms', 23, 4)).toContain(example.after)
  })
})
