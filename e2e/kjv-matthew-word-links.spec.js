import { expect, test } from '@playwright/test'

function words(page, translation, chapter, verse, text) {
  return page.locator(`#verse-${chapter}-${verse} [data-translation="${translation}"] [data-word-link]:visible`).filter({ hasText: text })
}

async function compare(page, chapter, secondary = 'ORIGINAL') {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'KJV')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto(`/#/matthew/${chapter}`)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  const original = secondary === 'ORIGINAL'
  await page.getByRole('button', { name: original ? 'Original languages' : 'English', exact: true }).click()
  await page.getByRole('button', { name: original ? /^Original (Selected )?Original languages/ : new RegExp(`^${secondary} `) }).click()
}

test('KJV Matthew 1 links birth to the actual Nestle 1904 noun', async ({ page }) => {
  await compare(page, 1)
  await words(page, 'KJV', 1, 18, /^birth$/).click()
  await expect(words(page, 'ORIGINAL', 1, 18, /^γένεσις$/)).toHaveClass(/bible-word-link-active/)
})

test('KJV Matthew 2 keeps the recipients of worship and gifts distinct', async ({ page }) => {
  await compare(page, 2)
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
  await compare(page, 2)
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
  await compare(page, 3)
  const john = words(page, 'KJV', 3, 14, /^John$/)
  await expect(john).toHaveAttribute('data-word-paired', 'false')
  await john.click()
  await expect(page.locator('#verse-3-14 [data-translation="ORIGINAL"] .bible-word-link-active:visible')).toHaveCount(0)
})

test('KJV Matthew 9:10 matches Jesus and him within their respective clauses', async ({ page }) => {
  await compare(page, 9)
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
  await compare(page, 11)
  const english = words(page, 'KJV', 11, 30, /^is$/)
  const greek = words(page, 'ORIGINAL', 11, 30, /^ἐστιν$/)
  await expect(english).toHaveCount(2)
  await greek.click()
  await expect(english.first()).toHaveClass(/bible-word-link-active/)
  await expect(english.last()).toHaveClass(/bible-word-link-active/)
})

test('KJV and BSB highlight the shared blind adjective in Matthew 12:22', async ({ page }) => {
  await compare(page, 12, 'BSB')
  const kjv = words(page, 'KJV', 12, 22, /^blind$/)
  const bsb = words(page, 'BSB', 12, 22, /^blind$/)
  await expect(kjv).toHaveCount(2)
  await expect(kjv.last()).toHaveAttribute('data-word-paired', 'false')
  await kjv.last().click()
  await expect(bsb).not.toHaveClass(/bible-word-link-active/)
  await kjv.first().click()
  await expect(bsb).toHaveClass(/bible-word-link-active/)
})

test('Matthew 21 aligns the answer formula and keeps the sons’ different actions unpaired', async ({ page }) => {
  await compare(page, 21)
  const went = words(page, 'KJV', 21, 29, /^went$/)
  const greekAnswer = words(page, 'ORIGINAL', 21, 29, /^ἀποκριθεὶς$/)
  await expect(went).toHaveAttribute('data-word-paired', 'false')
  await went.click()
  await expect(page.locator('#verse-21-29 [data-translation="ORIGINAL"] .bible-word-link-active:visible')).toHaveCount(0)
  await words(page, 'KJV', 21, 29, /^answered$/).click()
  await expect(greekAnswer).toHaveClass(/bible-word-link-active/)
})

test('Matthew 28 links KJV teach and BSB disciples without selecting the distinct teaching verb', async ({ page }) => {
  await compare(page, 28, 'BSB')
  await words(page, 'KJV', 28, 19, /^teach$/).click()
  await expect(words(page, 'BSB', 28, 19, /^disciples$/)).toHaveClass(/bible-word-link-active/)
  await expect(words(page, 'KJV', 28, 20, /^Teaching$/)).not.toHaveClass(/bible-word-link-active/)
})
