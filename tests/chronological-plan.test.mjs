import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  getFirstIncompleteItem,
  getReadingItems,
  isPlanDayComplete,
  markPlanItemComplete,
  markThroughPlanDay,
  setPlanDayComplete,
} from '../src/services/readingPlanProgress.js'

const planUrl = new URL('../public/data/reading-plans/chronological-bible.json', import.meta.url)

async function loadPlan() {
  return JSON.parse(await readFile(planUrl, 'utf8'))
}

test('the Apocrypha table sits between Malachi and Matthew without affecting day completion', async () => {
  const plan = await loadPlan()
  const afterMalachi = plan.readings.findIndex(reading => reading.passages.includes('Malachi 1-4')) + 1
  const lastOldTestamentItem = getReadingItems(plan.readings[afterMalachi - 1]).at(-1)
  const firstNewTestamentDay = plan.readings[afterMalachi]
  const [note, orderNote, matthewNote, firstChapter] = getReadingItems(firstNewTestamentDay)

  assert.equal(lastOldTestamentItem.label, 'Malachi 4')
  assert.equal(firstNewTestamentDay.day, 287)
  assert.equal(note.id, 'note-between-the-testaments')
  assert.equal(note.toolId, 'apocrypha')
  assert.equal(note.table.rows.length, 2)
  assert.equal(orderNote.id, 'note-new-testament-writing-order')
  assert.equal(matthewNote.id, 'note-matthew-opens-new-testament')
  assert.equal(firstChapter.label, 'Matthew 1')
  assert.equal(plan.totalDays, 365)
  assert.equal(plan.totalChapters, 1189)

  assert.equal(getFirstIncompleteItem(firstNewTestamentDay, {}).id, note.id)
  const progress = setPlanDayComplete({}, firstNewTestamentDay)
  assert.ok(isPlanDayComplete(progress, firstNewTestamentDay))
  assert.equal(getFirstIncompleteItem(firstNewTestamentDay, progress), null)
  assert.deepEqual(progress.completedItems[287], ['note-new-testament-writing-order', 'note-matthew-opens-new-testament', 'chapter-matthew-1', 'chapter-matthew-2', 'chapter-matthew-3'])
  assert.deepEqual(markThroughPlanDay({}, plan, 287).completedItems[287], progress.completedItems[287])

  const noteRead = markPlanItemComplete({}, firstNewTestamentDay, note.id)
  assert.deepEqual(markThroughPlanDay(noteRead, plan, 287).completedItems[287], [note.id, ...progress.completedItems[287]])
  assert.deepEqual(setPlanDayComplete(noteRead, firstNewTestamentDay, false).completedItems[287], [note.id])
})

test('the New Testament is read one whole book at a time, in the order the books were likely written', async () => {
  const plan = await loadPlan()
  const chapters = plan.readings.slice(286).flatMap(reading => getReadingItems(reading)).filter(item => item.id.startsWith('chapter-'))
  const books = chapters.map(item => item.label.replace(/ \d+$/, ''))
  const order = books.filter((book, index) => book !== books[index - 1])
  assert.deepEqual(order, [
    'Matthew', 'James', 'Galatians', '1 Thessalonians', '2 Thessalonians', '1 Corinthians', '2 Corinthians', 'Romans',
    'Mark', 'Colossians', 'Philemon', 'Ephesians', 'Philippians', '1 Timothy', 'Titus', '1 Peter', '2 Timothy',
    '2 Peter', 'Jude', 'Hebrews', 'Luke', 'Acts', 'John', '1 John', '2 John', '3 John', 'Revelation',
  ])
  // Each book's chapters run in order, and no day mixes the testaments.
  for (const book of order) {
    const numbers = chapters.filter(item => item.label.replace(/ \d+$/, '') === book).map(item => Number(item.label.match(/\d+$/)[0]))
    assert.deepEqual(numbers, Array.from({ length: numbers.length }, (_, index) => index + 1), book)
  }
  assert.ok(plan.readings.slice(0, 286).every(reading => reading.periods.every(period => period !== 'new_testament')))
  assert.ok(plan.readings.slice(286).every(reading => reading.periods.includes('new_testament')))
  const table = getReadingItems(plan.readings[286]).find(item => item.id === 'note-new-testament-writing-order').table
  assert.equal(table.rows.length, 18)
  // Each New Testament note sits right before the book it introduces, and
  // every one of its sources resolves to a cited work with a link.
  const items = plan.readings.slice(286).flatMap(reading => getReadingItems(reading))
  const after = id => items[items.findIndex(item => item.id === `note-${id}`) + 1]?.label
  assert.equal(after('james-early-letter'), 'James 1')
  assert.equal(after('galatians-first-journey'), 'Galatians 1')
  assert.equal(after('thessalonians-second-journey'), '1 Thessalonians 1')
  assert.equal(after('corinthians-romans-third-journey'), '1 Corinthians 1')
  assert.equal(after('mark-and-peter'), 'Mark 1')
  assert.equal(after('prison-letters-order'), 'Colossians 1')
  assert.equal(after('after-acts-timothy-titus'), '1 Timothy 1')
  assert.equal(after('second-timothy-last-letter'), '2 Timothy 1')
  assert.equal(after('second-peter-and-jude'), '2 Peter 1')
  assert.equal(after('hebrews-before-70'), 'Hebrews 1')
  assert.equal(after('acts-story-behind-letters'), 'Acts 1')
  assert.equal(after('john-in-ephesus'), 'John 1')
  assert.equal(after('revelation-patmos'), 'Revelation 1')
  for (const note of items.filter(item => item.type !== 'chapter' && item.sourceLinks)) {
    assert.equal(note.sourceLinks.length, note.sources.length, note.id)
    for (const link of note.sourceLinks) assert.equal(new URL(link.url).protocol, 'https:', `${note.id} ${link.id}`)
  }
})

test('Egypt historical comparisons retain unknown dates and resolve their Scripture and historical sources', async () => {
  const plan = await loadPlan()
  const day = plan.readings.find(reading => reading.day === 250)
  const note = day.items.find(item => item.id === 'ezekiel-egypt-oracles')
  assert.ok(note, 'the optional comparison should be discoverable beside the Egypt readings')
  assert.deepEqual(day.passages, ['Ezekiel 29-31'])
  const context = note.prophecyContext
  assert.equal(context.entries.find(entry => entry.id === 'egypt-forty-years').eventDate, null)
  assert.equal(note.timeline.perspective, 'historical-situation')
  assert.doesNotMatch(JSON.stringify(note.timeline), /568|567|525/,
    'proposed fulfillment dates must not become dates on the oracle-setting timeline')
  const sources = new Map(context.sources.map(source => [source.id, source]))
  assert.equal(sources.size, context.sources.length)
  for (const entry of context.entries) {
    for (const id of entry.sourceIds) {
      assert.ok(sources.has(id), `missing citation ${id}`)
      assert.equal(new URL(sources.get(id).url).protocol, 'https:')
    }
    for (const ref of [...entry.passages, ...entry.contextPassages]) {
      const slug = ref.book.toLowerCase().replaceAll(' ', '-')
      const book = JSON.parse(await readFile(new URL(`../public/data/translations/BSB/${slug}.json`, import.meta.url), 'utf8'))
      const chapter = book.chapters.find(chapter => chapter.number === ref.chapter)
      assert.ok(chapter?.verses.some(verse => verse.number === ref.verse), `invalid link ${ref.label}`)
    }
  }
})

function flattenedItems(plan) {
  return plan.readings.flatMap(reading => reading.items.map(item => ({
    ...item,
    day: reading.day,
  })))
}

function passageCovers(passage, book, chapter) {
  const match = String(passage || '').match(/^(.+?)\s+(\d+)(?:-(\d+))?$/)
  if (!match || match[1] !== book) return false
  const start = Number(match[2])
  const end = Number(match[3] || match[2])
  return chapter >= start && chapter <= end
}

function chapterPosition(items, book, chapter) {
  return items.findIndex(item => item.type === 'passage' && passageCovers(item.passage, book, chapter))
}

function expandBookChapters(plan, book) {
  return plan.readings.flatMap(reading => reading.passages.flatMap(passage => {
    const match = passage.match(/^(.+?)\s+(\d+)(?:-(\d+))?$/)
    if (!match || match[1] !== book) return []
    const start = Number(match[2])
    const end = Number(match[3] || match[2])
    return Array.from({ length: end - start + 1 }, (_, index) => start + index)
  }))
}

test('late-Judah history frames Jeremiah without over-fragmenting it', async () => {
  const plan = await loadPlan()
  const items = flattenedItems(plan)
  const position = (book, chapter) => chapterPosition(items, book, chapter)

  assert.equal(plan.revision, '2026-12-nt-writing-order')
  assert.ok(position('2 Kings', 22) < position('Jeremiah', 1))
  assert.ok(position('2 Chronicles', 35) < position('Jeremiah', 1))
  assert.ok(position('Jeremiah', 20) < position('2 Kings', 24))
  assert.ok(position('2 Kings', 24) < position('Jeremiah', 21))
  assert.ok(position('2 Kings', 25) < position('2 Chronicles', 36))
  assert.ok(position('2 Chronicles', 36) < position('Jeremiah', 39))

  const expectedJeremiahOrder = [
    ...Array.from({ length: 38 }, (_, index) => index + 1),
    ...Array.from({ length: 7 }, (_, index) => index + 45),
    39,
    52,
    ...Array.from({ length: 5 }, (_, index) => index + 40),
  ]
  assert.deepEqual(expandBookChapters(plan, 'Jeremiah'), expectedJeremiahOrder)
})

test('late-Judah reading notes name reigns and their Kings and Chronicles anchors', async () => {
  const plan = await loadPlan()
  const notes = new Map(flattenedItems(plan)
    .filter(item => item.type === 'note')
    .map(item => [item.id, item]))

  const expectedNotes = [
    'jeremiah-era-band-compromise',
    'jeremiah-last-kings-survey',
    'jeremiah-jehoiakim-fourth-year',
    'jeremiah-zedekiah-first-exiles',
    'jeremiah-consolation-siege-flashback',
    'jeremiah-zedekiah-siege-anchors',
    'jeremiah-appendix-oracles',
    'late-judah-fall-history-first',
    'jeremiah-fall-and-aftermath',
    'jeremiah-historical-appendix',
  ]

  for (const id of expectedNotes) {
    const contextNote = notes.get(id)
    assert.ok(contextNote, `missing generated note ${id}`)
    assert.ok(
      contextNote.sources.includes('late_judah_biblical_timeline'),
      `${id} should cite the primary late-Judah timeline source`
    )
    assert.ok(contextNote.timeline, `${id} should include a visual timeline aid`)
    if (contextNote.timeline.presentation === 'situational') {
      assert.ok(contextNote.timeline.phases.length > 0, `${id} should include situation phases`)
      assert.ok(contextNote.timeline.passages.length > 0, `${id} should include passage bars`)
    } else {
      assert.ok(contextNote.timeline.contexts.length > 0, `${id} should include timeline context bars`)
      assert.match(
        contextNote.timeline.caption,
        /setting|period|narrated|year notices|endpoints/i,
        `${id} should explain what its bars mean`
      )
    }
  }

  const royalSurvey = notes.get('jeremiah-last-kings-survey').text
  assert.match(royalSurvey, /Zedekiah/)
  assert.match(royalSurvey, /Jehoiakim/)
  assert.match(royalSurvey, /Jehoiachin/)
  assert.match(royalSurvey, /2 Kings 23:31-24:20/)
  assert.match(royalSurvey, /2 Chronicles 36:1-13/)

  const mixedBand = notes.get('jeremiah-consolation-siege-flashback').text
  assert.match(mixedBand, /Zedekiah/)
  assert.match(mixedBand, /Jehoiakim/)
  assert.match(mixedBand, /2 Kings 24/)
  assert.match(mixedBand, /2 Chronicles 36:4-13/)
})

test('the generated plan covers all 365 days and 1,189 chapters exactly once', async () => {
  const plan = await loadPlan()
  const seen = new Map()

  assert.equal(plan.totalDays, 365)
  assert.equal(plan.totalChapters, 1189)
  assert.equal(plan.readings.length, 365)
  assert.deepEqual(plan.readings.map(reading => reading.day), Array.from({ length: 365 }, (_, index) => index + 1))
  assert.ok(plan.methodology.some(line => /event-first historical situation track/.test(line)))

  for (const reading of plan.readings) {
    for (const passage of reading.passages) {
      const match = passage.match(/^(.+?)\s+(\d+)(?:-(\d+))?$/)
      assert.ok(match, `unsupported generated passage ${passage}`)
      const start = Number(match[2])
      const end = Number(match[3] || match[2])
      for (let chapter = start; chapter <= end; chapter += 1) {
        const reference = `${match[1]} ${chapter}`
        assert.equal(seen.has(reference), false, `${reference} repeats on days ${seen.get(reference)} and ${reading.day}`)
        seen.set(reference, reading.day)
      }
    }
  }

  assert.equal(seen.size, 1189)
})

test('every timeline aid uses a valid event-first situation track', async () => {
  const plan = await loadPlan()
  const timelineNotes = flattenedItems(plan).filter(item => item.type === 'note' && item.timeline)

  assert.equal(timelineNotes.length, 35)

  for (const note of timelineNotes) {
    const { timeline } = note
    assert.equal(timeline.presentation, 'situational', `${note.id} should use an event-first track`)
    assert.equal(timeline.perspective, 'historical-situation')
    assert.ok(Array.isArray(timeline.phases) && timeline.phases.length > 0)
    assert.ok(Array.isArray(timeline.passages) && timeline.passages.length > 0)
    assert.equal('startYear' in timeline, false, `${note.id} should not use a year master bar`)
    assert.equal('endYear' in timeline, false, `${note.id} should not use a year master bar`)

    const phaseIds = new Set(timeline.phases.map(phase => phase.id))
    assert.equal(phaseIds.size, timeline.phases.length, `${note.id} needs unique situation phases`)
    for (const phase of timeline.phases) {
      if (!phase.anchor) continue
      assert.match(phase.anchor.dateLabel, /\d/, `${note.id}/${phase.label} needs a dated anchor label`)
      assert.ok(phase.anchor.summary.length <= 160, `${note.id}/${phase.label} anchor context should stay short`)
      assert.doesNotMatch(phase.anchor.summary, /\n/, `${note.id}/${phase.label} anchor context should be one sentence`)
      assert.match(phase.anchor.summary, /[.!?]$/, `${note.id}/${phase.label} anchor context should be a complete sentence`)
      assert.equal((phase.anchor.summary.match(/[.!?]/g) || []).length, 1, `${note.id}/${phase.label} anchor context should be one sentence`)
    }
    for (const passage of timeline.passages) {
      assert.match(passage.label, /\d/, `${note.id} should label passage bars with references`)
      assert.ok(phaseIds.has(passage.start), `${note.id}/${passage.label} has an unknown start phase`)
      assert.ok(phaseIds.has(passage.end), `${note.id}/${passage.label} has an unknown end phase`)
      assert.equal('dateLabel' in passage, false, `${note.id}/${passage.label} should not repeat dates inline`)
    }
  }
})

test('every passage maps to a contiguous portion of its situation track', async () => {
  const plan = await loadPlan()
  const timelineNotes = flattenedItems(plan).filter(item => item.type === 'note' && item.timeline)

  for (const note of timelineNotes) {
    const phaseIds = note.timeline.phases.map(phase => phase.id)
    for (const passage of note.timeline.passages) {
      assert.ok(
        phaseIds.indexOf(passage.start) <= phaseIds.indexOf(passage.end),
        `${note.id}/${passage.label} should run forward through the situation`
      )
    }
  }
})

test('the fall note uses one situational siege track for Jeremiah, Ezekiel, Kings, and Chronicles', async () => {
  const plan = await loadPlan()
  const note = flattenedItems(plan).find(item => item.id === 'jeremiah-fall-and-aftermath')

  assert.ok(note)
  assert.match(note.title, /Ezekiel, Kings, and Chronicles/)
  assert.equal(note.timeline.presentation, 'situational')
  assert.equal(note.timeline.heading, 'Babylon’s siege and its aftermath')
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Siege', 'Fall', 'Gedaliah', 'Flight', 'Egypt']
  )
  assert.deepEqual(
    note.timeline.passages.map(passage => passage.label),
    ['Jer 39–41', 'Jer 42–44', '2 Kin 25:1–26', '2 Chr 36:17–21', 'Ezek 24', 'Ezek 33:21']
  )
  assert.deepEqual(
    note.timeline.passages.find(passage => passage.label === 'Jer 39–41'),
    {
      label: 'Jer 39–41',
      source: 'jeremiah',
      start: 'fall',
      end: 'gedaliah',
    }
  )
  assert.equal(note.timeline.phases.every(phase => phase.anchor), true)
  assert.equal(
    note.timeline.phases.find(phase => phase.id === 'flight').anchor.dateLabel,
    'After 586 BC (est.)'
  )
})

test('Jeremiah 52 is explicitly retrospective and sits beside Jeremiah 39', async () => {
  const plan = await loadPlan()
  const items = flattenedItems(plan)
  const note = items.find(item => item.id === 'jeremiah-historical-appendix')

  assert.ok(note)
  assert.match(note.title, /beside Jeremiah 39.*retrospective appendix/i)
  assert.match(note.text, /not a second capture of Jerusalem/i)
  assert.ok(chapterPosition(items, 'Jeremiah', 39) < chapterPosition(items, 'Jeremiah', 52))
  assert.ok(chapterPosition(items, 'Jeremiah', 52) < chapterPosition(items, 'Jeremiah', 40))
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Zedekiah', 'Final siege', 'Fall / deportation', 'Escape to Egypt', 'Jehoiachin freed']
  )
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.anchor.dateLabel),
    ['597–586 BC (est.)', '588–586 BC (est.)', '586 BC (est.)', 'After 586 BC (est.)', '561 BC (est.)']
  )
})

test('Lamentations sits with Jerusalem’s fall without claiming an Egyptian composition', async () => {
  const plan = await loadPlan()
  const items = flattenedItems(plan)
  const note = items.find(item => item.id === 'lamentations-after-jerusalem-falls')

  assert.ok(note)
  assert.equal(note.title, 'Lamentations beside Jerusalem’s fall')
  assert.match(note.text, /does not name its author or place of composition/i)
  assert.match(note.text, /personified Jerusalem, an individual sufferer, and the surviving community/i)
  assert.match(note.text, /historical setting, not where Jeremiah wrote them/i)
  assert.ok(note.sources.includes('lamentations_esv_study_bible'))
  assert.ok(chapterPosition(items, 'Jeremiah', 52) < chapterPosition(items, 'Lamentations', 1))
  assert.ok(chapterPosition(items, 'Lamentations', 5) < chapterPosition(items, 'Jeremiah', 40))
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Jerusalem falls', 'City in ruins', 'Communal mourning', 'Restoration sought', 'Flight to Egypt']
  )
  assert.deepEqual(
    note.timeline.passages.map(passage => passage.label),
    ['Lam 1–2', 'Lam 3', 'Lam 4', 'Lam 5', '2 Kin 25:1–21', 'Jer 39; 52:1–30', 'Jer 40–44', 'Ezek 33:21']
  )
  assert.deepEqual(
    note.timeline.passages.find(passage => passage.label === 'Jer 40–44'),
    {
      label: 'Jer 40–44',
      source: 'jeremiah',
      start: 'ruins',
      end: 'flight',
    }
  )
  assert.equal(note.timeline.phases.every(phase => phase.anchor), true)
})

test('Daniel’s early-exile note dates its anchors and distinguishes the later exile', async () => {
  const plan = await loadPlan()
  const note = flattenedItems(plan).find(item => item.id === 'daniel-early-babylonian-exile')

  assert.ok(note)
  assert.equal(note.timeline.phases.every(phase => phase.anchor), true)
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Jehoiakim', 'Babylon triumphs', 'Daniel taken', 'Court training', 'Jehoiachin exiled', 'Ezekiel called']
  )
  assert.deepEqual(
    note.timeline.passages.map(passage => passage.label),
    ['Dan 1', 'Dan 2', 'Jer 25:1; 46:2', '2 Kin 24:1–17', '2 Chr 36:5–10', 'Jer 24:1', 'Ezek 1:1–3']
  )
  assert.deepEqual(
    note.timeline.passages.find(passage => passage.label === 'Dan 2'),
    {
      label: 'Dan 2',
      source: 'prophet',
      start: 'training',
      end: 'training',
    }
  )
  assert.equal(
    note.timeline.phases.find(phase => phase.id === 'babylon').anchor.dateLabel,
    '605 BC (est.)'
  )
  assert.match(note.text, /should not be confused with Daniel's earlier removal/i)
})

test('Days 248 and 249 retain Ezekiel in their immediate historical context', async () => {
  const plan = await loadPlan()
  const readings = new Map(plan.readings.map(reading => [reading.day, reading]))
  const day248 = readings.get(248)
  const day249 = readings.get(249)
  const danielNote = day248.items.find(item => item.id === 'daniel-early-babylonian-exile')
  const siegeNote = day249.items.find(item => item.id === 'jeremiah-zedekiah-siege-anchors')

  assert.deepEqual(day248.passages, ['Daniel 1-2'])
  assert.ok(danielNote.timeline.passages.some(passage => passage.label === 'Ezek 1:1–3'))
  assert.match(danielNote.text, /Ezekiel's dated call.*593 BC/i)

  assert.deepEqual(day249.passages, ['Jeremiah 37-38', 'Ezekiel 24'])
  assert.match(siegeNote.title, /Jeremiah 37-38 and Ezekiel 24/i)
  assert.ok(siegeNote.timeline.passages.some(passage => passage.label === 'Ezek 24'))
  assert.equal(siegeNote.timeline.phases.every(phase => phase.anchor), true)
  assert.match(siegeNote.text, /same year, month, and day as 2 Kings 25:1/i)
})

test('Ezekiel’s dated ministry is interwoven with Jeremiah before and through Jerusalem’s fall', async () => {
  const plan = await loadPlan()
  const items = flattenedItems(plan)
  const note = items.find(item => item.id === 'ezekiel-dated-exile-visions')

  assert.ok(note)
  assert.equal(note.title, 'Jeremiah in Judah, Ezekiel among the exiles')
  assert.match(note.text, /fifth year of Jehoiachin’s exile/i)
  assert.match(note.text, /while Zedekiah still rules Jerusalem and Jeremiah is still preaching there/i)
  assert.match(note.text, /Ezekiel 29:17 is a later dated addition/i)
  assert.ok(note.sources.includes('ezekiel_esv_global_study_bible'))

  assert.ok(chapterPosition(items, 'Jeremiah', 29) < chapterPosition(items, 'Ezekiel', 1))
  assert.ok(chapterPosition(items, 'Ezekiel', 7) < chapterPosition(items, 'Jeremiah', 30))
  assert.ok(chapterPosition(items, 'Jeremiah', 36) < chapterPosition(items, 'Ezekiel', 8))
  assert.ok(chapterPosition(items, 'Ezekiel', 23) < chapterPosition(items, 'Jeremiah', 37))
  assert.ok(chapterPosition(items, 'Jeremiah', 38) < chapterPosition(items, 'Ezekiel', 24))
  assert.ok(chapterPosition(items, 'Ezekiel', 31) < chapterPosition(items, '2 Kings', 25))
  assert.ok(chapterPosition(items, 'Jeremiah', 44) < chapterPosition(items, 'Ezekiel', 25))

  assert.deepEqual(
    expandBookChapters(plan, 'Ezekiel'),
    [
      ...Array.from({ length: 24 }, (_, index) => index + 1),
      29, 30, 31,
      25, 26, 27, 28,
      ...Array.from({ length: 17 }, (_, index) => index + 32),
    ]
  )
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Jehoiachin exiled', 'Ezekiel called', 'Parallel warnings', 'Final siege', 'Fall / news', 'Restoration visions']
  )
  assert.equal(note.timeline.phases.every(phase => phase.anchor), true)
  for (const label of ['Jer 27–36', 'Ezek 1–7', 'Jer 37–39', 'Ezek 24; 29–31', '2 Kin 24:10–25:21', '2 Chr 36:9–21']) {
    assert.ok(note.timeline.passages.some(passage => passage.label === label), `missing Ezekiel context row ${label}`)
  }
})

test('the exile-Psalms aid retains Jeremiah, Ezekiel, Kings, and Chronicles as historical context', async () => {
  const plan = await loadPlan()
  const note = flattenedItems(plan).find(item => item.id === 'exilic-psalm-laments')

  assert.ok(note)
  assert.ok(note.sources.includes('late_judah_biblical_timeline'))
  assert.match(note.text, /Jeremiah, Ezekiel, Kings, and Chronicles visible/i)
  assert.deepEqual(
    note.timeline.phases.map(phase => phase.label),
    ['Jerusalem destroyed', 'Survivors displaced', 'Lament in exile', 'Hope for return', 'Return begins']
  )
  assert.equal(note.timeline.phases.every(phase => phase.anchor), true)
  for (const label of ['2 Kin 25', '2 Chr 36:17–23', 'Jer 39–44; 52', 'Ezek 33–37']) {
    assert.ok(note.timeline.passages.some(passage => passage.label === label), `missing exile-Psalms context row ${label}`)
  }
})

test('other clear parallel notes also expose their historical accounts in the chart', async () => {
  const plan = await loadPlan()
  const notes = new Map(flattenedItems(plan)
    .filter(item => item.type === 'note' && item.timeline)
    .map(item => [
      item.id,
      (item.timeline.passages || item.timeline.contexts || []).map(row => row.label),
    ]))

  const expectedRows = {
    'jonah-jeroboam-ii': ['2 Kin 14:23–25', 'Jon 1–4'],
    'isaiah-hezekiah-assyrian-crisis': ['Isa 36–39', '2 Kin 18:13–20:19', '2 Chr 32'],
    'josiah-context-before-jeremiah': ['2 Kin 22–23', '2 Chr 34–35'],
    'jeremiah-zedekiah-first-exiles': ['Jer 27–29', 'Ezek 1–23'],
    'jeremiah-consolation-siege-flashback': ['Jer 30–31', 'Ezek 1–23'],
    'daniel-early-babylonian-exile': ['Dan 1', 'Ezek 1:1–3'],
    'jeremiah-zedekiah-siege-anchors': ['Jer 37–38', 'Ezek 24', '2 Kin 25:1–7', '2 Chr 36:17–20'],
    'jeremiah-appendix-oracles': ['Jer 45–46', 'Ezek 25–32'],
    'late-judah-fall-history-first': ['Jer 39–43', 'Ezek 24', 'Ezek 33:21'],
    'jeremiah-fall-and-aftermath': ['Jer 39–41', 'Ezek 24', 'Ezek 33:21'],
    'jeremiah-historical-appendix': ['Jer 52:1–30', 'Ezek 24', 'Ezek 33:21', '2 Kin 24:18–25:21', '2 Chr 36:11–21'],
    'lamentations-after-jerusalem-falls': ['Lam 1–2', 'Ezek 33:21'],
    'exilic-psalm-laments': ['2 Kin 25', '2 Chr 36:17–23', 'Jer 39–44; 52', 'Ezek 33–37'],
    'ezekiel-dated-exile-visions': ['Jer 27–36', 'Ezek 1–7', '2 Kin 24:10–25:21', '2 Chr 36:9–21'],
  }

  for (const [noteId, labels] of Object.entries(expectedRows)) {
    assert.ok(notes.has(noteId), `missing ${noteId}`)
    for (const label of labels) {
      assert.ok(notes.get(noteId).includes(label), `${noteId} should chart ${label}`)
    }
  }
})
