// UHT (Ukrainian Heritage Translation) is UKRK plus numbered revisions, listed
// in src/data/uhtRevisions.js. Until a revision changes words, UHT shares
// UKRK's text file, verse numbers, layout, word links and highlights. Every
// revision so far keeps each character offset, so those stay valid for both.
const SHARED_TEXT = { UHT: 'UKRK' }

/** The installed text a translation reads from: UHT reads UKRK's file. */
export function textSourceId(translationId) {
  return SHARED_TEXT[translationId] || translationId
}

/** True for the Kulish, Nechui-Levytsky and Pulyui text and its revisions. */
export function isKulishText(translationId) {
  return textSourceId(translationId) === 'UKRK'
}

/** True when two translations read the same installed text at the same offsets. */
export function sameSourceText(a, b) {
  return Boolean(a) && textSourceId(a) === textSourceId(b)
}

export function translationDisplayAbbr(translationId) {
  return translationId
}

// These source forms use ї for /ji/ or have an omitted historical apostrophe.
// Retain them verbatim so this spelling pass never inserts new characters.
const retainedUkrainianForms = new Set([
  'ззїли', 'ззїсти', 'іззїв', 'ізїв', 'ізїли', 'ізїмо', 'обїсть', 'обїдає',
  'вїздив', 'здоровї', 'поломї', 'полумї', 'рамї', 'семї',
])

/**
 * UHT revision 1. Zhelekhivka spelling used ї for the vowel /i/ after a soft
 * consonant. A one-for-one substitution keeps source-backed text offsets intact.
 */
export function modernizeZhelekhivka(text) {
  if (!text || !/[їЇ]/.test(text)) return text
  return text.replace(/[а-яєіїґ́ʼ’']+/giu, word => {
    if (retainedUkrainianForms.has(word.toLowerCase().replace(/́/g, ''))) return word
    return word.replace(/([бвгґджзклмнпрстфхцчшщ]́?)([їЇ])/giu,
      (_, consonant, vowel) => consonant + (vowel === 'Ї' ? 'І' : 'і'))
  })
}

/** Text as readers see it. UKRK stays exactly as published; UHT applies its revisions. */
export function translationDisplayText(translationId, text) {
  return translationId === 'UHT' ? modernizeZhelekhivka(text) : text
}
