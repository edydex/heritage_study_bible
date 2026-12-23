import NavigationWheel from './NavigationWheel'
import { useReaderTextSize } from './ReaderTextSize'
import { useBackLayer } from '../hooks/useBackLayer'
import { isReturn, recall, remember } from '../services/backHistory'
import ReaderSettings from './ReaderSettings'
import useReaderVerseMode from './useReaderVerseMode'
import RecordedSentenceText from './RecordedSentenceText'
import { captureResourceTextSelection, findResourceBookmarkOffset } from '../utils/resourceTextSelection'
import { writeTextToClipboard } from '../utils/verseSelection'
import { setNativeTextSelectionMenuSuppressed } from '../services/androidControls'
import { useHeritageAudio } from './audio/AudioProvider'
import AudioPlayButton from './audio/AudioPlayButton'
import { keepReadingSentenceVisible } from '../utils/readingScroll'
import { activeAudiobookSentence, audiobookDestination, loadAudiobookTiming, matchingAudioParagraph } from '../services/audiobookText'
import { getAudioTrack, getBookAudioTracks } from '../services/audioCatalog'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { RESOURCE_CATEGORIES, TAG_COLORS } from '../data/resources'
import CommentarySidebar from './CommentarySidebar'
import { parseBookChapters, extractChapterNumber } from '../utils/bookChapters'
import { DEFAULT_TRANSLATION, loadTranslation } from '../data/translations'
import { makeSearchSnippet, searchBibleVerses, searchBookLibrary, searchCommentaryLibrary } from '../utils/librarySearch'
import { extractBookFootnotes, parseBibleRefFromFootnote } from '../utils/bookFootnotes'
import { authors as initialAuthors, getAuthorsForBook, loadCommentaryForBook } from '../data/authors'
import BookAudioPanel from './audio/BookAudioPanel'
import { getReaderProgress, getResourceBookmarks, saveResourceProgress, toggleResourceBookmark } from '../services/readerProgress'

function splitChapterTitle(title) {
  const normalizedTitle = String(title || '').trim()
  const dividerIndex = normalizedTitle.indexOf(' - ')
  if (dividerIndex < 0) {
    return { bookLabel: null, chapterLabel: title }
  }
  return {
    bookLabel: normalizedTitle.slice(0, dividerIndex).trim(),
    chapterLabel: normalizedTitle.slice(dividerIndex + 3).trim(),
  }
}

function romanToNumber(value) {
  if (!value) return null
  const roman = value.toUpperCase()
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
  let total = 0
  for (let i = 0; i < roman.length; i += 1) {
    const current = map[roman[i]]
    const next = map[roman[i + 1]]
    if (!current) return null
    if (next && current < next) total -= current
    else total += current
  }
  return total
}

function parseInternalBookNumber(groupLabel) {
  if (!groupLabel) return null
  const match = String(groupLabel).match(/^book\s+([ivxlcdm]+|\d+|[a-z-]+)\b/i)
  if (!match) return null
  if (/^\d+$/.test(match[1])) return Number(match[1])
  const roman = romanToNumber(match[1])
  if (roman != null) return roman

  const normalizedOrdinal = match[1].toUpperCase()
  const ordinalMap = {
    FIRST: 1,
    SECOND: 2,
    THIRD: 3,
    FOURTH: 4,
    FIFTH: 5,
    SIXTH: 6,
    SEVENTH: 7,
    EIGHTH: 8,
    NINTH: 9,
    TENTH: 10,
    ELEVENTH: 11,
    TWELFTH: 12,
    THIRTEENTH: 13,
    FOURTEENTH: 14,
    FIFTEENTH: 15,
    SIXTEENTH: 16,
    SEVENTEENTH: 17,
    EIGHTEENTH: 18,
    NINETEENTH: 19,
    TWENTIETH: 20,
    'TWENTY-FIRST': 21,
    'TWENTY-SECOND': 22,
  }
  return ordinalMap[normalizedOrdinal] ?? null
}

function bookToSlug(bookName) {
  return String(bookName || '').toLowerCase().replace(/\s+/g, '-')
}

function highlightText(text, query) {
  if (!query?.trim()) return text
  try {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`(${escaped})`, 'gi')
    const parts = String(text).split(regex)
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase()
        ? (
            <mark key={index} className="bg-yellow-200 dark:bg-amber-600/70 dark:text-amber-50 px-0.5">
              {part}
            </mark>
          )
        : part
    )
  } catch {
    return text
  }
}

function renderTextWithHighlight(text, query) {
  return highlightText(text, query)
}

function renderParagraphWithFootnotes(paragraph, query, footnotesById, onFootnoteOpen) {
  const parts = String(paragraph || '').split(/(\[\d+\])/g)
  if (parts.length <= 1) return renderTextWithHighlight(paragraph, query)

  return parts.map((part, index) => {
    const marker = part.match(/^\[(\d+)\]$/)
    if (!marker) {
      return <span key={`text-${index}`}>{renderTextWithHighlight(part, query)}</span>
    }

    const id = marker[1]
    const noteText = footnotesById[id]
    const title = noteText || `Footnote [${id}]`
    return (
      <button
        key={`fn-${id}-${index}`}
        type="button"
        title={title}
        onClick={() => onFootnoteOpen(id)}
        className="align-super text-[11px] leading-none ml-0.5 px-1 rounded border border-blue-200 dark:border-blue-700 text-primary dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors"
      >
        [{id}]
      </button>
    )
  })
}

function pickCommentarySelection(authorsData, bookName, chapter, preferredAuthorId = null) {
  const bookAuthors = getAuthorsForBook(bookName, authorsData)
  if (!bookAuthors.length) return { authorId: null, workId: null }

  const author = bookAuthors.find(a => a.id === preferredAuthorId) || bookAuthors[0]
  const worksForBook = author.works.filter(w => w.book === bookName)
  const preferredWork = worksForBook.find(
    work => Array.isArray(work.commentaries) && work.commentaries.some(c => c.chapter === chapter)
  ) || worksForBook[0] || null

  return {
    authorId: author.id,
    workId: preferredWork?.id || null,
  }
}

export function BookReader({ resourceBook, resourceChapters, downloadControls }) {
  const { itemId: routeItemId } = useParams()
  const itemId = resourceBook?.id || routeItemId
  const location = useLocation()
  const navigate = useNavigate()
  const [bookText, setBookText] = useState('')
  const [textLoading, setTextLoading] = useState(false)
  const [textError, setTextError] = useState(null)
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0)
  const [showNavigator, setShowNavigator] = useState(false)
  const [navigatorGroup, setNavigatorGroup] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSearchResultIndex, setActiveSearchResultIndex] = useState(0)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [otherBookResults, setOtherBookResults] = useState([])
  const [bibleResults, setBibleResults] = useState([])
  const [commentaryResults, setCommentaryResults] = useState([])
  const [activeFootnote, setActiveFootnote] = useState(null)
  const [previewCommentary, setPreviewCommentary] = useState(null)
  const [previewAuthorsData, setPreviewAuthorsData] = useState(initialAuthors)
  const [previewSelectedAuthor, setPreviewSelectedAuthor] = useState(null)
  const [previewSelectedWork, setPreviewSelectedWork] = useState(null)
  const [previewCommentaryLoading, setPreviewCommentaryLoading] = useState(false)
  const [previewSidebarWidth, setPreviewSidebarWidth] = useState(540)
  const [bibleSearchData, setBibleSearchData] = useState(null)
  const [crossSearchLoading, setCrossSearchLoading] = useState(false)
  const [crossSearchCapped, setCrossSearchCapped] = useState({
    books: false,
    bible: false,
    commentary: false,
  })
  const [resourceBookmarks, setResourceBookmarks] = useState([])
  const [bookmarkStatus, setBookmarkStatus] = useState('')
  const [textSize, setTextSize] = useReaderTextSize()
  const [verseMode, setVerseMode] = useReaderVerseMode()
  const [placeSelection, setPlaceSelection] = useState(null)
  const [activePlaceBookmark, setActivePlaceBookmark] = useState(null)
  const readingRef = useRef(null)
  const [progressReady, setProgressReady] = useState(false)
  const pendingChapterRef = useRef(null)
  const audio = useHeritageAudio()
  const playingTrack = getAudioTrack(audio?.state.trackId)
  const [playingTiming, setPlayingTiming] = useState(null)
  const [linkedAudioParagraph, setLinkedAudioParagraph] = useState(null)
  const audioTarget = location.state?.audioParagraph || linkedAudioParagraph
  const crossSearchRequestRef = useRef(0)
  const searchInputRef = useRef(null)

  const category = RESOURCE_CATEGORIES.find(c => c.id === 'books')
  const book = resourceBook || category?.items.find(i => i.id === itemId)
  const audioBook = book?.audioBookId ? category.items.find(item => item.id === book.audioBookId) : book
  const alternativeEdition = category?.items.find(item => item.id === book?.alternativeEditionId)

  useEffect(() => { setActivePlaceBookmark(null) }, [itemId])

  useEffect(() => {
    let cancelled = false

    const loadBibleForSearch = async () => {
      try {
        const data = await loadTranslation(DEFAULT_TRANSLATION)
        if (!cancelled) setBibleSearchData(data)
      } catch (error) {
        console.warn('Failed to load default translation for book search', error)
        if (!cancelled) setBibleSearchData(null)
      }
    }

    loadBibleForSearch()
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let cancelled = false

    setSelectedChapterIndex(0)
    setShowNavigator(false)
    setNavigatorGroup(null)
    setSearchQuery('')
    setActiveSearchResultIndex(0)
    setBookText('')
    setTextError(null)
    setActiveFootnote(null)
    setPreviewCommentary(null)

    if (!book?.textPath) return () => { cancelled = true }

    setTextLoading(true)
    fetch(`${import.meta.env.BASE_URL}${book.textPath}`)
      .then(res => {
        if (!res.ok) throw new Error('Book text not found')
        return res.text()
      })
      .then(raw => {
        if (!cancelled) setBookText(raw)
      })
      .catch(err => {
        if (!cancelled) setTextError(err.message)
      })
      .finally(() => {
        if (!cancelled) setTextLoading(false)
      })

    return () => { cancelled = true }
  }, [book?.textPath])

  useBackLayer(showNavigator, () => setShowNavigator(false))
  useBackLayer(Boolean(activeFootnote), () => setActiveFootnote(null))
  useBackLayer(Boolean(previewCommentary), () => setPreviewCommentary(null), {
    keep: 'book-commentary',
    onReopen: saved => { if (saved.verse) setPreviewCommentary(saved) },
  })
  useEffect(() => { if (previewCommentary) remember('book-commentary', previewCommentary) }, [previewCommentary])

  useEffect(() => {
    const incomingQuery = location.state?.searchQuery
    if (typeof incomingQuery === 'string' && incomingQuery.trim()) {
      setSearchQuery(incomingQuery)
    }

    if (Number.isInteger(location.state?.chapterIndex)) {
      pendingChapterRef.current = location.state.chapterIndex
    }
    // Back returns to the chapter that was open, not the one the link named.
    const left = isReturn(location.key) ? recall('book-chapter') : undefined
    if (left != null) pendingChapterRef.current = left
  }, [itemId, location.key])

  useEffect(() => {
    let cancelled = false
    setLinkedAudioParagraph(null)
    if (location.state?.audioParagraph) return
    const query = new URLSearchParams(location.search)
    const track = getAudioTrack(query.get('audioTrack'))
    const position = Number(query.get('at'))
    if (!query.has('at') || (track?.textBookId || track?.bookId) !== itemId || !Number.isFinite(position) || position < 0 || position > track.duration) return
    loadAudiobookTiming(track).then(timing => {
      const destination = audiobookDestination(track, timing, position)
      if (!cancelled && destination) {
        pendingChapterRef.current = destination.state.chapterIndex
        setLinkedAudioParagraph(destination.state.audioParagraph)
      }
    }).catch(() => {})
    return () => { cancelled = true }
  }, [itemId, location.key, location.search, location.state?.audioParagraph])

  useEffect(() => {
    let cancelled = false
    setPlayingTiming(null)
    if (playingTrack && !playingTrack.bible && (playingTrack.textBookId || playingTrack.bookId) === itemId) {
      loadAudiobookTiming(playingTrack).then(value => { if (!cancelled) setPlayingTiming(value) }).catch(() => {})
    }
    return () => { cancelled = true }
  }, [playingTrack?.id, itemId])

  const chapters = useMemo(() => resourceChapters || parseBookChapters(bookText), [resourceChapters, bookText])
  const audioParagraph = useMemo(() => matchingAudioParagraph(chapters, audioTarget), [chapters, audioTarget])
  const liveTarget = useMemo(() => activeAudiobookSentence(playingTrack, playingTiming, audio?.state.position), [playingTrack?.id, playingTiming, audio?.state.position])
  const liveParagraph = useMemo(() => matchingAudioParagraph(chapters, liveTarget), [chapters, liveTarget])
  const shownAudioParagraph = playingTiming ? liveParagraph : audioParagraph
  useEffect(() => {
    if (!playingTiming || !playingTrack) return
    return audio?.player.watchPositions?.(playingTrack.id, (playingTiming.sentenceSpans || []).flatMap(span => [span.start, span.end]))
  }, [playingTiming, playingTrack?.id, audio?.player])
  const footnotesById = useMemo(() => extractBookFootnotes(bookText), [bookText])
  const selectedChapter = chapters[selectedChapterIndex] || null
  const bookTracks = getBookAudioTracks(audioBook?.id)
  const linkedTrackId = new URLSearchParams(location.search).get('audioTrack')
  const preferredTrack = resourceBook ? bookTracks[selectedChapterIndex]
    : bookTracks.find(track => track.id === linkedTrackId) || bookTracks.find(track => track.id === audio?.state.trackId) || bookTracks[0]
  const [readerRecording, setReaderRecording] = useState(null)
  const readerTrack = readerRecording?.chapterIndex === selectedChapterIndex && readerRecording.bookId === itemId && readerRecording.preferredTrackId === preferredTrack?.id ? readerRecording.track : preferredTrack
  const readerTiming = readerRecording?.track.id === readerTrack?.id && readerRecording?.chapterIndex === selectedChapterIndex && readerRecording.bookId === itemId ? readerRecording.timing : null
  useEffect(() => {
    if (!audio?.settings.followBooks || audio.state.status !== 'playing' || !liveParagraph || textLoading || !progressReady) return
    if (selectedChapterIndex !== liveParagraph.chapterIndex) { setSelectedChapterIndex(liveParagraph.chapterIndex); return }
    const frame = requestAnimationFrame(() => {
      const paragraph = document.querySelector('[data-audio-sentence="true"]')
      const rect = paragraph?.getBoundingClientRect()
      if (rect) keepReadingSentenceVisible(rect)
    })
    return () => cancelAnimationFrame(frame)
    // Timings can arrive after the chapter has rendered, introducing the active
    // sentence without advancing playback to a different sentence yet.
  }, [liveParagraph?.chapterIndex, liveParagraph?.paragraphIndex, liveParagraph?.textStart, selectedChapterIndex, readerTiming, audio?.settings.followBooks, audio?.state.status, textLoading, progressReady])
  useEffect(() => {
    let cancelled = false
    const matchesChapter = timing => timing?.textBookId === itemId && timing?.sentenceSpans?.some(span => {
      const paragraph = timing.paragraphs[span.paragraph]
      return paragraph?.chapterIndex === selectedChapterIndex && selectedChapter?.paragraphs[paragraph.paragraphIndex] === paragraph.text
    })
    const load = async () => {
      if (!preferredTrack) { setReaderRecording(null); return }
      let timing = await loadAudiobookTiming(preferredTrack).catch(() => null)
      let track = preferredTrack
      if (!matchesChapter(timing) && !resourceBook) {
        // LibriVox track numbers need not equal printed chapter numbers.
        // Use exact paragraph mappings to select a recording in this edition.
        const candidates = bookTracks.filter(candidate => candidate.editionId === preferredTrack.editionId && candidate.id !== preferredTrack.id)
        const results = await Promise.allSettled(candidates.map(async candidate => ({ track: candidate, timing: await loadAudiobookTiming(candidate) })))
        const found = results.find(result => result.status === 'fulfilled' && matchesChapter(result.value.timing))
        if (found) { track = found.value.track; timing = found.value.timing }
      }
      if (!cancelled) setReaderRecording({ bookId: itemId, chapterIndex: selectedChapterIndex, preferredTrackId: preferredTrack.id, track, timing: matchesChapter(timing) ? timing : null })
    }
    load()
    return () => { cancelled = true }
  }, [preferredTrack?.id, itemId, selectedChapterIndex, selectedChapter])
  const seekSentence = async start => {
    if (!audio || !readerTrack) return
    if (audio.state.trackId !== readerTrack.id || audio.state.status !== 'playing') await audio.player.play(readerTrack.id)
    audio.player.seek(start)
  }
  const selectedChapterNumber = extractChapterNumber(selectedChapter?.title || '')

  const chapterEntries = useMemo(
    () =>
      chapters.map((chapter, index) => {
        const { bookLabel, chapterLabel } = splitChapterTitle(chapter.title)
        return {
          index,
          fullTitle: chapter.title,
          chapterLabel,
          groupKey: bookLabel || 'Front Matter',
        }
      }),
    [chapters]
  )

  const bookGroups = useMemo(() => {
    const seen = new Set()
    const ordered = []
    for (const entry of chapterEntries) {
      if (!seen.has(entry.groupKey)) {
        seen.add(entry.groupKey)
        ordered.push(entry.groupKey)
      }
    }
    return ordered
  }, [chapterEntries])

  const selectedEntry = chapterEntries.find(entry => entry.index === selectedChapterIndex) || null
  const currentResourceBookmarked = resourceBookmarks.some(
    item => item.resourceId === book?.id && item.chapterIndex === selectedChapterIndex && item.paragraphIndex == null
  )
  const selectedBookGroup = selectedEntry?.groupKey || bookGroups[0] || null
  const shouldShowBookSelector = bookGroups.length > 1

  useEffect(() => {
    if (selectedChapterIndex > 0 && selectedChapterIndex >= chapters.length) {
      setSelectedChapterIndex(0)
    }
  }, [chapters.length, selectedChapterIndex])

  useEffect(() => {
    // A CSS smooth reset can finish after audio following has positioned the
    // new chapter's sentence, hiding it again until the next sentence starts.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [itemId, selectedChapterIndex])

  useEffect(() => {
    if (pendingChapterRef.current == null || chapters.length === 0) return
    if (audioTarget && !matchingAudioParagraph(chapters, audioTarget)) { pendingChapterRef.current = null; return }
    const clamped = Math.max(0, Math.min(pendingChapterRef.current, chapters.length - 1))
    setSelectedChapterIndex(clamped)
    pendingChapterRef.current = null
  }, [chapters.length, location.key, audioTarget])

  useEffect(() => {
    if (!shouldShowBookSelector) {
      setNavigatorGroup(null)
      return
    }

    if (!navigatorGroup || !bookGroups.includes(navigatorGroup)) {
      setNavigatorGroup(selectedBookGroup || bookGroups[0] || null)
    }
  }, [bookGroups, navigatorGroup, selectedBookGroup, shouldShowBookSelector])

  useEffect(() => {
    if (audio?.state.status === 'playing' && playingTiming) return
    if (textLoading || !audioParagraph || selectedChapterIndex !== audioParagraph.chapterIndex) return
    const frame = requestAnimationFrame(() => {
      const paragraph = document.getElementById(`book-paragraph-${audioParagraph.paragraphIndex}`)
      paragraph?.scrollIntoView({ block: 'center', behavior: 'instant' })
      paragraph?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [audioParagraph, selectedChapterIndex, location.key, textLoading, playingTiming, audio?.state.status])

  const navigatorChapterEntries = shouldShowBookSelector
    ? chapterEntries.filter(entry => entry.groupKey === (navigatorGroup || selectedBookGroup))
    : chapterEntries

  useEffect(() => {
    let cancelled = false
    const restoreProgress = async () => {
      if (!book?.id || chapters.length === 0) return
      if (Number.isInteger(location.state?.chapterIndex) || (isReturn(location.key) && recall('book-chapter') != null) || new URLSearchParams(location.search).has('audioTrack')) {
        setProgressReady(true)
        return
      }
      try {
        const progress = await getReaderProgress()
        const resourceProgress = progress.resources?.[book.id]
        if (!cancelled && resourceProgress && Number.isInteger(resourceProgress.chapterIndex)) {
          const nextIndex = Math.max(0, Math.min(chapters.length - 1, resourceProgress.chapterIndex))
          setSelectedChapterIndex(nextIndex)
        }
      } catch {} finally { if (!cancelled) setProgressReady(true) }
    }
    restoreProgress()
    return () => { cancelled = true }
  }, [book?.id, chapters.length, location.key])

  useEffect(() => {
    if (progressReady && chapters.length) remember('book-chapter', selectedChapterIndex, location.key)
  }, [progressReady, chapters.length, selectedChapterIndex, location.key])

  useEffect(() => {
    if (!progressReady || !book?.id || chapters.length === 0) return
    saveResourceProgress(book.id, selectedChapterIndex, selectedEntry?.chapterLabel || selectedChapter?.title || '').catch(() => {})
  }, [progressReady, book?.id, chapters.length, selectedChapterIndex, selectedEntry?.chapterLabel, selectedChapter?.title])

  useEffect(() => {
    let cancelled = false
    getResourceBookmarks()
      .then(items => { if (!cancelled) setResourceBookmarks(Array.isArray(items) ? items : []) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [book?.id])

  const handleToggleResourceBookmark = async (place = null) => {
    if (!book?.id) return
    setBookmarkStatus('')
    try {
      const result = await toggleResourceBookmark({
        ...(place || {}),
        resourceId: book.id,
        title: book.title,
        author: book.author,
        chapterIndex: place?.chapterIndex ?? selectedChapterIndex,
        chapterLabel: place?.chapterLabel || selectedEntry?.chapterLabel || selectedChapter?.title || 'Section',
      })
      setResourceBookmarks(result.bookmarks)
      setBookmarkStatus(result.bookmarked ? (place ? 'Place bookmarked.' : 'Section bookmarked.') : 'Bookmark removed.')
      setPlaceSelection(null)
      window.getSelection()?.removeAllRanges()
    } catch (error) {
      setBookmarkStatus(error.message || 'Could not update section bookmark.')
    }
  }

  useEffect(() => {
    setNativeTextSelectionMenuSuppressed(true)
    return () => { setNativeTextSelectionMenuSuppressed(false) }
  }, [])

  useEffect(() => {
    setPlaceSelection(null)
    let timer
    const capture = () => {
      clearTimeout(timer)
      timer = setTimeout(() => setPlaceSelection(captureResourceTextSelection(window.getSelection(), readingRef.current)), 120)
    }
    document.addEventListener('selectionchange', capture)
    return () => { clearTimeout(timer); document.removeEventListener('selectionchange', capture) }
  }, [selectedChapterIndex, book?.id])

  useEffect(() => {
    if (!activePlaceBookmark || activePlaceBookmark.chapterIndex !== selectedChapterIndex) return
    const frame = requestAnimationFrame(() => {
      readingRef.current?.querySelector('[data-bookmark-place]')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [activePlaceBookmark, selectedChapterIndex, selectedChapter])

  const activeTrackLabel = useMemo(() => {
    if (!selectedChapterNumber || !Array.isArray(book?.librivoxChapterRanges)) return null
    const range = book.librivoxChapterRanges.find(
      item => selectedChapterNumber >= item.start && selectedChapterNumber <= item.end
    )
    return range?.label || null
  }, [book?.librivoxChapterRanges, selectedChapterNumber])

  const activeLibrivox = useMemo(() => {
    if (Array.isArray(audioBook?.librivoxVolumes) && audioBook.librivoxVolumes.length) {
      const internalBookNumber = parseInternalBookNumber(selectedBookGroup)
      if (internalBookNumber != null) {
        const matched = audioBook.librivoxVolumes.find(
          volume =>
            internalBookNumber >= volume.startBook &&
            internalBookNumber <= volume.endBook
        )
        if (matched) return matched
      }
      return audioBook.librivoxVolumes[0]
    }
    return audioBook?.librivox || null
  }, [audioBook?.librivox, audioBook?.librivoxVolumes, selectedBookGroup])

  const searchState = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return { items: [], capped: false }
    const MAX_RESULTS = 200

    const results = []
    let capped = false

    outer:
    for (const chapter of chapterEntries) {
      const chapterData = chapters[chapter.index]
      if (!chapterData) continue

      for (let pIndex = 0; pIndex < chapterData.paragraphs.length; pIndex += 1) {
        const paragraph = chapterData.paragraphs[pIndex]
        if (!paragraph || !paragraph.toLowerCase().includes(query)) continue

        results.push({
          chapterIndex: chapter.index,
          chapterLabel: chapter.chapterLabel,
          groupKey: chapter.groupKey,
          paragraphIndex: pIndex,
          snippet: makeSearchSnippet(paragraph, query),
        })

        if (results.length >= MAX_RESULTS) {
          capped = true
          break outer
        }
      }
    }

    return { items: results, capped }
  }, [chapters, chapterEntries, searchQuery])
  const searchResults = searchState.items
  const searchCapped = searchState.capped

  useEffect(() => {
    const trimmedQuery = searchQuery.trim()
    const requestId = ++crossSearchRequestRef.current

    if (!trimmedQuery) {
      setOtherBookResults([])
      setBibleResults([])
      setCommentaryResults([])
      setCrossSearchLoading(false)
      setCrossSearchCapped({ books: false, bible: false, commentary: false })
      return
    }

    const timer = setTimeout(async () => {
      setCrossSearchLoading(true)
      let bookMatches = { otherBooks: [], capped: false }
      const bibleMatches = searchBibleVerses(bibleSearchData, trimmedQuery, { maxResults: 200 })
      let commentaryMatches = { items: [], capped: false }
      try {
        ;[bookMatches, commentaryMatches] = await Promise.all([
          searchBookLibrary(trimmedQuery, { currentBookId: book?.id, maxResults: 200, maxPerBook: 80 }),
          searchCommentaryLibrary(trimmedQuery, { maxResults: 200 }),
        ])
      } catch (error) {
        console.warn('Cross-library search failed', error)
      }

      if (requestId !== crossSearchRequestRef.current) return

      setOtherBookResults(bookMatches.otherBooks)
      setBibleResults(bibleMatches.items)
      setCommentaryResults(commentaryMatches.items)
      setCrossSearchCapped({
        books: bookMatches.capped,
        bible: bibleMatches.capped,
        commentary: commentaryMatches.capped,
      })
      setCrossSearchLoading(false)
    }, 180)

    return () => clearTimeout(timer)
  }, [book?.id, searchQuery, bibleSearchData])

  useEffect(() => {
    setActiveSearchResultIndex(0)
  }, [searchQuery])

  const activeSearchResult = searchResults[activeSearchResultIndex] || null

  const jumpToSearchResult = (resultIndex) => {
    if (resultIndex < 0 || resultIndex >= searchResults.length) return
    const result = searchResults[resultIndex]
    setSelectedChapterIndex(result.chapterIndex)
    setActiveSearchResultIndex(resultIndex)
  }

  const moveSearchCursor = (delta) => {
    if (!searchResults.length) return
    const nextIndex = (activeSearchResultIndex + delta + searchResults.length) % searchResults.length
    jumpToSearchResult(nextIndex)
  }

  const clearSearch = () => {
    setSearchQuery('')
    setActiveSearchResultIndex(0)
  }

  const openOtherBookResult = (result) => {
    navigate(`/resources/books/${result.bookId}`, {
      state: {
        searchQuery,
        chapterIndex: result.chapterIndex,
      },
    })
  }

  const openBibleResult = (result) => {
    navigate(`/${bookToSlug(result.book)}/${result.chapter}`)
  }

  const openCommentaryResult = (result) => {
    const commentaryBook = result.book || 'Revelation'
    const commentaryChapter = result.verses?.[0]?.chapter || result.chapter || 1
    navigate(`/${bookToSlug(commentaryBook)}/${commentaryChapter}`)
  }

  const goToPreviousChapter = () => {
    setSelectedChapterIndex(prev => Math.max(prev - 1, 0))
  }

  const goToNextChapter = () => {
    setSelectedChapterIndex(prev => Math.min(prev + 1, chapters.length - 1))
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-background dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">📚</p>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">Book not found</h2>
          <button
            onClick={() => navigate('/resources/books')}
            className="text-primary dark:text-blue-400 hover:underline"
          >
            Back to Books
          </button>
        </div>
      </div>
    )
  }

  const yearDisplay = book.year ? (book.year < 1000 ? `${book.year} AD` : `${book.year}`) : ''
  const sourceLabel = book.textUrl?.includes('gutenberg.org') ? 'Gutenberg ↗' : 'Source text ↗'
  const tagColors = book.tag ? TAG_COLORS[book.tag] : null
  const hasChapters = !textLoading && !textError && chapters.length > 0
  const totalSearchResults = searchResults.length + otherBookResults.length + bibleResults.length + commentaryResults.length
  const isSearchMode = Boolean(searchQuery.trim())
  const hasLimitedResults = searchCapped || crossSearchCapped.books || crossSearchCapped.bible || crossSearchCapped.commentary
  const activeFootnoteText = activeFootnote ? footnotesById[activeFootnote.id] || null : null
  const activeFootnoteBibleRef = activeFootnoteText ? parseBibleRefFromFootnote(activeFootnoteText) : null

  const openFootnote = (id) => {
    setActiveFootnote({ id })
  }

  const getVerseText = (bookName, chapter, verse) =>
    bibleSearchData?.books
      ?.find(b => b.name === bookName)
      ?.chapters?.find(c => c.number === chapter)
      ?.verses?.find(v => v.number === verse)
      ?.text || ''

  const openFootnoteCommentary = () => {
    if (!activeFootnoteBibleRef) return
    const verseText = getVerseText(
      activeFootnoteBibleRef.book,
      activeFootnoteBibleRef.chapter,
      activeFootnoteBibleRef.verse
    )
    setPreviewCommentary({
      ...activeFootnoteBibleRef,
      text: verseText,
    })
    setActiveFootnote(null)
  }

  useEffect(() => {
    if (!previewCommentary) return
    let cancelled = false

    const loadPreviewCommentary = async () => {
      setPreviewCommentaryLoading(true)
      try {
        const updatedAuthors = await loadCommentaryForBook(previewCommentary.book, previewAuthorsData)
        if (cancelled) return
        setPreviewAuthorsData(updatedAuthors)
        const selection = pickCommentarySelection(
          updatedAuthors,
          previewCommentary.book,
          previewCommentary.chapter,
          previewSelectedAuthor
        )
        setPreviewSelectedAuthor(selection.authorId)
        setPreviewSelectedWork(selection.workId)
      } catch (error) {
        console.warn('Failed to load preview commentary', error)
      } finally {
        if (!cancelled) setPreviewCommentaryLoading(false)
      }
    }

    loadPreviewCommentary()
    return () => { cancelled = true }
  }, [previewCommentary?.book, previewCommentary?.chapter])

  const handlePreviewAuthorChange = (authorId) => {
    setPreviewSelectedAuthor(authorId)
    if (!previewCommentary) return
    const author = previewAuthorsData.find(a => a.id === authorId)
    if (!author) {
      setPreviewSelectedWork(null)
      return
    }
    const worksForBook = author.works.filter(w => w.book === previewCommentary.book)
    const preferredWork = worksForBook.find(
      work => Array.isArray(work.commentaries) && work.commentaries.some(c => c.chapter === previewCommentary.chapter)
    ) || worksForBook[0] || null
    setPreviewSelectedWork(preferredWork?.id || null)
  }

  return (
    <div className="min-h-screen bg-background dark:bg-black">
      {/* Header */}
      <header data-book-reader-header className="bg-primary text-white shadow-lg sticky top-0 z-40 safe-area-top">
        <div className="px-4 sm:px-6 h-14 flex items-center gap-3">
          <button
            onClick={() => navigate('/resources/books')}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0"
          >
            <span className="text-lg">{'\u2190'}</span>
          </button>

          <div className="min-w-0 flex-1 sm:flex-none">
            <h1 className="text-base sm:text-lg font-bold heading-text truncate max-w-[190px] sm:max-w-[260px]">
              {book.title}
            </h1>
          </div>

          {hasChapters && (
            <form
              onSubmit={(event) => {
                event.preventDefault()
                searchInputRef.current?.blur()
                setIsSearchFocused(false)
                if (searchResults.length) jumpToSearchResult(activeSearchResult ? activeSearchResultIndex : 0)
              }}
              className="flex-1 min-w-[72px] max-w-xl"
            >
              <div className={`flex items-center bg-white/10 rounded-lg transition-all ${isSearchFocused ? 'ring-2 ring-white/50' : ''}`}>
                <input
                  ref={searchInputRef}
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search this entire work..."
                  className="flex-1 bg-transparent px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base text-white placeholder-blue-200 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-white/10 rounded-r-lg transition-colors"
                >
                  🔍
                </button>
              </div>
            </form>
          )}
          <ReaderSettings
            textSize={textSize} onTextSizeChange={setTextSize}
            verseMode={verseMode} onVerseModeChange={setVerseMode}
            onMoreSettingsClick={() => navigate('/settings/advanced')}
          />
        </div>
      </header>

      <main className={`container mx-auto ${isSearchMode ? 'max-w-3xl' : 'max-w-2xl'} px-4 sm:px-6 py-6 pb-28`}>
        {isSearchMode && (
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="heading-text text-2xl font-bold text-primary dark:text-blue-400">
                  Search Results
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {totalSearchResults === 0
                    ? <>No results found for "{searchQuery}"</>
                    : <>
                        Found {totalSearchResults} result{totalSearchResults === 1 ? '' : 's'} for "{searchQuery}"
                        {hasLimitedResults && (
                          <span className="text-xs text-amber-600 dark:text-amber-400"> (results limited — try a more specific search)</span>
                        )}
                      </>
                  }
                </p>
              </div>
              <button
                onClick={clearSearch}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
              >
                Clear Search
              </button>
            </div>

            {crossSearchLoading && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 animate-pulse">
                Searching other books, Bible, and commentary...
              </p>
            )}

            {totalSearchResults > 0 ? (
              <div className="space-y-2">
                {searchResults.length > 0 && (
                  <>
                    <div className="flex items-center justify-between mt-1 mb-1">
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        This Book ({searchResults.length})
                      </p>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => moveSearchCursor(-1)}
                          disabled={!searchResults.length}
                          className="px-2 py-1 text-xs rounded-md border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-gray-800"
                        >
                          ↑
                        </button>
                        <button
                          onClick={() => moveSearchCursor(1)}
                          disabled={!searchResults.length}
                          className="px-2 py-1 text-xs rounded-md border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-gray-800"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                    {searchResults.map((result, index) => (
                      <button
                        key={`${result.chapterIndex}-${result.paragraphIndex}-${index}`}
                        onClick={() => {
                          jumpToSearchResult(index)
                          setSearchQuery('')
                        }}
                        className={`w-full text-left p-3 rounded-lg border transition-colors ${
                          index === activeSearchResultIndex
                            ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700'
                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                        }`}
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                          {result.groupKey !== 'Front Matter' ? `${result.groupKey} · ` : ''}{result.chapterLabel}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {highlightText(result.snippet, searchQuery)}
                        </p>
                      </button>
                    ))}
                  </>
                )}

                {otherBookResults.length > 0 && (
                  <>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-3 mb-1">
                      Other Books ({otherBookResults.length})
                    </p>
                    {otherBookResults.map((result, index) => (
                      <button
                        key={`other-book-${result.bookId}-${result.chapterIndex}-${result.paragraphIndex}-${index}`}
                        onClick={() => openOtherBookResult(result)}
                        className="w-full text-left p-3 rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                          {result.bookTitle} · {result.groupKey !== 'Front Matter' ? `${result.groupKey} · ` : ''}{result.chapterLabel}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {highlightText(result.snippet, searchQuery)}
                        </p>
                      </button>
                    ))}
                  </>
                )}

                {bibleResults.length > 0 && (
                  <>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-3 mb-1">
                      Bible ({bibleResults.length})
                    </p>
                    {bibleResults.map((result, index) => (
                      <button
                        key={`bible-${result.book}-${result.chapter}-${result.verse}-${index}`}
                        onClick={() => openBibleResult(result)}
                        className="w-full text-left p-3 rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                          {result.book} {result.chapter}:{result.verse}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {highlightText(result.text, searchQuery)}
                        </p>
                      </button>
                    ))}
                  </>
                )}

                {commentaryResults.length > 0 && (
                  <>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-3 mb-1">
                      Commentary ({commentaryResults.length})
                    </p>
                    {commentaryResults.map((result, index) => (
                      <button
                        key={`commentary-${result.id || index}`}
                        onClick={() => openCommentaryResult(result)}
                        className="w-full text-left p-3 rounded-lg border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                          {result.authorName ? `${result.authorName} · ` : ''}{result.reference}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                          {highlightText(result.snippet, searchQuery)}
                        </p>
                      </button>
                    ))}
                  </>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <p className="text-4xl mb-4">🔍</p>
                <p>No results found. Try a different search term.</p>
              </div>
            )}
          </section>
        )}

        {!isSearchMode && (
          <>
        {/* Book info */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 heading-text">
            {book.title}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {[book.author, yearDisplay].filter(Boolean).join(' · ')}
          </p>
          {tagColors && (
            <div className="mt-2">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors.bg} ${tagColors.text}`}>
                {book.tag}
              </span>
            </div>
          )}
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-3 max-w-md mx-auto">
            {book.description}
          </p>
        </div>

        {book.editionLabel && <div className="text-center text-sm mb-4">
          <p>{book.editionLabel}</p>
          {alternativeEdition && <button type="button" className="text-primary underline mt-2" onClick={() => navigate(`/resources/books/${alternativeEdition.id}`)}>Read {alternativeEdition.editionLabel}</button>}
        </div>}

        <hr className="border-gray-200 dark:border-gray-700 mb-6" />

        {activeLibrivox && <BookAudioPanel key={`${book.id}:${activeLibrivox.archiveId || ''}`} bookId={audioBook.id} editionId={activeLibrivox.archiveId} />}
        {downloadControls}

        {/* In-app Book Text */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-black p-3 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">📖</span>
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">Read in App</h3>
            </div>
            <div className="flex items-center gap-2">
              {chapters.length > 0 && (
                <button
                  onClick={() => handleToggleResourceBookmark()}
                  className={`text-xs px-2 py-1 rounded-lg border transition-colors ${currentResourceBookmarked ? 'border-amber-300 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300' : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                >
                  {currentResourceBookmarked ? '★ Section' : '☆ Section'}
                </button>
              )}
            {book.textUrl && (
              <a
                href={book.textUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary dark:text-blue-400 hover:underline whitespace-nowrap"
              >
                {sourceLabel}
              </a>
            )}
            </div>
          </div>

          {resourceBookmarks.some(item => item.resourceId === book.id) && (
            <details className="mb-4 w-full text-sm text-gray-700 dark:text-gray-200">
              <summary className="min-h-11 cursor-pointer py-3">Bookmarks in this book</summary>
              <div className="space-y-2">
                {resourceBookmarks.filter(item => item.resourceId === book.id).map(item => (
                  <div key={item.id} className="flex gap-2">
                    <button type="button" className="min-h-11 flex-1 rounded border border-gray-200 p-2 text-left dark:border-gray-700" onClick={() => { setSelectedChapterIndex(item.chapterIndex); setActivePlaceBookmark(item.paragraphIndex == null ? null : item); if (item.paragraphIndex == null) readingRef.current?.scrollIntoView({ block: 'start' }) }}>
                      {item.chapterLabel}{item.selectedText && <span className="ml-2 text-amber-700 dark:text-amber-300">“{item.selectedText}”</span>}
                    </button>
                    <button type="button" aria-label={`Remove bookmark ${item.selectedText || item.chapterLabel}`} className="min-h-11 px-3" onClick={() => handleToggleResourceBookmark(item)}>✕</button>
                  </div>
                ))}
              </div>
            </details>
          )}

          {verseMode && <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">{readerTiming ? 'Tap a sentence to play from there.' : 'Sentence seeking is available for recordings with matching text timings.'}</p>}

          {bookmarkStatus && (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-3">{bookmarkStatus}</p>
          )}

          {textLoading && (
            <p className="text-sm text-gray-500 dark:text-gray-400 animate-pulse">Loading book text…</p>
          )}

          {textError && !textLoading && (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p>Could not load the local text for this book.</p>
              {book.textUrl && (
                <p className="mt-2">
                  Use the Gutenberg link above as a fallback.
                </p>
              )}
            </div>
          )}

          {!textLoading && !textError && chapters.length === 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400">No local text is available for this book yet.</p>
          )}

          {!textLoading && !textError && chapters.length > 0 && (
            <>
              {selectedChapter && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {shouldShowBookSelector && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-medium">
                        {selectedBookGroup}
                      </span>
                    )}
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {selectedEntry?.chapterLabel || selectedChapter.title}
                    </h4>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 font-medium">
                      {selectedChapterIndex + 1} / {chapters.length}
                    </span>
                    {activeTrackLabel && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 font-medium">
                        {activeTrackLabel}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {audioTarget && <p role="status" className="mb-3 text-sm text-gray-500 dark:text-gray-400">{audioParagraph ? 'Nearby passage from the recording. The narrator may use a different translation; this is an automatic paragraph match.' : 'The book text has changed, so the recorded location could not be verified.'}</p>}
              <div ref={readingRef} className="reader-content space-y-4" style={{ fontSize: `${textSize}px` }}>
                {(selectedChapter?.paragraphs || []).map((paragraph, index) => {
                  const current = liveParagraph?.chapterIndex === selectedChapterIndex && liveParagraph?.paragraphIndex === index
                  const spans = readerTiming?.sentenceSpans?.filter(span => {
                    const source = readerTiming.paragraphs[span.paragraph]
                    return source?.chapterIndex === selectedChapterIndex && source.paragraphIndex === index && source.text === paragraph
                  }) || []
                  const render = (text, offset = 0) => {
                    const display = value => renderParagraphWithFootnotes(value, searchQuery, footnotesById, openFootnote)
                    const bookmark = activePlaceBookmark
                    if (!bookmark || bookmark.chapterIndex !== selectedChapterIndex || bookmark.paragraphIndex !== index) return display(text)
                    const start = findResourceBookmarkOffset(bookmark, paragraph)
                    if (start == null) return display(text)
                    const localStart = Math.max(0, start - offset)
                    const localEnd = Math.min(text.length, start + bookmark.selectedText.length - offset)
                    if (localEnd <= localStart) return display(text)
                    return <>{display(text.slice(0, localStart))}<mark data-bookmark-place className="bg-amber-200 text-amber-950 dark:bg-amber-800 dark:text-amber-100">{display(text.slice(localStart, localEnd))}</mark>{display(text.slice(localEnd))}</>
                  }
                  return <p key={index} id={`book-paragraph-${index}`} data-book-paragraph={index} tabIndex={-1}
                    data-audio-paragraph={shownAudioParagraph?.chapterIndex === selectedChapterIndex && shownAudioParagraph?.paragraphIndex === index ? 'true' : undefined}
                    data-audio-following={playingTiming ? 'true' : undefined} className="book-text-paragraph text-gray-800 dark:text-gray-200 leading-[1.8]">
                    <RecordedSentenceText text={paragraph} spans={spans} activeStart={current ? liveParagraph.textStart : undefined} verseMode={verseMode} renderText={render} onSeek={seekSentence} />
                  </p>
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer nav */}
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate('/resources/books')}
            className="text-sm text-primary dark:text-blue-400 hover:underline"
          >
            {'\u2190'} Back to Books
          </button>
        </div>

        {activeFootnote && (
          <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[min(92vw,420px)] rounded-xl border border-blue-200 dark:border-blue-700 bg-white dark:bg-gray-800 shadow-xl p-4">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className="text-sm font-semibold text-primary dark:text-blue-300">
                Footnote [{activeFootnote.id}]
              </h4>
              <button
                onClick={() => setActiveFootnote(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-sm"
                aria-label="Close footnote"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
              {activeFootnoteText || 'Footnote text not found in this source.'}
            </p>
            {activeFootnoteBibleRef && (
              <button
                onClick={openFootnoteCommentary}
                className="mt-3 inline-flex items-center gap-1 text-sm text-primary dark:text-blue-300 hover:underline"
              >
                📖 Preview Commentary: {activeFootnoteBibleRef.book} {activeFootnoteBibleRef.chapter}:{activeFootnoteBibleRef.verse}
              </button>
            )}
          </div>
        )}
          </>
        )}
      </main>

      {playingTrack && !playingTrack.bible && (playingTrack.textBookId || playingTrack.bookId) === itemId && audio?.state.status === 'playing' && <button type="button" className="book-audio-rewind" aria-label="Rewind 10 seconds" onClick={() => audio.player.seek(audio.state.position - 10)}>−10</button>}
      {placeSelection && (
        <section role="region" aria-label="Selected book text actions" className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-3 shadow-xl safe-area-bottom dark:border-gray-700 dark:bg-black" onPointerDown={event => event.preventDefault()}>
          <p className="mb-2 truncate text-center text-sm text-gray-700 dark:text-gray-200">“{placeSelection.selectedText}”</p>
          <div className="mx-auto flex max-w-md gap-2">
            <button type="button" className="min-h-11 flex-1 rounded border border-gray-300 dark:border-gray-700" onClick={() => { setPlaceSelection(null); window.getSelection()?.removeAllRanges() }}>Cancel</button>
            <button type="button" className="min-h-11 flex-1 rounded border border-gray-300 dark:border-gray-700" onClick={() => writeTextToClipboard(placeSelection.selectedText).then(() => setBookmarkStatus('Text copied.')).catch(() => setBookmarkStatus('Could not copy text.'))}>Copy</button>
            <button type="button" className="min-h-11 flex-1 rounded bg-primary text-white" onClick={() => handleToggleResourceBookmark(placeSelection)}>Bookmark place</button>
          </div>
        </section>
      )}

      {/* Bible-style bottom chapter navigation */}
      {hasChapters && !isSearchMode && (
        <>
          <nav data-book-reader-footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-40 safe-area-bottom">
            <div className="flex items-center justify-between h-14 px-2">
              <button
                onClick={goToPreviousChapter}
                disabled={selectedChapterIndex === 0}
                className="flex items-center justify-center w-14 h-full text-primary dark:text-blue-400 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed active:bg-gray-100 dark:active:bg-gray-700 transition-colors"
                aria-label="Previous chapter"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <AudioPlayButton track={readerTrack} label="book" />
              <NavigationWheel
                onClick={() => setShowNavigator(true)}
                className="flex-1 flex items-center justify-center gap-2 h-full mx-2 rounded-lg active:bg-gray-100 dark:active:bg-gray-700 transition-colors"
              >
                <span className="text-base font-semibold text-gray-800 dark:text-gray-200 truncate max-w-[220px]">
                  {selectedEntry?.chapterLabel || selectedChapter?.title || 'Select chapter'}
                </span>
                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </NavigationWheel>

              <button
                onClick={goToNextChapter}
                disabled={selectedChapterIndex >= chapters.length - 1}
                className="flex items-center justify-center w-14 h-full text-primary dark:text-blue-400 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed active:bg-gray-100 dark:active:bg-gray-700 transition-colors"
                aria-label="Next chapter"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </nav>

          {showNavigator && (
            <div className="fixed inset-0 z-50">
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setShowNavigator(false)}
              />

              <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-800 rounded-t-2xl shadow-2xl animate-slide-up safe-area-bottom max-h-[80vh] flex flex-col">
                <div className="flex justify-center py-3 flex-shrink-0">
                  <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
                </div>

                <div className="px-4 pb-3 border-b border-gray-100 dark:border-gray-700 flex-shrink-0">
                  <h3 className="text-lg font-semibold text-center text-gray-800 dark:text-gray-200">Navigate Chapters</h3>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {shouldShowBookSelector && (
                    <div>
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Book Section</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {bookGroups.map(group => (
                          <button
                            key={group}
                            onClick={() => setNavigatorGroup(group)}
                            className={`px-3 py-2 rounded-lg text-sm border text-left ${group === (navigatorGroup || selectedBookGroup) ? 'bg-primary text-white border-primary' : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                          >
                            {group}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Chapter</p>
                    <div className="space-y-1.5">
                      {navigatorChapterEntries.map(entry => (
                        <button
                          key={`${entry.fullTitle}-${entry.index}`}
                          onClick={() => {
                            setSelectedChapterIndex(entry.index)
                            setShowNavigator(false)
                          }}
                          className={`w-full px-3 py-2.5 rounded-lg text-left text-sm leading-snug border ${entry.index === selectedChapterIndex ? 'bg-primary/10 dark:bg-blue-500/20 text-primary dark:text-blue-300 border-primary/40' : 'border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                        >
                          {entry.chapterLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex-shrink-0">
                  <button
                    onClick={() => setShowNavigator(false)}
                    className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium active:bg-gray-200 dark:active:bg-gray-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {previewCommentary && (
        <CommentarySidebar
          chapter={previewCommentary.chapter}
          bookName={previewCommentary.book}
          authors={previewAuthorsData}
          selectedAuthor={previewSelectedAuthor}
          selectedWork={previewSelectedWork}
          onAuthorChange={handlePreviewAuthorChange}
          onWorkChange={setPreviewSelectedWork}
          onClose={() => setPreviewCommentary(null)}
          loading={previewCommentaryLoading}
          selectedVerse={{
            chapter: previewCommentary.chapter,
            verse: previewCommentary.verse,
            text: previewCommentary.text,
          }}
          translationId={DEFAULT_TRANSLATION}
          bibleData={bibleSearchData}
          commentaryTextSize={14}
          sidebarWidth={previewSidebarWidth}
          onSidebarWidthChange={setPreviewSidebarWidth}
          isBookmarked={() => false}
          onBookmarkVerse={() => {}}
          isCommentaryBookmarked={() => false}
          onBookmarkCommentary={() => {}}
          notes={[]}
          showGoToButton
          onGoToVerse={() => {
            navigate(`/${bookToSlug(previewCommentary.book)}/${previewCommentary.chapter}`, {
              state: {
                openCommentaryVerse: {
                  book: previewCommentary.book,
                  chapter: previewCommentary.chapter,
                  verse: previewCommentary.verse,
                  source: 'book-footnote',
                },
              },
            })
          }}
        />
      )}
    </div>
  )
}

export default function BookViewer() {
  const { itemId } = useParams()
  // A different edition has different chapter indexes. Never persist the old
  // reader's chapter under the newly selected resource ID while its text loads.
  return <BookReader key={itemId} />
}
