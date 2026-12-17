import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { TranslationInfo, TranslationList } from './TranslationPages'

beforeEach(() => localStorage.clear())

it('groups translations by language, chooses one and stars it for the menu', () => {
  const choose = vi.fn()
  render(<TranslationList selectedId="BSB" onChoose={choose} />)
  const ukrainian = screen.getByRole('region', { name: 'Ukrainian · Українська' })
  expect(within(ukrainian).getByText('UKRK')).toBeInTheDocument()
  expect(within(ukrainian).getByText('UHT')).toBeInTheDocument()

  // Every installed translation starts starred.
  const star = screen.getByRole('button', { name: 'Remove LSV from your menu' })
  expect(star).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(star)
  expect(screen.getByRole('button', { name: 'Add LSV to your menu' })).toHaveAttribute('aria-pressed', 'false')
  expect(JSON.parse(localStorage.getItem('heritage-translation-favorites'))).not.toContain('LSV')

  fireEvent.click(screen.getByText('Ukrainian Heritage Translation'))
  expect(choose).toHaveBeenCalledWith('UHT')
})

it('filters by name or language', () => {
  render(<TranslationList onChoose={() => {}} />)
  fireEvent.change(screen.getByLabelText('Search'), { target: { value: 'español' } })
  expect(screen.getByText('BES')).toBeInTheDocument()
  expect(screen.queryByText('KJV')).not.toBeInTheDocument()
})

it('shows UHT principles and revision history, and UKRK as published', () => {
  const { unmount } = render(<TranslationInfo translationId="UHT" />)
  expect(screen.getByRole('heading', { name: 'Principles' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Revision 1 · Modern і after consonants' })).toBeInTheDocument()
  expect(screen.getByText('34,481 words in 19,189 verses.')).toBeInTheDocument()
  unmount()
  render(<TranslationInfo translationId="UKRK" />)
  expect(screen.getByText('As published in 1905, with its spelling and verse numbers')).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Principles' })).not.toBeInTheDocument()
})
