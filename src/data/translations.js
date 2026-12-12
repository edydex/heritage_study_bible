import { originalLanguages, hebrewOriginalBooks, greekNtSource, NESTLE_1904 } from './originalLanguages'
import { UKRK_DISPLAY_ABBR } from '../utils/translationDisplay.js'

/**
 * Available Bible translations.
 * All translations are lazy-fetched from /data/translations/<id>.json.
 */
export const translations = [
  {
    id: 'LSV',
    greekSource: 'Textus Receptus / Majority Text',
    abbr: 'LSV',
    name: 'Literal Standard Version',
    description: 'Modern literal translation (2020)',
    language: 'English',
    versification: 'western',
    license: 'CC BY-SA 4.0',
    attribution: 'Literal Standard Version, © 2020 Covenant Press. Licensed under CC BY-SA 4.0.',
  },
  {
    id: 'BSB',
    greekSource: 'Critical-text tradition',
    abbr: 'BSB',
    name: 'Berean Standard Bible',
    description: 'Clear and accurate modern English',
    language: 'English',
    versification: 'western',
    license: 'Public Domain (CC0)',
    attribution: null,
  },
  {
    id: 'KJV',
    greekSource: 'Textus Receptus',
    abbr: 'KJV',
    name: 'King James Version',
    description: 'Classic English translation (1611)',
    language: 'English',
    versification: 'western',
    license: 'Public Domain',
    attribution: null,
  },
  {
    id: 'SYNO-W',
    greekSource: 'Textus Receptus readings (exact edition unconfirmed)',
    abbr: 'SYNO-W',
    name: 'Russian Synodal (Western Aligned)',
    description: 'Russian Synodal with western verse alignment',
    language: 'Russian',
    versification: 'western',
    sourceVersification: 'synodal',
    license: 'Public Domain',
    attribution: 'Russian Synodal (russyn) from eBible.org, remapped to western versification.',
    mappingArtifacts: {
      nativeToCanonical: 'data/versification/SYNO-W.native-to-canonical.json',
      canonicalToNative: 'data/versification/SYNO-W.canonical-to-native.json',
    },
  },
  {
    id: 'UKRK',
    greekSource: 'Textus Receptus readings (exact edition unconfirmed)',
    abbr: UKRK_DISPLAY_ABBR,
    name: 'Ukrainian Kulish/Pulyui (Revised)',
    description: 'Historical Ukrainian translation with selected spelling updates',
    language: 'Ukrainian',
    versification: 'ukr1871',
    license: 'Public Domain',
    attribution: 'Based on eBible.org’s ukr1871 edition, credited to Kulish, Nechui-Levytsky and Pulyui. Heritage modernizes selected uses of ї in the reader.',
  },
  {
    id: 'BES',
    abbr: 'BES',
    name: 'La Biblia en Español Sencillo',
    description: 'Español latinoamericano · 2.ª edición (2026)',
    language: 'Spanish',
    versification: 'western',
    greekSource: 'Exact edition unconfirmed',
    license: 'Public Domain',
    attribution: 'La Biblia en Español Sencillo 2026. Traducción y edición de Irma Flores, AudioBiblia.org. Dominio público. Fuente: eBible.org/spabes/.',
  },
]

export const parallelTranslations = [...translations, originalLanguages]

export const DEFAULT_TRANSLATION = 'BSB'

// Module-level cache for loaded translations
const translationCache = new Map()
const versificationCache = new Map()
const verseLayoutCache = new Map()

export function getTranslationById(translationId) {
  return parallelTranslations.find(t => t.id === translationId) || null
}

/**
 * Load a translation's Bible data. Returns cached version if already loaded.
 * For ORIGINAL, Old Testament books load their Hebrew/Aramaic file; the New
 * Testament loads the chosen Greek source (`greekSource`, Nestle 1904 by default).
 */
export async function loadTranslation(translationId, bookName, { greekSource = NESTLE_1904 } = {}) {
  const originalBookFile = translationId === 'ORIGINAL' ? hebrewOriginalBooks[bookName] : null
  const greek = translationId === 'ORIGINAL' && !originalBookFile ? greekNtSource(greekSource) : null
  const cacheKey = originalBookFile ? `ORIGINAL:${bookName}` : greek && greek.id !== NESTLE_1904 ? `ORIGINAL:${greek.id}` : translationId
  // Return cached
  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey)
  }

  // Fetch from public/data/translations/<ID>.json
  const url = translationId === 'ORIGINAL'
    ? originalBookFile ? `${import.meta.env.BASE_URL}data/original-languages/hebrew/${originalBookFile}` : `${import.meta.env.BASE_URL}data/original-languages/${greek.file}`
    : `${import.meta.env.BASE_URL}data/translations/${translationId}.json`
  const resp = await fetch(url)
  if (!resp.ok) throw new Error(`Failed to load ${translationId}: ${resp.status}`)
  const data = await resp.json()
  if (greek && greek.id !== NESTLE_1904 && data.sources?.[0]?.id !== greek.id) throw new Error(`Greek source does not match ${greek.id}.`)
  translationCache.set(cacheKey, data)
  return data
}

/**
 * Load optional source-backed paragraph/poetry metadata. Translation text files
 * intentionally stay compact, so richer USFM layout is stored separately.
 */
export async function loadTranslationLayout(translationId) {
  if (translationId === 'ORIGINAL') return null
  if (verseLayoutCache.has(translationId)) {
    return verseLayoutCache.get(translationId)
  }

  const url = `${import.meta.env.BASE_URL}data/verse-layout/${translationId}.json`
  try {
    const resp = await fetch(url)
    if (resp.status === 404) {
      verseLayoutCache.set(translationId, null)
      return null
    }
    if (!resp.ok) throw new Error(`Failed to load ${translationId} layout: ${resp.status}`)
    const data = await resp.json()
    const verses = data?.verses || null
    verseLayoutCache.set(translationId, verses)
    return verses
  } catch (error) {
    console.warn(`Optional verse layout unavailable for ${translationId}:`, error)
    verseLayoutCache.set(translationId, null)
    return null
  }
}

/**
 * Load optional versification mapping artifacts for a translation.
 * direction: "nativeToCanonical" | "canonicalToNative"
 */
export async function loadVersificationMap(translationId, direction = 'nativeToCanonical') {
  const meta = getTranslationById(translationId)
  const mapPath = meta?.mappingArtifacts?.[direction]
  if (!mapPath) return null

  const cacheKey = `${translationId}:${direction}`
  if (versificationCache.has(cacheKey)) {
    return versificationCache.get(cacheKey)
  }

  const normalizedPath = mapPath.replace(/^\/+/, '')
  const url = `${import.meta.env.BASE_URL}${normalizedPath}`
  const resp = await fetch(url)
  if (!resp.ok) throw new Error(`Failed to load versification map ${translationId}/${direction}: ${resp.status}`)
  const data = await resp.json()
  versificationCache.set(cacheKey, data)
  return data
}
