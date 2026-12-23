import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'BSB')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.setViewportSize({ width: 390, height: 844 })
})

const browserBack = page => page.evaluate(() => window.history.back())
// What the Android button and gesture send to the page.
const androidBack = page => page.evaluate(() => window.dispatchEvent(new CustomEvent('heritage:native-back', { cancelable: true })))

const study = page => page.locator('dialog.word-study-dialog')
const verseTop = (page, id) => page.locator(`#${id}:visible`).evaluate(node => Math.round(node.getBoundingClientRect().top))
const offsetIn = (dialog, row) => row.evaluate(node => Math.round(node.getBoundingClientRect().top - node.closest('dialog').getBoundingClientRect().top))

async function compareWithOriginal(page, path) {
  await page.goto(path)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
}
async function openStudy(page, verse, text) {
  await page.locator(`#verse-${verse} [data-translation="BSB"] [data-word-link]:visible`).filter({ hasText: new RegExp(`^${text}$`) }).first().click()
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  await expect(study(page)).toBeVisible()
}
const openCommentary = (page, verse) => page.locator(`#verse-${verse} [data-verse-content]:visible, #verse-${verse}[data-verse-content]:visible`).first().click()
async function settledScroll(page) {
  let last = -1
  await expect.poll(async () => {
    const now = await page.evaluate(() => window.scrollY)
    const same = now === last
    last = now
    return same
  }, { intervals: [120] }).toBe(true)
  return last
}

for (const [name, back] of [['the browser’s Back', browserBack], ['Android’s Back', androidBack]]) {
  test(`${name} goes from a passage to Word Study as it was left, then to the first passage`, async ({ page }) => {
    await compareWithOriginal(page, '/#/colossians/4')
    await page.locator('#verse-4-11:visible').evaluate(node => window.scrollBy(0, node.getBoundingClientRect().top - 260))
    await settledScroll(page)
    await openStudy(page, '4-11', 'for')
    const readerTop = await verseTop(page, 'verse-4-11')
    const dialog = study(page)
    const rendering = dialog.locator('[data-translated-as="BSB"]').getByRole('button', { name: /^for\s*\d+/ })
    await rendering.click()
    const count = await dialog.getByRole('status').filter({ hasText: /^Showing \d+ of \d+ verses/ }).textContent()
    const row = dialog.locator('[data-occurrence]').nth(12)
    await expect(row.locator('[data-occurrence-translation]')).toBeVisible()
    const occurrence = await row.getAttribute('data-occurrence')
    const same = dialog.locator(`[data-occurrence="${occurrence}"]`)
    await row.evaluate(node => { node.closest('dialog').scrollTop += node.getBoundingClientRect().top - 330 })
    const place = await offsetIn(dialog, row)
    await row.getByRole('button').click()

    const [book, chapter, verse] = occurrence.split(':')
    await expect(page).toHaveURL(new RegExp(`#/${book.toLowerCase().replace(/ /g, '-')}/${chapter}$`))
    await expect(page.locator(`#verse-${chapter}-${verse}:visible`)).toBeInViewport()
    await expect(dialog).toHaveCount(0)

    await back(page)
    await expect(page).toHaveURL(/#\/colossians\/4$/)
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText('for')
    await expect(rendering).toHaveAttribute('aria-pressed', 'true')
    await expect(dialog.getByRole('status').filter({ hasText: /^Showing/ })).toHaveText(count)
    await expect.poll(async () => Math.abs(await offsetIn(dialog, same) - place)).toBeLessThanOrEqual(2)

    await back(page)
    await expect(dialog).toHaveCount(0)
    await expect(page).toHaveURL(/#\/colossians\/4$/)
    await expect.poll(async () => Math.abs(await verseTop(page, 'verse-4-11') - readerTop)).toBeLessThanOrEqual(2)
  })
}

test('one study leads to another, and Back retraces every step', async ({ page }) => {
  await compareWithOriginal(page, '/#/romans/1')
  await openStudy(page, '1-1', 'servant')
  // An occurrence in another book, then a study from there.
  await study(page).locator('[data-occurrence="Matthew:8:9"]').getByRole('button').click()
  await expect(page).toHaveURL(/#\/matthew\/8$/)
  await openStudy(page, '8-9', 'authority')
  await study(page).locator('[data-occurrence]').first().getByRole('button').click()
  await expect(study(page)).toHaveCount(0)

  await androidBack(page)
  await expect(page).toHaveURL(/#\/matthew\/8$/)
  await expect(study(page).getByRole('heading', { level: 2 })).toHaveText('authority')
  await androidBack(page)
  await expect(study(page)).toHaveCount(0)
  await expect(page).toHaveURL(/#\/matthew\/8$/)
  await androidBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect(study(page).getByRole('heading', { level: 2 })).toHaveText('servant')
  // ✕ instead of Back leaves no extra step.
  await page.getByRole('button', { name: 'Close word study' }).click()
  await expect(study(page)).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => window.history.state?.layers?.length || 0)).toBe(0)
  await expect(page).toHaveURL(/#\/romans\/1$/)
})

test('an occurrence in the same chapter, and a translation changed since, still lead back to the study', async ({ page }) => {
  await compareWithOriginal(page, '/#/matthew/8')
  await openStudy(page, '8-9', 'authority')
  await study(page).locator('[data-occurrence="Matthew:8:9"]').getByRole('button').click()
  await expect(study(page)).toHaveCount(0)
  await page.getByRole('button', { name: /Disable parallel/i }).or(page.getByTitle(/Disable parallel/i)).first().click()
  await expect(page.locator('[data-translation="ORIGINAL"]:visible')).toHaveCount(0)
  await browserBack(page)
  await expect(study(page).getByRole('heading', { level: 2 })).toHaveText('authority')
  await expect(page).toHaveURL(/#\/matthew\/8$/)
})

test('a search result and a chapter chosen in the picker can be gone back from', async ({ page }) => {
  await page.goto('/#/romans/8')
  await expect(page.locator('#verse-8-28:visible')).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, 900))
  await settledScroll(page)
  const search = page.getByPlaceholder('Find...')
  await search.fill('loving devotion')
  await search.press('Enter')
  const result = page.getByRole('heading', { name: 'Search Results', exact: true })
  await expect(result).toBeVisible({ timeout: 15000 })
  await page.evaluate(() => window.scrollTo(0, 700))
  const resultsAt = await settledScroll(page)
  await page.mouse.click(190, 420)
  await expect(page).not.toHaveURL(/#\/romans\/8$/)
  await androidBack(page)
  await expect(page).toHaveURL(/#\/romans\/8$/)
  await expect(result).toBeAttached()
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - resultsAt)).toBeLessThanOrEqual(2)
  await androidBack(page)
  await expect(result).toHaveCount(0)
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - 900)).toBeLessThanOrEqual(2)

  await page.locator('.navigation-wheel-trigger').click()
  await page.locator('#chapter-jump').fill('12 4')
  await page.getByRole('button', { name: 'Go', exact: true }).click()
  await expect(page).toHaveURL(/#\/romans\/12$/)
  await expect(page.locator('#verse-12-4:visible')).toBeInViewport()
  await browserBack(page)
  await expect(page).toHaveURL(/#\/romans\/8$/)
  await expect.poll(async () => Math.abs(await page.evaluate(() => window.scrollY) - 900)).toBeLessThanOrEqual(2)
  // The picker itself is not on the way.
  await expect(page.locator('#chapter-jump')).toHaveCount(0)
})

test('Back closes the panels over the reader one by one, then leaves the app', async ({ page }) => {
  await page.goto('/#/romans/1')
  await openCommentary(page, '1-3')
  const commentary = page.getByRole('complementary', { name: 'Commentary' })
  await expect(commentary).toBeVisible()
  await commentary.getByRole('button', { name: 'Expand commentary', exact: true }).click()
  await expect(commentary).toHaveAttribute('data-commentary-expanded', 'true')
  await browserBack(page)
  await expect(commentary).toHaveAttribute('data-commentary-expanded', 'false')
  await browserBack(page)
  await expect(commentary).toHaveCount(0)

  await page.getByTitle('Text size settings').click()
  await expect(page.getByRole('region', { name: 'Reader settings' })).toBeVisible()
  await browserBack(page)
  await expect(page.getByRole('region', { name: 'Reader settings' })).toHaveCount(0)

  // "More settings" is a page: Back returns to the text, not to the menu.
  await page.getByTitle('Text size settings').click()
  await page.getByRole('button', { name: 'More settings', exact: true }).click()
  await expect(page).toHaveURL(/#\/settings\/advanced$/)
  await browserBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect(page.getByRole('region', { name: 'Reader settings' })).toHaveCount(0)

  // Nothing is left to close or go back to, so the next Back is Android's own.
  expect(await page.evaluate(() => ({ idx: window.history.state.idx, layers: window.history.state.layers?.length || 0 }))).toEqual({ idx: 0, layers: 0 })
})

test('Resources reopens when Back leaves the page it led to', async ({ page }) => {
  await page.goto('/#/romans/1')
  await page.getByTitle('Resources', { exact: true }).click()
  const menu = page.getByRole('heading', { name: 'Resources', exact: true })
  await page.getByRole('button', { name: /Reading Plans/ }).click()
  await expect(page).toHaveURL(/#\/resources\/reading-plans$/)
  await androidBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect(menu).toBeVisible()
  await androidBack(page)
  await expect(menu).toHaveCount(0)
})

test('comparing translations and the place in the chapter survive a visit to the settings', async ({ page }) => {
  await compareWithOriginal(page, '/#/romans/8')
  await page.locator('#verse-8-20:visible').evaluate(node => window.scrollBy(0, node.getBoundingClientRect().top - 200))
  await settledScroll(page)
  await page.getByTitle('Text size settings').click()
  await page.getByRole('button', { name: 'More settings', exact: true }).click()
  await expect(page).toHaveURL(/#\/settings\/advanced$/)
  await page.getByRole('button', { name: 'Back', exact: true }).click()
  await expect(page.locator('#verse-8-20 [data-translation="ORIGINAL"]:visible')).toBeVisible()
  await expect.poll(async () => Math.abs(await verseTop(page, 'verse-8-20') - 200)).toBeLessThanOrEqual(2)
})

test('reading on with the commentary open stays on the new chapter when Back closes it', async ({ page }) => {
  await page.goto('/#/romans/1')
  await openCommentary(page, '1-3')
  const commentary = page.getByRole('complementary', { name: 'Commentary' })
  await expect(commentary).toBeVisible()
  // The phone's commentary covers the buttons; the side button still reads on.
  await page.locator('nav.reader-bottom-nav').getByRole('button', { name: /Next/ }).evaluate(button => button.click())
  await expect(page).toHaveURL(/#\/romans\/2$/)
  await expect(commentary).toBeVisible()
  await browserBack(page)
  await expect(commentary).toHaveCount(0)
  await expect(page).toHaveURL(/#\/romans\/2$/)
  await expect(page.locator('#verse-2-1:visible')).toBeVisible()
  // Chapters read one after another are one step.
  expect(await page.evaluate(() => window.history.state.idx)).toBe(0)
})

test('an address opened from outside the app is a step of its own', async ({ page }) => {
  await page.goto('/#/romans/1')
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  await page.evaluate(() => { window.location.hash = '#/john/3/16' })
  await expect(page.locator('#verse-3-16:visible')).toBeInViewport()
  await androidBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
})

test('a reloaded page does not reopen or trip over what was open before', async ({ page }) => {
  await page.goto('/#/romans/8')
  await page.locator('.navigation-wheel-trigger').click()
  await page.locator('#chapter-jump').fill('9')
  await page.getByRole('button', { name: 'Go', exact: true }).click()
  await expect(page).toHaveURL(/#\/romans\/9$/)
  await page.getByTitle('Resources', { exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Resources', exact: true })).toBeVisible()
  await page.reload()
  await expect(page.locator('#verse-9-1:visible')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Resources', exact: true })).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => window.history.state?.layers?.length || 0)).toBe(0)
  await browserBack(page)
  await expect(page).toHaveURL(/#\/romans\/8$/)
})

test('the bookmark list reopens at the same place after a bookmark', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('bible-study-bookmarks', JSON.stringify(Array.from({ length: 30 }, (_, index) => ({
      id: `b${index}`, book: 'John', chapter: 3, verse: index + 1, verseText: `Bookmark ${index + 1}`, userNote: '',
      dateCreated: new Date(2026, 0, 5, 9, index).toISOString(),
    }))))
  })
  await page.goto('/#/romans/1')
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  await page.getByTestId('open-bookmarks').click()
  await page.getByRole('button', { name: /05-01-26/ }).click()
  const entry = page.getByText('John 3:12', { exact: true })
  await entry.scrollIntoViewIfNeeded()
  const top = await entry.evaluate(node => node.getBoundingClientRect().top)
  await entry.click()
  await expect(page).toHaveURL(/#\/john\/3$/)
  await expect(page.locator('#verse-3-12:visible')).toBeInViewport()
  await androidBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect.poll(async () => Math.abs(await entry.evaluate(node => node.getBoundingClientRect().top) - top)).toBeLessThanOrEqual(2)
  await androidBack(page)
  await expect(entry).toHaveCount(0)
  await expect(page).toHaveURL(/#\/romans\/1$/)
})

test('Back from a plan reading returns to the day it was opened from', async ({ page }) => {
  await page.goto('/#/resources/reading-plans/chronological-bible?day=2')
  await page.getByRole('button', { name: /^Day 40\b/ }).first().evaluate(button => button.click())
  const day = page.getByRole('heading', { name: /Day 40\b/ }).first()
  await expect(day).toBeVisible()
  await page.getByRole('button', { name: /^Mark .* complete$/ }).first().locator('xpath=following-sibling::button | following-sibling::*//button').first().click()
  await expect(page).not.toHaveURL(/reading-plans/)
  await androidBack(page)
  await expect(page).toHaveURL(/reading-plans\/chronological-bible/)
  await expect(day).toBeVisible()
})

test('a passage opened while the settings are still closing is not undone', async ({ page }) => {
  await page.goto('/#/romans/1')
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  await page.getByPlaceholder('Find...').fill('John 3')
  await page.getByTitle('Text size settings').click()
  await expect(page.getByRole('region', { name: 'Reader settings' })).toBeVisible()
  await page.getByRole('button', { name: 'Search', exact: true }).evaluate(async button => {
    // Escape closes the settings; the click lands while the browser is still
    // taking them out of the history.
    const { go } = window.history
    await new Promise(resolve => {
      window.history.go = steps => { delete window.history.go; go.call(window.history, steps); button.click(); resolve() }
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }))
    })
  })
  await expect(page.locator('#verse-3-16:visible')).toBeAttached()
  await page.waitForTimeout(600)
  await expect(page).toHaveURL(/#\/john\/3$/)
  await browserBack(page)
  await expect(page).toHaveURL(/#\/romans\/1$/)
  await expect(page.getByRole('region', { name: 'Reader settings' })).toHaveCount(0)
  expect(await page.evaluate(() => window.history.state.idx)).toBe(0)
})

test('Back from the Bible returns to the same place in a book', async ({ page }) => {
  await page.goto('/#/resources/books/city-of-god')
  const next = page.getByRole('button', { name: /^Next/ }).last()
  const section = page.getByText(/^\d+ \/ \d+$/)
  await expect(section).toHaveText(/^1 \//)
  await next.click()
  await expect(section).toHaveText(/^2 \//)
  const paragraph = page.locator('[id^="book-paragraph-"]').last()
  await paragraph.scrollIntoViewIfNeeded()
  await settledScroll(page)
  const place = await paragraph.evaluate(node => Math.round(node.getBoundingClientRect().top))
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300)
  await page.evaluate(() => { const link = document.body.appendChild(document.createElement('a')); link.href = '#/titus/1'; link.click(); link.remove() })
  await expect(page.locator('#verse-1-1:visible')).toBeVisible()
  await androidBack(page)
  await expect(page).toHaveURL(/books\/city-of-god$/)
  await expect(section).toHaveText(/^2 \//)
  await expect.poll(async () => Math.abs(await paragraph.evaluate(node => Math.round(node.getBoundingClientRect().top)) - place)).toBeLessThanOrEqual(2)
  await page.waitForTimeout(700)
  expect(Math.abs(await paragraph.evaluate(node => Math.round(node.getBoundingClientRect().top)) - place)).toBeLessThanOrEqual(2)
  // Reading on from there still starts each section at its top.
  await next.click()
  await expect(section).toHaveText(/^3 \//)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})
