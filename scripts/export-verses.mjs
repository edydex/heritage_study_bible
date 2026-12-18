#!/usr/bin/env node
// Export verse text for references, for sites that show Bible popups built
// at build time (mayos.dev). Uses the reader's own text, Psalm titles,
// Kulish spelling and [[ ]] marks, so a popup matches what Heritage shows.
//
//   node scripts/export-verses.mjs "Mark 16:9–20" "John 7:53–8:11"
//   node scripts/export-verses.mjs --refs refs.txt --out verses.json
//   node scripts/export-verses.mjs --translations KJV,BSB "1 John 5:7-8"
//
// --refs reads one reference per line (# starts a comment); "-" reads stdin.
// Verse numbers follow the English (KJV/BSB) numbering. Output is stable
// (no dates), so a committed copy only changes when the text changes.
import './lib/appModules.mjs'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { passageReferenceChoices } = await import('../community-server/packages/bible-reference/range.js')
const { formatPassage, passageUrl, HERITAGE_WEB_ORIGIN } = await import('../src/utils/passageLinks.js')
const { translations } = await import('../src/data/translations.js')
const { textualAdditionRanges, textualAdditionNote } = await import('../src/data/textualAdditions.js')
const { translationDisplayText, translationDisplayAbbr, textSourceId } = await import('../src/utils/translationDisplay.js')
const { withPsalmSuperscriptionVerse } = await import('../src/utils/psalmSuperscriptions.js')

export const FORMAT = 'heritage-verses/1'
// Preserve the existing default export. UKRK is the text as published (old
// spelling); UHT, BES and LSV are available by name.
export const DEFAULT_TRANSLATIONS = ['BSB', 'KJV', 'SYNO-W', 'UKRK']
const LANGUAGE_CODES = { English: 'en', Russian: 'ru', Ukrainian: 'uk', Spanish: 'es' }

const dataCache = new Map()
function translationData(id) {
  if (!dataCache.has(id)) dataCache.set(id, JSON.parse(readFileSync(join(root, `public/data/translations/${textSourceId(id)}.json`), 'utf8')))
  return dataCache.get(id)
}

export function parseReference(input) {
  // Psalm titles are verse 0 in Heritage ("Psalm 51:0-2").
  const raw = String(input).trim()
  const title = raw.match(/^(.*?\d+\s*[:.]\s*)0(?=\s*(?:[-–—]|$))/)
  const text = title ? `${title[1]}1${raw.slice(title[0].length)}` : raw
  const all = passageReferenceChoices(text)
  const choices = all.filter(choice => !choice.invalidReason)
  if (choices.length !== 1) {
    const reason = all[0]?.invalidReason
    throw new Error(`Cannot read "${input}"${reason ? `: ${reason}` : choices.length > 1 ? ': more than one book matches' : ''}`)
  }
  const { book, startChapter, startVerse, endChapter, endVerse } = choices[0]
  if (title && book !== 'Psalms') throw new Error(`Cannot read "${input}": verse 0 is only a Psalm title`)
  return { book, startChapter, startVerse: title ? 0 : startVerse, endChapter, endVerse }
}

// Plain reading text: the paragraph sign, poetry bars and <b> tags are layout,
// not words. Returns the text and a raw-offset -> text-offset map for marks.
function plainText(raw) {
  let text = ''
  const map = new Array(raw.length + 1)
  const token = /^\s*¶\s*|\s+¶\s+|\s*\|\|\s*|<\/?b>|\s{2,}/g
  let cursor = 0
  for (const match of raw.matchAll(token)) {
    for (let i = cursor; i < match.index; i += 1) { map[i] = text.length; text += raw[i] }
    const replacement = match.index === 0 || /^<\/?b>$/.test(match[0]) ? '' : ' '
    for (let i = match.index; i < match.index + match[0].length; i += 1) map[i] = text.length
    text += replacement
    cursor = match.index + match[0].length
  }
  for (let i = cursor; i < raw.length; i += 1) { map[i] = text.length; text += raw[i] }
  map[raw.length] = text.length
  return { text, map, paragraph: /^\s*¶/.test(raw) }
}

function chapterVerses(id, book, chapterNumber) {
  const chapter = translationData(id).books.find(row => row.name === book)?.chapters.find(row => row.number === chapterNumber)
  if (!chapter) return []
  // Psalm titles become verse 0; Kulish keeps its own title wording.
  return withPsalmSuperscriptionVerse(chapter, book, id).verses
}

function verseCount(id, book, chapter) {
  const verses = translationData(id).books.find(row => row.name === book)?.chapters.find(row => row.number === chapter)?.verses || []
  return verses.length ? Math.max(...verses.map(verse => verse.number)) : 0
}

function exportText(id, passage) {
  const verses = []
  const missing = []
  const notes = new Set()
  let numberingDiffers = false
  for (let chapter = passage.startChapter; chapter <= passage.endChapter; chapter += 1) {
    const rows = chapterVerses(id, passage.book, chapter)
    const last = chapter === passage.endChapter ? passage.endVerse : Math.max(...rows.map(row => row.parallelNumber ?? row.number), 0)
    const first = chapter === passage.startChapter ? passage.startVerse : (rows.some(row => row.number === 0) ? 0 : 1)
    if (passage.book !== 'Psalms' && verseCount(id, passage.book, chapter) !== verseCount('KJV', passage.book, chapter)) numberingDiffers = true
    for (let number = first; number <= last; number += 1) {
      // English numbering: Psalms rows carry it as parallelNumber where they differ.
      const row = rows.find(item => (item.parallelNumber ?? item.number) === number)
      if (!row?.text?.trim() || (id === 'BES' && row.text === '***')) {
        if (number > 0) missing.push(`${chapter}:${number}`)
        continue
      }
      const { text: shown, map, paragraph } = plainText(translationDisplayText(id, row.text))
      const marks = textualAdditionRanges(id, passage.book, chapter, row.number, row.text).map(range => {
        const note = range[2]?.note === 'early' ? 'early' : 'absent'
        notes.add(note)
        return { start: map[range[0]], end: map[range[1]], note, continuesBefore: range[2]?.open === false, continuesAfter: range[2]?.close === false }
      })
      verses.push({ chapter, verse: number, ...(row.number !== number ? { sourceVerse: row.number } : {}), text: shown, ...(paragraph ? { paragraph: true } : {}), marks })
    }
  }
  // Brackets for a quotation: a mark that runs on between two quoted verses
  // opens once and closes once; at the edges of the quotation it always shows.
  verses.forEach((verse, index) => {
    let bracketed = ''
    let cursor = 0
    for (const mark of verse.marks) {
      const open = !(mark.continuesBefore && index > 0)
      const close = !(mark.continuesAfter && index < verses.length - 1)
      bracketed += verse.text.slice(cursor, mark.start) + (open ? '[[' : '') + verse.text.slice(mark.start, mark.end) + (close ? ']]' : '')
      cursor = mark.end
      mark.open = open
      mark.close = close
      delete mark.continuesBefore
      delete mark.continuesAfter
    }
    if (verse.marks.length) verse.bracketed = bracketed + verse.text.slice(cursor)
    else delete verse.marks
  })
  const noteText = Object.fromEntries([...notes].sort().map(note => [note, textualAdditionNote(id, note === 'early' ? [0, 0, { note }] : [0, 0])]))
  return {
    url: passageUrl(passage, [id]),
    verses,
    ...(missing.length ? { missing } : {}),
    ...(numberingDiffers ? { numberingDiffers: true } : {}),
    ...(notes.size ? { notes: noteText } : {}),
  }
}

export function exportVerses(references, translationIds = DEFAULT_TRANSLATIONS) {
  const meta = Object.fromEntries(translationIds.map(id => {
    const info = translations.find(row => row.id === id)
    if (!info) throw new Error(`Unknown translation ${id}`)
    return [id, {
      abbr: translationDisplayAbbr(id),
      name: info.name,
      language: LANGUAGE_CODES[info.language] || info.language,
      license: info.license,
      credit: info.attribution || `${info.name}. ${info.license}.`,
      ...(info.greekSource ? { newTestamentSource: info.greekSource } : {}),
    }]
  }))
  const passages = {}
  for (const input of references) {
    const passage = parseReference(input)
    const reference = formatPassage(passage)
    if (passages[reference]) continue
    passages[reference] = {
      reference,
      ...passage,
      url: passageUrl(passage),
      texts: Object.fromEntries(translationIds.map(id => [id, exportText(id, passage)])),
    }
  }
  return {
    format: FORMAT,
    source: 'Heritage Study Bible',
    sourceUrl: HERITAGE_WEB_ORIGIN,
    numbering: 'Verse numbers follow the English (KJV/BSB) numbering.',
    translations: meta,
    passages,
  }
}

function readReferences(file) {
  const text = file === '-' ? readFileSync(0, 'utf8') : readFileSync(file, 'utf8')
  return text.split(/\r?\n/).map(line => line.replace(/#.*/, '').trim()).filter(Boolean)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const args = process.argv.slice(2)
  const references = []
  let translationIds = DEFAULT_TRANSLATIONS
  let out = null
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--refs') references.push(...readReferences(args[++i]))
    else if (args[i] === '--out') out = args[++i]
    else if (args[i] === '--translations') translationIds = args[++i].split(',').map(id => id.trim().toUpperCase())
    else if (args[i] === '--help' || args[i] === '-h') { console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 12).join('\n').replace(/^\/\/ ?/gm, '')); process.exit(0) }
    else references.push(args[i])
  }
  if (!references.length) { console.error('Give references as arguments or with --refs <file>. See --help.'); process.exit(1) }
  try {
    const result = exportVerses(references, translationIds)
    for (const passage of Object.values(result.passages)) {
      for (const [id, text] of Object.entries(passage.texts)) {
        if (text.numberingDiffers) console.error(`warning: ${id} numbers verses differently in ${passage.reference}; check its text`)
      }
    }
    const json = `${JSON.stringify(result, null, 2)}\n`
    if (out) writeFileSync(out, json)
    else process.stdout.write(json)
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}
