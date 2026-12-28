import { useHeritageAudio } from './audio/AudioProvider'
import { interactiveWordRanges } from '../services/wordStudy'
import { useBackLayer } from '../hooks/useBackLayer'
import { remember } from '../services/backHistory'
import WordStudyDialog from './WordStudyDialog'
import { HebrewVariantDialog, HebrewVariantMarker, HebrewVariantVerseText } from './HebrewVariantReading'
import { hebrewVariantChoice, hebrewVariantVerseView, loadHebrewVariantIndex, readStoredHebrewReading, storeHebrewReading } from '../data/hebrewVariants'
import { formatHebrewSourceReference, hebrewChapterNumbering, showHebrewVerseNotes } from '../data/hebrewVersification'
import { getTranslationById, loadTranslation } from '../data/translations'
import { useEffect, useLayoutEffect, useMemo, useRef, useCallback, useState } from 'react'
import VerseText, { TextualAdditionNotes } from './VerseText'
import TranslationCredit from './TranslationCredit'
import BibleChapter from './BibleChapter'
import { textualAdditionRanges } from '../data/textualAdditions'
import { useBsbFootnotes } from '../data/bsbFootnotes'
import VerseNumber from './VerseNumber'
import { loadGreekWordLinks, greekWordLinkTranslations, hasSpanishWordLinks, hebrewWordLinkTranslations, loadHebrewWordLinks, originalSourceForBook, originalVerseLanguage, visibleVerseText, HEBREW_SOURCE_LICENSE, OT_WORD_LINKS_NOTE, OT_WORD_LINKS_REVIEWED_NOTE, greekNtSources, NESTLE_1904, TEXTUS_RECEPTUS } from '../data/originalLanguages'
import { chapterWordAnchors, withoutHiddenSourceWords } from '../services/parallelWordAnchors'
import { displayedPsalmsBook } from '../services/psalmTitleLinks'
import { getVerseLayout } from '../utils/verseLayout'
import { uncoverDelta } from '../utils/readingScroll'
import { getParallelVerseHighlightClasses } from '../utils/highlightColors'
import { isKulishText, translationDisplayAbbr } from '../utils/translationDisplay'
import { getParallelPsalmNumberLabel, psalmComparisonVerseNumber } from '../utils/psalmSuperscriptions'

function MissingVerse({ translationId, joinedWith }) {
  return (
    <span className="text-sm text-gray-400 dark:text-gray-500 italic">
      {joinedWith ? `Included with verse ${joinedWith}.` : translationId === 'ORIGINAL' ? 'No text in the installed source.' : `Verse not present in ${translationDisplayAbbr(translationId)}.`}
    </span>
  )
}

function HebrewVerseNotes({ verse, numbering }) {
  if (!showHebrewVerseNotes(verse, numbering)) return null
  return (
    <div data-hebrew-verse-notes className="px-2 pb-2 text-xs text-gray-500 dark:text-gray-400" onClick={event => event.stopPropagation()}>
      <span>{formatHebrewSourceReference(verse)}</span>
      {verse.variants?.length > 0 && <details className="mt-1"><summary>Readings (qere)</summary><p className="mt-1">{verse.variants.map((variant, i) => <span key={i} className="block">Written: <bdi dir="rtl" className="text-base">{variant.written}</bdi> · Read: <bdi dir="rtl" className="text-base">{variant.reading}</bdi></span>)}</p></details>}
    </div>
  )
}

function reviewedVerseCount(chapter, data) {
  return (chapter?.verses || []).filter(verse => {
    const entry = data?.verses?.[`${chapter.number}:${verse.number}`]
    return entry?.review?.completeAccounting && entry.targetText === visibleVerseText(verse.text)
  }).length
}

function ColumnHeading({ translation, psalmNumber }) {
  return <h3 className="mb-2 px-2 font-semibold">
    {translation} {psalmNumber && <span className="block text-xs font-normal text-gray-600 dark:text-gray-400">{psalmNumber}</span>}
  </h3>
}

function ParallelBibleChapter({
  primaryChapter,
  secondaryChapter,
  primaryTranslationId,
  secondaryTranslationId,
  hasCommentary,
  onVerseClick,
  onOccurrenceNavigate,
  originalScrollTarget,
  isBookmarked,
  isVerseHighlighted,
  getVerseHighlightColor,
  isVerseInLinkedPassage,
  getTextHighlights,
  notes = [],
  onBookmarkToggle,
  onVersePosition,
  isVerseSelected,
  textSize = 18,
  bookName,
  primaryVerseLayout = null,
  secondaryVerseLayout = null,
  selectionMode = false,
  greekSourceId = NESTLE_1904,
  onGreekSourceChange,
}) {
  const audio = useHeritageAudio()
  const [studySelection, setStudy] = useState(null)
  // How a Word Study that Back returned to looked when it was left.
  const [returnedStudy, setReturnedStudy] = useState(null)
  const heldStudyClick = useRef(false)
  const selectWord = word => setActiveWord(word)
  const openStudy = word => { setReturnedStudy(null); setStudy(word) }
  const studyWord = (word, pointerGesture) => { heldStudyClick.current = Boolean(pointerGesture); selectWord(word); openStudy(word) }
  const containerRef = useRef(null)
  const matchBarRef = useRef(null)
  const rowRefs = useRef({})
  const [alignment, setAlignment] = useState(null)
  const [showWordLinks, setShowWordLinks] = useState(true)
  const [activeSelection, setActiveWord] = useState(null)
  const [linkError, setLinkError] = useState('')
  // The Old Testament book and translation whose link file is not installed.
  const [missingLinks, setMissingLinks] = useState(null)
  const [linkRetry, setLinkRetry] = useState(0)
  const original = secondaryTranslationId === 'ORIGINAL'
  const primaryOriginal = primaryTranslationId === 'ORIGINAL'
  const { notesByVerse: bsbFootnotes, error: bsbFootnoteError, retry: retryBsbFootnotes } = useBsbFootnotes(
    bookName, primaryTranslationId === 'BSB' || secondaryTranslationId === 'BSB',
  )
  const bsbNotesFor = (translation, chapter, verse) =>
    translation === 'BSB' && !selectionMode ? bsbFootnotes.get(`${chapter}:${verse}`) : undefined
  const source = originalSourceForBook(bookName, original ? greekSourceId : NESTLE_1904)
  const hebrew = original && source.id === 'WLC-OSHB'
  const greekOriginal = original && !hebrew
  const textusReceptus = greekOriginal && source.id === TEXTUS_RECEPTUS
  const numbering = useMemo(() => hebrew ? hebrewChapterNumbering(secondaryChapter, bookName) : null, [hebrew, secondaryChapter, bookName])
  const primaryPsalmNumber = getParallelPsalmNumberLabel(bookName, primaryChapter.number, primaryTranslationId)
  const secondaryPsalmNumber = getParallelPsalmNumberLabel(bookName, secondaryChapter?.number, secondaryTranslationId)
  const primaryLabel = translationDisplayAbbr(primaryTranslationId)
  const secondaryLabel = hebrew ? 'Hebrew / Aramaic' : original ? source.label : translationDisplayAbbr(secondaryTranslationId)
  const [hebrewVariants, setHebrewVariants] = useState(null)
  const [hebrewVariantError, setHebrewVariantError] = useState(false)
  const [hebrewVariantRetry, setHebrewVariantRetry] = useState(0)
  const [openHebrewVariant, setOpenHebrewVariant] = useState(null)
  const [hebrewChoices, setHebrewChoices] = useState({})
  // One choice for every variant place in the chapter; a choice made in a
  // place's dialog overrides it there until this switch changes.
  const [chapterReading, setChapterReading] = useState(readStoredHebrewReading)
  const chooseChapterReading = reading => {
    setChapterReading(reading)
    setHebrewChoices({})
    storeHebrewReading(reading)
  }
  useEffect(() => {
    if (!hebrew) return
    let cancelled = false
    setHebrewVariantError(false)
    loadHebrewVariantIndex().then(index => {
      if (!cancelled) setHebrewVariants(index)
    }).catch(() => {
      if (!cancelled) setHebrewVariantError(true)
    })
    return () => { cancelled = true }
  }, [hebrew, hebrewVariantRetry])
  useEffect(() => {
    setOpenHebrewVariant(null)
    setHebrewChoices({})
  }, [bookName, secondaryChapter?.number, hebrew, selectionMode])

  const hebrewChapterVariants = hebrew && !selectionMode && hebrewVariants?.chapters.get(`${bookName} ${secondaryChapter?.number}`)
  const hebrewEdition = hebrew && !selectionMode && hebrewVariants?.editions.get(bookName)
  const chapterHasPreferredVariant = Boolean(hebrewChapterVariants) && [...hebrewChapterVariants.values()]
    .some(entries => entries.some(entry => entry.detail.record.preferred?.reading === 'variant'))
  const SecondaryVerseText = hebrew ? HebrewVariantVerseText : VerseText
  const variantProps = verseNumber => hebrew ? {
    entries: hebrewChapterVariants?.get(verseNumber),
    choices: hebrewChoices,
    chapterReading,
    onOpen: setOpenHebrewVariant,
  } : {}
  const linkTranslations = [...greekWordLinkTranslations, 'ORIGINAL']
  // Old Testament: the translation's links beside the Hebrew column, where
  // that book's link file is installed.
  const spanishChapter = primaryTranslationId === 'BES' ? primaryChapter : secondaryTranslationId === 'BES' ? secondaryChapter : null
  const spanishLinks = primaryTranslationId === 'BES' ? alignment?.primary : alignment?.secondary
  const spanishPending = (hebrew || source.id === 'N1904') && spanishChapter && !hasSpanishWordLinks(bookName, primaryChapter.number)
  const hebrewLinks = hebrew && !spanishPending && hebrewWordLinkTranslations.includes(primaryTranslationId)
    && missingLinks !== `${primaryTranslationId}:${bookName}`
  const canLink = hebrewLinks || (source.id === 'N1904' && !spanishPending
    && linkTranslations.includes(primaryTranslationId) && linkTranslations.includes(secondaryTranslationId))
  useEffect(() => {
    let cancelled = false
    setAlignment(null); setLinkError('')
    if (canLink) Promise.all([
      primaryOriginal ? null : hebrewLinks ? loadHebrewWordLinks(bookName, primaryTranslationId) : loadGreekWordLinks(bookName, primaryTranslationId),
      original ? null : loadGreekWordLinks(bookName, secondaryTranslationId),
      loadTranslation('ORIGINAL', bookName).then(corpus => corpus.books.find(book => book.name === bookName)),
      loadTranslation(primaryTranslationId, bookName).then(corpus => displayedPsalmsBook(corpus.books.find(book => book.name === bookName), primaryTranslationId)),
      loadTranslation(secondaryTranslationId, bookName).then(corpus => displayedPsalmsBook(corpus.books.find(book => book.name === bookName), secondaryTranslationId)),
    ]).then(([primary, secondary, sourceBook, primaryBook, secondaryBook]) => {
      if (!cancelled) setAlignment({ primary, secondary, sourceBook, primaryBook, secondaryBook })
    })
      .catch(error => {
        if (cancelled) return
        if (error?.notInstalled && hebrewLinks) setMissingLinks(`${primaryTranslationId}:${bookName}`)
        else setLinkError('Word links could not load. The Bible text is still available.')
      })
    return () => { cancelled = true }
  }, [canLink, hebrewLinks, bookName, primaryTranslationId, secondaryTranslationId, primaryChapter.number, original, primaryOriginal, linkRetry])
  useEffect(() => { setActiveWord(null); setStudy(null) }, [bookName, primaryChapter.number, primaryTranslationId, secondaryTranslationId, selectionMode, textusReceptus])

  // Masoretic words replaced on screen by a preferred variant reading keep no
  // links; they return when the Masoretic text is shown again.
  const hiddenSourceWords = useMemo(() => {
    if (!hebrewLinks || !hebrewChapterVariants) return null
    const hidden = new Map()
    for (const verse of secondaryChapter?.verses || []) {
      const entries = hebrewChapterVariants.get(verse.number)
      const { concealedRanges } = entries ? hebrewVariantVerseView(entries, hebrewChoices, verse.text, chapterReading) : { concealedRanges: [] }
      if (concealedRanges.length) hidden.set(`${secondaryChapter.number}:${verse.number}`, concealedRanges)
    }
    return hidden
  }, [hebrewLinks, hebrewChapterVariants, hebrewChoices, chapterReading, secondaryChapter])
  const chapterLinks = useMemo(() => alignment && canLink && !selectionMode ? chapterWordAnchors({
    primaryData: withoutHiddenSourceWords(alignment.primary, hiddenSourceWords), secondaryData: alignment.secondary,
    sourceBook: alignment.sourceBook, primaryBook: alignment.primaryBook, secondaryBook: alignment.secondaryBook,
    chapter: primaryChapter.number, sourceLanguage: hebrew ? 'Hebrew' : 'Greek',
  }) : null, [alignment, canLink, selectionMode, primaryChapter.number, hiddenSourceWords, hebrew])

  // A chapter is reviewed when every verse has a reviewed entry with complete accounting.
  const otChapterReviewed = hebrewLinks && alignment?.primary ? primaryChapter.verses.filter(verse => verse.number > 0)
    .every(verse => alignment.primary.verses?.[`${primaryChapter.number}:${verse.number}`]?.review?.completeAccounting) : null
  const russianChapter = primaryTranslationId === 'SYNO-W' ? primaryChapter : secondaryTranslationId === 'SYNO-W' ? secondaryChapter : null
  const russianLinks = primaryTranslationId === 'SYNO-W' ? alignment?.primary : secondaryTranslationId === 'SYNO-W' ? alignment?.secondary : null
  const isUkrainianPrimary = isKulishText(primaryTranslationId)
  const ukrainianId = isUkrainianPrimary ? primaryTranslationId : isKulishText(secondaryTranslationId) ? secondaryTranslationId : null
  const ukrainianChapter = isUkrainianPrimary ? primaryChapter : ukrainianId ? secondaryChapter : null
  const ukrainianLinks = isUkrainianPrimary ? alignment?.primary : alignment?.secondary
  const reviewedUkrainianVerses = isKulishText(ukrainianLinks?.targetId) && ukrainianLinks.book === bookName
    ? reviewedVerseCount(ukrainianChapter, ukrainianLinks) : 0
  const ukrainianChapterReviewed = reviewedUkrainianVerses > 0 && reviewedUkrainianVerses === ukrainianChapter.verses.length
  const separateOriginal = original && getTranslationById(primaryTranslationId)?.versification !== 'western'
    && !(isUkrainianPrimary && ukrainianChapterReviewed)
  const referencesDiffer = (chapter, links) => chapter?.verses.some(verse => {
    const entry = links?.verses?.[`${chapter.number}:${verse.number}`]
    return entry && (entry.sourceAbsent || (entry.sourceReference && (entry.sourceReference.chapter !== chapter.number
      || entry.sourceReference.verse !== verse.number)) || entry.groups.some(group => group.sourceAnchors?.some(anchor =>
      anchor.chapter !== chapter.number || anchor.verse !== verse.number
    )))
  })

  const primaryVerseMap = useMemo(() => {
    return new Map((primaryChapter?.verses || []).map(verse => [verse.parallelNumber ?? verse.number, verse]))
  }, [primaryChapter])

  const secondaryVerses = useMemo(() => {
    const verses = secondaryChapter?.verses ?? []
    const title = hebrew ? secondaryChapter?.superscription : null
    return title && !verses.some(verse => verse.number === 0)
      ? [{ ...title, number: 0, isSuperscription: true }, ...verses]
      : verses
  }, [hebrew, secondaryChapter])
  const secondaryVerseMap = useMemo(() => new Map(secondaryVerses.map(verse => [verse.parallelNumber ?? verse.number, verse])), [secondaryVerses])

  const getWords = useCallback((side, rowNumber) => {
    if (selectionMode) return []
    const primary = side === 'primary'
    const verse = (primary ? primaryVerseMap : secondaryVerseMap).get(rowNumber)
    if (!verse) return []
    const verseNumber = verse.number
    const ref = `${primaryChapter.number}:${verseNumber}`
    const links = separateOriginal ? null : chapterLinks
    const pairs = links?.[side].get(ref)
    return interactiveWordRanges(verse?.text || '', showWordLinks ? pairs : pairs?.map(({ pattern, ...pair }) => pair), {
      book: bookName, chapter: primaryChapter.number, verse: verseNumber,
      translationId: primary ? primaryTranslationId : secondaryTranslationId,
      comparisonTranslationId: separateOriginal && hebrew ? 'BSB' : primary
        ? primaryOriginal ? secondaryTranslationId : primaryTranslationId
        : original ? primaryTranslationId : secondaryTranslationId,
      lookupLinks: links?.[primary ? 'lookupPrimary' : 'lookupSecondary'].get(ref),
      unpairedNotes: links?.[primary ? 'primaryNotes' : 'secondaryNotes'].get(ref),
      sourceReferences: links?.[primary ? 'primarySourceReferences' : 'secondarySourceReferences'].get(ref),
      originalReference: hebrew && !primary ? formatHebrewSourceReference(verse) : undefined,
      // Words of either column study (or offer) the Greek text shown beside them.
      ...(textusReceptus ? { greekSourceId: TEXTUS_RECEPTUS } : {}),
    })
  }, [selectionMode, primaryVerseMap, secondaryVerseMap, primaryChapter.number, chapterLinks, separateOriginal, hebrew, showWordLinks,
    bookName, primaryTranslationId, secondaryTranslationId, primaryOriginal, original, textusReceptus])

  // Keep the physical selection while links load; derive its current anchors
  // instead of retaining the unpaired snapshot captured by an early tap/hold.
  const resolveSelection = useCallback(selection => {
    if (!selection || selection.book !== bookName || selection.chapter !== primaryChapter.number) return null
    const side = selection.translationId === primaryTranslationId ? 'primary'
      : selection.translationId === secondaryTranslationId ? 'secondary' : null
    const rowNumber = psalmComparisonVerseNumber(bookName, selection.chapter, selection.verse, selection.translationId)
    return side ? getWords(side, rowNumber).find(word => word.startOffset === selection.startOffset
      && word.endOffset === selection.endOffset && word.word === selection.word) || null : null
  }, [bookName, primaryChapter.number, primaryTranslationId, secondaryTranslationId, getWords])
  const activeWord = useMemo(() => resolveSelection(activeSelection), [resolveSelection, activeSelection])
  const study = useMemo(() => resolveSelection(studySelection), [resolveSelection, studySelection])
  const linksLoading = canLink && !separateOriginal && !alignment && !linkError && !selectionMode
  // Back from an occurrence shows the study again once its chapter, in the same
  // two translations, is on screen.
  const studyView = { translationId: primaryTranslationId, parallelTranslationId: secondaryTranslationId, greekSourceId }
  useBackLayer(Boolean(study) && !linksLoading, () => setStudy(null), {
    keep: 'word-study',
    when: [bookName, primaryChapter.number, ...Object.values(studyView), selectionMode].join(':'),
    onReopen: ({ word, view, dialog }) => {
      if (word.book !== bookName || word.chapter !== primaryChapter.number
        || Object.keys(studyView).some(name => studyView[name] !== view[name])) return
      setActiveWord(word)
      setReturnedStudy(dialog)
      setStudy(word)
    },
  })
  const displayedActiveWord = activeWord?.word
  const heldMessage = !activeWord ? '' : linksLoading ? `Loading word links for “${displayedActiveWord}”…`
    : linkError ? `Word links could not load for “${displayedActiveWord}”.`
      : activeWord.paired ? activeWord.label : activeWord.unpairedReason || (textusReceptus
        ? `“${displayedActiveWord}”: word links are not available for the Textus Receptus yet.`
        : `No checked translation match is installed for “${displayedActiveWord}”.`)

  // The bar sticks under the header, where it could cover the word just tapped
  // or its match. The observer reports once the bar has its size and the browser
  // has kept the text in place around it, and before anything is painted.
  useLayoutEffect(() => {
    if (!matchBarRef.current || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(([{ target }]) => {
      observer.disconnect()
      const words = [...containerRef.current.querySelectorAll('.bible-word-link-active')]
        .flatMap(word => [...word.getClientRects()])
      const delta = uncoverDelta(target.getBoundingClientRect(), words)
      if (delta) window.scrollBy({ top: delta, behavior: 'instant' })
    })
    observer.observe(matchBarRef.current)
    return () => observer.disconnect()
  }, [activeWord?.id, heldMessage])

  const verseNumbers = useMemo(() => {
    const keys = new Set([...primaryVerseMap.keys(), ...secondaryVerseMap.keys()])
    return [...keys].sort((a, b) => a - b)
  }, [primaryVerseMap, secondaryVerseMap])
  const hasPsalmHeading = primaryVerseMap.get(0)?.isSuperscription || secondaryVerseMap.get(0)?.isSuperscription

  useLayoutEffect(() => {
    if (!originalScrollTarget || originalScrollTarget.book !== bookName || originalScrollTarget.chapter !== secondaryChapter?.number) return
    const matches = containerRef.current?.querySelectorAll(
      `[data-verse-content][data-translation="ORIGINAL"][data-verse="${originalScrollTarget.verse}"]`
    )
    const element = [...(matches || [])].find(node => node.getClientRects().length > 0)
    if (!element) return

    let highlightTimer
    const frame = requestAnimationFrame(() => {
      element.scrollIntoView({ behavior: 'instant', block: 'center' })
      element.classList.add('bg-yellow-100')
      highlightTimer = setTimeout(() => element.classList.remove('bg-yellow-100'), 2000)
    })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(highlightTimer)
      element.classList.remove('bg-yellow-100')
    }
  }, [bookName, originalScrollTarget, secondaryChapter, separateOriginal])

  const verseStyle = { fontSize: `${textSize}px`, lineHeight: 1.6 }

  const setRowRef = useCallback((verseNumber, element) => {
    rowRefs.current[verseNumber] = element
  }, [])

  const showCounterpart = reference => {
    if (reference.chapter !== primaryChapter.number) {
      onOccurrenceNavigate?.(bookName, reference.chapter, reference.verse)
      return
    }
    const matches = [...(containerRef.current?.querySelectorAll('[data-word-link]') || [])]
    const match = matches.find(node => node.dataset.wordLink === activeWord?.id
      && node.closest('[data-translation]')?.dataset.translation === reference.translationId
      && Number(node.closest('[data-verse]')?.dataset.verse) === reference.verse
      && node.getBoundingClientRect().height > 0)
    match?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  useEffect(() => {
    if (separateOriginal || !onVersePosition || !containerRef.current) return

    const updatePositions = () => {
      const containerRect = containerRef.current.getBoundingClientRect()
      const scrollTop = window.scrollY || document.documentElement.scrollTop

      verseNumbers.forEach(rowNumber => {
        const rowEl = rowRefs.current[rowNumber]
        if (!rowEl) return

        const rect = rowEl.getBoundingClientRect()
        const verseNumber = primaryVerseMap.get(rowNumber)?.number ?? rowNumber
        const verseKey = `${primaryChapter.number}-${verseNumber}`
        onVersePosition(verseKey, {
          top: rect.top + scrollTop - 80,
          height: rect.height,
          offsetFromContainer: rect.top - containerRect.top,
        })
      })
    }

    updatePositions()
    const handleScroll = () => requestAnimationFrame(updatePositions)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updatePositions, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updatePositions)
    }
  }, [onVersePosition, primaryChapter.number, primaryVerseMap, separateOriginal, verseNumbers])

  const handleVerseClick = (rowNumber) => {
    const primary = primaryVerseMap.get(rowNumber)
    const secondary = secondaryVerseMap.get(rowNumber)
    if (!primary && primaryVerseMap.get(rowNumber + 1)?.combinedWithPrevious) return
    const verseText = primary?.text || secondary?.text || ''
    if (!globalThis.window?.getSelection?.()?.isCollapsed) return
    onVerseClick(primaryChapter.number, primary?.number ?? rowNumber, verseText)
  }

  const handleSelectionKeyDown = (event, verseNumber) => {
    if (!selectionMode || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    handleVerseClick(verseNumber)
  }

  return (
    <div
      className={`parallel-word-study ${audio?.settings.parallelMonochrome ? 'word-links-monochrome' : 'word-links-color'} bg-white dark:bg-black rounded-none sm:rounded-xl shadow-none sm:shadow-md px-1 py-1 sm:p-6 md:p-8 ${selectionMode ? 'verse-selection-mode' : ''}`}
      ref={containerRef}
      onPointerDownCapture={() => { heldStudyClick.current = false }}
      onKeyDownCapture={() => { heldStudyClick.current = false }}
      onClickCapture={event => {
        // A touch hold opens the modal before release. Its compatibility click
        // may land on the new backdrop; consume that release, not the next tap.
        if (heldStudyClick.current) { heldStudyClick.current = false; event.preventDefault(); event.stopPropagation() }
      }}
    >
      {bsbFootnoteError && <p role="status" className="mb-2 px-2 text-sm text-gray-600 dark:text-gray-300">
        BSB footnotes could not load. <button type="button" className="underline" onClick={retryBsbFootnotes}>Retry footnotes</button>
      </p>}
      {(original || canLink || spanishPending) && <div className="mb-4 rounded-lg border border-gray-200 p-3 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-300">
        <div className="font-semibold text-gray-900 dark:text-gray-100">{original ? 'Original languages' : 'Word links'} · {hebrew ? 'Hebrew / Aramaic' : 'Greek New Testament'}</div>
        <p data-original-source={greekOriginal ? source.id : undefined}><a className="underline" href={source.url} target="_blank" rel="noreferrer">{source.title}</a>.{greekOriginal && source.license && ` ${source.license}`}</p>
        {greekOriginal && onGreekSourceChange && !selectionMode && <div role="radiogroup" aria-label="Greek New Testament text" data-greek-source-switch
          className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
          <span className="font-semibold text-gray-900 dark:text-gray-100" aria-hidden="true">Greek text:</span>
          {greekNtSources.map((option, index) => <span key={option.id} className="contents">
            {index > 0 && <span aria-hidden="true">·</span>}
            <label className={`cursor-pointer rounded-full border px-2.5 py-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-600 ${source.id === option.id
              ? 'border-blue-600 bg-blue-600 font-semibold text-white dark:border-blue-400 dark:bg-blue-500 dark:text-gray-950'
              : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800'}`}>
              <input type="radio" name="greek-nt-source" value={option.id} className="sr-only"
                checked={source.id === option.id} onChange={() => onGreekSourceChange(option.id)} />
              {option.name}
            </label>
          </span>)}
        </div>}
        {numbering?.summary && <p className="mt-1 text-xs" data-hebrew-numbering-summary>{numbering.summary}</p>}
        {source.id === 'N1904' && <div className="text-xs mt-1">
          <div>Greek comparison: Nestle 1904 (critical text).</div>
          {[primaryTranslationId, secondaryTranslationId].filter(id => id !== 'ORIGINAL').map(id => <div key={id}>{translationDisplayAbbr(id)} NT: {getTranslationById(id)?.greekSource}</div>)}
        </div>}
        {textusReceptus && <div className="text-xs mt-1">
          {[primaryTranslationId, secondaryTranslationId].filter(id => id !== 'ORIGINAL').map(id => <div key={id}>{translationDisplayAbbr(id)} NT: {getTranslationById(id)?.greekSource}</div>)}
        </div>}
        {separateOriginal && <p className="mt-2">This chapter uses separate columns because the verse numbers have no checked alignment yet. Tap or hold an original word to study it.</p>}
        {hebrew && <details className="mt-2 text-xs">
          <summary>Source and verse numbering</summary>
          {numbering?.summary && <p className="mt-1" data-hebrew-numbering-detail>{numbering.summary}</p>}
          {numbering?.splitDetail && <p className="mt-1">{numbering.splitDetail}</p>}
          <p className="mt-1">Hebrew manuscripts mark verse endings with the sof pasuq (׃) and carry no verse numbers. Printers numbered verses in the 16th century, and Hebrew editions number marked titles that English Bibles print without a number.</p>
          <p className="mt-1">Written readings appear in the text. Traditional read-aloud alternatives (qere) are listed separately. Hebrew and Aramaic labels follow source morphology. Nehemiah 7:68 is absent from this witness.</p>
          <p className="mt-1">{HEBREW_SOURCE_LICENSE}. <a className="underline" href="https://github.com/openscriptures/morphhb">Open Scriptures Hebrew Bible</a>.</p>
        </details>}
        {chapterHasPreferredVariant && <div role="radiogroup" aria-label="Hebrew text to show in this chapter" data-hebrew-reading-switch
          className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
          <span className="font-semibold text-gray-900 dark:text-gray-100" aria-hidden="true">Show:</span>
          {[['masoretic', 'Masoretic text'], ['variant', 'Text most translations follow']].map(([value, label], index) => <span key={value} className="contents">
            {index > 0 && <span aria-hidden="true">·</span>}
            <label className={`cursor-pointer rounded-full border px-2.5 py-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue-600 ${chapterReading === value
              ? 'border-blue-600 bg-blue-600 font-semibold text-white dark:border-blue-400 dark:bg-blue-500 dark:text-gray-950'
              : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800'}`}>
              <input type="radio" name={`hebrew-reading-${bookName}-${secondaryChapter?.number}`} value={value} className="sr-only"
                checked={chapterReading === value} onChange={() => chooseChapterReading(value)} />
              {label}
            </label>
          </span>)}
        </div>}
        {hebrewEdition && <HebrewVariantMarker detail={hebrewEdition} chapterEdition onOpen={setOpenHebrewVariant} />}
        {hebrew && hebrewVariantError && <p role="status" className="mt-2 text-xs">
          Hebrew variant notes could not load. <button type="button" className="underline" onClick={() => setHebrewVariantRetry(value => value + 1)}>Retry variant notes</button>
        </p>}
        {canLink && !separateOriginal ? <>
          <label className="mt-2 flex items-center gap-2"><input type="checkbox" checked={showWordLinks} onChange={event => setShowWordLinks(event.target.checked)} /> Word links</label>
          {hebrew && primaryTranslationId === 'BSB' && otChapterReviewed !== null && <p className="mt-1 text-xs" data-ot-word-links-note={otChapterReviewed ? 'reviewed' : 'draft'}>
            {otChapterReviewed ? OT_WORD_LINKS_REVIEWED_NOTE : OT_WORD_LINKS_NOTE}</p>}
          {!selectionMode && <p className="mt-2 text-xs">Tap a word to highlight its match in both columns. Hold it, or choose Study word, for occurrences.</p>}
          {russianChapter && alignment && <p className="mt-1 text-xs" data-russian-link-coverage="true">Russian Synodal: {reviewedVerseCount(russianChapter, russianLinks)} of {russianChapter.verses.length} verses in this chapter have reviewed word links.</p>}
          {ukrainianChapter && alignment && <p className="mt-1 text-xs">{ukrainianId}: {reviewedUkrainianVerses} of {ukrainianChapter.verses.length} verses have reviewed word links.</p>}
          {spanishChapter && alignment && <p className="mt-1 text-xs" data-spanish-link-coverage>BES · {reviewedVerseCount(spanishChapter, spanishLinks)} of {spanishChapter.verses.length} verses reviewed. Words without a {hebrew ? 'Hebrew or Aramaic' : 'Greek'} counterpart stay unlinked.</p>}
          {original && ((ukrainianChapterReviewed && referencesDiffer(ukrainianChapter, ukrainianLinks)) || referencesDiffer(spanishChapter, spanishLinks)) && <p className="mt-1 text-xs">Both editions keep their own verse numbers. Select a word to see its linked verse in the other column.</p>}
          {showWordLinks && <details className="mt-1 text-xs"><summary className="cursor-pointer">How word links work</summary><p className="mt-1">Linked words share a color and pattern across both columns. Nearby matches favor distinct colors and textures. B&W mode uses underline patterns. Hold a word, or press Shift+Enter, for word study.</p>{hebrew && <p className="mt-1">BSB links start from Berean’s translation tables and are reviewed. BES, Russian Synodal and the Ukrainian texts use reviewed phrase correspondences. A link can cover several words. Uncolored words are also available in Word Study.</p>}{!hebrew && <p className="mt-1">BSB uses Berean’s translation tables and reviewed repairs. KJV uses CrossWire’s published tags with verse-by-verse corrections. LSV, BES, Russian Synodal and the Ukrainian texts use reviewed phrase correspondences. A link can cover several words. Uncolored words are also available in Word Study.</p>}</details>}
          {selectionMode && showWordLinks && <p className="mt-1 text-xs">Word links pause while selecting verses.</p>}
        </> : spanishPending ? (
          <p className="mt-1 text-xs" data-word-links-unavailable>Spanish word links will appear here after this chapter passes both reviews. Hold a word in either column to study its occurrences.</p>
        ) : spanishChapter && hebrew ? (
          <p className="mt-1 text-xs" data-word-links-unavailable>Spanish word links are unavailable for this book. Hold a word in either column to study its occurrences.</p>
        ) : textusReceptus ? <p className="mt-1 text-xs" data-word-links-unavailable>Word links are not available for the Textus Receptus yet.</p>
          : !separateOriginal && <p className="mt-1 text-xs">{hebrew ? 'Tap a Hebrew or Aramaic word, then choose Study word (or hold it), to find its source lemma throughout the Old Testament, including inflected forms. Strong’s identifiers follow OSHB. This translation has no word links in this book yet.' : 'Word links are available in reviewed Greek New Testament passages. Tap a word, then choose Study word (or hold it), for occurrences.'}</p>}
        {linkError && <p role="status" className="mt-2">{linkError} <button className="underline" onClick={() => setLinkRetry(value => value + 1)}>Retry links</button></p>}
        {linksLoading && showWordLinks && <p role="status" className="mt-1 text-xs">Loading word links…</p>}
      </div>}
      {heldMessage && <div ref={matchBarRef} role="region" aria-label="Selected word match" className="word-match-bar sticky top-16 z-20 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 p-3 mb-3 shadow-sm flex flex-wrap items-center justify-between gap-2"><span role="status">{heldMessage}</span>{activeWord?.notes?.length > 0 && <details className="w-full text-sm"><summary>Reading note</summary>{activeWord.notes.map((note, index) => <p key={index} className="mt-1">{note}</p>)}</details>}<div className="flex flex-wrap items-center gap-2">{activeWord?.counterparts?.filter(ref => ref.chapter !== activeWord.chapter || ref.verse !== activeWord.verse).map(ref => <button key={`${ref.translationId}:${ref.chapter}:${ref.verse}`} className="rounded border px-3 py-2 text-sm" onClick={() => showCounterpart(ref)}>Show {ref.translationId === 'ORIGINAL' ? 'Original' : translationDisplayAbbr(ref.translationId)} {ref.chapter}:{ref.verse}</button>)}<button className="rounded border px-3 py-2 text-sm font-semibold" onClick={() => openStudy(activeWord)}>Study word</button><button className="rounded px-3 py-2" aria-label="Clear word match" onClick={() => { setActiveWord(null); setStudy(null) }}>✕</button></div></div>}
      {study && !linksLoading && <WordStudyDialog word={study} onClose={() => setStudy(null)} onNavigate={onOccurrenceNavigate} navigateToOriginal={separateOriginal}
        returned={returnedStudy} onLeave={dialog => remember('word-study', { word: study, view: studyView, dialog })} />}
      {hebrew && !selectionMode && openHebrewVariant && <HebrewVariantDialog
        detail={openHebrewVariant}
        sources={hebrewVariants.sources}
        choice={hebrewVariantChoice(hebrewChoices, openHebrewVariant.record.id, chapterReading)}
        besideTranslationId={primaryTranslationId}
        onChoose={(id, choice) => { setActiveWord(null); setHebrewChoices(current => ({ ...current, [id]: choice })) }}
        onClose={() => setOpenHebrewVariant(null)}
      />}
      {separateOriginal ? <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <section aria-label={`${translationDisplayAbbr(primaryTranslationId)} chapter text`} className="min-w-0 [overflow-wrap:anywhere]">
          <ColumnHeading translation={primaryLabel} psalmNumber={primaryPsalmNumber} />
          <BibleChapter
            chapter={primaryChapter} bookName={bookName} translationId={primaryTranslationId}
            hasCommentary={hasCommentary} onVerseClick={onVerseClick} isBookmarked={isBookmarked}
            isVerseSelected={isVerseSelected} isVerseHighlighted={isVerseHighlighted} getVerseHighlightColor={getVerseHighlightColor}
            getTextHighlights={getTextHighlights} notes={notes} onBookmarkToggle={onBookmarkToggle} onVersePosition={onVersePosition}
            textSize={textSize} verseStacking={false} verseLayout={primaryVerseLayout} selectionMode={selectionMode}
          />
        </section>
        <section aria-label="Original chapter text" className="min-w-0 rounded-lg border border-gray-200 dark:border-gray-700 px-2 [overflow-wrap:anywhere]">
          <h3 className="my-2 font-semibold">{hebrew ? 'Original Hebrew / Aramaic' : 'Original Greek'}</h3>
          {secondaryVerses.length ? secondaryVerses.map(verse => (
            <div key={verse.number} className="mb-2 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-baseline gap-1.5">
                {hebrew ? <VerseNumber number={verse.number} textSize={14} selectionMode={selectionMode}
                  sourceReference={formatHebrewSourceReference(verse)} />
                  : <span className="flex-none text-xs font-semibold text-gray-500 dark:text-gray-400">{verse.number}</span>}
                <p className={`verse-text min-w-0 flex-1 ${verse.isSuperscription ? 'italic text-gray-500 dark:text-gray-400' : ''}`} style={verseStyle} dir={source.direction}
                  lang={hebrew ? verse.languages?.length === 1 ? verse.languages[0] : 'he' : 'grc'}
                  data-verse-content data-book={bookName} data-chapter={secondaryChapter.number}
                  data-verse={verse.number} data-translation={secondaryTranslationId}>
                  <SecondaryVerseText text={verse.text} {...variantProps(verse.number)} translationId={secondaryTranslationId} wordLinks={getWords('secondary', verse.number)}
                    activeWordLink={activeWord?.id} onWordLink={studyWord} onWordTap={selectWord} />
                </p>
              </div>
              {hebrew && <HebrewVerseNotes verse={verse} numbering={numbering} />}
            </div>
          )) : <MissingVerse translationId={secondaryTranslationId} />}
        </section>
      </div> : <div className="space-y-2">
        {(primaryPsalmNumber || secondaryPsalmNumber) && <div className="grid grid-cols-2 gap-2 px-2 text-sm" aria-label="Parallel Psalm numbers">
          <ColumnHeading translation={primaryLabel} psalmNumber={primaryPsalmNumber} />
          <ColumnHeading translation={secondaryLabel} psalmNumber={secondaryPsalmNumber} />
        </div>}
        {verseNumbers.map((rowNumber, rowIndex) => {
          const primaryVerse = primaryVerseMap.get(rowNumber)
          const secondaryVerse = secondaryVerseMap.get(rowNumber)
          const verseNumber = primaryVerse?.number ?? rowNumber
          const secondaryNumber = secondaryVerse?.number ?? rowNumber
          const hebrewReference = hebrew ? formatHebrewSourceReference(secondaryVerse) : undefined
          const primaryJoinedWith = !primaryVerse && primaryVerseMap.get(rowNumber + 1)?.combinedWithPrevious ? rowNumber + 1 : null
          const secondaryJoinedWith = !secondaryVerse && secondaryVerseMap.get(rowNumber + 1)?.combinedWithPrevious ? rowNumber + 1 : null
          const ref = `${primaryChapter.number}:${verseNumber}`
          const links = { primary: chapterLinks?.primary.get(ref), secondary: chapterLinks?.secondary.get(ref) }
          const isSuperscription = Boolean(primaryVerse?.isSuperscription || secondaryVerse?.isSuperscription)
          const hasComment = hasCommentary(primaryChapter.number, verseNumber)
          const bookmarked = isBookmarked(verseNumber)
          const selected = isVerseSelected?.(primaryChapter.number, verseNumber)
          const highlightColor = getVerseHighlightColor?.(primaryChapter.number, verseNumber)
            || (isVerseHighlighted?.(primaryChapter.number, verseNumber) ? 'yellow' : null)
          const primaryLayout = getVerseLayout(primaryVerseLayout, bookName, primaryChapter.number, verseNumber)
          const secondaryLayout = getVerseLayout(secondaryVerseLayout, bookName, primaryChapter.number, secondaryNumber)
          const startsParagraph = primaryLayout?.breakBefore || secondaryLayout?.breakBefore || (hasPsalmHeading && rowIndex === 1)

          const primaryAdditions = textualAdditionRanges(primaryTranslationId, bookName, primaryChapter.number, verseNumber, primaryVerse?.text)
          const secondaryAdditions = textualAdditionRanges(secondaryTranslationId, bookName, primaryChapter.number, secondaryNumber, secondaryVerse?.text)
          const primaryHighlights = getTextHighlights?.(primaryChapter.number, verseNumber, primaryTranslationId, primaryVerse?.text || '') || []
          const secondaryHighlights = getTextHighlights?.(primaryChapter.number, secondaryNumber, secondaryTranslationId, secondaryVerse?.text || '') || []
          const primaryWords = getWords('primary', rowNumber)
          const secondaryWords = getWords('secondary', rowNumber)
          const rowClassName = `relative rounded-lg border transition-all ${selectionMode ? 'verse-selection-target cursor-pointer' : ''} ${startsParagraph ? 'mt-4' : ''} ${
            selected
              ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
              : highlightColor
                ? getParallelVerseHighlightClasses(highlightColor)
              : isSuperscription
                ? 'bg-white dark:bg-black border-gray-200 dark:border-gray-800'
              : 'bg-gray-50 dark:bg-black border-gray-200 dark:border-gray-700'
          } ${
            hasComment
              ? 'ring-1 ring-amber-200/70 dark:ring-amber-700/40'
              : ''
          }`

          return (
            <div
              key={rowNumber}
              id={`verse-${primaryChapter.number}-${verseNumber}`}
              data-linked-passage={isVerseInLinkedPassage?.(primaryChapter.number, verseNumber) ? '' : undefined}
              ref={(element) => setRowRef(rowNumber, element)}
              role={selectionMode && !primaryJoinedWith ? 'button' : undefined}
              tabIndex={selectionMode && !primaryJoinedWith ? 0 : undefined}
              aria-pressed={selectionMode && !primaryJoinedWith ? Boolean(selected) : undefined}
              aria-label={selectionMode && !primaryJoinedWith ? `${selected ? 'Remove' : 'Select'} ${bookName} ${primaryChapter.number}:${verseNumber}` : undefined}
              onClick={selectionMode ? () => handleVerseClick(rowNumber) : undefined}
              onKeyDown={event => handleSelectionKeyDown(event, rowNumber)}
              className={rowClassName}
            >
              {selectionMode && (
                <span
                  className={`absolute right-2 top-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold ${
                    selected
                      ? 'border-primary bg-primary text-white dark:border-blue-400 dark:bg-blue-500'
                      : 'border-gray-300 bg-white text-transparent dark:border-gray-600 dark:bg-gray-800'
                  }`}
                  aria-hidden="true"
                >
                  ✓
                </span>
              )}
              <div className="hidden md:grid md:grid-cols-2 md:gap-3 md:p-2">
                <div className={`group flex items-start gap-2 rounded-md p-2 hover:bg-white/70 dark:hover:bg-gray-950 cursor-pointer ${isSuperscription && !primaryVerse ? 'invisible' : ''}`} onClick={selectionMode ? undefined : () => handleVerseClick(rowNumber)}>
                  <VerseNumber number={verseNumber} label={primaryVerse?.numberLabel} bookmarked={bookmarked} selectionMode={selectionMode || Boolean(primaryJoinedWith)} textSize={textSize} onToggle={() => onBookmarkToggle(primaryChapter.number, verseNumber, primaryVerse?.text || secondaryVerse?.text || '')} />
                  <p
                    className={`verse-text flex-1 ${isSuperscription ? 'italic text-gray-500 dark:text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}
                    style={verseStyle}
                    data-verse-content={primaryVerse ? '' : undefined}
                    data-book={bookName}
                    data-chapter={primaryChapter.number}
                    data-verse={verseNumber}
                    data-translation={primaryTranslationId}
                  >
                    {primaryVerse ? <VerseText text={primaryVerse.text} layout={primaryLayout} highlights={primaryHighlights} additions={primaryAdditions} translationId={primaryTranslationId} footnotes={bsbNotesFor(primaryTranslationId, primaryChapter.number, verseNumber)} wordLinks={primaryWords} activeWordLink={activeWord?.id} onWordLink={studyWord} onWordTap={selectWord} /> : <MissingVerse translationId={primaryTranslationId} joinedWith={primaryJoinedWith} />}
                  </p>
                </div>

                <div className={`flex items-start gap-2 rounded-md p-2 hover:bg-white/60 dark:hover:bg-gray-950 cursor-pointer ${isSuperscription && !secondaryVerse ? 'invisible' : ''}`} onClick={selectionMode ? undefined : () => handleVerseClick(rowNumber)}>
                  <VerseNumber number={secondaryNumber} label={secondaryVerse?.numberLabel} bookmarked={bookmarked} selectionMode={selectionMode || Boolean(primaryJoinedWith)} textSize={textSize} sourceReference={hebrewReference} onToggle={() => onBookmarkToggle(primaryChapter.number, verseNumber, primaryVerse?.text || secondaryVerse?.text || '')} />
                  <p
                    className={`verse-text flex-1 ${isSuperscription ? 'italic text-gray-500 dark:text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}
                    style={verseStyle}
                    data-verse-content={secondaryVerse ? '' : undefined}
                    data-book={bookName}
                    data-chapter={primaryChapter.number}
                    data-verse={secondaryNumber}
                    data-translation={secondaryTranslationId}
                    dir={original ? source.direction : undefined}
                    lang={hebrew ? secondaryVerse?.languages?.length === 1 ? secondaryVerse.languages[0] : 'he' : original ? 'grc' : undefined}
                  >
                    {secondaryVerse ? <SecondaryVerseText text={secondaryVerse.text} {...variantProps(secondaryNumber)} layout={secondaryLayout} highlights={secondaryHighlights} additions={secondaryAdditions} translationId={secondaryTranslationId} footnotes={bsbNotesFor(secondaryTranslationId, secondaryChapter.number, secondaryNumber)} wordLinks={secondaryWords} activeWordLink={activeWord?.id} onWordLink={studyWord} onWordTap={selectWord} /> : <MissingVerse translationId={secondaryTranslationId} joinedWith={secondaryJoinedWith} />}
                  </p>
                </div>
              </div>

              <div className="md:hidden p-2 space-y-2">
                <div className="rounded-md bg-white dark:bg-black p-2 cursor-pointer" hidden={isSuperscription && !primaryVerse} onClick={selectionMode ? undefined : () => handleVerseClick(rowNumber)}>
                  <div className="text-[11px] uppercase tracking-wide text-primary dark:text-blue-400 font-semibold mb-1">{translationDisplayAbbr(primaryTranslationId)}</div>
                  <div className="flex items-start gap-2 group">
                    <VerseNumber number={verseNumber} label={primaryVerse?.numberLabel} bookmarked={bookmarked} selectionMode={selectionMode || Boolean(primaryJoinedWith)} textSize={textSize} onToggle={() => onBookmarkToggle(primaryChapter.number, verseNumber, primaryVerse?.text || secondaryVerse?.text || '')} />
                    <p
                      className={`verse-text flex-1 ${isSuperscription ? 'italic text-gray-500 dark:text-gray-400' : 'text-gray-800 dark:text-gray-200'}`}
                      style={verseStyle}
                      data-verse-content={primaryVerse ? '' : undefined}
                      data-book={bookName}
                      data-chapter={primaryChapter.number}
                      data-verse={verseNumber}
                      data-translation={primaryTranslationId}
                    >
                      {primaryVerse ? <VerseText text={primaryVerse.text} layout={primaryLayout} highlights={primaryHighlights} additions={primaryAdditions} translationId={primaryTranslationId} footnotes={bsbNotesFor(primaryTranslationId, primaryChapter.number, verseNumber)} wordLinks={primaryWords} activeWordLink={activeWord?.id} onWordLink={studyWord} onWordTap={selectWord} /> : <MissingVerse translationId={primaryTranslationId} joinedWith={primaryJoinedWith} />}
                    </p>
                  </div>
                </div>

                <div className="rounded-md bg-white/70 dark:bg-black p-2 cursor-pointer" hidden={isSuperscription && !secondaryVerse} onClick={selectionMode ? undefined : () => handleVerseClick(rowNumber)}>
                  <div className="text-[11px] uppercase tracking-wide text-gray-600 dark:text-gray-400 font-semibold mb-1">{hebrew ? originalVerseLanguage(secondaryVerse) : secondaryLabel}</div>
                  <div className="flex items-start gap-2">
                    <VerseNumber number={secondaryNumber} label={secondaryVerse?.numberLabel} bookmarked={bookmarked} selectionMode={selectionMode || Boolean(primaryJoinedWith)} textSize={textSize} sourceReference={hebrewReference} onToggle={() => onBookmarkToggle(primaryChapter.number, verseNumber, primaryVerse?.text || secondaryVerse?.text || '')} />
                    <p
                      className={`verse-text flex-1 ${isSuperscription ? 'italic text-gray-500 dark:text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}
                      style={verseStyle}
                      data-verse-content={secondaryVerse ? '' : undefined}
                      data-book={bookName}
                      data-chapter={primaryChapter.number}
                      data-verse={secondaryNumber}
                      data-translation={secondaryTranslationId}
                      dir={original ? source.direction : undefined}
                      lang={hebrew ? secondaryVerse?.languages?.length === 1 ? secondaryVerse.languages[0] : 'he' : original ? 'grc' : undefined}
                    >
                      {secondaryVerse ? <SecondaryVerseText text={secondaryVerse.text} {...variantProps(secondaryNumber)} layout={secondaryLayout} highlights={secondaryHighlights} additions={secondaryAdditions} translationId={secondaryTranslationId} footnotes={bsbNotesFor(secondaryTranslationId, secondaryChapter.number, secondaryNumber)} wordLinks={secondaryWords} activeWordLink={activeWord?.id} onWordLink={studyWord} onWordTap={selectWord} /> : <MissingVerse translationId={secondaryTranslationId} joinedWith={secondaryJoinedWith} />}
                    </p>
                  </div>
                </div>
              </div>
              {canLink && showWordLinks && alignment && !links.primary?.length && !links.secondary?.length && !selectionMode && primaryVerse && secondaryVerse && !isSuperscription && <p className="px-3 pb-2 text-xs text-gray-500 dark:text-gray-400">
                {alignment.primary?.unavailable?.[`${primaryChapter.number}:${verseNumber}`] === 'no-unambiguous-shared-phrase'
                  ? 'No unambiguous translation phrase link is installed for this verse.'
                  : alignment.primary?.unavailable?.[`${primaryChapter.number}:${verseNumber}`] === 'variant-reading-in-bsb'
                    ? 'The BSB follows another witness in this verse, so its words are not linked to the Hebrew.'
                    : 'Word links are unavailable here because the source or translation wording differs from the mapping.'}
              </p>}
              {hebrew && <HebrewVerseNotes verse={secondaryVerse} numbering={numbering} />}
            </div>
          )
        })}
      </div>}
      <TextualAdditionNotes bookName={bookName} chapters={[[primaryTranslationId, primaryChapter], [secondaryTranslationId, secondaryChapter]]} />
      <TranslationCredit translationIds={[primaryTranslationId, secondaryTranslationId]} />
      <div className="reader-chapter-end-spacer" aria-hidden="true" />
    </div>
  )
}

export default ParallelBibleChapter
