import { useId, useState } from 'react'
import { WITNESS_TERMS } from '../utils/bsbFootnoteText'

/** Hebrew (Q, S, Masoretic) reads right to left; Greek (G) left to right. */
export function WitnessText({ witness, children }) {
  const greek = witness === 'G'
  return <bdi lang={greek ? 'grc' : 'he'} dir={greek ? 'ltr' : 'rtl'}>{children}</bdi>
}

export function readingText(reading) {
  return reading?.dataset?.transcription || reading?.text
}

/** Text that may be shown: not withheld by its source terms. */
export function displayableReadingText(reading) {
  if (!reading?.text || /not for bundling/i.test(reading.license || '')) return null
  return readingText(reading)
}

/**
 * A witness name that opens a one-line explanation in place. A button, so it
 * works by tap, click and keyboard alike; nothing depends on hover.
 */
export function WitnessTerm({ term, children }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const info = WITNESS_TERMS[term]
  if (!info) return children
  return <>
    <button type="button" data-witness-term={term} aria-expanded={open} aria-controls={id}
      title={open ? 'Hide the explanation' : 'Show what this means'}
      className="inline rounded-sm px-0 underline decoration-dotted decoration-1 underline-offset-2 hover:decoration-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 aria-expanded:bg-blue-50 dark:aria-expanded:bg-blue-950"
      onClick={event => { event.stopPropagation(); setOpen(value => !value) }}>
      {children}
    </button>
    {/* Inline, right after the name, so the sentence around it keeps its shape. */}
    <span id={id} role="note" hidden={!open} data-witness-explanation={term}
      className="mx-1 rounded bg-blue-50 px-1.5 py-0.5 text-xs font-normal not-italic text-gray-800 [box-decoration-break:clone] dark:bg-blue-950/70 dark:text-gray-100">
      {info.explanation}
    </span>
  </>
}
