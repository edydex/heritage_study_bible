import { test, expect } from '@playwright/test'

async function enableOriginal(page) {
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
}

// Nestle 1904 (and so the TR's borrowed accents) writes the acute as oxia.
const nfc = async locator => (await locator.textContent()).normalize('NFC')

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => { localStorage.setItem('heritage-translation', 'KJV'); localStorage.setItem('heritage-default-translation-v2', 'done') })
})

test('John 1 switches the Greek column to the Textus Receptus and remembers it', async ({ page }, testInfo) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message))
  await page.goto('/#/john/1')
  await enableOriginal(page)
  const source = page.locator('[data-original-source]')
  await expect(source).toHaveText('Nestle 1904 · Biblical Humanities. Greek text: public domain. Morphology: CC0.')
  await expect(page.getByLabel('Word links', { exact: true })).toBeVisible()
  const greek = page.locator('#verse-1-28 [data-translation="ORIGINAL"]:visible')
  await expect.poll(() => nfc(greek)).toContain('ἐν Βηθανίᾳ')

  const choice = page.getByRole('radiogroup', { name: 'Greek New Testament text' })
  await choice.getByText('Textus Receptus (Scrivener 1894)', { exact: true }).click()
  await expect(source).toHaveText('Textus Receptus (Scrivener 1894) · Maurice A. Robinson. Public domain. Accents supplied from Nestle 1904 forms.')
  await expect(page.getByRole('link', { name: 'Textus Receptus (Scrivener 1894) · Maurice A. Robinson' }))
    .toHaveAttribute('href', 'https://github.com/byztxt/greektext-textus-receptus/tree/33af6e9361f8db0afd353714d05c75f44e5555b9/parsed')
  await expect(choice.getByRole('radio', { name: 'Textus Receptus (Scrivener 1894)' })).toBeChecked()
  await expect(page.getByText('Word links are not available for the Textus Receptus yet.')).toBeVisible()
  await expect(page.getByLabel('Word links', { exact: true })).toHaveCount(0)
  await expect(page.locator('[data-word-pattern]')).toHaveCount(0)
  // Scrivener's Bethabara; no punctuation is added to the unpunctuated source.
  await expect.poll(() => nfc(greek)).toContain('ἐν βηθαβαρα ἐγένετο πέραν τοῦ Ἰορδάνου ὅπου ἦν Ιωαννης βαπτίζων'.normalize('NFC'))
  // Nestle 1904's elision mark is kept.
  await expect.poll(() => nfc(page.locator('#verse-1-3 [data-translation="ORIGINAL"]:visible'))).toMatch(/^πάντα δι’ αὐτοῦ ἐγένετο/)
  await expect.poll(() => nfc(page.locator('#verse-1-1 [data-translation="ORIGINAL"]:visible')))
    .toBe('Ἐν ἀρχῇ ἦν ὁ Λόγος καὶ ὁ Λόγος ἦν πρὸς τὸν Θεόν καὶ Θεὸς ἦν ὁ Λόγος')
  await page.screenshot({ path: testInfo.outputPath('john-1-tr-kjv.png') })

  // Parallel mode starts off after a reload; the Greek choice stays.
  await page.reload()
  await enableOriginal(page)
  await expect(source).toContainText('Textus Receptus (Scrivener 1894)')
  // The Old Testament still shows the Hebrew text, without a Greek choice.
  await page.evaluate(() => { location.hash = '/genesis/1' })
  await expect(page.locator('#verse-1-1 [data-translation="ORIGINAL"][data-verse-content]').first()).toHaveAttribute('lang', 'he')
  await expect(page.getByRole('link', { name: 'Leningrad Codex (UXLC 2.6) · Open Scriptures Hebrew Bible', exact: true })).toBeVisible()
  await expect(page.getByRole('radiogroup', { name: 'Greek New Testament text' })).toHaveCount(0)
  expect(errors).toEqual([])
})

test('1 John 5:7 in the Textus Receptus opens Word Study for a tapped word', async ({ page }, testInfo) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message))
  await page.goto('/#/1-john/5')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  const choice = page.getByRole('group', { name: 'New Testament Greek text' })
  await choice.getByLabel('Textus Receptus (Scrivener 1894)').check()
  await page.screenshot({ path: testInfo.outputPath('greek-source-choice.png') })
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()

  const comma = page.locator('#verse-5-7 [data-translation="ORIGINAL"]:visible')
  await expect.poll(() => nfc(comma)).toBe('ὅτι τρεῖς εἰσιν οἱ μαρτυροῦντες ἐν τῷ οὐρανῷ ὁ Πατὴρ ὁ λόγος καὶ τὸ Ἅγιον Πνεῦμα καὶ οὗτοι οἱ τρεῖς ἓν εἰσιν'.normalize('NFC'))
  const father = comma.locator('[data-word-link]').filter({ hasText: /^Πατὴρ$/ })
  await father.click()
  await expect(page.getByRole('region', { name: 'Selected word match' })).toContainText('word links are not available for the Textus Receptus yet')
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Word study: Πατὴρ' })
  await expect(dialog).toContainText('Greek New Testament · Textus Receptus (Scrivener 1894)')
  await expect(dialog).toContainText('Greek shown: Textus Receptus (Scrivener 1894), accents supplied from Nestle 1904 forms.')
  await expect(dialog).toContainText('G3962')
  await expect(dialog).toContainText(/\d+ occurrences in \d+ verses/)
  await expect(dialog.getByLabel('Verse wording')).toHaveValue('KJV')
  const first = dialog.getByRole('button', { name: /^Matthew 2:22/ })
  await expect(first.locator('[data-occurrence-translation="KJV"]')).toContainText('in the room of his father Herod')
  await expect(first).toContainText('Greek · TR 1894')
  await expect(first.locator('mark')).toHaveText('πατρὸς')
  await page.screenshot({ path: testInfo.outputPath('word-study-tr.png') })
  await first.click()
  await expect(page).toHaveURL(/#\/matthew\/2$/)
  await expect(page.locator('#verse-2-22')).toBeInViewport()
  expect(errors).toEqual([])
})
