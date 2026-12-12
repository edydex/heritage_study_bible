import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import test from 'node:test'
import { exportVerses } from '../scripts/export-verses.mjs'
const { withPsalmSuperscriptionVerse } = await import('../src/utils/psalmSuperscriptions.js')

const read = path => JSON.parse(readFileSync(new URL(`../public/data/${path}`, import.meta.url)))
const bible = read('translations/BES.json')
const layout = read('verse-layout/BES.json')

test('BES references match the Western grid and all book files match the reader', () => {
  const index = read('translations/BES/index.json')
  const kjv = read('translations/KJV.json')
  const grid = book => book.chapters.map(ch => [ch.number, ch.verses.map(verse => verse.number)])
  assert.equal(bible.books.length, 66)
  assert.equal(index.books.length, 66)
  let count = 0
  const gaps = []
  for (const [i, book] of bible.books.entries()) {
    assert.equal(book.name, kjv.books[i].name)
    assert.deepEqual(grid(book), grid(kjv.books[i]))
    assert.deepEqual(read('translations/BES/' + index.books[i].file), book)
    for (const chapter of book.chapters) for (const verse of chapter.verses) {
      count++
      assert.doesNotMatch(verse.text, /\\|strong=|\|/)
      if (!/\p{L}/u.test(verse.text)) gaps.push([book.name, chapter.number, verse.number, verse.text])
    }
  }
  assert.equal(count, 31102)
  assert.deepEqual(gaps, [['1 Samuel', 13, 1, '***']])
  assert.equal(createHash('sha256').update(readFileSync('scripts/bible-sources/spabes_usfm.zip')).digest('hex'),
    layout.source.archiveSha256)
})

test('BES Psalm headings appear once in verse zero and preserve the complete printed wording', () => {
  let count = 0
  for (const chapter of bible.books.find(book => book.name === 'Psalms').chapters) {
    const display = withPsalmSuperscriptionVerse(chapter, 'Psalms', 'BES')
    if (display.verses[0].number !== 0) continue
    count++
    const [title, body] = display.verses
    assert.equal(title.isSuperscription, true)
    assert.equal(body.number, 1)
    assert.equal(title.text + ' ' + body.text, chapter.verses[0].text)
    assert.deepEqual(withPsalmSuperscriptionVerse(display, 'Psalms', 'BES'), display)
  }
  assert.equal(count, 116)
})

test('BES preserves source layout apart from selectable or exportable text', () => {
  const rows = Object.values(layout.verses)
  assert.equal(rows.filter(row => row.breakBefore).length, 21620)
  assert.equal(rows.filter(row => row.poetry).length, 4486)
  assert.equal(layout.verses['Psalms.119.1'].label, 'ALEPH')
  const song = bible.books.find(book => book.name === 'Song of Solomon').chapters[0].verses[3]
  const [line] = layout.verses['Song of Solomon.1.4'].lines
  assert.equal(line.label, 'Coro')
  assert.ok(song.text.slice(line.offset).startsWith('Nos alegraremos'))
  assert.doesNotMatch(song.text, /Coro/)
})

test('BES is shareable by name and the source gap is never exported as Scripture', () => {
  const data = exportVerses(['Psalms 23:0-1', '1 Samuel 13:1-2'], ['BES'])
  assert.equal(data.translations.BES.language, 'es')
  assert.match(data.translations.BES.credit, /Irma Flores/)
  const psalm = data.passages['Psalms 23:0–1'].texts.BES
  assert.equal(psalm.verses[0].text, 'Salmo de David.')
  assert.match(psalm.verses[1].text, /^El Señor es mi pastor/)
  assert.ok(psalm.url.endsWith('?t=BES'))
  const samuel = data.passages['1 Samuel 13:1–2'].texts.BES
  assert.deepEqual(samuel.missing, ['13:1'])
  assert.equal(samuel.verses.length, 1)
  assert.equal(samuel.verses[0].verse, 2)
})
