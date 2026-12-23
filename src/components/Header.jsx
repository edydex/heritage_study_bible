import { lazy, Suspense, useState, useRef, useEffect, useMemo } from 'react'
import { useBackLayer } from '../hooks/useBackLayer'
import ReaderSettings from './ReaderSettings'
import ReaderTextSize from './ReaderTextSize'
import { translations, parallelTranslations } from '../data/translations'
import { translationDisplayAbbr } from '../utils/translationDisplay'
import { greekNtSources, NESTLE_1904 } from '../data/originalLanguages'
import { isNativeAndroid, setNativeReaderChromeHidden } from '../services/androidControls'
import { useTranslationFavorites } from '../services/translationFavorites'
import { savedTranslation } from '../services/translationChoice'

const TranslationsDialog = lazy(() => import('./TranslationPages'))

const NATIVE_VOLUME_NEXT_EVENT = 'heritage:native-volume-next'
const READER_CHROME_SUPPRESS_EVENT = 'heritage:reader-chrome-suppress-show'
const READER_HEADER_HIDE_SCROLL_PX = 24
const READER_HEADER_SHOW_SCROLL_PX = 64
const READER_HEADER_MIN_SCROLL_DELTA_PX = 4
const READER_CHROME_SETTLE_MS = 700
const READER_VOLUME_NEXT_HEADER_SUPPRESS_MS = 1800

function Header({
  onSearch,
  isSearchLoading = false,
  searchQuery,
  setSearchQuery,
  onBookmarkClick,
  onResourcesClick,
  isSidebarOpen = false,
  sidebarWidth = 540,
  textSize = 18,
  onTextSizeChange,
  commentaryTextSize = 14,
  onCommentaryTextSizeChange,
  translationId,
  onTranslationChange,
  translationLoading,
  parallelMode = false,
  parallelLoading = false,
  parallelSecondaryId = null,
  greekSourceId = NESTLE_1904,
  onGreekSourceChange,
  onParallelEnable,
  onParallelDisable,
  darkMode = false,
  onDarkModeChange,
  onSearchKeyboardCaptureChange,
  onAdvancedSettingsClick,
  hidden = false,
}) {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showTranslations, setShowTranslations] = useState(false)
  const [showParallelModal, setShowParallelModal] = useState(false)
  const [autoHidden, setAutoHidden] = useState(false)
  // { kind: 'list', target: 'main' | 'parallel' } or { kind: 'info', id }
  const [dialogView, setDialogView] = useState(null)
  useBackLayer(showTranslations, () => setShowTranslations(false))
  useBackLayer(showParallelModal, () => setShowParallelModal(false))
  const { favorites } = useTranslationFavorites()
  const translationsRef = useRef(null)
  const suppressShowUntilRef = useRef(0)
  const chromeSettleUntilRef = useRef(0)
  const nativeChromeHiddenRef = useRef(null)
  const [isSmallScreen, setIsSmallScreen] = useState(false)
  // The menus list starred translations plus whatever is open now.
  const menuTranslations = useMemo(
    () => translations.filter(t => favorites.includes(t.id) || t.id === translationId || t.id === savedTranslation()),
    [favorites, translationId, showTranslations],
  )
  const parallelMenuTranslations = useMemo(
    () => parallelTranslations.filter(t => t.id === 'ORIGINAL' || favorites.includes(t.id) || t.id === parallelSecondaryId),
    [favorites, parallelSecondaryId],
  )

  // Track screen size for responsive placeholder
  useEffect(() => {
    const check = () => setIsSmallScreen(window.innerWidth < 640)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const inputRef = useRef(null)

  const setSearchKeyboardCapture = (enabled) => {
    onSearchKeyboardCaptureChange?.(enabled)
  }

  useEffect(() => {
    return () => onSearchKeyboardCaptureChange?.(false)
  }, [onSearchKeyboardCaptureChange])

  useEffect(() => {
    if (!isNativeAndroid()) return undefined

    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0
    let upwardTravel = 0
    let downwardTravel = 0
    let frame = null

    const suppressHeaderShow = (durationMs = READER_VOLUME_NEXT_HEADER_SUPPRESS_MS) => {
      suppressShowUntilRef.current = Math.max(
        suppressShowUntilRef.current,
        performance.now() + durationMs
      )
      setAutoHidden(true)
    }

    const handleNativeVolumeNext = () => {
      suppressHeaderShow()
    }

    const handleReaderChromeSuppress = (event) => {
      const durationMs = Number(event.detail?.durationMs)
      suppressHeaderShow(Number.isFinite(durationMs) && durationMs > 0
        ? durationMs
        : READER_VOLUME_NEXT_HEADER_SUPPRESS_MS)
    }

    const handleScroll = () => {
      if (frame != null) return

      frame = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY || document.documentElement.scrollTop || 0
        const delta = currentScrollY - lastScrollY
        const absDelta = Math.abs(delta)
        const now = performance.now()

        if (currentScrollY <= 2) {
          upwardTravel = 0
          downwardTravel = 0
          setAutoHidden(now < suppressShowUntilRef.current)
          lastScrollY = currentScrollY
          frame = null
          return
        }

        if (absDelta < READER_HEADER_MIN_SCROLL_DELTA_PX || now < chromeSettleUntilRef.current) {
          lastScrollY = currentScrollY
          frame = null
          return
        }

        if (delta > 0) {
          downwardTravel += delta
          upwardTravel = 0
          if (currentScrollY > READER_HEADER_HIDE_SCROLL_PX && downwardTravel >= READER_HEADER_HIDE_SCROLL_PX) {
            setAutoHidden(true)
            downwardTravel = 0
          }
        } else if (delta < 0) {
          upwardTravel += -delta
          downwardTravel = 0
          if (now >= suppressShowUntilRef.current && upwardTravel >= READER_HEADER_SHOW_SCROLL_PX) {
            setAutoHidden(false)
            upwardTravel = 0
          }
        }

        lastScrollY = currentScrollY
        frame = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener(NATIVE_VOLUME_NEXT_EVENT, handleNativeVolumeNext)
    window.addEventListener(READER_CHROME_SUPPRESS_EVENT, handleReaderChromeSuppress)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener(NATIVE_VOLUME_NEXT_EVENT, handleNativeVolumeNext)
      window.removeEventListener(READER_CHROME_SUPPRESS_EVENT, handleReaderChromeSuppress)
      if (frame != null) window.cancelAnimationFrame(frame)
      nativeChromeHiddenRef.current = false
      setNativeReaderChromeHidden(false).catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (!isNativeAndroid()) return
    const shouldHide = (hidden || autoHidden) && !isSearchFocused && !showSettings && !showTranslations && !showParallelModal && !dialogView
    if (nativeChromeHiddenRef.current === shouldHide) return
    nativeChromeHiddenRef.current = shouldHide
    chromeSettleUntilRef.current = performance.now() + READER_CHROME_SETTLE_MS
    setNativeReaderChromeHidden(shouldHide).catch(() => {})
  }, [autoHidden, hidden, isSearchFocused, showSettings, showTranslations, showParallelModal])

  const handleSubmit = (e) => {
    e.preventDefault()
    // Use the actual DOM input value to avoid any browser autocomplete interference
    const input = inputRef.current
    const value = input ? input.value : searchQuery
    input?.blur()
    setIsSearchFocused(false)
    onSearch(value)
  }

  // Close translation dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (translationsRef.current && !translationsRef.current.contains(e.target)) {
        setShowTranslations(false)
      }
    }
    if (showTranslations) {
      translationsRef.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' })
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showTranslations])

  const handleParallelButtonClick = () => {
    if (parallelMode) {
      onParallelDisable?.()
      return
    }
    setShowParallelModal(true)
  }

  const handleParallelSelect = (translationOptionId) => {
    if (!translationOptionId || translationOptionId === translationId) return
    onParallelEnable?.(translationOptionId)
    setShowParallelModal(false)
  }

  return (
    <header
      className={`reader-primary-header bg-primary text-white shadow-lg sticky top-0 z-40 transition-transform duration-200 ease-out will-change-transform ${
        (hidden || autoHidden) && !isSearchFocused && !showSettings && !showTranslations && !showParallelModal && !dialogView
          ? '-translate-y-full pointer-events-none shadow-none'
          : 'translate-y-0'
      }`}
    >
      <div
        className="px-4 sm:px-6 h-14 flex items-center transition-all duration-300"
        style={{ marginRight: isSidebarOpen ? `${sidebarWidth}px` : 0 }}
      >
        <div className="flex items-center gap-3 sm:gap-4 w-full">
          {/* Logo/Title - left aligned */}
          <div className="flex-shrink-0">
            <h1 className="heading-text text-base sm:text-xl font-bold leading-tight"><span className="sm:hidden">H</span><span className="hidden sm:inline">Heritage</span></h1>
            <p className="text-[10px] sm:text-xs text-blue-200 hidden sm:block">Study Bible</p>
          </div>

          {/* Search Bar - fills available space */}
          <form onSubmit={handleSubmit} className="flex-1 min-w-0 max-w-xl">
            <div className={`flex items-center bg-white/10 rounded-lg transition-all ${isSearchFocused ? 'ring-2 ring-white/50' : ''}`}>
              <input
                ref={inputRef}
                type="text"
                name="hsb-search"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="search"
                data-testid="reader-search-input"
                placeholder={isSmallScreen ? 'Find...' : 'Search or go to verse...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onPointerDown={() => setSearchKeyboardCapture(true)}
                onFocus={() => {
                  setSearchKeyboardCapture(true)
                  setIsSearchFocused(true)
                }}
                onBlur={() => {
                  setSearchKeyboardCapture(false)
                  setIsSearchFocused(false)
                }}
                className="flex-1 bg-transparent px-2 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base text-white placeholder-blue-200 focus:outline-none min-w-0"
              />
              <button 
                type="submit"
                disabled={isSearchLoading}
                aria-label={isSearchLoading ? 'Searching' : 'Search'}
                className="px-2 sm:px-3 py-1.5 sm:py-2 hover:bg-white/10 rounded-r-lg transition-colors disabled:cursor-wait disabled:opacity-80 min-w-[2.25rem] flex items-center justify-center"
              >
                {isSearchLoading ? (
                  <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  '🔍'
                )}
              </button>
            </div>
          </form>

          {/* Translation Selector */}
          <div className="sm:relative flex-shrink-0" ref={translationsRef}>
            <button
              onClick={() => setShowTranslations(!showTranslations)}
              className={`flex items-center px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors flex-shrink-0 ${
                translationLoading
                  ? 'bg-white/20 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              title="Change translation"
            >
              <span className="text-xs sm:text-sm font-bold tracking-wide">{translationDisplayAbbr(translationId)}</span>
            </button>

            {/* Translations Dropdown */}
            {showTranslations && (
              <div className="absolute inset-x-0 mx-auto sm:inset-x-auto sm:left-0 sm:mx-0 top-full mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 w-[22rem] sm:w-64 max-w-[calc(100vw-1.5rem)] max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain z-50">
                <h4 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1 px-4">Favorites</h4>
                {menuTranslations.map((t) => (
                  <div key={t.id} className={`flex items-center ${translationId === t.id ? 'bg-primary/10' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                    <button
                      type="button"
                      aria-pressed={translationId === t.id}
                      onClick={() => {
                        onTranslationChange(t.id)
                        setShowTranslations(false)
                      }}
                      className={`flex-1 min-w-0 text-left pl-4 pr-1 py-2.5 min-h-11 flex items-center gap-3 transition-colors ${
                        translationId === t.id ? 'text-primary dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span className={`font-bold text-sm shrink-0 whitespace-nowrap w-16 ${translationId === t.id ? 'text-primary dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>{t.abbr}</span>
                      <span className={`flex-1 min-w-0 text-sm font-medium ${translationId === t.id ? 'text-primary dark:text-blue-400' : 'dark:text-gray-200'}`}>{t.name}</span>
                      {translationId === t.id && <span className="text-primary text-sm">✓</span>}
                    </button>
                    <button
                      type="button"
                      aria-label={`About ${t.abbr}`}
                      title={`About ${t.abbr}`}
                      onClick={() => { setShowTranslations(false); setDialogView({ kind: 'info', id: t.id }) }}
                      className="w-11 h-11 shrink-0 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
                    </button>
                  </div>
                ))}
                <div className="sticky -bottom-2 px-2 pt-1 pb-2 -mb-2 bg-white dark:bg-gray-800">
                  <button
                    type="button"
                    onClick={() => { setShowTranslations(false); setDialogView({ kind: 'list', target: 'main' }) }}
                    className="w-full min-h-12 px-3 flex items-center justify-between rounded-lg bg-gray-100 dark:bg-gray-700 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600"
                  >
                    <span>All translations</span>
                    <span className="font-medium text-gray-600 dark:text-gray-300">{translations.length} ›</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Parallel Mode Button */}
          <button
            onClick={handleParallelButtonClick}
            className={`flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors flex-shrink-0 ${
              parallelMode
                ? 'bg-emerald-500/80 hover:bg-emerald-500'
                : parallelLoading
                  ? 'bg-white/20 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20'
            }`}
            title={parallelMode ? 'Disable parallel mode' : 'Enable parallel mode'}
          >
            <span className="text-xs sm:text-sm font-bold tracking-wide">| |</span>
            {parallelMode && (
              <span className="hidden sm:inline text-[11px] font-semibold tracking-wide">
                {parallelSecondaryId === 'ORIGINAL' ? 'Original' : translationDisplayAbbr(parallelSecondaryId) || 'ON'}
              </span>
            )}
          </button>

          {/* Bookmark Button */}
          <button 
            onClick={onBookmarkClick}
            data-testid="open-bookmarks"
            className="flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0"
            title="View bookmarks"
          >
            <span className="text-sm sm:text-base">⭐</span>
          </button>

          {/* Resources Button */}
          <button
            onClick={onResourcesClick}
            className="flex items-center px-2 sm:px-3 py-1.5 sm:py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0"
            title="Resources"
          >
            <span className="text-sm sm:text-base">📚</span>
          </button>

          <ReaderSettings open={showSettings} onOpenChange={setShowSettings} onMoreSettingsClick={() => onAdvancedSettingsClick?.()}>
            <ReaderTextSize size={textSize} onChange={onTextSizeChange} label="Bible" heading="Bible Text" />
            <ReaderTextSize size={commentaryTextSize} onChange={onCommentaryTextSizeChange} label="Commentary" heading="Commentary" defaultSize={14} />
            {/* Dark Mode */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-2.5">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); if (onDarkModeChange) onDarkModeChange(!darkMode); }}
                className="w-full flex items-center justify-between px-1 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-sm text-gray-700 dark:text-gray-200 font-medium flex items-center gap-1.5">{darkMode ? '🌙' : '☀️'} {darkMode ? 'Dark Mode' : 'Light Mode'}</span>
                <div className={`w-11 h-6 rounded-full transition-colors relative ${darkMode ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${darkMode ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </button>
            </div>
          </ReaderSettings>
        </div>
      </div>

      {showParallelModal && (
        <div
          className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-[1px] flex items-start justify-center p-4 sm:p-6"
          onClick={() => setShowParallelModal(false)}
        >
          <div
            className="w-full max-w-2xl mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <div>
                <h3 className="heading-text text-xl text-gray-900 dark:text-gray-100">Parallel Bible Mode</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Choose a secondary translation</p>
              </div>
              <button
                onClick={() => setShowParallelModal(false)}
                className="px-2 py-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="p-5 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                {parallelMenuTranslations
                  .map((translationOption) => {
                    const isPrimary = translationOption.id === translationId
                    const isSelected = translationOption.id === parallelSecondaryId
                    return (
                      <div key={translationOption.id} className="flex items-center gap-1">
                      <button
                        onClick={() => handleParallelSelect(translationOption.id)}
                        disabled={isPrimary}
                        className={`flex-1 min-w-0 text-left px-4 py-3 rounded-lg border transition-colors ${
                          isPrimary
                            ? 'bg-gray-100 dark:bg-gray-700/80 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                            : isSelected
                              ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700'
                              : 'bg-gray-50 dark:bg-gray-700/60 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-gray-900 dark:text-gray-100">{translationOption.abbr}</span>
                              {isPrimary && <span className="text-[11px] px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-200">Primary</span>}
                              {!isPrimary && isSelected && <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-200/80 text-emerald-900">Selected</span>}
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">{translationOption.name}</div>
                            {translationOption.id === 'ORIGINAL' && <div className="text-xs text-gray-500 dark:text-gray-400">{translationOption.description}</div>}
                          </div>
                          {!isPrimary && <span className="text-primary">→</span>}
                        </div>
                      </button>
                      {translationOption.id !== 'ORIGINAL' && (
                        <button
                          type="button"
                          aria-label={`About ${translationOption.abbr}`}
                          title={`About ${translationOption.abbr}`}
                          onClick={() => { setShowParallelModal(false); setDialogView({ kind: 'info', id: translationOption.id }) }}
                          className="w-11 h-11 shrink-0 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400"
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
                        </button>
                      )}
                      </div>
                    )
                  })}
              </div>

              <button
                type="button"
                onClick={() => { setShowParallelModal(false); setDialogView({ kind: 'list', target: 'parallel' }) }}
                className="mt-3 w-full min-h-12 px-4 flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <span>All translations</span>
                <span className="font-medium text-gray-600 dark:text-gray-300">{translations.length} ›</span>
              </button>

              {onGreekSourceChange && (
                <fieldset className="mt-4 rounded-lg border border-gray-200 dark:border-gray-700 px-4 py-3" data-greek-source-choice>
                  <legend className="px-1 text-sm font-semibold text-gray-900 dark:text-gray-100">New Testament Greek text</legend>
                  {greekNtSources.map(option => (
                    <label key={option.id} className="flex items-center gap-2 py-1 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                      <input type="radio" name="parallel-greek-nt-source" value={option.id} checked={greekSourceId === option.id}
                        onChange={() => onGreekSourceChange(option.id)} />
                      {option.name}{option.id === NESTLE_1904 ? ' (default, with word links)' : ''}
                    </label>
                  ))}
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">The Old Testament always shows the Hebrew and Aramaic text.</p>
                </fieldset>
              )}

            </div>
          </div>
        </div>
      )}
      {dialogView && (
        <Suspense fallback={null}>
          <TranslationsDialog
            view={dialogView}
            onClose={() => setDialogView(null)}
            selectedId={dialogView.target === 'parallel' ? parallelSecondaryId : translationId}
            disabledId={dialogView.target === 'parallel' ? translationId : null}
            listTitle={dialogView.target === 'parallel' ? 'Parallel translation' : 'All translations'}
            onChoose={id => (dialogView.target === 'parallel' ? handleParallelSelect(id) : onTranslationChange(id))}
          />
        </Suspense>
      )}
    </header>
  )
}

export default Header
