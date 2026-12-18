import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('heritage-translation', 'BSB'); localStorage.setItem('heritage-default-translation-v2', 'done') })
  await page.setViewportSize({ width: 390, height: 844 })
})

async function study(page, path, verse, text) {
  await page.goto(path)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
  const word = page.locator(`#verse-${verse} [data-translation="BSB"] [data-word-link]:visible`).filter({ hasText: new RegExp(`^${text}$`) }).first()
  await word.click()
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  return page.getByRole('dialog', { name: `Word study: ${text}` })
}

test('Word Study counts how BSB translates εἰς and filters the verses to one rendering', async ({ page }) => {
  const dialog = await study(page, '/#/colossians/4', '4-11', 'for')
  const chart = dialog.locator('[data-translated-as="BSB"]')
  await expect(chart).toContainText('Translated in BSB as')
  const rows = chart.getByRole('listitem')
  await expect(rows).toHaveCount(5)
  await expect(rows.nth(0)).toContainText(/^to\s*\d+/)
  await expect(rows.nth(1)).toContainText(/^into\s*\d+/)
  await expect(chart.getByRole('button', { name: /^No separate word in BSB: \d+/ })).toBeVisible()
  await chart.getByRole('button', { name: /^for\s*\d+/ }).click()
  await expect(chart.getByRole('button', { name: /^for\s*\d+/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(dialog.getByRole('status').filter({ hasText: /^Showing \d+ of \d+ verses: “for”\./ })).toBeVisible()
  // Every verse left in the list renders εἰς as "for".
  const phrases = dialog.locator('[data-occurrence-translation="BSB"] p.font-semibold')
  await expect(phrases.first()).toBeVisible()
  for (const label of await phrases.allTextContents()) expect(label).toMatch(/“[Ff]or”/)
  await dialog.getByRole('button', { name: 'Show all verses' }).click()
  await expect(dialog.getByRole('status').filter({ hasText: /^Showing/ })).toHaveCount(0)
  // The chart follows the verse wording chosen above it.
  await dialog.getByLabel('Verse wording').selectOption('SYNO-W')
  await expect(dialog.locator('[data-translated-as="SYNO-W"]').getByRole('listitem').first()).toContainText(/^в\s*\d+/)
})

test('Old Testament Word Study highlights BSB words and folds Hebrew prefixes and suffixes into one rendering', async ({ page }) => {
  const dialog = await study(page, '/#/psalms/136', '136-1', 'loving')
  const chart = dialog.locator('[data-translated-as="BSB"]')
  const first = chart.getByRole('listitem').first()
  await expect(first).toContainText(/^loving devotion\s*\d+/)
  await first.getByRole('button').click()
  await expect(first).toContainText('His loving devotion')
  await expect(first).toContainText('in loving devotion')
  await expect(dialog.locator('[data-occurrence-translation="BSB"] mark').first()).toContainText(/loving devotion/i)
})
