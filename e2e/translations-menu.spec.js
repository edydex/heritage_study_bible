import { test, expect } from '@playwright/test'

test('a reader who had UKRK-R selected keeps the modern spelling as UHT', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'UKRK')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto('/#/psalms/23')
  await expect(page.getByTitle('Change translation')).toHaveText('UHT')
  await expect(page.locator('[data-verse-content][data-translation="UHT"][data-verse="4"]')).toContainText('по долині тіни')
  await expect(page.locator('[data-translation-credit]')).toContainText('UHT · Work in progress')
})

test('All translations opens over the reader, groups languages and chooses a translation', async ({ page }) => {
  await page.goto('/#/john/1')
  await page.getByTitle('Change translation').click()
  await page.getByRole('button', { name: /All translations/ }).click()
  const dialog = page.getByRole('dialog', { name: 'All translations' })
  await expect(dialog.getByRole('region', { name: 'Ukrainian · Українська' })).toBeVisible()
  await dialog.getByText('King James Version').click()
  await expect(dialog).toBeHidden()
  await expect(page.getByTitle('Change translation')).toHaveText('KJV')
  await page.getByTitle('Change translation').click()
  await expect(page.getByRole('button', { name: /^LSV Literal Standard Version/ })).toHaveCount(0)
})

// The translations in the short menu, read from their "About" buttons.
async function menu(page) {
  await page.getByTitle('Change translation').click()
  await expect(page.getByRole('heading', { name: 'Favorites' })).toBeVisible()
  const names = await page.getByRole('button', { name: /^About [A-Z-]+$/ }).evaluateAll(buttons => buttons.map(button => button.getAttribute('aria-label').slice(6)))
  return names.sort()
}

test('a new reader has only the BSB in the menu until they star another', async ({ page }) => {
  await page.goto('/#/john/1')
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  expect(await menu(page)).toEqual(['BSB'])
  await page.getByRole('button', { name: /^All translations/ }).click()
  await page.getByRole('button', { name: 'Add UHT to your menu' }).click()
  await page.getByRole('dialog', { name: 'All translations' }).getByRole('button', { name: 'Close' }).click()
  expect(await menu(page)).toEqual(['BSB', 'UHT'])
})

test('a reader who never chose stars keeps their own translation in the menu, also while a link shows another', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'KJV')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto('/#/john/1')
  await expect(page.getByTitle('Change translation')).toHaveText('KJV')
  expect(await menu(page)).toEqual(['BSB', 'KJV'])
  await page.goto('/#/john/3?t=BES')
  await expect(page.getByTitle('Change translation')).toHaveText('BES')
  expect(await menu(page)).toEqual(['BES', 'BSB', 'KJV'])
})

test('stars chosen before stay as they were', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
    localStorage.setItem('heritage-translation-favorites', JSON.stringify(['KJV', 'SYNO-W', 'UHT']))
  })
  await page.goto('/#/john/1')
  await expect(page.getByTitle('Change translation')).toHaveText('BSB')
  expect(await menu(page)).toEqual(['BSB', 'KJV', 'SYNO-W', 'UHT'])
})
