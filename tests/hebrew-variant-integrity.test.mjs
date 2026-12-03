import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { readerVariantData } from '../scripts/reader-hebrew-variants.mjs'

const root = new URL('../', import.meta.url)
const read = path => JSON.parse(readFileSync(new URL(path, root), 'utf8'))
const reviewed = read('scripts/original-languages/hebrew-variants.json')
const noted = read('scripts/original-languages/hebrew-variants-noted.json')
const anchors = read('src/data/hebrewVariantAnchors.json')
const concordance = read('public/data/original-languages/hebrew-concordance.json')
const bsb = read('public/data/translations/BSB.json')
const bsbBooks = new Map(bsb.books.map(book => [
  book.name,
  new Map(book.chapters.flatMap(chapter => chapter.verses.map(verse => [
    `${chapter.number}:${verse.number}`, verse.text,
  ]))),
]))
const voteEditions = ['ESV', 'NIV', 'NRSVUE', 'CSB', 'NET']
const voteGroups = ['followedBy', 'notedBy', 'neither', 'notMentionedBy']
const wordAnchorFields = ['beforeWordId', 'afterWordId']
const isText = value => typeof value === 'string' && value.trim().length > 0

function bsbSpan(ref) {
  const match = /^(.+?) (\d+):(\d+)(?:[–-](?:(\d+):)?(\d+))?$/.exec(ref)
  assert.ok(match, `Invalid BSB verse reference: ${ref}`)
  const [, name, chapter, verse, endChapter, endVerse] = match
  const book = name === 'Psalm' ? 'Psalms' : name
  const keys = [...(bsbBooks.get(book)?.keys() ?? [])]
  const first = keys.indexOf(`${chapter}:${verse}`)
  const last = keys.indexOf(`${endChapter || chapter}:${endVerse || verse}`)
  assert.ok(first >= 0 && last >= first, `Missing or reversed BSB verse reference: ${ref}`)
  return { book, verses: new Set(keys.slice(first, last + 1)) }
}

function recordIdentity(record) {
  return `${record.ref} (${record.id})`
}

function recordWordIds(record) {
  const ids = [...record.wordIds]
  for (const entry of [record, ...record.readings]) {
    for (const field of wordAnchorFields) if (entry[field]) ids.push(entry[field])
  }
  if (record.example) ids.push(record.example.firstWordId, record.example.lastWordId)
  return ids
}

function assertFits(span, wordId, label) {
  const anchor = anchors[wordId]
  assert.ok(anchor, `Missing OSHB word ID ${wordId} at ${label}`)
  assert.ok(anchor.book === span.book && span.verses.has(`${anchor.chapter}:${anchor.verse}`),
    `OSHB word ID ${wordId} is outside ${label}: ${anchor.book} ${anchor.chapter}:${anchor.verse}`)
}

test('Hebrew variant IDs and note-only verse identifiers are unique', () => {
  const ids = reviewed.variants.map(record => record.id)
  assert.ok(ids.every(isText), 'Each reviewed variant needs an ID')
  assert.equal(new Set(ids).size, ids.length)
  const noteRefs = noted.verses.map(record => record.ref)
  assert.equal(new Set(noteRefs).size, noteRefs.length)
  assert.equal(noted.counts.verses, noteRefs.length)
})

test('reviewed records, note-only markers and review exclusions reference BSB versification', () => {
  for (const record of reviewed.variants) {
    if (record.kind === 'edition') {
      assert.ok(bsbBooks.has(record.ref.replace(/ \(whole book\)$/, '')), recordIdentity(record))
      if (record.example) bsbSpan(record.example.ref)
      if (record.relatedNotes) bsbSpan(record.relatedNotes.ref)
    } else {
      bsbSpan(record.ref)
    }
  }
  for (const record of [...noted.verses, ...reviewed.dropped]) bsbSpan(record.ref)
})

test('every Hebrew variant anchor resolves to an installed word and its span follows source order', () => {
  const corpus = new Map(concordance.books.map(book => [book.name, book.verses]))
  const referencedIds = [...new Set(reviewed.variants.flatMap(recordWordIds))].sort()
  assert.deepEqual(Object.keys(anchors).sort(), referencedIds, 'Anchor sidecar must cover the current reviewed data')
  for (const [id, anchor] of Object.entries(anchors)) {
    const verse = corpus.get(anchor.book)?.[`${anchor.chapter}:${anchor.verse}`]
    assert.ok(verse?.words.some(([start, end]) => start === anchor.start && end === anchor.unitEnd),
      `Invalid installed Hebrew word offsets for ${id} at ${anchor.book} ${anchor.chapter}:${anchor.verse}`)
    assert.ok(anchor.end > anchor.start && anchor.end <= anchor.unitEnd, id)
    assert.match(verse.text.slice(anchor.end, anchor.unitEnd), /^[־׀׃׆]*$/u, id)
  }
  for (const record of reviewed.variants) {
    const label = recordIdentity(record)
    if (record.kind === 'edition') {
      if (record.example) {
        const span = bsbSpan(record.example.ref)
        assertFits(span, record.example.firstWordId, label)
        assertFits(span, record.example.lastWordId, label)
        assert.ok(anchors[record.example.firstWordId].wordIndex < anchors[record.example.lastWordId].wordIndex, label)
      }
      continue
    }

    const span = bsbSpan(record.ref)
    if (record.kind === 'addition') {
      assert.equal(record.wordIds.length, 0, label)
      assertFits(span, record.beforeWordId || record.afterWordId, label)
      if (record.beforeWordId && record.afterWordId) {
        assert.equal(anchors[record.beforeWordId].wordIndex, anchors[record.afterWordId].wordIndex + 1, label)
      }
    } else {
      assert.ok(record.wordIds.length, label)
      record.wordIds.forEach((id, index) => {
        assertFits(span, id, label)
        if (index > 0) {
          assert.equal(anchors[id].wordIndex, anchors[record.wordIds[index - 1]].wordIndex + 1,
            `Nonconsecutive OSHB word IDs at ${label}`)
        }
      })
    }
    for (const reading of record.readings) {
      const insertion = reading.beforeWordId || reading.afterWordId
      if (insertion) assertFits(span, insertion, `${label}, ${reading.sigla}`)
      if (reading.beforeWordId && reading.afterWordId) {
        assert.equal(anchors[reading.beforeWordId].wordIndex, anchors[reading.afterWordId].wordIndex + 1, label)
      }
    }
  }
})

test('Hebrew preferred readings reflect the five translation votes and real witnesses', () => {
  for (const record of reviewed.variants) {
    const label = recordIdentity(record)
    if (record.kind === 'edition') {
      assert.equal(record.preferred, null, label)
      continue
    }
    const votes = Object.fromEntries(voteGroups.map(group => [
      group, (record[group] || []).map(entry => entry.translation).filter(id => voteEditions.includes(id)),
    ]))
    assert.deepEqual(voteGroups.flatMap(group => votes[group]).sort(), [...voteEditions].sort(), label)

    const variantInText = votes.followedBy.length
    const expected = variantInText >= 3 ? 'variant' : 'masoretic'
    assert.equal(record.preferred.reading, expected, label)
    const { count } = record.preferred
    assert.equal(count.variantInText, variantInText, label)
    assert.equal(count.masoreticInText, votes.notedBy.length + votes.notMentionedBy.length, label)
    assert.equal(count.neither, votes.neither.length, label)
    assert.equal(count.of, voteEditions.length, label)
    assert.deepEqual([...count.variantTranslations].sort(), [...votes.followedBy].sort(), label)

    if (expected === 'variant') {
      assert.ok(record.preferred.witnesses.length, label)
      for (const preferred of record.preferred.witnesses) {
        assert.ok(record.readings.some(reading => reading.witness === preferred.witness && reading.sigla === preferred.sigla),
          `Preferred witness ${preferred.sigla} has no reading at ${label}`)
      }
    }
  }
})

test('every recorded witness quotation declares its licence and restricted quotations stay out of browser data', () => {
  const reader = readerVariantData(reviewed, noted)
  for (const [index, record] of reviewed.variants.entries()) {
    assert.equal(reader.variants[index].id, record.id)
    for (const [readingIndex, reading] of record.readings.entries()) {
      if (reading.text === null) continue
      const label = `${recordIdentity(record)}, ${reading.sigla}`
      assert.ok(isText(reading.text), `Invalid quotation at ${label}`)
      assert.ok(isText(reading.license), `Quotation lacks licence at ${label}`)
      const display = reader.variants[index].readings[readingIndex]
      if (['CC BY-NC 4.0', 'CC BY-SA 4.0'].includes(reading.license)) {
        assert.equal(display.text, reading.text, label)
        assert.equal(display.license, reading.license, label)
      } else {
        assert.equal(display.text, null, `Restricted quotation present in browser data at ${label}`)
        assert.equal(display.gloss, reading.gloss, label)
        assert.ok(isText(display.textNote), label)
        assert.ok(!JSON.stringify(reader.variants[index]).includes(reading.text),
          `Restricted quotation also appears in a reader note at ${label}`)
      }
    }
  }
})

test('Berean Standard Bible footnotes refer to existing verses or Psalm titles and their offsets fit the text', () => {
  const path = 'public/data/translations/BSB-footnotes/'
  const files = readdirSync(new URL(path, root)).filter(file => file.endsWith('.json'))
  assert.equal(files.length, bsb.books.length)
  const seenBooks = new Set()
  for (const file of files) {
    const data = read(path + file)
    const book = bsb.books.find(book => book.name === data.book)
    assert.ok(book && !seenBooks.has(book.name), `Invalid or repeated BSB footnotes book: ${data.book}`)
    seenBooks.add(book.name)
    for (const note of data.notes) {
      const label = `${data.book} ${note.chapter}:${note.verse}`
      if (note.inTitle) {
        assert.equal(book.name, 'Psalms', label)
        assert.equal(note.verse, 0, label)
        assert.equal(note.offset, null, label)
        assert.ok(book.chapters.some(chapter => chapter.number === note.chapter), label)
      } else {
        const text = bsbBooks.get(book.name).get(`${note.chapter}:${note.verse}`)
        assert.ok(isText(text), `Missing BSB verse for footnote at ${label}`)
        assert.ok(note.offset === null || (Number.isInteger(note.offset) && note.offset >= 0 && note.offset <= text.length),
          `Invalid BSB footnote offset ${note.offset} at ${label}`)
      }
    }
  }
})
