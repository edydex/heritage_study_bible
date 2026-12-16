import { expect, test } from '@playwright/test'

const verse = (page, id, number) =>
  page.locator(`[data-verse-content][data-translation="${id}"][data-verse="${number}"]:visible`)
const word = (page, id, number, name) => verse(page, id, number).locator('[data-word-link]').filter({ hasText: name })
const paired = (page, id, number) => verse(page, id, number).locator('.bible-word-link-active')

test('Spanish OT Psalm heading stays separate from the body and the supplied second pastor', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/psalms/23/1?t=BES,ORIGINAL')
  await expect(page.locator('[data-spanish-link-coverage]')).toContainText('7 of 7')
  await word(page, 'BES', 0, /^David$/).click()
  await expect(paired(page, 'ORIGINAL', 1)).toHaveCount(1)
  const psalmist = await paired(page, 'ORIGINAL', 1).textContent()
  expect(psalmist.normalize('NFD').replace(/[^א-ת]/g, '')).toBe('לדוד')
  await word(page, 'BES', 1, /^pastor$/).click()
  await expect(paired(page, 'ORIGINAL', 1)).toHaveCount(1)
  await paired(page, 'ORIGINAL', 1).click()
  await expect(paired(page, 'BES', 1)).toHaveText(['mi', 'pastor'])
  await expect(word(page, 'BES', 4, /^pastor$/)).toHaveAttribute('data-word-paired', 'false')
})

test('Spanish OT Hebrew Word Study uses the Spanish wording for a reviewed name', async ({ page }) => {
  await page.goto('/#/ruth/1/2?t=BES,ORIGINAL')
  const name = word(page, 'BES', 2, /^Elimelec$/)
  await expect(name).toHaveAttribute('data-word-paired', 'true')
  await name.press('Shift+Enter')
  const dialog = page.getByRole('dialog', { name: /Word study/ })
  await expect(dialog.getByLabel('Verse wording')).toHaveValue('BES')
  await expect(dialog).toContainText('H458')
  const row = dialog.locator('li').filter({ hasText: 'Ruth 1:2' }).first()
  await expect(row.locator('[data-occurrence-translation="BES"] mark')).toHaveText('Elimelec')
})

test('Spanish OT pending chapter stays readable without borrowing links from another chapter', async ({ page }) => {
  await page.goto('/#/psalms/23/1?t=BES,ORIGINAL')
  await expect(word(page, 'BES', 1, /^pastor$/)).toHaveAttribute('data-word-paired', 'true')
  await page.goto('/#/psalms/24/1?t=BES,ORIGINAL')
  await expect(page.locator('[data-word-links-unavailable]')).toContainText('both reviews')
  await expect(verse(page, 'BES', 1)).toContainText('tierra')
  await expect(verse(page, 'BES', 1).locator('[data-word-paired="true"]')).toHaveCount(0)
  await expect(page.getByRole('checkbox', { name: 'Word links', exact: true })).toHaveCount(0)
})

test('Spanish OT same name in adjacent clauses keeps the right Hebrew verse and study entry', async ({ page }) => {
  await page.goto('/#/genesis/2/5?t=BES,ORIGINAL')
  const names = word(page, 'BES', 5, /^Dios$/)
  await expect(names).toHaveCount(2)
  await names.first().click()
  await expect(paired(page, 'ORIGINAL', 4)).toHaveCount(1)
  await expect(paired(page, 'ORIGINAL', 5)).toHaveCount(0)
  await names.last().click()
  await expect(paired(page, 'ORIGINAL', 4)).toHaveCount(0)
  await expect(paired(page, 'ORIGINAL', 5)).toHaveCount(1)
  await names.first().press('Shift+Enter')
  const dialog = page.getByRole('dialog', { name: /Word study/ })
  await expect(dialog).toContainText('H430')
  const moved = dialog.locator('li').filter({ has: page.getByText('Genesis 2:4', { exact: true }) })
  await expect(moved.locator('[data-occurrence-translation="BES"] mark')).toHaveText('Dios')
  await expect(moved).toContainText('BES 2:5')
})

test('Spanish OT two fields in Genesis 4:8 have different textual evidence', async ({ page }) => {
  await page.goto('/#/genesis/4/8?t=BES,ORIGINAL')
  const fields = word(page, 'BES', 8, /^campo$/)
  await expect(fields).toHaveCount(2)
  await expect(fields.first()).toHaveAttribute('data-word-paired', 'false')
  await expect(fields.last()).toHaveAttribute('data-word-paired', 'true')
  await fields.last().click()
  await expect(paired(page, 'ORIGINAL', 8)).toHaveCount(1)
})

test('Spanish OT Jonah keeps a moved verb attached to the beginning of the next Hebrew row', async ({ page }) => {
  await page.goto('/#/jonah/2/1?t=BES,ORIGINAL')
  await word(page, 'BES', 1, /^dijo$/).click()
  await expect(paired(page, 'ORIGINAL', 2)).toHaveCount(1)
  await expect(paired(page, 'ORIGINAL', 1)).toHaveCount(0)
})
