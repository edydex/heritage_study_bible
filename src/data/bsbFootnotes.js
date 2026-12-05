import { useEffect, useState } from 'react'

const cache = new Map()
const emptyNotes = new Map()

function loadBsbFootnotes(book) {
  if (!cache.has(book)) {
    const filename = encodeURIComponent(book.toLowerCase().replaceAll(' ', '-'))
    const request = fetch(`${import.meta.env.BASE_URL}data/translations/BSB-footnotes/${filename}.json`)
      .then(response => {
        if (!response.ok) throw new Error('BSB footnotes could not load.')
        return response.json()
      })
      .then(data => {
        if (data?.schemaVersion !== 1 || data.translation !== 'BSB' || data.book !== book || !Array.isArray(data.notes)) {
          throw new Error('BSB footnotes do not match this book.')
        }
        const verses = new Map()
        for (const note of data.notes) {
          const ref = `${note.chapter}:${note.verse}`
          if (!verses.has(ref)) verses.set(ref, [])
          verses.get(ref).push({ ...note, book })
        }
        return verses
      })
      .catch(error => {
        cache.delete(book)
        throw error
      })
    cache.set(book, request)
  }
  return cache.get(book)
}

export function useBsbFootnotes(book, enabled) {
  const [loaded, setLoaded] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!book || !enabled) return
    let active = true
    loadBsbFootnotes(book).then(notes => {
      if (active) setLoaded({ book, attempt, notes })
    }).catch(() => {
      if (active) setLoaded({ book, attempt, error: true })
    })
    return () => { active = false }
  }, [book, enabled, attempt])

  const current = enabled && loaded?.book === book && loaded.attempt === attempt ? loaded : null
  return {
    notesByVerse: current?.notes ?? emptyNotes,
    error: Boolean(current?.error),
    retry: () => setAttempt(value => value + 1),
  }
}
