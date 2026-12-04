import { expect, test } from '@playwright/test'

function words(page, translation, chapter, verse, text) {
  return page.locator(`#verse-${chapter}-${verse} [data-translation="${translation}"] [data-word-link]:visible`).filter({ hasText: text })
}

async function compareWithGreek(page, chapter) {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'KJV')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto(`/#/matthew/${chapter}`)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
}

test('KJV Matthew 1 links birth to the actual Nestle 1904 noun', async ({ page }) => {
  await compareWithGreek(page, 1)
  await words(page, 'KJV', 1, 18, /^birth$/).click()
  await expect(words(page, 'ORIGINAL', 1, 18, /^γένεσις$/)).toHaveClass(/bible-word-link-active/)
})

test('KJV Matthew 2 keeps the recipients of worship and gifts distinct', async ({ page }) => {
  await compareWithGreek(page, 2)
  const english = words(page, 'KJV', 2, 11, /^him$/)
  const greek = words(page, 'ORIGINAL', 2, 11, /^αὐτῷ$/)
  await expect(english).toHaveCount(2)
  await expect(greek).toHaveCount(2)
  await greek.first().click()
  await expect(english.first()).toHaveClass(/bible-word-link-active/)
  await expect(english.last()).not.toHaveClass(/bible-word-link-active/)
  await english.last().click()
  await expect(greek.last()).toHaveClass(/bible-word-link-active/)
  await expect(greek.first()).not.toHaveClass(/bible-word-link-active/)
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  await expect(page.getByRole('dialog').getByRole('heading', { level: 3 }).first()).toContainText('G846')
})

test('KJV Matthew 2 keeps the extra lamentation and two Greek weeping forms distinct', async ({ page }) => {
  await compareWithGreek(page, 2)
  const lamentation = words(page, 'KJV', 2, 18, /^lamentation$/)
  const weeping = words(page, 'KJV', 2, 18, /^weeping$/)
  const noun = words(page, 'ORIGINAL', 2, 18, /^κλαυθμὸς$/)
  const participle = words(page, 'ORIGINAL', 2, 18, /^κλαίουσα$/)
  await expect(lamentation).toHaveAttribute('data-word-paired', 'false')
  await lamentation.click()
  await expect(noun).not.toHaveClass(/bible-word-link-active/)
  await expect(participle).not.toHaveClass(/bible-word-link-active/)
  await expect(weeping).toHaveCount(2)
  await weeping.last().click()
  await expect(participle).toHaveClass(/bible-word-link-active/)
  await expect(noun).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Matthew 3 leaves the explicit name John unpaired in verse 14', async ({ page }) => {
  await compareWithGreek(page, 3)
  const john = words(page, 'KJV', 3, 14, /^John$/)
  await expect(john).toHaveAttribute('data-word-paired', 'false')
  await john.click()
  await expect(page.locator('#verse-3-14 [data-translation="ORIGINAL"] .bible-word-link-active:visible')).toHaveCount(0)
})

test('KJV Matthew 9:10 matches Jesus and him within their respective clauses', async ({ page }) => {
  await compareWithGreek(page, 9)
  const greekName = words(page, 'ORIGINAL', 9, 10, /^Ἰησοῦ$/)
  const greekPronouns = words(page, 'ORIGINAL', 9, 10, /^αὐτοῦ$/)
  await words(page, 'KJV', 9, 10, /^Jesus$/).click()
  await expect(greekPronouns.first()).toHaveClass(/bible-word-link-active/)
  await expect(greekName).not.toHaveClass(/bible-word-link-active/)
  await words(page, 'KJV', 9, 10, /^him$/).click()
  await expect(greekName).toHaveClass(/bible-word-link-active/)
  await expect(greekPronouns.first()).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Matthew 11:30 links both instances of is to the shared Greek verb', async ({ page }) => {
  await compareWithGreek(page, 11)
  const english = words(page, 'KJV', 11, 30, /^is$/)
  const greek = words(page, 'ORIGINAL', 11, 30, /^ἐστιν$/)
  await expect(english).toHaveCount(2)
  await greek.click()
  await expect(english.first()).toHaveClass(/bible-word-link-active/)
  await expect(english.last()).toHaveClass(/bible-word-link-active/)
})
