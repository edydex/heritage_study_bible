import { readerBookName } from './utils/localizedBookNames.js'
import useBibleAudio from './components/audio/useBibleAudio'
import AudioPlayButton from './components/audio/AudioPlayButton'
import { lazy, Suspense, useState, useEffect, useRef, useCallback, useMemo, useLayoutEffect } from 'react'
import { HashRouter as Router, Routes, Route, Navigate, useLocation, useParams, useNavigate, Link } from 'react-router-dom'
import Header from './components/Header'
import AudioProvider, { useHeritageAudio } from './components/audio/AudioProvider'
import HomeRedirect from './components/HomeRedirect'
import BibleChapter from './components/BibleChapter'
import ParallelBibleChapter from './components/ParallelBibleChapter'
import { ReaderActionsContext } from './components/readerActions'
import CommentarySidebar from './components/CommentarySidebar'
import BookmarkManager from './components/BookmarkManager'
import SearchResults from './components/SearchResults'
import BottomNav from './components/BottomNav'
import VerseSelectionBar from './components/VerseSelectionBar'
import TextSelectionBar from './components/TextSelectionBar'
import ResourcesModal from './components/ResourcesModal'
import BookReferenceChooser from './components/BookReferenceChooser'
import { useBookmarks } from './hooks/useBookmarks'
import { useAutomaticSync } from './hooks/useAutomaticSync'
import { bibleBooks } from './data/bible-books.js'
import { translations, parallelTranslations, DEFAULT_TRANSLATION, loadTranslation, loadTranslationLayout } from './data/translations'
import { readStoredGreekSource, storeGreekSource, TEXTUS_RECEPTUS, NESTLE_1904 } from './data/originalLanguages'
import { authors as initialAuthors, loadCommentaryForBook, getAuthorsForBook, hasAnyCommentary } from './data/authors'
import { getBookReferenceChoices, parseBibleReference } from './utils/parseBibleReference'
import { searchBibleVerses, searchBookLibrary, searchCommentaryLibrary } from './utils/librarySearch'
import { canGoBack, goBack, hasLayer, isReturn, keptLayer, noteRoute, recall, remember } from './services/backHistory'
import { useBackLayer, useHistoryVisit } from './hooks/useBackLayer'
import { onReaderInput } from './utils/readingScroll'
import { followLink, linkChoice, migrateUkrainianChoice, saveParallelTranslation, saveTranslation } from './services/translationChoice'
import { addNativeBackListener, addNativeScrollListener, exitNativeApp, isNativeAndroid, NATIVE_READER_TARGET_CHANGE_EVENT, setNativeSideButtonScrollEnabled, setNativeSearchKeyboardCaptureInputEnabled, setNativeTextSelectionMenuSuppressed } from './services/androidControls'
import { setStoredValue, STORAGE_KEYS } from './services/persistentStorage'
import { getReaderProgress, saveBibleProgress } from './services/readerProgress'
import { getActiveReadingPlan } from './services/readingPlanProgress'
import { CONTENT_SERVERS_CHANGE_EVENT, CONTENT_SERVERS_STORAGE_KEY, getPublicSermonPublicationSources, refreshStaleContentServers } from './services/contentServers'
import { checkForApkUpdate, openApkDownload } from './services/appUpdates'
import { getVerseTextWithPsalmSuperscription, withPsalmSuperscriptionVerse } from './utils/psalmSuperscriptions'
import { toggleVerseInSelection } from './utils/verseSelection'
import { captureBibleTextSelection, clearBrowserTextSelection, combineBibleTextSelections, resolveTextAnchor, textSelectionMatchesAnnotation } from './utils/textSelection'
import { DEFAULT_HIGHLIGHT_COLOR, normalizeHighlightColor } from './utils/highlightColors'
import { isPassageLinkPath, isVerseInPassage, parseLinkTranslations, parsePassageLink } from './utils/passageLinks.js'
import {
  DEFAULT_ADVANCED_SETTINGS,
  DEFAULT_VOLUME_SCROLL_ANIMATION_MS,
  MAX_VOLUME_SCROLL_ANIMATION_MS,
  DEFAULT_VOLUME_SCROLL_DISTANCE_PERCENT,
  MIN_VOLUME_SCROLL_DISTANCE_PERCENT,
  MAX_VOLUME_SCROLL_DISTANCE_PERCENT,
  normalizeAdvancedSettings,
  scaleVolumeScrollDistance,
} from './utils/advancedSettings'

const AudioSettings = lazy(() => import('./components/audio/AudioSettings'))
const AudioLibrary = lazy(() => import('./components/audio/AudioLibrary'))
const InternalStorage = lazy(() => import('./components/audio/InternalStorage'))
const TranscriptViewer = lazy(() => import('./components/TranscriptViewer'))
const ResourcePage = lazy(() => import('./components/ResourcePage'))
const SpecialThanksPage = lazy(() => import('./components/SpecialThanksPage'))
const TranslationsPage = lazy(() => import('./components/TranslationPages').then(module => ({ default: module.TranslationsPage })))
const ConfessionViewer = lazy(() => import('./components/ConfessionViewer'))
const BookViewer = lazy(() => import('./components/BookViewer'))
const ReadingPlanViewer = lazy(() => import('./components/ReadingPlanViewer'))
const ReadingPlanNoteViewer = lazy(() => import('./components/ReadingPlanNoteViewer'))
const ToolViewer = lazy(() => import('./components/ToolViewer'))
const ContentServersPage = lazy(() => import('./components/ContentServersPage'))
const RemoteResourceViewer = lazy(() => import('./components/RemoteResourceViewer'))
const PublishedSermonArchivePage = lazy(() => import('./components/PublishedSermonArchivePage'))
const CommunityCallbackPage = lazy(() => import('./components/CommunityCallbackPage'))
const SyncSettingsPage = lazy(() => import('./components/SyncSettingsPage'))

const COMMENTARY_RETRY_DELAYS_MS = [300, 900]
const NATIVE_SCROLL_MARKER_ID = 'heritage-volume-scroll-marker'
const NATIVE_VOLUME_NEXT_EVENT = 'heritage:native-volume-next'
const NATIVE_VOLUME_NEXT_DOUBLE_PRESS_MS = 480
const NATIVE_VOLUME_NEXT_SCROLL_BLOCK_MS = 500
const NATIVE_SCROLL_BOTTOM_TOLERANCE_PX = 18
let nativeScrollAnimationFrame = null
let nativeScrollMarkerTimeout = null

function loadAdvancedSettings() {
  try {
    return normalizeAdvancedSettings(JSON.parse(localStorage.getItem(STORAGE_KEYS.advancedSettings) || '{}'))
  } catch {
    return DEFAULT_ADVANCED_SETTINGS
  }
}

function getPendingCommentaryLoadsForBook(bookName, authorsData) {
  const pending = []
  for (const author of authorsData) {
    for (const work of author.works) {
      if (work.book === bookName && !work.loaded && work.dataPath) {
        pending.push({
          authorId: author.id,
          workId: work.id,
        })
      }
    }
  }
  return pending
}

function hasLoadedCommentaryForBook(bookName, authorsData) {
  return authorsData.some(author =>
    author.works.some(work => work.book === bookName && work.loaded)
  )
}

function getUnresolvedCommentaryLoads(pendingLoads, authorsData) {
  if (!pendingLoads.length) return []
  const loadedKeys = new Set(
    authorsData.flatMap(author =>
      author.works
        .filter(work => work.loaded)
        .map(work => `${author.id}|||${work.id}`)
    )
  )

  return pendingLoads.filter(item => !loadedKeys.has(`${item.authorId}|||${item.workId}`))
}

async function wait(ms) {
  await new Promise(resolve => window.setTimeout(resolve, ms))
}

// Helper to convert book name to URL slug
function bookToSlug(bookName) {
  return bookName.toLowerCase().replace(/\s+/g, '-')
}

// Helper to convert URL slug back to book name
function slugToBook(slug) {
  if (!slug) return null
  const normalized = slug.toLowerCase().replace(/-/g, ' ')
  const book = bibleBooks.find(b => b.name.toLowerCase() === normalized)
  return book?.name || null
}

function forceScrollTop() {
  const docEl = document.documentElement
  const body = document.body
  const root = document.getElementById('root')

  const prevHtmlBehavior = docEl.style.scrollBehavior
  const prevBodyBehavior = body.style.scrollBehavior
  docEl.style.scrollBehavior = 'auto'
  body.style.scrollBehavior = 'auto'

  window.scrollTo(0, 0)
  docEl.scrollTop = 0
  body.scrollTop = 0
  if (root) root.scrollTop = 0

  docEl.style.scrollBehavior = prevHtmlBehavior
  body.style.scrollBehavior = prevBodyBehavior
}

function isEditableTarget(element) {
  if (!element) return false
  const tag = element.tagName?.toLowerCase()
  return element.isContentEditable || ['input', 'textarea', 'select', 'audio', 'video'].includes(tag)
}

function getBestScrollTarget() {
  const active = document.activeElement
  if (isEditableTarget(active)) return null
  if (document.querySelector('[role="dialog"][aria-modal="true"]')) return null

  const wordStudy = document.querySelector('dialog[open][data-word-study-scroll-region="true"]')
  if (wordStudy) return wordStudy
  if (document.querySelector('dialog[open]')) return null

  // An open commentary pane owns the buttons even when its content is short.
  // Falling through here would scroll Scripture hidden behind the pane.
  const commentary = document.querySelector('[data-commentary-scroll-region="true"]')
  if (commentary) return commentary.dataset.nativeScrollDisabled === 'true' ? null : commentary

  const candidates = [
    document.querySelector('[data-reader-scroll-target="true"]'),
    document.scrollingElement,
    document.documentElement,
    document.body,
  ].filter(Boolean)

  return candidates.find(element => element.scrollHeight > element.clientHeight + 20) || document.scrollingElement
}

function getVerticalChromeHeight(position) {
  const selectors = position === 'top'
    ? ['header.sticky', '.fixed.top-0', '.sticky.top-0']
    : ['nav.fixed.bottom-0', '.fixed.bottom-0']

  const seen = new Set()
  return selectors.reduce((total, selector) => {
    return total + Array.from(document.querySelectorAll(selector)).reduce((sum, element) => {
      if (seen.has(element)) return sum
      seen.add(element)

      const rect = element.getBoundingClientRect()
      const styles = window.getComputedStyle(element)
      const isVisible = rect.height > 0 && styles.display !== 'none' && styles.visibility !== 'hidden'
      if (!isVisible) return sum

      const isRelevantTop = position === 'top' && rect.top <= 2 && rect.bottom > 0
      const isRelevantBottom = position === 'bottom' && rect.bottom >= window.innerHeight - 2 && rect.top < window.innerHeight
      return (isRelevantTop || isRelevantBottom) ? sum + rect.height : sum
    }, 0)
  }, 0)
}

function getReaderLineHeight(target) {
  const root = isDocumentScrollTarget(target) ? document : target
  const sample = root.querySelector('.verse-text, [data-reader-text]') || target || document.body
  const computed = window.getComputedStyle(sample)
  const parsed = Number.parseFloat(computed.lineHeight)
  if (Number.isFinite(parsed)) return parsed

  const fontSize = Number.parseFloat(computed.fontSize)
  return Number.isFinite(fontSize) ? fontSize * 1.6 : 32
}

function getNativeReaderScrollDistance(target, distancePercent = DEFAULT_VOLUME_SCROLL_DISTANCE_PERCENT) {
  const viewport = window.innerHeight || target?.clientHeight || 700
  const targetViewport = target && target !== document.scrollingElement && target !== document.documentElement && target !== document.body
    ? target.clientHeight
    : viewport - getVerticalChromeHeight('top') - getVerticalChromeHeight('bottom')

  const readableHeight = Math.max(180, targetViewport || viewport)
  const overlap = Math.max(28, Math.min(72, getReaderLineHeight(target) * 1.25))
  const historicalPageStep = Math.max(160, Math.round(readableHeight - overlap))
  return scaleVolumeScrollDistance(historicalPageStep, distancePercent)
}

function isDocumentScrollTarget(target) {
  return target === document.scrollingElement || target === document.documentElement || target === document.body
}

function getScrollTopForTarget(target) {
  if (isDocumentScrollTarget(target)) return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0
  return target.scrollTop || 0
}

function getMaxScrollTopForTarget(target) {
  if (isDocumentScrollTarget(target)) {
    const scroller = document.scrollingElement || document.documentElement
    const scrollHeight = Math.max(
      scroller?.scrollHeight || 0,
      document.documentElement?.scrollHeight || 0,
      document.body?.scrollHeight || 0
    )
    return Math.max(0, scrollHeight - (window.innerHeight || scroller?.clientHeight || 0))
  }

  return Math.max(0, (target?.scrollHeight || 0) - (target?.clientHeight || 0))
}

function isScrollTargetAtBottom(target) {
  return getScrollTopForTarget(target) >= getMaxScrollTopForTarget(target) - NATIVE_SCROLL_BOTTOM_TOLERANCE_PX
}

function dispatchNativeVolumeNext() {
  window.dispatchEvent(new CustomEvent(NATIVE_VOLUME_NEXT_EVENT))
}

function setScrollTopForTarget(target, top, forceInstant = false) {
  if (isDocumentScrollTarget(target)) {
    const scroller = document.scrollingElement || document.documentElement
    const prevScrollerBehavior = scroller.style.scrollBehavior
    const prevHtmlBehavior = document.documentElement.style.scrollBehavior
    const prevBodyBehavior = document.body.style.scrollBehavior
    if (forceInstant) {
      scroller.style.scrollBehavior = 'auto'
      document.documentElement.style.scrollBehavior = 'auto'
      document.body.style.scrollBehavior = 'auto'
    }

    scroller.scrollTop = top
    document.documentElement.scrollTop = top
    document.body.scrollTop = top

    if (forceInstant) {
      scroller.style.scrollBehavior = prevScrollerBehavior
      document.documentElement.style.scrollBehavior = prevHtmlBehavior
      document.body.style.scrollBehavior = prevBodyBehavior
    }
    return
  }

  const prevTargetBehavior = target.style.scrollBehavior
  if (forceInstant) target.style.scrollBehavior = 'auto'
  target.scrollTop = top
  if (forceInstant) target.style.scrollBehavior = prevTargetBehavior
}

function cancelNativeReaderScrollAnimation() {
  if (nativeScrollAnimationFrame) {
    window.cancelAnimationFrame(nativeScrollAnimationFrame)
    nativeScrollAnimationFrame = null
  }
}

function animateNativeReaderScroll(target, delta, durationMs = 0) {
  cancelNativeReaderScrollAnimation()

  if (!durationMs) {
    setScrollTopForTarget(target, getScrollTopForTarget(target) + delta, true)
    return
  }

  const startTop = getScrollTopForTarget(target)
  const targetTop = startTop + delta
  const startTime = performance.now()

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / durationMs)
    setScrollTopForTarget(target, startTop + (targetTop - startTop) * progress, true)

    if (progress < 1) {
      nativeScrollAnimationFrame = window.requestAnimationFrame(step)
    } else {
      nativeScrollAnimationFrame = null
    }
  }

  nativeScrollAnimationFrame = window.requestAnimationFrame(step)
}

function removeNativeScrollMarker() {
  if (nativeScrollMarkerTimeout) {
    window.clearTimeout(nativeScrollMarkerTimeout)
    nativeScrollMarkerTimeout = null
  }
  document.getElementById(NATIVE_SCROLL_MARKER_ID)?.remove()
}

function getReaderViewportBounds(target) {
  if (isDocumentScrollTarget(target)) {
    return {
      top: getVerticalChromeHeight('top') + 8,
      bottom: (window.innerHeight || 0) - getVerticalChromeHeight('bottom') - 8,
    }
  }

  const rect = target.getBoundingClientRect()
  return {
    top: Math.max(0, rect.top) + 8,
    bottom: Math.min(window.innerHeight || rect.bottom, rect.bottom) - 8,
  }
}

function getReaderContentRect(target) {
  if (!isDocumentScrollTarget(target)) return target.getBoundingClientRect()
  const element = document.querySelector('[data-reader-scroll-target="true"]')
    || document.querySelector('main .container')
    || document.querySelector('main')
    || document.body
  return element.getBoundingClientRect()
}

function findLastFullyVisibleReaderLine(target) {
  const bounds = getReaderViewportBounds(target)
  if (bounds.bottom <= bounds.top) return null

  const lineRects = []
  const root = isDocumentScrollTarget(target) ? document : target
  for (const element of root.querySelectorAll('.verse-text, [data-reader-text]')) {
    const range = document.createRange()
    try {
      range.selectNodeContents(element)
      for (const rect of range.getClientRects()) {
        if (rect.width < 16 || rect.height < 8) continue
        if (rect.top < bounds.top || rect.bottom > bounds.bottom) continue
        lineRects.push(rect)
      }
    } finally {
      range.detach?.()
    }
  }

  if (!lineRects.length) return null
  return lineRects.reduce((last, rect) => {
    if (!last) return rect
    if (rect.bottom > last.bottom + 1) return rect
    if (Math.abs(rect.bottom - last.bottom) <= 1 && rect.left > last.left) return rect
    return last
  }, null)
}

function placeNativeScrollMarker(target) {
  removeNativeScrollMarker()

  const lineRect = findLastFullyVisibleReaderLine(target)
  if (!lineRect) return

  const contentRect = getReaderContentRect(target)
  const isDocumentTarget = isDocumentScrollTarget(target)
  const scrollTop = isDocumentTarget ? (window.scrollY || document.documentElement.scrollTop || 0) : 0
  const scrollLeft = isDocumentTarget ? (window.scrollX || document.documentElement.scrollLeft || 0) : 0
  const marker = document.createElement('div')
  marker.id = NATIVE_SCROLL_MARKER_ID
  marker.setAttribute('aria-hidden', 'true')
  const isDarkMode = document.documentElement.classList.contains('dark')

  Object.assign(marker.style, {
    position: isDocumentTarget ? 'absolute' : 'fixed',
    top: `${lineRect.bottom + scrollTop + 4}px`,
    left: `${Math.max(12, contentRect.left + scrollLeft + 12)}px`,
    width: `${Math.max(48, contentRect.width - 24)}px`,
    height: '0',
    borderTop: `1px dashed ${isDarkMode ? 'rgba(255, 255, 255, 0.86)' : 'rgba(0, 0, 0, 0.96)'}`,
    opacity: '1',
    transition: 'opacity 10s linear',
    pointerEvents: 'none',
    zIndex: isDocumentTarget ? '30' : '60',
  })

  document.body.appendChild(marker)
  window.requestAnimationFrame(() => {
    marker.style.opacity = '0'
  })
  nativeScrollMarkerTimeout = window.setTimeout(() => {
    marker.remove()
    nativeScrollMarkerTimeout = null
  }, 10000)
}

function isReaderRoute(pathname) {
  if (!pathname) return false
  return (
    /^\/[a-z0-9-]+\/\d+/i.test(pathname) ||
    pathname.startsWith('/resources/books/') ||
    pathname.startsWith('/resources/confessions/') ||
    pathname.startsWith('/resources/tools/apocrypha')
  )
}

function AndroidReaderControls({ enabled, volumeScrollAnimationMs = 0, volumeScrollDistancePercent = DEFAULT_VOLUME_SCROLL_DISTANCE_PERCENT }) {
  const location = useLocation()
  const lastBottomDownPressAtRef = useRef(0)
  const blockNativeScrollUntilRef = useRef(0)

  useEffect(() => {
    const resetScroll = () => {
      cancelNativeReaderScrollAnimation()
      removeNativeScrollMarker()
      lastBottomDownPressAtRef.current = 0
      blockNativeScrollUntilRef.current = 0
    }
    resetScroll()
    window.addEventListener(NATIVE_READER_TARGET_CHANGE_EVENT, resetScroll)
    return () => {
      resetScroll()
      window.removeEventListener(NATIVE_READER_TARGET_CHANGE_EVENT, resetScroll)
    }
  }, [location.pathname])

  useEffect(() => {
    setNativeSideButtonScrollEnabled(Boolean(enabled) && isReaderRoute(location.pathname)).catch(() => {})
  }, [enabled, location.pathname])

  useEffect(() => {
    return addNativeScrollListener(direction => {
      if (!enabled || !isReaderRoute(location.pathname)) return
      const target = getBestScrollTarget()
      if (!target) return
      const now = performance.now()
      if (now < blockNativeScrollUntilRef.current) return

      const isOverlay = target.matches('[data-commentary-scroll-region="true"], [data-word-study-scroll-region="true"]')
      if (direction !== 'down' || isOverlay) {
        lastBottomDownPressAtRef.current = 0
      } else if (isScrollTargetAtBottom(target)) {
        if (lastBottomDownPressAtRef.current > 0 && now - lastBottomDownPressAtRef.current <= NATIVE_VOLUME_NEXT_DOUBLE_PRESS_MS) {
          lastBottomDownPressAtRef.current = 0
          blockNativeScrollUntilRef.current = now + NATIVE_VOLUME_NEXT_SCROLL_BLOCK_MS
          cancelNativeReaderScrollAnimation()
          removeNativeScrollMarker()
          dispatchNativeVolumeNext()
          return
        }
        lastBottomDownPressAtRef.current = now
      } else {
        lastBottomDownPressAtRef.current = 0
      }

      const distance = getNativeReaderScrollDistance(target, volumeScrollDistancePercent)
      const delta = direction === 'up' ? -distance : distance

      if (direction === 'down') placeNativeScrollMarker(target)
      else removeNativeScrollMarker()

      animateNativeReaderScroll(target, delta, volumeScrollAnimationMs)
    })
  }, [enabled, location.pathname, volumeScrollAnimationMs, volumeScrollDistancePercent])

  return null
}

function ScrollToTopOnRouteChange() {
  const location = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useLayoutEffect(() => {
    // Verse navigation and the book reader own their scroll after text renders.
    // Delayed route resets must not undo a book's audio-paragraph destination.
    // Public passage links (/john/3/16) scroll to their verse once it renders.
    // A page that Back returned to gets its own place back.
    if (isReturn(location.key) || location.state?.scrollToVerse || location.state?.keepPlace || location.pathname.startsWith('/resources/books/')
      || isPassageLinkPath(location.pathname)) return
    forceScrollTop()
    const raf1 = window.requestAnimationFrame(() => forceScrollTop())
    const raf2 = window.requestAnimationFrame(() => window.requestAnimationFrame(() => forceScrollTop()))
    const timeout1 = window.setTimeout(() => forceScrollTop(), 0)
    const timeout2 = window.setTimeout(() => forceScrollTop(), 80)
    const stop = () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
      window.clearTimeout(timeout1)
      window.clearTimeout(timeout2)
    }
    // A reset in the middle of a tap would move the page, and the tap would be lost.
    const ignoreInput = onReaderInput(stop)
    return () => { stop(); ignoreInput() }
  }, [location.key])

  return null
}

// The Android button runs the same history as the browser's Back. Only the
// start of that history is Android's own: it leaves the app.
function NativeBackNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => noteRoute(location.key), [location])

  useEffect(() => {
    return addNativeBackListener(event => {
      window.setTimeout(() => {
        if (event?.defaultPrevented) return
        if (canGoBack()) { goBack(); return }

        // Opened by a link: go up to the list, then to the Bible.
        const resourceDetailMatch = location.pathname.match(/^\/resources\/([^/]+)\/[^/]+/)
        if (resourceDetailMatch) {
          navigate(`/resources/${resourceDetailMatch[1]}`, { replace: true })
          return
        }

        if (/^\/resources\/[^/]+$/.test(location.pathname)) {
          const openResources = { replace: true, state: { openResources: true } }
          getReaderProgress()
            .then(progress => {
              const saved = progress?.bible
              const bookMeta = saved?.book ? bibleBooks.find(book => book.name === saved.book) : null
              const chapter = Number(saved?.chapter)
              const biblePath = bookMeta && Number.isInteger(chapter) && chapter >= 1 && chapter <= bookMeta.chapters
                ? `/${bookToSlug(bookMeta.name)}/${chapter}`
                : '/genesis/1'
              navigate(biblePath, openResources)
            })
            .catch(() => navigate('/genesis/1', openResources))
          return
        }

        exitNativeApp().catch(() => {})
      }, 0)
    })
  }, [location.pathname, navigate])

  return null
}


function ReadingPlanInviteRedirect() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const planId = params.get('plan') || params.get('planId') || 'chronological-bible'
  const groupId = params.get('group') || params.get('groupId') || ''
  const inviteToken = params.get('invite') || params.get('inviteToken') || ''
  const query = groupId && inviteToken
    ? `?group=${encodeURIComponent(groupId)}&invite=${encodeURIComponent(inviteToken)}`
    : ''

  return <Navigate to={`/resources/reading-plans/${planId}${query}`} replace />
}

function AdvancedSettingsPage({ settings, onSettingsChange, sideButtonScroll, onSideButtonScrollChange, verseStacking, onVerseStackingChange }) {
  const audio = useHeritageAudio()
  const navigate = useNavigate()
  const normalized = normalizeAdvancedSettings(settings)
  const [updateStatus, setUpdateStatus] = useState('idle')
  const [updateMessage, setUpdateMessage] = useState('')
  const [updateResult, setUpdateResult] = useState(null)
  const canCheckApkUpdates = isNativeAndroid()

  const updateSetting = (key, value) => {
    onSettingsChange?.(normalizeAdvancedSettings({ ...normalized, [key]: value }))
  }

  const handleCheckForUpdate = async () => {
    if (!canCheckApkUpdates) return

    setUpdateStatus('checking')
    setUpdateMessage('Checking GitHub releases...')
    setUpdateResult(null)

    try {
      const result = await checkForApkUpdate()
      setUpdateResult(result)

      if (result.status === 'update-available') {
        setUpdateStatus('downloading')
        setUpdateMessage(`Version ${result.latestVersion} is available. Opening APK download...`)
        await openApkDownload(result.downloadUrl)
        setUpdateStatus('ready')
        return
      }

      if (result.status === 'up-to-date') {
        setUpdateStatus('ready')
        setUpdateMessage(`You're up to date${result.currentVersion ? ` on version ${result.currentVersion}` : ''}.`)
        return
      }

      if (result.status === 'no-apk') {
        setUpdateStatus('ready')
        setUpdateMessage('The latest GitHub release does not include an APK asset yet.')
        return
      }

      setUpdateStatus('ready')
      setUpdateMessage('No GitHub release is available yet.')
    } catch (error) {
      setUpdateStatus('error')
      setUpdateMessage(error?.message || 'Could not check for updates.')
    }
  }

  const handleDownloadUpdate = async () => {
    if (!updateResult?.downloadUrl) return
    setUpdateStatus('downloading')
    setUpdateMessage('Opening APK download...')
    await openApkDownload(updateResult.downloadUrl)
    setUpdateStatus('ready')
  }

  return (
    <div className="min-h-screen bg-background dark:bg-gray-900">
      <header className="bg-primary text-white sticky top-0 z-40 shadow-lg">
        <div className="h-14 px-4 sm:px-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
            aria-label="Back"
          >
            ←
          </button>
          <div className="min-w-0">
            <h1 className="heading-text text-lg font-bold leading-tight">More Settings</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-5 pb-20 space-y-4">
        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 space-y-4">
          <label className="flex items-center gap-3"><input type="checkbox" checked={Boolean(audio?.settings.parallelMonochrome || normalized.eInkLightBackground)} onChange={event => { audio?.updateSettings({ parallelMonochrome: event.target.checked }); updateSetting('eInkLightBackground', event.target.checked) }} /> <span>B&amp;W</span></label>
          <p className="text-xs text-gray-500 dark:text-gray-400">Use patterns for word links and a pure white background in light mode.</p>
          <label className="flex items-center gap-3"><input type="checkbox" checked={sideButtonScroll} onChange={event => onSideButtonScrollChange(event.target.checked)} /> <span>Volume Scroll</span></label>
          <p className="text-xs text-gray-500 dark:text-gray-400">Use device volume buttons to scroll. While audio plays, they adjust volume.</p>
        </section>
        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <button type="button" onClick={() => navigate('/settings/audio')} className="w-full text-left"><h2 className="text-sm font-semibold">Audio Settings</h2><p className="text-xs mt-1">Text following, chapters and downloads.</p></button>
        </section>
        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <button type="button" onClick={() => navigate('/settings/storage')} className="w-full text-left">
            <h2 className="text-sm font-semibold">Internal Storage</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Manage downloaded audiobooks and free space on this device.</p>
          </button>
        </section>

        <section className="rounded-lg border border-blue-200 dark:border-blue-700 bg-white dark:bg-gray-800 p-4">
          <button type="button" onClick={() => navigate('/settings/sync')} className="w-full flex items-center justify-between gap-4 text-left">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Sync</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Keep reading progress, plans, bookmarks, notes, and highlights on your other devices.</p>
            </div>
            <span className="text-2xl leading-none text-gray-400 dark:text-gray-500">›</span>
          </button>
        </section>

        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Content & Church Sign-in</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Add public church libraries, or sign in to your church for its member books.
              </p>
            </div>
            <button type="button" onClick={() => navigate('/settings/content-servers')} className="flex-shrink-0 rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200">
              Content Servers
            </button>
          </div>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            Church calendar, serving and songs are in the <a href="https://libre.church" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary dark:text-blue-300 underline underline-offset-2">libre.church</a> app.
          </p>
        </section>

        <details className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <summary className="cursor-pointer font-semibold">Other settings</summary>
          <label className="flex items-center gap-3 my-4"><input type="checkbox" checked={verseStacking} onChange={event => onVerseStackingChange(event.target.checked)} /> <span>Verse Stacking</span></label>
          <p className="text-xs text-gray-500 dark:text-gray-400">Flow verses together as paragraphs. LSV keeps each verse on a separate line.</p>
        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Volume Scroll Distance</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {normalized.volumeScrollDistancePercent}% of the current page step
              </p>
            </div>
            <input
              type="number"
              inputMode="numeric"
              min={MIN_VOLUME_SCROLL_DISTANCE_PERCENT}
              max={MAX_VOLUME_SCROLL_DISTANCE_PERCENT}
              step="1"
              value={normalized.volumeScrollDistancePercent}
              onChange={(event) => updateSetting('volumeScrollDistancePercent', event.target.value)}
              aria-label="Volume scroll distance percentage"
              className="w-24 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100"
            />
          </div>

          <input
            type="range"
            min={MIN_VOLUME_SCROLL_DISTANCE_PERCENT}
            max={MAX_VOLUME_SCROLL_DISTANCE_PERCENT}
            step="1"
            value={normalized.volumeScrollDistancePercent}
            onChange={(event) => updateSetting('volumeScrollDistancePercent', event.target.value)}
            aria-label="Volume scroll distance percentage"
            className="mt-4 w-full accent-blue-700"
          />

          <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            100% keeps the existing page distance. Lower values leave more of the previous screen visible, which can help around camera cutouts or other obstructed areas.
          </p>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {[
              ['Short', 60],
              ['Comfort', 75],
              ['Near page', 90],
              ['Current', DEFAULT_VOLUME_SCROLL_DISTANCE_PERCENT],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                onClick={() => updateSetting('volumeScrollDistancePercent', value)}
                className={`rounded-lg border px-2 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  normalized.volumeScrollDistancePercent === value
                    ? 'border-primary bg-primary/10 text-primary dark:border-blue-400 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Volume Scroll Animation</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {normalized.volumeScrollAnimationMs === 0
                  ? 'Instant movement (0 ms)'
                  : `${normalized.volumeScrollAnimationMs} ms`}
              </p>
            </div>
            <input
              type="number"
              inputMode="numeric"
              min="0"
              max={MAX_VOLUME_SCROLL_ANIMATION_MS}
              step="10"
              value={normalized.volumeScrollAnimationMs}
              onChange={(event) => updateSetting('volumeScrollAnimationMs', event.target.value)}
              className="w-24 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-2 py-1.5 text-sm text-gray-900 dark:text-gray-100"
            />
          </div>

          <input
            type="range"
            min="0"
            max={MAX_VOLUME_SCROLL_ANIMATION_MS}
            step="10"
            value={normalized.volumeScrollAnimationMs}
            onChange={(event) => updateSetting('volumeScrollAnimationMs', event.target.value)}
            className="mt-4 w-full accent-blue-700"
          />

          <div className="mt-3 grid grid-cols-4 gap-2">
            {[
              ['Off', 0],
              ['Fast', 90],
              ['Default', DEFAULT_VOLUME_SCROLL_ANIMATION_MS],
              ['Slow', 360],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                onClick={() => updateSetting('volumeScrollAnimationMs', value)}
                className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  normalized.volumeScrollAnimationMs === value
                    ? 'border-primary bg-primary/10 text-primary dark:border-blue-400 dark:bg-blue-500/15 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        </details>

        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">App Updates</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {canCheckApkUpdates
                  ? 'Check GitHub Releases for a newer Android APK.'
                  : 'APK update checks are available in the Android app.'}
              </p>
              {updateMessage && (
                <p className={`text-xs mt-2 ${
                  updateStatus === 'error'
                    ? 'text-red-600 dark:text-red-400'
                    : 'text-gray-600 dark:text-gray-300'
                }`}>
                  {updateMessage}
                </p>
              )}
              {updateResult?.releaseUrl && (
                <a
                  href={updateResult.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-xs mt-2 text-primary dark:text-blue-300 hover:underline"
                >
                  View latest release
                </a>
              )}
            </div>

            <div className="flex flex-col sm:items-end gap-2">
              <button
                type="button"
                onClick={handleCheckForUpdate}
                disabled={!canCheckApkUpdates || updateStatus === 'checking' || updateStatus === 'downloading'}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updateStatus === 'checking' ? 'Checking...' : 'Check for update'}
              </button>
              {updateResult?.status === 'update-available' && (
                <button
                  type="button"
                  onClick={handleDownloadUpdate}
                  disabled={updateStatus === 'downloading'}
                  className="rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-100 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Download APK
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="w-full flex items-center justify-between gap-4 text-left"
          >
            <div>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">About Heritage Study Bible</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Read a short overview of the app and its resources.
              </p>
            </div>
            <span className="text-2xl leading-none text-gray-400 dark:text-gray-500">›</span>
          </button>
        </section>
      </main>
    </div>
  )
}

function AboutPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const previousTitle = document.title
    const description = 'Heritage Study Bible is a fast Bible reading app with convenient Bible navigation, reading plans, and historical Christian resources including confessions, commentaries, and books.'
    let metaDescription = document.querySelector('meta[name="description"]')
    const previousDescription = metaDescription?.getAttribute('content') || ''

    document.title = 'About Heritage Study Bible'
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', description)

    return () => {
      document.title = previousTitle
      if (metaDescription) metaDescription.setAttribute('content', previousDescription)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background dark:bg-black">
      <header className="bg-primary text-white sticky top-0 z-40 shadow-lg">
        <div className="h-14 px-4 sm:px-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => (canGoBack() ? goBack() : navigate('/', { replace: true }))}
            className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
            aria-label="Back"
          >
            ←
          </button>
          <div className="min-w-0">
            <h1 className="heading-text text-lg font-bold leading-tight">About</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-2xl px-4 py-6 pb-20">
        <section className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-blue-300">
                Heritage Study Bible
              </p>
              <h2 className="heading-text mt-2 text-2xl sm:text-3xl font-bold text-gray-950 dark:text-gray-100">
                A fast, practical Bible reading app.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-300">
                Heritage Study Bible is built around quick Bible navigation, responsive reading, and simple tools that stay out of the way while you read.
              </p>
            </div>
            <img
              src="/icons/bear-hb-small.svg"
              alt=""
              className="mx-auto h-28 w-36 sm:h-32 sm:w-40 object-contain"
              loading="lazy"
            />
          </div>
        </section>

        <section className="mt-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5 sm:p-6">
          <h3 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">
            What It Offers
          </h3>
          <div className="mt-4 space-y-4 text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-300">
            <p>
              The app emphasizes convenient movement through Scripture: searching, jumping between books and chapters, reading with volume-button scrolling on Android, and keeping the reading experience comfortable across phones, browsers, and e-ink-style screens.
            </p>
            <p>
              It also includes Bible reading plans designed for daily use, with plan-mode navigation, item progress, and space for reflection as you move through each day.
            </p>
            <p>
              Alongside the Bible, Heritage Study Bible gathers Christian and historically adjacent resources such as confessions, commentaries, books, and other study tools so Scripture can be read with help from the wider Christian tradition.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5 sm:p-6">
          <h3 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">
            How It Began
          </h3>
          <div className="mt-4 space-y-4 text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-300">
            <p>
              Heritage Study Bible began with Gavin Ortlund’s explanations of Revelation, which draw on how Christians through history have read the book. Many of the works he refers to were transcribed by Project Gutenberg volunteers and recorded by LibriVox volunteers, whose public-domain work remains an inspiration. The app started as a convenient place to read and hear them.
            </p>
            <p>
              Along the way we found the Berean Standard Bible. Its translators made a careful translation and showed their work: the source texts behind their decisions and each word’s link to the Hebrew and Greek, as Bible Hub presents it, all in the public domain. It set the goal for this app: to give readers in more languages a good translation, the thinking behind it, and its ties to the original languages.
            </p>
            <p>
              eBible.org is dedicated to getting the Bible to as many people as possible, in the languages they understand best. Its freely licensed translations make that goal possible beyond English; the Russian, Ukrainian and Spanish texts here come from it.
            </p>
            <p>
              There are many other resources we are grateful for.{' '}
              <Link to="/about/thanks" className="font-semibold text-primary dark:text-blue-400 underline underline-offset-2">See Special thanks</Link>
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5 sm:p-6">
          <h3 className="heading-text text-xl font-bold text-gray-950 dark:text-gray-100">
            Why “Heritage”
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-7 text-gray-600 dark:text-gray-300">
            The goal is to make serious Bible reading feel accessible: Scripture first, with historical resources close at hand when they help clarify doctrine, context, worship, or Christian practice.
          </p>
        </section>
      </main>
    </div>
  )
}

function BibleStudyApp({ onReaderReady, verseStacking }) {
  const { bookSlug, chapterNum, verseSpec } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  // A public link may name the translations: /john/3/16?t=KJV,BSB
  // After Back, the choices made since then stand.
  const [initialLinkTranslations] = useState(() => {
    const linked = isReturn(location.key) ? null : parseLinkTranslations(location.search)
    if (linked) followLink(linked)
    return linked
  })

  // Parse URL params into book and chapter
  const urlBook = slugToBook(bookSlug)
  const urlChapter = chapterNum ? parseInt(chapterNum, 10) : null

  const [currentBook, setCurrentBook] = useState(urlBook || 'Genesis')
  const [currentChapter, setCurrentChapter] = useState(urlChapter || 1)
  const lastPassageUrlRef = useRef({ book: urlBook, chapter: urlChapter })
  const [showBookmarkManager, setShowBookmarkManager] = useState(false)
  const [bookmarksPlace, setBookmarksPlace] = useState(null)
  const [showResources, setShowResources] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState(null)
  const [searchLoading, setSearchLoading] = useState(false)
  const [bookReferenceChoices, setBookReferenceChoices] = useState([])
  const [toast, setToast] = useState(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false) // Start closed
  const [showGoToPassageButton, setShowGoToPassageButton] = useState(false)
  const [isLargeScreen, setIsLargeScreen] = useState(false)
  const [versePositions, setVersePositions] = useState({})
  const [selectedVerse, setSelectedVerse] = useState(null) // Track selected verse
  const [selectedVerses, setSelectedVerses] = useState([])
  const [multiSelectMode, setMultiSelectMode] = useState(false)
  const [textSelectionSession, setTextSelectionSession] = useState(null)
  const textSelection = useMemo(() => combineBibleTextSelections([
    ...(textSelectionSession?.committed || []),
    textSelectionSession?.draft,
  ].filter(Boolean)), [textSelectionSession])
  const nativeSelectionCollapsedRef = useRef(false)
  const clearTextSelection = useCallback(() => {
    setTextSelectionSession(null)
    nativeSelectionCollapsedRef.current = false
    clearBrowserTextSelection()
  }, [])
  const addAnotherTextSnippet = useCallback(() => {
    setTextSelectionSession(previous => {
      if (!previous?.draft) return previous
      return {
        committed: [...(previous.committed || []), previous.draft],
        draft: null,
        awaitingSnippet: true,
      }
    })
    nativeSelectionCollapsedRef.current = false
    clearBrowserTextSelection()
  }, [])
  const [highlightColor, setHighlightColor] = useState(() => {
    try { return normalizeHighlightColor(localStorage.getItem(STORAGE_KEYS.highlightColor)) } catch { return DEFAULT_HIGHLIGHT_COLOR }
  })
  const rememberHighlightColor = useCallback(color => {
    setHighlightColor(normalizeHighlightColor(color))
  }, [])
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.highlightColor, highlightColor).catch(() => {})
  }, [highlightColor])
  useEffect(() => {
    setNativeTextSelectionMenuSuppressed(true).catch(() => {})
    return () => { setNativeTextSelectionMenuSuppressed(false).catch(() => {}) }
  }, [])
  const multiSelectSnapshotRef = useRef(null)
  const bibleContainerRef = useRef(null)
  const searchRequestRef = useRef(0)
  const [activeReadingPlan, setActiveReadingPlan] = useState(() => getActiveReadingPlan())
  const [sermonPublicationSources, setSermonPublicationSources] = useState(() => getPublicSermonPublicationSources())
  useEffect(() => {
    const refreshSources = () => setSermonPublicationSources(getPublicSermonPublicationSources())
    const handleStorage = event => {
      if (event.key === CONTENT_SERVERS_STORAGE_KEY) refreshSources()
    }
    window.addEventListener(CONTENT_SERVERS_CHANGE_EVENT, refreshSources)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(CONTENT_SERVERS_CHANGE_EVENT, refreshSources)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])
  
  // Translation state
  const [translationId, setTranslationId] = useState(() => {
    if (linkChoice().primary) return linkChoice().primary
    try {
      const saved = migrateUkrainianChoice(localStorage.getItem('heritage-translation'))
      const migrated = localStorage.getItem('heritage-default-translation-v2') === 'done'
      if (!migrated && (!saved || saved === 'LSV')) return DEFAULT_TRANSLATION
      return translations.some(t => t.id === saved) ? saved : DEFAULT_TRANSLATION
    } catch { return DEFAULT_TRANSLATION }
  })
  useEffect(() => {
    const audioTranslation = location.state?.audioTranslation
    if (audioTranslation && translations.some(t => t.id === audioTranslation)) setTranslationId(audioTranslation)
  }, [location.key, location.state?.audioTranslation])
  const [bibleData, setBibleData] = useState(null)
  const [bibleVerseLayout, setBibleVerseLayout] = useState(null)
  const [translationLoading, setTranslationLoading] = useState(false)
  const [translationLoadError, setTranslationLoadError] = useState('')
  const [translationReloadToken, setTranslationReloadToken] = useState(0)
  const [parallelMode, setParallelMode] = useState(() => recall('parallel') ?? Boolean(initialLinkTranslations?.secondary))
  useEffect(() => { remember('parallel', parallelMode, location.key) }, [parallelMode, location.key])
  const [parallelTranslationId, setParallelTranslationId] = useState(() => {
    if (linkChoice().secondary) return linkChoice().secondary
    try {
      const saved = migrateUkrainianChoice(localStorage.getItem('heritage-parallel-translation'))
      if (saved && parallelTranslations.some(t => t.id === saved)) return saved
    } catch {}
    return translations.find(t => t.id !== DEFAULT_TRANSLATION)?.id || null
  })
  const [parallelBibleData, setParallelBibleData] = useState(null)
  const [parallelVerseLayout, setParallelVerseLayout] = useState(null)
  const [parallelLoading, setParallelLoading] = useState(false)
  // Greek New Testament text for "Original languages": Nestle 1904 by default.
  const [greekSourceId, setGreekSourceId] = useState(readStoredGreekSource)
  const chooseGreekSource = useCallback(id => {
    setGreekSourceId(id)
    storeGreekSource(id)
  }, [])
  const parallelGreekSource = parallelTranslationId === 'ORIGINAL' ? greekSourceId : null
  // The source of the loaded text, so the column never labels one edition with another's name.
  const loadedGreekSource = parallelBibleData?.sources?.[0]?.id === TEXTUS_RECEPTUS ? TEXTUS_RECEPTUS : NESTLE_1904

  // Load translation data when translationId changes
  useEffect(() => {
    let cancelled = false
    const load = async () => {
      setTranslationLoading(true)
      setTranslationLoadError('')
      setBibleData(null)
      setBibleVerseLayout(null)
      try {
        const [data, layout] = await Promise.all([
          loadTranslation(translationId),
          loadTranslationLayout(translationId),
        ])
        if (!cancelled) {
          setBibleData(data)
          setBibleVerseLayout(layout)
        }
      } catch (err) {
        console.error('Failed to load translation:', err)
        if (!cancelled) {
        setBibleData(null)
          setBibleVerseLayout(null)
          setTranslationLoadError(`Failed to load ${translationId}. Please retry.`)
        }
      } finally {
        if (!cancelled) setTranslationLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [translationId, translationReloadToken])

  // Persist translation choice, except one that only a link made.
  useEffect(() => {
    if (translationId !== linkChoice().primary) saveTranslation(translationId)
  }, [translationId])

  // Keep secondary translation distinct from primary.
  useEffect(() => {
    if (!parallelTranslationId) return
    if (parallelTranslationId !== translationId) return

    const fallbackSecondary = translations.find(t => t.id !== translationId)?.id || null
    if (linkChoice().primary) followLink({ secondary: fallbackSecondary })
    setParallelTranslationId(fallbackSecondary)
    setParallelMode(false)
  }, [translationId, parallelTranslationId])

  // Persist selected secondary translation (mode intentionally defaults OFF on fresh load).
  useEffect(() => {
    // The same translation in both columns is about to be replaced, above.
    if (!parallelTranslationId || parallelTranslationId === translationId) return
    if (parallelTranslationId !== linkChoice().secondary) saveParallelTranslation(parallelTranslationId)
  }, [parallelTranslationId, translationId])

  // Lazy-load secondary translation only when parallel mode is enabled.
  useEffect(() => {
    let cancelled = false

    const loadParallel = async () => {
      if (!parallelMode || !parallelTranslationId) {
        setParallelBibleData(null)
        setParallelVerseLayout(null)
        setParallelLoading(false)
        return
      }

      setParallelLoading(true)
      try {
        const [data, layout] = await Promise.all([
          loadTranslation(parallelTranslationId, currentBook, { greekSource: parallelGreekSource || undefined }),
          loadTranslationLayout(parallelTranslationId),
        ])
        if (!cancelled) {
          setParallelBibleData(data)
          setParallelVerseLayout(layout)
        }
      } catch (error) {
        console.error('Failed to load parallel translation:', error)
        if (!cancelled) {
          setParallelMode(false)
          setParallelBibleData(null)
          setParallelVerseLayout(null)
        }
      } finally {
        if (!cancelled) setParallelLoading(false)
      }
    }

    loadParallel()
    return () => { cancelled = true }
  }, [parallelMode, parallelTranslationId, currentBook, parallelGreekSource])

  // Author/Work state
  const [authorsData, setAuthorsData] = useState(initialAuthors)
  const [selectedAuthor, setSelectedAuthor] = useState(null)
  const [selectedWork, setSelectedWork] = useState(null)
  const [commentaryLoadStatus, setCommentaryLoadStatus] = useState('idle')
  const [commentaryLoadError, setCommentaryLoadError] = useState('')
  const [commentaryRetryToken, setCommentaryRetryToken] = useState(0)
  
  // Text size settings (persisted in localStorage, in px)
  const [textSize, setTextSize] = useState(() => {
    try { const v = parseInt(localStorage.getItem('heritage-text-size')); return v >= 12 && v <= 64 ? v : 18 } catch { return 18 }
  })
  const [commentaryTextSize, setCommentaryTextSize] = useState(() => {
    try { const v = parseInt(localStorage.getItem('heritage-commentary-text-size')); return v >= 12 && v <= 64 ? v : 14 } catch { return 14 }
  })
  // Dark mode state (persisted)
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem('heritage-dark-mode') === 'true' } catch { return false }
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    setStoredValue(STORAGE_KEYS.darkMode, String(darkMode)).catch(() => {})
  }, [darkMode])
  
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.textSize, String(textSize)).catch(() => {})
  }, [textSize])
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.commentaryTextSize, String(commentaryTextSize)).catch(() => {})
  }, [commentaryTextSize])

  // Sidebar width state (persisted, px)
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    try { const v = parseInt(localStorage.getItem('heritage-sidebar-width')); return v >= 320 && v <= 1200 ? v : 540 } catch { return 540 }
  })
  useEffect(() => {
    setStoredValue(STORAGE_KEYS.sidebarWidth, String(sidebarWidth)).catch(() => {})
  }, [sidebarWidth])

  const retryCommentaryLoad = useCallback(() => {
    setCommentaryRetryToken(prev => prev + 1)
  }, [])

  const retryTranslationLoad = useCallback(() => {
    setTranslationReloadToken(prev => prev + 1)
  }, [])

  const cancelMultiSelectMode = useCallback(() => {
    const snapshot = multiSelectSnapshotRef.current
    setMultiSelectMode(false)
    setSelectedVerse(snapshot?.selectedVerse || null)
    setSelectedVerses(snapshot?.selectedVerses || [])
    setIsSidebarOpen(Boolean(snapshot?.sidebarOpen))
    setShowGoToPassageButton(Boolean(snapshot?.showGoToPassageButton))
    multiSelectSnapshotRef.current = null
  }, [])

  const finishMultiSelectMode = useCallback(() => {
    setMultiSelectMode(false)
    setSelectedVerse(null)
    setSelectedVerses([])
    setIsSidebarOpen(false)
    setShowGoToPassageButton(false)
    multiSelectSnapshotRef.current = null
  }, [])

  useEffect(() => {
    const handleActivePlanChange = (event) => {
      setActiveReadingPlan(event.detail || getActiveReadingPlan())
    }
    const handleStorage = (event) => {
      if (event.key === STORAGE_KEYS.activeReadingPlan) setActiveReadingPlan(getActiveReadingPlan())
    }

    window.addEventListener('heritage-active-plan-change', handleActivePlanChange)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('heritage-active-plan-change', handleActivePlanChange)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const closeCommentary = useCallback(() => {
    setIsSidebarOpen(false)
    setSelectedVerse(null)
    setSelectedVerses([])
    setMultiSelectMode(false)
    setShowGoToPassageButton(false)
  }, [])

  // What Back closes over the reader. The commentary beside the text on a large
  // screen is part of the page, not a layer over it.
  const commentaryIsLayer = !isLargeScreen || isNativeAndroid()
  useBackLayer(isSidebarOpen && !multiSelectMode && !searchResults && commentaryIsLayer, closeCommentary, {
    keep: 'commentary',
    when: `${currentBook}:${currentChapter}`,
    onReopen: saved => {
      if (saved.book !== currentBook || saved.chapter !== currentChapter) return
      setSelectedVerse(saved.selectedVerse)
      setSelectedVerses(saved.selectedVerses)
      setShowGoToPassageButton(saved.showGoToPassageButton)
      setIsSidebarOpen(true)
    },
  })
  useEffect(() => {
    if (isSidebarOpen && commentaryIsLayer) {
      remember('commentary', { book: currentBook, chapter: currentChapter, selectedVerse, selectedVerses, showGoToPassageButton }, location.key)
    }
  }, [isSidebarOpen, commentaryIsLayer, currentBook, currentChapter, selectedVerse, selectedVerses, showGoToPassageButton, location.key])
  useBackLayer(multiSelectMode, cancelMultiSelectMode)
  useBackLayer(Boolean(textSelection), clearTextSelection)
  useBackLayer(Boolean(searchResults), () => setSearchResults(null), {
    keep: 'search',
    page: true,
    onReopen: saved => { setSearchQuery(saved.query); setSearchResults(saved.results) },
  })
  useBackLayer(showResources, () => setShowResources(false), { keep: 'resources', onReopen: () => setShowResources(true) })
  useBackLayer(showBookmarkManager, () => setShowBookmarkManager(false), {
    keep: 'bookmarks',
    onReopen: place => { setBookmarksPlace(place); setShowBookmarkManager(true) },
  })
  const leaveReferenceChoices = useBackLayer(bookReferenceChoices.length > 1, () => setBookReferenceChoices([]))

  // Word Study belongs to the two translations it was opened from.
  const historyVisit = useHistoryVisit()
  useEffect(() => {
    const view = keptLayer('word-study')?.view
    if (!view) return
    setTranslationId(view.translationId)
    setParallelTranslationId(view.parallelTranslationId)
    if (view.parallelTranslationId === 'ORIGINAL') setGreekSourceId(view.greekSourceId)
    setParallelMode(true)
  }, [historyVisit])

  // Lazy-load commentary data when book changes
  useEffect(() => {
    let cancelled = false

    const load = async () => {
      const pendingLoads = getPendingCommentaryLoadsForBook(currentBook, authorsData)
      if (pendingLoads.length === 0) {
        if (!cancelled) {
          setCommentaryLoadStatus('ready')
          setCommentaryLoadError('')
          autoSelectAuthor(currentBook)
        }
        return
      }

      setCommentaryLoadStatus('loading')
      setCommentaryLoadError('')

      let updated = authorsData
      let unresolved = pendingLoads

      for (let attempt = 0; attempt <= COMMENTARY_RETRY_DELAYS_MS.length; attempt += 1) {
        updated = await loadCommentaryForBook(currentBook, updated)
        unresolved = getUnresolvedCommentaryLoads(pendingLoads, updated)
        if (!unresolved.length) break

        if (attempt < COMMENTARY_RETRY_DELAYS_MS.length) {
          await wait(COMMENTARY_RETRY_DELAYS_MS[attempt])
        }
      }

      if (cancelled) return

      setAuthorsData(updated)
      autoSelectAuthor(currentBook, updated)

      if (unresolved.length && !hasLoadedCommentaryForBook(currentBook, updated)) {
        setCommentaryLoadStatus('failed')
        setCommentaryLoadError('Failed to load commentary data for this book.')
      } else {
        setCommentaryLoadStatus('ready')
        setCommentaryLoadError('')
      }
    }

    load()
    return () => { cancelled = true }
  }, [currentBook, commentaryRetryToken])

  // Auto-select the best author/work for the current book
  const autoSelectAuthor = (book, data) => {
    const d = data || authorsData
    const bookAuthors = getAuthorsForBook(book, d)
    if (bookAuthors.length > 0) {
      // Prefer the currently selected author if they have content for this book
      const currentHasContent = bookAuthors.find(a => a.id === selectedAuthor)
      if (!currentHasContent) {
        const first = bookAuthors[0]
        setSelectedAuthor(first.id)
        const bookWork = first.works.find(w => w.book === book)
        if (bookWork) setSelectedWork(bookWork.id)
      } else {
        // Make sure selectedWork matches the book
        const bookWork = currentHasContent.works.find(w => w.book === book)
        if (bookWork && bookWork.id !== selectedWork) {
          setSelectedWork(bookWork.id)
        }
      }
    }
  }
  
  const { 
    bookmarks, addBookmark, removeBookmark, updateBookmark, isBookmarked,
    commentaryBookmarks, isCommentaryBookmarked, toggleCommentaryBookmark,
    notes, saveNote, saveNotes, deleteNote, deleteNoteById,
    addHighlight, removeHighlights, isHighlighted, getVerseHighlightColor,
    addTextHighlight, removeTextHighlight, isTextSelectionHighlighted, getTextSelectionHighlight,
    getTextHighlights, saveTextNote, hydrated,
  } = useBookmarks()

  useEffect(() => {
    if (bibleData && !translationLoading && hydrated) onReaderReady?.(true)
  }, [bibleData, translationLoading, hydrated, onReaderReady])

  const existingTextSelectionNote = useMemo(() => (
    textSelection
      ? notes.find(note => textSelectionMatchesAnnotation(textSelection, note)) || null
      : null
  ), [notes, textSelection])

  const activeTextHighlight = textSelection ? getTextSelectionHighlight(textSelection) : null
  const committedTextSelection = useMemo(
    () => combineBibleTextSelections(textSelectionSession?.committed || []),
    [textSelectionSession?.committed]
  )
  const getVisibleTextHighlights = useCallback((book, chapter, verse, selectedTranslationId, verseText) => {
    const savedHighlights = getTextHighlights(book, chapter, verse, selectedTranslationId, verseText)
    const selectionPreviews = (committedTextSelection?.segments || [])
      .filter(segment =>
        segment.book === book
        && segment.chapter === Number(chapter)
        && segment.verse === Number(verse)
        && segment.translationId === selectedTranslationId
      )
      .map(segment => {
        const resolved = resolveTextAnchor(segment, verseText)
        return resolved ? { ...resolved, selectionPreview: true } : null
      })
      .filter(Boolean)
    return [...savedHighlights, ...selectionPreviews]
  }, [committedTextSelection, getTextHighlights])

  useEffect(() => {
    let frame = null
    const updateSelection = () => {
      if (frame != null) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (multiSelectMode) {
          setTextSelectionSession(null)
          return
        }
        const browserSelection = window.getSelection()
        const captured = captureBibleTextSelection(browserSelection, bibleContainerRef.current)
        if (!captured) {
          if (browserSelection?.isCollapsed) nativeSelectionCollapsedRef.current = true
          return
        }

        const startedAfterCollapse = nativeSelectionCollapsedRef.current
        nativeSelectionCollapsedRef.current = false
        setIsSidebarOpen(false)
        setShowGoToPassageButton(false)
        setTextSelectionSession(previous => {
          if (!previous) return { committed: [], draft: captured, awaitingSnippet: false }
          const startsAnotherSnippet = previous.awaitingSnippet || (startedAfterCollapse && previous.draft)
          return startsAnotherSnippet
            ? {
                committed: previous.draft
                  ? [...(previous.committed || []), previous.draft]
                  : (previous.committed || []),
                draft: captured,
                awaitingSnippet: false,
              }
            : { ...previous, draft: captured, awaitingSnippet: false }
        })
      })
    }
    document.addEventListener('selectionchange', updateSelection)
    return () => {
      document.removeEventListener('selectionchange', updateSelection)
      if (frame != null) cancelAnimationFrame(frame)
    }
  }, [currentBook, currentChapter, multiSelectMode, parallelMode, translationId])

  useEffect(() => {
    clearTextSelection()
  }, [clearTextSelection, currentBook, currentChapter, parallelMode, translationId])

  useEffect(() => {
    saveBibleProgress(currentBook, currentChapter).catch(() => {})
  }, [currentBook, currentChapter])

  useEffect(() => {
    if (!location.state?.openResources) return
    setShowResources(true)
    navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, location.state, navigate])

  // An incoming route wins over the previous render's passage state. Keep both
  // directions in one effect so a changing navigate callback cannot write the
  // old chapter back while the new URL is being adopted.
  useEffect(() => {
    const previous = lastPassageUrlRef.current
    const urlChanged = previous.book !== urlBook || previous.chapter !== urlChapter
    lastPassageUrlRef.current = { book: urlBook, chapter: urlChapter }
    if (urlChanged) {
      if (urlBook && urlBook !== currentBook) setCurrentBook(urlBook)
      if (urlChapter && urlChapter !== currentChapter) setCurrentChapter(urlChapter)
      return
    }

    const expectedSlug = bookToSlug(currentBook)
    if (bookSlug !== expectedSlug || urlChapter !== currentChapter) {
      navigate(`/${expectedSlug}/${currentChapter}`, { replace: true })
    }
  }, [bookSlug, urlBook, urlChapter, currentBook, currentChapter, navigate])

  // Handle external deep links that should open commentary at a specific verse
  useEffect(() => {
    const incoming = location.state?.openCommentaryVerse
    // After Back, the commentary layer below knows whether it was still open.
    if (isReturn(location.key) && !(window.innerWidth >= 1024)) return
    if (!incoming?.book || incoming?.chapter == null || incoming?.verse == null) return

    const incomingBook = incoming.book
    const incomingChapter = Number(incoming.chapter)
    const incomingVerse = Number(incoming.verse)

    if (!incomingBook || !Number.isInteger(incomingChapter) || !Number.isInteger(incomingVerse)) return

    const verseText = getVerseTextWithPsalmSuperscription(
      bibleData,
      incomingBook,
      incomingChapter,
      incomingVerse,
      translationId
    )

    const incomingSelection = { book: incomingBook, chapter: incomingChapter, verse: incomingVerse, text: verseText }
    setCurrentBook(incomingBook)
    setCurrentChapter(incomingChapter)
    setSelectedVerse(incomingSelection)
    setSelectedVerses([incomingSelection])
    setMultiSelectMode(false)
    setIsSidebarOpen(true)
    setShowGoToPassageButton(incoming.goTo !== false)
  }, [location.key, bibleData])

  useEffect(() => {
    setSelectedVerses(prev =>
      prev.filter(v => (v.book || currentBook) === currentBook && v.chapter === currentChapter)
    )
    setSelectedVerse(prev => {
      if (!prev) return null
      if ((prev.book || currentBook) === currentBook && prev.chapter === currentChapter) return prev
      return null
    })
  }, [currentBook, currentChapter])

  // Check screen size for responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1024) // lg breakpoint
    }
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  // Track verse positions for sidebar alignment
  const updateVersePosition = useCallback((verseKey, position) => {
    setVersePositions(prev => ({
      ...prev,
      [verseKey]: position
    }))
  }, [])

  // Get commentary for a specific verse or chapter (for any book with loaded commentary)
  const getCommentaryForVerse = (chapter, verse) => {
    // Search all loaded authors for commentary on this book/chapter/verse
    for (const author of authorsData) {
      for (const work of author.works) {
        if (work.book !== currentBook || !work.loaded) continue
        const found = work.commentaries.find(c =>
          c.verses && c.verses.some(v => v.chapter === chapter && v.verse === verse)
        ) || work.commentaries.find(c => c.chapter === chapter && !c.verses)
        if (found) return found
      }
    }
    return null
  }

  // Check if verse has commentary from any loaded author
  const hasCommentary = (chapter, verse) => {
    return hasAnyCommentary(currentBook, chapter, verse, authorsData)
  }

  // Get current book data from Bible
  const currentBookData = useMemo(() => {
    return bibleData?.books?.find(b => b.name === currentBook) || null
  }, [currentBook, bibleData])

  // Get current chapter data
  const currentChapterData = useMemo(() => {
    if (!currentBookData) return null
    const chapter = currentBookData.chapters.find(c => c.number === currentChapter)
    return withPsalmSuperscriptionVerse(chapter, currentBook, translationId)
  }, [currentBookData, currentBook, currentChapter, translationId])

  const secondaryChapterData = useMemo(() => {
    if (!parallelBibleData || !parallelMode) return null
    const bookData = parallelBibleData.books?.find(b => b.name === currentBook)
    if (!bookData) return null
    const chapter = bookData.chapters.find(c => c.number === currentChapter) || null
    return withPsalmSuperscriptionVerse(chapter, currentBook, parallelTranslationId)
  }, [parallelBibleData, parallelMode, currentBook, currentChapter, parallelTranslationId])

  // Get book metadata (chapters count, etc.)
  const currentBookMeta = useMemo(() => {
    return bibleBooks.find(b => b.name === currentBook)
  }, [currentBook])

  // Calculate previous/next navigation
  const { hasPrevious, hasNext, goToPrevious, goToNext } = useMemo(() => {
    const bookIndex = bibleBooks.findIndex(b => b.name === currentBook)
    const chapterCount = currentBookMeta?.chapters || 1
    
    const hasPrev = !(bookIndex === 0 && currentChapter === 1)
    const hasNxt = !(bookIndex === bibleBooks.length - 1 && currentChapter === chapterCount)
    
    const goPrev = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      if (currentChapter > 1) {
        setCurrentChapter(currentChapter - 1)
      } else if (bookIndex > 0) {
        const prevBook = bibleBooks[bookIndex - 1]
        setCurrentBook(prevBook.name)
        setCurrentChapter(prevBook.chapters)
      }
    }
    
    const goNxt = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      if (currentChapter < chapterCount) {
        setCurrentChapter(currentChapter + 1)
      } else if (bookIndex < bibleBooks.length - 1) {
        const nextBook = bibleBooks[bookIndex + 1]
        setCurrentBook(nextBook.name)
        setCurrentChapter(1)
      }
    }
    
    return { hasPrevious: hasPrev, hasNext: hasNxt, goToPrevious: goPrev, goToNext: goNxt }
  }, [currentBook, currentChapter, currentBookMeta])

  const bibleAudio = useBibleAudio({ book: currentBook, chapter: currentChapterData, translationId,
    selectionMode: multiSelectMode || Boolean(textSelection), renderKey: `${parallelMode}:${parallelLoading}:${translationLoading}`, onMessage: message => showToast(message) })

  useEffect(() => { if (parallelMode) setIsSidebarOpen(false) }, [parallelMode])

  // Audio taps seek; ordinary reading retains notes.
  const handleVerseClick = (chapter, verse, verseText) => {
    if (textSelection) {
      clearTextSelection()
      setIsSidebarOpen(false)
      setShowGoToPassageButton(false)
      return
    }

    if (bibleAudio.seekVerse(verse)) return
    if (parallelMode && !multiSelectMode) return

    const clickedVerse = { book: currentBook, chapter, verse, text: verseText }

    if (multiSelectMode) {
      setSelectedVerses(prev => {
        const next = toggleVerseInSelection(prev, clickedVerse)
        const clickedIsSelected = next.some(item =>
          item.book === clickedVerse.book
          && item.chapter === clickedVerse.chapter
          && item.verse === clickedVerse.verse
        )
        setSelectedVerse(clickedIsSelected ? clickedVerse : (next[next.length - 1] || null))
        return next
      })
      setIsSidebarOpen(false)
    } else {
      setSelectedVerse(clickedVerse)
      setSelectedVerses([clickedVerse])
      setIsSidebarOpen(true)
    }

    setShowGoToPassageButton(false)
  }

  const beginFullVerseSelection = (verses) => {
    if (!Array.isArray(verses) || verses.length === 0) return
    multiSelectSnapshotRef.current = {
      selectedVerse,
      selectedVerses,
      sidebarOpen: isSidebarOpen,
      showGoToPassageButton,
    }
    clearTextSelection()
    setSelectedVerse(verses[verses.length - 1])
    setSelectedVerses(verses)
    setMultiSelectMode(true)
    setIsSidebarOpen(false)
    setShowGoToPassageButton(false)
  }

  const toggleMultiSelectMode = () => {
    if (multiSelectMode) {
      if (selectedVerses.length === 0) {
        showToast('Select at least one verse first')
        return
      }
      finishMultiSelectMode()
      return
    }

    const initialVerses = selectedVerses.length > 0
      ? selectedVerses
      : (selectedVerse ? [selectedVerse] : [])
    multiSelectSnapshotRef.current = {
      selectedVerse,
      selectedVerses: initialVerses,
      sidebarOpen: isSidebarOpen,
      showGoToPassageButton,
    }
    setSelectedVerses(initialVerses)
    setMultiSelectMode(true)
    setIsSidebarOpen(false)
    setShowGoToPassageButton(false)
  }

  // Handle bookmark toggle
  const handleBookmarkToggle = (chapter, verse, verseText) => {
    if (isBookmarked(currentBook, chapter, verse)) {
      removeBookmark(currentBook, chapter, verse)
      showToast('Bookmark removed')
    } else {
      addBookmark({
        book: currentBook,
        chapter,
        verse,
        verseText: verseText.substring(0, 100),
        userNote: ''
      })
      showToast('Verse bookmarked!')
    }
  }

  const handleBookmarkMultiple = (verses) => {
    if (!Array.isArray(verses) || verses.length === 0) {
      showToast('Select at least one verse first')
      return
    }

    const normalized = verses.map(v => ({
      book: v.book || currentBook,
      chapter: v.chapter,
      verse: v.verse,
      text: v.text || '',
    }))

    const allBookmarked = normalized.every(v => isBookmarked(v.book, v.chapter, v.verse))

    if (allBookmarked) {
      normalized.forEach(v => removeBookmark(v.book, v.chapter, v.verse))
      showToast(`Removed ${normalized.length} bookmark${normalized.length === 1 ? '' : 's'}`)
      return
    }

    let addedCount = 0
    normalized.forEach(v => {
      if (isBookmarked(v.book, v.chapter, v.verse)) return
      const verseText = v.text || getVerseTextWithPsalmSuperscription(
        bibleData,
        v.book,
        v.chapter,
        v.verse,
        translationId
      )
      addBookmark({
        book: v.book,
        chapter: v.chapter,
        verse: v.verse,
        verseText: verseText.substring(0, 100),
        userNote: ''
      })
      addedCount += 1
    })
    showToast(`Bookmarked ${addedCount} verse${addedCount === 1 ? '' : 's'}`)
  }

  const handleSaveNoteForVerse = (book, chapter, verse, text, verseText = '', options = {}) => {
    saveNote(book, chapter, verse, text, verseText, options)
    const selected = [{ book, chapter, verse, text: verseText }]
    if (options.highlight === true) {
      const color = normalizeHighlightColor(options.highlightColor || highlightColor)
      rememberHighlightColor(color)
      addHighlight(selected, color)
    } else if (isHighlighted(book, chapter, verse)) {
      removeHighlights(selected)
    }
  }

  const handleSaveNotesForVerses = (verses, text, options = {}) => {
    if (!Array.isArray(verses) || verses.length === 0) {
      showToast('Select at least one verse first')
      return
    }

    const normalized = verses.map(v => {
      const verseBook = v.book || currentBook
      const verseText = v.text || getVerseTextWithPsalmSuperscription(
        bibleData,
        verseBook,
        v.chapter,
        v.verse,
        translationId
      )
      return { book: verseBook, chapter: v.chapter, verse: v.verse, text: verseText }
    })
    saveNotes(normalized, text, options)

    if (options.highlight === true) {
      const color = normalizeHighlightColor(options.highlightColor || highlightColor)
      rememberHighlightColor(color)
      addHighlight(normalized, color)
    } else if (normalized.every(item => isHighlighted(item.book, item.chapter, item.verse))) {
      removeHighlights(normalized)
    }

    if (text.trim()) {
      showToast(verses.length === 1 ? 'Note saved' : `Saved one note for ${verses.length} verses`)
    } else {
      showToast(verses.length === 1 ? 'Note deleted' : 'Grouped note deleted')
    }
  }

  const handleHighlightMultiple = (verses, color = highlightColor, options = {}) => {
    if (!Array.isArray(verses) || verses.length === 0) {
      showToast('Select at least one verse first')
      return
    }

    const normalized = verses.map(v => {
      const book = v.book || currentBook
      return {
        book,
        chapter: v.chapter,
        verse: v.verse,
        text: v.text || getVerseTextWithPsalmSuperscription(
          bibleData,
          book,
          v.chapter,
          v.verse,
          translationId
        ),
      }
    })
    const allSelectedHighlighted = normalized.every(v => isHighlighted(v.book, v.chapter, v.verse))
    if (allSelectedHighlighted && options.force !== true) {
      removeHighlights(normalized)
      showToast(`Removed highlight from ${normalized.length} verse${normalized.length === 1 ? '' : 's'}`)
    } else {
      const normalizedColor = normalizeHighlightColor(color)
      rememberHighlightColor(normalizedColor)
      addHighlight(normalized, normalizedColor)
      showToast(`Highlighted ${normalized.length} verse${normalized.length === 1 ? '' : 's'}`)
    }
  }

  // Show toast notification
  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(null), 3000)
  }

  // Search functionality
  const handleSearch = async (query) => {
    const requestId = ++searchRequestRef.current
    const trimmedQuery = query.trim()
    setBookReferenceChoices([])

    if (!trimmedQuery) {
      setSearchResults(null)
      setSearchLoading(false)
      return
    }

    const numberedBookChoices = getBookReferenceChoices(trimmedQuery)
    if (numberedBookChoices.length > 1) {
      setSearchResults(null)
      setSearchLoading(false)
      setBookReferenceChoices(numberedBookChoices)
      return
    }

    if (numberedBookChoices.length === 1) {
      const [choice] = numberedBookChoices
      if (choice.invalidReason) { setSearchLoading(false); showToast(choice.invalidReason); return }
      setSearchQuery('')
      setSearchResults(null)
      setSearchLoading(false)
      if (choice.verse != null) navigateToVerse(choice.book, choice.chapter, choice.verse)
      else handleNavigate(choice.book, choice.chapter)
      return
    }

    // Only try to parse as a Bible reference if the query contains a number
    // (e.g. "Ps 23", "Rom 8:28"). Plain words like "husband" always do text search.
    if (/\d/.test(trimmedQuery)) {
      const ref = parseBibleReference(trimmedQuery, currentBook)
      if (ref) {
        setSearchQuery('')
        setSearchResults(null)
        setSearchLoading(false)
        if (ref.verse != null) {
          navigateToVerse(ref.book, ref.chapter, ref.verse)
        } else {
          handleNavigate(ref.book, ref.chapter)
        }
        return
      }
    }

    setSearchLoading(true)

    try {
      const bibleMatches = searchBibleVerses(bibleData, trimmedQuery, {
        maxResults: 200,
        translationId,
        hasCommentary: (book, chapter, verse) => hasAnyCommentary(book, chapter, verse, authorsData),
      })
      let commentaryMatches = { items: [], capped: false }
      let bookMatches = { books: [], capped: false }

      try {
        ;[commentaryMatches, bookMatches] = await Promise.all([
          searchCommentaryLibrary(trimmedQuery, { maxResults: 200 }),
          searchBookLibrary(trimmedQuery, { maxResults: 200, maxPerBook: 80 }),
        ])
      } catch (error) {
        console.warn('Cross-library search failed', error)
        if (commentaryMatches.items.length === 0) {
          try {
            commentaryMatches = await searchCommentaryLibrary(trimmedQuery, { maxResults: 200 })
          } catch {
            commentaryMatches = { items: [], capped: false }
          }
        }
      }

      if (requestId !== searchRequestRef.current) return

      const results = {
        verses: bibleMatches.items,
        versesCapped: bibleMatches.capped,
        commentaries: commentaryMatches.items,
        commentariesCapped: commentaryMatches.capped,
        books: bookMatches.books,
        booksCapped: bookMatches.capped,
        sectionOrder: ['verses', 'commentaries', 'books'],
      }
      remember('search', { query: trimmedQuery, results })
      setSearchResults(results)
    } finally {
      if (requestId === searchRequestRef.current) setSearchLoading(false)
    }
  }

  // Store the destination with the route, so the chapter reset cannot race it.
  const navigateToVerse = (book, chapter, verse, column) => {
    const targetBook = book || currentBook
    setSearchResults(null)
    setShowBookmarkManager(false)
    setShowGoToPassageButton(false)
    navigate(`/${bookToSlug(targetBook)}/${chapter}`, {
      state: { scrollToVerse: { book: targetBook, chapter: Number(chapter), verse: Number(verse), column } },
    })
  }

  // "See this in the Hebrew" from a footnote: the same state the header's
  // compare button and its "Original languages" choice set, then the verse.
  const showInOriginalRef = useRef(null)
  useLayoutEffect(() => {
    showInOriginalRef.current = (book, chapter, verse) => {
      if (translationId !== 'ORIGINAL') {
        setParallelTranslationId('ORIGINAL')
        setParallelMode(true)
      }
      navigateToVerse(book, chapter, verse, 'ORIGINAL')
    }
  })
  const scrolledToVerseRef = useRef(null)
  const readerActions = useMemo(() => ({
    showInOriginal: (book, chapter, verse) => showInOriginalRef.current?.(book, chapter, verse),
  }), [])

  useLayoutEffect(() => {
    const target = location.state?.scrollToVerse
    const place = `${location.key}:${translationId}:${parallelMode}`
    if (isReturn(location.key) || scrolledToVerseRef.current === place) return
    if (location.state?.audioTranslation && location.state.audioTranslation !== translationId) return
    if (!target || target.column === 'ORIGINAL' || target.book !== currentBook || target.chapter !== currentChapter || !bibleData || translationLoading) return
    const element = bibleContainerRef.current?.querySelector(`#verse-${target.chapter}-${target.verse}`)
    if (!element) return
    let highlightTimer
    const frame = requestAnimationFrame(() => {
      scrolledToVerseRef.current = place
      element.scrollIntoView({ behavior: 'instant', block: 'center' })
      if (!location.state?.audioNavigation) element.classList.add('bg-yellow-100')
      highlightTimer = setTimeout(() => element.classList.remove('bg-yellow-100'), 2000)
    })
    return () => { cancelAnimationFrame(frame); clearTimeout(highlightTimer); element.classList.remove('bg-yellow-100') }
  }, [location.key, location.state, currentBook, currentChapter, bibleData, translationLoading, translationId, parallelMode, showBookmarkManager])

  // Public passage links: /john/7/53-8:11?t=KJV,BSB. The passage stays marked
  // while the reader is inside it (so 8:1–11 is marked after "next chapter").
  const [linkedPassage, setLinkedPassage] = useState(() => (
    verseSpec ? parsePassageLink(bookSlug, chapterNum, verseSpec) : null
  ))
  // Editing the hash by hand keeps location.key ("default"), so watch the route too.
  const linkRouteKey = `${location.key}|${location.pathname}|${location.search}`
  const linkedScrollKeyRef = useRef(verseSpec && !isReturn(location.key) ? linkRouteKey : null)
  useEffect(() => {
    const returned = isReturn(location.key)
    const linked = returned ? null : parseLinkTranslations(location.search)
    if (linked) {
      followLink(linked)
      setTranslationId(linked.primary)
      if (linked.secondary) setParallelTranslationId(linked.secondary)
      setParallelMode(Boolean(linked.secondary))
    }
    if (!verseSpec) return
    setLinkedPassage(parsePassageLink(bookSlug, chapterNum, verseSpec))
    if (!returned && !location.state?.keepPlace) linkedScrollKeyRef.current = linkRouteKey
  }, [linkRouteKey]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!linkedPassage) return
    if (linkedPassage.book !== currentBook
      || currentChapter < linkedPassage.startChapter || currentChapter > linkedPassage.endChapter) {
      setLinkedPassage(null)
    }
  }, [linkedPassage, currentBook, currentChapter])

  const parallelReady = !parallelMode || (!parallelLoading && Boolean(parallelBibleData))
  useLayoutEffect(() => {
    const passage = linkedPassage
    if (!passage || linkedScrollKeyRef.current !== linkRouteKey) return
    if (!bibleData || translationLoading || !parallelReady) return
    if (passage.book !== currentBook || passage.startChapter !== currentChapter) return
    const element = bibleContainerRef.current?.querySelector(`#verse-${passage.startChapter}-${passage.startVerse}`)
    if (!element) return
    const scroll = () => {
      if (element.isConnected) element.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    // The chapter is in the DOM now; scroll at once, then again once layout
    // settles (web fonts can reflow the chapter after the first scroll).
    linkedScrollKeyRef.current = null
    scroll()
    const frame = requestAnimationFrame(scroll)
    const timer = setTimeout(scroll, 250)
    document.fonts?.ready?.then(scroll)
    return () => { cancelAnimationFrame(frame); clearTimeout(timer) }
  }, [linkRouteKey, linkedPassage, currentBook, currentChapter, bibleData, translationLoading, parallelReady])

  // Once the reader chooses, the address must not bring the link's translations
  // back on a reload, nor pass them on when copied.
  const dropLinkTranslations = () => {
    const query = new URLSearchParams(location.search)
    if (!query.has('t')) return
    query.delete('t')
    navigate({ pathname: location.pathname, search: query.toString() }, { replace: true, state: { keepPlace: true } })
  }

  const isVerseInLinkedPassage = useCallback((chapter, verse) => (
    isVerseInPassage(linkedPassage, currentBook, chapter, verse)
  ), [linkedPassage, currentBook])

  // Navigate to book and chapter
  const handleNavigate = (bookName, chapter, options) => {
    const path = `/${bookToSlug(bookName)}/${chapter}`
    // Choosing the chapter already on screen needs no step of its own.
    navigate(path, { replace: path === location.pathname && !hasLayer(), ...options })
  }

  const handlePlanNavigate = (bookName, chapter, path, options) => {
    if (path) {
      navigate(path, options)
      return
    }
    if (!bookName || !chapter) return
    handleNavigate(bookName, chapter, options)
  }

  // Handle author change
  const handleAuthorChange = (authorId) => {
    setSelectedAuthor(authorId)
    const author = authorsData.find(a => a.id === authorId)
    if (author && author.works.length > 0) {
      // Prefer a work for the current book with commentary for current chapter
      const workForBook = author.works.find(w =>
        w.book === currentBook && w.commentaries.some(c => c.chapter === currentChapter)
      ) || author.works.find(w => w.book === currentBook) || author.works[0]
      setSelectedWork(workForBook.id)
    }
  }

  // Handle work change
  const handleWorkChange = (workId) => {
    setSelectedWork(workId)
  }

  const bibleReady = Boolean(bibleData?.books?.length)

  return (
    <>
      <div className={`min-h-screen ${darkMode ? 'dark bg-black' : 'bg-background'}`}>
        <Header 
          onSearch={handleSearch}
          isSearchLoading={searchLoading}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onBookmarkClick={() => { setBookmarksPlace(null); setShowBookmarkManager(true) }}
          onResourcesClick={() => setShowResources(true)}
          isSidebarOpen={isLargeScreen && isSidebarOpen}
          sidebarWidth={sidebarWidth}
          textSize={textSize}
          onTextSizeChange={setTextSize}
          commentaryTextSize={commentaryTextSize}
          onCommentaryTextSizeChange={setCommentaryTextSize}
          translationId={translationId}
          onTranslationChange={id => {
            saveTranslation(id)
            setTranslationId(id)
            dropLinkTranslations()
          }}
          translationLoading={translationLoading}
          parallelMode={parallelMode}
          parallelLoading={parallelLoading}
          parallelSecondaryId={parallelTranslationId}
          greekSourceId={greekSourceId}
          onGreekSourceChange={chooseGreekSource}
          onParallelEnable={(secondaryId) => {
            if (!secondaryId || secondaryId === translationId) return
            saveParallelTranslation(secondaryId)
            setParallelTranslationId(secondaryId)
            setParallelMode(true)
            dropLinkTranslations()
          }}
          onParallelDisable={() => {
            setParallelMode(false)
            dropLinkTranslations()
          }}
          darkMode={darkMode}
          onDarkModeChange={setDarkMode}
          onSearchKeyboardCaptureChange={setNativeSearchKeyboardCaptureInputEnabled}
          onAdvancedSettingsClick={() => navigate('/settings/advanced')}
        />

        {bookReferenceChoices.length > 1 && (
          <BookReferenceChooser
            choices={bookReferenceChoices}
            onChoose={choice => leaveReferenceChoices(() => {
              setSearchQuery('')
              setSearchResults(null)
              if (choice.verse != null) navigateToVerse(choice.book, choice.chapter, choice.verse)
              else handleNavigate(choice.book, choice.chapter)
            })}
            onCancel={() => setBookReferenceChoices([])}
          />
        )}
        
        <div className="flex">
          {/* Main Content */}
          <main
            className={`reader-main flex-1 px-0 sm:px-4 py-2 sm:py-6 transition-all duration-300 ${(multiSelectMode || textSelection) ? 'reader-selecting' : ''}`}
            style={{ marginRight: isLargeScreen && isSidebarOpen ? `${sidebarWidth}px` : 0 }}
          >
            <div className="container mx-auto max-w-3xl" ref={bibleContainerRef}>
              {!bibleReady ? (
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-8 text-center mt-6">
                  {translationLoadError ? (
                    <>
                      <p className="text-gray-700 dark:text-gray-200 font-semibold mb-2">Failed to load Bible text</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{translationLoadError}</p>
                      <button
                        onClick={retryTranslationLoad}
                        className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-700 transition-colors"
                      >
                        Retry
                      </button>
                    </>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400 animate-pulse">Loading Bible text...</p>
                  )}
                </div>
              ) : searchResults ? (
                <SearchResults 
                  translationId={translationId}
                  results={searchResults}
                  query={searchQuery}
                  onVerseClick={navigateToVerse}
                  onBookClick={(bookResult) => {
                    navigate(`/resources/books/${bookResult.bookId}`, {
                      state: {
                        searchQuery,
                        chapterIndex: bookResult.chapterIndex,
                      },
                    })
                  }}
                  onCommentaryClick={(commentary) => {
                    // Navigate to the chapter and open sidebar
                    if (commentary.verses && commentary.verses.length > 0) {
                      const firstVerse = commentary.verses[0]
                      const book = commentary.book || currentBook
                      setSearchResults(null)
                      handleNavigate(book, firstVerse.chapter, { state: {
                        openCommentaryVerse: { book, chapter: firstVerse.chapter, verse: firstVerse.verse, goTo: false },
                      } })
                    }
                  }}
                  onClose={() => setSearchResults(null)}
                />
              ) : (
                <>
                  {/* Chapter Title */}
                  <h2 className="text-center text-xl font-bold text-primary dark:text-blue-400 mb-4 heading-text">
                    {readerBookName(currentBook, translationId)} {currentChapter}
                  </h2>


                  {/* Translation loading overlay */}
                  {(translationLoading || (parallelMode && parallelLoading)) && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400 animate-pulse">
                      Loading translation...
                    </div>
                  )}

                  {/* Bible Chapter Display */}
                  <ReaderActionsContext.Provider value={readerActions}>
                  {!translationLoading && (!parallelMode || !parallelLoading) && currentChapterData && (
                    parallelMode ? (
                      <ParallelBibleChapter
                        bookName={currentBook}
                        primaryChapter={currentChapterData}
                        onOccurrenceNavigate={navigateToVerse}
                        originalScrollTarget={location.state?.scrollToVerse?.column === 'ORIGINAL' ? location.state.scrollToVerse : null}
                        secondaryChapter={secondaryChapterData}
                        primaryTranslationId={translationId}
                        secondaryTranslationId={parallelTranslationId}
                        hasCommentary={hasCommentary}
                        onVerseClick={(ch, v, text) => handleVerseClick(ch, v, text)}
                        isVerseSelected={(ch, v) =>
                          selectedVerses.some(row => row.book === currentBook && row.chapter === ch && row.verse === v)
                        }
                        isBookmarked={(verse) => isBookmarked(currentBook, currentChapter, verse)}
                        isVerseHighlighted={(ch, verse) => isHighlighted(currentBook, ch, verse)}
                        getVerseHighlightColor={(ch, verse) => getVerseHighlightColor(currentBook, ch, verse)}
                        isVerseInLinkedPassage={isVerseInLinkedPassage}
                        getTextHighlights={(ch, verse, selectedTranslationId, verseText) =>
                          getVisibleTextHighlights(currentBook, ch, verse, selectedTranslationId, verseText)
                        }
                        notes={notes}
                        onBookmarkToggle={handleBookmarkToggle}
                        onVersePosition={updateVersePosition}
                        textSize={textSize}
                        primaryVerseLayout={bibleVerseLayout}
                        secondaryVerseLayout={parallelVerseLayout}
                        selectionMode={multiSelectMode}
                        greekSourceId={loadedGreekSource}
                        onGreekSourceChange={chooseGreekSource}
                      />
                    ) : (
                      <BibleChapter 
                        chapter={currentChapterData}
                        bookName={currentBook}
                        hasCommentary={hasCommentary}
                        onVerseClick={(ch, v, text) => handleVerseClick(ch, v, text)}
                        isVerseSelected={(ch, v) =>
                          selectedVerses.some(row => row.book === currentBook && row.chapter === ch && row.verse === v)
                        }
                        isBookmarked={(verse) => isBookmarked(currentBook, currentChapter, verse)}
                        isVerseHighlighted={(ch, verse) => isHighlighted(currentBook, ch, verse)}
                        getVerseHighlightColor={(ch, verse) => getVerseHighlightColor(currentBook, ch, verse)}
                        isVerseInLinkedPassage={isVerseInLinkedPassage}
                        getTextHighlights={(ch, verse, selectedTranslationId, verseText) =>
                          getVisibleTextHighlights(currentBook, ch, verse, selectedTranslationId, verseText)
                        }
                        notes={notes}
                        translationId={translationId}
                        onBookmarkToggle={handleBookmarkToggle}
                        onVersePosition={updateVersePosition}
                        textSize={textSize}
                        verseStacking={verseStacking && translationId !== 'LSV'}
                        verseLayout={bibleVerseLayout}
                        selectionMode={multiSelectMode}
                      />
                    )
                  )}
                  </ReaderActionsContext.Provider>

                  {!translationLoading && currentChapterData == null && (
                    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 text-center text-sm text-gray-500 dark:text-gray-400">
                      Unable to find chapter data for <strong>{currentBook} {currentChapter}</strong> in <strong>{translationId}</strong>.
                    </div>
                  )}

                  {/* Toggle Sidebar Button (desktop only — phones use verse tap) */}
                  {!parallelMode && !isSidebarOpen && !multiSelectMode && (
                    <button 
                      onClick={() => setIsSidebarOpen(true)}
                      className="hidden lg:block fixed bottom-20 right-4 sm:right-6 p-3 bg-secondary text-white rounded-full shadow-lg hover:bg-amber-600 transition-all duration-300 z-40"
                      title="Show Commentary"
                    >
                      📖
                    </button>
                  )}

                  {/* Back to Top (desktop only) */}
                  <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className={`hidden lg:block fixed bottom-20 p-3 bg-primary text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 ${
                      isLargeScreen && isSidebarOpen ? 'right-[26rem] xl:right-[36rem] 2xl:right-[44rem]' : isSidebarOpen ? 'right-4 sm:right-6' : 'left-4 sm:left-6'
                    }`}
                    title="Back to top"
                  >
                    ↑
                  </button>
                </>
              )}
            </div>
          </main>

          {/* Commentary Sidebar - All Screens */}
          {isSidebarOpen && !multiSelectMode && !searchResults && (
            <CommentarySidebar
              bookName={currentBook}
              authors={authorsData}
              selectedAuthor={selectedAuthor}
              selectedWork={selectedWork}
              onAuthorChange={handleAuthorChange}
              onWorkChange={handleWorkChange}
              chapter={currentChapter}
              loading={commentaryLoadStatus === 'loading'}
              commentaryLoadStatus={commentaryLoadStatus}
              commentaryLoadError={commentaryLoadError}
              onRetryCommentaryLoad={retryCommentaryLoad}
              versePositions={versePositions}
              selectedVerse={selectedVerse}
              selectedVerses={selectedVerses}
              sermonPublicationSources={sermonPublicationSources}
              multiSelectMode={multiSelectMode}
              onToggleMultiSelect={toggleMultiSelectMode}
              translationId={translationId}
              bibleData={bibleData}
              parallelMode={parallelMode}
              parallelTranslationId={parallelTranslationId}
              parallelBibleData={parallelBibleData}
              commentaryTextSize={commentaryTextSize}
              sidebarWidth={sidebarWidth}
              onSidebarWidthChange={setSidebarWidth}
              isBookmarked={(ch, v) => isBookmarked(currentBook, ch, v)}
              onBookmarkVerse={(ch, v) => {
                const verseData = currentChapterData?.verses.find(verse => verse.number === v)
                handleBookmarkToggle(ch, v, verseData?.text || '')
              }}
              onBookmarkVerses={handleBookmarkMultiple}
              isCommentaryBookmarked={isCommentaryBookmarked}
              onBookmarkCommentary={(commentary) => {
                const author = authorsData.find(a => a.id === selectedAuthor)
                const work = author?.works.find(w => w.id === selectedWork)
                const added = toggleCommentaryBookmark(commentary, author?.name, work?.title)
                showToast(added ? 'Commentary bookmarked!' : 'Bookmark removed')
              }}
              notes={notes}
              onSaveNote={handleSaveNoteForVerse}
              onSaveNotes={handleSaveNotesForVerses}
              isVerseHighlighted={(book, chapter, verse) => isHighlighted(book, chapter, verse)}
              getVerseHighlightColor={(book, chapter, verse) => getVerseHighlightColor(book, chapter, verse)}
              highlightColor={highlightColor}
              onChooseHighlightColor={rememberHighlightColor}
              onShowToast={showToast}
              onClose={closeCommentary}
              showGoToButton={showGoToPassageButton}
              onGoToVerse={() => {
                if (!selectedVerse) return
                // On a phone the commentary covers the passage.
                if (commentaryIsLayer) setIsSidebarOpen(false)
                navigateToVerse(selectedVerse.book || currentBook, selectedVerse.chapter, selectedVerse.verse)
              }}
            />
          )}
        </div>

        {/* Bookmark Manager */}
        {showBookmarkManager && (
          <BookmarkManager 
            bookmarks={bookmarks}
            commentaryBookmarks={commentaryBookmarks}
            notes={notes}
            place={bookmarksPlace}
            onLeave={place => remember('bookmarks', place)}
            onClose={() => setShowBookmarkManager(false)}
            onNavigate={(book, chapter, verse) => navigateToVerse(book, chapter, verse)}
            onDelete={(id) => {
              const bookmark = bookmarks.find(b => b.id === id)
              if (bookmark) {
                removeBookmark(bookmark.book, bookmark.chapter, bookmark.verse)
                showToast('Bookmark deleted')
              }
            }}
            onUpdateNote={(id, note) => updateBookmark(id, { userNote: note })}
            onDeleteCommentary={(commentaryId) => {
              toggleCommentaryBookmark({ id: commentaryId })
              showToast('Commentary bookmark removed')
            }}
            onDeleteNote={(book, chapter, verse, noteId) => {
              if (noteId) deleteNoteById(noteId)
              else deleteNote(book, chapter, verse)
              showToast('Note deleted')
            }}
            onNavigateToCommentary={(chapter, commentaryId, book) => {
              setShowBookmarkManager(false)
              setIsSidebarOpen(true)
              handleNavigate(book || currentBook, chapter)
            }}
          />
        )}

        {/* Resources Modal */}
        {showResources && (
          <ResourcesModal
            onClose={() => setShowResources(false)}
          />
        )}

        {textSelection && !multiSelectMode && !searchResults && !showBookmarkManager && !showResources && (
          <TextSelectionBar
            selection={textSelection}
            highlighted={Boolean(activeTextHighlight)}
            existingNote={existingTextSelectionNote}
            highlightColor={activeTextHighlight?.color || highlightColor}
            onChooseHighlightColor={rememberHighlightColor}
            onToggleHighlight={(color, options = {}) => {
              if (isTextSelectionHighlighted(textSelection) && options.force !== true) {
                removeTextHighlight(textSelection)
                showToast('Text highlight removed')
              } else {
                const normalizedColor = normalizeHighlightColor(color || highlightColor)
                rememberHighlightColor(normalizedColor)
                addTextHighlight(textSelection, normalizedColor)
                showToast(`${textSelection.snippetCount || 1} text snippet${textSelection.snippetCount === 1 ? '' : 's'} highlighted`)
              }
              clearTextSelection()
            }}
            onAddSnippet={addAnotherTextSnippet}
            onSelectFullVerses={() => beginFullVerseSelection(textSelection.verses)}
            onSaveNote={(text, options) => {
              saveTextNote(textSelection, text, options)
              if (options.highlight === true) {
                const normalizedColor = normalizeHighlightColor(options.highlightColor || highlightColor)
                rememberHighlightColor(normalizedColor)
                addTextHighlight(textSelection, normalizedColor)
              } else if (isTextSelectionHighlighted(textSelection)) {
                removeTextHighlight(textSelection)
              }
              showToast(text.trim() ? 'Note saved' : 'Note deleted')
              clearTextSelection()
            }}
            onCancel={clearTextSelection}
            onShowToast={showToast}
          />
        )}

        {multiSelectMode && !searchResults && !showBookmarkManager && !showResources && (
          <VerseSelectionBar
            bookName={currentBook}
            selectedVerses={selectedVerses}
            translationId={translationId}
            bibleData={bibleData}
            parallelMode={parallelMode}
            parallelTranslationId={parallelTranslationId}
            parallelBibleData={parallelBibleData}
            notes={notes}
            allBookmarked={selectedVerses.length > 0 && selectedVerses.every(item =>
              isBookmarked(item.book || currentBook, item.chapter, item.verse)
            )}
            allHighlighted={selectedVerses.length > 0 && selectedVerses.every(item =>
              isHighlighted(item.book || currentBook, item.chapter, item.verse)
            )}
            highlightColor={selectedVerses
              .map(item => getVerseHighlightColor(item.book || currentBook, item.chapter, item.verse))
              .find(Boolean) || highlightColor}
            onBookmark={() => handleBookmarkMultiple(selectedVerses)}
            onToggleHighlight={(color) => handleHighlightMultiple(selectedVerses, color)}
            onApplyHighlight={(color) => handleHighlightMultiple(selectedVerses, color, { force: true })}
            onChooseHighlightColor={rememberHighlightColor}
            onSaveNotes={handleSaveNotesForVerses}
            onShowToast={showToast}
            onCancel={cancelMultiSelectMode}
            onDone={finishMultiSelectMode}
          />
        )}

        {/* Bottom Navigation */}
        {!multiSelectMode && !textSelection && !searchResults && !showBookmarkManager && (
          <BottomNav
            translationId={translationId}
            currentBook={currentBook}
            currentChapter={currentChapter}
            audioControl={<AudioPlayButton track={bibleAudio.track} />}
            books={bibleBooks}
            onNavigate={handleNavigate}
            onNavigateToVerse={navigateToVerse}
            onPlanNavigate={handlePlanNavigate}
            onPrevious={goToPrevious}
            onNext={goToNext}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
            isSidebarOpen={isLargeScreen && isSidebarOpen}
            sidebarWidth={sidebarWidth}
            activePlan={activeReadingPlan}
          />
        )}

        {/* Toast Notification */}
        {toast && (
          <div className={`fixed ${multiSelectMode ? 'bottom-40' : 'bottom-20'} left-1/2 transform -translate-x-1/2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 px-6 py-3 rounded-lg shadow-lg z-[70] animate-fade-in`}>
            {toast}
          </div>
        )}
      </div>
    </>
  )
}

// Main App with Router
function App() {
  const [readerReady, setReaderReady] = useState(false)
  useAutomaticSync(readerReady)
  const [sideButtonScroll, setSideButtonScrollState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.sideButtonScroll)
      if (saved != null) return saved === 'true'
    } catch {}
    return isNativeAndroid()
  })
  const [verseStacking, setVerseStackingState] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEYS.verseStacking) !== 'false' } catch { return true }
  })
  const setVerseStacking = useCallback(enabled => {
    setVerseStackingState(Boolean(enabled))
    setStoredValue(STORAGE_KEYS.verseStacking, String(Boolean(enabled))).catch(() => {})
  }, [])
  const [advancedSettings, setAdvancedSettingsState] = useState(loadAdvancedSettings)

  const setSideButtonScroll = useCallback((enabled) => {
    const next = Boolean(enabled)
    setSideButtonScrollState(next)
    setStoredValue(STORAGE_KEYS.sideButtonScroll, String(next)).catch(() => {})
  }, [])

  const setAdvancedSettings = useCallback((settings) => {
    const normalized = normalizeAdvancedSettings(settings)
    setAdvancedSettingsState(normalized)
    setStoredValue(STORAGE_KEYS.advancedSettings, JSON.stringify(normalized)).catch(() => {})
  }, [])

  useEffect(() => {
    refreshStaleContentServers().catch(() => {})
  }, [])

  return (
    <Router>
      <AudioProvider>
      <ScrollToTopOnRouteChange />
      <NativeBackNavigation />
      <AndroidReaderControls
        enabled={sideButtonScroll}
        volumeScrollAnimationMs={advancedSettings.volumeScrollAnimationMs}
        volumeScrollDistancePercent={advancedSettings.volumeScrollDistancePercent}
      />
      <Suspense fallback={<div className="min-h-screen bg-background dark:bg-gray-900 flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">Loading…</div>}>
        <Routes>
          <Route path="/settings/audio" element={<AudioSettings />} />
          <Route path="/audio" element={<AudioLibrary />} />
          <Route path="/settings/storage" element={<InternalStorage />} />
          <Route path="/transcript/:transcriptId" element={<TranscriptViewer />} />
          <Route path="/resources/confessions/:itemId" element={<ConfessionViewer />} />
          <Route path="/resources/books/:itemId" element={<BookViewer />} />
          <Route path="/reading-plan-join" element={<ReadingPlanInviteRedirect />} />
          <Route path="/resources/reading-plans/:itemId/note/:day/:noteId" element={<ReadingPlanNoteViewer />} />
          <Route path="/resources/reading-plans/:itemId" element={<ReadingPlanViewer />} />
          <Route path="/resources/tools/:itemId" element={<ToolViewer />} />
          <Route path="/resources/content/:contentKey" element={<RemoteResourceViewer />} />
          {/* Songs and hymns moved to the libre.church app; old song links open the Bible. */}
          <Route path="/community-song" element={<Navigate to="/genesis/1" replace />} />
          <Route path="/resources/songs/*" element={<Navigate to="/genesis/1" replace />} />
          <Route path="/resources/tools/hymns" element={<Navigate to="/genesis/1" replace />} />
          <Route path="/resources/sermons/:serverId/:publicId" element={<PublishedSermonArchivePage />} />
          <Route path="/resources/sermons" element={<PublishedSermonArchivePage />} />
          <Route path="/resources/:categoryId" element={<ResourcePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/thanks" element={<SpecialThanksPage />} />
          {/* The addresses before December 2026, kept for saved links. */}
          <Route path="/settings/about" element={<Navigate to="/about" replace />} />
          <Route path="/settings/about/thanks" element={<Navigate to="/about/thanks" replace />} />
          <Route path="/translations" element={<TranslationsPage />} />
          <Route path="/translations/:translationId" element={<TranslationsPage />} />
          <Route path="/settings/advanced" element={<AdvancedSettingsPage settings={advancedSettings} onSettingsChange={setAdvancedSettings} sideButtonScroll={sideButtonScroll} onSideButtonScrollChange={setSideButtonScroll} verseStacking={verseStacking} onVerseStackingChange={setVerseStacking} />} />
          <Route path="/settings/sync" element={<SyncSettingsPage />} />
          <Route path="/settings/content-servers" element={<ContentServersPage />} />
          <Route path="/community/callback" element={<CommunityCallbackPage />} />
          {/* Community Home and the church calendar moved to the libre.church app; old links open the Bible. */}
          <Route path="/community" element={<Navigate to="/genesis/1" replace />} />
          <Route path="/community/calendar/*" element={<Navigate to="/genesis/1" replace />} />
          <Route path="/:bookSlug/:chapterNum/:verseSpec" element={<BibleStudyApp verseStacking={verseStacking} onReaderReady={setReaderReady} />} />
          <Route path="/:bookSlug/:chapterNum" element={<BibleStudyApp verseStacking={verseStacking} onReaderReady={setReaderReady} />} />
          <Route path="/:bookSlug" element={<BibleStudyApp verseStacking={verseStacking} onReaderReady={setReaderReady} />} />
          <Route path="/" element={<HomeRedirect />} />
          <Route path="*" element={<Navigate to="/genesis/1" replace />} />
        </Routes>
      </Suspense>
      </AudioProvider>
    </Router>
  )
}

export default App
