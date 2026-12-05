import { beforeEach, afterEach, expect, it, vi } from 'vitest'
import { CONTENT_SERVERS_STORAGE_KEY, getContentServerSubscriptions, getRemoteContentItem, getRemoteContentItemsForCategory, refreshContentCatalog, refreshStaleContentServers, removeContentServer } from './contentServers'
import { makeRemoteContentKey } from '../utils/contentProtocol'

const manifestUrl = 'https://church.example/heritage-content.json'
const booksUrl = 'https://church.example/catalogs/books'
const songsUrl = 'https://church.example/catalogs/songs'
const manifest = { schemaVersion: 2, kind: 'heritage-content-server', id: 'church', name: 'Church', catalogs: { books: booksUrl }, publications: {} }
const oldBook = { id: 'old', title: 'Withdrawn book', content: { url: 'https://church.example/content/books/old' } }
const server = () => ({ enabled: true, manifestUrl, manifest, lastCheckedAt: new Date().toISOString(), catalogs: { books: { items: [oldBook] } } })
const json = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } })
beforeEach(() => { localStorage.clear(); localStorage.setItem(CONTENT_SERVERS_STORAGE_KEY, JSON.stringify([server()])); vi.stubGlobal('fetch', vi.fn(async url => json(url === manifestUrl ? manifest : { schemaVersion: 2, contentType: 'books', items: [] }))) })
afterEach(() => vi.unstubAllGlobals())

it('ends a stalled catalog refresh after the request timeout and preserves the saved list', async () => {
  vi.useFakeTimers()
  fetch.mockImplementation((_url, { signal }) => new Promise((_resolve, reject) => signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))))
  try {
    const result = expect(refreshContentCatalog('church', 'books')).rejects.toThrow('too long')
    await vi.advanceTimersByTimeAsync(15000)
    await result
    expect(getContentServerSubscriptions()[0].catalogs.books.items).toEqual([oldBook])
  } finally { vi.useRealTimers() }
})

it('replaces an obsolete catalog, leaving notes and downloaded content untouched', async () => {
  localStorage.setItem('personal-notes-sentinel', 'keep')
  await refreshContentCatalog('church', 'books')
  expect(getContentServerSubscriptions()[0].catalogs.books.items).toEqual([])
  expect(localStorage.getItem('personal-notes-sentinel')).toBe('keep')
  expect(fetch.mock.calls.every(([, init]) => !init.headers.Authorization && init.cache === 'no-store')).toBe(true)
})

it('retains the previous catalog if a refresh fails', async () => {
  fetch.mockRejectedValue(new TypeError('Offline'))
  await expect(refreshContentCatalog('church', 'books')).rejects.toThrow('Offline')
  expect(getContentServerSubscriptions()[0].catalogs.books.items).toEqual([oldBook])
})

it('coalesces refreshes and does not resurrect a server removed during the request', async () => {
  let release
  fetch.mockImplementationOnce(() => new Promise(resolve => { release = resolve }))
  const first = refreshContentCatalog('church', 'books')
  const second = refreshContentCatalog('church', 'books')
  expect(first).toBe(second)
  removeContentServer('church')
  release(json(manifest))
  await first
  expect(getContentServerSubscriptions()).toEqual([])
})

it('neither lists nor opens songs saved before songs moved out, and rewrites that record once without fetching them', async () => {
  const song = { id: 'hymn', title: 'Saved song', content: { url: 'https://church.example/content/songs/hymn' } }
  const listsSongs = { ...manifest, catalogs: { songs: songsUrl, books: booksUrl } }
  localStorage.setItem(CONTENT_SERVERS_STORAGE_KEY, JSON.stringify([{ ...server(), manifest: listsSongs, catalogs: { songs: { items: [song] }, books: { items: [oldBook] } } }]))
  fetch.mockImplementation(async url => json(url === manifestUrl ? listsSongs : { schemaVersion: 2, contentType: 'books', items: [oldBook] }))

  expect(getRemoteContentItemsForCategory('songs')).toEqual([])
  expect(getRemoteContentItem(makeRemoteContentKey('church', 'songs', 'hymn'))).toBeNull()
  expect(getRemoteContentItem(makeRemoteContentKey('church', 'books', 'old'))).toMatchObject({ title: 'Withdrawn book' })

  await refreshStaleContentServers()
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([manifestUrl, booksUrl])
  expect(getContentServerSubscriptions()[0].catalogs).toEqual({ books: expect.objectContaining({ items: [expect.objectContaining({ id: 'old' })] }) })
  expect(getContentServerSubscriptions()[0].counts).toEqual({ books: 1 })
  await refreshStaleContentServers()
  expect(fetch).toHaveBeenCalledTimes(2)
})
