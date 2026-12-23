import { useId, useLayoutEffect, useRef } from 'react'
import VerseText from './VerseText'
import { addNativeBackListener, NATIVE_READER_TARGET_CHANGE_EVENT } from '../services/androidControls'
import { hebrewVariantChoice, hebrewVariantVerseView, hebrewWitnessNames } from '../data/hebrewVariants'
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

const READING_OPTIONS = [['masoretic', 'Masoretic text'], ['variant', 'Readings most translations follow']]

/** Verses as a plain list: "8", "8 and 13", "8, 13 and 15". */
function joinPlaces(items) {
  return items.flatMap((item, index) => [
    index === 0 ? null : index === items.length - 1 ? ' and ' : ', ',
    item,
  ]).filter(Boolean)
}

/**
 * The chapter-wide choice between the Masoretic text and the readings most
 * translations follow, with the verses it changes. `places` holds one entry
 * per verse: { key, label, onShow } (onShow is absent when the verse is not
 * on screen, for instance across a chapter boundary).
 */
export function HebrewReadingSwitch({ name, reading, onChoose, places }) {
  const count = places.length
  const verses = count === 1 ? 'verse' : 'verses'
  const list = joinPlaces(places.map(place => place.onShow
    ? <button key={place.key} type="button" className="underline decoration-dotted underline-offset-2 hover:decoration-solid"
        aria-label={`Go to verse ${place.label}`} onClick={place.onShow}>{place.label}</button>
    : <span key={place.key}>{place.label}</span>))
  return <div className="mt-2 border-t border-gray-200 pt-2 dark:border-gray-700" data-hebrew-reading-panel>
    <div role="radiogroup" aria-label="Hebrew text to show in this chapter" data-hebrew-reading-switch
      className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
      <span className="font-semibold text-gray-900 dark:text-gray-100" aria-hidden="true">Hebrew text:</span>
      {READING_OPTIONS.map(([value, label], index) => <span key={value} className="contents">
        {index > 0 && <span aria-hidden="true">·</span>}
        <label className={`cursor-pointer rounded-full border px-2.5 py-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-600 ${reading === value
          ? 'border-blue-600 bg-blue-600 font-semibold text-white dark:border-blue-400 dark:bg-blue-500 dark:text-gray-950'
          : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800'}`}>
          <input type="radio" name={name} value={value} className="sr-only"
            checked={reading === value} onChange={() => onChoose(value)} />
          {label}
        </label>
      </span>)}
    </div>
    <p className="mt-1.5 text-xs" data-hebrew-reading-summary>
      {reading === 'masoretic'
        ? <>Every verse follows the Leningrad Codex. In {count} {verses} of this chapter most translations follow another ancient text instead: {verses} {list}.</>
        : <>In {count} {verses} of this chapter the Hebrew column shows, in blue, the reading most translations follow from another ancient text: {verses} {list}. The rest follows the Leningrad Codex.</>}
    </p>
    <details className="mt-1 text-xs">
      <summary className="cursor-pointer">What are these readings?</summary>
      <p className="mt-1">The Hebrew column is the Masoretic text as copied in the Leningrad Codex (AD 1008). In some places the Dead Sea Scrolls, the Septuagint (the Greek translation begun about 250 BC) or the Samaritan Pentateuch preserve a different reading, and most modern translations follow it.</p>
      <p className="mt-1">Each of those verses has its own switch under the Hebrew, with Compare for the readings side by side. A boxed label such as <span className="whitespace-nowrap rounded border border-blue-500/70 bg-blue-50 px-1 font-sans font-semibold text-blue-900 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-100">Scrolls · Greek</span> names the ancient texts at that place. A plain gray label marks a difference that translations mention only in a footnote; tap it for the details.</p>
    </details>
  </div>
}

export function HebrewVariantMarker({ detail, onOpen, chapterEdition = false }) {
  const interactive = Boolean(detail.variant)
  const { badge, label } = hebrewVariantMarkerText(detail, chapterEdition)
  return <sup dir="ltr" data-selection-ignore className="select-none">
    <button
      type="button"
      data-hebrew-variant-marker={interactive ? 'place' : 'note'}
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

export function HebrewVariantVerseText({ entries = [], choices, chapterReading = 'variant', onOpen, onChoose, besideTranslationId, ...verseProps }) {
  const { inserts, concealedRanges } = hebrewVariantVerseView(entries, choices, verseProps.text, chapterReading)
  // Places with a preferred reading get their own switch under the verse.
  const places = onChoose ? entries.filter(entry => entry.type === 'marker' && entry.detail.variant) : []
  return <>
    <VerseText {...verseProps} concealedRanges={concealedRanges} inlineInserts={inserts.map(({ type, detail, offset }) => ({
      offset,
      key: `${detail.record.id || detail.record.ref}-${type}`,
      content: type === 'reading'
        ? <span data-selection-ignore data-hebrew-preferred={detail.record.id}
            className="mx-0.5 rounded-sm border-b-2 border-blue-600 bg-blue-50 px-0.5 text-blue-950 dark:border-blue-300 dark:bg-blue-950 dark:text-blue-100"
            title={`${hebrewWitnessNames[detail.variant.witness]} · ${detail.variant.sigla}`}>
            {detail.variant.lacks
              ? <bdi dir="ltr" lang="en" className="font-sans text-xs">Omitted</bdi>
              : <WitnessText witness={detail.variant.witness}>{readingText(detail.variant)}</WitnessText>}
          </span>
        : <HebrewVariantMarker detail={detail} onOpen={onOpen} />,
    }))} />
    {places.map(({ detail }) => <HebrewPlaceSwitch key={detail.record.id} detail={detail} named={places.length > 1}
      shown={hebrewVariantChoice(choices, detail.record.id, chapterReading)}
      onChoose={onChoose} onOpen={onOpen} besideTranslationId={besideTranslationId} />)}
  </>
}

/** Which reading the BSB prints at a place, as recorded in the variant layer. */
function bsbReading(record) {
  if (hasTranslation(record.followedBy, 'BSB')) return 'variant'
  if (hasTranslation(record.notedBy, 'BSB') || hasTranslation(record.notMentionedBy, 'BSB')) return 'masoretic'
  return null
}

/**
 * The switch under a verse with a preferred reading: which text the Hebrew
 * column shows at this place, and which one the BSB beside it translates.
 * Inside the verse paragraph, so only phrasing elements.
 */
export function HebrewPlaceSwitch({ detail, shown, named = false, onChoose, onOpen, besideTranslationId }) {
  const { record, variant } = detail
  const witness = hebrewWitnessNames[variant.witness]
  const beside = besideTranslationId === 'BSB' ? bsbReading(record) : null
  const act = handler => event => { event.stopPropagation(); handler() }
  const option = (value, label) => <button type="button" aria-pressed={shown === value}
    className={`rounded-full border px-2 py-0.5 ${shown === value
      ? 'border-blue-600 bg-blue-600 font-semibold text-white dark:border-blue-400 dark:bg-blue-500 dark:text-gray-950'
      : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800'}`}
    onClick={act(() => onChoose(record.id, value))} onKeyDown={event => event.stopPropagation()}>{label}</button>
  const anchor = record.masoretic?.anchorText || record.masoretic?.text
  return <span dir="ltr" lang="en" data-selection-ignore data-hebrew-place-switch={record.id} role="group"
    aria-label={`Hebrew text shown at ${record.ref}`}
    className="mt-2 flex select-none flex-wrap items-center justify-end gap-1.5 font-sans text-xs leading-normal text-gray-600 dark:text-gray-300">
    {named && anchor && <bdi dir="rtl" lang="he" className="text-sm">{anchor}</bdi>}
    <span aria-hidden="true">Text here:</span>
    {option('masoretic', 'Masoretic')}
    {option('variant', witness)}
    {beside && <span data-beside-bsb={beside}>BSB follows {beside === 'variant' ? `the ${witness} reading` : 'the Masoretic text'}.</span>}
    <button type="button" className="underline" onClick={act(() => onOpen(detail))} onKeyDown={event => event.stopPropagation()}>Compare</button>
  </span>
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
      {preferred && <span className="ml-2 text-xs font-normal">The reading most translations follow</span>}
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
        {record.preferred && <p className="text-sm" data-preferred-summary>
          {record.preferred.reading === 'variant'
            ? `Most translations follow the other reading here: ${record.preferred.count.variantInText} of the ${record.preferred.count.of} compared print it.`
            : `Most translations keep the Masoretic text here: ${record.preferred.count.variantInText} of the ${record.preferred.count.of} compared print the other reading.`}
        </p>}
        {besideLine && <p className="text-sm" data-beside-bsb-line>{besideLine}</p>}
        {variant && <div role="group" aria-label="Hebrew reading to show in this place" className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold" aria-hidden="true">Show here:</span>
          <button type="button" className="rounded border px-3 py-2 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:font-semibold aria-pressed:text-white dark:aria-pressed:border-blue-400 dark:aria-pressed:bg-blue-500 dark:aria-pressed:text-gray-950"
            aria-pressed={!preferred} onClick={() => onChoose(record.id, 'masoretic')}>Masoretic text</button>
          <button type="button" className="rounded border px-3 py-2 aria-pressed:border-blue-600 aria-pressed:bg-blue-600 aria-pressed:font-semibold aria-pressed:text-white dark:aria-pressed:border-blue-400 dark:aria-pressed:bg-blue-500 dark:aria-pressed:text-gray-950"
            aria-pressed={preferred} onClick={() => onChoose(record.id, 'variant')}>Reading most translations follow</button>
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
