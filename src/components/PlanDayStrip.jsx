import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { formatPlanDayDate } from '../services/readingPlanProgress'

const dayButton = (strip, day) => strip?.querySelector(`[data-plan-day="${day}"]`)

// Memoized: a plan has 365 days, and typing a reflection must not redraw them.
const DayButtons = memo(function DayButtons({ readings, dates, completedSet, selectedDay, todayDay, onSelect, onOpen }) {
  return readings.map(reading => {
    const done = completedSet.has(reading.day)
    const active = selectedDay === reading.day
    const date = todayDay === reading.day ? 'Today' : dates.get(reading.day)
    return (
      <button
        key={reading.day}
        type="button"
        data-plan-day={reading.day}
        aria-label={`Day ${reading.day}${date ? `, ${date}` : ''}${done ? ', complete' : ''}`}
        aria-current={active ? 'true' : undefined}
        tabIndex={active ? 0 : -1}
        onClick={() => onSelect(reading.day)}
        onDoubleClick={() => onOpen(reading)}
        className={`w-20 h-16 flex-shrink-0 rounded-lg border text-left px-3 py-2 transition-colors ${
          active
            ? 'border-primary dark:border-blue-500 bg-primary/10 dark:bg-blue-500/20'
            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 active:bg-gray-100 dark:active:bg-gray-700'
        }`}
      >
        <span className="flex items-center justify-between text-lg font-semibold text-gray-900 dark:text-gray-100">
          {reading.day}
          {done && <span className="text-primary dark:text-blue-300 text-base">✓</span>}
        </span>
        <span className="block text-xs text-gray-500 dark:text-gray-400 truncate">{date || `Day ${reading.day}`}</span>
      </button>
    )
  })
})

/**
 * Every day of the plan in one row. It opens with the day before the selected
 * one at the left edge; earlier and later days are a scroll away, and a button
 * returns to `currentDay` once it is out of view.
 */
export default function PlanDayStrip({ readings, completedSet, selectedDay, currentDay, todayDay, startedOn, totalDays, onSelect, onOpen, onSeeAll }) {
  const strip = useRef(null)
  const tappedDay = useRef(null)
  const actions = useRef({})
  useLayoutEffect(() => { actions.current = { onSelect, onOpen } })
  const [currentVisible, setCurrentVisible] = useState(true)
  const dates = useMemo(() => new Map(readings.map(({ day }) => [day, formatPlanDayDate(startedOn, day)])), [readings, startedOn])

  const checkCurrent = useCallback(() => {
    const button = dayButton(strip.current, currentDay)
    if (!button) return setCurrentVisible(true)
    const { scrollLeft, clientWidth } = strip.current
    setCurrentVisible(button.offsetLeft + button.offsetWidth > scrollLeft && button.offsetLeft < scrollLeft + clientWidth)
  }, [currentDay])

  const showDay = useCallback(day => {
    const first = dayButton(strip.current, day - 1) || dayButton(strip.current, day)
    if (!first) return
    const margin = parseFloat(getComputedStyle(strip.current).paddingLeft) || 0
    strip.current.scrollLeft = first.offsetLeft - margin
  }, [])

  // A tapped day is already in view, so the row stays under the finger.
  useLayoutEffect(() => {
    if (tappedDay.current !== selectedDay) showDay(selectedDay)
    tappedDay.current = null
  }, [selectedDay, readings, showDay])

  useEffect(() => {
    checkCurrent()
    window.addEventListener('resize', checkCurrent)
    return () => window.removeEventListener('resize', checkCurrent)
  }, [checkCurrent, readings])

  const select = useCallback(day => {
    tappedDay.current = day
    actions.current.onSelect(day)
  }, [])
  const open = useCallback(reading => actions.current.onOpen(reading), [])

  const returnToCurrent = () => {
    showDay(currentDay)
    if (selectedDay !== currentDay) onSelect(currentDay)
    dayButton(strip.current, currentDay)?.focus({ preventScroll: true })
  }

  // One tab stop for the row; the arrow keys walk through the days.
  const moveFocus = event => {
    const day = Number(event.target.dataset?.planDay)
    const index = readings.findIndex(reading => reading.day === day)
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: readings.length - 1 }[event.key]
    if (index < 0 || next == null) return
    event.preventDefault()
    const button = dayButton(strip.current, readings[next]?.day)
    button?.focus({ preventScroll: true })
    button?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return (
    <section className="mb-5">
      <div ref={strip} role="group" aria-label="Plan days" onScroll={checkCurrent} onKeyDown={moveFocus}
        className="relative -mx-4 sm:-mx-6 flex gap-2 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 sm:scroll-px-6 sm:px-6 pb-1">
        <DayButtons readings={readings} dates={dates} completedSet={completedSet} selectedDay={selectedDay} todayDay={todayDay}
          onSelect={select} onOpen={open} />
      </div>
      <div className="mt-1 flex min-h-11 items-center justify-between gap-3 text-sm font-semibold text-primary dark:text-blue-300">
        <button type="button" onClick={returnToCurrent} className={`min-h-11 ${currentVisible ? 'invisible' : ''}`}>
          Back to Day {currentDay}
        </button>
        <button type="button" onClick={onSeeAll} className="min-h-11">See all {totalDays} days</button>
      </div>
    </section>
  )
}
