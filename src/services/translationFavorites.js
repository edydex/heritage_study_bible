import { useCallback, useEffect, useState } from 'react'
import { getStoredJson, setStoredJson, STORAGE_KEYS } from './persistentStorage'
import { translations } from '../data/translations'

// The translation menu lists the reader's starred translations. A reader who
// has never starred one sees every installed translation, as before.
const CHANGE_EVENT = 'heritage:translation-favorites-change'
const installed = () => translations.map(translation => translation.id)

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

  const favorites = stored ?? installed()
  const toggleFavorite = useCallback(id => {
    const current = readNow() ?? installed()
    const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id]
    // Keep the menu in the order of the full list.
    const ordered = installed().filter(item => next.includes(item))
    setStoredJson(STORAGE_KEYS.translationFavorites, ordered).catch(() => {})
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: ordered }))
  }, [])

  return { favorites, isFavorite: id => favorites.includes(id), toggleFavorite }
}
