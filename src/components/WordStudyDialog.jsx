import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { studyWord, studyTranslationId, sourceVerseWords, loadOccurrenceTranslations, occurrenceKey } from '../services/wordStudy'
import { hasRenderings, loadLemmaRenderings } from '../services/wordRenderings'
import GreekWordForm from './GreekWordForm'
import { TextualAdditionBracket } from './VerseText'
import { textualAdditionRanges } from '../data/textualAdditions'
import { formatHebrewSourceReference } from '../data/hebrewVersification'
import { HEBREW_SOURCE_LICENSE, TEXTUS_RECEPTUS, hebrewWordLinkTranslations } from '../data/originalLanguages'
import { getTranslationById } from '../data/translations'
import { NATIVE_READER_TARGET_CHANGE_EVENT } from '../services/androidControls'
import { readerBookName } from '../utils/localizedBookNames.js'
import { isKulishText, translationDisplayAbbr } from '../utils/translationDisplay'

export function OccurrenceText({ text, translationId, ranges = [], additions = [] }) {
  const display = text
  const merged = []
  for (const [start, end] of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end <= start || end > text.length) continue
    const previous = merged.at(-1)
    if (previous && start <= previous[1]) previous[1] = Math.max(previous[1], end)
    else merged.push([start, end])
  }
  const points = [...new Set([0, text.length, ...merged.flat(), ...additions.flatMap(([start, end]) => [start, end])])].sort((a, b) => a - b)
  return <span className="whitespace-pre-wrap" dir="auto">{points.slice(0, -1).map((start, index) => {
    const end = points[index + 1]
    const value = display.slice(start, end)
    // A quoted verse shows both brackets, even inside a longer marked passage.
    const opening = additions.find(([at]) => at === start)
    const closing = additions.find(([, at]) => at === end)
    return <Fragment key={start}>
      {opening && <TextualAdditionBracket opening translationId={translationId} range={opening} />}
      {merged.some(([from, to]) => start >= from && end <= to)
        ? <mark className="font-semibold underline decoration-2 bg-gray-200 text-gray-900 dark:bg-gray-600 dark:text-white">{value}</mark>
        : value}
      {closing && <TextualAdditionBracket translationId={translationId} range={closing} />}
    </Fragment>
  })}</span>
}

const SHOWN_RENDERINGS = 5, SHOWN_FORMS = 12

// How the chosen translation renders this lemma, most frequent first. A
// rendering filters the verses below to those that translate it that way.
export function TranslatedAs({ renderings, abbr, russian, filter, onFilter }) {
  const [expanded, setExpanded] = useState(false)
  const rows = renderings.renderings
  const shown = rows.flatMap((item, index) => expanded || index < SHOWN_RENDERINGS || filter === index ? [[item, index]] : [])
  const toggle = value => onFilter(filter === value ? null : value)
  const extra = (value, label) => renderings[value] && <button className="block text-sm mt-1 text-left underline-offset-2 hover:underline" aria-pressed={filter === value} onClick={() => toggle(value)}>
    {label}: {renderings[value].count}{filter === value && ` · ${russian ? 'показаны ниже' : 'shown below'}`}
  </button>
  return <section className="mt-4" data-translated-as={abbr}>
    <h4 className="text-sm font-semibold">{russian ? `Как переведено в ${abbr}` : `Translated in ${abbr} as`}</h4>
    <ul className="mt-2 space-y-1">{shown.map(([item, index]) => <li key={item.label}>
      <button className={`w-full text-left rounded px-2 py-1 ${filter === index ? 'bg-gray-100 dark:bg-gray-800' : ''}`} aria-pressed={filter === index} onClick={() => toggle(index)}>
        <span className="flex justify-between gap-3"><span dir="auto">{item.label}</span><span className="tabular-nums text-gray-600 dark:text-gray-300">{item.count}</span></span>
        <span aria-hidden="true" className="block h-1 mt-1 rounded bg-gray-200 dark:bg-gray-700"><span className="block h-1 rounded bg-gray-500 dark:bg-gray-400" style={{ width: `${Math.max(1, item.count / renderings.total * 100)}%` }} /></span>
      </button>
      {filter === index && item.forms.length > 1 && <p className="text-xs mt-1 px-2 text-gray-600 dark:text-gray-300" dir="auto">
        {item.forms.slice(0, SHOWN_FORMS).map(form => `${form.form} ${form.count}`).join(' · ')}{item.forms.length > SHOWN_FORMS && ` · ${russian ? `ещё ${item.forms.length - SHOWN_FORMS}` : `${item.forms.length - SHOWN_FORMS} more`}`}
      </p>}
    </li>)}</ul>
    {rows.length > SHOWN_RENDERINGS && <button className="underline text-sm mt-1" onClick={() => setExpanded(value => !value)}>
      {expanded ? (russian ? 'Показать меньше' : 'Show fewer') : (russian ? `Показать все варианты (${rows.length})` : `Show all ${rows.length} renderings`)}
    </button>}
    {extra('none', russian ? `Без отдельного слова в ${abbr}` : `No separate word in ${abbr}`)}
    {extra('unlinked', russian ? 'Связи ещё не проверены' : 'Not linked yet')}
  </section>
}

// returned: what onLeave saved, when Back returned here from an occurrence. The
// dialog loads as usual and puts its choices and scroll place back as it does.
export default function WordStudyDialog({ word, onClose, onNavigate, navigateToOriginal = false, returned = null, onLeave }) {
  const restoring = useRef(returned)
  const stopRestoring = () => { restoring.current = null }
  const [data, setData] = useState(null), [error, setError] = useState(''), [selected, setSelected] = useState(0), [limit, setLimit] = useState(40), [retry, setRetry] = useState(0)
  const [comparison, setComparison] = useState(null), [comparisonError, setComparisonError] = useState(false), [comparisonRetry, setComparisonRetry] = useState(0)
  const [renderings, setRenderings] = useState(null), [renderingsError, setRenderingsError] = useState(false), [renderingsRetry, setRenderingsRetry] = useState(0), [renderingFilter, setRenderingFilter] = useState(null)
  const [sourceWords, setSourceWords] = useState(null), [sourceError, setSourceError] = useState(false), [sourceLoading, setSourceLoading] = useState(false), [sourceWord, setSourceWord] = useState(null)
  const studyTarget = sourceWord || word
  const displayedStudyWord = studyTarget.word
  const displayedWord = word.word
  const preferredTranslation = word.comparisonTranslationId || word.translationId
  const defaultComparisonId = studyTranslationId(preferredTranslation)
  const [comparisonTranslationId, setComparisonTranslationId] = useState(defaultComparisonId)
  const comparisonAbbr = translationDisplayAbbr(comparisonTranslationId)
  const russian = preferredTranslation === 'SYNO-W'
  useEffect(() => { setSourceWords(null); setSourceError(false); setSourceLoading(false); setSourceWord(null)
    setComparisonTranslationId(restoring.current?.comparisonTranslationId || defaultComparisonId)
    if (!restoring.current?.sourceVerse) return undefined
    let live = true
    sourceVerseWords(word).then(words => {
      if (!live || !restoring.current) return
      setSourceWords(words)
      setSourceWord(words.find(item => item.id === restoring.current.sourceWordId) || null)
    }).catch(() => { if (live) { stopRestoring(); setSourceError(true) } })
    return () => { live = false }
  }, [word, defaultComparisonId])
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT))
    return () => { node.close(); window.dispatchEvent(new Event(NATIVE_READER_TARGET_CHANGE_EVENT)) }
  }, [])
  useEffect(() => {
    let live = true
    setData(null); setError(''); setSelected(restoring.current?.selected || 0); setLimit(restoring.current?.limit || 40)
    studyWord(studyTarget).then(value => { if (live) setData(value) }).catch(() => { if (live) setError('Word occurrences could not load. The Bible text is still available.') })
    return () => { live = false }
  }, [studyTarget, retry])
  const textusReceptus = data?.sourceId === TEXTUS_RECEPTUS
  const showTranslation = data?.sourceId === 'N1904' || data?.sourceId === 'WLC-OSHB' || textusReceptus
  // Ukrainian wording is matched through checked references, which the
  // Textus Receptus does not have; there the occurrences show BSB.
  useEffect(() => {
    if (textusReceptus && isKulishText(comparisonTranslationId)) setComparisonTranslationId('BSB')
  }, [textusReceptus, comparisonTranslationId])
  const hasSourceVerse = !isKulishText(word.translationId) || word.sourceReferences?.length > 0
  const group = data?.groups[selected]
  useEffect(() => {
    let live = true
    setRenderings(null); setRenderingsError(false); setRenderingFilter(restoring.current?.renderingFilter ?? null)
    if (showTranslation && hasRenderings(data.sourceId, comparisonTranslationId)) loadLemmaRenderings(data.sourceId, group?.id, comparisonTranslationId)
      .then(value => { if (live) setRenderings(value) })
      .catch(() => { if (live) setRenderingsError(true) })
    return () => { live = false }
  }, [data, group, showTranslation, comparisonTranslationId, renderingsRetry])
  const filterVerses = renderingFilter == null || !renderings ? null
    : typeof renderingFilter === 'number' ? renderings.renderings[renderingFilter]?.verses : renderings[renderingFilter]?.verses
  const filterLabel = typeof renderingFilter === 'number' ? `“${renderings?.renderings[renderingFilter]?.label}”`
    : renderingFilter === 'none' ? (russian ? 'без отдельного слова' : 'no separate word') : russian ? 'связи не проверены' : 'not linked yet'
  const rows = useMemo(() => !group ? [] : filterVerses ? group.results.filter(row => filterVerses.has(occurrenceKey(row))) : group.results, [group, filterVerses])
  useEffect(() => {
    let live = true
    setComparison(null); setComparisonError(false)
    if (showTranslation) loadOccurrenceTranslations(rows.slice(0, limit), data.sourceId, comparisonTranslationId)
      .then(value => { if (live) { setComparison(value.results); setComparisonError(value.failed) } })
      .catch(() => { if (live) setComparisonError(true) })
    return () => { live = false }
  }, [data, rows, limit, comparisonRetry, showTranslation, comparisonTranslationId])
  const listRef = useRef(null)
  const wordingReady = !showTranslation || comparison || comparisonError
  useLayoutEffect(() => {
    const saved = restoring.current
    if (!saved || !data || !wordingReady || (saved.sourceWordId && !sourceWord) || (saved.renderingFilter != null && !filterVerses && !renderingsError)) return
    const row = [...(listRef.current?.children || [])].find(item => item.dataset.occurrence === saved.occurrence)
    if (!row) return
    row.querySelector('button').focus({ preventScroll: true })
    dialog.current.scrollTop += row.getBoundingClientRect().top - dialog.current.getBoundingClientRect().top - saved.offset
  }, [data, wordingReady, sourceWord, filterVerses, renderings, renderingsError, rows, limit])
  const openOccurrence = (row, element, destination) => {
    onLeave?.({
      selected, limit, renderingFilter, comparisonTranslationId, sourceVerse: Boolean(sourceWords), sourceWordId: sourceWord?.id,
      occurrence: occurrenceKey(row), offset: element.getBoundingClientRect().top - dialog.current.getBoundingClientRect().top,
    })
    onClose()
    if (navigateToOriginal) onNavigate?.(row.book, destination.chapter, destination.verse ?? 1, 'ORIGINAL')
    else onNavigate?.(row.book, destination.chapter, destination.verse ?? 1)
  }
  const openSourceVerse = async () => {
    setSourceLoading(true); setSourceError(false)
    try { setSourceWords(await sourceVerseWords(word)) } catch { setSourceError(true) }
    finally { setSourceLoading(false) }
  }
  return <dialog ref={dialog} data-word-study-scroll-region="true" onPointerDownCapture={stopRestoring} onWheelCapture={stopRestoring} onKeyDownCapture={stopRestoring} onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose() }} className="word-study-dialog overflow-y-auto rounded-xl bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-5" aria-label={`Word study: ${displayedWord}`}>
    <header className="flex items-center justify-between gap-4"><h2 className="text-xl font-semibold">{displayedStudyWord}</h2><button autoFocus onClick={onClose} aria-label="Close word study" className="p-2">✕</button></header>
    {studyTarget.originalReference && <p className="text-sm mt-1 text-gray-600 dark:text-gray-300" data-studied-source-reference>{studyTarget.originalReference}</p>}
    {word.notes?.length > 0 && <details className="mt-3 text-sm"><summary>Reading note</summary>{word.notes.map((note, index) => <p key={index} className="mt-1">{note}</p>)}</details>}
    {word.translationId !== 'ORIGINAL' && !word.sourceRange && hasSourceVerse && <div className="mt-3 border rounded p-3">
      <button className="underline" disabled={sourceLoading} onClick={openSourceVerse}>{russian ? (sourceLoading ? 'Загрузка оригинала…' : sourceWords ? 'Загрузить оригинал ещё раз' : 'Изучить слова оригинала в этом стихе') : (sourceLoading ? 'Loading original verse…' : sourceWords ? 'Reload original verse' : 'Study original words in this verse')}</button>
      {sourceError && <p role="status">The original verse could not load. Try again.</p>}
      {sourceWords?.length === 0 && <p className="mt-2 text-sm">No original verse is present in the installed source at this reference.</p>}
      {sourceWords?.length > 0 && <><p className="mt-2 text-sm">{russian ? `Выберите слово в оригинале. Точное соответствие русскому слову «${displayedWord}» пока не установлено.` : `Choose a word from the original verse to find its source lemma across the Bible. No exact translation match is implied for “${displayedWord}”.`}</p>
        <div dir="auto" className="mt-2 flex flex-wrap gap-2">{sourceWords.map((item, index) => <Fragment key={item.id}>
          {(index === 0 || sourceWords[index - 1].chapter !== item.chapter || sourceWords[index - 1].verse !== item.verse) && <span className="basis-full text-xs">Original · {item.book} {item.chapter}:{item.verse}</span>}
          <button className="border rounded px-2 py-1 text-lg" aria-pressed={sourceWord?.id === item.id} onClick={() => setSourceWord(item)}>{item.word}</button>
        </Fragment>)}</div>
        {sourceWord && <button className="mt-2 underline text-sm" onClick={() => setSourceWord(null)}>Back to {translationDisplayAbbr(word.translationId)} word forms</button>}
      </>}
    </div>}
    {!data && !error && <p role="status">Finding occurrences…</p>}
    {error && <p role="status">{error} <button className="underline" onClick={() => setRetry(value => value + 1)}>Retry</button></p>}
    {data && <>
      <p className="text-sm mt-2">{data.kind === 'lemma' ? 'Occurrences of the source lemma, including its inflected forms.' : data.sourceId === 'BES' ? 'Matching Spanish word forms, including their accents. Capitalization is ignored.' : 'Matching word form (accents and case ignored), not a dictionary root.'} {data.kind === 'form' ? translationDisplayAbbr(data.scope) : data.scope}.</p>
      {showTranslation && <>
        <label className="block text-sm mt-3">Verse wording <select className="ml-2 rounded border bg-white dark:bg-gray-800 px-2 py-1" value={comparisonTranslationId} onChange={event => setComparisonTranslationId(event.target.value)}>
          <option value="BSB">BSB</option><option value="LSV">LSV</option><option value="KJV">KJV</option><option value="SYNO-W">Russian Synodal</option>
          <option value="BES">Español (BES)</option>
          {!textusReceptus && <><option value="UHT">Ukrainian (UHT)</option><option value="UKRK">Ukrainian (UKRK)</option></>}
        </select></label>
        {data.sourceId === 'N1904' && <p className="text-xs mt-2 text-gray-600 dark:text-gray-300">Greek shown: Nestle 1904 (critical text). {comparisonAbbr} NT: {getTranslationById(comparisonTranslationId)?.greekSource}. Differences between textual editions can leave some words without a match.</p>}
        {textusReceptus && <p className="text-xs mt-2 text-gray-600 dark:text-gray-300">Greek shown: Textus Receptus (Scrivener 1894), accents supplied from Nestle 1904 forms. {comparisonAbbr} NT: {getTranslationById(comparisonTranslationId)?.greekSource}.</p>}
        <p className="text-sm mt-2">{comparisonTranslationId === 'BES'
          ? (data.sourceId === 'N1904' || data.sourceId === 'WLC-OSHB'
            ? 'Highlights show reviewed Spanish matches. Other verses appear for context.'
            : 'BES shows the Spanish verse for context. No Spanish word links are available for this source.')
          : comparisonTranslationId === 'SYNO-W' ? (data.sourceId === 'N1904' ? 'Выделены проверенные соответствия русских и греческих слов. Слова без точного соответствия остаются без выделения.' : textusReceptus ? 'Синодальный перевод показан для контекста. Связи русских слов с Textus Receptus пока не установлены.' : 'Выделены проверенные соответствия русских слов еврейским и арамейским. Слова без точного соответствия остаются без выделения.') : <>{comparisonAbbr} wording appears with each verse. {data.sourceId === 'WLC-OSHB' && !hebrewWordLinkTranslations.includes(comparisonTranslationId) ? 'The Hebrew/Aramaic word is highlighted; an exact translated word match is not available.' : textusReceptus ? 'The Greek word is highlighted; word links are not available for the Textus Receptus yet.' : <>Highlighted phrases use installed translation links; a phrase may include more than one translated word.{comparisonTranslationId === 'LSV' && ' LSV phrase links are partial.'}</>}</>}</p>
      </>}
      {data.groups.length > 1 && <div className="flex flex-wrap gap-2 mt-3">{data.groups.map((item, index) => <button key={item.lemma} className="border rounded px-3 py-2" aria-pressed={selected === index} onClick={() => { setSelected(index); setLimit(40) }}>{item.lemma}</button>)}</div>}
      {group && <>
        <h3 className="font-semibold mt-4">{group.lemma} {data.sourceId !== 'WLC-OSHB' && group.strongs.map(value => `G${value}`).filter(label => label !== group.lemma).join(' / ')}{group.language && <span className="ml-2 font-normal text-sm">{group.language === 'arc' ? 'Aramaic' : 'Hebrew'}</span>}</h3>
        <p className="text-sm">{group.results.reduce((count, row) => count + row.count, 0)} occurrences in {group.results.length} verses</p>
        {data.sourceId === 'N1904' && <GreekWordForm word={studyTarget} lemma={group.lemma} defaultLanguage={russian ? 'ru' : 'en'} />}
        {renderings && <TranslatedAs key={`${group.id}:${comparisonTranslationId}`} renderings={renderings} abbr={comparisonAbbr} russian={russian} filter={renderingFilter}
          onFilter={value => { setRenderingFilter(value); setLimit(40) }} />}
        {renderingsError && <p role="status" className="text-sm mt-3">{russian ? 'Подсчёт переводов не загрузился.' : 'Translation counts could not load.'} <button className="underline" onClick={() => setRenderingsRetry(value => value + 1)}>{russian ? 'Повторить' : 'Retry'}</button></p>}
        {filterVerses && <p className="text-sm mt-3" role="status">{russian ? `Показаны стихи: ${filterLabel} (${rows.length} из ${group.results.length}).` : `Showing ${rows.length} of ${group.results.length} verses: ${filterLabel}.`} <button className="underline" onClick={() => { setRenderingFilter(null); setLimit(40) }}>{russian ? 'Показать все стихи' : 'Show all verses'}</button></p>}
        {showTranslation && !comparison && !comparisonError && <p role="status" className="text-sm mt-2">Loading {comparisonAbbr} wording…</p>}
        {comparisonError && <p role="status" className="text-sm mt-2">Some {comparisonAbbr} wording or word mappings could not load. The source verses are still available. <button className="underline" onClick={() => setComparisonRetry(value => value + 1)}>Retry translations</button></p>}
        <ul ref={listRef} className="mt-3 space-y-3">{rows.slice(0, limit).map(row => {
          const translation = comparison?.[occurrenceKey(row)]
          const contexts = translation?.contexts?.length ? translation.contexts : translation ? [translation] : []
          const destination = navigateToOriginal ? row : translation?.contexts?.[0] || row
          const checkedUkrainianReference = !isKulishText(comparisonTranslationId) || Boolean(translation?.contexts?.length)
          return <li key={occurrenceKey(row)} data-occurrence={occurrenceKey(row)}><button disabled={!navigateToOriginal && !checkedUkrainianReference} className="text-left w-full rounded border border-gray-200 dark:border-gray-700 p-3" onClick={event => openOccurrence(row, event.currentTarget.parentElement, destination)}>
            <strong>{readerBookName(row.book, data.sourceId)} {row.chapter}{row.heading ? ' · source heading' : `:${row.verse}`}</strong>
            {translation && <div className="mt-2" data-occurrence-translation={comparisonTranslationId}>
              {contexts.map((context, index) => <div key={index} className={index ? 'mt-3' : ''}>
                <p className="text-sm font-semibold">{comparisonAbbr}{context.chapter && (context.chapter !== row.chapter || context.verse !== row.verse) ? ` ${context.chapter}:${context.verse}` : ''}{context.phrases.length ? ` · ${context.phrases.map(phrase => `“${phrase}”`).join(' / ')}` : ''}</p>
                {context.text ? <p className="mt-1"><OccurrenceText text={context.text} translationId={comparisonTranslationId} ranges={context.ranges} additions={textualAdditionRanges(
                  comparisonTranslationId, row.book, context.chapter ?? row.chapter, context.verse ?? row.verse, context.text
                )} /></p> : <p className="text-sm italic">{translation.status === 'unreviewed-reference' ? `The ${comparisonAbbr} verse correspondence is still under review.` : row.heading ? 'Source heading shown below.' : `Verse not present in ${comparisonAbbr}.`}</p>}
                {context.notes?.map((note, noteIndex) => <p key={noteIndex} className="text-xs mt-1 text-gray-600 dark:text-gray-300">Reading note: {note}</p>)}
              </div>)}
              {translation.status === 'unmapped' && comparisonTranslationId !== 'BES' && <p className="text-xs mt-1 text-gray-600 dark:text-gray-300">{comparisonTranslationId === 'SYNO-W' ? 'Точное соответствие слов пока не установлено; стих показан для контекста.' : 'Exact word mapping unavailable; the full verse is shown for context.'}</p>}
              {translation.reasons?.map((reason, index) => <p key={index} className="text-xs mt-1 text-gray-600 dark:text-gray-300">{reason}</p>)}
              {translation.status === 'matched' && translation.missingCount > 0 && <p className="text-xs mt-1 text-gray-600 dark:text-gray-300">Some occurrences in this verse have no checked translation match.</p>}
            </div>}
            <p className={`mt-2 ${showTranslation ? 'text-sm text-gray-600 dark:text-gray-300' : ''}`}>
              {showTranslation && <span className="block text-xs mb-1">{data.sourceId === 'N1904' ? 'Greek · N1904' : textusReceptus ? 'Greek · TR 1894'
                : formatHebrewSourceReference({ sourceRefs: row.sourceRefs, languages: group.language ? [group.language] : undefined }) || 'Hebrew / Aramaic'}</span>}
              <OccurrenceText text={row.text} translationId={data.sourceId} ranges={row.ranges} additions={textualAdditionRanges(
                data.sourceId, row.book, row.chapter, row.verse, row.text
              )} />
            </p>
          </button></li>
        })}</ul>
        {rows.length > limit && <button className="border rounded px-3 py-2 mt-3" onClick={() => setLimit(value => value + 40)}>Show more</button>}
      </>}
      {data.kind === 'lemma' && <p className="text-xs mt-4">{data.sourceId === 'WLC-OSHB' ? `${HEBREW_SOURCE_LICENSE}. Original work of the Open Scriptures Hebrew Bible. Source homograph identifiers and Hebrew/Aramaic distinctions are retained. Written readings are indexed and qere alternatives remain separate.` : textusReceptus ? 'Textus Receptus (Scrivener 1894): Maurice A. Robinson’s tagged text · public domain. Strong’s numbers from Robinson; dictionary forms from the Nestle 1904 lemma list (CC0), or the Strong’s number where Nestle 1904 lacks the word. Accents supplied from Nestle 1904 forms.' : 'N1904 morphology: Ulrik Sandborg-Petersen, building on Maurice A. Robinson · Biblical Humanities · CC0. BSB word correspondences: Berean translation tables · public domain. Different textual readings remain unlinked.'}</p>}
    </>}
  </dialog>
}
