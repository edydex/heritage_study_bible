import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-content-servers-v2', JSON.stringify([{ enabled: true, manifest: { id: 'test-songs', name: 'Test songs' }, catalogs: { songs: { items: [{ id: '1', title: 'Formatting Example', content: { url: 'https://songs.example/song.json', mediaType: 'application/vnd.heritage.song+json' } }] } } }]))
  })
  await page.route('https://songs.example/**', route => {
    if (route.request().url().includes('/song.json')) return route.fulfill({ json: { title: 'Formatting Example', lyrics: '^1\nFirst sung line\nSecond sung line\n---\nA new paragraph\n\n^2\nThe next verse', russianLyrics: '^1\nПервая строка\n---\nВторая строка\n\n^2\nДругой куплет' } })
    return route.fulfill({ status: 503, json: { error: 'Fixture endpoint unavailable' } })
  })
})

test('English and Russian lyrics hide cue markers and keep paragraph and verse separation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/resources/songs/song-formatting-example')
  await expect(page.getByRole('heading', { name: 'Verse 1', exact: true })).toBeVisible()
  await expect(page.locator('.song-lyrics__section')).toHaveCount(2)
  await expect(page.locator('.song-lyrics__section').first().locator('p')).toHaveCount(2)
  await expect(page.locator('.song-lyrics')).not.toContainText('^1')
  await expect(page.locator('.song-lyrics')).not.toContainText('---')
  await page.getByRole('button', { name: /RU/ }).click()
  await expect(page.getByRole('heading', { name: 'Куплет 2' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.screenshot({ path: test.info().outputPath('heritage-song-phone-20260916.png'), fullPage: true })
})
