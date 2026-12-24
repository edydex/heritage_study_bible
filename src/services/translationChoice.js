import { setStoredValue, STORAGE_KEYS } from './persistentStorage'

// Until December 2026 "UKRK-R" showed the Kulish text with modern і. That
// reading is now UHT, and UKRK shows the text as published. Readers who chose
// it keep the same text once; choosing UKRK afterwards sticks.
const UKRAINIAN_SPLIT_KEY = 'heritage-uht-split'
export function migrateUkrainianChoice(saved) {
  try {
    if (saved === 'UKRK' && localStorage.getItem(UKRAINIAN_SPLIT_KEY) !== 'done') return 'UHT'
  } catch {}
  return saved
}

/* A link may name its translations (?t=BES or ?t=KJV,BSB). They hold for this
   visit: this browser tab, or the Android app until it closes. The reader's
   saved translations stay as they were until the reader picks one. */
const LINK_KEY = 'heritage-link-translations'
let choice = null

/** { primary, secondary } as the last link named them; either may be missing. */
export function linkChoice() {
  if (!choice) {
    try { choice = JSON.parse(sessionStorage.getItem(LINK_KEY)) } catch {}
    choice ||= {}
  }
  return choice
}

function keep(next) {
  choice = next
  try {
    if (next.primary || next.secondary) sessionStorage.setItem(LINK_KEY, JSON.stringify(next))
    else sessionStorage.removeItem(LINK_KEY)
  } catch {}
}

export function followLink({ primary, secondary }) {
  keep({ ...linkChoice(), ...(primary && { primary }), ...(secondary && { secondary }) })
}

/** The reader's own translation, also while a link shows another. */
export function savedTranslation() {
  try { return localStorage.getItem(STORAGE_KEYS.translation) } catch { return null }
}

export function saveTranslation(id) {
  keep({ ...linkChoice(), primary: undefined })
  setStoredValue(STORAGE_KEYS.translation, id).catch(() => {})
  try {
    localStorage.setItem('heritage-default-translation-v2', 'done')
    localStorage.setItem(UKRAINIAN_SPLIT_KEY, 'done')
  } catch {}
}

export function saveParallelTranslation(id) {
  keep({ ...linkChoice(), secondary: undefined })
  setStoredValue(STORAGE_KEYS.parallelTranslation, id).catch(() => {})
}
