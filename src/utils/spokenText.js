// Words as a narrator says them, for matching verse timings to the shown text.
// Accents and apostrophes are ignored, so Spanish "Señor" matches "senor".
export const normalizeSpokenText = text => (String(text).normalize('NFD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/[’']/g, '').match(/[a-z0-9]+/g) || []).join(' ')
