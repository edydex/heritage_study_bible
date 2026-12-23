import { audiobookDestination, loadAudiobookTiming } from '../../services/audiobookText'
import { bibleAudioDestination, loadBibleAudioTiming } from '../../services/bibleAudio'
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { createPlatformAudioPlayer } from '../../services/nativeAudioPlayer'
import { AUDIO_CATALOG_CHANGED, formatAudioTime, getAudioTrack, nextAudioTrack } from '../../services/audioCatalog'
import { getStoredValue, setStoredValue, STORAGE_KEYS } from '../../services/persistentStorage'
import { refreshNativeSafeArea } from '../../services/androidControls'
import { clearCommunityAudioDocuments, refreshCommunityAudioCatalog } from '../../services/communityAudio'
import { COMMUNITY_SESSION_CHANGE_EVENT } from '../../services/communitySessions'
import { COMMUNITIES_CHANGE_EVENT } from '../../services/communities'
import { bookListeningProgress } from '../../services/audioProgress'
import ListeningProgress from './ListeningProgress'
import AudioTransport from './AudioTransport'
import './audio.css'

const AudioContext = createContext(null)
export const useHeritageAudio = () => useContext(AudioContext)
export function AudioPlayerControls({ track: selectedTrack, onNavigate, defaultExpanded = true } = {}) {
  const audio = useHeritageAudio()
  return audio ? <PlayerHost {...audio} selectedTrack={selectedTrack} onNavigate={onNavigate} defaultExpanded={defaultExpanded} /> : null
}
function PlayerHost({ player, state, selectedTrack, onNavigate, defaultExpanded }) {
  const currentTrack = getAudioTrack(state.trackId)
  const track = selectedTrack || currentTrack
  const active = track?.id === currentTrack?.id
  if (!active) state = { ...state, position: player.positionFor(track?.id), duration: track?.duration || 0, status: 'paused', error: null }
  const play = () => player.play(track.id)
  const seek = async position => { if (!active) await player.play(track.id); player.seek(position) }
  const navigate = useNavigate()
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [timing, setTiming] = useState(null)
  useEffect(() => {
    let cancelled = false
    setTiming(null)
    if (track) (track.bible ? loadBibleAudioTiming(track) : loadAudiobookTiming(track)).then(value => { if (!cancelled) setTiming(value) }).catch(() => {})
    return () => { cancelled = true }
  }, [track?.id])
  const destination = track?.bible ? bibleAudioDestination(track, timing, state.position) : audiobookDestination(track, timing, state.position)
  return <>
    {track && <>
      <section className="audio-player audio-player-inline" aria-label="Audio player">
        <AudioTransport state={state} play={play} pause={() => player.pause()} seek={seek} setRate={rate => player.setRate(rate)} expanded={expanded} title={
          <button type="button" className="audio-player-title" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-label={`${expanded ? 'Collapse' : 'Expand'} player · ${track.bookTitle} · ${track.title} · ${formatAudioTime(state.position)}`}>
            <strong>{track.bookTitle}</strong><span>{track.title} · {formatAudioTime(state.position)} {state.offline ? '· Offline' : ''}</span>
            <span className="audio-player-chevron" aria-hidden="true">{expanded ? '▴' : '▾'}</span>
          </button>
        }>
            <button type="button" disabled={!nextAudioTrack(track.id, -1)} onClick={() => { player.play(nextAudioTrack(track.id, -1).id, { restart: true }); onNavigate?.() }}>Previous track</button>
            <button type="button" disabled={!nextAudioTrack(track.id, 1)} onClick={() => { player.play(nextAudioTrack(track.id, 1).id, { restart: true }); onNavigate?.() }}>Next track</button>

            <button type="button" onClick={() => { onNavigate?.(); destination ? navigate(destination.path, { state: destination.state }) : navigate(track.community ? `/resources/content/${encodeURIComponent(track.community.contentKey)}` : `/resources/books/${track.textBookId || track.bookId}`) }}>{destination ? destination.state.audioParagraph ? 'Go to nearby text' : destination.state.scrollToVerse ? 'Go to playing verse' : 'Open chapter text' : 'Open book text'}</button>
            <button type="button" onClick={() => { onNavigate?.(); navigate('/audio') }}>Audio library</button>
        </AudioTransport>
        <ListeningProgress progress={bookListeningProgress(track.bookId, player.getProgress?.())} rate={state.rate} />
        {state.error && <p role="status">{state.error}</p>}
      </section>
    </>}
  </>
}
const emptyState = { trackId: null }
const noSubscribe = () => () => {}
const emptySnapshot = () => emptyState
export default function AudioProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  useEffect(() => {
    refreshNativeSafeArea()
    window.addEventListener('resize', refreshNativeSafeArea)
    window.addEventListener('heritage:native-insets-changed', refreshNativeSafeArea)
    document.addEventListener('visibilitychange', refreshNativeSafeArea)
    return () => {
      window.removeEventListener('resize', refreshNativeSafeArea)
      window.removeEventListener('heritage:native-insets-changed', refreshNativeSafeArea)
      document.removeEventListener('visibilitychange', refreshNativeSafeArea)
    }
  }, [location.pathname])
  const defaults = { followBible: true, followBooks: true, parallelMonochrome: false, showBibleBooksInAudiobooks: false }
  const [settings, setSettings] = useState(defaults)
  const settingsChanged = useRef(false)
  useEffect(() => {
    Promise.all([getStoredValue(STORAGE_KEYS.audioSettings), getStoredValue(STORAGE_KEYS.advancedSettings)]).then(([raw, advanced]) => {
      if (settingsChanged.current) return
      let legacyMonochrome = false
      try { legacyMonochrome = JSON.parse(advanced)?.eInkLightBackground === true } catch {}
      try { const value = JSON.parse(raw); setSettings({ followBible: value?.followBible !== false, followBooks: value?.followBooks !== false, parallelMonochrome: value?.parallelMonochrome === true || legacyMonochrome, showBibleBooksInAudiobooks: value?.showBibleBooksInAudiobooks === true }) } catch {}
    })
  }, [])
  useEffect(() => { document.documentElement.classList.toggle('eink-light', settings.parallelMonochrome) }, [settings.parallelMonochrome])
  const updateSettings = changes => {
    settingsChanged.current = true
    setSettings(previous => { const next = { ...previous, ...changes }; setStoredValue(STORAGE_KEYS.audioSettings, JSON.stringify(next)); return next })
  }
  const navigateRef = useRef(navigate)
  navigateRef.current = navigate
  const [player, setPlayer] = useState(null)
  useEffect(() => {
    // Use the router's navigation transaction: assigning location.hash directly
    // can race its pending HomeRedirect on a fresh install.
    let instance, cancelled = false
    refreshCommunityAudioCatalog().catch(() => {}).then(() => {
      if (cancelled) return
      instance = createPlatformAudioPlayer({ openLibrary: () => navigateRef.current('/audio') })
      setPlayer(instance)
    })
    const refresh = async () => {
      if (getAudioTrack(instance?.getSnapshot().trackId)?.community) await instance.unload()
      clearCommunityAudioDocuments()
      await refreshCommunityAudioCatalog().catch(() => {})
    }
    window.addEventListener(COMMUNITY_SESSION_CHANGE_EVENT, refresh)
    window.addEventListener(COMMUNITIES_CHANGE_EVENT, refresh)
    const catalogChanged = () => {
      const id = instance?.getSnapshot().trackId
      if (id?.startsWith('cb-') && !getAudioTrack(id)) void instance.unload()
    }
    window.addEventListener(AUDIO_CATALOG_CHANGED, catalogChanged)
    return () => { cancelled = true; instance?.dispose(); window.removeEventListener(COMMUNITY_SESSION_CHANGE_EVENT, refresh); window.removeEventListener(COMMUNITIES_CHANGE_EVENT, refresh); window.removeEventListener(AUDIO_CATALOG_CHANGED, catalogChanged) }
  }, [])
  const state = useSyncExternalStore(player?.subscribe || noSubscribe, player?.getSnapshot || emptySnapshot)
  useEffect(() => {
    if (!player) return
    const persist = () => player.persist()
    window.addEventListener('pagehide', persist)
    document.addEventListener('visibilitychange', persist)
    return () => { window.removeEventListener('pagehide', persist); document.removeEventListener('visibilitychange', persist) }
  }, [player])
  const previousTrack = useRef(null)
  useEffect(() => {
    const old = getAudioTrack(previousTrack.current), current = getAudioTrack(state.trackId)
    if (state.status !== 'playing') return
    previousTrack.current = state.trackId
    if (settings.followBible && state.status === 'playing' && old?.bible && current?.bible && old.id !== current.id
      && location.pathname === `/${old.bible.slug}/${old.bible.chapter}`) {
      navigate(`/${current.bible.slug}/${current.bible.chapter}`, { replace: true, state: { audioTranslation: current.bible.translation } })
    }
  }, [state.trackId, state.status, settings.followBible, location.pathname, navigate])
  // Keep the provider and route tree stable while saved audio loads.
  return <AudioContext.Provider value={player ? { player, state, settings, updateSettings } : null}>
    {children}
  </AudioContext.Provider>
}
