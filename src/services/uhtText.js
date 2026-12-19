// UHT's own text (public/data/translations/UHT.json, built by
// scripts/uht/build-uht.mjs) and how each verse lines up with UKRK.
// data/translations.js registers the file when it loads; everything that
// carries UKRK data over to UHT reads it here.
import { baseLength, toBaseRange, toRevisedRange } from '../utils/textAlignment'

let uht = null
let verseIndex = null

export function registerUhtText(data) {
  if (data?.translation !== 'UHT') return
  uht = data
  verseIndex = null
}

export const uhtTextLoaded = () => Boolean(uht)

function uhtVerseText(book, chapter, verse) {
  if (!uht) return null
  if (!verseIndex) {
    verseIndex = new Map()
    for (const row of uht.books) for (const chapterRow of row.chapters) for (const verseRow of chapterRow.verses) {
      verseIndex.set(`${row.name} ${chapterRow.number}:${verseRow.number}`, verseRow.text)
    }
  }
  return verseIndex.get(`${book} ${chapter}:${verse}`) ?? null
}

/** How a verse of UHT's text file lines up with UKRK's ([] if unchanged in length). */
export function uhtRegions(book, chapter, verse) {
  return uht?.alignment?.[`${book} ${chapter}:${verse}`] || []
}

// The reader shows a Psalm's printed title as row 0 and the verse it came
// from without it; those rows have their own alignment.
function titledPsalmRow(book, chapter, verse) {
  if (book !== 'Psalms') return false
  const parts = uht?.psalmTitles?.[chapter]?.remove
  if (!parts?.length) return false
  return Number(verse) === 0 || parts.some(part => part.number === Number(verse) && !part.whole)
}

/** The alignment of a row as the reader shows it. */
export function uhtDisplayRegions(book, chapter, verse) {
  if (titledPsalmRow(book, chapter, verse)) return uht.displayAlignment?.[`${book} ${chapter}:${verse}`] || []
  return uhtRegions(book, chapter, verse)
}

export const uhtPsalmTitles = () => uht?.psalmTitles || null
export const uhtTextAdditions = () => uht?.textAdditions || null
export const uhtDisputedPassageMarks = () => uht?.disputedPassageMarks || null

// ---- Saved highlights and notes ----
// UKRK and UHT share them, stored in UKRK's offsets, which never change.
// Words that exist only in UHT have no UKRK offsets; such a selection keeps
// UHT's offsets (`uhtOffsets`) and is found again by its text.

/** A UHT selection segment in the form it is saved: UKRK's offsets. */
export function toStoredUhtSegment(segment) {
  if (segment?.translationId !== 'UHT' || !uht) return segment
  const regions = uhtDisplayRegions(segment.book, segment.chapter, segment.verse)
  if (!regions.length) return segment
  const [start, end] = toBaseRange(regions, Infinity, segment.startOffset, segment.endOffset)
  return end > start ? { ...segment, startOffset: start, endOffset: end } : { ...segment, uhtOffsets: true }
}

/** A saved UKRK/UHT segment in UHT's text, or null if UHT dropped its words. */
export function storedSegmentInUht(segment) {
  if (segment.uhtOffsets || !uht) return segment
  const regions = uhtDisplayRegions(segment.book, segment.chapter, segment.verse)
  if (!regions.length) return segment
  const [start, end] = toRevisedRange(regions, Infinity, segment.startOffset, segment.endOffset)
  return end > start ? { ...segment, startOffset: start, endOffset: end } : null
}

// ---- Word links ----

/**
 * UKRK's word links for one book, moved onto UHT's text. A verse whose UKRK
 * text does not match the alignment keeps no links; a link whose words UHT
 * dropped is left out.
 */
export function uhtWordLinks(data) {
  if (!data?.verses || !uht) return data
  const verses = {}
  for (const [ref, entry] of Object.entries(data.verses)) {
    const [chapter, verse] = ref.split(':').map(Number)
    const text = uhtVerseText(data.book, chapter, verse)
    const regions = uhtRegions(data.book, chapter, verse)
    // A verse UKRK lacks has an empty entry; it stays as it is.
    if (text == null && entry.targetText === '' && !entry.groups?.length) { verses[ref] = entry; continue }
    if (text == null || typeof entry.targetText !== 'string' || baseLength(regions, text.length) !== entry.targetText.length) continue
    if (!regions.length) {
      verses[ref] = { ...entry, targetText: text }
      continue
    }
    const move = range => {
      const [start, end] = toRevisedRange(regions, text.length, range[0], range[1])
      return end > start ? [start, end] : null
    }
    const groups = (entry.groups || []).flatMap(group => {
      const targets = (group.targetRanges || [group.target]).map(move).filter(Boolean)
      if (!targets.length) return []
      const { targetRanges, studyHeads, ...rest } = group
      const heads = (studyHeads || []).map(head => ({ ...head, targetRanges: head.targetRanges.map(move).filter(Boolean) }))
        .filter(head => head.targetRanges.length)
      return [{
        ...rest,
        target: [targets[0][0], targets.at(-1)[1]],
        ...(targetRanges ? { targetRanges: targets } : {}),
        ...(heads.length ? { studyHeads: heads } : {}),
      }]
    })
    const targetNotes = entry.review?.targetNotes?.flatMap(note => {
      const range = move([note.startOffset, note.endOffset])
      return range ? [{ ...note, startOffset: range[0], endOffset: range[1] }] : []
    })
    verses[ref] = {
      ...entry,
      targetText: text,
      groups,
      ...(entry.review ? { review: { ...entry.review, ...(targetNotes ? { targetNotes } : {}) } } : {}),
    }
  }
  return { ...data, targetId: 'UHT', verses }
}
