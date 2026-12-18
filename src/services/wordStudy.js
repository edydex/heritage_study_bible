import { loadTranslation } from '../data/translations'
import { hasSpanishWordLinks, loadHebrewWordLinks, hebrewOriginalBooks, hebrewWordLinkTranslations, visibleVerseText, verseWordLinks, loadGreekWordLinks, greekWordLinkTranslations, HEBREW_SOURCE_TITLE, originalSourceForBook, TEXTUS_RECEPTUS, TR_REVISION } from '../data/originalLanguages'
import { formatHebrewSourceReference } from '../data/hebrewVersification'
import { occurrenceWordAnchors } from './parallelWordAnchors'
import { displayedPsalmsBook } from './psalmTitleLinks'
import { withPsalmSuperscriptionVerse } from '../utils/psalmSuperscriptions'
import { isKulishText, modernizeZhelekhivka, translationDisplayText } from '../utils/translationDisplay'

export const wordTokens = text => [...visibleVerseText(text).matchAll(/[\p{L}\p{M}\p{N}]+(?:[’'][\p{L}\p{M}\p{N}]+)*/gu)]
export function normalizeWord(text, translationId) {
  // Spanish stress and ñ distinguish words, e.g. libro/libró and ano/año.
  if (translationId === 'BES') return text.normalize('NFC').toLocaleLowerCase('es')
  // UKRK and UHT match word forms in either spelling of і.
  if (isKulishText(translationId)) {
    const word = text.normalize('NFC').toLocaleLowerCase('uk').replace(/\u0301/g, '').replace(/['’ʼ]/g, 'ʼ')
    return modernizeZhelekhivka(word)
  }
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().replace(/ς/g, 'σ')
}
export function interactiveWordRanges(text, pairs = [], context = {}) {
  const { unpairedNotes = [], lookupLinks = [], ...wordContext } = context
  return wordTokens(text).map(match => {
    const startOffset = match.index, endOffset = startOffset + match[0].length
    const pair = pairs.find(item => item.startOffset < endOffset && item.endOffset > startOffset)
    const lookup = pair || lookupLinks.find(item => item.startOffset < endOffset && item.endOffset > startOffset)
    const note = !pair && unpairedNotes.find(item => item.startOffset < endOffset && item.endOffset > startOffset)
    const studyHeadAnchors = (Array.isArray(lookup?.studyHeads) ? lookup.studyHeads : [])
      .filter(head => Array.isArray(head?.targetRanges) && Array.isArray(head.sourceAnchors)
        && head.targetRanges.some(range => Array.isArray(range) && range[0] < endOffset && range[1] > startOffset))
      .flatMap(head => head.sourceAnchors)
    return { ...lookup, ...wordContext, ...(studyHeadAnchors.length ? { studyHeadAnchors } : {}), id: pair?.id || `${context.translationId}:${context.book}:${context.chapter}:${context.verse}:${startOffset}`,
      pattern: pair?.pattern, startOffset, endOffset, word: match[0], paired: Boolean(pair), label: pair?.label || translationDisplayText(context.translationId, match[0]),
      unpairedReason: note?.reason || (!pair && lookup && context.translationId !== 'ORIGINAL' ? `${lookup.label}. No checked counterpart is available in the other column.` : undefined) }
  })
}
let concordancePromise
let hebrewConcordancePromise
export async function loadHebrewConcordance() {
  if (!hebrewConcordancePromise) hebrewConcordancePromise = fetch(`${import.meta.env.BASE_URL}data/original-languages/hebrew-concordance.json`)
    .then(response => { if (!response.ok) throw new Error('Word occurrences could not load.'); return response.json() })
    .then(data => {
      if (data.schemaVersion !== 1 || data.sourceId !== 'WLC-OSHB' || data.revision !== '3d15126fb1ef74867fc1434be1942e837932691f'
        || data.counts?.words !== 305507 || data.books?.length !== 39) throw new Error('Concordance source does not match.')
      return data
    }).catch(error => { hebrewConcordancePromise = null; throw error })
  return hebrewConcordancePromise
}
export async function loadGreekConcordance() {
  if (!concordancePromise) concordancePromise = fetch(`${import.meta.env.BASE_URL}data/original-languages/greek-concordance.json`)
    .then(response => { if (!response.ok) throw new Error('Word occurrences could not load.'); return response.json() })
    .then(data => {
      if (data.schemaVersion !== 1 || data.sourceId !== 'N1904' || data.sourceSha256 !== '3beee6abb6302f691110fe0fc949fc195593b999cf2d0e463c9b573c1bb67150') throw new Error('Concordance source does not match.')
      return data
    }).catch(error => { concordancePromise = null; throw error })
  return concordancePromise
}
// Textus Receptus spans: lemma indexes below lemmaSource.sharedLemmas are the
// Nestle 1904 concordance's own; later entries are Strong's numbers N1904 lacks.
let trConcordancePromise
export async function loadGreekTrConcordance() {
  if (!trConcordancePromise) trConcordancePromise = fetch(`${import.meta.env.BASE_URL}data/original-languages/greek-concordance-tr.json`)
    .then(response => { if (!response.ok) throw new Error('Word occurrences could not load.'); return response.json() })
    .then(data => {
      if (data.schemaVersion !== 1 || data.sourceId !== TEXTUS_RECEPTUS || data.revision !== TR_REVISION
        || data.lemmaSource?.sourceId !== 'N1904' || data.books?.length !== 27) throw new Error('Concordance source does not match.')
      return data
    }).catch(error => { trConcordancePromise = null; throw error })
  return trConcordancePromise
}
const textusReceptusWord = word => word.translationId === 'ORIGINAL' && word.greekSourceId === TEXTUS_RECEPTUS && !hebrewOriginalBooks[word.book]
export function greekLemmaIds(data, word) {
  const studyAnchors = word.studySourceAnchors?.length ? word.studySourceAnchors : word.sourceAnchors
  if (word.translationId !== 'ORIGINAL' && studyAnchors?.length) {
    const verses = data.books.find(book => book.name === word.book)?.verses || {}
    const ids = prioritizeGreekLemmas([...new Set(studyAnchors.flatMap(anchor => (verses[`${anchor.chapter}:${anchor.verse}`] || [])
      .filter(([start, end]) => start < anchor.endOffset && end > anchor.startOffset).map(row => row[2])))], data, word)
    // A reviewed head chooses the first tab within this word's own phrase;
    // every other linked lemma remains available in its existing order.
    const heads = new Set((Array.isArray(word.studyHeadAnchors) ? word.studyHeadAnchors : [])
      .filter(head => head && Number.isInteger(head.startOffset) && Number.isInteger(head.endOffset) && head.endOffset > head.startOffset
        && studyAnchors.some(owner => head.chapter === owner.chapter && head.verse === owner.verse
        && head.startOffset >= owner.startOffset && head.endOffset <= owner.endOffset))
      .flatMap(anchor => (verses[`${anchor.chapter}:${anchor.verse}`] || [])
        .filter(([start, end]) => start < anchor.endOffset && end > anchor.startOffset).map(row => row[2])))
    return heads.size ? [...ids.filter(id => heads.has(id)), ...ids.filter(id => !heads.has(id))] : ids
  }
  const ranges = word.translationId === 'ORIGINAL' ? [[word.startOffset, word.endOffset]] : word.sourceRanges || (word.sourceRange ? [word.sourceRange] : [])
  if (!ranges.length) return []
  const words = data.books.find(book => book.name === word.book)?.verses[`${word.chapter}:${word.verse}`] || []
  return prioritizeGreekLemmas([...new Set(words.filter(([start, end]) => ranges.some(range => start < range[1] && end > range[0])).map(row => row[2]))], data, word)
}

// Every lemma remains available in a many-to-many phrase. Choose a useful
// initial tab for an English word before another head in its shared phrase.
function prioritizeGreekLemmas(ids, data, word) {
  if (word.translationId === 'ORIGINAL' || ids.length < 2 || !data.lemmas) return ids
  const preferred = {
    the: ['3588'], and: ['2532','1161','5037'], but: ['235','1161'], or: ['2228'],
    no: ['3756','3361'], not: ['3756','3361'],
    am: ['1510'], are: ['1510'], be: ['1510'], been: ['1510'], being: ['1510'], is: ['1510'], was: ['1510'], were: ['1510'],
    i: ['1473'], me: ['1473'], my: ['1473'], mine: ['1473'], our: ['1473'], ours: ['1473'], we: ['1473'], us: ['1473'],
    you: ['4771'], your: ['4771'], yours: ['4771'], he: ['846'], him: ['846'], his: ['846'], she: ['846'], her: ['846'], hers: ['846'], it: ['846'], its: ['846'], they: ['846'], them: ['846'], their: ['846'], theirs: ['846'],
  }[normalizeWord(word.word || '')] || []
  const preserveNegativeFallback = ["no","not","never","neither","nor","none","nobody","without"].includes(normalizeWord(word.word || ''))
  const grammatical = new Set(['3588','1510','2532','1161','5037','235','2228','1473','4771','846','1519','1722','1537','1223','2596','5228','4012','1909','4314','3326','4862','575', ...(!preserveNegativeFallback ? ['3756','3361'] : [])])
  const rank = id => {
    const strongs = data.lemmas[id]?.strongs || []
    if (strongs.some(strong => preferred.includes(String(Number(strong))))) return -1
    return strongs.some(strong => grammatical.has(String(Number(strong)))) ? 1 : 0
  }
  return [...ids].sort((a, b) => rank(a) - rank(b))
}
export function greekOccurrences(data, corpus, lemmaId) {
  const result = []
  for (const book of data.books) {
    const textBook = corpus.books.find(item => item.name === book.name)
    for (const [key, words] of Object.entries(book.verses)) {
      if (!words.some(word => word[2] === lemmaId)) continue
      const [chapter, verse] = key.split(':').map(Number)
      const text = textBook?.chapters.find(item => item.number === chapter)?.verses.find(item => item.number === verse)?.text
      const ranges = words.filter(word => word[2] === lemmaId).map(word => word.slice(0, 2))
      if (text) result.push({ book: book.name, chapter, verse, text, count: ranges.length, ranges })
    }
  }
  return result
}
export function hebrewLemmaIds(data, word) {
  const verses = data.books.find(book => book.name === word.book)?.verses || {}
  // A translated word linked to Hebrew studies the lemmas of its linked words.
  if (word.translationId !== 'ORIGINAL') {
    const anchors = word.studySourceAnchors?.length ? word.studySourceAnchors : word.sourceAnchors || []
    return [...new Set(anchors.flatMap(anchor => {
      const entry = verses[`${anchor.chapter}:${anchor.verse}`]
      if (!entry || (anchor.text != null && entry.text.slice(anchor.startOffset, anchor.endOffset) !== anchor.text)) return []
      return entry.words.filter(([start, end]) => start < anchor.endOffset && end > anchor.startOffset).flatMap(row => row[2])
    }))]
  }
  const entry = verses[`${word.chapter}:${word.verse}`]
  if (word.word && entry?.text.slice(word.startOffset, word.endOffset) !== word.word) return []
  return [...new Set((entry?.words || []).filter(([start, end]) => start < word.endOffset && end > word.startOffset).flatMap(row => row[2]))]
}
export function hebrewOccurrences(data, lemmaId) {
  const result = []
  for (const book of data.books) for (const [key, entry] of Object.entries(book.verses)) {
    const ranges = entry.words.filter(row => row[2].includes(lemmaId)).map(row => row.slice(0, 2))
    if (!ranges.length) continue
    const [chapter, verse] = key.split(':').map(Number)
    result.push({ book: book.name, chapter, verse, heading: verse === 0, sourceRefs: entry.sourceRefs, text: entry.text, count: ranges.length, ranges })
  }
  return result
}

// A verse-level source view is available even when no checked English phrase
// link exists. Choosing a source word is explicit; never infer a translation.
export async function sourceVerseWords(word) {
  const greekSourceId = word.greekSourceId === TEXTUS_RECEPTUS ? TEXTUS_RECEPTUS : undefined
  const corpus = await loadTranslation('ORIGINAL', word.book, { greekSource: greekSourceId })
  const book = corpus.books.find(book => book.name === word.book)
  const references = word.sourceReferences || (isKulishText(word.translationId) ? [] : [{ chapter: word.chapter, verse: word.verse }])
  return references.flatMap(reference => {
    const chapter = book?.chapters.find(chapter => chapter.number === reference.chapter)
    const verse = (reference.verse === 0 ? chapter?.superscription : null)
      ?? chapter?.verses.find(verse => verse.number === reference.verse)
    return interactiveWordRanges(verse?.text || '', [], { book: word.book, ...reference, translationId: 'ORIGINAL', comparisonTranslationId: word.comparisonTranslationId || word.translationId,
      originalReference: formatHebrewSourceReference(verse), ...(greekSourceId ? { greekSourceId } : {}) })
  })
}
export async function studyWord(word) {
  if (hebrewOriginalBooks[word.book] && (word.translationId === 'ORIGINAL' || word.sourceRange)) {
    const data = await loadHebrewConcordance()
    const ids = hebrewLemmaIds(data, word)
    if (ids.length) return { kind: 'lemma', sourceId: 'WLC-OSHB', scope: `Hebrew / Aramaic Old Testament · ${HEBREW_SOURCE_TITLE}`,
      groups: ids.map(id => ({ id: String(id), ...data.lemmas[id], results: hebrewOccurrences(data, id) })) }
  }
  if (textusReceptusWord(word)) {
    const [data, corpus] = await Promise.all([loadGreekTrConcordance(), loadTranslation('ORIGINAL', word.book, { greekSource: TEXTUS_RECEPTUS })])
    const ids = greekLemmaIds(data, word)
    if (ids.length) return { kind: 'lemma', sourceId: TEXTUS_RECEPTUS, scope: 'Greek New Testament · Textus Receptus (Scrivener 1894)',
      groups: ids.map(id => ({ id: String(id), ...data.lemmas[id], results: greekOccurrences(data, corpus, id) })) }
  } else if (!hebrewOriginalBooks[word.book] && (word.translationId === 'ORIGINAL' || word.sourceRange)) {
    const [data, corpus] = await Promise.all([loadGreekConcordance(), loadTranslation('ORIGINAL')])
    const ids = greekLemmaIds(data, word)
    if (ids.length) return { kind: 'lemma', sourceId: 'N1904', scope: 'Greek New Testament · Nestle 1904',
      groups: ids.map(id => ({ id: String(id), ...data.lemmas[id], results: greekOccurrences(data, corpus, id) })) }
  }
  // Other translations expose exact normalized word forms, never guessed roots.
  const corpus = await loadTranslation(word.translationId, word.book, { greekSource: textusReceptusWord(word) ? TEXTUS_RECEPTUS : undefined })
  const results = []
  const normalized = normalizeWord(word.word, word.translationId)
  for (const book of corpus.books) for (const chapter of book.chapters) for (const verse of studyVerses(book, chapter, word.translationId)) {
    const ranges = wordTokens(verse.text).filter(match => normalizeWord(match[0], word.translationId) === normalized)
      .map(match => [match.index, match.index + match[0].length])
    if (ranges.length) results.push({ book: book.name, chapter: chapter.number, verse: verse.number, text: visibleVerseText(verse.text), count: ranges.length, ranges })
  }
  const originalSource = word.translationId === 'ORIGINAL' ? originalSourceForBook(word.book, word.greekSourceId) : null
  return { kind: 'form', sourceId: originalSource?.id || word.translationId, scope: originalSource ? `${word.book} · ${originalSource.title}` : word.translationId,
    groups: [{ lemma: word.word, strongs: [], results }] }
}

export const occurrenceKey = row => `${row.book}:${row.chapter}:${row.verse}`

export function occurrenceTranslation(row, alignment, targetText) {
  if (!targetText) return { text: '', ranges: [], phrases: [], missingCount: row.count, status: 'missing-verse' }
  const text = visibleVerseText(targetText)
  // Require the exact displayed source and translation before using publisher links.
  const links = alignment?.book === row.book ? verseWordLinks(alignment, row.chapter, row.verse, row.text, text) : null
  const overlapsSource = (link, start, end) => (link.sourceRanges || [link.sourceRange]).some(range => start < range[1] && end > range[0])
  const matched = links?.target.filter(link => row.ranges.some(([start, end]) => overlapsSource(link, start, end))) || []
  const ranges = [...new Map(matched.map(link => [String([link.startOffset, link.endOffset]), [link.startOffset, link.endOffset]])).values()].sort((a, b) => a[0] - b[0])
  const missingCount = row.ranges.filter(([start, end]) => !matched.some(link => overlapsSource(link, start, end))).length
  return { text, ranges, phrases: [...new Set(ranges.map(range => text.slice(...range)))], missingCount, status: ranges.length ? 'matched' : 'unmapped' }
}

// A reading edition can supply whole verses even before it has word links.
// Ukrainian verses are matched only through checked references, which the
// Textus Receptus does not have; there the occurrences show BSB.
export function studyTranslationId(id, sourceId = 'N1904') {
  if (id === 'BES') return id
  if (isKulishText(id) && sourceId !== 'N1904' && sourceId !== 'WLC-OSHB') return 'BSB'
  return greekWordLinkTranslations.includes(id) ? id : 'BSB'
}

function studyVerses(book, chapter, id) {
  if (!chapter) return []
  return id === 'BES' ? withPsalmSuperscriptionVerse(chapter, book.name, id).verses : chapter.verses
}

// Enrich only the currently displayed page. Successful book mappings are cached;
// a failed request is retryable and never removes the original occurrence list.
export async function loadOccurrenceTranslations(rows, sourceId, translationId = 'BSB') {
  const targetId = studyTranslationId(translationId, sourceId)
  const hasMappings = sourceId === 'N1904' && greekWordLinkTranslations.includes(targetId)
  const otLinks = sourceId === 'WLC-OSHB' && hebrewWordLinkTranslations.includes(targetId)
  // Spanish OT links cover the reviewed chapters; the others cover every book.
  const otLinked = row => otLinks && (targetId !== 'BES' || hasSpanishWordLinks(row.book, row.chapter))
  const [corpus, original] = await Promise.all([loadTranslation(targetId), hasMappings ? loadTranslation('ORIGINAL') : null])
  const books = [...new Set(rows.map(row => row.book))]
  const mappings = hasMappings ? await Promise.allSettled(books.map(book => loadGreekWordLinks(book, targetId))) : []
  // Unlike the single Greek corpus, the Hebrew source is stored book by book.
  // Only load books needed for reviewed occurrences on this page.
  const otBooks = new Map()
  if (otLinks) {
    const reviewed = [...new Set(rows.filter(otLinked).map(row => row.book))]
    const editions = await Promise.allSettled(reviewed.map(async name => {
      // A book without a links file has none yet: its verses show as context.
      const [links, source] = await Promise.all([
        loadHebrewWordLinks(name, targetId).catch(error => { if (error.notInstalled) return null; throw error }), loadTranslation('ORIGINAL', name),
      ])
      const target = corpus.books.find(book => book.name === name)
      return { links, source: source.books.find(book => book.name === name), target: displayedPsalmsBook(target, targetId) }
    }))
    reviewed.forEach((name, i) => otBooks.set(name, editions[i]))
  }
  const results = {}
  let failed = false
  for (const row of rows) {
    const ot = otLinked(row) && otBooks.get(row.book)
    const mapping = mappings[books.indexOf(row.book)]
    const book = corpus.books.find(book => book.name === row.book)
    const chapter = book?.chapters.find(chapter => chapter.number === row.chapter)
    const verse = studyVerses(book, chapter, targetId).find(verse => verse.number === row.verse)
    const sourceBook = original?.books.find(book => book.name === row.book)
    const value = ot?.status === 'fulfilled' && verse?.text !== '***'
      ? occurrenceWordAnchors(row, ot.value.links, ot.value.target, ot.value.source, { checkedReferencesOnly: isKulishText(targetId) })
      : isKulishText(targetId) || mapping?.status === 'fulfilled' && sourceBook
        ? occurrenceWordAnchors(row, mapping?.value, book, sourceBook, { checkedReferencesOnly: isKulishText(targetId) })
        : occurrenceTranslation(row, null, targetId === 'BES' && verse?.text === '***' ? null : verse?.text)
    if (mapping?.status === 'rejected' || ot?.status === 'rejected') { value.status = 'load-error'; failed = true }
    results[occurrenceKey(row)] = value
  }
  return { results, failed }
}
