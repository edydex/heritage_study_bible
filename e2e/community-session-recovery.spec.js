import { expect, test } from '@playwright/test'

test('a saved church with no session offers email sign-in while retaining public resources', async ({ page }) => {
  const community = {
    manifestUrl: 'https://church.example/.well-known/heritage-community.json',
    manifest: {
      id: 'recovery-church', name: 'Recovery Church', apiBaseUrl: 'https://church.example/api',
      auth: { requestUrl: 'https://church.example/api/community/auth/magic-link' },
    },
    contentPreview: { manifest: { id: 'recovery-content', name: 'Recovery Church' } },
    status: 'joined', primary: true, member: { displayName: 'Test Reader', email: 'reader@example.com' },
  }
  await page.addInitScript(record => {
    localStorage.setItem('heritage-communities-v1', JSON.stringify([record]))
    localStorage.setItem('heritage-content-servers-v2', JSON.stringify([{ ...record.contentPreview, enabled: true }]))
  }, community)
  await page.route('https://church.example/**', route => route.abort())
  const signIns = []
  await page.route(community.manifest.auth.requestUrl, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: {
      'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'content-type',
    } })
    signIns.push(route.request().postDataJSON())
    return route.fulfill({ status: 200, json: { expiresAt: '2030-01-01T00:00:00Z' }, headers: { 'Access-Control-Allow-Origin': '*' } })
  })
  await page.goto('/#/settings/content-servers?signin')
  const churchSignIn = page.getByRole('region', { name: 'Church sign-in' })
  await expect(churchSignIn.getByText('Member sign-in needed')).toBeVisible()
  await expect(page.getByText('Signed in as Test Reader')).toHaveCount(0)
  expect(signIns).toHaveLength(0)
  await churchSignIn.getByRole('button', { name: 'Sign in again', exact: true }).click()
  await expect(page.getByLabel('Church sign-in email')).toHaveValue('reader@example.com')
  await page.getByRole('button', { name: 'Send church sign-in link' }).click()
  await expect(churchSignIn.getByText('Waiting for email sign-in')).toBeVisible()
  expect(signIns).toHaveLength(1)
  expect(signIns[0]).toMatchObject({ email: 'reader@example.com', flow: 'community' })
  // The church's public library stays installed while member sign-in is pending.
  await expect(page.getByRole('heading', { name: 'Recovery Church', level: 3 })).toBeVisible()
})

test('More Settings leads to church sign-in and Sync, and links to the church app', async ({ page }) => {
  await page.goto('/#/settings/advanced')
  const churchApp = page.getByRole('link', { name: 'libre.church' })
  await expect(churchApp).toHaveAttribute('href', 'https://libre.church')
  await expect(churchApp).toHaveAttribute('target', '_blank')
  await expect(page.getByRole('button', { name: 'Community Home' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Content Servers' }).click()
  await expect(page.getByRole('region', { name: 'Church sign-in' })).toBeVisible()
  await page.goBack()
  await page.getByRole('button', { name: /^Sync\b/ }).click()
  await expect(page.getByText('Automatic Sync')).toBeVisible()
})

test('removed Community Home and calendar addresses open the Bible instead', async ({ page }) => {
  for (const route of ['/community', '/community/calendar', '/community/calendar/events/1']) {
    await page.goto('about:blank')
    await page.goto(`/#${route}`)
    await expect(page.getByText(/In the beginning/).first()).toBeVisible()
    await expect(page).toHaveURL(/#\/genesis\/1$/)
    await expect(page.getByRole('heading', { name: 'Community Home' })).toHaveCount(0)
    await expect(page.getByRole('region', { name: 'Church calendar' })).toHaveCount(0)
  }
})

test('removed song and hymn addresses open the Bible instead', async ({ page }) => {
  for (const route of [
    '/resources/songs',
    '/resources/songs/before-the-throne',
    '/community-song?access=member&server=church-content&url=https%3A%2F%2Fchurch.example%2Fcontent%2Fsongs%2F42',
    '/resources/tools/hymns',
  ]) {
    await page.goto('about:blank')
    await page.goto(`/#${route}`)
    await expect(page.getByText(/In the beginning/).first()).toBeVisible()
    await expect(page).toHaveURL(/#\/genesis\/1$/)
  }
})

test('Resources and More no longer offer songs or hymns', async ({ page }) => {
  await page.goto('/#/resources/tools')
  await expect(page.getByRole('button', { name: /Apocrypha/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Hymns/ })).toHaveCount(0)
  await page.goto('/#/settings/advanced')
  await expect(page.getByText('Church calendar, serving and songs are in the')).toBeVisible()
})

test('song copies saved by earlier versions are removed once, leaving other saved resources', async ({ page }) => {
  // Keep the separate one-time service-worker cleanup from clearing every cache in this test.
  await page.addInitScript(() => localStorage.setItem('heritage-sw-cleanup-v1', 'done'))
  await page.goto('/#/genesis/1')
  await expect(page.getByText(/In the beginning/).first()).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('heritage-song-storage-cleanup-v1'))).toBe('done')
  await page.evaluate(async () => {
    await (await caches.open('heritage-member-songs-v1-test')).put('https://church.example/content/songs/42', new Response('member lyrics'))
    await (await caches.open('heritage-remote-content-v3')).put('https://church.example/content/books/1', new Response('book'))
    await new Promise((resolve, reject) => {
      const request = indexedDB.open('heritage-saved-songs-v1', 1)
      request.onupgradeneeded = () => request.result.createObjectStore('songs')
      request.onsuccess = () => { request.result.close(); resolve() }
      request.onerror = () => reject(request.error)
    })
    localStorage.removeItem('heritage-song-storage-cleanup-v1')
  })
  await page.reload()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('heritage-song-storage-cleanup-v1'))).toBe('done')
  await expect.poll(() => page.evaluate(async () => (await indexedDB.databases()).map(database => database.name))).not.toContain('heritage-saved-songs-v1')
  const cacheNames = await page.evaluate(() => caches.keys())
  expect(cacheNames).not.toContain('heritage-member-songs-v1-test')
  expect(cacheNames).toContain('heritage-remote-content-v3')
})
