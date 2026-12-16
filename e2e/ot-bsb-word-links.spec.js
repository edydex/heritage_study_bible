import { expect, test } from '@playwright/test'

// Old Testament BSB links beside the Hebrew; every chapter is reviewed.
const words = (page, translation, chapter, verse, text) =>
  page.locator(`#verse-${chapter}-${verse} [data-translation="${translation}"] [data-word-link]:visible`)
    .filter({ hasText: typeof text === 'string' ? new RegExp(`^${text}$`) : text })
// Hebrew words exactly as the installed text orders their marks.
const HEBREW = {
  word: '\u05d3\u05bc\u05b0\u05d1\u05b7\u05e8', // דְּבַר (before maqqef)
  lord: '\u05d9\u05b0\u05d4\u05d5\u05b8\u0594\u05d4', // יְהוָ֔ה
  jonah: '\u05d9\u05d5\u05b9\u05e0\u05b8\u05a5\u05d4', // יוֹנָ֥ה
  created: '\u05d1\u05bc\u05b8\u05e8\u05b8\u05a3\u05d0', // בָּרָ֣א
  god: '\u05d0\u05b1\u05dc\u05b9\u05d4\u05b4\u0591\u05d9\u05dd', // אֱלֹהִ֑ים
  objectMarker: '\u05d0\u05b5\u05a5\u05ea', // אֵ֥ת
  psalm: '\u05de\u05b4\u05d6\u05b0\u05de\u05a5\u05d5\u05b9\u05e8', // מִזְמ֥וֹר
  myShepherd: '\u05e8\u05b9\u059d\u05e2\u05b4\u0597\u05d9', // רֹ֝עִ֗י
  came: '\u05d5\u05b7\u05bd\u05d9\u05b0\u05d4\u05b4\u05d9\u0599', // וַֽיְהִי֙
  wall: '\u05e7\u05b4\u05a3\u05d9\u05e8', // קִ֣יר (Ezekiel 4:3)
  betweenYou: '\u05d1\u05bc\u05b5\u05d9\u05e0\u05b0\u05da\u05b8\u0596', // בֵּינְךָ֖
  andBetween: '\u05d5\u05bc\u05d1\u05b5\u05a3\u05d9\u05df', // וּבֵ֣ין
  objectMarkerMaqqef: '\u05d0\u05b6\u05ea', // אֶת (before maqqef)
}

// Reviewed chapters say so; the rest are drafts.
const DRAFT_NOTE = 'Word links for the Old Testament come from Berean’s translation tables and are not yet reviewed.'
const REVIEWED_NOTE = 'Word links in this chapter start from Berean’s translation tables and are reviewed.'

async function compare(page, slug, chapter, reviewed = false) {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto(`/#/${slug}/${chapter}`)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
  await expect(page.getByText(reviewed ? REVIEWED_NOTE : DRAFT_NOTE)).toBeVisible()
  await expect(page.getByLabel('Word links', { exact: true })).toBeChecked()
}

test('Jonah 1 (reviewed): Hebrew words and their BSB phrases share colors, and a tapped Hebrew word lights its English', async ({ page }, testInfo) => {
  const errors = []; page.on('pageerror', error => errors.push(error.message))
  await compare(page, 'jonah', 1, true)
  const jonah = words(page, 'ORIGINAL', 1, 1, HEBREW.jonah)
  await expect(jonah).toHaveAttribute('data-word-paired', 'true')
  await expect(jonah).toHaveAttribute('data-word-color', /\d+/)
  // דְּבַר־יְהוָ֔ה is one written unit; each word keeps its own phrase.
  const word = words(page, 'ORIGINAL', 1, 1, HEBREW.word)
  const lord = words(page, 'ORIGINAL', 1, 1, HEBREW.lord)
  await expect(word).toHaveAttribute('data-word-paired', 'true')
  expect(await word.getAttribute('data-word-link')).not.toBe(await lord.getAttribute('data-word-link'))
  await word.click()
  await expect(words(page, 'BSB', 1, 1, /^word$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 1, 1, /^LORD$/)).not.toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 1, 1, /^Now$/)).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('region', { name: 'Selected word match' })).toContainText('↔ the word')
  // The opening "Now" belongs to the ו of וַיְהִי, with "came".
  await words(page, 'ORIGINAL', 1, 1, HEBREW.came).click()
  await expect(words(page, 'BSB', 1, 1, /^Now$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 1, 1, /^came$/)).toHaveClass(/bible-word-link-active/)
  await jonah.click()
  await expect(words(page, 'BSB', 1, 1, /^Jonah$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 1, 1, /^Jonah$/)).toHaveAttribute('data-word-color', await jonah.getAttribute('data-word-color'))
  await page.screenshot({ path: testInfo.outputPath('jonah-1.png') })
  expect(errors).toEqual([])
})

test('Genesis 1: tapping a Hebrew word highlights its BSB match; the object marker stays unlinked', async ({ page }, testInfo) => {
  await compare(page, 'genesis', 1, true)
  const created = words(page, 'ORIGINAL', 1, 1, HEBREW.created)
  await created.click()
  await expect(words(page, 'BSB', 1, 1, /^created$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 1, 1, /^God$/)).not.toHaveClass(/bible-word-link-active/)
  await words(page, 'ORIGINAL', 1, 1, HEBREW.god).click()
  await expect(words(page, 'BSB', 1, 1, /^God$/)).toHaveClass(/bible-word-link-active/)
  // אֵת has no English of its own.
  await expect(words(page, 'ORIGINAL', 1, 1, HEBREW.objectMarker)).toHaveAttribute('data-word-paired', 'false')
  await expect(page.locator('#verse-1-2 [data-translation="BSB"] [data-word-color]:visible').first()).toBeVisible()
  // Word Study from a linked BSB word opens the Hebrew lemma.
  await words(page, 'BSB', 1, 1, /^created$/).click()
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  await expect(page.getByRole('dialog').getByText('Occurrences of the source lemma, including its inflected forms.', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'Close word study' }).click()
  await page.screenshot({ path: testInfo.outputPath('genesis-1.png') })
})

test('Ezekiel 4 (reviewed): "between yourself" and "and" keep their own Hebrew words (rule 46)', async ({ page }, testInfo) => {
  await compare(page, 'ezekiel', 4, true)
  await words(page, 'ORIGINAL', 4, 3, HEBREW.wall).click()
  await expect(words(page, 'BSB', 4, 3, /^wall$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'ORIGINAL', 4, 3, HEBREW.objectMarkerMaqqef)).toHaveAttribute('data-word-paired', 'false')
  // בֵּינְךָ takes "between yourself" and וּבֵין its own "and"; the publisher table had folded them.
  await words(page, 'ORIGINAL', 4, 3, HEBREW.betweenYou).click()
  await expect(words(page, 'BSB', 4, 3, /^between$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'BSB', 4, 3, /^yourself$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'ORIGINAL', 4, 3, HEBREW.andBetween)).toHaveAttribute('data-word-paired', 'true')
  await expect(words(page, 'ORIGINAL', 4, 3, HEBREW.andBetween)).not.toHaveClass(/bible-word-link-active/)
  await page.screenshot({ path: testInfo.outputPath('ezekiel-4.png') })
})

test('Psalm 23: the Hebrew title words stay unlinked while the body is linked', async ({ page }, testInfo) => {
  await compare(page, 'psalms', 23, true)
  await expect(words(page, 'ORIGINAL', 23, 1, HEBREW.psalm)).toHaveAttribute('data-word-paired', 'false')
  const shepherd = words(page, 'ORIGINAL', 23, 1, HEBREW.myShepherd)
  await shepherd.click()
  await expect(words(page, 'BSB', 23, 1, /^shepherd$/)).toHaveClass(/bible-word-link-active/)
  await page.screenshot({ path: testInfo.outputPath('psalm-23.png') })
})
