import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Old Testament BSB draft links: every shipped file must pin the installed
// Hebrew and BSB texts and keep valid ranges, like the New Testament files.
const root = new URL('../', import.meta.url)
const raw = path => readFileSync(new URL(path, root))
const read = path => JSON.parse(raw(path))
const folder = 'public/data/original-languages/bsb-ot-word-links/'

test('Old Testament BSB link files match the installed Hebrew and BSB verses', () => {
  const index = read(`${folder}index.json`)
  const hebrewIndex = read('public/data/original-languages/hebrew/index.json')
  const bsb = new Map(read('public/data/translations/BSB.json').books.map(book => [book.name, book]))
  assert.equal(index.sourceId, 'WLC-OSHB')
  assert.equal(index.targetId, 'BSB')
  assert.equal(index.provenance.tableSha256, 'aa2a9a0f004d015738cd1839c7c56c3be2549e0d4f4537090c2017268c223c60')
  assert.equal(index.provenance.hebrewRevision, hebrewIndex.source.revision)
  assert.deepEqual(Object.keys(index.books), hebrewIndex.books.map(book => book.name))
  let verses = 0, groups = 0
  for (const [name, meta] of Object.entries(index.books)) {
    const bytes = raw(folder + meta.file), item = JSON.parse(bytes)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), meta.sha256, name)
    assert.equal(item.book, name)
    assert.equal(item.sourceId, 'WLC-OSHB')
    assert.equal(item.targetId, 'BSB')
    const hebrew = new Map(read(`public/data/original-languages/hebrew/${meta.file}`).books[0].chapters
      .flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
    const english = new Map(bsb.get(name).chapters.flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
    assert.equal(Object.keys(item.verses).length, meta.linkedVerses)
    assert.equal(Object.keys(item.verses).length + Object.keys(item.unavailable).length, english.size, name)
    for (const [ref, entry] of Object.entries(item.verses)) {
      assert.equal(entry.sourceText, hebrew.get(ref), `${name} ${ref}`)
      assert.equal(entry.targetText, english.get(ref), `${name} ${ref}`)
      assert.equal(new Set(entry.groups.map(group => group.id)).size, entry.groups.length)
      const [chapter, verse] = ref.split(':').map(Number)
      for (const group of entry.groups) {
        assert.equal(group.method, 'publisher-table-draft')
        for (const [start, end] of group.targetRanges || [group.target]) assert.ok(Number.isInteger(start) && start >= 0 && end > start && end <= entry.targetText.length)
        for (const anchor of group.sourceAnchors) {
          assert.deepEqual([anchor.chapter, anchor.verse], [chapter, verse])
          assert.equal(entry.sourceText.slice(anchor.startOffset, anchor.endOffset), anchor.text)
          assert.ok(!/\s/.test(anchor.text))
        }
        assert.deepEqual(group.source, [group.sourceAnchors[0].startOffset, group.sourceAnchors[0].endOffset])
        groups++
      }
      verses++
    }
  }
  assert.equal(verses, index.counts.versesFullyLinked + index.counts.versesPartlyLinked)
  assert.equal(groups, index.counts.groups)
  assert.deepEqual(Object.keys(read(`${folder}nehemiah.json`).unavailable).includes('7:68'), true)
})

test('words of variant places where the BSB prints another witness are never linked', () => {
  const variants = read('scripts/original-languages/hebrew-variants.json').variants
  const anchors = read('src/data/hebrewVariantAnchors.json')
  const index = read(`${folder}index.json`)
  const files = new Map()
  const book = name => { if (!files.has(name)) files.set(name, read(folder + index.books[name].file)); return files.get(name) }
  let checked = 0
  for (const record of variants) {
    if (!record.followedBy.some(entry => entry.translation === 'BSB')) continue
    for (const id of record.wordIds) {
      const word = anchors[id]
      const entry = book(word.book).verses[`${word.chapter}:${word.verse}`]
      const hit = entry?.groups.some(group => group.sourceAnchors.some(anchor => anchor.startOffset < word.end && anchor.endOffset > word.start))
      assert.ok(!hit, `${record.id} ${id}`)
      checked++
    }
  }
  assert.ok(checked > 300)
  assert.ok(index.variantPlaces.some(place => place.id === 'deut-32-8'))
})
