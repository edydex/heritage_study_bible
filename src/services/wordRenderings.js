// "Translated as" counts for Word Study, built ahead of time by
// scripts/word-study/build-renderings.mjs from the installed word links.
// Each file holds the lemmas whose id falls in one shard, so a study loads
// one small file rather than every book's links.
import { greekWordLinkTranslations, hebrewWordLinkTranslations } from '../data/originalLanguages'
import { textSourceId, translationDisplayText } from '../utils/translationDisplay'
import { loadGreekConcordance, loadHebrewConcordance } from './wordStudy'

export const RENDERINGS_SCHEMA = 1
export const RENDERING_SHARDS = 64
const TESTAMENTS = { N1904: 'nt', 'WLC-OSHB': 'ot' }

export const renderingsPath = (sourceId, translationId, shard) =>
  `data/original-languages/renderings/${textSourceId(translationId).toLowerCase()}-${TESTAMENTS[sourceId]}/${String(shard).padStart(2, '0')}.json`

// Verse positions in the files are indexes into the concordance's verse
// order, so a file is used only with the concordance it was built from.
export const concordanceStamp = data => ({
  revision: data.revision, sourceSha256: data.sourceSha256 ?? null,
  lemmas: Object.keys(data.lemmas).length, verses: data.books.reduce((count, book) => count + Object.keys(book.verses).length, 0),
})

export function hasRenderings(sourceId, translationId) {
  if (sourceId === 'N1904') return greekWordLinkTranslations.includes(translationId)
  if (sourceId === 'WLC-OSHB') return hebrewWordLinkTranslations.includes(translationId)
  return false
}

const shards = new Map()
function loadShard(sourceId, translationId, shard) {
  const path = renderingsPath(sourceId, translationId, shard)
  if (!shards.has(path)) {
    shards.set(path, fetch(`${import.meta.env.BASE_URL}${path}`)
      .then(response => { if (!response.ok) throw new Error('Word counts could not load.'); return response.json() })
      .then(data => {
        if (data.schemaVersion !== RENDERINGS_SCHEMA || data.sourceId !== sourceId || data.targetId !== textSourceId(translationId)) throw new Error('Word counts do not match this translation.')
        return data
      })
      .catch(error => { shards.delete(path); throw error }))
  }
  return shards.get(path)
}

const concordances = new Map()
function concordanceIndex(sourceId) {
  if (!concordances.has(sourceId)) {
    concordances.set(sourceId, (sourceId === 'N1904' ? loadGreekConcordance() : loadHebrewConcordance()).then(data => ({
      stamp: concordanceStamp(data),
      keys: data.books.flatMap(book => Object.keys(book.verses).map(key => `${book.name}:${key}`)),
    })).catch(error => { concordances.delete(sourceId); throw error }))
  }
  return concordances.get(sourceId)
}

const sameStamp = (a, b) => ['revision', 'sourceSha256', 'lemmas', 'verses'].every(key => a?.[key] === b?.[key])

// Renderings of one lemma, most frequent first. Each rendering lists the
// exact phrases counted under it and the verses (as occurrence keys) where
// they occur. `none` counts words a checked verse leaves without a word of
// their own; `unlinked` counts words in verses without checked links.
export async function loadLemmaRenderings(sourceId, lemmaId, translationId) {
  if (!hasRenderings(sourceId, translationId) || lemmaId == null) return null
  const [data, concordance] = await Promise.all([
    loadShard(sourceId, translationId, Number(lemmaId) % RENDERING_SHARDS), concordanceIndex(sourceId),
  ])
  if (!sameStamp(data.concordance, concordance.stamp)) throw new Error('Word counts do not match the installed source.')
  const entry = data.lemmas[lemmaId]
  if (!entry) return null
  const verses = refs => new Set(refs ? refs.split(' ').map(value => concordance.keys[parseInt(value, 36)]) : [])
  const display = text => translationDisplayText(translationId, text)
  const extra = value => value ? { count: value[0], verses: verses(value[1]) } : null
  return {
    total: entry.total,
    renderings: entry.renderings.map(([label, count, refs, forms = [[label, count]]]) => ({
      label: display(label), count, verses: verses(refs), forms: forms.map(([form, formCount]) => ({ form: display(form), count: formCount })),
    })),
    none: extra(entry.none), unlinked: extra(entry.unlinked),
  }
}
