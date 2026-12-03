import { expect, test } from '@playwright/test'

test('a BSB footnote appears at its text offset in the parallel column and opens from the keyboard', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto('/#/genesis/1')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original Original languages/ }).click()
  const verse = page.locator('#verse-1-3 [data-translation="BSB"]:visible')
  const marker = verse.getByRole('button', { name: 'BSB footnote 1:3' })
  await expect(marker).toBeVisible()
  const preceding = await marker.evaluate(button => {
    const range = document.createRange()
    range.setStart(button.closest('[data-verse-content]'), 0)
    range.setEndBefore(button.closest('sup'))
    const content = range.cloneContents()
    content.querySelectorAll('[data-selection-ignore]').forEach(element => element.remove())
    return content.textContent
  })
  expect(preceding).toBe('And God said, “Let there be light,”')
  await marker.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'BSB footnote 1:3' })
  await expect(dialog).toContainText('Cited in 2 Corinthians 4:6')
  await expect(dialog).toContainText('Public domain')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(marker).toBeFocused()
})

test('BSB Psalm title notes use the existing superscription in the mobile parallel reader', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto('/#/psalms/6')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original Original languages/ }).click()
  const titleNotes = page.locator('#verse-6-0 [data-translation="BSB"]:visible')
  await expect(titleNotes).toContainText('A Psalm by David.')
  await titleNotes.getByRole('button', { name: 'BSB Psalm 6 title footnote' }).click()
  const dialog = page.getByRole('dialog', { name: 'BSB Psalm 6 title footnote' })
  await expect(dialog).toContainText('Sheminith is probably a musical term')
  const nativeBackHandled = await page.evaluate(() =>
    !window.dispatchEvent(new CustomEvent('heritage:native-back', { cancelable: true })))
  expect(nativeBackHandled).toBe(true)
  await expect(dialog).toHaveCount(0)
})
