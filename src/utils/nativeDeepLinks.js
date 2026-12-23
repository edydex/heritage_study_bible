import { isChapterLinkPath, isPassageLinkPath } from './passageLinks.js'

const HERITAGE_WEB_HOST = 'heritage.faith'
const PLAN_NOTES_HOST = 'plannotes.heritage.faith'
const HERITAGE_APP_SCHEME = 'faith.heritage.app:'

function isSupportedRoute(route) {
  const rawRoute = String(route || '')
  const pathname = rawRoute.split(/[?#]/, 1)[0]
  return pathname === '/community/callback'
    || pathname === '/reading-plan-join'
    || pathname === '/about'
    || pathname === '/settings/about' // its address before December 2026
    // Public links, e.g. /john/7?t=BES or /john/7/53-8:11?t=KJV,BSB
    || isChapterLinkPath(pathname) || isPassageLinkPath(pathname)
}

export function getNativeRouteFromUrl(value) {
  let url
  try {
    url = new URL(String(value || ''))
  } catch {
    return ''
  }

  if (url.protocol === HERITAGE_APP_SCHEME) {
    const route = `/${url.hostname}${url.pathname}${url.search}`
    return isSupportedRoute(route) ? route : ''
  }

  if (!['http:', 'https:'].includes(url.protocol)) return ''

  if (url.hostname === HERITAGE_WEB_HOST) {
    // heritage.faith/about is also a plain address on the website.
    const route = url.hash.startsWith('#/') ? url.hash.slice(1) : /^\/about\/?$/.test(url.pathname) ? '/about' : ''
    return isSupportedRoute(route) ? route : ''
  }

  if (url.hostname === PLAN_NOTES_HOST) {
    const route = `${url.pathname}${url.search}`
    return isSupportedRoute(route) ? route : ''
  }

  return ''
}

export function buildHeritageAppUrl(value) {
  const route = getNativeRouteFromUrl(value)
  if (!route) return ''

  const routeUrl = new URL(route, 'https://heritage.faith')
  const pathParts = routeUrl.pathname.replace(/^\/+/, '').split('/')
  const host = pathParts.shift()
  const path = pathParts.length ? `/${pathParts.join('/')}` : ''
  return `faith.heritage.app://${host}${path}${routeUrl.search}`
}
