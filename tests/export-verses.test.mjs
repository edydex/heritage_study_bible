import assert from 'node:assert/strict'
import test from 'node:test'
import { spawnSync } from 'node:child_process'
import { exportVerses, parseReference, FORMAT } from '../scripts/export-verses.mjs'

test('reads references with ranges into the next chapter and Psalm titles', () => {
  assert.deepEqual(parseReference('John 7:53–8:11'), { book: 'John', startChapter: 7, startVerse: 53, endChapter: 8, endVerse: 11 })
  assert.deepEqual(parseReference('Mk 16:9-20'), { book: 'Mark', startChapter: 16, startVerse: 9, endChapter: 16, endVerse: 20 })
  assert.deepEqual(parseReference('Psalm 51:0-2'), { book: 'Psalms', startChapter: 51, startVerse: 0, endChapter: 51, endVerse: 2 })
  assert.throws(() => parseReference('John 3:0'), /Psalm title/)
  assert.throws(() => parseReference('John 99:1'), /Cannot read/)
})

test('exports the public-domain texts with credits, links and English verse numbers', () => {
  const result = exportVerses(['John 3:16', 'John 3:16'])
  assert.equal(result.format, FORMAT)
  assert.deepEqual(Object.keys(result.translations), ['BSB', 'KJV', 'SYNO-W', 'UKRK'])
  assert.equal(result.translations.UKRK.abbr, 'UKRK-R')
  assert.equal(result.translations['SYNO-W'].language, 'ru')
  assert.match(result.translations['SYNO-W'].credit, /eBible/)
  assert.deepEqual(Object.keys(result.passages), ['John 3:16'])
  const passage = result.passages['John 3:16']
  assert.equal(passage.url, 'https://heritage.faith/#/john/3/16')
  assert.equal(passage.texts.KJV.url, 'https://heritage.faith/#/john/3/16?t=KJV')
  assert.match(passage.texts.KJV.verses[0].text, /^For God so loved the world/)
  assert.equal(passage.texts.KJV.verses[0].marks, undefined)
})

test('brackets a quoted passage once, removes the KJV paragraph sign, and explains the marks', () => {
  const { texts } = exportVerses(['Mark 16:9-20']).passages['Mark 16:9–20']
  const kjv = texts.KJV.verses
  assert.equal(kjv.length, 12)
  assert.equal(kjv[0].paragraph, true)
  assert.match(kjv[0].bracketed, /^\[\[Now when Jesus/)
  assert.ok(!kjv[0].bracketed.endsWith(']]'))
  assert.ok(kjv.slice(1, -1).every(verse => !verse.bracketed.includes('[[') && !verse.bracketed.includes(']]')))
  assert.ok(kjv.at(-1).bracketed.endsWith('Amen.]]'))
  assert.match(texts.KJV.notes.early, /Codex Sinaiticus/)
  assert.match(texts['SYNO-W'].notes.early, /Синайском/)
  // Kulish keeps its reviewed "Амінь" mark beside the passage mark.
  assert.ok(texts.UKRK.verses.at(-1).bracketed.endsWith('ознаками.]] [[Амінь.]]'))
  assert.deepEqual(Object.keys(texts.UKRK.notes), ['absent', 'early'])

  const middle = exportVerses(['Mark 16:16']).passages['Mark 16:16'].texts.KJV.verses[0]
  assert.match(middle.bracketed, /^\[\[He that believeth.*\]\]$/)
})

test('lists verses a translation leaves out', () => {
  const { texts } = exportVerses(['Acts 8:36-38']).passages['Acts 8:36–38']
  assert.deepEqual(texts.BSB.missing, ['8:37'])
  assert.deepEqual(texts.BSB.verses.map(verse => verse.verse), [36, 38])
  assert.equal(texts.KJV.missing, undefined)
  assert.match(texts.KJV.verses[1].bracketed, /^\[\[And Philip said/)
})

test('maps Kulish Psalm numbering and flags other chapters it numbers differently', () => {
  const psalm = exportVerses(['Psalm 60:1']).passages['Psalms 60:1'].texts.UKRK.verses[0]
  assert.equal(psalm.verse, 1)
  assert.equal(psalm.sourceVerse, 3)
  const genesis = exportVerses(['Genesis 3:24']).passages['Genesis 3:24'].texts
  assert.equal(genesis.UKRK.numberingDiffers, true)
  assert.equal(genesis.KJV.numberingDiffers, undefined)
})

test('runs from the command line', () => {
  const run = spawnSync(process.execPath, ['scripts/export-verses.mjs', '--translations', 'KJV', 'Romans 16:24'], { encoding: 'utf8' })
  assert.equal(run.status, 0, run.stderr)
  const json = JSON.parse(run.stdout)
  assert.deepEqual(Object.keys(json.translations), ['KJV'])
  assert.equal(json.passages['Romans 16:24'].texts.KJV.verses[0].bracketed, '[[The grace of our Lord Jesus Christ be with you all. Amen.]]')
  const bad = spawnSync(process.execPath, ['scripts/export-verses.mjs', 'Hezekiah 1:1'], { encoding: 'utf8' })
  assert.equal(bad.status, 1)
  assert.match(bad.stderr, /Cannot read/)
})
