import { test, expect } from '@playwright/test'

test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

test('the match bar never covers the tapped word or its match', async ({ page }) => {
  await page.goto('/#/genesis/31/47?t=BES,ORIGINAL')
  const row = page.locator('#verse-31-47')
  const word = row.locator('[data-translation="BES"] .bible-word-link').filter({ hasText: /^sahaduta$/, visible: true })
  const match = row.locator('[data-translation="ORIGINAL"] .bible-word-link-active').filter({ visible: true })
  const bar = page.getByRole('region', { name: 'Selected word match' })
  const top = locator => locator.evaluate(node => Math.round(node.getBoundingClientRect().top))
  await expect(word).toBeVisible()
  // The link has scrolled to its verse; from here on only the reader and the bar move the page.
  await expect.poll(async () => { const before = await top(word); await page.waitForTimeout(200); return await top(word) - before }).toBe(0)

  for (const place of [75, 110, 150, 320]) {
    await word.evaluate((node, y) => window.scrollBy(0, node.getBoundingClientRect().top - y), place)
    await expect.poll(() => top(word)).toBe(place)
    await word.tap()
    await expect(match).toHaveCount(1)
    const barBottom = await bar.evaluate(node => node.getBoundingClientRect().bottom)
    expect(await top(word)).toBeGreaterThanOrEqual(Math.floor(barBottom))
    expect(await top(match)).toBeGreaterThanOrEqual(Math.floor(barBottom))
    // A word that is clear of the bar stays where it was tapped.
    if (place === 320) expect(Math.abs(await top(word) - place)).toBeLessThanOrEqual(2)
    await bar.getByRole('button', { name: 'Clear word match' }).tap()
    await expect(bar).toHaveCount(0)
  }
})

test('a page that was just opened does not jump to the top in the middle of a tap', async ({ page }) => {
  // Hold back the last scroll to the top, and let it come due during the press.
  await page.addInitScript(() => {
    const { setTimeout: set, clearTimeout: clear } = window
    let late = null
    window.setTimeout = (run, delay, ...rest) => {
      if (delay !== 80 || window.location.hash !== '#/settings/audio') return set.call(window, run, delay, ...rest)
      late = run
      return -80
    }
    window.clearTimeout = timer => { if (timer === -80) late = null; else clear.call(window, timer) }
    window.addEventListener('mousedown', event => {
      if (event.target.textContent !== 'Internal Storage') return
      window.pressedAt = window.scrollY
      late?.()
    })
  })
  await page.setViewportSize({ width: 390, height: 420 })
  await page.goto('/#/settings/advanced')
  await page.getByRole('button', { name: /^Audio Settings/ }).click()
  await page.getByRole('button', { name: 'Internal Storage', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Internal Storage' })).toBeVisible()
  expect(await page.evaluate(() => window.pressedAt)).toBeGreaterThan(0)
})
