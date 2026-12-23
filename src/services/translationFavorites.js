import { useCallback, useEffect, useState } from 'react'
import { getStoredJson, setStoredJson, STORAGE_KEYS } from './persistentStorage'
import { DEFAULT_TRANSLATION, translations } from '../data/translations'

// The translation menu lists the reader's starred translations. A reader who
// has never changed the stars has one, the BSB. The menu adds the translation
// being read, and "All translations" lists the rest.
const CHANGE_EVENT = 'heritage:translation-favorites-change'
const installed = () => translations.map(translation => translation.id)
const DEFAULT_FAVORITES = [DEFAULT_TRANSLATION]

function clean(ids) {
  if (!Array.isArray(ids)) return null
  const known = new Set(installed())
  return [...new Set(ids)].filter(id => known.has(id))
}

function readNow() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.translationFavorites)
    return raw ? clean(JSON.parse(raw)) : null
  } catch {
    return null
  }
}

export function useTranslationFavorites() {
  const [stored, setStored] = useState(readNow)

  useEffect(() => {
    let active = true
    getStoredJson(STORAGE_KEYS.translationFavorites, null).then(value => {
      if (active) setStored(clean(value))
    }).catch(() => {})
    const update = event => setStored(clean(event.detail))
    window.addEventListener(CHANGE_EVENT, update)
    return () => {
      active = false
      window.removeEventListener(CHANGE_EVENT, update)
    }
  }, [])

  const favorites = stored ?? DEFAULT_FAVORITES
  const toggleFavorite = useCallback(id => {
    const current = readNow() ?? DEFAULT_FAVORITES
    const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id]
    // Keep the menu in the order of the full list.
    const ordered = installed().filter(item => next.includes(item))
    setStoredJson(STORAGE_KEYS.translationFavorites, ordered).catch(() => {})
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: ordered }))
  }, [])

  return { favorites, isFavorite: id => favorites.includes(id), toggleFavorite }
}
