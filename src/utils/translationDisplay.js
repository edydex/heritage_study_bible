// UHT (Ukrainian Heritage Translation) is UKRK plus numbered revisions
// (scripts/uht/revisions.mjs), built into its own text file by
// scripts/uht/build-uht.mjs. It keeps UKRK's verse numbers, layout and word
// links, carried through an alignment of each revised verse with UKRK
// (services/uhtText.js). Saved highlights and notes in either text are kept
// in UKRK's offsets, so both texts show them and revisions never break them.
const BASE_TEXT = { UHT: 'UKRK' }

/** The published text a translation is revised from: UHT is revised from UKRK. */
export function baseTextId(translationId) {
  return BASE_TEXT[translationId] || translationId
}

/** True for the Kulish, Nechui-Levytsky and Pulyui text and its revisions. */
export function isKulishText(translationId) {
  return baseTextId(translationId) === 'UKRK'
}

/** True when two translations share saved highlights and notes. */
export function sameSourceText(a, b) {
  return Boolean(a) && baseTextId(a) === baseTextId(b)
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
 * UHT revision 1 (scripts/uht/revisions.mjs). Zhelekhivka spelling used ї for
 * the vowel /i/ after a soft consonant. Word Study and saved highlights also
 * use it to match UKRK words in either spelling.
 */
export function modernizeZhelekhivka(text) {
  if (!text || !/[їЇ]/.test(text)) return text
  return text.replace(/[а-яєіїґ́ʼ’']+/giu, word => {
    if (retainedUkrainianForms.has(word.toLowerCase().replace(/́/g, ''))) return word
    return word.replace(/([бвгґджзклмнпрстфхцчшщ]́?)([їЇ])/giu,
      (_, consonant, vowel) => consonant + (vowel === 'Ї' ? 'І' : 'і'))
  })
}
