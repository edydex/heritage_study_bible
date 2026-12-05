import { expect, test } from '@playwright/test'

function word(page, translation, chapter, verse, text) {
  return page.locator(`#verse-${chapter}-${verse} [data-translation="${translation}"] [data-word-link]:visible`).filter({ hasText: text })
}

async function compareWithGreek(page, book, chapter) {
  await page.addInitScript(() => {
    localStorage.setItem('heritage-translation', 'KJV')
    localStorage.setItem('heritage-default-translation-v2', 'done')
  })
  await page.goto(`/#/${book}/${chapter}`)
  await page.getByTitle('Enable parallel mode', { exact: true }).click()
  await page.getByRole('button', { name: 'Original languages', exact: true }).click()
  await page.getByRole('button', { name: /^Original (Selected )?Original languages/ }).click()
}

test('Romans 1:3 keeps Jesus on its Greek 1:4 occurrence', async ({ page }) => {
  await compareWithGreek(page, 'romans', 1)
  await word(page, 'KJV', 1, 3, /^Jesus$/).click()
  await expect(word(page, 'ORIGINAL', 1, 4, /^Ἰησοῦ$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 1:4', exact: true })).toBeVisible()
})

test('Romans 1:9 always selects the Greek word in 1:10', async ({ page }) => {
  await compareWithGreek(page, 'romans', 1)
  await word(page, 'KJV', 1, 9, /^always$/).click()
  await expect(word(page, 'ORIGINAL', 1, 10, /^πάντοτε$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 1:10', exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Study word', exact: true }).click()
  await expect(page.getByRole('dialog').getByRole('heading', { level: 3 }).first()).toContainText('G3842')
})

test('KJV Romans 9:11 selects works in Greek 9:12', async ({ page }) => {
  await compareWithGreek(page, 'romans', 9)
  await word(page, 'KJV', 9, 11, /^works$/).click()
  await expect(word(page, 'ORIGINAL', 9, 12, /^ἔργων$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 9:12', exact: true })).toBeVisible()
})

test('Romans 16:14 distinguishes Hermes from Hermas across reordered names', async ({ page }) => {
  await compareWithGreek(page, 'romans', 16)
  const hermes = word(page, 'ORIGINAL', 16, 14, /^Ἑρμῆν$/)
  const hermas = word(page, 'ORIGINAL', 16, 14, /^Ἑρμᾶν$/)
  await word(page, 'KJV', 16, 14, /^Hermas$/).click()
  await expect(hermas).toHaveClass(/bible-word-link-active/)
  await expect(hermes).not.toHaveClass(/bible-word-link-active/)
  await word(page, 'KJV', 16, 14, /^Hermes$/).click()
  await expect(hermes).toHaveClass(/bible-word-link-active/)
  await expect(hermas).not.toHaveClass(/bible-word-link-active/)
})

test('1 Corinthians 8:8 keeps the outcomes of the reordered conditions distinct', async ({ page }) => {
  await compareWithGreek(page, '1-corinthians', 8)
  const worse = word(page, 'ORIGINAL', 8, 8, /^ὑστερούμεθα$/)
  const better = word(page, 'ORIGINAL', 8, 8, /^περισσεύομεν$/)
  await word(page, 'KJV', 8, 8, /^better$/).click()
  await expect(better).toHaveClass(/bible-word-link-active/)
  await expect(worse).not.toHaveClass(/bible-word-link-active/)
  await word(page, 'KJV', 8, 8, /^worse$/).click()
  await expect(worse).toHaveClass(/bible-word-link-active/)
  await expect(better).not.toHaveClass(/bible-word-link-active/)
})

test('1 Corinthians 15:55 keeps the death addressee with its own question', async ({ page }) => {
  await compareWithGreek(page, '1-corinthians', 15)
  const death = word(page, 'ORIGINAL', 15, 55, /^θάνατε$/)
  await expect(death).toHaveCount(2)
  await expect(word(page, 'KJV', 15, 55, /^grave$/)).toHaveAttribute('data-word-paired', 'false')
  await word(page, 'KJV', 15, 55, /^death$/).click()
  await expect(death.last()).toHaveClass(/bible-word-link-active/)
  await expect(death.first()).not.toHaveClass(/bible-word-link-active/)
})

test('KJV 2 Corinthians 8:14 uses the Greek equality at the end of 8:13', async ({ page }) => {
  await compareWithGreek(page, '2-corinthians', 8)
  const equality = word(page, 'KJV', 8, 14, /^equality$/)
  const earlier = word(page, 'ORIGINAL', 8, 13, /^ἰσότητος$/)
  const later = word(page, 'ORIGINAL', 8, 14, /^ἰσότης$/)
  await expect(equality).toHaveCount(2)
  await equality.first().click()
  await expect(earlier).toHaveClass(/bible-word-link-active/)
  await expect(later).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 8:13', exact: true })).toBeVisible()
  await equality.last().click()
  await expect(earlier).not.toHaveClass(/bible-word-link-active/)
  await expect(later).toHaveClass(/bible-word-link-active/)
})

test('KJV Revelation 2:27 links the Father clause to its position in Greek 2:28', async ({ page }) => {
  await compareWithGreek(page, 'revelation', 2)
  await word(page, 'KJV', 2, 27, /^Father$/).click()
  await expect(word(page, 'ORIGINAL', 2, 28, /^Πατρός$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 2:28', exact: true })).toBeVisible()
})

test('KJV Revelation 17:10 links kings to Greek 17:9', async ({ page }) => {
  await compareWithGreek(page, 'revelation', 17)
  await word(page, 'KJV', 17, 10, /^kings$/).click()
  await expect(word(page, 'ORIGINAL', 17, 9, /^βασιλεῖς$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 17:9', exact: true })).toBeVisible()
})

test('Revelation 22:19 links life and keeps book and tree separate', async ({ page }) => {
  await compareWithGreek(page, 'revelation', 22)
  const books = word(page, 'KJV', 22, 19, /^book$/)
  await expect(books).toHaveCount(3)
  await expect(books.nth(1)).toHaveAttribute('data-word-paired', 'false')
  await word(page, 'KJV', 22, 19, /^life$/).click()
  await expect(word(page, 'ORIGINAL', 22, 19, /^ζωῆς$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 22, 19, /^ξύλου$/)).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Acts 3:19 refreshing selects the Greek noun in 3:20', async ({ page }) => {
  await compareWithGreek(page, 'acts', 3)
  await word(page, 'KJV', 3, 19, /^refreshing$/).click()
  await expect(word(page, 'ORIGINAL', 3, 20, /^ἀναψύξεως$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 3:20', exact: true })).toBeVisible()
})

test('Acts 19:41 links dismissed to its original 19:40 anchor', async ({ page }) => {
  await compareWithGreek(page, 'acts', 19)
  await word(page, 'KJV', 19, 41, /^dismissed$/).click()
  await expect(word(page, 'ORIGINAL', 19, 40, /^ἀπέλυσεν$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 19:40', exact: true })).toBeVisible()
})

test('Acts 24:18 links the accusers to the Greek words in 24:19', async ({ page }) => {
  await compareWithGreek(page, 'acts', 24)
  await word(page, 'KJV', 24, 18, /^Jews$/).click()
  await expect(word(page, 'ORIGINAL', 24, 19, /^Ἰουδαῖοι$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 24:19', exact: true })).toBeVisible()
})

test('KJV Matthew 17:14 saying keeps its Greek verse 15 anchor', async ({ page }) => {
  await compareWithGreek(page, 'matthew', 17)
  await word(page, 'KJV', 17, 14, /^saying$/).click()
  await expect(word(page, 'ORIGINAL', 17, 15, /^λέγων$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 17:15', exact: true })).toBeVisible()
})

test('KJV Mark 3:19 went selects the Greek arrival in 3:20', async ({ page }) => {
  await compareWithGreek(page, 'mark', 3)
  await word(page, 'KJV', 3, 19, /^went$/).click()
  await expect(word(page, 'ORIGINAL', 3, 20, /^ἔρχεται$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 3, 20, /^συνέρχεται$/)).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 3:20', exact: true })).toBeVisible()
})

test('KJV Mark 5:5 preserves mountain and tomb links in reversed order', async ({ page }) => {
  await compareWithGreek(page, 'mark', 5)
  const mountains = word(page, 'ORIGINAL', 5, 5, /^ὄρεσιν$/)
  const tombs = word(page, 'ORIGINAL', 5, 5, /^μνήμασιν$/)
  await word(page, 'KJV', 5, 5, /^mountains$/).click()
  await expect(mountains).toHaveClass(/bible-word-link-active/)
  await expect(tombs).not.toHaveClass(/bible-word-link-active/)
  await word(page, 'KJV', 5, 5, /^tombs$/).click()
  await expect(tombs).toHaveClass(/bible-word-link-active/)
  await expect(mountains).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Mark 6:27 beheaded selects the physical verb in Greek 6:28', async ({ page }) => {
  await compareWithGreek(page, 'mark', 6)
  await word(page, 'KJV', 6, 27, /^beheaded$/).click()
  await expect(word(page, 'ORIGINAL', 6, 28, /^ἀπεκεφάλισεν$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 6, 27, /^ἀποστείλας$/)).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 6:28', exact: true })).toBeVisible()
})

test('KJV Mark 12:15 keeps the two giving verbs on their Greek 12:14 occurrences', async ({ page }) => {
  await compareWithGreek(page, 'mark', 12)
  const kjvGive = word(page, 'KJV', 12, 15, /^give$/)
  const greekGive = word(page, 'ORIGINAL', 12, 14, /^δῶμεν$/)
  await expect(kjvGive).toHaveCount(2)
  await expect(greekGive).toHaveCount(2)
  await kjvGive.first().click()
  await expect(greekGive.first()).toHaveClass(/bible-word-link-active/)
  await expect(greekGive.last()).not.toHaveClass(/bible-word-link-active/)
  await kjvGive.last().click()
  await expect(greekGive.last()).toHaveClass(/bible-word-link-active/)
  await expect(greekGive.first()).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 12:14', exact: true })).toBeVisible()
})

test('KJV Luke 1:74 grant points to the Greek verb at the end of verse 73', async ({ page }) => {
  await compareWithGreek(page, 'luke', 1)
  await word(page, 'KJV', 1, 74, /^grant$/).click()
  await expect(word(page, 'ORIGINAL', 1, 73, /^δοῦναι$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 1:73', exact: true })).toBeVisible()
})

test('KJV Luke 6:17 healed selects the first healing verb in Greek 6:18', async ({ page }) => {
  await compareWithGreek(page, 'luke', 6)
  await word(page, 'KJV', 6, 17, /^healed$/).click()
  await expect(word(page, 'ORIGINAL', 6, 18, /^ἰαθῆναι$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 6, 18, /^ἐθεραπεύοντο$/)).not.toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 6:18', exact: true })).toBeVisible()
})

test('KJV Luke 11:11 keeps the bread clause unpaired and links both fish occurrences', async ({ page }) => {
  await compareWithGreek(page, 'luke', 11)
  await expect(word(page, 'KJV', 11, 11, /^bread$/)).toHaveAttribute('data-word-paired', 'false')
  await expect(word(page, 'KJV', 11, 11, /^stone$/)).toHaveAttribute('data-word-paired', 'false')
  const fish = word(page, 'KJV', 11, 11, /^fish$/)
  await expect(fish).toHaveCount(2)
  await fish.first().click()
  await expect(word(page, 'ORIGINAL', 11, 11, /^ἰχθύν$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 11, 11, /^ἰχθύος$/)).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Luke 20:42 preserves the two Lord roles and leaves the added connective unpaired', async ({ page }) => {
  await compareWithGreek(page, 'luke', 20)
  const equivalentTitle = word(page, 'KJV', 20, 42, /^Lord$/)
  const speaker = word(page, 'ORIGINAL', 20, 42, /^Κύριος$/)
  const addressee = word(page, 'ORIGINAL', 20, 42, /^Κυρίῳ$/)
  await expect(equivalentTitle).toHaveCount(2)
  await expect(word(page, 'KJV', 20, 42, /^And$/)).toHaveAttribute('data-word-paired', 'false')
  await equivalentTitle.first().click()
  await expect(speaker).toHaveClass(/bible-word-link-active/)
  await expect(addressee).not.toHaveClass(/bible-word-link-active/)
  await equivalentTitle.last().click()
  await expect(addressee).toHaveClass(/bible-word-link-active/)
  await expect(speaker).not.toHaveClass(/bible-word-link-active/)
})

test('KJV Luke 24:46 said selects the actual Greek speech verb in 24:45', async ({ page }) => {
  await compareWithGreek(page, 'luke', 24)
  await word(page, 'KJV', 24, 46, /^said$/).click()
  await expect(word(page, 'ORIGINAL', 24, 45, /^εἶπεν$/)).toHaveClass(/bible-word-link-active/)
  await expect(page.getByRole('button', { name: 'Show Original 24:45', exact: true })).toBeVisible()
  await expect(word(page, 'KJV', 24, 46, /^behoved$/)).toHaveAttribute('data-word-paired', 'false')
})

test('KJV John 8:38 pairs only the seeing verb shared by both witnesses', async ({ page }) => {
  await compareWithGreek(page, 'john', 8)
  const seeing = word(page, 'KJV', 8, 38, /^seen$/)
  await expect(seeing).toHaveCount(2)
  await expect(seeing.last()).toHaveAttribute('data-word-paired', 'false')
  await seeing.first().click()
  await expect(word(page, 'ORIGINAL', 8, 38, /^ἑώρακα$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 8, 38, /^ἠκούσατε$/)).not.toHaveClass(/bible-word-link-active/)
})

test('KJV John 9:35 pairs the title Son without pairing the different name', async ({ page }) => {
  await compareWithGreek(page, 'john', 9)
  await expect(word(page, 'KJV', 9, 35, /^God$/)).toHaveAttribute('data-word-paired', 'false')
  await word(page, 'KJV', 9, 35, /^Son$/).click()
  await expect(word(page, 'ORIGINAL', 9, 35, /^Υἱὸν$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 9, 35, /^ἀνθρώπου$/)).not.toHaveClass(/bible-word-link-active/)
})

test('KJV John 20:25 pairs the first print and leaves the repeated print unpaired', async ({ page }) => {
  await compareWithGreek(page, 'john', 20)
  const prints = word(page, 'KJV', 20, 25, /^print$/)
  await expect(prints).toHaveCount(2)
  await expect(prints.last()).toHaveAttribute('data-word-paired', 'false')
  await prints.first().click()
  await expect(word(page, 'ORIGINAL', 20, 25, /^τύπον$/)).toHaveClass(/bible-word-link-active/)
  await expect(word(page, 'ORIGINAL', 20, 25, /^τόπον$/)).not.toHaveClass(/bible-word-link-active/)
})

test('Revelation 13:1 distinguishes the two seas and keeps the divergent standing predicate unpaired', async ({ page }) => {
  await compareWithGreek(page, 'revelation', 13)
  const seas = word(page, 'KJV', 13, 1, /^sea$/)
  await expect(seas).toHaveCount(2)
  await expect(word(page, 'KJV', 13, 1, /^stood$/)).toHaveAttribute('data-word-paired', 'false')
  await seas.first().click()
  await expect(page.getByRole('button', { name: 'Show Original 12:18', exact: true })).toBeVisible()
  await expect(word(page, 'ORIGINAL', 13, 1, /^θαλάσσης$/)).not.toHaveClass(/bible-word-link-active/)
  await seas.last().click()
  await expect(word(page, 'ORIGINAL', 13, 1, /^θαλάσσης$/)).toHaveClass(/bible-word-link-active/)
})
