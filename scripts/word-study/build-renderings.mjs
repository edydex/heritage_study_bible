#!/usr/bin/env node
// Builds Word Study's "translated as" counts: for every Greek (Nestle 1904)
// and Hebrew/Aramaic (OSHB) lemma, how each linked translation renders it.
//
//   node scripts/word-study/build-renderings.mjs           # all translations
//   node scripts/word-study/build-renderings.mjs BSB KJV   # some of them
//
// It reads the reader's own data through the reader's own loaders and the
// same per-occurrence matching Word Study highlights, so a count and the
// verses it filters to always agree. Rerun it whenever word links, a
// translation's text or a concordance changes; src/services/wordRenderings
// .test.js fails until the files match their inputs again.
import '../lib/appModules.mjs'
import { register } from 'node:module'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

// The reader's modules ask Vite for the site's base path.
register(`data:text/javascript,${encodeURIComponent(`
export async function load(url, context, next) {
  const result = await next(url, context)
  if (url.startsWith('file:') && url.includes('/src/') && result.format === 'module' && result.source != null) {
    const source = String(result.source)
    if (source.includes('import.meta.env')) return { ...result, source: source.replaceAll('import.meta.env.BASE_URL', '"/"').replaceAll('import.meta.env', '({})') }
  }
  return result
}`)}`)

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const publicDir = join(root, 'public')
// Every file an edition's counts depend on is recorded with its hash, so a
// test can tell when the counts are stale. The reader's loaders cache what
// they fetch; `tracked` replays a cached load's files for later editions.
const inputs = new Map()
let recorders = []
globalThis.fetch = async url => {
  const path = join(publicDir, decodeURIComponent(new URL(url, 'http://localhost/').pathname))
  if (!existsSync(path)) return { ok: false, status: 404, json: async () => { throw new Error(`Missing ${path}`) } }
  const bytes = readFileSync(path)
  const hash = createHash('sha256').update(bytes).digest('hex')
  for (const files of [inputs, ...recorders]) files.set(relative(root, path), hash)
  return { ok: true, status: 200, json: async () => JSON.parse(bytes.toString('utf8')), text: async () => bytes.toString('utf8') }
}
const loads = new Map()
async function tracked(key, load) {
  if (loads.has(key)) {
    for (const [path, hash] of loads.get(key)) inputs.set(path, hash)
    return load()
  }
  const files = new Map()
  recorders.push(files)
  try {
    const value = await load()
    loads.set(key, files)
    return value
  } finally {
    recorders = recorders.filter(item => item !== files)
  }
}

const { loadTranslation } = await import('../../src/data/translations.js')
const { loadGreekWordLinks, loadHebrewWordLinks, greekWordLinkTranslations, hebrewWordLinkTranslations } = await import('../../src/data/originalLanguages.js')
const { displayedPsalmsBook } = await import('../../src/services/psalmTitleLinks.js')
const { occurrenceWordAnchors } = await import('../../src/services/parallelWordAnchors.js')
const { baseTextId, isKulishText, modernizeZhelekhivka } = await import('../../src/utils/translationDisplay.js')
const { renderingForm, renderingKey, groupRenderingKeys } = await import('../../src/utils/renderingForms.js')
const { RENDERINGS_SCHEMA, RENDERING_SHARDS, renderingsPath, concordanceStamp } = await import('../../src/services/wordRenderings.js')

const SOURCES = [
  { id: 'N1904', testament: 'nt', concordance: 'data/original-languages/greek-concordance.json', translations: greekWordLinkTranslations },
  { id: 'WLC-OSHB', testament: 'ot', concordance: 'data/original-languages/hebrew-concordance.json', translations: hebrewWordLinkTranslations },
]
// UHT's counts come from its own text, with UKRK's links moved onto it.
const requested = process.argv.slice(2)
const wanted = id => !requested.length || requested.includes(id)
const outputRoot = join(publicDir, 'data/original-languages/renderings')
const manifestPath = join(outputRoot, 'index.json')
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { schemaVersion: RENDERINGS_SCHEMA, editions: {} }

// Data the loaders import rather than fetch: Spanish review lists and the
// Psalm titles that decide verse 0.
const moduleInputs = (sourceId, translationId) => [
  ...(translationId === 'BES' ? ['src/data/besReviewedChapters.json', 'src/data/besOtReviewedChapters.json'] : []),
  ...(sourceId === 'WLC-OSHB' ? ['src/data/psalm-superscriptions.json', 'src/data/psalm-superscriptions-localized.json'] : []),
]

const encodeRefs = indexes => [...new Set(indexes)].sort((a, b) => a - b).map(index => index.toString(36)).join(' ')

for (const source of SOURCES) {
  const concordance = await tracked(source.concordance, async () => (await fetch(source.concordance)).json())
  const verseIndex = new Map()
  for (const book of concordance.books) for (const key of Object.keys(book.verses)) verseIndex.set(`${book.name}:${key}`, verseIndex.size)
  const original = name => tracked(`ORIGINAL:${source.id}:${name || ''}`, () => loadTranslation('ORIGINAL', name))

  for (const translationId of source.translations.filter(wanted)) {
    inputs.clear()
    await tracked(source.concordance, async () => concordance)
    const started = Date.now()
    const kulish = isKulishText(translationId)
    const greekCorpus = source.id === 'N1904' ? await original() : null
    const target = await tracked(`TEXT:${translationId}`, () => loadTranslation(translationId))
    // lemma → { key → { count, refs, forms: Map(display → count) } }, plus unmatched words.
    const lemmas = new Map()
    const lemma = id => {
      if (!lemmas.has(id)) lemmas.set(id, { total: 0, keys: new Map(), none: [], unlinked: [] })
      return lemmas.get(id)
    }
    for (const book of concordance.books) {
      let alignment = null
      try {
        const links = id => () => source.id === 'N1904' ? loadGreekWordLinks(book.name, id) : loadHebrewWordLinks(book.name, id)
        // UHT's links are UKRK's, moved onto its text: record UKRK's files too,
        // even when an earlier edition in this run already loaded them.
        if (baseTextId(translationId) !== translationId) await tracked(`LINKS:${source.id}:${baseTextId(translationId)}:${book.name}`, links(baseTextId(translationId)))
        alignment = await tracked(`LINKS:${source.id}:${translationId}:${book.name}`, links(translationId))
      } catch (error) {
        if (!error.notInstalled) throw error
      }
      const targetBook = target.books.find(item => item.name === book.name)
      const displayedTarget = source.id === 'N1904' ? targetBook : displayedPsalmsBook(targetBook, translationId)
      const sourceBook = source.id === 'N1904'
        ? greekCorpus.books.find(item => item.name === book.name)
        : (await original(book.name)).books.find(item => item.name === book.name)
      const greekText = source.id === 'N1904' && new Map(sourceBook.chapters.flatMap(chapter => chapter.verses.map(verse => [`${chapter.number}:${verse.number}`, verse.text])))
      for (const [key, value] of Object.entries(book.verses)) {
        const [chapter, verse] = key.split(':').map(Number)
        const text = source.id === 'N1904' ? greekText.get(key) : value.text
        const words = source.id === 'N1904' ? value : value.words
        if (text == null) continue
        const ref = verseIndex.get(`${book.name}:${key}`)
        for (const word of words) {
          const ids = Array.isArray(word[2]) ? word[2] : [word[2]]
          const row = { book: book.name, chapter, verse, text, count: 1, ranges: [word.slice(0, 2)] }
          const result = occurrenceWordAnchors(row, alignment, displayedTarget, sourceBook, { checkedReferencesOnly: kulish })
          const phrase = result.status === 'matched' ? result.phrases.join(' … ') : ''
          const exactKey = phrase && renderingKey(kulish ? modernizeZhelekhivka(phrase) : phrase, translationId)
          for (const id of new Set(ids.map(String))) {
            const entry = lemma(id)
            entry.total++
            if (!exactKey) { (result.checked ? entry.none : entry.unlinked).push(ref); continue }
            if (!entry.keys.has(exactKey)) entry.keys.set(exactKey, { count: 0, refs: [], forms: new Map() })
            const item = entry.keys.get(exactKey)
            item.count++
            item.refs.push(ref)
            const [context] = result.contexts
            const sentenceStart = /(^|[.!?:;])[^\p{L}\p{N}]*$/u.test(context.text.slice(0, context.ranges[0][0]))
            const form = renderingForm(phrase, translationId, sentenceStart)
            item.forms.set(form, (item.forms.get(form) || 0) + 1)
          }
        }
      }
    }
    const shards = Array.from({ length: RENDERING_SHARDS }, () => ({}))
    for (const [id, entry] of lemmas) {
      const grouped = groupRenderingKeys(new Map([...entry.keys].map(([key, item]) => [key, item.count])), translationId)
      const renderings = new Map()
      for (const [key, item] of entry.keys) {
        const core = grouped.get(key)
        if (!renderings.has(core)) renderings.set(core, { count: 0, refs: [], forms: [] })
        const rendering = renderings.get(core)
        rendering.count += item.count
        rendering.refs.push(...item.refs)
        // One spelling per exact key: the most frequent capitalization.
        const [display] = [...item.forms].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]
        rendering.forms.push([display, item.count, key])
      }
      const rows = [...renderings].map(([core, rendering]) => {
        rendering.forms.sort((a, b) => (b[2] === core) - (a[2] === core) || b[1] - a[1] || a[0].localeCompare(b[0]))
        const label = rendering.forms[0][2] === core ? rendering.forms[0][0] : core
        // A rendering with one exact phrase, its label, lists no phrases.
        const forms = rendering.forms.length === 1 && rendering.forms[0][0] === label ? [] : [rendering.forms.map(([form, count]) => [form, count])]
        return [label, rendering.count, encodeRefs(rendering.refs), ...forms]
      }).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      shards[Number(id) % RENDERING_SHARDS][id] = {
        total: entry.total, renderings: rows,
        ...(entry.none.length ? { none: [entry.none.length, encodeRefs(entry.none)] } : {}),
        ...(entry.unlinked.length ? { unlinked: [entry.unlinked.length, encodeRefs(entry.unlinked)] } : {}),
      }
    }
    const edition = `${translationId.toLowerCase()}-${source.testament}`
    const dir = join(outputRoot, edition)
    rmSync(dir, { recursive: true, force: true })
    mkdirSync(dir, { recursive: true })
    shards.forEach((lemmasInShard, index) => writeFileSync(join(publicDir, renderingsPath(source.id, translationId, index)), JSON.stringify({
      schemaVersion: RENDERINGS_SCHEMA, sourceId: source.id, targetId: translationId, concordance: concordanceStamp(concordance), lemmas: lemmasInShard,
    })))
    for (const path of moduleInputs(source.id, translationId)) inputs.set(path, createHash('sha256').update(readFileSync(join(root, path))).digest('hex'))
    manifest.editions[edition] = {
      sourceId: source.id, targetId: translationId, shards: RENDERING_SHARDS,
      inputs: Object.fromEntries([...inputs].sort(([a], [b]) => a.localeCompare(b))),
    }
    console.log(`${edition}: ${lemmas.size} lemmas in ${((Date.now() - started) / 1000).toFixed(1)}s`)
  }
}
manifest.editions = Object.fromEntries(Object.entries(manifest.editions).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + '\n')
