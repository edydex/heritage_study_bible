import { test, expect } from '@playwright/test'

// Set once, so that reloads show what the page itself saved.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('heritage-translation')) return
    localStorage.setItem('heritage-translation', 'KJV')
    localStorage.setItem('heritage-parallel-translation', 'LSV')
    localStorage.setItem('heritage-default-translation-v2', 'done')
    localStorage.setItem('heritage-uht-split', 'done')
  })
  await page.setViewportSize({ width: 390, height: 844 })
})

const shown = page => page.getByTitle('Change translation')
const verse = (page, id, translation) => page.locator(`#verse-${id} [data-translation="${translation}"]:visible, #verse-${id}[data-translation="${translation}"]:visible`).first()
const saved = page => page.evaluate(() => [localStorage.getItem('heritage-translation'), localStorage.getItem('heritage-parallel-translation')])
async function pick(page, name) {
  await shown(page).click()
  await page.getByRole('button', { name: /^All translations/ }).click()
  await page.getByRole('dialog', { name: 'All translations' }).getByText(name).click()
}

test('?t=BES holds for the visit: other chapters, other pages and a reload, but not a new tab', async ({ page, context }) => {
  await page.goto('/#/john/3?t=BES')
  await expect(shown(page)).toHaveText('BES')
  await expect(page.locator('#verse-3-16:visible')).toContainText('Dios')
  await page.goto('/#/romans/8')
  await expect(page.locator('#verse-8-1:visible')).toBeVisible()
  await expect(shown(page)).toHaveText('BES')
  await page.goto('/#/about')
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(shown(page)).toHaveText('BES')
  await page.reload()
  await expect(page).toHaveURL(/#\/romans\/8$/)
  await expect(shown(page)).toHaveText('BES')
  expect(await saved(page)).toEqual(['KJV', 'LSV'])

  const tab = await context.newPage()
  await tab.goto('/#/john/3')
  await expect(shown(tab)).toHaveText('KJV')
})

test('a translation picked after a link is saved and replaces the link’s, in the address too', async ({ page }) => {
  await page.goto('/#/john/3/16?t=bes')
  await expect(shown(page)).toHaveText('BES')
  await pick(page, 'Literal Standard Version')
  await expect(shown(page)).toHaveText('LSV')
  await expect(page).toHaveURL(/#\/john\/3\/16$/)
  await page.reload()
  await expect(shown(page)).toHaveText('LSV')
  expect((await saved(page))[0]).toBe('LSV')
})

test('picking the link’s own translation keeps it for good', async ({ page }) => {
  await page.goto('/#/john/3?t=BES')
  await expect(shown(page)).toHaveText('BES')
  await shown(page).click()
  await page.getByRole('button', { name: /^BES .*(?<!About)$/, pressed: true }).click()
  await expect.poll(async () => (await saved(page))[0]).toBe('BES')
})

test('two translations open side by side without changing either saved one', async ({ page }) => {
  await page.goto('/#/john/3/16?t=BES,ORIGINAL')
  await expect(verse(page, '3-16', 'ORIGINAL')).toBeVisible()
  await expect(verse(page, '3-16', 'BES')).toBeVisible()
  expect(await saved(page)).toEqual(['KJV', 'LSV'])
})

test('a link to the reader’s usual second translation does not change that choice', async ({ page }) => {
  await page.goto('/#/john/3?t=LSV')
  await expect(shown(page)).toHaveText('LSV')
  await page.waitForTimeout(300)
  expect(await saved(page)).toEqual(['KJV', 'LSV'])
})

for (const t of ['NIV', 'UKRK-R', '', 'BES,NIV']) {
  test(`?t=${t} opens in the reader’s own translation`, async ({ page }) => {
    await page.goto(`/#/john/3/16?t=${t}`)
    await expect(page.locator('#verse-3-16:visible')).toBeInViewport()
    await expect(shown(page)).toHaveText('KJV')
  })
}

test('links without t open in the reader’s own translation', async ({ page }) => {
  await page.goto('/#/john/3/16')
  await expect(page.locator('#verse-3-16:visible')).toBeInViewport()
  await expect(shown(page)).toHaveText('KJV')
})

test('?t=BES on the site’s own address opens the last passage in it', async ({ page }) => {
  await page.goto('/?t=BES')
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  await expect(shown(page)).toHaveText('BES')
  await pick(page, 'Berean Standard Bible')
  await expect(shown(page)).toHaveText('BSB')
  await page.reload()
  await expect(shown(page)).toHaveText('BSB')
})
