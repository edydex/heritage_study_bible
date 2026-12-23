import { afterEach, beforeEach, expect, it, vi } from 'vitest'

// The address and open layers, as the person sees them.
let history, keys = 0
const at = () => `${window.location.hash.slice(1)}${(window.history.state?.layers || []).map(layer => ` +${layer.name || layer.key}`).join('')}`
const settle = () => new Promise(resolve => setTimeout(resolve, 60))
const back = async () => { history.goBack(); await settle() }
// What the router does for navigate(path) and navigate(path, { replace: true }).
const go = async path => {
  window.history.pushState({ usr: null, key: `k${++keys}`, idx: (window.history.state?.idx || 0) + 1 }, '', `#${path}`)
  history.noteRoute(); await settle()
}
const replace = async path => {
  window.history.replaceState({ usr: null, key: `k${++keys}`, idx: window.history.state?.idx || 0 }, '', `#${path}`)
  history.noteRoute(); await settle()
}
function layer(key, options = {}) {
  const item = { key, ...options, shown: true, close: vi.fn(() => { item.shown = false }) }
  const release = history.openLayer(item)
  item.dismiss = () => { item.shown = false; release() }
  item.unmount = () => { item.shown = false; release({ unmounted: true }) }
  return item
}

beforeEach(async () => {
  window.scrollTo = vi.fn()
  vi.resetModules()
  window.history.pushState({ usr: null, key: `k${++keys}`, idx: 0 }, '', '#/romans/1')
  history = await import('./backHistory')
  history.installBackHistory()
  // The router renders the page after each address change.
  window.addEventListener('popstate', () => setTimeout(() => history.noteRoute(), 5))
  history.noteRoute()
  await settle()
})
// Each test has its own module; the earlier ones must stop listening.
const added = []
const addEventListener = window.addEventListener.bind(window)
window.addEventListener = (...args) => { added.push(args); addEventListener(...args) }
afterEach(() => {
  delete window.history.pushState
  delete window.history.replaceState
  for (const [type, listener, options] of added.splice(0)) window.removeEventListener(type, listener, options)
})

it('Back closes the layer on top and stays on the page', async () => {
  const panel = layer('panel')
  const dialog = layer('dialog')
  await settle()
  expect(at()).toBe('/romans/1 +panel +dialog')
  await back()
  expect([panel.shown, dialog.shown]).toEqual([true, false])
  expect(dialog.close).toHaveBeenCalledTimes(1)
  await back()
  expect(panel.shown).toBe(false)
  expect(at()).toBe('/romans/1')
  expect(history.canGoBack()).toBe(false)
})

it('a layer closed on screen leaves nothing behind in the history', async () => {
  await go('/romans/2')
  const panel = layer('panel')
  await settle()
  panel.dismiss()
  await settle()
  expect(at()).toBe('/romans/2')
  expect(panel.close).not.toHaveBeenCalled()
  await back()
  expect(at()).toBe('/romans/1')
})

it('a menu that opens a dialog hands over its entry', async () => {
  const menu = layer('menu')
  await settle()
  const length = window.history.length
  menu.dismiss()
  const dialog = layer('dialog')
  await settle()
  expect(at()).toBe('/romans/1 +dialog')
  expect(window.history.length).toBe(length)
  await back()
  expect(dialog.shown).toBe(false)
  expect(at()).toBe('/romans/1')
})

it('a layer closed for a navigation is not visited on the way back', async () => {
  layer('picker')
  await settle()
  history.closeLayerThen('picker', () => { void go('/john/3') })
  await settle(); await settle()
  expect(at()).toBe('/john/3')
  await back()
  expect(at()).toBe('/romans/1')
  expect(history.canGoBack()).toBe(false)
})

it('a layer that navigated without closing first is skipped on the way back', async () => {
  const player = layer('player')
  await settle()
  await go('/audio')
  player.dismiss()
  await settle()
  expect(at()).toBe('/audio')
  await back(); await settle()
  expect(at()).toBe('/romans/1')
})

it('a kept layer reopens with what it remembered, and Back again leaves the page as it was', async () => {
  const study = layer('word-study', { keep: true })
  await settle()
  history.remember('word-study', { word: 'called' })
  await go('/acts/13'); study.dismiss(); await settle()
  expect(history.keptLayer('word-study')).toBe(null)
  const visit = history.currentVisit()
  await back()
  expect(at()).toBe('/romans/1 +word-study')
  expect(history.currentVisit()).toBeGreaterThan(visit)
  expect(history.keptLayer('word-study')).toEqual({ word: 'called' })
  const again = layer('word-study', { keep: true })
  await settle()
  expect(at()).toBe('/romans/1 +word-study')
  await back()
  expect(again.shown).toBe(false)
  expect(at()).toBe('/romans/1')
  expect(history.keptLayer('word-study')).toBe(null)
})

it('Back reopens a kept layer even before the page it led to has appeared', async () => {
  const study = layer('word-study', { keep: true })
  await settle()
  history.remember('word-study', { word: 'called' })
  window.history.pushState({ usr: null, key: 'next', idx: 1 }, '', '#/acts/13')
  study.dismiss()
  await back()
  expect(at()).toBe('/romans/1 +word-study')
  expect(history.keptLayer('word-study')).toEqual({ word: 'called' })
})

it('a kept layer whose page is loading again can still reopen', async () => {
  const commentary = layer('commentary', { keep: true })
  history.remember('commentary', { verse: 3 })
  await settle()
  commentary.unmount()
  await settle()
  expect(history.keptLayer('commentary')).toEqual({ verse: 3 })
  const again = layer('commentary', { keep: true })
  again.dismiss()
  await settle()
  expect(at()).toBe('/romans/1')
  expect(history.keptLayer('commentary')).toBe(null)
})

it('a kept layer with nothing remembered is dropped instead of using up a Back', async () => {
  const study = layer('word-study', { keep: true })
  await settle()
  await go('/acts/13'); study.dismiss(); await settle()
  await back()
  expect(history.keptLayer('word-study')).toBe(null)
  await settle()
  expect(at()).toBe('/romans/1')
})

it('"next chapter" under an open layer keeps the new chapter when Back closes the layer', async () => {
  const commentary = layer('commentary')
  await settle()
  await replace('/romans/2')
  expect(at()).toBe('/romans/2 +commentary')
  await back()
  expect(commentary.shown).toBe(false)
  expect(at()).toBe('/romans/2')
  expect(history.canGoBack()).toBe(false)
})

it('closing a layer and replacing the page in one tap leaves one entry, with the new address', async () => {
  await go('/romans/2')
  const panel = layer('panel')
  await settle()
  panel.dismiss()
  await Promise.resolve()
  await replace('/romans/3')
  await settle()
  expect(at()).toBe('/romans/3')
  await back()
  expect(at()).toBe('/romans/1')
  expect(history.canGoBack()).toBe(false)
})

it('a page opened while a closed layer is leaving the history is not lost', async () => {
  const panel = layer('panel')
  await settle()
  panel.dismiss()
  await Promise.resolve() // the step back has started
  await go('/john/3')
  await settle()
  expect(at()).toBe('/john/3')
  await back(); await settle()
  expect(at()).toBe('/romans/1')
  expect(history.canGoBack()).toBe(false)
})

it('remembers values per entry and knows which page Back returned to', async () => {
  history.remember('plan-day', 120)
  const first = window.history.state.key
  window.dispatchEvent(new Event('click'))
  await go('/luke/7')
  expect(history.recall('plan-day')).toBeUndefined()
  expect(history.isReturn(window.history.state.key)).toBe(false)
  await back()
  expect(history.recall('plan-day')).toBe(120)
  expect(history.isReturn(first)).toBe(true)
  await go('/luke/7')
  expect(history.isReturn(first)).toBe(false)
})
