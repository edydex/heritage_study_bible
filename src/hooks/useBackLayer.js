import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { closeLayerThen, currentVisit, keptLayer, nextLayerKey, openLayer, subscribeToVisits } from '../services/backHistory'

/** Changes each time Back or Forward shows another history entry. */
export const useHistoryVisit = () => useSyncExternalStore(subscribeToVisits, currentVisit)

/**
 * Lets Back close whatever `isOpen` shows. `onClose` must close that one layer.
 *
 * keep: a fixed name, for a layer whose links lead to other pages. Back from
 *   there reopens it: `onReopen` gets what `remember(keep, …)` last saved.
 * when: what else must be on screen before it can reopen (book and chapter,
 *   say); `onReopen` runs again when this changes, until the layer is open.
 * page: the layer replaces the page's content and scrolls on its own.
 *
 * Returns leave(next): close the layer, then run a navigation without leaving
 * the closed layer in the history.
 */
export function useBackLayer(isOpen, onClose, { keep, when = '', page = false, onReopen } = {}) {
  const [ownKey] = useState(nextLayerKey)
  const key = keep || ownKey
  const actions = useRef({})
  const unmounted = useRef(false)
  useLayoutEffect(() => { actions.current = { onClose, onReopen } })
  useEffect(() => {
    unmounted.current = false
    return () => { unmounted.current = true }
  }, [])
  useEffect(() => {
    if (!isOpen) return undefined
    const release = openLayer({ key, keep: Boolean(keep), page, close: () => actions.current.onClose() })
    return () => release({ unmounted: unmounted.current })
  }, [isOpen, key, keep, page])
  const visit = useHistoryVisit()
  useEffect(() => {
    if (!keep) return
    const saved = keptLayer(keep)
    if (saved) actions.current.onReopen?.(saved)
  }, [visit, keep, when])
  return useCallback(next => closeLayerThen(key, next), [key])
}
