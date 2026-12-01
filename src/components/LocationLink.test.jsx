import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import LocationLink from '../../community-server/packages/calendar-ui/LocationLink.jsx'
import CalendarGrid from '../../community-server/packages/calendar-ui/CalendarGrid.jsx'

const church = { location: 'Word of Truth Bible Church', address: '22975 24th Ave S #7109, Des Moines, WA 98198' }
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

it('shows the place name, describes it with the address and copies the address on click', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  render(<LocationLink {...church} />)
  const place = screen.getByRole('button', { name: church.location })
  expect(place).toHaveAccessibleDescription(expect.stringContaining(church.address))
  await act(async () => { fireEvent.click(place) })
  expect(writeText).toHaveBeenCalledWith(church.address)
  expect(screen.getByRole('status')).toHaveTextContent('Address copied')
})

it('offers Google Maps and Apple Maps on right-click', () => {
  render(<LocationLink {...church} />)
  fireEvent.contextMenu(screen.getByRole('button', { name: church.location }))
  expect(screen.getByRole('menuitem', { name: 'Open in Google Maps' })).toHaveAttribute('href', expect.stringContaining('google.com/maps/search/?api=1&query=22975%2024th'))
  expect(screen.getByRole('menuitem', { name: 'Open in Apple Maps' })).toHaveAttribute('href', expect.stringContaining('maps.apple.com/?q=22975%2024th'))
  fireEvent.keyDown(document, { key: 'Escape' })
  expect(screen.queryByRole('menu')).not.toBeInTheDocument()
})

it('opens the maps menu on press-and-hold without also copying', async () => {
  vi.useFakeTimers()
  const writeText = vi.fn().mockResolvedValue(undefined)
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
  render(<LocationLink {...church} />)
  const place = screen.getByRole('button', { name: church.location })
  fireEvent.pointerDown(place, { pointerType: 'touch', clientX: 5, clientY: 5 })
  act(() => { vi.advanceTimersByTime(600) })
  expect(screen.getByRole('menu')).toBeInTheDocument()
  fireEvent.pointerUp(place, { pointerType: 'touch' })
  fireEvent.click(place)
  expect(writeText).not.toHaveBeenCalled()
  // A short tap copies as usual.
  fireEvent.click(screen.getByRole('menuitem', { name: 'Copy address' }))
  expect(writeText).toHaveBeenCalledWith(church.address)
})

it('uses the place name for maps when no address is given, and shows nothing without a place', () => {
  const { container, rerender } = render(<LocationLink location="Main hall" />)
  fireEvent.contextMenu(screen.getByRole('button', { name: 'Main hall' }))
  expect(screen.getByRole('menuitem', { name: 'Open in Apple Maps' })).toHaveAttribute('href', 'https://maps.apple.com/?q=Main%20hall')
  rerender(<LocationLink location="" address=" " />)
  expect(container).toBeEmptyDOMElement()
})

it('shows one-time and repeating events together by default, each in its own colour', () => {
  const zone = 'America/Los_Angeles'
  const events = [
    { id: 1, instanceId: 'a', title: 'Women’s breakfast', startsAt: '2026-12-12T16:00:00Z', endsAt: '2026-12-12T18:00:00Z', timeZone: zone },
    { id: 2, instanceId: 'b', title: 'Russian school', startsAt: '2026-12-05T03:00:00Z', endsAt: '2026-12-05T04:00:00Z', timeZone: zone, recurring: true },
  ]
  render(<CalendarGrid month="2026-12" onMonthChange={vi.fn()} events={events} timeZone={zone} />)
  expect(screen.getByRole('checkbox', { name: 'Events' })).toBeChecked()
  expect(screen.getByRole('checkbox', { name: 'Recurring' })).toBeChecked()
  expect(screen.getByRole('button', { name: 'Russian school' })).toHaveAttribute('data-recurring', 'true')
  expect(screen.getByRole('button', { name: 'Women’s breakfast' })).not.toHaveAttribute('data-recurring')
  fireEvent.click(screen.getByRole('checkbox', { name: 'Recurring' }))
  expect(screen.queryByRole('button', { name: 'Russian school' })).not.toBeInTheDocument()
})
