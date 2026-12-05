import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { addNativeBackListener, NATIVE_READER_TARGET_CHANGE_EVENT } from '../services/androidControls'
import { hebrewVariantRecordsForVerse, hebrewWitnessNames, loadHebrewVariantIndex } from '../data/hebrewVariants'
import { originalSourceForBook } from '../data/originalLanguages'
import {
  bsbFootnoteTerms, parseBsbFootnote, TEXTLESS_WITNESS_TERMS, VARIANT_WITNESS_TERMS, WITNESS_TERMS,
} from '../utils/bsbFootnoteText'
import { displayableReadingText, WitnessTerm, WitnessText } from './WitnessText'
import { useReaderActions } from './readerActions'

function NotePart({ part }) {
  if (part.kind === 'quote') return <span data-footnote-reading="">“{part.text}”</span>
  if (part.kind === 'witness' && part.term) return <WitnessTerm term={part.term}>{part.text}</WitnessTerm>
  return part.text
}

/** The note with witness names in bold and readings in quotes. */
export function BsbFootnoteText({ parts }) {
  const runs = []
  for (const part of parts) {
    const last = runs.at(-1)
    if (part.bold && last?.bold) last.parts.push(part)
    else runs.push({ bold: Boolean(part.bold), parts: [part] })
  }
  return runs.map((run, index) => {
    const content = run.parts.map((part, partIndex) => <NotePart key={partIndex} part={part} />)
    return run.bold ? <strong key={index} className="font-semibold">{content}</strong> : <Fragment key={index}>{content}</Fragment>
  })
}

function useVariantRecords(book, chapter, verse, enabled) {
  const [state, setState] = useState({ status: 'idle', records: [] })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!enabled) return
    let active = true
    setState({ status: 'loading', records: [] })
    loadHebrewVariantIndex()
      .then(index => { if (active) setState({ status: 'ready', records: hebrewVariantRecordsForVerse(index, book, chapter, verse) }) })
      .catch(() => { if (active) setState({ status: 'error', records: [] }) })
    return () => { active = false }
  }, [book, chapter, verse, enabled, attempt])
  return { ...state, retry: () => setAttempt(value => value + 1) }
}

function ReadingCredit({ reading }) {
  const credit = [reading.license, reading.edition].filter(Boolean).join(' · ')
  return credit ? <p className="text-xs text-gray-500 dark:text-gray-400">{credit}</p> : null
}

function MasoreticWords({ masoretic }) {
  const words = masoretic?.text || masoretic?.anchorText
  if (!words && !masoretic?.gloss) return null
  return <li className="space-y-0.5" data-texts-say="masoretic">
    <p><strong className="font-semibold"><WitnessTerm term="mt">Masoretic Text</WitnessTerm></strong></p>
    {words && <p className="text-lg leading-snug"><WitnessText>{words}</WitnessText></p>}
    {masoretic.gloss && <p>{masoretic.gloss}</p>}
  </li>
}

function WitnessReading({ reading }) {
  const text = displayableReadingText(reading)
  const term = VARIANT_WITNESS_TERMS[reading.witness]
  const name = hebrewWitnessNames[reading.witness] || reading.witness
  return <li className="space-y-0.5" data-texts-say={reading.witness}>
    <p>
      <strong className="font-semibold">{term ? <WitnessTerm term={term}>{name}</WitnessTerm> : name}</strong>
      {reading.sigla && <span className="text-gray-600 dark:text-gray-300"> · {reading.sigla}</span>}
    </p>
    {text && <p className="text-lg leading-snug"><WitnessText witness={reading.witness}>{text}</WitnessText></p>}
    {text && reading.dataset?.preserved === 'partly' && <p className="text-xs">Brackets mark reconstructed letters.</p>}
    {reading.gloss && <p>{reading.gloss}</p>}
    <ReadingCredit reading={reading} />
  </li>
}

/**
 * The Masoretic words and each ancient reading the variant layer records for
 * the verse. Which translations print which reading is left out on purpose.
 */
function WhatTheTextsSay({ records, terms, headingId }) {
  const textless = TEXTLESS_WITNESS_TERMS.filter(term => terms.includes(term))
  return <section aria-labelledby={headingId} className="mt-4 border-t border-gray-200 pt-3 dark:border-gray-700" data-what-the-texts-say="">
    <h3 id={headingId} className="font-semibold">What the texts say</h3>
    {records.map((record, index) => <ul key={record.id || index}
      className={`mt-2 space-y-3 text-sm ${index > 0 ? 'border-t border-gray-100 pt-3 dark:border-gray-800' : ''}`}>
      <MasoreticWords masoretic={record.masoretic} />
      {record.readings.map((reading, readingIndex) => <WitnessReading key={readingIndex} reading={reading} />)}
    </ul>)}
    {textless.length > 0 && <ul className="mt-3 space-y-2 text-sm">
      {textless.map(term => <li key={term} data-texts-say={term}>
        <strong className="font-semibold">{WITNESS_TERMS[term].name}</strong>: {WITNESS_TERMS[term].explanation}
      </li>)}
    </ul>}
  </section>
}

export default function BsbFootnote({ note }) {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  const titleId = useId()
  const textsId = useId()
  const actions = useReaderActions()
  const reference = note.fr || `${note.chapter}:${note.verse}`
  const title = note.inTitle ? `BSB Psalm ${note.chapter} title footnote` : `BSB footnote ${reference}`
  const hebrewBook = Boolean(note.book) && originalSourceForBook(note.book).id === 'WLC-OSHB'
  const parts = useMemo(() => open ? parseBsbFootnote(note.text).parts : [], [open, note.text])
  const variants = useVariantRecords(note.book, note.chapter, note.verse, open && hebrewBook)

  useEffect(() => {
    if (!open) return
    const node = dialog.current
    if (!node.open) node.showModal()
    window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    const stopListening = addNativeBackListener(event => {
      if (event.defaultPrevented || !node.open) return
      event.preventDefault()
      node.close()
    })
    return () => {
      stopListening()
      window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    }
  }, [open])

  return <sup data-selection-ignore className="ml-0.5 select-none text-[0.7em]">
    <button type="button" aria-label={title} aria-haspopup="dialog" title={title} data-bsb-footnote=""
      className="min-w-5 rounded px-1 font-semibold leading-normal text-blue-700 underline decoration-dotted dark:text-blue-300"
      onClick={event => {
        event.stopPropagation()
        setOpen(true)
      }}
      onKeyDown={event => event.stopPropagation()}>
      †
    </button>
    {open && createPortal(
      <dialog ref={dialog} aria-labelledby={titleId} onClose={() => setOpen(false)}
        className="m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-auto rounded-xl border border-gray-200 bg-white p-5 text-left text-gray-900 shadow-xl backdrop:bg-black/50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        onClick={event => {
          event.stopPropagation()
          if (event.target === event.currentTarget) dialog.current.close()
        }}
        onKeyDown={event => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="font-semibold">{title}</h2>
          <button type="button" autoFocus className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-600"
            onClick={() => dialog.current.close()}>Close</button>
        </div>
        <p className="mt-3 whitespace-pre-wrap text-sm" data-footnote-text="">
          <BsbFootnoteText parts={parts} />
        </p>
        <details className="mt-2 text-xs text-gray-600 dark:text-gray-300" data-footnote-exact-wording="">
          <summary className="cursor-pointer">BSB’s exact wording</summary>
          <p className="mt-1 whitespace-pre-wrap">{note.text}</p>
        </details>
        {variants.status === 'ready' && variants.records.length > 0 && <WhatTheTextsSay
          records={variants.records} terms={bsbFootnoteTerms(parts)} headingId={textsId} />}
        {variants.status === 'error' && <p role="status" className="mt-3 text-xs">
          The Hebrew variant notes could not load. <button type="button" className="underline" onClick={variants.retry}>Retry</button>
        </p>}
        {hebrewBook && actions?.showInOriginal && <button type="button"
          className="mt-4 rounded border border-blue-600 px-3 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50 dark:border-blue-400 dark:text-blue-200 dark:hover:bg-blue-950"
          onClick={() => {
            dialog.current.close()
            actions.showInOriginal(note.book, note.chapter, note.verse)
          }}>
          See this in the Hebrew
        </button>}
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">Berean Standard Bible · Public domain</p>
      </dialog>,
      document.body,
    )}
  </sup>
}
