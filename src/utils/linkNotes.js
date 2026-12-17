import { hebrewWitnessNames } from '../data/hebrewVariants'

// Reviewers' notes on unlinked words cite Hebrew variant places by record id
// ("ps-22-16") and witnesses by siglum ("[G]"). Readers see witness names and
// verse references instead. The data keeps the codes: the link builders check
// them.
const BOOKS = {
  gen: 'Gen', exod: 'Exod', lev: 'Lev', num: 'Num', deut: 'Deut', josh: 'Josh', judg: 'Judg', ruth: 'Ruth',
  '1sam': '1 Sam', '2sam': '2 Sam', '1kgs': '1 Kgs', '2kgs': '2 Kgs', '1chr': '1 Chr', '2chr': '2 Chr',
  ezra: 'Ezra', neh: 'Neh', esth: 'Esth', job: 'Job', ps: 'Ps', prov: 'Prov', eccl: 'Eccl', song: 'Song',
  isa: 'Isa', jer: 'Jer', lam: 'Lam', ezek: 'Ezek', dan: 'Dan', hos: 'Hos', joel: 'Joel', amos: 'Amos',
  obad: 'Obad', jonah: 'Jonah', mic: 'Mic', nah: 'Nah', hab: 'Hab', zeph: 'Zeph', hag: 'Hag', zech: 'Zech', mal: 'Mal',
}
const ID = `\\b(?:${Object.keys(BOOKS).join('|')})-\\d+-\\d+[a-z]?\\b`
const SIGLA = '\\[([QGS](?:\\s*[,/]\\s*[QGS])*)\\]'
const PLACE = new RegExp(`\\b(${Object.keys(BOOKS).join('|')})-(\\d+)-(\\d+)[a-z]?\\b`, 'g')
// A note that opens with the place id (and its witnesses) is about this verse.
const LEADING = new RegExp(`^\\s*(?:${SIGLA}\\s*)?${ID}(?:\\s*${SIGLA})?\\s*[.:;,]?\\s*`)
const LEADING_WITNESS = new RegExp(`^\\s*${SIGLA}()\\s*[.:;,]?\\s*`)

// Bare reviewer codes that reached the data before the builders refused them.
const CODES = {
  grammar: 'A grammatical word with no separate counterpart in the other column.',
  'supplied-grammar': 'Supplied by the grammar of the translation, with no separate Hebrew word.',
}

const witnesses = codes => codes.split(/\s*[,/]\s*/).map(code => hebrewWitnessNames[code]).filter(Boolean)
const prose = names => names.map(name => `the ${name}`).join(' and ')

export function readerLinkNote(text) {
  if (typeof text !== 'string') return text
  if (CODES[text.trim()]) return CODES[text.trim()]
  let note = text.replace(new RegExp(`\\b[Vv]ariant(?: place)? ${ID}\\s*[:;]\\s*`, 'g'), 'Variant reading: ')
  const lead = note.match(LEADING) || note.match(LEADING_WITNESS)
  if (lead) {
    const names = witnesses([lead[1], lead[2]].filter(Boolean).join(','))
    const rest = note.slice(lead[0].length)
    note = (names.length ? `${names.join(', ')}: ` : '') + rest
  }
  note = note
    .replace(PLACE, (_, book, chapter, verse) => `${BOOKS[book]} ${chapter}:${verse}`)
    .replace(new RegExp(`\\b(with|as in|like|in|from|by|agreeing with|agrees with)\\s+${SIGLA}`, 'g'),
      (_, preposition, codes) => `${preposition} ${prose(witnesses(codes))}`)
    .replace(new RegExp(SIGLA, 'g'), (_, codes) => `(${witnesses(codes).join(', ')})`)
    .replace(/\b(as in|also in|with|like|under)\s+([QGS])(?=[.,;)]|\s|$)/g, (_, preposition, code) => `${preposition} the ${hebrewWitnessNames[code]}`)
  return note ? note[0].toUpperCase() + note.slice(1) : note
}
