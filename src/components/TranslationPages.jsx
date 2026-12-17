import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { translations, getTranslationById } from '../data/translations'
import { uhtPlanned, uhtPrinciples, uhtRevisions } from '../data/uhtRevisions'
import { useTranslationFavorites } from '../services/translationFavorites'
import { addNativeBackListener } from '../services/androidControls'
import { setStoredValue, STORAGE_KEYS } from '../services/persistentStorage'

const NATIVE_LANGUAGE_NAMES = { Russian: 'Русский', Ukrainian: 'Українська', Spanish: 'Español' }
const VERSE_NUMBERS = {
  western: 'English numbering, as in the BSB and KJV.',
  ukr1871: 'As printed in the 1905 Ukrainian Bible. Some Old Testament chapters differ from English numbering.',
}

export function languageLabel(language) {
  const native = NATIVE_LANGUAGE_NAMES[language]
  return native ? `${language} · ${native}` : language
}

function StarIcon({ filled }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
  </svg>
}

/** Every installed translation, grouped by language. Tap to read; star to keep it in the menu. */
export function TranslationList({ selectedId, disabledId, onChoose, onAbout }) {
  const [query, setQuery] = useState('')
  const { favorites, isFavorite, toggleFavorite } = useTranslationFavorites()
  const groups = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase()
    const byLanguage = new Map()
    for (const translation of translations) {
      const label = languageLabel(translation.language)
      const haystack = `${label} ${translation.abbr} ${translation.name} ${translation.description}`.toLocaleLowerCase()
      if (needle && !haystack.includes(needle)) continue
      if (!byLanguage.has(label)) byLanguage.set(label, [])
      byLanguage.get(label).push(translation)
    }
    return [...byLanguage.entries()]
  }, [query])

  return <div className="pb-8">
    <div className="px-4 pt-4">
      <label htmlFor="translation-search" className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5">Search</label>
      <input id="translation-search" type="search" value={query} onChange={event => setQuery(event.target.value)}
        placeholder="Name, abbreviation or language"
        className="w-full h-12 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3.5 text-base text-gray-900 dark:text-gray-100" />
      <p className="mt-2.5 text-sm text-gray-600 dark:text-gray-300">
        Tap a translation to read it. Star it to keep it in your menu ({favorites.length} starred).
      </p>
    </div>
    {groups.map(([label, entries]) => <section key={label} className="mt-4" aria-label={label}>
      <h2 className="px-4 py-2 flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300">
        <span>{label}</span><span className="font-medium">{entries.length}</span>
      </h2>
      <ul className="bg-white dark:bg-gray-950 border-y border-gray-200 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800">
        {entries.map(translation => {
          const selected = translation.id === selectedId
          const disabled = translation.id === disabledId
          const starred = isFavorite(translation.id)
          return <li key={translation.id} className="flex items-center">
            <button type="button" disabled={disabled} aria-pressed={selected} onClick={() => onChoose(translation.id)}
              className={`flex-1 min-w-0 flex gap-3 items-start text-left px-4 py-3 min-h-16 disabled:opacity-50 ${selected ? 'bg-primary/10' : 'hover:bg-gray-50 dark:hover:bg-gray-900'}`}>
              <span className={`w-16 shrink-0 font-bold text-sm leading-5 ${selected ? 'text-primary dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>{translation.abbr}</span>
              <span className="flex-1 min-w-0">
                <span className={`block text-sm font-medium leading-5 ${selected ? 'text-primary dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>{translation.name}</span>
                <span className="block text-xs leading-[18px] text-gray-500 dark:text-gray-400">{translation.description}</span>
                {disabled && <span className="block text-xs text-gray-500 dark:text-gray-400">Already shown in the main column</span>}
              </span>
            </button>
            {onAbout && <button type="button" onClick={() => onAbout(translation.id)} aria-label={`About ${translation.abbr}`}
              className="w-11 h-12 shrink-0 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
            </button>}
            <button type="button" onClick={() => toggleFavorite(translation.id)} aria-pressed={starred}
              aria-label={starred ? `Remove ${translation.abbr} from your menu` : `Add ${translation.abbr} to your menu`}
              className={`w-12 h-12 shrink-0 flex items-center justify-center ${starred ? 'text-primary dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
              <StarIcon filled={starred} />
            </button>
          </li>
        })}
      </ul>
    </section>)}
    {!groups.length && <p className="px-4 mt-6 text-sm text-gray-600 dark:text-gray-300">No translation matches “{query}”.</p>}
  </div>
}

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noreferrer" className="text-primary dark:text-blue-400 underline underline-offset-2 break-words">{children}</a>
}

/** Source, license and credits for one translation; UHT adds its principles and history. */
export function TranslationInfo({ translationId }) {
  const translation = getTranslationById(translationId)
  if (!translation || translationId === 'ORIGINAL') return <p className="p-4 text-sm">This translation is not installed.</p>
  const base = translation.baseTranslation && getTranslationById(translation.baseTranslation)
  return <div className="px-5 py-6 pb-12 text-gray-700 dark:text-gray-300">
    <p className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">{languageLabel(translation.language)} · {translation.abbr}</p>
    <h1 className="heading-text mt-2 text-2xl font-bold text-gray-950 dark:text-gray-100">{translation.name}</h1>
    <p className="mt-2 text-base">{translation.description}</p>
    {translation.attribution && <p className="mt-3 text-sm leading-6">{translation.attribution}</p>}
    <dl className="mt-5 border-t border-gray-200 dark:border-gray-800 text-sm">
      {[
        ['Copyright', translation.copyright],
        ['Source', translation.sourceUrl ? <ExternalLink href={translation.sourceUrl}>{translation.sourceUrl.replace(/^https:\/\/(www\.)?/, '')}</ExternalLink> : base ? `${base.name} (${base.abbr})` : null],
        ['License', translation.licenseUrl ? <ExternalLink href={translation.licenseUrl}>{translation.license}</ExternalLink> : translation.license],
        ['New Testament Greek', translation.greekSource],
        ['Verse numbers', VERSE_NUMBERS[translation.versification]],
      ].filter(([, value]) => value).map(([label, value]) => <div key={label} className="py-3 border-b border-gray-200 dark:border-gray-800">
        <dt className="font-semibold text-gray-900 dark:text-gray-100">{label}</dt>
        <dd className="mt-0.5">{value}</dd>
      </div>)}
    </dl>
    {translationId === 'UHT' && <UhtSections />}
  </div>
}

function UhtSections() {
  return <>
    <section id="uht-principles" className="mt-8">
      <h2 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">Principles</h2>
      <ol className="mt-3 border-t border-gray-200 dark:border-gray-800">
        {uhtPrinciples.map((principle, index) => <li key={principle.title} className="py-3.5 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">{index + 1}. {principle.title}</h3>
          <p className="mt-1 text-sm leading-6">{principle.text}</p>
        </li>)}
      </ol>
    </section>
    <section id="uht-history" className="mt-8">
      <h2 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">Revision history</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Newest first. Each revision applies to the text before it.</p>
      <div className="mt-3 border-t border-gray-200 dark:border-gray-800">
        {uhtRevisions.map(revision => <article key={revision.number} className="py-4 border-b border-gray-200 dark:border-gray-800">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">{revision.date}</p>
          <h3 className="mt-1 text-base font-semibold text-gray-900 dark:text-gray-100">
            {revision.number ? `Revision ${revision.number} · ${revision.title}` : revision.title}
          </h3>
          <p className="mt-1 text-sm leading-6">{revision.text}</p>
          {revision.words && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {revision.words.toLocaleString('en-US')} words in {revision.verses.toLocaleString('en-US')} verses.
          </p>}
          {revision.example && <div className="mt-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-3.5 py-3">
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-400">{revision.example.reference}</p>
            <dl className="mt-1.5 grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-2.5 gap-y-1 items-baseline" lang="uk">
              <dt className="text-xs text-gray-600 dark:text-gray-400">1905</dt>
              <dd className="bible-text text-lg">{revision.example.before}</dd>
              <dt className="text-xs text-gray-600 dark:text-gray-400">UHT</dt>
              <dd className="bible-text text-lg text-gray-950 dark:text-gray-100">{revision.example.after}</dd>
            </dl>
          </div>}
        </article>)}
      </div>
    </section>
    <section className="mt-8">
      <h2 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">Planned</h2>
      <ul className="mt-3 border-t border-gray-200 dark:border-gray-800">
        {uhtPlanned.map(item => <li key={item.title} className="py-3.5 border-b border-gray-200 dark:border-gray-800">
          <h3 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
          <p className="mt-1 text-sm leading-6">{item.text}</p>
        </li>)}
      </ul>
    </section>
  </>
}

function PageHeader({ title, onBack, backLabel = 'Back' }) {
  return <header className="bg-primary text-white sticky top-0 z-10 shadow-lg">
    <div className="h-14 px-3 sm:px-5 flex items-center gap-2">
      <button type="button" onClick={onBack} aria-label={backLabel} className="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-white/20">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <h1 className="heading-text text-lg font-bold leading-tight truncate">{title}</h1>
    </div>
  </header>
}

/**
 * Full-screen dialog over the reader, so the reader keeps its place and
 * parallel view. view: { kind: 'list' } or { kind: 'info', id }.
 */
export default function TranslationsDialog({ view, onClose, onChoose, selectedId, disabledId, listTitle = 'All translations' }) {
  const dialog = useRef(null)
  const [stack, setStack] = useState(view ? [view] : [])
  const current = stack.at(-1)

  useEffect(() => { setStack(view ? [view] : []) }, [view])
  useEffect(() => {
    const node = dialog.current
    if (!current || !node) return undefined
    if (!node.open) node.showModal()
    return addNativeBackListener(event => {
      if (event.defaultPrevented || !node.open) return
      event.preventDefault()
      back()
    })
  })

  function back() {
    if (stack.length > 1) setStack(items => items.slice(0, -1))
    else close()
  }
  function close() {
    dialog.current?.close()
    onClose()
  }

  if (!current) return null
  const title = current.kind === 'info' ? getTranslationById(current.id)?.abbr || 'Translation' : listTitle
  return <dialog ref={dialog} aria-label={title} onCancel={event => { event.preventDefault(); back() }}
    className="m-0 p-0 w-full h-full max-w-none max-h-none bg-background dark:bg-black text-gray-900 dark:text-gray-100 overflow-y-auto overscroll-contain">
    <PageHeader title={title} onBack={back} backLabel={stack.length > 1 ? 'Back to All translations' : 'Close'} />
    <div className="mx-auto max-w-2xl">
      {current.kind === 'info'
        ? <TranslationInfo translationId={current.id} />
        : <TranslationList selectedId={selectedId} disabledId={disabledId}
          onChoose={id => { close(); onChoose?.(id) }}
          onAbout={id => setStack(items => [...items, { kind: 'info', id }])} />}
    </div>
  </dialog>
}

/** Standalone pages: /translations and /translations/:translationId (linked from About). */
export function TranslationsPage() {
  const { translationId } = useParams()
  const navigate = useNavigate()
  const leave = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'))
  useEffect(() => {
    const previous = document.title
    document.title = translationId ? `${getTranslationById(translationId)?.name || 'Translation'} · Heritage Study Bible` : 'All translations · Heritage Study Bible'
    return () => { document.title = previous }
  }, [translationId])
  return <div className="min-h-screen bg-background dark:bg-black text-gray-900 dark:text-gray-100">
    <PageHeader title={translationId ? getTranslationById(translationId)?.abbr || 'Translation' : 'All translations'} onBack={leave} />
    <main className="mx-auto max-w-2xl">
      {translationId
        ? <TranslationInfo translationId={translationId} />
        : <TranslationList onAbout={id => navigate(`/translations/${id}`)} onChoose={id => {
          setStoredValue(STORAGE_KEYS.translation, id).catch(() => {})
          navigate('/')
        }} />}
    </main>
  </div>
}
