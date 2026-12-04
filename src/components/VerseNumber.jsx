import { useEffect, useId, useRef, useState } from 'react'

export default function VerseNumber({ number, label = number, bookmarked = false, selectionMode = false, onToggle, textSize = 18, testId, sourceReference }) {
  const style = { fontSize: `${Math.min(textSize, number > 99 ? 18 : 22)}px` }
  const tooltipId = useId()
  const [visibleReference, setVisibleReference] = useState(null)
  const gesture = useRef(null)
  const dismissTimer = useRef(null)
  const suppressClick = useRef(false)
  const referenceVisible = Boolean(sourceReference && visibleReference === sourceReference)

  const cancelHold = () => {
    clearTimeout(gesture.current?.timer)
    gesture.current = null
  }
  useEffect(() => () => {
    cancelHold()
    clearTimeout(dismissTimer.current)
  }, [sourceReference])

  if (selectionMode) {
    return <span title={sourceReference} className="inline-flex min-w-[1.2em] flex-none select-none justify-center font-semibold text-gray-400 dark:text-gray-400/90" style={style}>{label}</span>
  }

  const showReference = () => {
    clearTimeout(dismissTimer.current)
    setVisibleReference(sourceReference)
  }
  const hideReference = () => setVisibleReference(null)
  const pointerProps = sourceReference ? {
    onPointerEnter: event => { if (event.pointerType === 'mouse') showReference() },
    onPointerLeave: event => { if (event.pointerType === 'mouse') hideReference() },
    onFocus: event => { if (event.currentTarget.matches(':focus-visible')) showReference() },
    onBlur: hideReference,
    onKeyDown: event => {
      suppressClick.current = false
      if (event.key === 'Escape' && referenceVisible) {
        event.stopPropagation()
        hideReference()
      }
    },
    onPointerDown: event => {
      cancelHold()
      suppressClick.current = false
      if (event.pointerType === 'mouse' || event.button !== 0 || event.isPrimary === false) return
      const { clientX, clientY, pointerId } = event
      event.currentTarget.setPointerCapture?.(pointerId)
      gesture.current = { clientX, clientY, pointerId, timer: setTimeout(() => {
        suppressClick.current = true
        showReference()
      }, 450) }
    },
    onPointerMove: event => {
      const point = gesture.current
      if (point?.pointerId !== event.pointerId || Math.hypot(event.clientX - point.clientX, event.clientY - point.clientY) <= 10) return
      cancelHold()
      suppressClick.current = true
      hideReference()
    },
    onPointerUp: () => {
      cancelHold()
      if (suppressClick.current) dismissTimer.current = setTimeout(hideReference, 2500)
    },
    onPointerCancel: () => {
      cancelHold()
      suppressClick.current = true
      hideReference()
    },
    onLostPointerCapture: cancelHold,
    onContextMenu: event => { if (gesture.current || suppressClick.current) event.preventDefault() },
  } : {}

  const trigger = (
    <button
      type="button"
      data-testid={testId}
      data-hebrew-verse-number={sourceReference ? number : undefined}
      aria-label={onToggle ? `${bookmarked ? 'Remove bookmark from' : 'Bookmark'} verse ${label}` : `Source reference for verse ${label}`}
      aria-pressed={onToggle ? bookmarked : undefined}
      aria-describedby={sourceReference ? tooltipId : undefined}
      title={sourceReference ? undefined : bookmarked ? 'Remove bookmark' : 'Add bookmark'}
      {...pointerProps}
      onClick={event => {
        event.stopPropagation()
        if (suppressClick.current && event.detail > 0) {
          suppressClick.current = false
          return
        }
        suppressClick.current = false
        if (onToggle) onToggle()
        else if (sourceReference) showReference()
      }}
      className="relative inline-flex h-[1.2em] min-w-[1.2em] flex-none select-none items-center justify-center px-[0.05em] align-baseline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      style={style}
    >
      {onToggle && <svg viewBox="0 0 48 48" className={`pointer-events-none absolute left-1/2 top-1/2 h-[1.2em] w-[1.2em] -translate-x-1/2 -translate-y-1/2 ${bookmarked ? 'fill-amber-200/40 stroke-amber-400/60 dark:fill-amber-900/40 dark:stroke-amber-500/60' : 'fill-gray-400/6 stroke-gray-400/20 dark:fill-gray-400/10 dark:stroke-gray-400/20'}`} strokeWidth="1.2" aria-hidden="true">
        <path d="m24 3 6.3 12.8 14.1 2-10.2 9.9 2.4 14L24 35.1l-12.6 6.6 2.4-14L3.6 17.8l14.1-2z" />
      </svg>}
      <span className="relative font-semibold text-gray-400 dark:text-gray-400/90">{label}</span>
    </button>
  )
  return sourceReference ? (
    <span className="relative inline-flex flex-none" data-selection-ignore>
      {trigger}
      <span id={tooltipId} role="tooltip" hidden={!referenceVisible}
        className="pointer-events-none absolute bottom-full left-0 z-30 mb-1 whitespace-nowrap rounded bg-gray-900 px-2 py-1 text-xs font-medium text-white shadow dark:bg-gray-100 dark:text-gray-900">{sourceReference}</span>
    </span>
  ) : trigger
}
