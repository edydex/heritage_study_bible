import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.setViewportSize({ width: 390, height: 844 })
})

const about = page => page.getByRole('heading', { name: 'About', exact: true })

for (const address of ['/about/', '/#/about', '/#/settings/about']) {
  test(`${address} opens About, and its Back button leads to the Bible`, async ({ page }) => {
    await page.goto(address)
    await expect(about(page)).toBeVisible()
    await expect(page).toHaveURL(/\/#\/about$/)
    await page.getByRole('button', { name: 'Back', exact: true }).click()
    await expect(page).toHaveURL(/#\/genesis\/1$/)
    await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  })
}

test('Settings leads to /about, and Back retraces Thanks, About, Settings and the passage', async ({ page }) => {
  await page.goto('/#/john/3')
  await expect(page.locator('#verse-3-1:visible')).toBeVisible()
  await page.getByTitle('Text size settings').click()
  await page.getByRole('button', { name: /More settings/ }).click()
  await page.getByRole('button', { name: /About Heritage Study Bible/ }).click()
  await expect(page).toHaveURL(/\/#\/about$/)
  await page.getByRole('link', { name: 'See Special thanks' }).click()
  await expect(page).toHaveURL(/#\/about\/thanks$/)
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(about(page)).toBeVisible()
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(page).toHaveURL(/#\/settings\/advanced$/)
  await page.evaluate(() => window.history.back())
  await expect(page).toHaveURL(/#\/john\/3$/)
})

test('the older address of Special thanks still opens it', async ({ page }) => {
  await page.goto('/#/settings/about/thanks')
  await expect(page).toHaveURL(/#\/about\/thanks$/)
  await expect(page.getByRole('heading', { name: /Special thanks/i }).first()).toBeVisible()
})
