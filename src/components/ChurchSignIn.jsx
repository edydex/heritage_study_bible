import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  COMMUNITIES_CHANGE_EVENT,
  beginCommunityJoin,
  getCommunities,
  inspectCommunity,
  removeCommunity,
  refreshCommunityDiscovery,
  savePublicCommunity,
  setPrimaryCommunity,
} from '../services/communities'
import { getCommunitySession, COMMUNITY_SESSION_CHANGE_EVENT } from '../services/communitySessions'

const STATUS_LABELS = { joined: 'Joined', 'sync-only': 'Signed in for personal sync', following: 'Public resources saved', 'email-sent': 'Waiting for email sign-in' }

// Saved churches and member sign-in. Member sign-in adds a church's private
// books to the library; the one-time email link returns through
// /community/callback.
export default function ChurchSignIn() {
  const [searchParams] = useSearchParams()
  // ?signin opens this section; ?signin=<church id> also opens that church's sign-in form.
  const signInRequested = searchParams.has('signin')
  const requestedSignIn = searchParams.get('signin') || ''
  const [communities, setCommunities] = useState(() => getCommunities())
  const [joinUrl, setJoinUrl] = useState('')
  const [email, setEmail] = useState('')
  const [preview, setPreview] = useState(null)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState('')
  const [debugLink, setDebugLink] = useState('')
  const [signInRequired, setSignInRequired] = useState({})
  const [rejoining, setRejoining] = useState(null)
  const signInForm = useRef(null)
  const section = useRef(null)

  const openSignIn = community => {
    setRejoining(community)
    setEmail(community.member?.email || community.email || '')
    setMessage('')
    setDebugLink('')
  }

  useEffect(() => {
    if (signInRequested && !requestedSignIn) section.current?.scrollIntoView?.({ block: 'start' })
  }, [signInRequested, requestedSignIn])

  useEffect(() => {
    if (!requestedSignIn) return
    const community = getCommunities().find(record => record.manifest.id === requestedSignIn)
    if (community) openSignIn(community)
  }, [requestedSignIn])

  useEffect(() => {
    if (rejoining) signInForm.current?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
  }, [rejoining])

  useEffect(() => {
    const refresh = () => setCommunities(getCommunities())
    window.addEventListener(COMMUNITIES_CHANGE_EVENT, refresh)
    return () => window.removeEventListener(COMMUNITIES_CHANGE_EVENT, refresh)
  }, [])

  useEffect(() => {
    let cancelled = false, revision = 0
    async function inspectSessions() {
      const current = ++revision, required = {}
      await Promise.all(communities.filter(record => record.status === 'joined').map(async record => {
        const id = record.manifest.id
        try {
          const session = await getCommunitySession(id, record)
          const expired = session?.expiresAt && Date.parse(session.expiresAt) <= Date.now()
          if (!session?.token || expired) required[id] = true
        } catch { /* An unreadable secure store is not proof that a session expired. */ }
      }))
      if (!cancelled && current === revision) setSignInRequired(required)
    }
    const changed = () => void inspectSessions()
    void inspectSessions()
    window.addEventListener(COMMUNITY_SESSION_CHANGE_EVENT, changed)
    return () => { cancelled = true; window.removeEventListener(COMMUNITY_SESSION_CHANGE_EVENT, changed) }
  }, [communities])

  const primary = useMemo(() => communities.find(record => record.primary) || communities[0] || null, [communities])

  useEffect(() => {
    if (primary) refreshCommunityDiscovery(primary.manifest.id).catch(() => {})
  }, [primary?.manifest?.id])

  const handleSavePublic = async () => {
    setBusy('save')
    setMessage('')
    try {
      await savePublicCommunity(preview)
      setCommunities(setPrimaryCommunity(preview.manifest.id))
      setPreview(null)
      setJoinUrl('')
      setMessage('Church saved. Its public resources now appear in Resources.')
    } catch (error) { setMessage(error.message) }
    finally { setBusy('') }
  }

  const handleInspect = async event => {
    event.preventDefault()
    setBusy('inspect')
    setMessage('')
    setPreview(null)
    try {
      setPreview(await inspectCommunity(joinUrl))
    } catch (error) {
      setMessage(error.message || 'Could not read that church server.')
    } finally {
      setBusy('')
    }
  }

  const handleJoin = async community => {
    setBusy('join')
    setMessage('')
    try {
      const record = await beginCommunityJoin(community, email)
      setCommunities(getCommunities())
      setMessage(`A secure sign-in link was sent to ${record.email}. Open it on this device to finish signing in.${record.contentWarning ? ` ${record.contentWarning}` : ''}`)
      setDebugLink(record.debugLink || '')
      setPreview(null)
      setJoinUrl('')
      setEmail('')
      setRejoining(null)
    } catch (error) {
      setMessage(error.message || 'Could not begin church sign-in.')
    } finally {
      setBusy('')
    }
  }

  return (
    <section ref={section} aria-label="Church sign-in" className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 sm:p-5">
      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Church sign-in</h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Save your church to add its public library, or sign in with the email your church invited to add its member books. Personal sync is set up separately in Sync settings.</p>

      {communities.length > 0 && (
        <div className="mt-3 divide-y divide-gray-200 dark:divide-gray-700">
          {communities.map(community => (
            <div key={community.manifest.id} className="py-3 flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{community.manifest.name} {community.primary && <span className="text-xs text-primary dark:text-blue-300">· Primary</span>}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{signInRequired[community.manifest.id] && community.status === 'joined' ? 'Member sign-in needed' : STATUS_LABELS[community.status] || 'Saved church'}</p>
              </div>
              <div className="flex gap-2">
                {(community.status !== 'joined' || signInRequired[community.manifest.id]) && <button type="button" onClick={() => openSignIn(community)} className="text-xs text-primary dark:text-blue-300">{community.status === 'joined' ? 'Sign in again' : community.status === 'email-sent' ? 'Resend sign-in link' : 'Sign in as a member'}</button>}
                {!community.primary && <button type="button" onClick={() => setCommunities(setPrimaryCommunity(community.manifest.id))} className="text-xs text-primary dark:text-blue-300">Make primary</button>}
                <button type="button" onClick={() => setCommunities(removeCommunity(community.manifest.id))} className="text-xs text-red-600 dark:text-red-300">Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {rejoining && <form ref={signInForm} className="mt-4 space-y-3" onSubmit={event => { event.preventDefault(); handleJoin(rejoining) }}>
        <p className="text-sm text-gray-700 dark:text-gray-200">Sign in to {rejoining.manifest.name}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300">Use the email your church invited. Open the email link in this browser to add member books automatically.</p>
        <input aria-label="Church sign-in email" type="email" required value={email} onChange={event => setEmail(event.target.value)} className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2.5 text-gray-900 dark:text-gray-100" />
        <button disabled={Boolean(busy) || !email.trim()} className="rounded-lg bg-primary px-4 py-2.5 text-white font-semibold disabled:opacity-50">{busy === 'join' ? 'Sending link…' : 'Send church sign-in link'}</button>
      </form>}

      <form noValidate onSubmit={handleInspect} className="mt-4 flex flex-col sm:flex-row gap-2">
        <input type="text" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={joinUrl} onChange={event => { setJoinUrl(event.target.value); setPreview(null) }} placeholder="community.example.church" aria-label="Church server address" className="flex-1 min-w-0 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2.5 text-gray-900 dark:text-gray-100" />
        <button disabled={busy === 'inspect' || !joinUrl.trim()} className="rounded-lg bg-primary px-4 py-2.5 text-white font-semibold disabled:opacity-50">{busy === 'inspect' ? 'Checking…' : 'Check Church'}</button>
      </form>
      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">You can enter only the domain. Heritage adds https:// automatically.</p>

      {preview && (
        <div className="mt-4 rounded-xl border border-primary/30 dark:border-blue-500/40 bg-primary/5 dark:bg-blue-500/10 p-4">
          <h3 className="font-bold text-gray-900 dark:text-gray-100">{preview.manifest.name}</h3>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{preview.manifest.description}</p>
          <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">{preview.contentPreview.manifest.publications?.sermons ? 'Includes the church’s published sermon library.' : `${Object.values(preview.contentPreview.counts).reduce((sum, count) => sum + count, 0)} public resources available.`}</p>
          <button type="button" onClick={handleSavePublic} disabled={Boolean(busy)} className="mt-3 w-full rounded-lg bg-primary px-4 py-2.5 text-white font-semibold disabled:opacity-50">{busy === 'save' ? 'Saving…' : 'Save church and browse public resources'}</button>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">Already a member or invited by this church? Sign in with that email to add its private books. Open the email link in this browser.</p>
          <input aria-label="Member email" type="email" inputMode="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" className="mt-3 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2.5 text-gray-900 dark:text-gray-100" />
          <button type="button" onClick={() => handleJoin(preview)} disabled={Boolean(busy) || !email.trim()} className="mt-2 w-full rounded-lg bg-gray-950 dark:bg-gray-100 px-4 py-2.5 text-white dark:text-gray-950 font-bold disabled:opacity-50">{busy === 'join' ? 'Sending link…' : `Sign in to ${preview.manifest.name}`}</button>
        </div>
      )}

      {message && (
        <div role="status" className="mt-4 rounded-lg border border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20 px-4 py-3 text-sm text-blue-900 dark:text-blue-100">
          <p>{message}</p>
          {debugLink && <a href={debugLink} className="mt-2 inline-block font-semibold underline underline-offset-2">Open local development sign-in link</a>}
        </div>
      )}
    </section>
  )
}
