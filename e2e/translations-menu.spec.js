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
  await dialog.getByRole('button', { name: 'Remove LSV from your menu' }).click()
  await dialog.getByText('King James Version').click()
  await expect(dialog).toBeHidden()
  await expect(page.getByTitle('Change translation')).toHaveText('KJV')
  await page.getByTitle('Change translation').click()
  await expect(page.getByRole('button', { name: /^LSV Literal Standard Version/ })).toHaveCount(0)
})
