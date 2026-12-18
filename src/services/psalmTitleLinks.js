import localizedSuperscriptions from '../data/psalm-superscriptions-localized.json'
import { withPsalmSuperscriptionVerse } from '../utils/psalmSuperscriptions'
import { textSourceId } from '../utils/translationDisplay'

// The reader shows a Psalm title as its own row 0. Some translations print
// the title inside verse 1 (UKRK, part of SYNO-W) or as whole verses (UKRK
// Psalm 60), and their word links keep those installed rows. These helpers
// give the word-link code the rows the reader shows.

export function displayedPsalmsBook(book, translationId) {
  if (book?.name !== 'Psalms') return book
  return { ...book, chapters: book.chapters.map(chapter => withPsalmSuperscriptionVerse(chapter, 'Psalms', translationId)) }
}

const reference = (ref, entry) => {
  if (entry.sourceReference) return entry.sourceReference
  const [chapter, verse] = ref.split(':').map(Number)
  return { chapter, verse }
}

// Keep the part of each range inside [start, end), moved by `shift`.
const within = (ranges, start, end, shift) => ranges
  .map(([from, to]) => [Math.max(from, start), Math.min(to, end)])
  .filter(([from, to]) => to > from)
  .map(([from, to]) => [from + shift, to + shift])

function pieceGroups(entry, start, end, shift) {
  return entry.groups.flatMap(group => {
    const targets = within(group.targetRanges || [group.target], start, end, shift)
    if (!targets.length) return []
    const { id, target, targetRanges, studyHeads, ...rest } = group
    const heads = (studyHeads || []).map(head => ({ ...head, targetRanges: within(head.targetRanges, start, end, shift) }))
      .filter(head => head.targetRanges.length)
    return [{ ...rest, target: [targets[0][0], targets.at(-1)[1]], ...(targets.length > 1 ? { targetRanges: targets } : {}), ...(heads.length ? { studyHeads: heads } : {}) }]
  })
}

const pieceNotes = (notes, start, end, shift) => (notes || []).flatMap(note => {
  const [range] = within([[note.startOffset, note.endOffset]], start, end, shift)
  return range ? [{ ...note, startOffset: range[0], endOffset: range[1] }] : []
})

// A source note without its own reference belongs to the entry's source verse.
const explicitSourceNotes = (ref, entry) => (entry.review?.sourceNotes || []).map(note =>
  Number.isInteger(note.chapter) && Number.isInteger(note.verse) ? note : { ...reference(ref, entry), ...note })

// Move each Psalm title's links into row 0 and rebase the rest of its verse.
// Groups must carry their source anchors (expandCompactWordLinks adds them).
// A chapter whose installed rows do not match the title data is left alone;
// its verses then fail the reader's exact-text check and stay unlinked.
export function projectPsalmTitleLinks(data, translationId) {
  const titles = localizedSuperscriptions[textSourceId(translationId)]
  if (data?.book !== 'Psalms' || !titles || !data.verses) return data
  const verses = { ...data.verses }
  for (const [chapter, title] of Object.entries(titles)) {
    const parts = title.remove || []
    if (!parts.length || verses[`${chapter}:0`]) continue
    const pieces = []
    let text = ''
    for (const part of parts) {
      const ref = `${chapter}:${part.number}`, entry = verses[ref]
      if (!entry || entry.sourceAbsent || !entry.groups?.every(group => group.sourceAnchors?.length)
        || !(part.whole ? entry.targetText === part.text : entry.targetText.startsWith(part.text))) break
      const piece = part.whole ? part.text : part.text.trimEnd()
      const offset = text ? text.length + 1 : 0
      text = text ? `${text} ${piece}` : piece
      pieces.push({ ref, entry, part, offset, length: piece.length })
    }
    if (pieces.length !== parts.length || text !== title.text) continue
    const [first] = pieces
    const titleEntry = {
      sourceText: first.entry.sourceText,
      sourceReference: reference(first.ref, first.entry),
      targetText: text,
      groups: [],
      review: {
        ...first.entry.review,
        sourceNotes: [],
        targetNotes: [],
        completeAccounting: pieces.every(({ entry }) => entry.review?.completeAccounting === true),
      },
    }
    for (const { ref, entry, part, offset, length } of pieces) {
      titleEntry.groups.push(...pieceGroups(entry, 0, length, offset))
      titleEntry.review.targetNotes.push(...pieceNotes(entry.review?.targetNotes, 0, length, offset))
      if (part.whole) {
        titleEntry.review.sourceNotes.push(...explicitSourceNotes(ref, entry))
        delete verses[ref]
        continue
      }
      const cut = part.text.length
      verses[ref] = {
        ...entry,
        targetText: entry.targetText.slice(cut),
        groups: pieceGroups(entry, cut, entry.targetText.length, -cut).map((group, id) => ({ ...group, id })),
        review: { ...entry.review, targetNotes: pieceNotes(entry.review?.targetNotes, cut, entry.targetText.length, -cut) },
      }
    }
    titleEntry.groups = titleEntry.groups.map((group, id) => ({ ...group, id }))
    verses[`${chapter}:0`] = titleEntry
  }
  return { ...data, verses }
}
