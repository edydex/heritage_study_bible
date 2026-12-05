// Reads a Berean Standard Bible footnote into display parts without changing
// what it says. Each part keeps `source`, the exact characters of the note it
// came from; joining every part's source gives the note back unchanged. Parts
// with an empty source are punctuation added for display (a colon, or the
// word "manuscripts" after "most MT").

const MOST_MT = 'Most medieval Hebrew manuscripts of the Masoretic tradition.'

export const WITNESS_TERMS = {
  mt: {
    name: 'Masoretic Text',
    explanation: 'The standard Hebrew text, copied and given vowel signs by Jewish scribes (the Masoretes) between about AD 600 and 1000. Our Hebrew is the Leningrad Codex, AD 1008.',
  },
  mostMt: { name: 'Masoretic manuscripts', explanation: MOST_MT },
  hebrewManuscripts: { name: 'Hebrew manuscripts', explanation: 'Medieval Hebrew manuscripts of the Masoretic tradition; the note says how many (most, some, one).' },
  dss: {
    name: 'Dead Sea Scrolls',
    explanation: 'Hebrew manuscripts found near the Dead Sea from 1947, copied between about 250 BC and AD 70: the oldest surviving copies of Old Testament books.',
  },
  lxx: {
    name: 'Septuagint',
    explanation: 'The Greek translation of the Old Testament, begun in Alexandria in the 3rd century BC. The New Testament often quotes it.',
  },
  sp: {
    name: 'Samaritan Pentateuch',
    explanation: 'The Samaritans’ Hebrew text of Genesis to Deuteronomy, in their own script.',
  },
  syriac: {
    name: 'Syriac',
    explanation: 'The Peshitta, the translation into Syriac (a form of Aramaic) used by the Syriac-speaking churches, from about the 2nd century AD.',
  },
  vulgate: {
    name: 'Vulgate',
    explanation: 'Jerome’s Latin translation, made about AD 390–405, largely from the Hebrew.',
  },
  targum: { name: 'Targum', explanation: 'Aramaic paraphrases of Scripture read in the synagogues.' },
  greekRevisions: {
    name: 'Aquila, Symmachus, Theodotion',
    explanation: 'Greek translations from the 2nd century AD that follow the Hebrew closely; known mostly from fragments.',
  },
}

// The witness codes used by the Hebrew variant layer.
export const VARIANT_WITNESS_TERMS = { Q: 'dss', G: 'lxx', S: 'sp' }

// Witnesses for which the app has no text of its own.
export const TEXTLESS_WITNESS_TERMS = ['syriac', 'vulgate', 'targum', 'greekRevisions']

const END = '(?=$|[\\s,;()])'
const WITNESS = new RegExp([
  'Dead Sea Scrolls', 'Samaritan Pentateuch', 'Septuagint',
  '(?:Aramaic )?Targums?(?: (?:Yonaton|Jonathan|Onkelos|Neofiti))?',
  'MT', 'DSS', 'LXX', 'SP', 'Syriac', 'Vulgate', 'Aquila', 'Symmachus', 'Theodotion',
  'Hebrew', 'Aramaic', 'Greek',
].map(name => `(?:${name})${END}`).join('|'), 'y')
const QUALIFIERS = /(?:(?:a few|few|most|some|many|several|one|two|three|four|other|late)\s+)+/iy
const SUFFIX = /\s+(?:manuscripts?|texts|sources)(?=$|[\s,;()])/iy
const SEPARATOR = /,\s+and\s+|,\s+or\s+|\s+and\s+|\s+or\s+|,\s+/y
const CROSS_REFERENCE = /\s*\((?:see|also|as in|cf\.?)\b[^()]*\)/iy
const VERB = /\s+(do(?:es)? not include|do(?:es)? not contain|includes?|lacks?|contains?)(?=\s|$)/y
const LEAD = /^(Or|or|Literally|literally)\s+/

// Words that show a phrase is a comment about the text, not a reading of it.
const COMMENTARY = new RegExp([
  '\\b(?:MT|DSS|LXX|SP|Syriac|Vulgate|Targums?|Septuagint|Masoretic|Aquila|Symmachus|Theodotion|Hebrew|Aramaic|Greek|Samaritan)\\b',
  '\\bmanuscripts?\\b', '\\btranslators?\\b', '\\b[Cc]ited\\b', '\\b[Ss]ee also\\b', '\\bSee\\b',
  '\\bsee (?:verses?|chapter|[1-3]? ?[A-Z][a-z]+ \\d)', '\\b[Tt]hat is,', '\\b[Ll]iterally\\b',
  '\\b(?:probably|possibly|approximately|variant|alternate|reading|wordplay|transliteration)\\b',
  '\\bis (?:also )?(?:translated|rendered|the title|a variant|the name)\\b', '\\bare variants\\b', '\\bmeans\\b',
  '\\bsounds like\\b', '\\bverses? \\d', '\\bin verse\\b', '[“"]',
].join('|'))
const TRAILING_SENTENCE = /[.?!”’]\s+(?=(?:Cited in|cited in|See |see also)\b)/
const TRAILING_COMMENT = /,\s+(?:which means|which sounds like|a variant|another name|an alternate|that is|translated|as in|also in|similarly|here and|twice|or possibly|or perhaps|or probably)\b/
const NOT_A_READING = /^(?:this|these|only)\b/
const SENTENCE_BREAK = /[.?!][”’]?\s+[A-Z“‘]/
// A reading by name, as opposed to "Hebrew X" or "Greek X" for a word.
const TEXT_WITNESS = new Set(['mt', 'mostMt', 'hebrewManuscripts', 'dss', 'lxx', 'sp', 'syriac', 'vulgate', 'targum', 'greekRevisions'])

function matchAt(pattern, text, index) {
  pattern.lastIndex = index
  return pattern.exec(text)
}

function termFor(name, qualifier, suffix) {
  if (name === 'MT') return /^most\b/i.test(qualifier.trim()) ? 'mostMt' : 'mt'
  if (name === 'Hebrew') return suffix && /manuscript/i.test(suffix) ? 'hebrewManuscripts' : null
  if (name === 'DSS' || name === 'Dead Sea Scrolls') return 'dss'
  if (name === 'LXX' || name === 'Septuagint') return 'lxx'
  if (name === 'SP' || name === 'Samaritan Pentateuch') return 'sp'
  if (name === 'Syriac') return 'syriac'
  if (name === 'Vulgate') return 'vulgate'
  if (/Targum/.test(name)) return 'targum'
  if (/^(?:Aquila|Symmachus|Theodotion)$/.test(name)) return 'greekRevisions'
  return null
}

const ABBREVIATIONS = { DSS: 'Dead Sea Scrolls', LXX: 'Septuagint', SP: 'Samaritan Pentateuch' }

/** One witness with its qualifier ("most") and suffix ("manuscripts"). */
function readItem(text, index) {
  const qualifier = matchAt(QUALIFIERS, text, index)?.[0] || ''
  const witness = matchAt(WITNESS, text, index + qualifier.length)
  if (!witness) return null
  const name = witness[0]
  let end = index + qualifier.length + name.length
  const suffix = matchAt(SUFFIX, text, end)?.[0] || ''
  end += suffix.length
  const term = termFor(name, qualifier, suffix)
  const parts = []
  if (qualifier) parts.push({ kind: 'text', text: qualifier, source: qualifier })
  if (term === 'hebrewManuscripts') {
    parts.push({ kind: 'witness', term, text: name + suffix, source: name + suffix, bold: true })
    return { parts, end, qualifier, suffix: '' }
  }
  if (name === 'MT') {
    const bare = !qualifier && !suffix
    parts.push({ kind: 'witness', term, text: bare ? 'Masoretic Text' : 'Masoretic', source: name, bold: true })
    if (suffix) parts.push({ kind: 'text', text: suffix, source: suffix })
    // "most MT" means most Masoretic manuscripts.
    else if (qualifier) parts.push({ kind: 'text', text: ' manuscripts', source: '' })
    return { parts, end, qualifier, suffix: suffix || qualifier ? ' manuscripts' : '' }
  }
  parts.push({ kind: 'witness', term, text: ABBREVIATIONS[name] || name, source: name, bold: true })
  if (suffix) parts.push({ kind: 'text', text: suffix, source: suffix })
  return { parts, end, qualifier, suffix }
}

/** A list such as "DSS, LXX, Vulgate, and Syriac" at the start of `text`. */
function readWitnessList(text) {
  const first = readItem(text, 0)
  if (!first) return null
  const items = [first]
  let end = first.end
  for (;;) {
    const separator = matchAt(SEPARATOR, text, end)
    if (!separator) break
    const item = readItem(text, end + separator[0].length)
    if (!item) break
    items.push({ ...item, separator: separator[0] })
    end = item.end
  }
  const parts = []
  items.forEach((item, index) => {
    if (index > 0) {
      const previous = items[index - 1]
      // "DSS, LXX, Vulgate, and Syriac" reads "…, Vulgate and Syriac".
      const shown = item.separator.replace(/^,\s+(and|or)\s+$/, ' $1 ')
      parts.push({ kind: 'text', text: shown, source: item.separator, bold: !previous.suffix && !item.qualifier })
    }
    parts.push(...item.parts)
  })
  return { parts, end, textWitness: parts.some(part => TEXT_WITNESS.has(part.term)) }
}

function splitAlternatives(reading) {
  const pieces = reading.split(' or ')
  const firstWord = value => value.trim().split(/\s+/)[0].replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()
  const alternatives = [pieces[0]]
  for (const piece of pieces.slice(1)) {
    const previous = alternatives.at(-1)
    if (piece && previous && (firstWord(piece) === firstWord(alternatives[0]) || /[.!?]$/.test(previous))) alternatives.push(piece)
    else alternatives[alternatives.length - 1] += ` or ${piece}`
  }
  return alternatives
}

function trailingParenthesis(reading) {
  if (!reading.endsWith(')')) return -1
  let depth = 0
  for (let index = reading.length - 1; index >= 0; index -= 1) {
    if (reading[index] === ')') depth += 1
    if (reading[index] === '(') depth -= 1
    if (depth === 0) {
      const inside = reading.slice(index + 1, -1)
      const comment = COMMENTARY.test(inside) || /^(?:also|as in|cf)\b/i.test(inside)
      return index > 0 && comment ? index : -1
    }
  }
  return -1
}

/** Quote a reading, keep trailing comments plain; null when it is not a reading. */
function readingParts(reading, { sentences = false } = {}) {
  let core = reading
  let tail = ''
  const cut = at => { tail = core.slice(at) + tail; core = core.slice(0, at) }
  const sentence = core.search(TRAILING_SENTENCE)
  if (sentence >= 0) cut(sentence + 1)
  const parenthesis = trailingParenthesis(core)
  if (parenthesis > 0) cut(core.slice(0, parenthesis).trimEnd().length)
  const comment = core.search(TRAILING_COMMENT)
  if (comment > 0) cut(comment)
  if (!core.trim() || COMMENTARY.test(core.replace(/^[“"‘']/, ''))) return null
  // A second sentence after "Or …" or "Hebrew …" is usually a comment.
  if (!sentences && SENTENCE_BREAK.test(core)) return null
  const parts = []
  if (/^[“"‘']/.test(core)) parts.push({ kind: 'text', text: core, source: core })
  else {
    splitAlternatives(core).forEach((alternative, index) => {
      if (index > 0) parts.push({ kind: 'text', text: ' or ', source: ' or ' })
      parts.push({ kind: 'quote', text: alternative, source: alternative })
    })
  }
  if (tail) parts.push({ kind: 'text', text: tail, source: tail })
  return parts
}

function witnessSegment(text) {
  const list = readWitnessList(text)
  if (!list) return null
  const parts = [...list.parts]
  let index = list.end
  for (let reference; (reference = matchAt(CROSS_REFERENCE, text, index));) {
    parts.push({ kind: 'text', text: reference[0], source: reference[0] })
    index += reference[0].length
  }
  const rest = text.slice(index)
  if (!rest.trim()) {
    if (rest) parts.push({ kind: 'text', text: rest, source: rest })
    return parts
  }
  const verb = matchAt(VERB, text, index)
  if (verb) {
    parts.push({ kind: 'text', text: verb[0], source: verb[0] })
    const object = text.slice(index + verb[0].length)
    const space = object.match(/^\s*/)[0]
    const value = object.slice(space.length)
    if (!value || NOT_A_READING.test(value)) {
      if (object) parts.push({ kind: 'text', text: object, source: object })
      return parts
    }
    const reading = readingParts(value, { sentences: list.textWitness })
    if (!reading) return null
    parts.push({ kind: 'text', text: space, source: space }, ...reading)
    return parts
  }
  const space = rest.match(/^\s+/)?.[0]
  const value = rest.slice(space?.length || 0)
  // "Syriac and over all…": a reading cannot be told from a longer list.
  if (!space || /^(?:and|or)\b|^[,.:—–-]/.test(value)) return null
  const reading = readingParts(value, { sentences: list.textWitness })
  if (!reading) return null
  parts.push({ kind: 'text', text: ':', source: '' }, { kind: 'text', text: space, source: space }, ...reading)
  return parts
}

function leadSegment(text) {
  const lead = text.match(LEAD)
  if (!lead) return null
  const reading = readingParts(text.slice(lead[0].length))
  if (!reading) return null
  return [{ kind: 'text', text: lead[0], source: lead[0] }, ...reading]
}

function parseSegment(raw) {
  const space = raw.match(/^\s*/)[0]
  const text = raw.slice(space.length)
  const parts = text && (witnessSegment(text) || leadSegment(text))
  const lead = space ? [{ kind: 'text', text: space, source: space }] : []
  if (parts) return { parsed: true, parts: [...lead, ...parts] }
  return { parsed: false, parts: raw ? [{ kind: 'text', text: raw, source: raw }] : [] }
}

/**
 * Split a note at ";" and read each segment. A segment that does not fit a
 * known shape is kept as printed.
 */
export function parseBsbFootnote(text = '') {
  const segments = text.split(';').map(parseSegment)
  const parts = segments.flatMap((segment, index) => index
    ? [{ kind: 'text', text: ';', source: ';' }, ...segment.parts]
    : segment.parts)
  // Adjacent plain parts read as one run; added punctuation stays its own part.
  const merged = []
  for (const part of parts) {
    const previous = merged.at(-1)
    if (part.kind === 'text' && previous?.kind === 'text' && part.source && previous.source
      && part.text === part.source && previous.text === previous.source && Boolean(previous.bold) === Boolean(part.bold)) {
      merged[merged.length - 1] = { ...previous, text: previous.text + part.text, source: previous.source + part.source }
    } else merged.push(part)
  }
  return { parsed: segments.some(segment => segment.parsed), parts: merged }
}

/** The witness terms a note names, in order of first mention. */
export function bsbFootnoteTerms(parts) {
  return [...new Set(parts.filter(part => part.kind === 'witness' && part.term).map(part => part.term))]
}

/** Plain text with **bold** runs and “quotes”, for tests and review. */
export function bsbFootnotePlainText(parts) {
  let output = ''
  let bold = false
  for (const part of parts) {
    const strong = Boolean(part.bold)
    if (strong !== bold) { output += '**'; bold = strong }
    output += part.kind === 'quote' ? `“${part.text}”` : part.text
  }
  return bold ? `${output}**` : output
}
