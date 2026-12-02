import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import CalendarGrid from '../../community-server/packages/calendar-ui/CalendarGrid.jsx'
import CalendarBrowser from '../../community-server/packages/calendar-ui/CalendarBrowser.jsx'
import { calendarWeeks, eventDateRange, eventIncludesDate, localToInstant } from '../../community-server/packages/calendar-core/index.js'

const zone = 'America/Los_Angeles'
const event = { id: 1, instanceId: 'retreat', title: 'Prayer Retreat', startsAt: localToInstant('2026-09-24T10:00', zone), endsAt: localToInstant('2026-09-26T18:00', zone), timeZone: zone }
it('shows one three-day bar and keeps every occupied date selectable', () => {
  const select = vi.fn()
  render(<CalendarGrid month="2026-09" onMonthChange={vi.fn()} events={[event]} timeZone={zone} onEventSelect={select} />)
  const bar = screen.getByRole('button', { name: 'Prayer Retreat' })
  expect(bar.style.gridColumn).toBe('5 / 8')
  expect(screen.getByRole('button', { name: '2026-09-25, view events, 1 events' })).toBeInTheDocument()
  fireEvent.click(bar)
  expect(select).toHaveBeenCalledWith(event)
})
it('splits only at week boundaries and allocates overlaps to different lanes', () => {
  const crossing = { ...event, startsAt: localToInstant('2026-09-25T10:00', zone), endsAt: localToInstant('2026-09-29T18:00', zone) }
  const weeks = calendarWeeks('2026-09', [crossing, { ...event, instanceId: 'second', title: 'Choir' }], zone)
  const spans = weeks.flatMap(week => week.entries).filter(entry => entry.event.instanceId === 'retreat')
  expect(spans.map(({ start, end, continuesBefore, continuesAfter }) => ({ start, end, continuesBefore, continuesAfter }))).toEqual([
    { start: 5, end: 6, continuesBefore: false, continuesAfter: true },
    { start: 0, end: 2, continuesBefore: true, continuesAfter: false },
  ])
  const overlap = weeks.find(week => week.entries.length === 2)
  expect(new Set(overlap.entries.map(entry => entry.lane)).size).toBe(2)
})
it('uses church dates and excludes midnight endpoints, including DST changes', () => {
  const fallBack = { startsAt: localToInstant('2026-10-31T10:00', zone), endsAt: localToInstant('2026-11-02T00:00', zone) }
  expect(eventDateRange(fallBack, zone)).toEqual({ start: '2026-10-31', end: '2026-11-01' })
  expect(eventIncludesDate(fallBack, '2026-11-02', zone)).toBe(false)
  expect(eventDateRange({ startsAt: 'invalid' }, zone)).toBeNull()
})
it('opens the same event details from the middle day of a multi-day event', async () => {
  const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-10-01T12:00:00Z'))
  try {
    // Saturday through Monday intentionally creates one bar in each week.
    const retreat = { ...event, startsAt: '2026-10-10T10:00:00Z', endsAt: '2026-10-12T18:00:00Z', timeZone: 'UTC' }
    render(<CalendarBrowser load={vi.fn().mockResolvedValue({ events: [retreat], timeZone: 'UTC', authenticated: false })} />)
    const bars = await screen.findAllByRole('link', { name: 'Prayer Retreat' })
    expect(bars).toHaveLength(2)
    for (const bar of bars) expect(bar).toHaveAttribute('href', '/events/1?date=2026-10-10')
    fireEvent.click(screen.getByRole('button', { name: '2026-10-11, view events, 1 events' }))
    expect(screen.getByRole('heading', { name: 'Prayer Retreat →' })).toBeInTheDocument()
    expect(screen.queryByText('No events on this date.')).not.toBeInTheDocument()
  } finally {
    clock.mockRestore()
  }
})

it('keeps loaded months while paging, shows one loading notice over the days, and has no Refresh button', async () => {
  const clock = vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-10-01T12:00:00Z'))
  try {
    let finish
    const load = vi.fn(path => path.includes('from=2026-11-01') ? new Promise(resolve => { finish = resolve }) : Promise.resolve({ events: [], timeZone: 'UTC', authenticated: false }))
    render(<CalendarBrowser load={load} />)
    expect(await screen.findByRole('heading', { name: 'October 2026' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Refresh' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByRole('status')).toHaveTextContent('Loading…')
    expect(screen.getByText('UTC')).toHaveTextContent(/^UTC$/)
    finish({ events: [], timeZone: 'UTC', authenticated: false })
    await screen.findByRole('heading', { name: 'November 2026' })
    await vi.waitFor(() => expect(screen.queryByText('Loading…')).not.toBeInTheDocument())
    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }))
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.queryByText('Loading…')).not.toBeInTheDocument()
    expect(load).toHaveBeenCalledTimes(2)
  } finally {
    clock.mockRestore()
  }
})

it('sizes the month heading by every month of the year in the chosen language, without reading them aloud', () => {
  const { container } = render(<CalendarGrid month="2026-12" onMonthChange={vi.fn()} locale="ru-RU" />)
  expect(screen.getByRole('heading', { level: 3 })).toHaveAccessibleName('декабрь 2026 г.')
  const sizes = [...container.querySelectorAll('.church-calendar__month-size')]
  expect(sizes.map(size => size.getAttribute('aria-hidden'))).toEqual(Array(12).fill('true'))
  expect(sizes.map(size => size.textContent)).toContain('сентябрь 2026 г.')
})

it('shows a repeating event marked "show with one-time events" in their colour and under their filter', () => {
  const base = { startsAt: '2026-12-05T17:45:00Z', endsAt: '2026-12-05T21:00:00Z', timeZone: 'America/Los_Angeles', date: '2026-12-05', recurring: true }
  const events = [{ ...base, id: 1, instanceId: '1:a', title: 'Bible School', showWithEvents: true }, { ...base, id: 2, instanceId: '2:a', title: 'Prayer', date: '2026-12-02', startsAt: '2026-12-02T18:00:00Z', endsAt: '2026-12-02T19:00:00Z' }]
  render(<CalendarGrid month="2026-12" onMonthChange={vi.fn()} events={events} timeZone="America/Los_Angeles" onEventSelect={vi.fn()} />)
  expect(screen.getByRole('button', { name: /Bible School/ })).not.toHaveAttribute('data-recurring')
  expect(screen.getByRole('button', { name: /Prayer/ })).toHaveAttribute('data-recurring', 'true')
  fireEvent.click(screen.getByRole('checkbox', { name: 'Recurring' }))
  expect(screen.getByRole('button', { name: /Bible School/ })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: /Prayer/ })).not.toBeInTheDocument()
  fireEvent.click(screen.getByRole('checkbox', { name: 'Events' }))
  expect(screen.queryByRole('button', { name: /Bible School/ })).not.toBeInTheDocument()
})
