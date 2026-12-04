import { test, expect } from '@playwright/test'

async function enable(page) {
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
}

function sourceNumber(row, number) {
  return row.locator(`[data-hebrew-verse-number="${number}"]:visible`)
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('heritage-translation', 'BSB'); localStorage.setItem('heritage-default-translation-v2', 'done') })
})

test('Original switches between named Hebrew, Aramaic and Greek sources while navigating books', async ({ page }, testInfo) => {
  const errors=[]; page.on('pageerror', error => errors.push(error.message))
  await page.goto('/#/genesis/1'); await enable(page)
  await expect(page.getByRole('link', { name: 'Leningrad Codex (UXLC 2.6) · Open Scriptures Hebrew Bible', exact: true })).toHaveAttribute('href', 'https://tanach.us/')
  const source = page.locator('#verse-1-1 [data-translation="ORIGINAL"]').first()
  await expect(source).toContainText('בְּרֵאשִׁ֖ית')
  await expect(source).toHaveAttribute('dir', 'rtl')
  await page.evaluate(() => { location.hash = '/daniel/2' })
  await expect(page.locator('#verse-2-5 [data-translation="ORIGINAL"]').first()).toHaveAttribute('lang', 'arc')
  await expect(page.locator('#verse-2-4')).toContainText('Aramaic / Hebrew')
  await page.screenshot({ path: testInfo.outputPath('daniel-original.png') })
  await page.evaluate(() => { location.hash = '/romans/1' })
  await expect(page.locator('#verse-1-1 [data-translation="ORIGINAL"]').first()).toContainText('Παῦλος')
  await expect(page.locator('#verse-1-1 [data-translation="ORIGINAL"]').first()).toHaveAttribute('dir', 'ltr')
  await expect(page.getByLabel('Word links', { exact: true })).toBeVisible()
  await page.evaluate(() => { location.hash = '/genesis/32' })
  const shifted = page.locator('#verse-32-1')
  await sourceNumber(shifted, 1).hover()
  await expect(shifted.getByRole('tooltip')).toHaveText('Hebrew Gen 32:2')
  expect(errors).toEqual([])
})

test('qere notes stay separate and phone Hebrew fits right to left', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/daniel/1'); await enable(page)
  const row = page.locator('#verse-1-4')
  await row.getByText('Readings (qere)', { exact:true }).click()
  await expect(row).toContainText('Written:')
  await expect(row).toContainText('Read:')
  await expect(row.locator('[data-hebrew-verse-notes]')).toContainText('Hebrew Dan 1:4')
  await expect(row.locator('[data-translation="ORIGINAL"]:visible')).toHaveAttribute('dir','rtl')
  await page.screenshot({ path:testInfo.outputPath('qere-phone.png') })
  expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBe(true)
  await page.evaluate(() => { location.hash = '/nehemiah/7' })
  await expect(page.locator('#verse-7-68')).toContainText('No text in the installed source.')
})

const oneHigher = 'Verse numbers follow English Bibles. Hebrew editions count the title as a verse, so their numbers here are one higher.'
const twoHigher = 'Verse numbers follow English Bibles. Hebrew editions count the title as a verse, so their numbers here are two higher.'

const numberingCases = [
  { book: 'Psalms', slug: 'psalms', chapter: 3, note: oneHigher, title: 'Hebrew Ps 3:1', reference: 'Hebrew Ps 3:2' },
  {
    book: 'Psalms', slug: 'psalms', chapter: 13,
    note: 'Hebrew editions count the title as a verse, so their numbers are one higher until English 13:5–6, which is Hebrew 13:6.',
    title: 'Hebrew Ps 13:1', reference: 'Hebrew Ps 13:2', exceptions: [[5, 'Hebrew Ps 13:6a'], [6, 'Hebrew Ps 13:6b']],
  },
  { book: 'Psalms', slug: 'psalms', chapter: 22, note: oneHigher, title: 'Hebrew Ps 22:1', reference: 'Hebrew Ps 22:2' },
  { book: 'Psalms', slug: 'psalms', chapter: 25, englishOnlyTitle: true, reference: 'Hebrew Ps 25:1' },
  { book: 'Psalms', slug: 'psalms', chapter: 51, note: twoHigher, title: 'Hebrew Ps 51:1–2', reference: 'Hebrew Ps 51:3', qere: 2 },
  { book: 'Psalms', slug: 'psalms', chapter: 119, reference: 'Hebrew Ps 119:1' },
  {
    book: 'Daniel', slug: 'daniel', chapter: 4, note: 'English 4:1–3 = Hebrew 3:31–33 · English 4:4–37 = Hebrew 4:1–34',
    reference: 'Aramaic Dan 3:31', exceptions: [[1, 'Aramaic Dan 3:31'], [4, 'Aramaic Dan 4:1']], qere: 1,
  },
  { book: 'Joel', slug: 'joel', chapter: 3, note: 'English 3:1–21 = Hebrew 4:1–21', verse: 2, reference: 'Hebrew Joel 4:2', qere: 1 },
  { book: 'Malachi', slug: 'malachi', chapter: 4, note: 'English 4:1–6 = Hebrew 3:19–24', reference: 'Hebrew Mal 3:19' },
  {
    book: '1 Kings', slug: '1-kings', chapter: 22,
    note: 'English 22:43 = Hebrew 22:43–44 (merged) · English 22:44–53 = Hebrew 22:45–54',
    reference: 'Hebrew 1Kgs 22:1', exceptions: [[43, 'Hebrew 1Kgs 22:43–44']], merge: 43,
  },
]

for (const entry of numberingCases) {
  const { book, slug, chapter, note, title, englishOnlyTitle, verse = 1, reference, exceptions, qere, merge } = entry
  test(`${book} ${chapter} keeps English rows and exposes actual Hebrew numbering`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 1280, height: 1000 })
    await page.goto(`/#/${slug}/${chapter}`); await enable(page)
    const visibleNote = page.locator('[data-hebrew-numbering-summary]')
    const sourceDetails = page.locator('details').filter({ has: page.getByText('Source and verse numbering', { exact: true }) })
    const chapterDetails = sourceDetails.locator('[data-hebrew-numbering-detail]')
    await sourceDetails.getByText('Source and verse numbering', { exact: true }).click()
    if (note) {
      await expect(visibleNote).toHaveText(note)
      await expect(chapterDetails).toHaveText(note)
      await expect(chapterDetails).toBeVisible()
    } else {
      await expect(visibleNote).toHaveCount(0)
      await expect(chapterDetails).toHaveCount(0)
    }
    await expect(sourceDetails).toContainText('sof pasuq (׃)')
    await expect(sourceDetails).toContainText('16th century')

    const heading = page.locator(`#verse-${chapter}-0`)
    if (title) {
      await expect(heading.locator('[data-verse-content][data-translation="ORIGINAL"]:visible')).toHaveAttribute('data-verse', '0')
      await expect(heading.locator('[data-verse-content][data-translation="BSB"]:visible')).toBeVisible()
      await expect(heading).not.toContainText('No text in the installed source.')
      await sourceNumber(heading, 0).hover()
      await expect(heading.getByRole('tooltip')).toHaveText(title)
    } else if (englishOnlyTitle) {
      await expect(heading.locator('[data-verse-content][data-translation="BSB"]:visible')).toBeVisible()
      await expect(heading.locator('[data-verse-content][data-translation="ORIGINAL"]')).toHaveCount(0)
    } else {
      await expect(heading).toHaveCount(0)
    }
    await expect(page.getByText(/^Hebrew source heading/)).toHaveCount(0)

    const row = page.locator(`#verse-${chapter}-${verse}`)
    await expect(row.locator('[data-verse-content][data-translation="ORIGINAL"]:visible')).toHaveAttribute('data-verse', String(verse))
    if (!exceptions?.some(([number]) => number === verse)) {
      await expect(row.locator('[data-hebrew-verse-notes]')).toHaveCount(0)
    }
    await sourceNumber(row, verse).hover()
    await expect(row.getByRole('tooltip')).toHaveText(reference)
    await page.screenshot({ path: testInfo.outputPath(`${slug}-${chapter}.png`) })

    for (const [number, exception] of exceptions ?? []) {
      const exceptionalRow = page.locator(`#verse-${chapter}-${number}`)
      await expect(exceptionalRow.locator('[data-hebrew-verse-notes]')).toContainText(exception)
      await expect(exceptionalRow.locator('[data-hebrew-verse-notes]')).not.toContainText('UXLC')
    }
    if (qere) await expect(page.locator(`#verse-${chapter}-${qere} [data-hebrew-verse-notes]`)).toContainText('Readings (qere)')
    if (merge) {
      const mergedRow = page.locator(`#verse-${chapter}-${merge}`)
      await sourceNumber(mergedRow, merge).hover()
      await expect(mergedRow.getByRole('tooltip')).toHaveText('Hebrew 1Kgs 22:43–44')
      await page.screenshot({ path: testInfo.outputPath(`${slug}-${chapter}-merged-row.png`) })
    }
  })
}

test('Hebrew title word study opens the verse-zero source lemma and reference', async ({ page }) => {
  await page.goto('/#/psalms/22'); await enable(page)
  const titleWord = page.locator('#verse-22-0 [data-translation="ORIGINAL"] [data-word-link]:visible').first()
  await titleWord.press('Shift+Enter')
  const dialog = page.getByRole('dialog', { name: /^Word study:/ })
  await expect(dialog.locator('[data-studied-source-reference]')).toHaveText('Hebrew Ps 22:1')
  await expect(dialog).toContainText('Occurrences of the source lemma')
})

test.describe('touch Hebrew reference', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

  test('touch hold shows the reference without toggling the verse bookmark', async ({ page }, testInfo) => {
    await page.goto('/#/psalms/22'); await enable(page)
    const row = page.locator('#verse-22-1')
    const number = sourceNumber(row, 1)
    await expect(number).toHaveAttribute('aria-pressed', 'false')
    await number.scrollIntoViewIfNeeded()
    const box = await number.boundingBox()
    const touch = await page.context().newCDPSession(page)
    try {
      await touch.send('Input.dispatchTouchEvent', {
        type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2, id: 1 }],
      })
      await expect(row.getByRole('tooltip')).toHaveText('Hebrew Ps 22:2')
    } finally {
      await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    }
    await expect(row.getByRole('tooltip')).toBeVisible()
    await expect(number).toHaveAttribute('aria-pressed', 'false')
    await page.screenshot({ path: testInfo.outputPath('psalms-22-touch-reference.png') })

    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2, id: 1 }],
    })
    await touch.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] })
    await number.evaluate(button => button.click())
    await expect(number).toHaveAttribute('aria-pressed', 'true')
  })
})
