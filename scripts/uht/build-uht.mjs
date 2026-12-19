#!/usr/bin/env node
// Builds the Ukrainian Heritage Translation (UHT) from UKRK and its revisions.
//
//   node scripts/uht/build-uht.mjs          # write the files
//   node scripts/uht/build-uht.mjs --check  # fail if they are stale
//
// UKRK stays exactly as published. UHT is UKRK with scripts/uht/revisions.mjs
// applied in order, written to public/data/translations/UHT.json with:
//   alignment         per verse, how UHT lines up with UKRK (src/utils/
//                     textAlignment.js). UKRK's word links, layout and verse
//                     numbers are carried through it; saved highlights are
//                     kept in UKRK's offsets, so they survive every revision.
//   displayAlignment  the same for the Psalm rows the reader shows: a title
//                     as row 0, and verse 1 without the title.
//   textAdditions, disputedPassageMarks, psalmTitles
//                     UKRK's [[ ]] marks and Psalm titles, in UHT's text.
// src/data/uhtRevisionCounts.json gives the revision history its counts.
import '../lib/appModules.mjs'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const { revisions } = await import('./revisions.mjs')
const { buildUht } = await import('./build-core.mjs')

const read = path => readFileSync(join(root, path))
const ukrkBytes = read('public/data/translations/UKRK.json')
const uht = buildUht({
  ukrk: JSON.parse(ukrkBytes),
  additions: JSON.parse(read('src/data/ukrkTextAdditions.json')),
  marks: JSON.parse(read('src/data/disputedPassageMarks.json')).UKRK || {},
  titles: JSON.parse(read('src/data/psalm-superscriptions-localized.json')).UKRK || {},
  revisions,
  base: { id: 'UKRK', sha256: createHash('sha256').update(ukrkBytes).digest('hex') },
})
const revisionCounts = uht.revisions
const alignment = uht.alignment

const outputs = [
  ['public/data/translations/UHT.json', JSON.stringify(uht)],
  ['src/data/uhtRevisionCounts.json', JSON.stringify(revisionCounts, null, 2) + '\n'],
]
if (process.argv.includes('--check')) {
  const stale = outputs.filter(([path, content]) => {
    try { return read(path).toString('utf8') !== content } catch { return true }
  }).map(([path]) => path)
  if (stale.length) {
    console.error(`Stale UHT build: ${stale.join(', ')}. Run node scripts/uht/build-uht.mjs`)
    process.exit(1)
  }
  console.log('UHT build is current.')
} else {
  for (const [path, content] of outputs) writeFileSync(join(root, path), content)
  console.log(`UHT revision ${uht.revision}: ${Object.keys(alignment).length} verses with moved offsets; ${JSON.stringify(revisionCounts)}`)
}
