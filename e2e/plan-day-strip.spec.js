import { readFileSync } from 'node:fs'
import { test, expect } from '@playwright/test'
import { markThroughPlanDay } from '../src/services/readingPlanProgress.js'

const plan = JSON.parse(readFileSync(new URL('../public/data/reading-plans/chronological-bible.json', import.meta.url), 'utf8'))
const planUrl = '/#/resources/reading-plans/chronological-bible'
const day = (page, number) => page.locator(`[data-plan-day="${number}"]`)
const strip = page => page.getByRole('group', { name: 'Plan days' })
// Whether a day is the first one in the row, right after the row's margin.
const isFirst = (page, number) => day(page, number).evaluate(button => {
  const row = button.parentElement
  return Math.abs(button.getBoundingClientRect().left - row.getBoundingClientRect().left - parseFloat(getComputedStyle(row).paddingLeft)) <= 1
})

async function openPlan(page, completedDays, query = '') {
  const progress = completedDays ? markThroughPlanDay({ startedOn: '2026-10-16' }, plan, completedDays) : null
  await page.addInitScript(value => {
    if (!value || localStorage.getItem('plan-test-seeded')) return
    localStorage.setItem('plan-test-seeded', 'yes')
    localStorage.setItem('heritage-reading-plan:chronological-bible:progress', JSON.stringify(value))
  }, progress)
  await page.goto(planUrl + query)
  await expect(page.getByRole('heading', { name: `Day ${query ? query.split('=')[1] : Math.min(completedDays + 1, 365)} of 365` })).toBeVisible()
}

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the strip opens on the last completed day and scrolls through the whole plan', async ({ page }) => {
    await openPlan(page, 294)
    await expect(page.locator('[data-plan-day]')).toHaveCount(365)
    expect(await isFirst(page, 294)).toBe(true)
    await expect(day(page, 294)).toHaveAttribute('aria-label', 'Day 294, Aug 5, complete')
    await expect(day(page, 295)).toHaveAttribute('aria-current', 'true')
    const back = page.getByRole('button', { name: 'Back to Day 295' })
    await expect(back).toBeHidden()

    // Earlier days, down to the first, are in the same row.
    await strip(page).evaluate(row => { row.scrollLeft = 0 })
    await expect(day(page, 1)).toBeInViewport()
    await expect(back).toBeVisible()

    // Opening an earlier day leaves the row where the finger is.
    await day(page, 3).click()
    await expect(page.getByRole('heading', { name: 'Day 3 of 365' })).toBeVisible()
    expect(await isFirst(page, 1)).toBe(true)

    await back.click()
    await expect(page.getByRole('heading', { name: 'Day 295 of 365' })).toBeVisible()
    expect(await isFirst(page, 294)).toBe(true)
    await expect(back).toBeHidden()

    await strip(page).evaluate(row => { row.scrollLeft = row.scrollWidth })
    await expect(day(page, 365)).toBeInViewport({ ratio: 1 })
    await expect(back).toBeVisible()
  })

  test('marking a day done keeps the strip in place, and a day chosen from the list is brought into view', async ({ page }) => {
    await openPlan(page, 294)
    await page.getByRole('button', { name: 'Mark Day Done' }).click()
    await expect(day(page, 295)).toHaveAttribute('aria-label', /complete$/)
    expect(await isFirst(page, 294)).toBe(true)
    await page.getByRole('button', { name: 'See all 365 days' }).click()
    await page.getByRole('button', { name: /^Day 40 / }).click()
    await expect(page.getByRole('heading', { name: 'Day 40 of 365' })).toBeVisible()
    expect(await isFirst(page, 39)).toBe(true)
    await expect(page.getByRole('button', { name: 'Back to Day 296' })).toBeVisible()
  })

  test('a new plan and a linked day open at the right place', async ({ page }) => {
    await openPlan(page, 0)
    expect(await isFirst(page, 1)).toBe(true)
    await page.goto('about:blank')
    await openPlan(page, 0, '?day=200')
    expect(await isFirst(page, 199)).toBe(true)
  })

  test('the arrow keys walk through the days from a single tab stop', async ({ page }) => {
    await openPlan(page, 294)
    await expect(page.locator('[data-plan-day][tabindex="0"]')).toHaveCount(1)
    await day(page, 295).focus()
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowLeft')
    await expect(day(page, 293)).toBeFocused()
    await expect(day(page, 293)).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { name: 'Day 293 of 365' })).toBeVisible()
    await page.keyboard.press('Home')
    await expect(day(page, 1)).toBeFocused()
  })
})
