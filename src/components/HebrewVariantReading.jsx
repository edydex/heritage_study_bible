import { useId, useLayoutEffect, useRef } from 'react'
import VerseText from './VerseText'
import { addNativeBackListener, NATIVE_READER_TARGET_CHANGE_EVENT } from '../services/androidControls'
import { hebrewVariantVerseView, hebrewWitnessNames } from '../data/hebrewVariants'
import { readingText, WitnessText } from './WitnessText'

const licenseUrls = {
  'CC BY-NC 4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
}

/** Short badge words for the witnesses; the full names go in the label. */
export const hebrewWitnessBadges = { Q: 'Scrolls', G: 'Greek', S: 'Samaritan' }

export function hebrewVariantMarkerText(detail, chapterEdition = false) {
  if (chapterEdition) return { badge: 'Jeremiah editions', label: 'Jeremiah edition comparison' }
  const { record, noteOnly } = detail
  const witnesses = noteOnly ? record.notedBy.flatMap(note => note.witnesses)
    : record.readings.map(reading => reading.witness)
  const codes = Object.keys(hebrewWitnessNames).filter(witness => witnesses.includes(witness))
  const names = codes.map(code => hebrewWitnessNames[code]).join(', ')
  const lead = noteOnly ? `Hebrew witness notes for ${record.ref}` : `Hebrew variant for ${record.ref}`
  return {
    badge: codes.map(code => hebrewWitnessBadges[code]).join(' · '),
    label: names ? `${lead}: ${names}` : lead,
  }
}

export function HebrewVariantMarker({ detail, onOpen, chapterEdition = false }) {
  const interactive = Boolean(detail.variant)
  const { badge, label } = hebrewVariantMarkerText(detail, chapterEdition)
  return <sup dir="ltr" data-selection-ignore className="select-none">
    <button
      type="button"
      className={`mx-0.5 inline-block whitespace-nowrap rounded border px-1.5 py-0.5 font-sans font-semibold leading-normal focus-visible:outline-offset-2 ${interactive
        ? 'border-blue-500/70 bg-blue-50 text-[0.7rem] text-blue-900 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-100'
        : 'border-transparent text-[0.62rem] text-gray-600 hover:underline dark:text-gray-300'}`}
      aria-label={label}
      title={label}
      aria-haspopup="dialog"
      onClick={event => { event.stopPropagation(); onOpen(detail) }}
      onKeyDown={event => event.stopPropagation()}
    >
      <bdi>{badge}</bdi>
    </button>
  </sup>
}

export function HebrewVariantVerseText({ entries = [], choices, chapterReading = 'variant', onOpen, ...verseProps }) {
  const { inserts, concealedRanges } = hebrewVariantVerseView(entries, choices, verseProps.text, chapterReading)
  return <VerseText {...verseProps} concealedRanges={concealedRanges} inlineInserts={inserts.map(({ type, detail, offset }) => ({
    offset,
    key: `${detail.record.id || detail.record.ref}-${type}`,
    content: type === 'reading'
      ? <span data-selection-ignore data-hebrew-preferred={detail.record.id}
          className="mx-0.5 rounded bg-blue-50 px-0.5 text-blue-950 dark:bg-blue-950 dark:text-blue-100"
          title={`${hebrewWitnessNames[detail.variant.witness]} · ${detail.variant.sigla}`}>
          {detail.variant.lacks
            ? <bdi dir="ltr" lang="en" className="font-sans text-xs">Omitted</bdi>
            : <WitnessText witness={detail.variant.witness}>{readingText(detail.variant)}</WitnessText>}
        </span>
      : <HebrewVariantMarker detail={detail} onOpen={onOpen} />,
  }))} />
}

function SourceLinks({ entries = [], sources }) {
  return entries.map(entry => {
    const source = sources[entry] || { title: 'Source', url: entry }
    if (!source.url || !/^https?:\/\//i.test(source.url)) return null
    return <li key={entry}><a className="underline" href={source.url} target="_blank" rel="noreferrer">{source.title}</a></li>
  })
}

function ReadingDetails({ reading, sources, preferred }) {
  const text = reading.text ? readingText(reading) : null
  const license = licenseUrls[reading.license]
  return <section className="space-y-1 rounded border border-gray-200 p-3 dark:border-gray-700">
    <h4 className="font-semibold">
      {hebrewWitnessNames[reading.witness]} · {reading.sigla}
      {preferred && <span className="ml-2 text-xs font-normal">Preferred witness</span>}
    </h4>
    {text && <p className="text-lg"><WitnessText witness={reading.witness}>{text}</WitnessText></p>}
    {reading.gloss && <p>{reading.gloss}</p>}
    {reading.textNote && <p className="text-sm">{reading.textNote}</p>}
    {reading.edition && <p className="text-sm">{reading.edition}</p>}
    {reading.dataset?.preserved === 'partly' && <p className="text-sm">Brackets mark reconstructed letters.</p>}
    {text && license && <p className="text-sm"><a className="underline" href={license} target="_blank" rel="noreferrer">{reading.license}</a></p>}
    {reading.sources?.length > 0 && <ul className="space-y-1 text-sm"><SourceLinks entries={reading.sources} sources={sources} /></ul>}
  </section>
}

function TranslationReadings({ record }) {
  const categories = [
    ['Print the variant', record.followedBy],
    ['Note the variant', record.notedBy],
    ['Follow neither reading', record.neither],
    ['Do not mention the variant', record.notMentionedBy],
  ]
  if (!categories.some(([, entries]) => entries?.length)) return null
  return <details className="space-y-2" data-translation-choices>
    <summary className="cursor-pointer font-semibold">Translation choices</summary>
    {categories.map(([label, entries]) => entries?.length > 0 && <div key={label} className="mt-2">
      <p className="text-sm font-semibold">{label}</p>
      <ul className="flex flex-wrap gap-x-3 text-sm">
        {entries.map(entry => (
          <li key={entry.translation}>
            {entry.url && /^https?:\/\//i.test(entry.url)
              ? <a href={entry.url} className="underline" target="_blank" rel="noreferrer">{entry.translation}</a>
              : entry.translation}
            {entry.cites && <span> ({entry.cites})</span>}
          </li>
        ))}
      </ul>
    </div>)}
  </details>
}

const hasTranslation = (entries, translation) => Boolean(entries?.some(entry => entry.translation === translation))

/**
 * One plain line when the BSB shown beside the Hebrew departs from the
 * reading most translations follow. Only a BSB recorded with the Masoretic
 * text in its main text (noted or not mentioned) counts as following it.
 */
export function besideBsbLine(record, besideTranslationId) {
  if (besideTranslationId !== 'BSB' || !record?.preferred) return null
  const follows = hasTranslation(record.followedBy, 'BSB')
  const keepsMasoretic = hasTranslation(record.notedBy, 'BSB') || hasTranslation(record.notMentionedBy, 'BSB')
  if (record.preferred.reading === 'variant' && !follows && keepsMasoretic) return 'The BSB beside this follows the Masoretic text here.'
  if (record.preferred.reading === 'masoretic' && follows) return 'The BSB beside this follows the other reading here.'
  return null
}

function NoteOnlyDetails({ record }) {
  return <ul className="space-y-2">
    {Object.entries(hebrewWitnessNames).map(([code, name]) => {
      const versions = record.notedBy.filter(note => note.witnesses.includes(code)).map(note => note.translation)
      return versions.length > 0 && <li key={code}>
        {versions.join(', ')} {versions.length === 1 ? 'notes' : 'note'} a {name} reading here (not reviewed).
      </li>
    })}
  </ul>
}

export function HebrewVariantDialog({ detail, sources, choice, onChoose, onClose, besideTranslationId }) {
  const { record, noteOnly, variant, anchored } = detail
  const dialog = useRef(null)
  const titleId = useId()
  useLayoutEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
    window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    const stopListening = addNativeBackListener(event => {
      if (event.defaultPrevented || !element.open) return
      event.preventDefault()
      element.close()
    })
    return () => {
      stopListening()
      window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    }
  }, [])
  const title = noteOnly ? `Hebrew witness notes · ${record.ref}`
    : record.kind === 'edition' ? 'Jeremiah edition comparison'
      : `Hebrew readings · ${record.ref}`
  const preferred = choice !== 'masoretic'
  const besideLine = besideBsbLine(record, besideTranslationId)
  return <dialog
    ref={dialog}
    aria-labelledby={titleId}
    className="m-auto max-h-[85dvh] w-[calc(100%_-_1.5rem)] max-w-2xl overflow-y-auto rounded-xl border border-gray-300 bg-white p-4 text-gray-900 shadow-xl backdrop:bg-black/50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
    onClose={onClose}
    onClick={event => { event.stopPropagation(); if (event.target === event.currentTarget) dialog.current.close() }}
    onKeyDown={event => event.stopPropagation()}
  >
    <div className="space-y-4">
      <header className="flex items-start justify-between gap-3">
        <h3 id={titleId} className="text-lg font-semibold">{title}</h3>
        <button type="button" className="rounded border px-2 py-1 text-sm" autoFocus onClick={() => dialog.current.close()}>Close</button>
      </header>
      {noteOnly ? <NoteOnlyDetails record={record} /> : <>
        {record.preferred && <p className="text-sm">
          {record.preferred.reading === 'variant' ? 'Variant preferred' : 'Masoretic text preferred'}.
          {' '}{record.preferred.count.variantInText} of {record.preferred.count.of} compared translations print the variant.
        </p>}
        {besideLine && <p className="text-sm" data-beside-bsb-line>{besideLine}</p>}
        {variant && <div role="group" aria-label="Choose Hebrew reading" className="flex flex-wrap gap-2 text-sm">
          <button type="button" className="rounded border px-3 py-2 aria-pressed:bg-blue-100 dark:aria-pressed:bg-blue-900"
            aria-pressed={!preferred} onClick={() => onChoose(record.id, 'masoretic')}>Masoretic text</button>
          <button type="button" className="rounded border px-3 py-2 aria-pressed:bg-blue-100 dark:aria-pressed:bg-blue-900"
            aria-pressed={preferred} onClick={() => onChoose(record.id, 'variant')}>Preferred reading</button>
        </div>}
        {variant && !anchored && <p className="text-sm">The position of this reading could not be matched to the displayed Hebrew.</p>}
        {variant && !variant.text && !variant.lacks && <p className="text-sm">The preferred reading is available as a gloss below.</p>}
        {record.masoretic && <section className="space-y-1 rounded border border-gray-200 p-3 dark:border-gray-700">
          <h4 className="font-semibold">Masoretic text</h4>
          {(record.masoretic.text || record.masoretic.anchorText) && <p className="text-lg">
            <WitnessText>{record.masoretic.text || record.masoretic.anchorText}</WitnessText>
          </p>}
          {record.masoretic.gloss && <p>{record.masoretic.gloss}</p>}
        </section>}
        {record.readings.map((reading, index) => <ReadingDetails key={index} reading={reading} sources={sources} preferred={variant === reading} />)}
        <TranslationReadings record={record} />
        {record.note && <p className="text-sm">{record.note}</p>}
        {record.witnessChecks?.length > 0 && <details>
          <summary className="cursor-pointer text-sm font-semibold">Other manuscripts checked</summary>
          <ul className="mt-2 space-y-2 text-sm">
            {record.witnessChecks.map((check, index) => <li key={index}>
              {hebrewWitnessNames[check.witness]} · {check.sigla} · {check.finding}
              {check.dataset?.transcription && <>
                {' '}<WitnessText witness={check.witness}>{check.dataset.transcription}</WitnessText>
                <ul><SourceLinks entries={[check.dataset.source]} sources={sources} /></ul>
                <a className="underline" href={licenseUrls['CC BY-NC 4.0']} target="_blank" rel="noreferrer">CC BY-NC 4.0</a>
              </>}
              {check.note && <p>{check.note}</p>}
            </li>)}
          </ul>
        </details>}
      </>}
    </div>
  </dialog>
}
