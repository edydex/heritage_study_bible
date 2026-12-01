import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import ZeffyEmbed from '../../community-server/packages/calendar-ui/ZeffyEmbed.jsx'
import EventDetails from '../../community-server/packages/calendar-ui/EventDetails.jsx'

const link = 'https://www.zeffy.com/en-US/ticketing/youth-retreat-2027'
// The test browser must not load the real Zeffy page into the frame.
beforeAll(() => { if (window.happyDOM?.settings) window.happyDOM.settings.disableIframePageLoading = true })
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

const frameBox = () => document.querySelector('.church-zeffy__frame')
const say = (data, origin = 'https://www.zeffy.com') => act(() => { window.dispatchEvent(new MessageEvent('message', { origin, data })) })

it('shows the Zeffy form in a frame that grows to the height Zeffy reports, ignoring anyone else', () => {
  render(<ZeffyEmbed link={link} />)
  const frame = screen.getByTitle('Sign-up and payment form')
  const src = new URL(frame.getAttribute('src'))
  expect(src.origin + src.pathname).toBe('https://www.zeffy.com/en-US/embed/ticketing/youth-retreat-2027')
  expect(src.searchParams.get('embed-version')).toBe('v2')
  const embedId = src.searchParams.get('embedId')
  expect(embedId).toMatch(/^heritage-zeffy-/)
  expect(frame).toHaveAttribute('allow', 'payment')
  expect(screen.getByRole('status')).toHaveTextContent('Loading the form…')
  expect(frameBox().style.height).toBe('480px')

  say({ type: 'zeffy-embed:connected', embedId: 'someone-else' })
  expect(screen.getByRole('status')).toHaveTextContent('Loading the form…')
  say({ type: 'zeffy-embed:connected', embedId })
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
  say({ type: 'zeffy-embed:resized', embedId, height: 1234 }, 'https://evil.example')
  say({ type: 'zeffy-embed:resized', embedId: 'someone-else', height: 999 })
  expect(frameBox().style.height).toBe('480px')
  say({ type: 'zeffy-embed:resized', embedId, height: 1234.2 })
  expect(frameBox().style.height).toBe('1235px')
  expect(screen.getByRole('link', { name: 'Form not showing? Open it on Zeffy ↗' })).toHaveAttribute('href', link)
})

it('lets the form scroll inside a tall frame when Zeffy never reports a height', () => {
  vi.useFakeTimers()
  render(<ZeffyEmbed link={link} />)
  act(() => { vi.advanceTimersByTime(10_000) })
  expect(frameBox().style.height).toBe('800px')
  expect(screen.getByTitle('Sign-up and payment form')).toHaveAttribute('scrolling', 'yes')
})

it('turns off Apple Pay inside the frame on iPhone, links forms Zeffy cannot embed, and shows nothing for other sites', () => {
  vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)')
  const { unmount } = render(<ZeffyEmbed link={link} />)
  expect(new URL(screen.getByTitle('Sign-up and payment form').getAttribute('src')).searchParams.get('disableExpressCheckout')).toBe('true')
  unmount()
  const other = render(<ZeffyEmbed link="https://zeffy.com/en-CA/event/annual-gala-2025" />)
  expect(screen.queryByTitle('Sign-up and payment form')).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Open the form on Zeffy ↗' })).toHaveAttribute('href', 'https://www.zeffy.com/en-CA/event/annual-gala-2025')
  other.unmount()
  const { container } = render(<ZeffyEmbed link="https://evil.example/ticketing/x" />)
  expect(container).toBeEmptyDOMElement()
})

it('event pages embed the Zeffy form on the website and link to it elsewhere, but not on a cancelled date', async () => {
  const event = { id: 7, title: 'Youth retreat', startsAt: '2027-05-06T17:00:00Z', endsAt: '2027-05-09T19:00:00Z', timeZone: 'America/Los_Angeles', zeffyUrl: link }
  const load = vi.fn().mockResolvedValue({ event })
  const website = render(<EventDetails eventId="7" load={load} embedForms />)
  expect(await screen.findByTitle('Sign-up and payment form')).toBeInTheDocument()
  website.unmount()
  const app = render(<EventDetails eventId="7" load={load} />)
  expect(await screen.findByRole('link', { name: 'Sign up and pay on Zeffy ↗' })).toHaveAttribute('href', link)
  expect(screen.queryByTitle('Sign-up and payment form')).not.toBeInTheDocument()
  app.unmount()
  render(<EventDetails eventId="7" load={vi.fn().mockResolvedValue({ event: { ...event, cancelled: true } })} embedForms />)
  expect(await screen.findByText('This date is cancelled.')).toBeInTheDocument()
  expect(screen.queryByText(/Zeffy/)).not.toBeInTheDocument()
})
