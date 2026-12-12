import { expect, test } from '@playwright/test'

const verse = (page, id, number) =>
  page.locator(`[data-verse-content][data-translation="${id}"][data-verse="${number}"]:visible`)

test('choose BES on a small phone, use Spanish references and retain the selection', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/#/john/3')
  await page.getByTitle('Change translation').click()
  const option = page.getByRole('button', { name: /^BES La Biblia en Español Sencillo/ })
  await option.scrollIntoViewIfNeeded()
  await expect(option).toBeInViewport({ ratio: 0.99 })
  await option.click()
  await expect(page.getByRole('heading', { name: 'Juan 3', exact: true })).toBeVisible()
  await expect(verse(page, 'BES', 16)).toContainText('de tal manera amó Dios')
  const input = page.getByTestId('reader-search-input')
  await input.fill('Salmo 23:1')
  await input.press('Enter')
  await expect(verse(page, 'BES', 0)).toHaveText('Salmo de David.')
  await expect(verse(page, 'BES', 1)).toHaveText(/^El Señor es mi pastor/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Salmos 23', exact: true })).toBeVisible()
  await expect(verse(page, 'BES', 0)).toHaveCount(1)
  await page.getByRole('button', { name: 'Salmos 23', exact: true }).click()
  await page.getByRole('button', { name: 'Génesis', exact: true }).click()
  await page.getByRole('button', { name: '1', exact: true }).first().click()
  await expect(verse(page, 'BES', 1)).toHaveText('Al principio Dios hizo el cielo y la tierra.')
  await expect(verse(page, 'BES', 2).getByTitle('Paragraph break in the source text')).toBeVisible()
})

test('BES can be added beside English from the Spanish tab and share a Psalm title row', async ({ page }) => {
  await page.goto('/#/psalms/51')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Spanish', exact: true }).click()
  await page.getByRole('button', { name: /^BES (Selected )?La Biblia en Español Sencillo/ }).click()
  await expect(verse(page, 'BES', 0)).toContainText('Natán')
  await expect(verse(page, 'BES', 1)).toHaveText(/^Ten piedad de mí/)
  await expect(verse(page, 'BSB', 1)).toContainText('Have mercy on me')
  await expect(verse(page, 'BES', 0)).toHaveCount(1)
})

test('Spanish and Greek show their own words and BES verse context without inferred links', async ({ page }) => {
  const attempted = []
  page.on('request', request => {
    if (request.url().includes('bes-word-links')) attempted.push(request.url())
  })
  await page.goto('/#/colossians/1/13?t=BES,ORIGINAL')
  await expect(verse(page, 'BES', 13)).toContainText('nos libró')
  const word = verse(page, 'BES', 13).getByRole('button', { name: 'libró', exact: true })
  await expect(word).toHaveAttribute('data-word-paired', 'false')
  await word.press('Shift+Enter')
  const dialog = page.getByRole('dialog', { name: /Word study/ })
  await expect(dialog).toContainText('Matching Spanish word forms')
  await dialog.getByRole('button', { name: 'Close word study' }).click()
  await verse(page, 'ORIGINAL', 13).locator('[data-word-link]').filter({ hasText: /ρ[ύύ]σατο/ }).click({ delay: 600 })
  await expect(dialog.getByLabel('Verse wording')).toHaveValue('BES')
  await expect(dialog.locator('[data-occurrence-translation="BES"]').filter({ hasText: 'nos libró del poder' })).toBeVisible()
  await expect(dialog.locator('[data-occurrence-translation="BES"] mark')).toHaveCount(0)
  expect(attempted).toEqual([])
})

test('Spanish headings and source gaps stay distinct from the Scripture text', async ({ page }) => {
  await page.goto('/#/1-samuel/13/1?t=BES')
  await expect(verse(page, 'BES', 1)).toContainText('Sin texto en esta edición.')
  await expect(verse(page, 'BES', 2)).toContainText('Saúl escogió')
  await page.goto('/#/song-of-solomon/1/4?t=BES')
  await expect(verse(page, 'BES', 4).getByText('Coro', { exact: true })).toHaveAttribute('data-selection-ignore')
  await expect(verse(page, 'BES', 4)).toContainText('Nos alegraremos')
})
