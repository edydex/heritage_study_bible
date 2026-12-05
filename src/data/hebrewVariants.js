const referencePattern = /^(.*?) (\d+):(\d+)/
export const hebrewWitnessNames = {
  Q: 'Dead Sea Scrolls',
  G: 'Septuagint',
  S: 'Samaritan Pentateuch',
}
const normalizedBook = book => book === 'Psalm' ? 'Psalms' : book

function verseReference(ref) {
  const [, book, chapter, verse] = ref.match(referencePattern) || []
  return book && { book: normalizedBook(book), chapter: Number(chapter), verse: Number(verse) }
}

function position(anchor, placement) {
  if (!anchor) return null
  const offset = placement === 'before' ? anchor.start : anchor.end
  return { ...anchor, offset }
}

function insertionPoint({ beforeWordId, afterWordId }, anchors) {
  if (beforeWordId) return position(anchors[beforeWordId], 'before')
  return position(anchors[afterWordId], 'after')
}

export function preferredHebrewReading(record) {
  if (record.preferred?.reading !== 'variant') return null
  const choices = record.readings.filter(reading => record.preferred.witnesses
    .some(({ witness, sigla }) => witness === reading.witness && sigla === reading.sigla))
  return choices.find(reading => reading.text && reading.witness !== 'G')
    || choices.find(reading => reading.text || reading.lacks) || choices[0] || null
}

function sourceSpans(words) {
  const spans = []
  for (const word of words) {
    const previous = spans.at(-1)
    if (previous?.book === word.book && previous.chapter === word.chapter && previous.verse === word.verse) {
      previous.end = word.end
    } else {
      spans.push({ ...word })
    }
  }
  return spans
}

export function indexHebrewVariantData(data, anchors) {
  const chapters = new Map()
  const editions = new Map()
  // Records by the English (BSB) reference they are filed under.
  const references = new Map()
  const row = ({ book, chapter, verse }) => {
    const key = `${book} ${chapter}`
    if (!chapters.has(key)) chapters.set(key, new Map())
    const verses = chapters.get(key)
    if (!verses.has(verse)) verses.set(verse, [])
    return verses.get(verse)
  }
  for (const record of data.variants) {
    if (record.kind === 'edition') {
      editions.set(normalizedBook(record.ref.replace(/ \(whole book\)$/, '')), { record })
      continue
    }
    const ref = verseReference(record.ref)
    if (!ref) continue
    const key = `${ref.book} ${ref.chapter}:${ref.verse}`
    if (!references.has(key)) references.set(key, [])
    references.get(key).push(record)
    const words = record.wordIds.map(id => anchors[id])
    const exact = words.length > 0 && words.every((word, i) => word?.book === ref.book
      && (!i || word.wordIndex === words[i - 1].wordIndex + 1))
    const spans = exact ? sourceSpans(words) : []
    const rawMarker = record.kind === 'addition'
      ? insertionPoint(record, anchors)
      : position(spans.at(-1), 'after')
    const marker = rawMarker?.book === ref.book ? rawMarker : null
    const variant = preferredHebrewReading(record)
    const detail = { record, variant, anchored: Boolean(marker) }
    row(marker || ref).push({ type: 'marker', detail, offset: marker?.offset })
    if (!marker || !variant) continue
    const ownAnchor = variant.beforeWordId || variant.afterWordId
    const start = ownAnchor ? insertionPoint(variant, anchors)
      : record.kind === 'addition' || variant.witness === 'G' ? marker
        : position(spans[0], 'before')
    // Greek is displayed beside the Hebrew. Only a transcribed Hebrew
    // replacement or a verified omission conceals the affected base span.
    const replacement = variant.text && variant.witness !== 'G'
    if ((replacement || variant.lacks) && start?.book === ref.book) {
      for (const span of spans) row(span).push({ type: 'conceal', detail, start: span.start, end: span.end })
    }
    if (start?.book === ref.book && (variant.text || variant.lacks)) {
      row(start).push({ type: 'reading', detail, offset: start.offset })
    }
  }
  for (const record of data.noted) {
    const ref = verseReference(record.ref)
    if (ref) row(ref).push({ type: 'note', detail: { record, noteOnly: true } })
  }
  return { chapters, editions, references, sources: data.sources }
}

/** Reviewed variant records filed under a verse (English numbering). */
export function hebrewVariantRecordsForVerse(index, book, chapter, verse) {
  return index?.references?.get(`${normalizedBook(book)} ${chapter}:${verse}`) || []
}

export const HEBREW_READING_STORAGE_KEY = 'heritage-hebrew-reading'

/** The chapter-wide Hebrew reading: 'variant' (default) or 'masoretic'. */
export function readStoredHebrewReading() {
  try {
    return localStorage.getItem(HEBREW_READING_STORAGE_KEY) === 'masoretic' ? 'masoretic' : 'variant'
  } catch {
    return 'variant'
  }
}

export function storeHebrewReading(reading) {
  try {
    localStorage.setItem(HEBREW_READING_STORAGE_KEY, reading === 'masoretic' ? 'masoretic' : 'variant')
  } catch {
    // Private browsing or storage disabled: the choice lasts for this visit.
  }
}

/** A per-place choice wins; otherwise the chapter-wide reading applies. */
export function hebrewVariantChoice(choices, recordId, chapterReading = 'variant') {
  return choices?.[recordId] ?? chapterReading
}

export function hebrewVariantVerseView(entries, choices, text, chapterReading = 'variant') {
  const visible = entry => hebrewVariantChoice(choices, entry.detail.record.id, chapterReading) !== 'masoretic'
  const concealedRanges = entries.filter(entry => entry.type === 'conceal' && visible(entry))
    .map(({ start, end }) => [start, text[end] === '־' ? end + 1 : end])
  const inserts = entries.filter(entry => entry.type === 'marker' || entry.type === 'note'
    || (entry.type === 'reading' && visible(entry)))
    .map(entry => ({ ...entry, offset: entry.offset ?? text.length }))
  return { inserts, concealedRanges }
}

let indexPromise
export function loadHebrewVariantIndex() {
  indexPromise ??= Promise.all([
    import('virtual:reader-hebrew-variants'),
    import('./hebrewVariantAnchors.json'),
  ]).then(([data, anchors]) => indexHebrewVariantData(data.default, anchors.default))
    .catch(error => { indexPromise = null; throw error })
  return indexPromise
}
