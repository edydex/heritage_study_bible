import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({ join: vi.fn(), session: vi.fn(), inspect: vi.fn(), savePublic: vi.fn(), records: [] }))
vi.mock('../services/communities', () => ({
  COMMUNITIES_CHANGE_EVENT: 'community-change',
  getCommunities: () => mocks.records,
  beginCommunityJoin: (...args) => mocks.join(...args),
  refreshCommunityDiscovery: vi.fn().mockResolvedValue(null),
  inspectCommunity: (...args) => mocks.inspect(...args),
  removeCommunity: vi.fn(),
  savePublicCommunity: (...args) => mocks.savePublic(...args),
  setPrimaryCommunity: vi.fn(() => mocks.records),
}))
vi.mock('../services/communitySessions', () => ({ COMMUNITY_SESSION_CHANGE_EVENT: 'session-change', getCommunitySession: (...args) => mocks.session(...args) }))
import ChurchSignIn from './ChurchSignIn'

afterEach(() => vi.unstubAllGlobals())
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn())
  mocks.join.mockReset()
  mocks.inspect.mockReset()
  mocks.savePublic.mockReset()
  mocks.session.mockReset().mockResolvedValue({ token: 'test-session', expiresAt: '2099-01-01T00:00:00Z' })
  mocks.records = [{
    manifest: { id: 'church', name: 'Test Church', apiBaseUrl: 'https://church.example/api' },
    manifestUrl: 'https://church.example/.well-known/heritage-community.json',
    status: 'joined', primary: true, member: { displayName: 'Reader', email: 'reader@example.com' },
  }]
})

function show(path = '/settings/content-servers') {
  render(<MemoryRouter initialEntries={[path]}><ChurchSignIn /></MemoryRouter>)
}

it('shows a joined church with a valid session without offering sign-in', async () => {
  show()
  expect(await screen.findByText('Joined')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Sign in again' })).not.toBeInTheDocument()
  expect(fetch).not.toHaveBeenCalled()
})

it('checks local credentials and offers signing in again when the saved session is absent', async () => {
  mocks.session.mockResolvedValue(null)
  mocks.join.mockImplementation(async (community, email) => {
    mocks.records = [{ ...community, status: 'email-sent', email }]
    return mocks.records[0]
  })
  show()
  fireEvent.click(await screen.findByRole('button', { name: 'Sign in again' }))
  expect(screen.getByText('Member sign-in needed')).toBeInTheDocument()
  expect(screen.getByLabelText('Church sign-in email')).toHaveValue('reader@example.com')
  expect(mocks.join).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Send church sign-in link' }))
  await screen.findByText('Waiting for email sign-in')
  expect(mocks.join).toHaveBeenCalledWith(expect.objectContaining({ manifest: expect.objectContaining({ id: 'church' }) }), 'reader@example.com')
  expect(screen.queryByRole('button', { name: 'Sign in again' })).not.toBeInTheDocument()
  expect(fetch).not.toHaveBeenCalled()
})

it('recognizes an expired local session', async () => {
  mocks.session.mockResolvedValue({ token: 'expired', expiresAt: '2000-01-01T00:00:00Z' })
  show()
  expect(await screen.findByText('Member sign-in needed')).toBeInTheDocument()
})

it.each(['following', 'sync-only', 'email-sent'])('offers member sign-in for a saved %s church without silently sending email', status => {
  mocks.records[0].status = status
  show()
  const label = status === 'email-sent' ? 'Resend sign-in link' : 'Sign in as a member'
  fireEvent.click(screen.getByRole('button', { name: label }))
  expect(screen.getByLabelText('Church sign-in email')).toHaveValue('reader@example.com')
  expect(mocks.join).not.toHaveBeenCalled()
})

it('opens the saved church sign-in form directly from Books', () => {
  mocks.records[0].status = 'following'
  show('/settings/content-servers?signin=church')
  expect(screen.getByLabelText('Church sign-in email')).toHaveValue('reader@example.com')
  expect(mocks.join).not.toHaveBeenCalled()
})

it('checks a new church and sends a member sign-in link only when asked', async () => {
  const preview = { ...mocks.records[0], manifest: { ...mocks.records[0].manifest, capabilities: {} }, contentPreview: { manifest: {}, counts: { books: 2 } } }
  mocks.records = []
  mocks.inspect.mockResolvedValue(preview)
  mocks.join.mockResolvedValue({ email: 'invited@example.com' })
  show()
  fireEvent.change(screen.getByLabelText('Church server address'), { target: { value: 'church.example' } })
  fireEvent.click(screen.getByRole('button', { name: 'Check Church' }))
  expect(await screen.findByRole('button', { name: 'Sign in to Test Church' })).toBeDisabled()
  expect(screen.getByText('2 public resources available.')).toBeInTheDocument()
  expect(mocks.inspect).toHaveBeenCalledWith('church.example')
  expect(mocks.join).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('Member email'), { target: { value: 'invited@example.com' } })
  fireEvent.click(screen.getByRole('button', { name: 'Sign in to Test Church' }))
  await screen.findByText(/A secure sign-in link was sent to invited@example.com/)
  expect(mocks.join).toHaveBeenCalledWith(preview, 'invited@example.com')
})

it('shows discovery errors without sending email', async () => {
  mocks.records = []
  mocks.inspect.mockRejectedValue(new Error('Could not reach the Community server.'))
  show()
  fireEvent.change(screen.getByLabelText('Church server address'), { target: { value: 'church.example' } })
  fireEvent.click(screen.getByRole('button', { name: 'Check Church' }))
  await screen.findByText('Could not reach the Community server.')
  expect(mocks.join).not.toHaveBeenCalled()
})
