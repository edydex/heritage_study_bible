// The UHT build: UKRK with revisions applied, and everything carried across.
// scripts/uht/build-uht.mjs writes the result; tests run it with extra
// revisions to check that a revision which changes lengths keeps everything
// lined up.
import { applyEdits, regionsOf, startAlignment, toRevisedRange } from '../../src/utils/textAlignment.js'

const wordPattern = /[\p{L}\p{M}ʼ'’]+/gu
const touches = (token, [start, end]) => {
  const tokenEnd = token.index + token[0].length
  return start === end ? token.index <= start && start <= tokenEnd : token.index < end && tokenEnd > start
}
const piece = part => (part.whole ? part.text : part.text.trimEnd())

/**
 * ukrk: the UKRK translation file; additions, marks: UKRK's [[ ]] marks by
 * verse; titles: UKRK's localized Psalm titles; revisions: in order.
 */
export function buildUht({ ukrk, additions = {}, marks = {}, titles = {}, revisions, base = null }) {
  // Run every revision over one string, counting what each changes.
  function revise(text, ref, counts) {
    let state = startAlignment(text)
    revisions.forEach((revision, index) => {
      const edits = revision.edits(state.text, ref)
      if (!edits.length) return
      if (counts) {
        const tokens = [...state.text.matchAll(wordPattern)]
        counts[index].words += tokens.filter(token => edits.some(edit => touches(token, edit))).length
        counts[index].verses += 1
      }
      state = applyEdits(state, edits)
    })
    return state
  }

  const counts = revisions.map(revision => ({ number: revision.number, words: 0, verses: 0 }))
  const baseTexts = new Map(), states = new Map(), alignment = {}
  const books = ukrk.books.map(book => ({
    ...book,
    chapters: book.chapters.map(chapter => ({
      ...chapter,
      verses: chapter.verses.map(verse => {
        const ref = `${book.name} ${chapter.number}:${verse.number}`
        const state = revise(verse.text, ref, counts)
        baseTexts.set(ref, verse.text)
        states.set(ref, state)
        const regions = regionsOf(state)
        if (regions.length) alignment[ref] = regions
        return { ...verse, text: state.text }
      }),
    })),
  }))

  // A range in UKRK's text of a verse, in UHT's; null if UHT dropped its words.
  function mapRange(ref, [start, end, ...rest]) {
    const state = states.get(ref)
    const [from, to] = toRevisedRange(alignment[ref] || [], state.text.length, start, end)
    return to > from ? [from, to, ...rest] : null
  }

  // Marks keyed by verse, each with the verse text it was made for.
  function mapMarks(source) {
    const result = {}
    for (const [ref, entry] of Object.entries(source)) {
      if (baseTexts.get(ref) !== entry.text) continue
      const ranges = entry.ranges.map(range => mapRange(ref, range)).filter(Boolean)
      if (ranges.length) result[ref] = { ...entry, text: states.get(ref).text, ranges }
    }
    return result
  }

  // Psalm titles printed inside the first verse(s). The reader shows the title
  // as row 0 and the rest of the verse without it; UHT's rows line up with
  // UKRK's through the verse alignment, cut at the same title boundary.
  const psalmTitles = {}, displayAlignment = {}
  for (const [chapter, title] of Object.entries(titles)) {
    const parts = title.remove || []
    const matches = parts.every(part => {
      const text = baseTexts.get(`Psalms ${chapter}:${part.number}`)
      return text != null && (part.whole ? text === part.text : text.startsWith(part.text))
    })
    if (!parts.length || !matches || parts.map(piece).join(' ') !== title.text) {
      psalmTitles[chapter] = { ...title, text: revise(title.text, null).text }
      continue
    }
    const uhtParts = parts.map(part => {
      const ref = `Psalms ${chapter}:${part.number}`, state = states.get(ref)
      const cut = part.whole ? state.text.length : toRevisedRange(alignment[ref] || [], state.text.length, 0, part.text.length)[1]
      return { ...part, text: state.text.slice(0, cut) }
    })
    psalmTitles[chapter] = { ...title, text: uhtParts.map(piece).join(' '), remove: uhtParts }

    const titleRegions = []
    let baseOffset = 0, uhtOffset = 0
    parts.forEach((part, index) => {
      const ref = `Psalms ${chapter}:${part.number}`
      const baseLength = piece(part).length, uhtLength = piece(uhtParts[index]).length
      for (const [c0, c1, b0, b1] of alignment[ref] || []) {
        if (b0 < part.text.length && b1 > part.text.length) throw new Error(`A UHT revision crosses the end of the Psalm ${chapter} title.`)
        if (b1 <= baseLength && c1 <= uhtLength) titleRegions.push([c0 + uhtOffset, c1 + uhtOffset, b0 + baseOffset, b1 + baseOffset])
        if (!part.whole && b0 >= part.text.length) {
          const cut = uhtParts[index].text.length
          displayAlignment[ref] ||= []
          displayAlignment[ref].push([c0 - cut, c1 - cut, b0 - part.text.length, b1 - part.text.length])
        }
      }
      baseOffset += baseLength + 1
      uhtOffset += uhtLength + 1
    })
    if (titleRegions.length) displayAlignment[`Psalms ${chapter}:0`] = titleRegions
  }

  const revisionCounts = Object.fromEntries(counts.map(({ number, words, verses }) => [number, { words, verses }]))
  return {
    translation: 'UHT',
    name: 'Ukrainian Heritage Translation',
    base,
    revision: revisions.at(-1).number,
    revisions: revisionCounts,
    alignment,
    displayAlignment,
    textAdditions: mapMarks(additions),
    disputedPassageMarks: mapMarks(marks),
    psalmTitles,
    books,
  }
}
