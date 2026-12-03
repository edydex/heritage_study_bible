import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const reviewedPath = fileURLToPath(new URL('./original-languages/hebrew-variants.json', import.meta.url))
const notedPath = fileURLToPath(new URL('./original-languages/hebrew-variants-noted.json', import.meta.url))
const moduleName = 'virtual:reader-hebrew-variants'
const resolvedName = '\0' + moduleName
const displayLicenses = new Set(['CC BY-NC 4.0', 'CC BY-SA 4.0'])

export function readerVariantData(reviewed, noted) {
  return {
    sources: reviewed.sources,
    variants: reviewed.variants.map(record => {
      const excluded = record.readings.filter(reading => reading.text && !displayLicenses.has(reading.license))
      const displayNote = note => excluded.reduce((text, reading) =>
        text?.replaceAll(reading.text, () => reading.gloss || 'the alternate wording'), note)
      return {
        ...record,
        note: displayNote(record.note),
        witnessChecks: record.witnessChecks?.map(check => ({ ...check, note: displayNote(check.note) })),
        readings: record.readings.map(reading => {
          // The authoring file serves as a research record. Publish only quotations
          // with a display licence and substitute a gloss for a cross-quotation.
          if (!excluded.includes(reading)) return { ...reading, textNote: displayNote(reading.textNote) }
          return {
            witness: reading.witness,
            sigla: reading.sigla,
            text: null,
            gloss: reading.gloss,
            edition: reading.edition,
            sources: reading.sources,
            afterWordId: reading.afterWordId,
            beforeWordId: reading.beforeWordId,
            textNote: 'The transcription is unavailable for display under its source terms.',
          }
        }),
      }
    }),
    noted: noted.verses,
  }
}

export function readerHebrewVariants() {
  return {
    name: 'reader-hebrew-variants',
    resolveId(id) {
      if (id === moduleName) return resolvedName
    },
    load(id) {
      if (id !== resolvedName) return
      this.addWatchFile(reviewedPath)
      this.addWatchFile(notedPath)
      const data = readerVariantData(JSON.parse(readFileSync(reviewedPath, 'utf8')), JSON.parse(readFileSync(notedPath, 'utf8')))
      return 'export default ' + JSON.stringify(data)
    },
  }
}
