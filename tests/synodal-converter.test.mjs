import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NT_BOOKS } from '../scripts/lib/synodalNtVersification.cjs'
import { buildReviewedSynodalRemap, assertSynodalRepairPreservesOt, assertSynodalRepairPreservesNt, convertVPLText,
  synodalMappingRules } from '../scripts/convert-translations.cjs'

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const nativeData = read('../public/data/translations/SYNO-W-native.json')
const canonicalTemplateData = read('../public/data/translations/LSV.json')
const installedData = read('../public/data/translations/SYNO-W.json')
const installedMaps = {
  nativeToCanonical: read('../public/data/versification/SYNO-W.native-to-canonical.json').map,
  canonicalToNative: read('../public/data/versification/SYNO-W.canonical-to-native.json').map,
}
const mappingRules = synodalMappingRules(nativeData, canonicalTemplateData)
const result = buildReviewedSynodalRemap({ nativeData, canonicalTemplateData, mappingRules,
  policy: read('../scripts/bible-sources/SYNO-W-nt-versification.json') })
const nt = new Set(NT_BOOKS)
const otBooks = data => data.books.filter(book => !nt.has(book.name))
const otMap = map => Object.fromEntries(Object.entries(map).filter(([ref]) => !nt.has(ref.split('|')[0])))
const args = { nativeData, retainedNativeData: nativeData, repairedData: result.synoWestern, installedData,
  maps: result, installedMaps }

test('the retained VPL regenerates the exact complete native Russian source before any repair', () => {
  const text = readFileSync(new URL('../scripts/bible-sources/russyn_vpl.txt', import.meta.url), 'utf8')
  assert.deepEqual(convertVPLText(text, 'SYNO-NATIVE', 'Russian Synodal (Native)', { strictCanonicalOnly: true }), nativeData)
})

test('the actual converter preserves all 39 OT books and both OT maps while replacing only reviewed NT boundaries', () => {
  assert.equal(otBooks(result.synoWestern).length, 39)
  assert.deepEqual(otBooks(result.synoWestern), otBooks(installedData))
  for (const direction of Object.keys(installedMaps)) assert.deepEqual(otMap(result[direction]), otMap(installedMaps[direction]))
  assert.doesNotThrow(() => assertSynodalRepairPreservesOt(args))
  assert.equal(result.report.nativeVerseCount, 31169)
  assert.equal(result.report.canonicalVerseCount, 31104)
  // Six western verses whose words the Synodal prints in the verse before.
  assert.equal(result.report.materializedVerseCount, 31097)
  assert.equal(result.report.joinedIntoEarlierVerseCount, 6)
  assert.equal(result.report.fallbackIdentityRefsCount, 0)
  assert.equal(result.report.newTestament.fallbackIdentityRefsCount, 0)
  assert.equal(result.report.explicitlyAbsentCanonicalRefsCount, 1)
  assert.equal(result.hasBlockingErrors, false)
  assert.deepEqual(result.canonicalToNative['Romans|16|25'], ['Romans|14|24'])
  assert.deepEqual(result.canonicalToNativePieces['Acts|19|41'], [
    { nativeReference: 'Acts|19|40', startOffset: 156, endOffset: 190 },
  ])
  assert.deepEqual(result.canonicalToNative['Revelation|12|18'], [])
})

test('native, OT text and either OT map changes stop the selective repair before output is written', () => {
  const native = structuredClone(nativeData)
  native.books[0].chapters[0].verses[0].text += ' changed'
  assert.throws(() => assertSynodalRepairPreservesOt({ ...args, nativeData: native }), /native source changed/)
  const repaired = structuredClone(result.synoWestern)
  repaired.books[0].chapters[0].verses[0].text += ' changed'
  assert.throws(() => assertSynodalRepairPreservesOt({ ...args, repairedData: repaired }), /change OT text/)
  for (const direction of Object.keys(installedMaps)) {
    const maps = structuredClone(result)
    maps[direction]['Genesis|1|1'] = ['Genesis|1|2']
    assert.throws(() => assertSynodalRepairPreservesOt({ ...args, maps }), /change the OT .* map/)
  }
})

test('converting twice yields identical text and source-piece identities without mutating its inputs', () => {
  const before = JSON.stringify({ nativeData, canonicalTemplateData, mappingRules })
  const again = buildReviewedSynodalRemap({ nativeData, canonicalTemplateData, mappingRules,
    policy: read('../scripts/bible-sources/SYNO-W-nt-versification.json') })
  assert.deepEqual(again.synoWestern, result.synoWestern)
  assert.deepEqual(again.nativeToCanonical, result.nativeToCanonical)
  assert.deepEqual(again.canonicalToNativePieces, result.canonicalToNativePieces)
  assert.equal(JSON.stringify({ nativeData, canonicalTemplateData, mappingRules }), before)
})

const verses = (data, book, chapter) => data.books.find(item => item.name === book).chapters.find(item => item.number === chapter).verses
const text = (data, book, chapter, verse) => verses(data, book, chapter).find(item => item.number === verse)?.text

test('Old Testament chapters keep the Russian verse numbers; extra Russian verses join the chapter end', () => {
  // Proverbs 4: the Russian has 29 verses, the last two Septuagint lines.
  for (let verse = 1; verse <= 26; verse++) assert.equal(text(result.synoWestern, 'Proverbs', 4, verse), text(nativeData, 'Proverbs', 4, verse))
  assert.equal(text(result.synoWestern, 'Proverbs', 4, 27), [27, 28, 29].map(verse => text(nativeData, 'Proverbs', 4, verse)).join(' '))
  // Job 39 and Daniel 3 were spread over their chapters before.
  for (const [book, chapter, last] of [['Job', 39, 30], ['Daniel', 3, 30], ['Jonah', 1, 16], ['Hosea', 13, 15]]) {
    for (let verse = 1; verse <= last; verse++) assert.equal(text(result.synoWestern, book, chapter, verse), text(nativeData, book, chapter, verse), `${book} ${chapter}:${verse}`)
  }
})

test('a Russian verse covering several western verses is shown once, and no Old Testament verse repeats', () => {
  assert.deepEqual(result.report.samples.joinedIntoEarlierVerse, ['Leviticus|14|56', '1 Kings|18|34', 'Psalms|13|6', 'Psalms|90|6', 'Song of Solomon|1|1', 'Isaiah|3|20'])
  assert.equal(text(result.synoWestern, 'Leviticus', 14, 56), undefined)
  assert.equal(text(result.synoWestern, 'Leviticus', 14, 57), text(nativeData, 'Leviticus', 14, 56))
  assert.equal(text(result.synoWestern, 'Psalms', 90, 5), text(nativeData, 'Psalms', 89, 6))
  assert.equal(text(result.synoWestern, 'Proverbs', 13, 14), text(nativeData, 'Proverbs', 13, 15))
  assert.equal(text(result.synoWestern, 'Psalms', 13, 5), text(nativeData, 'Psalms', 12, 6))
  for (const book of otBooks(result.synoWestern)) for (const chapter of book.chapters) for (const verse of chapter.verses) {
    assert.ok(verse.text, `${book.name} ${chapter.number}:${verse.number} is empty`)
  }
  // Each Russian verse is shown in at most one western verse.
  for (const [nativeRef, targets] of Object.entries(otMap(result.nativeToCanonical))) assert.ok(targets.length <= 1, nativeRef)
  const shown = Object.values(otMap(result.canonicalToNative)).flat()
  assert.equal(new Set(shown).size, shown.length)
})

test('an Old Testament repair stops before output if it would change the New Testament', () => {
  const ntArgs = { ...args, maps: result }
  assert.doesNotThrow(() => assertSynodalRepairPreservesNt(ntArgs))
  const repaired = structuredClone(result.synoWestern)
  repaired.books.find(book => book.name === 'John').chapters[0].verses[0].text += ' changed'
  assert.throws(() => assertSynodalRepairPreservesNt({ ...ntArgs, repairedData: repaired }), /change NT text/)
  const maps = structuredClone(result)
  maps.nativeToCanonical['John|1|1'] = ['John|1|2']
  assert.throws(() => assertSynodalRepairPreservesNt({ ...ntArgs, maps }), /change the NT nativeToCanonical map/)
})
