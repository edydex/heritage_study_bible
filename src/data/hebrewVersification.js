import { originalVerseLanguage } from './originalLanguages'

function sourceReferences(verse) {
  return (verse?.sourceRefs ?? []).flatMap(reference => {
    const parts = /^(\w+)\.(\d+)\.(\d+)([a-z]?)$/.exec(reference)
    if (!parts) return []
    const [, book, chapter, number, part] = parts
    return [{ book, chapter: Number(chapter), number: Number(number), part }]
  })
}

function referenceRange(first, last = first) {
  const start = `${first.chapter}:${first.number}${first.part || ''}`
  if (first.chapter !== last.chapter) return `${start}–${last.chapter}:${last.number}${last.part || ''}`
  if (first.number !== last.number || first.part !== last.part) return `${start}–${last.number}${last.part || ''}`
  return start
}

function consecutive(source, next) {
  return source.book === next.book && source.chapter === next.chapter && source.number + 1 === next.number
    && !source.part && !next.part
}

function sourceRanges(references) {
  const ranges = []
  for (const reference of references) {
    const previous = ranges.at(-1)
    if (previous && consecutive(previous.last, reference)) previous.last = reference
    else ranges.push({ first: reference, last: reference })
  }
  return ranges.map(({ first, last }) => referenceRange(first, last))
}

export function formatHebrewSourceReference(verse) {
  const references = sourceReferences(verse)
  if (!references.length) return ''
  return `${originalVerseLanguage(verse)} ${references[0].book} ${sourceRanges(references).join(', ')}`
}

function mappingRuns(rows) {
  const runs = []
  for (const row of rows) {
    const previous = runs.at(-1)
    const priorRow = previous?.at(-1)
    const [reference] = row.references
    const prior = priorRow?.references[0]
    const sharedSplit = reference.part && prior?.part && reference.book === prior.book
      && reference.chapter === prior.chapter && reference.number === prior.number
    if (priorRow?.number + 1 === row.number && priorRow.references.length === 1 && row.references.length === 1
      && (consecutive(prior, reference) || sharedSplit)) previous.push(row)
    else runs.push([row])
  }
  return runs
}

function numberingRange(chapter, run, { nameSplit = true } = {}) {
  const english = referenceRange({ chapter, number: run[0].number }, { chapter, number: run.at(-1).number })
  const references = run.flatMap(row => row.references)
  const first = references[0]
  if (first.part) {
    const hebrew = nameSplit ? referenceRange(first, references.at(-1)) : referenceRange({ ...first, part: '' })
    return `English ${english} = Hebrew ${hebrew}${nameSplit ? ' (split)' : ''}`
  }
  const hebrew = sourceRanges(references).join(', ')
  return `English ${english} = Hebrew ${hebrew}${run.length === 1 && references.length > 1 ? ' (merged)' : ''}`
}

export function hebrewChapterNumbering(chapter, bookName) {
  const chapterNumber = chapter?.number
  const rows = (chapter?.verses ?? []).filter(verse => verse.number > 0).flatMap(verse => {
    const references = sourceReferences(verse)
    if (!references.length) return []
    const [reference] = references
    const offset = references.length === 1 && !reference.part
      ? `${reference.chapter - chapterNumber}:${reference.number - verse.number}` : null
    return [{ number: verse.number, references, offset }]
  })
  const offsets = new Map()
  for (const { offset } of rows) {
    if (offset !== null) offsets.set(offset, (offsets.get(offset) ?? 0) + 1)
  }
  const usualOffset = [...offsets].sort((a, b) => b[1] - a[1])[0]?.[0]
  const exceptionalVerses = new Set(rows.filter(row => row.offset === null || row.offset !== usualOffset).map(row => row.number))
  const runs = mappingRuns(rows)
  const differences = runs.filter(run => run[0].offset !== '0:0')
  const ranges = differences.map(run => numberingRange(chapterNumber, run))
  let summary = ranges.join(' · ')
  let splitDetail = ''

  const titleVerses = sourceReferences(chapter?.superscription).length
  const titleOffset = `0:${titleVerses}`
  if (bookName === 'Psalms' && (titleVerses === 1 || titleVerses === 2)) {
    const amount = titleVerses === 1 ? 'one' : 'two'
    const titleReason = `Hebrew editions count the title as a verse, so their numbers are ${amount} higher`
    if (rows.length && rows.every(row => row.offset === titleOffset)) {
      summary = `Verse numbers follow English Bibles. Hebrew editions count the title as a verse, so their numbers here are ${amount} higher.`
    } else if (runs.length === 2 && runs[0][0].offset === titleOffset && runs[1][0].references[0].part
      && runs[1].length > 1) {
      const [english, hebrew] = numberingRange(chapterNumber, runs[1], { nameSplit: false }).split(' = ')
      summary = `${titleReason} until ${english}, which is ${hebrew}.`
      splitDetail = numberingRange(chapterNumber, runs[1])
    }
  }
  return { summary, ranges, splitDetail, exceptionalVerses }
}

export function showHebrewVerseNotes(verse, numbering) {
  return Boolean(verse && (verse.languages?.includes('arc') || verse.variants?.length
    || numbering?.exceptionalVerses.has(verse.number)))
}
