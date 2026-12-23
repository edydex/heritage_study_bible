// One history for the Android button, the browser's Back and the iPhone swipe.
//
// The router makes an entry for each passage or page. A layer that opens over
// it (a dialog, panel, menu or search results) adds an entry for the same
// address, whose state lists the layers open there: { ...routerState, layers }.
// Back leaves that entry, and the layer closes. Closing a layer on screen takes
// its entry out of the history the same way.
//
// A layer with `keep` can reopen: when a link in it leads to another page, its
// entry stays in the history, and Back shows the layer again. What it needs to
// look the same (and where each page was scrolled) is remembered per entry,
// in memory only.

const MEMORY_LIMIT = 60
const SETTLED_MS = 400
const TRAVERSE_LIMIT_MS = 3000
const RESTORE_LIMIT_MS = 10000

const memory = new Map() // entry key -> Map(name -> value)
const subscribers = new Set()
let open = [] // layers on screen, oldest first: { key, keep, page, close }
let released = new Set() // kept layers closed on screen, whose entry is still current
let waiting = [] // work to run once the history matches the screen
let current = null // the current entry: { idx, key, usr, href, layers }
let shownKey = null // key of the entry whose page the router has rendered
let returnedTo = null // key of the entry Back or Forward returned to
let visit = 0
let traversing = false
let traverseTimer = null
let overtaking = [] // pages opened while an entry was being taken out
let syncTimer = null
let restoring = null
let scrollTimer = null
let layerCount = 0
let installed = false // tests of single components run without it

const state = () => window.history.state || {}
const layersOf = value => (Array.isArray(value?.layers) ? value.layers : [])
const entryKey = () => state().key || 'default'
const uniqueKey = name => `${name}-${Date.now().toString(36)}-${++layerCount}`
const describe = ({ key, keep, page }) => ({ key, ...(keep && { keep: true }), ...(page && { page: true }) })

function readEntry() {
  const { idx = 0, key = 'default', usr = null } = state()
  return { idx: idx ?? 0, key, usr, href: window.location.href, layers: layersOf(state()) }
}

function write(method, layers) {
  window.history[method]({ ...state(), layers }, '')
  current = readEntry()
}

/* Memory of each entry */

function entryMemory(key, create) {
  if (!memory.has(key) && create) {
    memory.set(key, new Map())
    if (memory.size > MEMORY_LIMIT) memory.delete(memory.keys().next().value)
  }
  return memory.get(key)
}

/** Keep a value with a history entry (the current one), for when Back returns to it. */
export function remember(name, value, key = entryKey()) { entryMemory(key, true).set(name, value) }
export function recall(name) { return entryMemory(entryKey())?.get(name) }

/** True on a page that Back or Forward returned to, whose place is being restored. */
export function isReturn(key) { return returnedTo === key }

/* Scroll position of each entry. A layer with `page` replaces the page's own
   content, so it has its own position. */

const scrollName = layers => ['scroll', ...layersOf({ layers }).filter(layer => layer.page).map(layer => layer.key)].join(':')
const scrollTop = () => window.scrollY || document.documentElement.scrollTop || 0

// A verse finds the place again even when the text above it changed height.
function firstVerseOnScreen() {
  const top = document.querySelector('header')?.getBoundingClientRect().bottom || 0
  for (const verse of document.querySelectorAll('[id^="verse-"]')) {
    const rect = verse.getBoundingClientRect()
    if (rect.height && rect.bottom > Math.max(0, top)) return { id: verse.id, top: rect.top }
  }
  return null
}

function saveScroll() {
  clearTimeout(scrollTimer); scrollTimer = null
  if (restoring) return
  remember(scrollName(layersOf(state())), { y: scrollTop(), verse: firstVerseOnScreen() })
}

function restoreScroll(saved, key) {
  restoring?.stop()
  const started = performance.now()
  let settledAt = null, frame = null
  const stop = () => {
    cancelAnimationFrame(frame)
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.removeEventListener(type, stop, true)
    if (restoring?.stop === stop) restoring = null
  }
  // The text may still be loading, or the previous page still showing, so keep
  // putting the place back until it holds.
  const step = now => {
    const verse = saved.verse && document.getElementById(saved.verse.id)
    const furthest = document.documentElement.scrollHeight - window.innerHeight
    const ready = shownKey === key && (saved.verse ? Boolean(verse) : furthest >= saved.y - 1)
    if (ready) {
      const wanted = verse ? scrollTop() + verse.getBoundingClientRect().top - saved.verse.top : saved.y
      const target = Math.max(0, Math.min(wanted, furthest))
      if (Math.abs(target - scrollTop()) > 1) { window.scrollTo(0, target); settledAt = null }
      else settledAt ??= now
    } else settledAt = null
    if ((settledAt != null && now - settledAt > SETTLED_MS) || now - started > RESTORE_LIMIT_MS) return stop()
    frame = requestAnimationFrame(step)
  }
  restoring = { stop }
  // A person who scrolls has chosen a new place.
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) window.addEventListener(type, stop, true)
  frame = requestAnimationFrame(step)
}

/* Matching the history to the layers on screen */

function scheduleSync() {
  if (installed && syncTimer == null) syncTimer = setTimeout(sync, 0)
}

// Right after the tap that opened or closed a layer, once every layer it
// changed has reported, so that even an immediate Back finds the right entry.
function syncAfterTap() {
  if (installed) queueMicrotask(sync)
}

function traverse(steps) {
  traversing = true
  // A traversal the browser refuses must not block the next Back.
  traverseTimer = setTimeout(() => {
    finishTraverse()
    write('replaceState', layersOf(state()).filter(layer => open.some(item => item.key === layer.key)))
    sync()
  }, TRAVERSE_LIMIT_MS)
  window.history.go(-steps)
}

function sync() {
  clearTimeout(syncTimer); syncTimer = null
  // Wait for the router to render the entry's page: until then the layers on
  // screen are the previous page's.
  if (traversing || shownKey !== entryKey()) return
  const layers = layersOf(state())
  const live = layer => open.some(item => item.key === layer.key)
    || (layer.keep && !released.has(layer.key) && recall(layer.key) !== undefined)
  let depth = layers.length
  while (depth && !live(layers[depth - 1])) depth -= 1
  const missing = open.filter(item => !layers.some(layer => layer.key === item.key))
  // One closing while another opens (a menu that leads to a dialog) shares the entry.
  const extra = layers.length - depth - (missing.length ? 1 : 0)
  if (extra > 0) return traverse(extra)
  if (depth < layers.length) write('replaceState', [...layers.slice(0, depth), describe(missing.shift())])
  for (const layer of missing) write('pushState', [...layersOf(state()), describe(layer)])
  released.clear()
  const ready = waiting
  waiting = []
  ready.forEach(run => run())
}

// The router writes its entries as usual; the layers open over them come along.
function watchRouter() {
  const { pushState, replaceState } = window.history
  window.history.pushState = function push(...entry) {
    if (traversing) overtaking.push(entry)
    return pushState.apply(this, entry)
  }
  window.history.replaceState = function replace(value, ...address) {
    const layers = value?.layers || layersOf(state())
    replaceState.call(this, layers.length ? { ...value, layers } : value, ...address)
    current = readEntry()
  }
}

function finishTraverse() {
  traversing = false
  clearTimeout(traverseTimer)
  const pages = overtaking
  overtaking = []
  return pages
}

function handlePopState(event) {
  const wasTraversing = traversing
  if (wasTraversing) {
    // The browser drops a page opened before the step back was done. The router
    // already shows it, so put it on top again and leave the router alone.
    const pages = finishTraverse()
    if (pages.length) {
      event.stopImmediatePropagation()
      pages.forEach(page => window.history.pushState(...page))
      current = readEntry()
      scheduleSync()
      return
    }
  }
  const previous = current
  let entry = readEntry()
  if (state().idx == null) {
    // An address opened outside the router, such as an Android app link.
    window.history.replaceState({ ...state(), idx: (previous?.idx ?? -1) + 1, key: uniqueKey('link'), usr: null }, '')
    entry = readEntry()
  } else if (previous && previous.idx === entry.idx && previous.key !== entry.key) {
    // The page moved on under an open layer ("next chapter" with the
    // commentary open); the entry below it still has the older address.
    window.history.replaceState({ ...state(), key: previous.key, usr: previous.usr }, '', previous.href)
    entry = readEntry()
  }
  current = entry
  const pageChanged = previous?.key !== entry.key
  const scroll = scrollName(entry.layers)
  const viewChanged = pageChanged || scrollName(previous?.layers) !== scroll
  if (viewChanged || !wasTraversing) {
    // Going back to what is still on screen also puts its place back: the page
    // that was about to replace it may already have scrolled.
    if (!viewChanged && scrollTimer != null) saveScroll()
    clearTimeout(scrollTimer); scrollTimer = null
    restoring?.stop()
    const saved = recall(scroll)
    // Books restore their own reading place.
    if (saved && !window.location.hash.startsWith('#/resources/books/')) restoreScroll(saved, entry.key)
    returnedTo = saved ? entry.key : null
  }
  if (!wasTraversing) {
    const closing = pageChanged ? open : open.filter(item => !entry.layers.some(layer => layer.key === item.key))
    open = open.filter(item => !closing.includes(item))
    closing.reverse().forEach(item => item.close())
  }
  if (pageChanged) released.clear()
  visit += 1
  subscribers.forEach(notify => notify())
  scheduleSync()
}

/** Tell the history that the router has rendered the entry with this key. */
export function noteRoute(key = entryKey()) {
  if (!installed || key !== entryKey()) return // Back overtook this page
  current = readEntry()
  shownKey = current.key
  if (returnedTo !== current.key) returnedTo = null
  scheduleSync()
}

/* Layers */

export const nextLayerKey = () => uniqueKey('layer')

/** Register a layer that is on screen; returns the function that takes it out. */
export function openLayer(layer) {
  released.delete(layer.key)
  open.push(layer)
  syncAfterTap()
  // `unmounted`: its page went away (or is loading again), so a kept layer may
  // still reopen; otherwise the person closed it.
  return ({ unmounted = false } = {}) => {
    if (!open.includes(layer)) return // Back closed it
    open = open.filter(item => item !== layer)
    if (!unmounted) release(layer)
    syncAfterTap()
  }
}

function release(layer) {
  // Closed by a link that already led elsewhere: it stays in its own entry.
  if (!layer.keep || current?.key !== entryKey()) return
  released.add(layer.key)
  entryMemory(entryKey())?.delete(layer.key)
}

/** Close a layer, then run `next` (a navigation) once its entry is gone. */
export function closeLayerThen(key, next) {
  const layer = open.find(item => item.key === key)
  if (layer) {
    open = open.filter(item => item !== layer)
    release(layer)
    layer.close()
  }
  if (!installed) return next()
  waiting.push(next)
  sync()
}

/** What a kept layer remembered, when this entry shows it and the screen does not. */
export function keptLayer(key) {
  if (!hasLayer(key) || released.has(key) || open.some(item => item.key === key)) return null
  return recall(key) ?? null
}

/** Whether the current entry lists this layer, or any layer. */
export const hasLayer = key => layersOf(state()).some(layer => !key || layer.key === key)

export const subscribeToVisits = notify => { subscribers.add(notify); return () => subscribers.delete(notify) }
export const currentVisit = () => visit

/* Back */

export function canGoBack() { return (state().idx || 0) > 0 || hasLayer() }
export function goBack() { window.history.back() }

/** Listen before the router does, so both see the same corrected entry. */
export function installBackHistory() {
  if (installed || typeof window === 'undefined') return
  installed = true
  current = readEntry()
  watchRouter()
  window.addEventListener('popstate', handlePopState)
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimer)
    scrollTimer = setTimeout(saveScroll, 150)
  }, { passive: true })
  // A tap can leave the page before that timer runs.
  window.addEventListener('click', saveScroll, true)
  window.addEventListener('keydown', saveScroll, true)
}
