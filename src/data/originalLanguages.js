import spanishChapters from './besReviewedChapters.json'
import { splitParagraphText } from '../utils/verseLayout'
import { projectPsalmTitleLinks } from '../services/psalmTitleLinks'
import { readerLinkNote } from '../utils/linkNotes'
import { baseTextId } from '../utils/translationDisplay'
import { uhtWordLinks } from '../services/uhtText'

export const HEBREW_SOURCE_EDITION = 'UXLC 2.6'
export const HEBREW_SOURCE_TITLE = `Leningrad Codex (${HEBREW_SOURCE_EDITION}) · Open Scriptures Hebrew Bible`
export const HEBREW_SOURCE_LICENSE = 'UXLC biblical Hebrew text: may be copied without restriction (tanach.us); OSHB metadata: CC BY 4.0'
export const HEBREW_SOURCE_URL = 'https://tanach.us/'

export const originalLanguages = {
  id: 'ORIGINAL', abbr: 'Original', name: 'Original languages', language: 'Original languages',
  description: `Hebrew/Aramaic · ${HEBREW_SOURCE_TITLE}. Greek · Nestle 1904 or Textus Receptus (Scrivener 1894). Source lemma concordances and reviewed translation word links.`,
  license: `${HEBREW_SOURCE_LICENSE}. Greek text: public domain. Greek morphology: CC0.`, parallelOnly: true,
}

// The Greek New Testament shown as "Original languages". Nestle 1904 is the
// default and the only source with reviewed word links; the Textus Receptus
// is a reading and Word Study choice. Old Testament books are not affected.
export const NESTLE_1904 = 'N1904'
export const TEXTUS_RECEPTUS = 'TR1894'
export const TR_REVISION = '33af6e9361f8db0afd353714d05c75f44e5555b9'
export const greekNtSources = [
  { id: NESTLE_1904, name: 'Nestle 1904', file: 'greek-nt-n1904.json' },
  { id: TEXTUS_RECEPTUS, name: 'Textus Receptus (Scrivener 1894)', file: 'greek-nt-tr.json' },
]
const GREEK_SOURCE_KEY = 'heritage-greek-nt-source'
export function greekNtSource(id) {
  return greekNtSources.find(source => source.id === id) || greekNtSources[0]
}
export function readStoredGreekSource() {
  try { return greekNtSource(localStorage.getItem(GREEK_SOURCE_KEY)).id } catch { return NESTLE_1904 }
}
export function storeGreekSource(id) {
  try { localStorage.setItem(GREEK_SOURCE_KEY, greekNtSource(id).id) } catch { /* The choice still applies until reload. */ }
}

const translationLinks = new Map()

// Every Old Testament chapter of the BES is reviewed (besOtWordLinks.test.js
// checks all 929 against the manifest), so only the New Testament needs a list.
export function hasSpanishWordLinks(book, chapter) {
  return Boolean(hebrewOriginalBooks[book] || spanishChapters[book]?.includes(chapter))
}

// The per-chapter manifest is 40 kB gzipped; load it only with Spanish OT links.
let spanishOtManifest = null
function spanishOtChapters() {
  spanishOtManifest ||= import('./besOtReviewedChapters.json').then(module => module.default)
  return spanishOtManifest
}

export const greekWordLinkTranslations = ['BSB', 'LSV', 'KJV', 'SYNO-W', 'UKRK', 'UHT', 'BES']
// UHT's own text, loaded before UKRK's links are moved onto it.
async function loadUhtText() {
  const { loadTranslation } = await import('./translations')
  return loadTranslation('UHT')
}

// UHT uses UKRK's reviewed links, moved onto its revised text (services/uhtText.js).
function uhtLinks(key, loadBase) {
  if (!translationLinks.has(key)) {
    translationLinks.set(key, Promise.all([loadBase(), loadUhtText()])
      .then(([data]) => uhtWordLinks(data))
      .catch(error => { if (!error.notInstalled) translationLinks.delete(key); throw error }))
  }
  return translationLinks.get(key)
}

export function loadGreekWordLinks(book, requestedId = 'BSB') {
  if (!greekWordLinkTranslations.includes(requestedId)) return Promise.reject(new Error('Word mappings are not installed for this translation.'))
  if (requestedId === 'UHT') return uhtLinks(`UHT:${book}`, () => loadGreekWordLinks(book, baseTextId(requestedId)))
  const targetId = requestedId
  // Word Study can request any NT book. Unreviewed books have context only.
  if (targetId === 'BES' && !spanishChapters[book]) return Promise.resolve(null)
  const key = `${targetId}:${book}`
  if (!translationLinks.has(key)) {
    const filename = encodeURIComponent(book.toLowerCase().replaceAll(' ', '-'))
    const request = fetch(`${import.meta.env.BASE_URL}data/original-languages/${targetId.toLowerCase()}-word-links/${filename}.json`)
      .then(response => { if (!response.ok) throw new Error('Word mappings could not load.'); return response.json() })
      .then(data => {
        if (data.schemaVersion !== 1 || data.sourceId !== 'N1904' || data.targetId !== targetId || data.book !== book
          || data.provenance?.greekSha256 !== '3beee6abb6302f691110fe0fc949fc195593b999cf2d0e463c9b573c1bb67150') throw new Error('Word mapping source does not match.')
        if (targetId === 'BES' && Object.entries(data.verses).some(([ref, verse]) =>
          !hasSpanishWordLinks(book, Number(ref.split(':')[0])) || !verse.review?.completeAccounting)) {
          throw new Error('Spanish word links do not match the reviewed chapters.')
        }
        return data
      }).catch(error => { translationLinks.delete(key); throw error })
    translationLinks.set(key, request)
  }
  return translationLinks.get(key)
}

export const HEBREW_SOURCE_REVISION = '3d15126fb1ef74867fc1434be1942e837932691f'
export const hebrewWordLinkTranslations = ['BSB', 'SYNO-W', 'UKRK', 'UHT', 'BES']
export const OT_WORD_LINKS_NOTE = 'Word links for the Old Testament come from Berean’s translation tables and are not yet reviewed.'
export const OT_WORD_LINKS_REVIEWED_NOTE = 'Word links in this chapter start from Berean’s translation tables and are reviewed.'
// Old Testament files are compact: a group omits its id (its index in the
// verse), its sourceAnchors (its source ranges in the entry's source verse)
// and a method equal to the file's default. Restore the New Testament shape
// the reader uses; explicit values are kept.
// Notes on unlinked words, written for readers (see utils/linkNotes.js).
function withReaderNotes(data) {
  const note = item => ({ ...item, reason: readerLinkNote(item.reason) })
  const verses = Object.fromEntries(Object.entries(data.verses).map(([ref, entry]) => [ref, {
    ...entry,
    groups: entry.groups?.map(group => (group.note ? { ...group, note: readerLinkNote(group.note) } : group)),
    ...(entry.review && { review: {
      ...entry.review,
      ...(entry.review.sourceNotes && { sourceNotes: entry.review.sourceNotes.map(note) }),
      ...(entry.review.targetNotes && { targetNotes: entry.review.targetNotes.map(note) }),
      ...(entry.review.note && { note: readerLinkNote(entry.review.note) }),
    } }),
  }]))
  return { ...data, verses }
}

export function expandCompactWordLinks(data) {
  const method = data?.groupDefaults?.method
  const verses = Object.fromEntries(Object.entries(data?.verses || {}).map(([ref, entry]) => {
    const [chapter, verse] = entry.sourceReference ? [entry.sourceReference.chapter, entry.sourceReference.verse] : ref.split(':').map(Number)
    const groups = (entry.groups || []).map((group, id) => ({
      id, ...(method ? { method } : {}), ...group,
      sourceAnchors: group.sourceAnchors || (group.sourceRanges || [group.source]).map(([startOffset, endOffset]) => ({
        chapter, verse, startOffset, endOffset, text: entry.sourceText.slice(startOffset, endOffset),
      })),
    }))
    return [ref, { ...entry, groups }]
  }))
  return { ...data, verses }
}

// A stale or partial resource cannot introduce unreviewed Spanish chapters.
// Check the original verse positions before splitting Psalm headings for display.
function checkSpanishOt(data, book, manifest) {
  const approved = manifest[book]
  const reject = () => { throw new Error('Spanish OT word links do not match the reviewed chapters.') }
  if (!approved || data.status !== 'reviewed' || !data.verses) reject()
  let count = 0
  for (const [chapter, review] of Object.entries(approved)) {
    for (let verse = 1; verse <= review.verses; verse++) {
      const entry = data.verses[chapter + ':' + verse]
      if (entry?.review?.completeAccounting !== true || entry.review.sha256 !== review.sha256) reject()
      count++
    }
  }
  if (count !== Object.keys(data.verses).length) reject()
}

// Old Testament word links, one file per book and translation. They pin the
// installed Hebrew edition; the exact verse texts are checked per verse. A
// translation's book without a file (404) has no links yet: the error says
// so, and the reader shows the chapter without links instead of an error.
export function loadHebrewWordLinks(book, requestedId = 'BSB') {
  if (!hebrewWordLinkTranslations.includes(requestedId) || !hebrewOriginalBooks[book]) return Promise.reject(new Error('Word mappings are not installed for this translation.'))
  // Psalm titles are split off after the move, with UHT's own title text.
  const key = `OT-shown:${requestedId}:${book}`
  if (!translationLinks.has(key)) {
    const links = requestedId === 'UHT'
      ? uhtLinks(`OT:UHT:${book}`, () => loadHebrewBookLinks(book, baseTextId(requestedId)))
      : loadHebrewBookLinks(book, requestedId)
    translationLinks.set(key, links.then(data => projectPsalmTitleLinks(data, requestedId))
      .catch(error => { if (!error.notInstalled) translationLinks.delete(key); throw error }))
  }
  return translationLinks.get(key)
}

function loadHebrewBookLinks(book, targetId) {
  const key = `OT:${targetId}:${book}`
  if (!translationLinks.has(key)) {
    const request = fetch(`${import.meta.env.BASE_URL}data/original-languages/${targetId.toLowerCase()}-ot-word-links/${hebrewOriginalBooks[book]}`)
      .then(response => {
        if (response.status === 404) throw Object.assign(new Error('Word mappings are not installed for this book.'), { notInstalled: true })
        if (!response.ok) throw new Error('Word mappings could not load.')
        return response.json()
      })
      .then(async data => {
        if (data.schemaVersion !== 1 || data.sourceId !== 'WLC-OSHB' || data.targetId !== targetId || data.book !== book
          || data.provenance?.hebrewRevision !== HEBREW_SOURCE_REVISION) throw new Error('Word mapping source does not match.')
        if (targetId === 'BES') checkSpanishOt(data, book, await spanishOtChapters())
        return withReaderNotes(expandCompactWordLinks(data))
      }).catch(error => { if (!error.notInstalled) translationLinks.delete(key); throw error })
    translationLinks.set(key, request)
  }
  return translationLinks.get(key)
}

export function visibleVerseText(text) {
  return splitParagraphText(text).segments.map(segment => segment.replace(/\s*\|\|\s*/g, '\n').replace(/<\/?b>/g, '')).join('\n')
}

export function verseWordLinks(data, chapter, verse, sourceText, targetText) {
  const entry = data?.verses?.[`${chapter}:${verse}`]
  const source = visibleVerseText(sourceText), target = visibleVerseText(targetText)
  if (!entry || entry.sourceText !== source || entry.targetText !== target || !Array.isArray(entry.groups)) return null
  // The one-verse compatibility helper cannot represent shifted references.
  // Chapter-level consumers use the exact source-anchor graph instead.
  if ((entry.sourceReference && (entry.sourceReference.chapter !== chapter || entry.sourceReference.verse !== verse))
    || entry.groups.some(group => group.sourceAnchors?.some(anchor => anchor.chapter !== chapter || anchor.verse !== verse))) return null
  const ranges = (range, length) => Array.isArray(range) && range.length === 2 && range.every(Number.isInteger)
    && range[0] >= 0 && range[1] > range[0] && range[1] <= length
  if (entry.groups.some(group => !Number.isInteger(group.id) || group.id < 0
    || !ranges(group.source, source.length) || !ranges(group.target, target.length)
    || (group.sourceRanges && (!Array.isArray(group.sourceRanges) || !group.sourceRanges.length
      || group.sourceRanges.some(range => !ranges(range, source.length))))
    || (group.targetRanges && (!Array.isArray(group.targetRanges) || !group.targetRanges.length
      || group.targetRanges.some(range => !ranges(range, target.length)))))) return null
  const groups = entry.groups.map(group => ({ ...group, sources: group.sourceRanges || [group.source], targets: group.targetRanges || [group.target] }))
  const parent = groups.map((_, i) => i)
  const find = i => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i] } return i }
  const overlap = (a, b) => a[0] < b[1] && a[1] > b[0]
  for (let i = 0; i < groups.length; i++) for (let j = i + 1; j < groups.length; j++) {
    if (groups[i].sources.some(a => groups[j].sources.some(b => overlap(a, b)))
      || groups[i].targets.some(a => groups[j].targets.some(b => overlap(a, b)))) parent[find(j)] = find(i)
  }
  const components = new Map()
  groups.forEach((group, i) => { const key = find(i); if (!components.has(key)) components.set(key, []); components.get(key).push(group) })
  const unique = values => [...new Map(values.map(range => [range.join(':'), range])).values()].sort((a, b) => a[0] - b[0])
  const result = { source: [], target: [] }
  for (const component of components.values()) {
    const sourceRanges = unique(component.flatMap(group => group.sources)), targetRanges = unique(component.flatMap(group => group.targets))
    const id = `${chapter}:${verse}:${Math.min(...component.map(group => group.id))}`
    const pattern = [...source.slice(0, sourceRanges[0][0]).matchAll(/\S+/g)].length % 6
    const sourceRange = [sourceRanges[0][0], Math.max(...sourceRanges.map(range => range[1]))]
    const label = `${sourceRanges.map(range => source.slice(...range)).join(' … ')} ↔ ${targetRanges.map(range => target.slice(...range)).join(' … ')}`
    const common = { id, pattern, sourceRange, sourceRanges, label }
    for (const range of sourceRanges) result.source.push({ ...common, startOffset: range[0], endOffset: range[1] })
    for (const range of targetRanges) result.target.push({ ...common, startOffset: range[0], endOffset: range[1] })
  }
  return result
}

// Translation comparisons join the exact words of this source verse, rather
// than a Strong's number: repeated words in a verse must remain distinct.
export function parallelVerseWordLinks(primaryData, secondaryData, chapter, verse, sourceText, primaryText, secondaryText) {
  const source = visibleVerseText(sourceText)
  const identity = () => [...source.matchAll(/[\p{L}\p{M}]+(?:[’'][\p{L}\p{M}]+)*/gu)].map((match, id) => ({
    id, source: [match.index, match.index + match[0].length], target: [match.index, match.index + match[0].length],
  }))
  const checked = (data, text) => {
    if (!data) return visibleVerseText(text) === source ? identity() : null
    return verseWordLinks(data, chapter, verse, sourceText, text) ? data.verses[`${chapter}:${verse}`].groups.flatMap(group =>
      (group.sourceRanges || [group.source]).flatMap(source => (group.targetRanges || [group.target]).map(target => ({ ...group, source, target })))) : null
  }
  const primary = checked(primaryData, primaryText), secondary = checked(secondaryData, secondaryText)
  if (!primary || !secondary) return null
  const nodes = [...primary.map(group => ({ side: 'primary', group })), ...secondary.map(group => ({ side: 'secondary', group }))]
  const parent = nodes.map((_, i) => i)
  const find = i => { while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i] } return i }
  const overlaps = (a, b) => a[0] < b[1] && a[1] > b[0]
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    if (overlaps(nodes[i].group.source, nodes[j].group.source)
      || (nodes[i].side === nodes[j].side && overlaps(nodes[i].group.target, nodes[j].group.target))) parent[find(j)] = find(i)
  }
  const components = new Map()
  nodes.forEach((node, i) => { const key = find(i); if (!components.has(key)) components.set(key, []); components.get(key).push(node) })
  const result = { primary: [], secondary: [] }
  const texts = { primary: visibleVerseText(primaryText), secondary: visibleVerseText(secondaryText) }
  const names = { primary: primaryData?.targetId || 'Original', secondary: secondaryData?.targetId || 'Original' }
  const uniqueRanges = ranges => [...new Map(ranges.map(range => [range.join(':'), range])).values()].sort((a, b) => a[0] - b[0])
  for (const component of components.values()) {
    if (!component.some(node => node.side === 'primary') || !component.some(node => node.side === 'secondary')) continue
    const ranges = uniqueRanges(component.map(node => node.group.source))
    const sourceRange = [Math.min(...ranges.map(range => range[0])), Math.max(...ranges.map(range => range[1]))]
    const id = `${chapter}:${verse}:source-${ranges.map(range => range.join('-')).join('_')}`
    const phrases = side => uniqueRanges(component.filter(node => node.side === side).map(node => node.group.target)).map(range => texts[side].slice(...range)).join(' … ')
    const label = `${ranges.map(range => source.slice(...range)).join(' … ')} ↔ ${names.primary}: ${phrases('primary')} ↔ ${names.secondary}: ${phrases('secondary')}`
    // Source position also determines the tint; the same source word must have
    // the same color regardless of English word order or selected translation.
    const pattern = [...source.slice(0, sourceRange[0]).matchAll(/\S+/g)].length % 6
    for (const side of ['primary', 'secondary']) {
      for (const range of uniqueRanges(component.filter(node => node.side === side).map(node => node.group.target))) {
        result[side].push({ id, pattern, startOffset: range[0], endOffset: range[1], sourceRange, sourceRanges: ranges, label })
      }
    }
  }
  return result
}

export const hebrewOriginalBooks = {
  "Genesis": "genesis.json",
  "Exodus": "exodus.json",
  "Leviticus": "leviticus.json",
  "Numbers": "numbers.json",
  "Deuteronomy": "deuteronomy.json",
  "Joshua": "joshua.json",
  "Judges": "judges.json",
  "Ruth": "ruth.json",
  "1 Samuel": "1-samuel.json",
  "2 Samuel": "2-samuel.json",
  "1 Kings": "1-kings.json",
  "2 Kings": "2-kings.json",
  "1 Chronicles": "1-chronicles.json",
  "2 Chronicles": "2-chronicles.json",
  "Ezra": "ezra.json",
  "Nehemiah": "nehemiah.json",
  "Esther": "esther.json",
  "Job": "job.json",
  "Psalms": "psalms.json",
  "Proverbs": "proverbs.json",
  "Ecclesiastes": "ecclesiastes.json",
  "Song of Solomon": "song-of-solomon.json",
  "Isaiah": "isaiah.json",
  "Jeremiah": "jeremiah.json",
  "Lamentations": "lamentations.json",
  "Ezekiel": "ezekiel.json",
  "Daniel": "daniel.json",
  "Hosea": "hosea.json",
  "Joel": "joel.json",
  "Amos": "amos.json",
  "Obadiah": "obadiah.json",
  "Jonah": "jonah.json",
  "Micah": "micah.json",
  "Nahum": "nahum.json",
  "Habakkuk": "habakkuk.json",
  "Zephaniah": "zephaniah.json",
  "Haggai": "haggai.json",
  "Zechariah": "zechariah.json",
  "Malachi": "malachi.json"
}

export function originalSourceForBook(book, greekSourceId = NESTLE_1904) {
  if (hebrewOriginalBooks[book]) return {
    id: 'WLC-OSHB', label: `Hebrew / Aramaic · ${HEBREW_SOURCE_EDITION}`,
    title: HEBREW_SOURCE_TITLE,
    url: HEBREW_SOURCE_URL,
    direction: 'rtl',
  }
  return greekSourceId === TEXTUS_RECEPTUS ? {
    id: TEXTUS_RECEPTUS, label: 'Greek · TR (Scrivener 1894)', title: 'Textus Receptus (Scrivener 1894) · Maurice A. Robinson',
    url: `https://github.com/byztxt/greektext-textus-receptus/tree/${TR_REVISION}/parsed`, direction: 'ltr',
    license: 'Public domain. Accents supplied from Nestle 1904 forms.',
  } : { id: NESTLE_1904, label: 'Greek · Nestle 1904', title: 'Nestle 1904 · Biblical Humanities',
    url: 'https://github.com/biblicalhumanities/Nestle1904/tree/713f28a3b7d4d66132f5aa809fa223fe79762e5d/morph', direction: 'ltr',
    license: 'Greek text: public domain. Morphology: CC0.' }
}
export function originalVerseLanguage(verse) {
  return verse?.languages?.map(code => code === 'arc' ? 'Aramaic' : 'Hebrew').join(' / ') || 'Hebrew / Aramaic'
}
