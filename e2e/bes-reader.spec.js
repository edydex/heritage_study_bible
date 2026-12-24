import { expect, test } from '@playwright/test'

const verse = (page, id, number) =>
  page.locator(`[data-verse-content][data-translation="${id}"][data-verse="${number}"]:visible`)

test('choose BES on a small phone, use Spanish references and retain the selection', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/#/john/3')
  await page.getByTitle('Change translation').click()
  await page.getByRole('button', { name: /^All translations/ }).click()
  const option = page.getByRole('dialog', { name: 'All translations' }).getByRole('button', { name: /^BES La Biblia en Español Sencillo/ })
  await option.scrollIntoViewIfNeeded()
  await expect(option).toBeInViewport({ ratio: 0.99 })
  await option.click()
  await expect(page.getByRole('heading', { name: 'Juan 3', exact: true })).toBeVisible()
  await expect(verse(page, 'BES', 16)).toContainText('de tal manera amó Dios')
  const input = page.getByTestId('reader-search-input')
  await input.fill('Salmo 23:1')
  await input.press('Enter')
  await expect(verse(page, 'BES', 0)).toHaveText('Salmo de David.')
  await expect(verse(page, 'BES', 1)).toHaveText(/^El Señor es mi pastor/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Salmos 23', exact: true })).toBeVisible()
  await expect(verse(page, 'BES', 0)).toHaveCount(1)
  await page.getByRole('button', { name: 'Salmos 23', exact: true }).click()
  await page.getByRole('button', { name: 'Génesis', exact: true }).click()
  await page.getByRole('button', { name: '1', exact: true }).first().click()
  await expect(verse(page, 'BES', 1)).toHaveText('Al principio Dios hizo el cielo y la tierra.')
  await expect(verse(page, 'BES', 2).getByTitle('Paragraph break in the source text')).toBeVisible()
})

test('BES can be added beside English from the Spanish tab and share a Psalm title row', async ({ page }) => {
  await page.goto('/#/psalms/51')
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: /^All translations/ }).click()
  await page.getByRole('dialog', { name: 'Parallel translation' }).getByRole('button', { name: /^BES La Biblia en Español Sencillo/ }).click()
  await expect(verse(page, 'BES', 0)).toContainText('Natán')
  await expect(verse(page, 'BES', 1)).toHaveText(/^Ten piedad de mí/)
  await expect(verse(page, 'BSB', 1)).toContainText('Have mercy on me')
  await expect(verse(page, 'BES', 0)).toHaveCount(1)
})

test('Spanish and Greek link the reviewed match and exclude extra words on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/colossians/1/13?t=BES,ORIGINAL')
  await expect(page.locator('[data-spanish-link-coverage]')).toContainText('29 of 29')
  const word = verse(page, 'BES', 13).locator('[data-word-link]').filter({ hasText: /^libró$/ })
  const original = verse(page, 'ORIGINAL', 13).locator('[data-word-link]').filter({ hasText: /ρ[ύύ]σατο/ })
  await expect(word).toHaveAttribute('data-word-paired', 'true')
  await word.click()
  await expect(original).toHaveClass(/bible-word-link-active/)
  await expect(verse(page, 'ORIGINAL', 13).locator('.bible-word-link-active')).toHaveCount(1)
  await original.click()
  await expect(word).toHaveClass(/bible-word-link-active/)
  await word.press('Shift+Enter')
  const dialog = page.getByRole('dialog', { name: /Word study/ })
  await expect(dialog).toContainText('Occurrences of the source lemma')
  await expect(dialog).toContainText('Aorist')
  await expect(dialog.getByLabel('Verse wording')).toHaveValue('BES')
  const occurrence = dialog.locator('[data-occurrence-translation="BES"]').filter({ hasText: 'nos libró del poder' })
  await expect(occurrence.locator('mark')).toHaveText('libró')
  for (const [reference, rendering] of [['2 Timothy 4:17', 'fui librado'], ['2 Timothy 4:18', 'librará']]) {
    const row = dialog.locator('li').filter({ hasText: reference })
    await expect(row.locator('[data-occurrence-translation="BES"] mark')).toHaveText(rendering)
  }
  await dialog.getByRole('button', { name: 'Close word study' }).click()
  const extra = verse(page, 'BES', 14).locator('[data-word-link]').filter({ hasText: /^sangre$/ })
  await expect(extra).toHaveAttribute('data-word-paired', 'false')
  await extra.click({ delay: 600 })
  await expect(dialog).toContainText('Matching Spanish word forms')
})

test('BES pairs with an English translation via the Greek word', async ({ page }) => {
  await page.goto('/#/colossians/1/13?t=BSB,BES')
  const word = verse(page, 'BES', 13).locator('[data-word-link]').filter({ hasText: /^libró$/ })
  await expect(word).toHaveAttribute('data-word-paired', 'true')
  await word.click()
  await expect(verse(page, 'BSB', 13).locator('.bible-word-link-active')).toHaveText(['has', 'rescued'])
})

test('a Greek greeting in verse 15 matches the end of BES verse 14', async ({ page }) => {
  await page.goto('/#/3-john/1/14?t=BES,ORIGINAL')
  const word = verse(page, 'BES', 14).locator('[data-word-link]').filter({ hasText: /^paz$/ })
  await expect(word).toHaveAttribute('data-word-paired', 'true')
  await word.click()
  await expect(verse(page, 'ORIGINAL', 15).locator('.bible-word-link-active')).toHaveText(/Εἰρ/)
  await expect(verse(page, 'ORIGINAL', 14).locator('.bible-word-link-active')).toHaveCount(0)
})

test('Acts 8:37 has Spanish study only, and the next verse pairs just the first Felipe', async ({ page }) => {
  await page.goto('/#/acts/8/37?t=BES,ORIGINAL')
  const absent = verse(page, 'BES', 37)
  await expect(absent.locator('[data-textual-addition]')).toHaveCount(2)
  await expect(absent.locator('[data-word-paired="true"]')).toHaveCount(0)
  const names = verse(page, 'BES', 38).locator('[data-word-link]').filter({ hasText: /^Felipe$/ })
  await expect(names).toHaveCount(2)
  await expect(names.last()).toHaveAttribute('data-word-paired', 'false')
  await names.first().click()
  await expect(verse(page, 'ORIGINAL', 38).locator('.bible-word-link-active')).toHaveText(/Φ[ίί]λιππος/)
  await absent.locator('[data-word-link]').first().press('Shift+Enter')
  await expect(page.getByRole('dialog', { name: /Word study/ })).toContainText('Matching Spanish word forms')
})

test('Spanish headings and source gaps stay distinct from the Scripture text', async ({ page }) => {
  await page.goto('/#/1-samuel/13/1?t=BES')
  await expect(verse(page, 'BES', 1)).toContainText('Sin texto en esta edición.')
  await expect(verse(page, 'BES', 2)).toContainText('Saúl escogió')
  await page.goto('/#/song-of-solomon/1/4?t=BES')
  await expect(verse(page, 'BES', 4).getByText('Coro', { exact: true })).toHaveAttribute('data-selection-ignore')
  await expect(verse(page, 'BES', 4)).toContainText('Nos alegraremos')
})

test('each occurrence of fue padre de points to its own Greek verb', async ({ page }) => {
  await page.goto('/#/matthew/1/2?t=BES,ORIGINAL')
  const spanish = verse(page, 'BES', 2)
  const fathers = spanish.locator('[data-word-paired="true"]').filter({ hasText: /^padre$/ })
  const verbs = verse(page, 'ORIGINAL', 2).locator('[data-word-paired="true"]').filter({ hasText: /ἐγ[έέ]ννησεν/ })
  await expect(fathers).toHaveCount(3)
  await expect(verbs).toHaveCount(3)
  for (const i of [1, 0, 2]) {
    await fathers.nth(i).click()
    await expect(verbs.nth(i)).toHaveAttribute('aria-pressed', 'true')
    await expect(verse(page, 'ORIGINAL', 2).locator('[aria-pressed="true"]')).toHaveCount(1)
    await expect(spanish.locator('[aria-pressed="true"]')).toHaveText(['fue', 'padre', 'de'])
  }
  await expect(verse(page, 'BES', 7).locator('[data-word-link]').filter({ hasText: /^Asa$/ })).toHaveAttribute('data-word-paired', 'false')
})

test('Spanish 2 Corinthians 13:13–14 points to Greek 13:12–13', async ({ page }) => {
  await page.goto('/#/2-corinthians/13/13?t=BES,ORIGINAL')
  for (const [number, name, greek] of [[13, 'santos', /ἅγιοι/], [14, 'gracia', /χ[άά]ρις/]]) {
    const word = verse(page, 'BES', number).locator('[data-word-paired="true"]').filter({ hasText: name })
    await word.click()
    await expect(verse(page, 'ORIGINAL', number - 1).locator('.bible-word-link-active')).toHaveText(greek)
    await expect(page.getByRole('button', { name: 'Show Original 13:' + (number - 1) })).toBeVisible()
  }
  const extra = verse(page, 'BES', 14).locator('[data-word-link]').filter({ hasText: 'Amén' })
  await expect(extra).toHaveAttribute('data-word-paired', 'false')
  await expect(verse(page, 'BES', 14).locator('[data-textual-addition="start"]')).toHaveAttribute('lang', 'es')
})

test('the duplicated source phrase receives only one set of Greek anchors', async ({ page }) => {
  await page.goto('/#/1-thessalonians/1/8?t=BES,ORIGINAL')
  const copies = verse(page, 'BES', 8).locator('[data-word-link]').filter({ hasText: /^conocer$/ })
  await expect(copies).toHaveCount(2)
  await expect(copies.first()).toHaveAttribute('data-word-paired', 'true')
  await expect(copies.last()).toHaveAttribute('data-word-paired', 'false')
  await copies.last().click()
  await expect(page.getByRole('region', { name: 'Selected word match' })).toContainText('duplicates')
  await expect(verse(page, 'ORIGINAL', 8).locator('.bible-word-link-active')).toHaveCount(0)
})

test('switching Greek editions removes BES links until Nestle 1904 is restored', async ({ page }) => {
  await page.goto('/#/john/3/16?t=BES,ORIGINAL')
  const loved = verse(page, 'BES', 16).locator('[data-word-link]').filter({ hasText: /^amó$/ })
  await expect(loved).toHaveAttribute('data-word-paired', 'true')
  await page.locator('label').filter({ hasText: /Textus Receptus/, has: page.locator('input[type=radio]') }).first().click()
  await expect(page.locator('[data-word-links-unavailable]')).toContainText('Textus Receptus')
  await expect(loved).toHaveAttribute('data-word-paired', 'false')
  await page.locator('label').filter({ hasText: /Nestle 1904/, has: page.locator('input[type=radio]') }).first().click()
  await expect(loved).toHaveAttribute('data-word-paired', 'true')
})

test('Hebrews 6 keeps the two-verse shift separate from the second action', async ({ page }) => {
  await page.goto('/#/hebrews/6/4?t=BES,ORIGINAL')
  const greek = verse(page, 'ORIGINAL', 6)
  const spanish = verse(page, 'BES', 4)
  for (const [name, anchor] of [['renovar', /ἀνακαιν/], ['arrepentimiento', /μετ[άά]νοιαν/]]) {
    await spanish.locator('[data-word-paired="true"]').filter({ hasText: name }).click()
    await expect(greek.locator('.bible-word-link-active')).toHaveText(anchor)
    await expect(verse(page, 'ORIGINAL', 4).locator('.bible-word-link-active')).toHaveCount(0)
  }
  await greek.locator('[data-word-paired="true"]').filter({ hasText: /ἀνασταυρ/ }).click()
  await expect(verse(page, 'BES', 6).locator('.bible-word-link-active')).toHaveText(['vuelven', 'a', 'crucificar'])
  await expect(spanish.locator('.bible-word-link-active')).toHaveCount(0)
})

test('Romans 16:24 remains readable and has no borrowed Greek links', async ({ page }) => {
  await page.goto('/#/romans/16/24?t=BES,ORIGINAL')
  await expect(page.locator('[data-spanish-link-coverage]')).toContainText('27 of 27')
  const extra = verse(page, 'BES', 24)
  await expect(extra).toContainText('La gracia de nuestro Señor Jesucristo')
  await expect(extra.locator('[data-textual-addition="start"]')).toHaveCount(1)
  await expect(extra.locator('[data-textual-addition="end"]')).toHaveCount(1)
  await expect(extra.locator('[data-word-paired="true"]')).toHaveCount(0)
  await expect(verse(page, 'BES', 25).locator('[data-word-paired="true"]').first()).toBeVisible()
})

test('BES keeps the three deliverance predicates in 2 Corinthians 1:10 distinct', async ({ page }) => {
  await page.goto('/#/2-corinthians/1/10?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 10)
  const gr = verse(page, 'ORIGINAL', 10)
  const future = gr.locator('[data-word-paired="true"]').filter({ hasText: /ῥ[ύύ]σεται/ })
  await expect(future).toHaveCount(2)
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^libró$/ }).click()
  await expect(gr.locator('.bible-word-link-active')).toHaveText(/ἐρρ[ύύ]σατο/)
  await future.last().click()
  await expect(es.locator('.bible-word-link-active')).toHaveText(['seguirá', 'librando'])
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^librará$/ }).click()
  await expect(future.first()).toHaveAttribute('aria-pressed', 'true')
  await expect(gr.locator('.bible-word-link-active')).toHaveCount(1)
})

test('a reversed list in Mark 2:16 selects the right occupation and occurrence', async ({ page }) => {
  await page.goto('/#/mark/2/16?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 16)
  const gr = verse(page, 'ORIGINAL', 16)
  const collectors = gr.locator('[data-word-paired="true"]').filter({ hasText: /τελων/ })
  await expect(collectors).toHaveCount(2)
  for (const i of [1, 0]) {
    await es.locator('[data-word-paired="true"]').filter({ hasText: /^impuestos$/ }).nth(i).click()
    await expect(collectors.nth(i)).toHaveAttribute('aria-pressed', 'true')
    await expect(gr.locator('.bible-word-link-active')).toHaveCount(1)
    await expect(es.locator('.bible-word-link-active')).toHaveText(['cobradores', 'de', 'impuestos'])
  }
  await expect(es.locator('[data-word-link]').filter({ hasText: /^bebe$/ })).toHaveAttribute('data-word-paired', 'false')
})

test('the arrival at the house ends Mark 3:19 in BES but starts 3:20 in Greek', async ({ page }) => {
  await page.goto('/#/mark/3/19?t=BES,ORIGINAL')
  await verse(page, 'BES', 19).locator('[data-word-paired="true"]').filter({ hasText: /^casa$/ }).click()
  await expect(verse(page, 'ORIGINAL', 20).locator('.bible-word-link-active')).toHaveText(/οἶκον/)
  await expect(verse(page, 'ORIGINAL', 19).locator('.bible-word-link-active')).toHaveCount(0)
  await verse(page, 'ORIGINAL', 20).locator('[data-word-paired="true"]').filter({ hasText: /ὄχλος/ }).click()
  await expect(verse(page, 'BES', 20).locator('.bible-word-link-active')).toHaveText('gente')
})

test('Revelation 8:7 distinguishes the added angel from three genuine burning verbs', async ({ page }) => {
  await page.goto('/#/revelation/8/7?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 7)
  const gr = verse(page, 'ORIGINAL', 7)
  await expect(es.locator('[data-word-link]').filter({ hasText: /^ángel$/ })).toHaveAttribute('data-word-paired', 'false')
  const verbs = gr.locator('[data-word-link]').filter({ hasText: /κατεκ[άά]η/ })
  await expect(verbs).toHaveCount(3)
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^quemó$/ }).click()
  await expect(verbs.first()).toHaveAttribute('aria-pressed', 'true')
  await expect(gr.locator('.bible-word-link-active')).toHaveCount(1)
})

test('John 1:18 keeps a substituted noun separate from the name shared by both texts', async ({ page }) => {
  await page.goto('/#/john/1/18?t=BES,ORIGINAL')
  const spanish = verse(page, 'BES', 18)
  const greek = verse(page, 'ORIGINAL', 18)
  await spanish.locator('[data-word-paired="true"]').filter({ hasText: /^Dios$/ }).click()
  await expect(greek.locator('.bible-word-link-active')).toHaveText(/Θε[όόὸ]ν/)
  await expect(spanish.locator('[data-word-link]').filter({ hasText: /^Hijo$/ })).toHaveAttribute('data-word-paired', 'false')
  await expect(spanish.locator('[data-textual-addition]')).toHaveCount(0)
  await spanish.locator('[data-word-paired="true"]').filter({ hasText: /^único$/ }).click()
  await expect(greek.locator('.bible-word-link-active')).toHaveText(/μονογεν/)
})

test('Revelation 13:1 distinguishes two seas and navigates to the Greek-only end of chapter 12', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 })
  await page.goto('/#/revelation/13/1?t=BES,ORIGINAL')
  const seas = verse(page, 'BES', 1).locator('[data-word-paired="true"]').filter({ hasText: /^mar$/ })
  await expect(seas).toHaveCount(2)
  await seas.last().click()
  await expect(verse(page, 'ORIGINAL', 1).locator('.bible-word-link-active')).toHaveText(/θαλ[άά]σσης/)
  await seas.first().click()
  await expect(verse(page, 'ORIGINAL', 1).locator('.bible-word-link-active')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show Original 12:18' }).click()
  const shore = verse(page, 'ORIGINAL', 18).locator('[data-word-paired="true"]').filter({ hasText: /θαλ[άά]σσης/ })
  await expect(shore).toBeInViewport()
  await shore.click()
  await page.getByRole('button', { name: 'Show BES 13:1' }).click()
  await expect(seas.first()).toBeInViewport()
})

test('John 5:4 links parenthesized Greek while Mark 7:16 stays wholly unpaired', async ({ page }) => {
  await page.goto('/#/john/5/4?t=BES,ORIGINAL')
  const pool = verse(page, 'BES', 4)
  await pool.locator('[data-word-paired="true"]').filter({ hasText: /^ángel$/ }).click()
  await expect(verse(page, 'ORIGINAL', 4).locator('.bible-word-link-active')).toHaveText(/ἄγγελος/)
  await expect(pool.locator('[data-textual-addition]')).toHaveCount(0)
  await page.goto('/#/mark/7/16?t=BES,ORIGINAL')
  const extra = verse(page, 'BES', 16)
  await expect(extra).toContainText('oídos')
  await expect(extra.locator('[data-textual-addition]')).toHaveCount(2)
  await expect(extra.locator('[data-word-paired="true"]')).toHaveCount(0)
  await expect(verse(page, 'BES', 17).locator('[data-word-paired="true"]').first()).toBeVisible()
})

test('Revelation 22:19 keeps the tree independent of the two occurrences of book', async ({ page }) => {
  await page.goto('/#/revelation/22/19?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 19)
  const gr = verse(page, 'ORIGINAL', 19)
  const books = es.locator('[data-word-paired="true"]').filter({ hasText: /^libro$/ })
  await expect(books).toHaveCount(2)
  await books.last().click()
  await expect(gr.locator('.bible-word-link-active')).toHaveText(/βιβλ[ίί]ῳ/)
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^árbol$/ }).click()
  await expect(gr.locator('.bible-word-link-active')).toHaveText(/ξ[ύύ]λου/)
  await books.first().click()
  await expect(gr.locator('.bible-word-link-active')).toHaveText(/βιβλ[ίί]ου/)
})

test('the Lord’s Prayer keeps the Greek rescue verb apart from the BES closing doxology', async ({ page }) => {
  await page.goto('/#/matthew/6/13?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 13)
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^líbranos$/ }).click()
  await expect(verse(page, 'ORIGINAL', 13).locator('.bible-word-link-active')).toHaveCount(2)
  await expect(verse(page, 'ORIGINAL', 13).locator('.bible-word-link-active').first()).toHaveText(/ῥῦσαι/)
  await expect(es.locator('[data-textual-addition]')).toHaveCount(2)
  for (const label of ['reino', 'gloria', 'Amén']) {
    await expect(es.locator('[data-word-link]').filter({ hasText: label })).toHaveAttribute('data-word-paired', 'false')
  }
})

test('Mark 9:44 and 46 cannot borrow the repeated clause at 9:48', async ({ page }) => {
  await page.goto('/#/mark/9/48?t=BES,ORIGINAL')
  for (const v of [44, 46]) {
    const extra = verse(page, 'BES', v)
    await expect(extra).toContainText('gusano')
    await expect(extra.locator('[data-textual-addition]')).toHaveCount(2)
    await expect(extra.locator('[data-word-paired="true"]')).toHaveCount(0)
  }
  await verse(page, 'BES', 48).locator('[data-word-paired="true"]').filter({ hasText: 'gusano' }).click()
  await expect(verse(page, 'ORIGINAL', 48).locator('.bible-word-link-active')).toHaveText(/σκ[ώώ]ληξ/)
})

test('the question about paying in Mark 12:15 selects only the first Greek verb in 12:14', async ({ page }) => {
  await page.goto('/#/mark/12/15?t=BES,ORIGINAL')
  const gr = verse(page, 'ORIGINAL', 14)
  const verbs = gr.locator('[data-word-link]').filter({ hasText: /δῶμεν/ })
  await expect(verbs).toHaveCount(2)
  await verse(page, 'BES', 15).locator('[data-word-paired="true"]').filter({ hasText: /^pagarlo$/ }).click()
  await expect(verbs.first()).toHaveAttribute('aria-pressed', 'true')
  await expect(verbs.last()).toHaveAttribute('data-word-paired', 'false')
  await expect(gr.locator('.bible-word-link-active')).toHaveCount(1)
})

test('the second mention of hands in Mark 16:18 alone has a source word', async ({ page }) => {
  await page.goto('/#/mark/16/18?t=BES,ORIGINAL')
  const hands = verse(page, 'BES', 18).locator('[data-word-link]').filter({ hasText: /^manos$/ })
  await expect(hands).toHaveCount(2)
  await expect(hands.first()).toHaveAttribute('data-word-paired', 'false')
  await hands.last().click()
  await expect(verse(page, 'ORIGINAL', 18).locator('.bible-word-link-active')).toHaveText(/χεῖρας/)
  await expect(verse(page, 'BES', 20).locator('[data-word-paired="true"]').first()).toBeVisible()
  await expect(verse(page, 'BES', 99).locator('[data-word-paired="true"]')).toHaveCount(0)
})

test('Luke 1 keeps two Spanish clause openings attached to the previous Greek verses', async ({ page }) => {
  await page.goto('/#/luke/1/25?t=BES,ORIGINAL')
  const examples = [[25, 'decía', /λ[έέ]γουσα/], [74, 'concedió', /δοῦναι/]]
  for (const [v, word, source] of examples) {
    await verse(page, 'BES', v).locator('[data-word-paired="true"]').filter({ hasText: word }).click()
    await expect(verse(page, 'ORIGINAL', v - 1).locator('.bible-word-link-active')).toHaveText(source)
    await expect(verse(page, 'ORIGINAL', v).locator('.bible-word-link-active')).toHaveCount(0)
  }
})

test('Luke 3:33 resumes at Esrom after a difference in genealogy names', async ({ page }) => {
  await page.goto('/#/luke/3/33?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 33)
  const gr = verse(page, 'ORIGINAL', 33)
  await expect(es.locator('[data-word-link]').filter({ hasText: 'Aram' })).toHaveAttribute('data-word-paired', 'false')
  await expect(gr.locator('[data-word-paired="false"]').filter({ hasText: /Ἀδμε|Ἀρνε/ })).toHaveCount(2)
  await es.locator('[data-word-paired="true"]').filter({ hasText: 'Esrom' }).click()
  await expect(gr.locator('.bible-word-link-active')).toHaveText(/Ἐσρὼμ/)
})

test('John 16:16 does not borrow the Greek words for going to the Father from 16:17', async ({ page }) => {
  await page.goto('/#/john/16/16?t=BES,ORIGINAL')
  const first = verse(page, 'BES', 16)
  await expect(first.locator('[data-textual-addition]')).toHaveCount(2)
  await expect(first.locator('[data-word-link]').filter({ hasText: 'Padre' })).toHaveAttribute('data-word-paired', 'false')
  const quote = verse(page, 'BES', 17)
  await quote.locator('[data-word-paired="true"]').filter({ hasText: 'Padre' }).click()
  await expect(verse(page, 'ORIGINAL', 17).locator('.bible-word-link-active')).toHaveText(/Πατ[έέ]ρα/)
  await expect(first.locator('.bible-word-link-active')).toHaveCount(0)
})

test('Luke 6:17 and 18 each use a different healing verb within Greek 6:18', async ({ page }) => {
  await page.goto('/#/luke/6/17?t=BES,ORIGINAL')
  const source = verse(page, 'ORIGINAL', 18)
  const healed = n => verse(page, 'BES', n).locator('[data-word-paired="true"]').filter({ hasText: 'sanados' })
  await healed(17).click()
  await expect(source.locator('.bible-word-link-active')).toHaveText(/ἰαθῆναι/)
  await healed(18).click()
  await expect(source.locator('.bible-word-link-active')).toHaveText(/ἐθεραπε[ύύ]οντο/)
  await expect(healed(17)).toHaveAttribute('aria-pressed', 'false')
})

test('Luke 11:2 preserves the wording between two distinct additions', async ({ page }) => {
  await page.goto('/#/luke/11/2?t=BES,ORIGINAL')
  const prayer = verse(page, 'BES', 2)
  await expect(prayer.locator('[data-textual-addition]')).toHaveCount(4)
  for (const word of ['nuestro', 'voluntad', 'tierra']) {
    await expect(prayer.locator('[data-word-link]').filter({ hasText: word })).toHaveAttribute('data-word-paired', 'false')
  }
  await prayer.locator('[data-word-paired="true"]').filter({ hasText: 'reino' }).click()
  await expect(verse(page, 'ORIGINAL', 2).locator('.bible-word-link-active')).toHaveText(/βασιλε[ίί]α/)
})

test('Acts 3:1 juntos reaches the end of Greek 2:47 without borrowing the church noun', async ({ page }) => {
  await page.goto('/#/acts/3/1?t=BES,ORIGINAL')
  await verse(page, 'BES', 1).locator('[data-word-paired="true"]').filter({ hasText: 'juntos' }).click()
  await page.getByRole('button', { name: 'Show Original 2:47' }).click()
  const gr = verse(page, 'ORIGINAL', 47)
  await expect(gr).toBeInViewport()
  await expect(verse(page, 'BES', 47).locator('[data-word-link]').filter({ hasText: 'iglesia' })).toHaveAttribute('data-word-paired', 'false')
  await gr.locator('[data-word-paired="true"]').filter({ hasText: /αὐτ[όό]/ }).last().click()
  await page.getByRole('button', { name: 'Show BES 3:1' }).click()
  await expect(verse(page, 'BES', 1)).toBeInViewport()
})

test('Matthew 21 maps the two replies in reverse order, leaving the changed ordinal unlinked', async ({ page }) => {
  await page.goto('/#/matthew/21/29?t=BES,ORIGINAL')
  const es = n => verse(page, 'BES', n)
  const gr = n => verse(page, 'ORIGINAL', n)
  await es(29).locator('[data-word-paired="true"]').filter({ hasText: 'quiero' }).click()
  await expect(gr(30).locator('.bible-word-link-active')).toHaveText(/θ[έέ]λω/)
  await expect(gr(29).locator('.bible-word-link-active')).toHaveCount(0)
  await gr(29).locator('[data-word-paired="true"]').filter({ hasText: /κ[ύύ]ριε/ }).click()
  await expect(es(30).locator('.bible-word-link-active')).toHaveText('señor')
  await expect(es(31).locator('[data-word-link]').filter({ hasText: 'primero' })).toHaveAttribute('data-word-paired', 'false')
})

test('Acts 7:46 keeps the second Dios separate from God in the grace clause', async ({ page }) => {
  await page.goto('/#/acts/7/46?t=BES,ORIGINAL')
  const names = verse(page, 'BES', 46).locator('[data-word-link]').filter({ hasText: /^Dios$/ })
  await expect(names).toHaveCount(2)
  await expect(names.last()).toHaveAttribute('data-word-paired', 'false')
  await names.first().click()
  await expect(verse(page, 'ORIGINAL', 46).locator('.bible-word-link-active')).toHaveText(/Θεοῦ/)
  await expect(names.last()).toHaveAttribute('aria-pressed', 'false')
})

test('Luke 17 pairs aquí and allá by location even when Greek reverses their order', async ({ page }) => {
  await page.goto('/#/luke/17/23?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 23)
  const gr = verse(page, 'ORIGINAL', 23)
  for (const [word, source] of [['aquí', /ὧδε/], ['allá', /ἐκεῖ/]]) {
    await es.locator('[data-word-paired="true"]').filter({ hasText: word }).click()
    await expect(gr.locator('.bible-word-link-active')).toHaveText(source)
  }
  const markers = verse(page, 'BES', 21).locator('[data-word-link]').filter({ hasText: /^Miren$/ })
  await expect(markers).toHaveCount(2)
  await expect(markers.first()).toHaveAttribute('data-word-paired', 'true')
  await expect(markers.last()).toHaveAttribute('data-word-paired', 'false')
})

test('Acts 9:29 links the Lord to 9:28 without giving Jesús the same anchor', async ({ page }) => {
  await page.goto('/#/acts/9/29?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 29)
  await expect(es.locator('[data-word-link]').filter({ hasText: 'Jesús' })).toHaveAttribute('data-word-paired', 'false')
  await es.locator('[data-word-paired="true"]').filter({ hasText: 'Señor' }).click()
  await expect(verse(page, 'ORIGINAL', 28).locator('.bible-word-link-active')).toHaveText(/Κυρ[ίί]ου/)
})

test('Luke 19:2 distinguishes the name of Zacchaeus from his occupation', async ({ page }) => {
  await page.goto('/#/luke/19/2?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 2)
  const selected = verse(page, 'ORIGINAL', 2).locator('.bible-word-link-active')
  await es.locator('[data-word-paired="true"]').filter({ hasText: /^Zaqueo$/ }).click()
  await expect(selected).toHaveText(/Ζακχαῖος/)
  await es.locator('[data-word-paired="true"]').filter({ hasText: /cobradores/ }).click()
  await expect(selected).toHaveText(/ἀρχιτελ[ώώ]νης/)
})

test('Acts 15:18 uses both Greek verses at the quote boundary', async ({ page }) => {
  await page.goto('/#/acts/15/18?t=BES,ORIGINAL')
  const spanish = verse(page, 'BES', 18)
  for (const [word, row, source] of [['Señor', 17, /Κ[ύύ]ριος/], ['conocer', 18, /γνωστ/]]) {
    await spanish.locator('[data-word-paired="true"]').filter({ hasText: word }).click()
    await expect(verse(page, 'ORIGINAL', row).locator('.bible-word-link-active')).toHaveText(source)
  }
})

test('Acts 19:41 retains the dismissal at the end of Greek verse 40', async ({ page }) => {
  await page.goto('/#/acts/19/41?t=BES,ORIGINAL')
  const spanish = verse(page, 'BES', 41)
  await expect(spanish.locator('[data-textual-addition]')).toHaveCount(0)
  await spanish.locator('[data-word-paired="true"]').filter({ hasText: 'despidió' }).click()
  await expect(verse(page, 'ORIGINAL', 40).locator('.bible-word-link-active')).toHaveText(/ἀπ[έέ]λυσεν/)
})

test('Acts 20:4 keeps the additional Asia separate from the region of origin', async ({ page }) => {
  await page.goto('/#/acts/20/4?t=BES,ORIGINAL')
  const asia = verse(page, 'BES', 4).locator('[data-word-link]').filter({ hasText: /^Asia$/ })
  await expect(asia).toHaveCount(2)
  await expect(asia.first()).toHaveAttribute('data-word-paired', 'false')
  await asia.last().click()
  await expect(verse(page, 'ORIGINAL', 4).locator('.bible-word-link-active')).toHaveText(/Ἀσιανο/)
})

test('Luke 24:46 distinguishes the transferred introduction from the two Así forms', async ({ page }) => {
  await page.goto('/#/luke/24/46?t=BES,ORIGINAL')
  const es = verse(page, 'BES', 46)
  await es.locator('[data-word-paired="true"]').filter({ hasText: 'dijo' }).click()
  await expect(verse(page, 'ORIGINAL', 45).locator('.bible-word-link-active')).toHaveText(/εἶπεν/)
  const repeated = es.locator('[data-word-link]').filter({ hasText: /^así$/i })
  await expect(repeated).toHaveCount(2)
  await expect(repeated.last()).toHaveAttribute('data-word-paired', 'false')
  await repeated.first().click()
  await expect(verse(page, 'ORIGINAL', 46).locator('.bible-word-link-active')).toHaveText(/οὕτως/)
})

test.describe('Spanish touch study', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  test('hold libró on a phone, inspect its Greek form, then return to the Spanish selection', async ({ page }) => {
    await page.goto('/#/colossians/1/13?t=BES,ORIGINAL')
    const word = verse(page, 'BES', 13).locator('[data-word-paired="true"]').filter({ hasText: /^libró$/ })
    await word.tap()
    await expect(verse(page, 'ORIGINAL', 13).locator('.bible-word-link-active')).toHaveText(/ρ[ύύ]σατο/)
    await word.scrollIntoViewIfNeeded()
    const rect = await word.boundingBox()
    const touch = await page.context().newCDPSession(page)
    const dialog = page.getByRole('dialog', { name: /Word study/ })
    try {
      await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [
        { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, id: 1 },
      ] })
      await expect(dialog).toBeVisible()
    } finally {
      await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await touch.detach()
    }
    await expect(dialog).toContainText('Aorist')
    await expect(dialog.getByLabel('Verse wording')).toHaveValue('BES')
    await dialog.getByRole('button', { name: 'Close word study' }).tap()
    await expect(dialog).toHaveCount(0)
    await expect(word).toHaveAttribute('aria-pressed', 'true')
  })
})
