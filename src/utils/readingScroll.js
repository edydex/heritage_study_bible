// Advance before the sentence reaches the bottom quarter of the screen, then
// leave its beginning at 15%. Keep clear of reader bars on short screens.
export function readingScrollDelta(rect, height, topInset = 0, bottomInset = 0) {
  if (!rect || height <= 0) return 0
  const safeTop = topInset + 12
  const top = Math.max(height * 0.15, safeTop)
  const bottom = Math.min(height * 0.75, height - bottomInset - 12)
  if (rect.top < safeTop) return rect.top - top
  // A long sentence may still extend below the trigger after this move.
  // Never chase its bottom or scroll its beginning out of view.
  if (rect.bottom > bottom && rect.top > top + 1) return rect.top - top
  return 0
}
export function keepReadingSentenceVisible(rect) {
  const header = document.querySelector('[data-book-reader-header]')?.getBoundingClientRect()
  const footer = document.querySelector('[data-book-reader-footer]')?.getBoundingClientRect()
  const delta = readingScrollDelta(rect, window.innerHeight, Math.max(0, header?.bottom || 0),
    footer ? Math.max(0, window.innerHeight - footer.top) : 0)
  if (delta) window.scrollBy({ top: delta, behavior: 'instant' })
}

const INPUTS = ['wheel', 'touchstart', 'pointerdown', 'keydown']
/** Run `stop` at the reader's next touch, press, wheel turn or key: from then
 *  on the place on screen is theirs. Returns the function that stops listening. */
export function onReaderInput(stop) {
  for (const type of INPUTS) window.addEventListener(type, stop, true)
  return () => { for (const type of INPUTS) window.removeEventListener(type, stop, true) }
}

/** How far to scroll so that a bar over the text hides none of these rectangles.
 *  Zero when they are clear of it, or were already above it. */
export function uncoverDelta(bar, rects, gap = 8) {
  const covered = rects.filter(rect => rect.bottom > bar.top && rect.top < bar.bottom)
  return covered.length ? Math.min(...covered.map(rect => rect.top)) - bar.bottom - gap : 0
}
