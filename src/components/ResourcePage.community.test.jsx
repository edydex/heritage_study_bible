import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
vi.mock('../services/communities', () => ({ COMMUNITIES_CHANGE_EVENT: 'community-change', getCommunities: () => [{ manifest: { id: 'church', name: 'My Church' }, contentPreview: { manifest: { id: 'church-content' } } }] }))
vi.mock('../services/contentServers', () => ({ CONTENT_SERVERS_CHANGE_EVENT: 'content-change', refreshBookCatalogs: vi.fn(async () => 1), getRemoteContentItemsForCategory: () => [
  { id: 'church-notes', title: 'My Church Notes', remote: true, sourceServerId: 'church-content', sourceServerName: 'My Church' },
  { id: 'other-notes', title: 'Other Church Notes', remote: true, sourceServerId: 'other-content', sourceServerName: 'Other Church' },
] }))
import ResourcePage from './ResourcePage'
function show(id) { render(<MemoryRouter initialEntries={[`/resources/commentaries?community=${id}`]}><Routes><Route path="/resources/:categoryId" element={<ResourcePage />} /></Routes></MemoryRouter>) }
it('shows only resources from the selected church source', () => {
  show('church')
  expect(screen.getByText('My Church Notes')).toBeInTheDocument()
  expect(screen.queryByText('Other Church Notes')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Show all/ })).toBeInTheDocument()
})
it('does not fall back to unrelated resources when a saved church has been removed', () => {
  show('removed')
  expect(screen.getByText('Community unavailable')).toBeInTheDocument()
  expect(screen.queryByText('My Church Notes')).not.toBeInTheDocument()
  expect(screen.queryByText('Other Church Notes')).not.toBeInTheDocument()
})
