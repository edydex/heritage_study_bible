import { createContext, useContext } from 'react'

/**
 * Reader-wide actions for content deep inside a chapter (a footnote dialog,
 * for example). `showInOriginal(book, chapter, verse)` turns on compare mode
 * with the Original column and scrolls to the verse. Null outside the reader.
 */
export const ReaderActionsContext = createContext(null)

export function useReaderActions() {
  return useContext(ReaderActionsContext)
}
