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
  let verses = 0, groups = 0, reviewed = 0
  for (const [name, meta] of Object.entries(index.books)) {
    const bytes = raw(folder + meta.file), item = JSON.parse(bytes)
    assert.equal(createHash('sha256').update(bytes).digest('hex'), meta.sha256, name)
    assert.equal(item.book, name)
    assert.equal(item.sourceId, 'WLC-OSHB')
    assert.equal(item.targetId, 'BSB')
    assert.deepEqual(item.groupDefaults, { method: 'publisher-table-draft' })
    const hebrew = new Map(read(`public/data/original-languages/hebrew/${meta.file}`).books[0].chapters
      .flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
    const english = new Map(bsb.get(name).chapters.flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
    assert.equal(Object.keys(item.verses).length, meta.linkedVerses)
    assert.equal(Object.keys(item.verses).length + Object.keys(item.unavailable).length, english.size, name)
    for (const [ref, entry] of Object.entries(item.verses)) {
      assert.equal(entry.sourceText, hebrew.get(ref) ?? (entry.sourceAbsent ? '' : undefined), `${name} ${ref}`)
      assert.equal(entry.targetText, english.get(ref), `${name} ${ref}`)
      // Compact groups: no ids or same-verse anchors; the loader derives them.
      const words = new Map([...entry.sourceText.matchAll(/[^\s\u05be]+\u05be?/g)].map(match => [match.index, match.index + match[0].length]))
      const seen = new Set()
      for (const group of entry.groups) {
        assert.equal(group.id, undefined)
        assert.equal(group.sourceAnchors, undefined)
        if (entry.review) assert.equal(group.method, 'explicit-assistant-verse-review')
        else if (group.method !== undefined) assert.match(group.method, /^publisher-table-draft(\+(connective|folded|name|prefix|supplied|wish))+$/)
        for (const [start, end] of group.targetRanges || [group.target]) assert.ok(Number.isInteger(start) && start >= 0 && end > start && end <= entry.targetText.length)
        const sources = group.sourceRanges || [group.source]
        assert.deepEqual(group.source, sources[0])
        for (const [start, end] of sources) {
          assert.equal(words.get(start), end, `${name} ${ref}: a source range is one whole Hebrew word`)
          assert.ok(!seen.has(start), `${name} ${ref}: a Hebrew word belongs to one group`)
          seen.add(start)
        }
        if (!entry.review) groups++
      }
      if (entry.review) reviewed++
      verses++
    }
  }
  assert.equal(verses, Object.values(index.books).reduce((sum, meta) => sum + meta.linkedVerses, 0))
  // counts describe the publisher-table draft; reviewed chapters replace their draft verses.
  assert.equal(reviewed, index.counts.reviewedVerses)
  assert.ok(groups <= index.counts.groups)
  if (!reviewed) assert.equal(groups, index.counts.groups)
  // Nehemiah 7:68 has no installed Hebrew: reviewed, it is published with no Hebrew and no links.
  const nehemiah = read(`${folder}nehemiah.json`), absent = nehemiah.verses['7:68']
  assert.ok(nehemiah.unavailable['7:68'] || (absent?.sourceAbsent && absent.groups.length === 0 && absent.review))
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
      const hit = entry?.groups.some(group => (group.sourceRanges || [group.source]).some(([start, end]) => start < word.end && end > word.start))
      assert.ok(!hit, `${record.id} ${id}`)
      checked++
    }
  }
  assert.ok(checked > 300)
  assert.ok(index.variantPlaces.some(place => place.id === 'deut-32-8'))
})

test('registered Old Testament reviews are the ones published, unchanged since registering', () => {
  const registry = read('scripts/original-languages/bsb-ot-review-status.json')
  const index = read(`${folder}index.json`)
  const accepted = registry.resources.filter(entry => entry.status === 'accepted')
  const expected = new Map()
  for (const entry of accepted) {
    const path = `scripts/original-languages/reviewed-bsb-ot/${entry.file}`
    assert.equal(createHash('sha256').update(raw(path)).digest('hex'), entry.sha256, `${entry.file} changed after registering`)
    for (const note of [entry.authorReceipt, entry.independentPeer]) {
      assert.equal(createHash('sha256').update(raw(note.file)).digest('hex'), note.sha256, `${note.file} changed after registering`)
    }
    const resource = read(path)
    for (const ref of Object.keys(resource.verses)) expected.set(`${resource.book} ${ref}`, [path, entry.sha256])
  }
  const published = new Map()
  for (const [name, meta] of Object.entries(index.books)) {
    for (const [ref, entry] of Object.entries(read(folder + meta.file).verses)) {
      if (entry.review) published.set(`${name} ${ref}`, [entry.review.resource, entry.review.sha256])
    }
  }
  assert.deepEqual([...published].sort(), [...expected].sort())
  assert.deepEqual(index.reviewedResources.map(item => item.file).sort(), accepted.map(entry => `scripts/original-languages/reviewed-bsb-ot/${entry.file}`).sort())
})
