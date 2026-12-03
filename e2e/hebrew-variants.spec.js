import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
})

async function openHebrewChapter(page, chapter) {
  await page.goto(`/#/${chapter}`)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original Original languages/ }).click()
}

test('Genesis 4:8 toggles the preferred Samaritan words at their source anchor', async ({ page }) => {
  await openHebrewChapter(page, 'genesis/4')
  const source = page.locator('#verse-4-8 [data-translation="ORIGINAL"]:visible')
  const preferred = source.locator('[data-hebrew-preferred="gen-4-8"]')
  const marker = source.getByRole('button', { name: 'Hebrew variant for Genesis 4:8' })
  await expect(preferred).toHaveText('נלכה השדה')
  const preceding = await preferred.evaluate(node => {
    const range = document.createRange()
    range.selectNodeContents(node.closest('[data-verse-content]'))
    range.setEndBefore(node)
    const contents = range.cloneContents()
    contents.querySelectorAll('[data-selection-ignore]').forEach(element => element.remove())
    return contents.textContent
  })
  expect(preceding.endsWith('אָחִ֑יו')).toBe(true)
  const sourceWord = source.getByRole('button', { name: 'אָחִ֑יו', exact: true })
  const originalAnchor = await sourceWord.getAttribute('data-word-link')
  await marker.click()
  const panel = page.getByRole('dialog', { name: 'Hebrew readings · Genesis 4:8' })
  await expect(panel).toContainText('4 of 5 compared translations print the variant')
  await expect(panel.getByRole('link', { name: 'CC BY-NC 4.0' }).first()).toBeVisible()
  await expect(panel).toContainText('Let us go through into the plain')
  await expect(panel).not.toContainText('διέλθωμεν εἰς τὸ πεδίον')
  await panel.getByRole('button', { name: 'Masoretic text', exact: true }).click()
  await expect(panel.getByRole('button', { name: 'Masoretic text', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await panel.getByRole('button', { name: 'Close' }).click()
  await expect(preferred).toHaveCount(0)
  await expect(sourceWord).toHaveAttribute('data-word-link', originalAnchor)
  await marker.click()
  await panel.getByRole('button', { name: 'Preferred reading', exact: true }).click()
  await page.keyboard.press('Escape')
  await expect(panel).toHaveCount(0)
  await expect(preferred).toBeVisible()
})

test('Isaiah 53:11 exposes the light reading with its witness credit and no toggle', async ({ page }) => {
  await openHebrewChapter(page, 'isaiah/53')
  await page.getByRole('button', { name: 'Hebrew variant for Isaiah 53:11', exact: true }).click()
  const panel = page.getByRole('dialog')
  await expect(panel).toContainText('Masoretic text preferred')
  await expect(panel).toContainText('2 of 5 compared translations print the variant')
  await expect(panel).toContainText('1QIsaᵃ')
  await expect(panel.getByText('light', { exact: true })).toBeVisible()
  await expect(panel.getByRole('link', { name: 'CC BY-NC 4.0' }).first()).toBeVisible()
  await expect(panel.getByRole('group', { name: 'Choose Hebrew reading' })).toHaveCount(0)
})

test('Genesis shows quiet reviewed and note-only markers', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openHebrewChapter(page, 'genesis/2')
  await page.getByRole('button', { name: 'Hebrew variant for Genesis 2:2', exact: true }).click()
  const panel = page.getByRole('dialog')
  await expect(panel).toContainText('Masoretic text preferred')
  await expect(panel.getByRole('group', { name: 'Choose Hebrew reading' })).toHaveCount(0)
  await panel.getByRole('button', { name: 'Close' }).click()
  await page.evaluate(() => { location.hash = '/genesis/5' })
  await page.getByRole('button', { name: 'Hebrew witness notes for Genesis 5:22' }).click()
  await expect(panel).toContainText('ESV notes a Septuagint reading here (not reviewed).')
  await expect(panel.getByRole('group', { name: 'Choose Hebrew reading' })).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)
})
