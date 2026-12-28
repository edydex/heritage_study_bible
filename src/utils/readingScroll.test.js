import { expect, it, vi } from 'vitest'
import { onReaderInput, readingScrollDelta, uncoverDelta } from './readingScroll'
it('waits until the sentence enters the bottom quarter, then moves its start to 15 percent', () => {
  expect(readingScrollDelta({ top: 500, bottom: 580, height: 80 }, 800)).toBe(0)
  expect(readingScrollDelta({ top: 520, bottom: 600, height: 80 }, 800)).toBe(0)
  expect(readingScrollDelta({ top: 521, bottom: 601, height: 80 }, 800)).toBe(401)
  expect(readingScrollDelta({ top: 680, bottom: 725, height: 45 }, 800)).toBe(560)
})
it('does not chase the bottom of a sentence taller than the viewport', () => {
  expect(readingScrollDelta({ top: 200, bottom: 1500, height: 1300 }, 800)).toBe(80)
  expect(readingScrollDelta({ top: 120, bottom: 1420, height: 1300 }, 800)).toBe(0)
  expect(readingScrollDelta({ top: 100, bottom: 1400, height: 1300 }, 800)).toBe(0)
})
it('scales with the screen and keeps the sentence below the actual header', () => {
  expect(readingScrollDelta({ top: 850, bottom: 950, height: 100 }, 1200)).toBe(670)
  expect(readingScrollDelta({ top: 250, bottom: 310, height: 60 }, 400, 80, 70)).toBe(158)
  expect(readingScrollDelta({ top: 70, bottom: 150, height: 80 }, 800, 80, 70)).toBe(-50)
  expect(readingScrollDelta({ top: 130, bottom: 210, height: 80 }, 800, 80, 70)).toBe(0)
})

it('a bar over the text scrolls only as far as the highest word it hides', () => {
  const bar = { top: 60, bottom: 178 }
  expect(uncoverDelta(bar, [{ top: 90, bottom: 117 }, { top: 190, bottom: 217 }])).toBe(-96)
  expect(uncoverDelta(bar, [{ top: 150, bottom: 177 }, { top: 90, bottom: 117 }])).toBe(-96)
  expect(uncoverDelta(bar, [{ top: 178, bottom: 205 }])).toBe(0)
  // A match already scrolled away under the header is not brought back.
  expect(uncoverDelta(bar, [{ top: 20, bottom: 47 }, { top: 300, bottom: 327 }])).toBe(0)
  expect(uncoverDelta(bar, [])).toBe(0)
})

it('the reader’s touch, press, wheel turn or key stops a scroll that is still to come', () => {
  for (const type of ['touchstart', 'pointerdown', 'wheel', 'keydown']) {
    const stop = vi.fn()
    const ignore = onReaderInput(stop)
    window.dispatchEvent(new Event(type))
    expect(stop).toHaveBeenCalledTimes(1)
    ignore()
    window.dispatchEvent(new Event(type))
    expect(stop).toHaveBeenCalledTimes(1)
  }
})
