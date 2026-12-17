#!/usr/bin/env node
// Check that AudioBiblia's streamed BES chapter files still match the catalog:
// each must answer with the recorded byte size. Sends one header request per
// chapter, one at a time. A changed size means the recording may have changed
// and its verse timings need checking (see docs/BIBLE-AUDIO.md).
//
//   node scripts/bible-audio/check-bes-sources.mjs [--limit 20]
import { readFile } from 'node:fs/promises'

const catalog = JSON.parse(await readFile(new URL('../../src/data/besAudio.json', import.meta.url), 'utf8'))
const limitIndex = process.argv.indexOf('--limit')
const limit = limitIndex > 0 ? Number(process.argv[limitIndex + 1]) : Infinity
const files = catalog.books.flatMap(book => book.chapters.map(([bytes], index) => ({
  name: `${book.code}${String(index + 1).padStart(book.code === 'PSA' ? 3 : 2, '0')}.mp3`, bytes,
}))).slice(0, limit)

const problems = []
for (const file of files) {
  const response = await fetch(`${catalog.baseUrl}${file.name}`, { method: 'HEAD' }).catch(error => ({ ok: false, status: error.message }))
  const bytes = Number(response.headers?.get('content-length'))
  if (!response.ok) problems.push(`${file.name}: ${response.status}`)
  else if (bytes !== file.bytes) problems.push(`${file.name}: ${bytes} bytes, catalog has ${file.bytes}`)
}
console.log(problems.length ? problems.join('\n') : `All ${files.length} files match.`)
process.exitCode = problems.length ? 1 : 0
