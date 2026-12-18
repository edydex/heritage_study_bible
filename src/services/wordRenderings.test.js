import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, expect, it, vi } from 'vitest'
import manifest from '../../public/data/original-languages/renderings/index.json'
import { greekWordLinkTranslations, hebrewWordLinkTranslations } from '../data/originalLanguages'
import { textSourceId } from '../utils/translationDisplay'

const publicFile = url => resolve('public', decodeURIComponent(String(url)).replace(/^\//, ''))
beforeEach(() => {
  vi.resetModules()
  vi.stubGlobal('fetch', vi.fn(async url => existsSync(publicFile(url))
    ? { ok: true, status: 200, json: async () => JSON.parse(readFileSync(publicFile(url), 'utf8')) }
    : { ok: false, status: 404 }))
})
const lemmaId = (concordance, strong) => Object.entries(concordance.lemmas)
  .find(([, lemma]) => lemma.strongs?.some(value => String(Number(value)) === strong))[0]

it('has current counts for every linked translation', () => {
  const editions = [
    ...greekWordLinkTranslations.map(id => `${textSourceId(id).toLowerCase()}-nt`),
    ...hebrewWordLinkTranslations.map(id => `${textSourceId(id).toLowerCase()}-ot`),
  ]
  expect(Object.keys(manifest.editions).sort()).toEqual([...new Set(editions)].sort())
  const stale = []
  for (const [edition, entry] of Object.entries(manifest.editions)) {
    expect(readdirSync(`public/data/original-languages/renderings/${edition}`)).toHaveLength(entry.shards)
    expect(Object.keys(entry.inputs).some(path => path.includes('word-links/')), edition).toBe(true)
    for (const [path, sha256] of Object.entries(entry.inputs)) {
      if (!existsSync(path) || createHash('sha256').update(readFileSync(path)).digest('hex') !== sha256) stale.push(`${edition}: ${path}`)
    }
  }
  expect(stale, 'Word links or texts changed: run node scripts/word-study/build-renderings.mjs').toEqual([])
})

it('accounts for every occurrence of a lemma, and shows BSB’s main renderings of εἰς', async () => {
  const concordance = JSON.parse(readFileSync('public/data/original-languages/greek-concordance.json', 'utf8'))
  const { loadLemmaRenderings } = await import('./wordRenderings')
  const into = await loadLemmaRenderings('N1904', lemmaId(concordance, '1519'), 'BSB')
  const occurrences = concordance.books.reduce((count, book) => count + Object.values(book.verses).flat().filter(word => String(word[2]) === lemmaId(concordance, '1519')).length, 0)
  expect(into.total).toBe(occurrences)
  expect(into.renderings.reduce((count, item) => count + item.count, 0) + (into.none?.count || 0) + (into.unlinked?.count || 0)).toBe(into.total)
  expect(into.renderings.slice(0, 4).map(item => item.label)).toEqual(['to', 'into', 'in', 'for'])
  // Colossians 4:11: "fellow workers for the kingdom of God".
  expect(into.renderings.find(item => item.label === 'for').verses.has('Colossians:4:11')).toBe(true)
})

it('counts a Hebrew word with its prefixes and suffixes under the shared rendering, listing each exact phrase', async () => {
  const concordance = JSON.parse(readFileSync('public/data/original-languages/hebrew-concordance.json', 'utf8'))
  const { loadLemmaRenderings } = await import('./wordRenderings')
  const id = Object.entries(concordance.lemmas).find(([, lemma]) => lemma.lemma === 'H2617 a')[0]
  const devotion = await loadLemmaRenderings('WLC-OSHB', id, 'BSB')
  expect(devotion.renderings[0]).toMatchObject({ label: 'loving devotion' })
  expect(devotion.renderings[0].forms.map(item => item.form)).toEqual(expect.arrayContaining(['loving devotion', 'His loving devotion', 'in loving devotion']))
  expect(devotion.renderings[0].count).toBe(devotion.renderings[0].forms.reduce((count, item) => count + item.count, 0))
  expect(devotion.renderings[0].verses.has('Psalms:136:1')).toBe(true)
})

it('shows UHT counts in UHT spelling, from UKRK’s links', async () => {
  const concordance = JSON.parse(readFileSync('public/data/original-languages/greek-concordance.json', 'utf8'))
  const { loadLemmaRenderings } = await import('./wordRenderings')
  const id = lemmaId(concordance, '3056')
  const [ukrk, uht] = await Promise.all([loadLemmaRenderings('N1904', id, 'UKRK'), loadLemmaRenderings('N1904', id, 'UHT')])
  expect(uht.total).toBe(ukrk.total)
  expect(ukrk.renderings.some(item => item.label === 'слові')).toBe(true)
  expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/renderings\/ukrk-nt\/\d\d\.json$/))
})

it('agrees with the verses Word Study highlights', async () => {
  const concordance = JSON.parse(readFileSync('public/data/original-languages/greek-concordance.json', 'utf8'))
  const corpus = JSON.parse(readFileSync('public/data/original-languages/greek-nt-n1904.json', 'utf8'))
  const { greekOccurrences, loadOccurrenceTranslations, occurrenceKey } = await import('./wordStudy')
  const { loadLemmaRenderings } = await import('./wordRenderings')
  for (const [strong, translationId] of [['3056', 'BSB'], ['3056', 'SYNO-W'], ['26', 'KJV']]) {
    const id = lemmaId(concordance, strong)
    const rows = greekOccurrences(concordance, corpus, id).slice(0, 60)
    const [{ results }, renderings] = await Promise.all([loadOccurrenceTranslations(rows, 'N1904', translationId), loadLemmaRenderings('N1904', id, translationId)])
    for (const row of rows) {
      const counted = renderings.renderings.some(item => item.verses.has(occurrenceKey(row)))
      expect(counted, `${translationId} ${occurrenceKey(row)}`).toBe(results[occurrenceKey(row)].status === 'matched')
    }
  }
})

it('reports a file built from another concordance instead of showing wrong verses', async () => {
  const concordance = JSON.parse(readFileSync('public/data/original-languages/greek-concordance.json', 'utf8'))
  const shard = JSON.parse(readFileSync('public/data/original-languages/renderings/bsb-nt/00.json', 'utf8'))
  vi.stubGlobal('fetch', vi.fn(async url => String(url).includes('/renderings/')
    ? { ok: true, json: async () => ({ ...shard, concordance: { ...shard.concordance, revision: 'other' } }) }
    : { ok: true, json: async () => concordance }))
  const { loadLemmaRenderings } = await import('./wordRenderings')
  await expect(loadLemmaRenderings('N1904', '0', 'BSB')).rejects.toThrow('do not match')
  await expect(loadLemmaRenderings('N1904', '0', 'LSV')).rejects.toThrow()
  expect(await loadLemmaRenderings('TR', '0', 'BSB')).toBeNull()
})
