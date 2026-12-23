import { beforeEach, expect, it, vi } from 'vitest'

let service
// A new visit: the module loads again, with or without the tab's storage.
async function visit({ newTab = false } = {}) {
  if (newTab) sessionStorage.clear()
  vi.resetModules()
  service = await import('./translationChoice')
}
const saved = () => [localStorage.getItem('heritage-translation'), localStorage.getItem('heritage-parallel-translation')]

beforeEach(async () => {
  localStorage.clear()
  localStorage.setItem('heritage-translation', 'KJV')
  localStorage.setItem('heritage-parallel-translation', 'LSV')
  await visit({ newTab: true })
})

it('keeps a link’s translations through a reload of the tab, not in a new one, and saves neither', async () => {
  service.followLink({ primary: 'BES', secondary: 'BSB' })
  await visit()
  expect(service.linkChoice()).toEqual({ primary: 'BES', secondary: 'BSB' })
  await visit({ newTab: true })
  expect(service.linkChoice()).toEqual({})
  expect(saved()).toEqual(['KJV', 'LSV'])
})

it('a later link with one translation leaves the other column alone', () => {
  service.followLink({ primary: 'BES', secondary: 'BSB' })
  service.followLink({ primary: 'UHT', secondary: null })
  expect(service.linkChoice()).toEqual({ primary: 'UHT', secondary: 'BSB' })
})

it('ends the link’s choice for the column the reader picks, even when they pick the same translation', async () => {
  service.followLink({ primary: 'BES', secondary: 'BSB' })
  service.saveTranslation('BES')
  await visit()
  expect(service.linkChoice()).toEqual({ secondary: 'BSB' })
  service.saveParallelTranslation('UHT')
  await vi.waitFor(() => expect(saved()).toEqual(['BES', 'UHT']))
  await visit()
  expect(service.linkChoice()).toEqual({})
})

it('a visit by link does not use up the one-time move of UKRK readers to UHT', () => {
  service.followLink({ primary: 'BES' })
  expect(service.migrateUkrainianChoice('UKRK')).toBe('UHT')
  service.saveTranslation('UKRK')
  expect(service.migrateUkrainianChoice('UKRK')).toBe('UKRK')
})
