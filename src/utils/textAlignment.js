// How a revised verse lines up with the text it was revised from.
//
// A verse's alignment lists only the regions revisions changed, in order:
// [revisedStart, revisedEnd, baseStart, baseEnd]. Between regions the two
// texts correspond character for character; a same-length spelling change
// (ї → і) keeps that correspondence and adds no region. An insertion has an
// empty base range, a deletion an empty revised range, and an unchanged verse
// has no regions at all.

function segmentsOf(regions, revisedLength) {
  const segments = []
  let c = 0, b = 0
  for (const [c0, c1, b0, b1] of regions) {
    if (c0 < c || b0 < b || c0 - c !== b0 - b || c1 < c0 || b1 < b0) throw new Error('Inconsistent text alignment.')
    if (c0 > c) segments.push({ c0: c, c1: c0, b0: b, b1: b0, aligned: true })
    segments.push({ c0, c1, b0, b1, aligned: false })
    c = c1
    b = b1
  }
  if (revisedLength < c) throw new Error('Inconsistent text alignment.')
  if (revisedLength > c) segments.push({ c0: c, c1: revisedLength, b0: b, b1: b + revisedLength - c, aligned: true })
  return segments
}

/** Length of the base text implied by a revised text's length and its regions. */
export function baseLength(regions, revisedLength) {
  return (regions || []).reduce((length, [c0, c1, b0, b1]) => length - (c1 - c0) + (b1 - b0), revisedLength)
}

// `from`/`to` are 'c' (revised) or 'b' (base). A range start excludes text
// inserted just before it; a range end excludes text inserted just after it.
// An offset inside replaced text maps to the start or end of its replacement.
function mapOffset(segments, offset, edge, from, to, total) {
  const [f0, f1, t0, t1] = [from + '0', from + '1', to + '0', to + '1']
  if (edge === 'start') {
    for (const segment of segments) {
      if (segment[f0] <= offset && offset < segment[f1]) return segment.aligned ? segment[t0] + (offset - segment[f0]) : segment[t0]
    }
    return total
  }
  if (offset <= 0) return 0
  for (const segment of segments) {
    if (segment[f0] < offset && offset <= segment[f1]) return segment.aligned ? segment[t0] + (offset - segment[f0]) : segment[t1]
  }
  return total
}

/**
 * Map a base-text range into the revised text. `revisedLength` may be
 * Infinity when only offsets inside the verse are mapped.
 */
export function toRevisedRange(regions, revisedLength, start, end) {
  if (!regions?.length) return [start, end]
  const segments = segmentsOf(regions, revisedLength)
  return [mapOffset(segments, start, 'start', 'b', 'c', revisedLength), mapOffset(segments, end, 'end', 'b', 'c', revisedLength)]
}

/** Map a revised-text range back into the base text. */
export function toBaseRange(regions, revisedLength, start, end) {
  if (!regions?.length) return [start, end]
  const segments = segmentsOf(regions, revisedLength)
  const total = baseLength(regions, revisedLength)
  return [mapOffset(segments, start, 'start', 'c', 'b', total), mapOffset(segments, end, 'end', 'c', 'b', total)]
}

// ---- Building an alignment (scripts/uht/build-uht.mjs) ----
// While revisions run, every revised character records the base character it
// came from, or -1 if a revision inserted it.

/** A verse before any revision: every character is its own base character. */
export function startAlignment(text) {
  return { text, from: Array.from(text, (_, index) => index), baseLength: text.length }
}

const wordCharacter = character => /[\p{L}\p{M}ʼ'’]/u.test(character || '')

// Trim what a replacement shares with the text it replaces, so an inserted
// apostrophe changes one letter rather than the whole word. Letters added at
// the edge of a word take in that word's neighboring letter, so the word's
// range still covers them.
function minimal(text, start, end, replacement) {
  const old = text.slice(start, end)
  let prefix = 0
  while (prefix < old.length && prefix < replacement.length && old[prefix] === replacement[prefix]) prefix++
  let suffix = 0
  while (suffix < old.length - prefix && suffix < replacement.length - prefix
    && old[old.length - 1 - suffix] === replacement[replacement.length - 1 - suffix]) suffix++
  start += prefix
  end -= suffix
  replacement = replacement.slice(prefix, replacement.length - suffix)
  if (start === end && replacement) {
    if (wordCharacter(text[start - 1]) && wordCharacter(replacement[0])) return [start - 1, end, text[start - 1] + replacement]
    if (wordCharacter(text[end]) && wordCharacter(replacement.at(-1))) return [start, end + 1, replacement + text[end]]
  }
  return [start, end, replacement]
}

/**
 * Apply one revision's edits ([start, end, replacement], offsets in the
 * current text, not overlapping). A same-length replacement keeps each
 * character's base position; any other replacement is new text.
 */
export function applyEdits(state, edits) {
  let { text } = state
  const from = [...state.from]
  const ordered = [...edits].sort((a, b) => b[0] - a[0] || b[1] - a[1])
  for (let index = 1; index < ordered.length; index++) {
    if (ordered[index][1] > ordered[index - 1][0]) throw new Error('Overlapping text edits.')
  }
  for (const edit of ordered) {
    if (edit[0] < 0 || edit[1] > text.length || edit[1] < edit[0]) throw new Error('Text edit outside the verse.')
    const [start, end, replacement] = minimal(text, ...edit)
    if (start === end && !replacement) continue
    const kept = replacement.length === end - start && from.slice(start, end).every(position => position >= 0)
    from.splice(start, end - start, ...(kept ? from.slice(start, end) : Array(replacement.length).fill(-1)))
    text = text.slice(0, start) + replacement + text.slice(end)
  }
  return { text, from, baseLength: state.baseLength }
}

/** The changed regions of a built alignment, in the stored form. */
export function regionsOf(state) {
  const regions = []
  let c = 0, b = 0
  while (c < state.text.length || b < state.baseLength) {
    if (c < state.text.length && state.from[c] === b) { c++; b++; continue }
    const c0 = c, b0 = b
    while (c < state.text.length && state.from[c] < 0) c++
    const nextBase = c < state.text.length ? state.from[c] : state.baseLength
    if (nextBase < b) throw new Error('A revision reordered text; alignments only support edits in place.')
    b = nextBase
    regions.push([c0, c, b0, b])
  }
  return regions
}

/** Edits for every match of `pattern`; `replace(match)` returns its new text. */
export function replacementEdits(text, pattern, replace) {
  const edits = []
  for (const match of text.matchAll(pattern)) {
    const replacement = replace(match)
    if (replacement !== match[0]) edits.push([match.index, match.index + match[0].length, replacement])
  }
  return edits
}
