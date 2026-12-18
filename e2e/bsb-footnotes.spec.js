import { expect, test } from '@playwright/test'

test('a BSB footnote appears at its text offset in the parallel column and opens from the keyboard', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto('/#/genesis/1')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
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

test.describe('BSB footnotes in single-column reading', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('heritage-translation', 'BSB')
      localStorage.setItem('heritage-default-translation-v2', 'done')
    })
  })

  test('the Psalm 22:16 note reads clearly and leads to the Hebrew', async ({ page }) => {
    await page.goto('/#/psalms/22')
    const verse = page.locator('#verse-22-16 [data-translation="BSB"]')
    const marker = verse.getByRole('button', { name: 'BSB footnote 22:16' })
    await expect(marker).toBeVisible()
    await marker.click()
    const dialog = page.getByRole('dialog', { name: 'BSB footnote 22:16' })
    const text = dialog.locator('[data-footnote-text]')
    // Shown text: each explanation waits, hidden, until its name is tapped.
    await expect(text).toHaveText('Dead Sea Scrolls, Septuagint, Vulgate and Syriac; most Masoretic manuscripts: “like a lion at my hands and feet”', { useInnerText: true })
    await expect(text.locator('strong').first()).toHaveText('Dead Sea Scrolls, Septuagint, Vulgate and Syriac', { useInnerText: true })

    const term = text.getByRole('button', { name: 'Septuagint' })
    await expect(term).toHaveAttribute('aria-expanded', 'false')
    await term.focus()
    await page.keyboard.press('Enter')
    await expect(term).toHaveAttribute('aria-expanded', 'true')
    await expect(dialog.getByText('The Greek translation of the Old Testament, begun in Alexandria in the 3rd century BC.', { exact: false })).toBeVisible()
    await page.keyboard.press(' ')
    await expect(term).toHaveAttribute('aria-expanded', 'false')
    await text.getByRole('button', { name: 'Masoretic' }).click()
    await expect(dialog.getByText('Most medieval Hebrew manuscripts of the Masoretic tradition.')).toBeVisible()

    const exact = dialog.locator('[data-footnote-exact-wording]')
    await expect(exact.getByText('DSS, LXX, Vulgate, and Syriac; most MT like a lion at my hands and feet')).toBeHidden()
    await exact.getByText('BSB’s exact wording').click()
    await expect(exact.getByText('DSS, LXX, Vulgate, and Syriac; most MT like a lion at my hands and feet')).toBeVisible()

    const texts = dialog.locator('[data-what-the-texts-say]')
    await expect(texts.getByRole('heading', { name: 'What the texts say' })).toBeVisible()
    await expect(texts.locator('[data-texts-say="masoretic"]')).toContainText('like a lion (my hands and my feet)')
    await expect(texts.locator('[data-texts-say="Q"] bdi[dir="rtl"]')).toHaveText('כארו')
    await expect(texts.locator('[data-texts-say="Q"]')).toContainText('CC BY-NC 4.0')
    await expect(texts.locator('[data-texts-say="G"]')).toContainText('they dug')
    await expect(texts.locator('[data-texts-say="vulgate"]')).toContainText('Jerome’s Latin translation')
    await expect(texts).not.toContainText('compared translations')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true)

    await dialog.getByRole('button', { name: 'See this in the Hebrew' }).click()
    await expect(dialog).toHaveCount(0)
    await expect(page.getByTitle('Disable parallel mode', { exact: true })).toContainText('Original')
    const hebrew = page.locator('#verse-22-16 [data-translation="ORIGINAL"]:visible')
    await expect(hebrew).toBeVisible()
    await expect(hebrew).toBeInViewport()
  })

  test('verse-by-verse reading places the note at its BSB offset', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('heritage-verse-stacking', 'false'))
    await page.goto('/#/genesis/1')
    const verse = page.locator('#verse-1-3 [data-translation="BSB"]')
    await expect(verse).toHaveJSProperty('tagName', 'P')
    const marker = verse.getByRole('button', { name: 'BSB footnote 1:3' })
    const preceding = await marker.evaluate(button => {
      const range = document.createRange()
      range.setStart(button.closest('[data-verse-content]'), 0)
      range.setEndBefore(button.closest('sup'))
      const content = range.cloneContents()
      content.querySelectorAll('[data-selection-ignore]').forEach(element => element.remove())
      return content.textContent
    })
    expect(preceding).toBe('And God said, “Let there be light,”')
    await marker.click()
    await expect(page.getByRole('dialog', { name: 'BSB footnote 1:3' })).toContainText('Cited in 2 Corinthians 4:6')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('the paragraph layout shows the notes and another translation does not', async ({ page }) => {
    await page.goto('/#/genesis/1')
    const verse = page.locator('#verse-1-3')
    await expect(verse).toHaveJSProperty('tagName', 'SPAN')
    await expect(verse.getByRole('button', { name: 'BSB footnote 1:3' })).toBeVisible()
    await page.getByTitle('Change translation').click()
    await page.getByRole('button', { name: /King James Version/ }).click()
    await expect(page.locator('#verse-1-3 [data-translation="KJV"]')).toBeVisible()
    await expect(page.locator('[data-bsb-footnote]')).toHaveCount(0)
  })
})
