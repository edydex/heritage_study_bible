// Shared with Community passage entry. Heritage also accepts full BES book names.
import * as shared from '../../community-server/packages/bible-reference/index.js'
import { spanishBookNames } from '../data/spanishBookNames.js'

export * from '../../community-server/packages/bible-reference/index.js'

function normalizeSpanishBookName(name) {
  return name.toLowerCase()
    .normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/\s+/g, ' ')
    .replace(/^([1-3])\s*/, '$1 ')
}

const spanishAliases = new Map(Object.entries(spanishBookNames)
  .map(([book, name]) => [normalizeSpanishBookName(name), book]))
spanishAliases.set('salmo', 'Psalms')
spanishAliases.set('hageo', 'Haggai')

function resolveSpanishBookAlias(input) {
  const value = String(input || '').trim()
  const alias = value.match(/^(?:[1-3]\s*)?[\p{L}\p{M}]+(?:\s+[\p{L}\p{M}]+)*(?=$|[\s\d:.-])/u)?.[0]
  if (!alias) return null

  const book = spanishAliases.get(normalizeSpanishBookName(alias))
  if (!book) return null
  const rest = value.slice(alias.length).trim().replace(/^\.\s*(?=\d)/, '')
  return { alias: alias.toLowerCase(), book, rest }
}

function canonicalSpanishReference(input) {
  const match = resolveSpanishBookAlias(input)
  if (!match || shared.resolveBookAliasPrefix(input)) return input
  return match.rest ? `${match.book} ${match.rest}` : match.book
}

export function resolveBookAliasPrefix(input) {
  return shared.resolveBookAliasPrefix(input) || resolveSpanishBookAlias(input)
}

export function getBookReferenceChoices(input) {
  return shared.getBookReferenceChoices(canonicalSpanishReference(input))
}

export function parseBibleReference(input, defaultBook = null) {
  return shared.parseBibleReference(canonicalSpanishReference(input), defaultBook)
}
