// Public links that open a verse or passage in the web reader.
//
//   https://heritage.faith/#/john/3/16
//   https://heritage.faith/#/john/3/16-18
//   https://heritage.faith/#/john/7/53-8:11          (crosses into chapter 8)
//   https://heritage.faith/#/john/7/53-8:11?t=KJV     (one translation)
//   https://heritage.faith/#/john/7/53-8:11?t=KJV,BSB (KJV beside BSB)
//
// Verse numbers follow the English (KJV/BSB) numbering. Translation ids are
// case-insensitive. This format is public: keep accepting it.
//
// Plain ESM with explicit extensions so Node scripts can import it too.
import { bibleBooks } from '../../community-server/packages/bible-reference/books.js'

export const HERITAGE_WEB_ORIGIN = 'https://heritage.faith'

// Ids must match src/data/translations.js; ORIGINAL is Greek/Hebrew and may
// only be shown beside another translation.
export const PASSAGE_LINK_TRANSLATIONS = ['BSB', 'KJV', 'LSV', 'SYNO-W', 'UKRK', 'UHT', 'BES']
const SECONDARY_ONLY = ['ORIGINAL']
const MAX_VERSE = 200

export function bookSlug(bookName) {
  return String(bookName).toLowerCase().replace(/\s+/g, '-')
}

export function bookFromSlug(slug) {
  if (!slug) return null
  const normalized = String(slug).toLowerCase().replace(/-/g, ' ')
  return bibleBooks.find(book => book.name.toLowerCase() === normalized) || null
}

const positive = (value, min = 1) => /^\d{1,3}$/.test(value) && Number(value) >= min

/**
 * Parse the verse part of a link ("16", "16-18", "53-8:11").
 * Returns null for anything it cannot read exactly.
 */
export function parsePassageLink(bookSlugValue, chapterValue, verseSpec) {
  const book = bookFromSlug(bookSlugValue)
  if (!book || !positive(String(chapterValue))) return null
  const startChapter = Number(chapterValue)
  if (startChapter > book.chapters) return null

  const spec = String(verseSpec || '').trim().replace(/[‐-―]/g, '-').replace(/\s+/g, '')
  const match = spec.match(/^(\d{1,3})(?:-(?:(\d{1,3})[:.])?(\d{1,3}))?$/)
  if (!match) return null

  // Psalm titles are verse 0 in the reader.
  const minVerse = book.name === 'Psalms' ? 0 : 1
  if (!positive(match[1], minVerse)) return null
  const startVerse = Number(match[1])
  const endChapter = match[2] ? Number(match[2]) : startChapter
  const endVerse = match[3] ? Number(match[3]) : startVerse
  if (endChapter < startChapter || endChapter > book.chapters) return null
  if (startVerse > MAX_VERSE || endVerse > MAX_VERSE) return null
  if (endChapter === startChapter && endVerse < startVerse) return null
  if (endChapter > startChapter && endVerse < minVerse) return null

  return { book: book.name, startChapter, startVerse, endChapter, endVerse }
}

/** Read `?t=KJV` or `?t=KJV,BSB` from a router search string. */
export function parseLinkTranslations(search) {
  const value = new URLSearchParams(search || '').get('t')
  if (!value) return null
  const ids = value.split(',').map(part => part.trim().toUpperCase()).filter(Boolean)
  if (ids.length < 1 || ids.length > 2) return null
  const [primary, secondary = null] = ids
  if (!PASSAGE_LINK_TRANSLATIONS.includes(primary)) return null
  if (secondary && (secondary === primary
    || ![...PASSAGE_LINK_TRANSLATIONS, ...SECONDARY_ONLY].includes(secondary))) return null
  return { primary, secondary }
}

export function isVerseInPassage(passage, bookName, chapter, verse) {
  if (!passage || passage.book !== bookName) return false
  const c = Number(chapter), v = Number(verse)
  if (c < passage.startChapter || c > passage.endChapter) return false
  if (c === passage.startChapter && v < passage.startVerse) return false
  if (c === passage.endChapter && v > passage.endVerse) return false
  return true
}

/** "John 7:53–8:11" */
export function formatPassage(passage) {
  const { book, startChapter, startVerse, endChapter, endVerse } = passage
  const start = `${book} ${startChapter}:${startVerse}`
  if (endChapter !== startChapter) return `${start}–${endChapter}:${endVerse}`
  return endVerse !== startVerse ? `${start}–${endVerse}` : start
}

/** Route inside the hash: "/john/7/53-8:11?t=KJV,BSB". */
export function passageRoute(passage, translations = []) {
  const { book, startChapter, startVerse, endChapter, endVerse } = passage
  let verses = String(startVerse)
  if (endChapter !== startChapter) verses += `-${endChapter}:${endVerse}`
  else if (endVerse !== startVerse) verses += `-${endVerse}`
  const ids = translations.filter(Boolean)
  return `/${bookSlug(book)}/${startChapter}/${verses}${ids.length ? `?t=${ids.join(',')}` : ''}`
}

/** Full public link: "https://heritage.faith/#/john/7/53-8:11?t=KJV,BSB". */
export function passageUrl(passage, translations = [], origin = HERITAGE_WEB_ORIGIN) {
  return `${origin}/#${passageRoute(passage, translations)}`
}

/** True for "/john/3" router paths. */
export function isChapterLinkPath(pathname) {
  const parts = String(pathname || '').split('/').filter(Boolean)
  return parts.length === 2 && positive(parts[1]) && Number(parts[1]) <= (bookFromSlug(parts[0])?.chapters || 0)
}

/** True for "/john/3/16"-shaped router paths. */
export function isPassageLinkPath(pathname) {
  const parts = String(pathname || '').split('/').filter(Boolean)
  if (parts.length !== 3) return false
  try {
    return parsePassageLink(parts[0], parts[1], decodeURIComponent(parts[2])) !== null
  } catch {
    return false
  }
}
