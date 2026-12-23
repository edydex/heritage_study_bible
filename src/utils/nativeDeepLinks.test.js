import { describe, expect, it } from 'vitest'
import { buildHeritageAppUrl, getNativeRouteFromUrl } from './nativeDeepLinks.js'

describe('native Heritage deep links', () => {
  it('opens a church sign-in callback in the app without changing its query', () => {
    const webUrl = 'https://heritage.faith/#/community/callback?server=https%3A%2F%2Fchurch.example&token=one-time-token'
    expect(getNativeRouteFromUrl(webUrl)).toBe('/community/callback?server=https%3A%2F%2Fchurch.example&token=one-time-token')
    expect(buildHeritageAppUrl(webUrl)).toBe('faith.heritage.app://community/callback?server=https%3A%2F%2Fchurch.example&token=one-time-token')
  })

  it('no longer claims song links, which moved to the libre.church app', () => {
    expect(getNativeRouteFromUrl(
      'https://heritage.faith/#/community-song?access=member&server=church-content&url=https%3A%2F%2Fchurch.example%2Fcontent%2Fsongs%2F42',
    )).toBe('')
    expect(buildHeritageAppUrl('faith.heritage.app://community-song?access=member&server=church-content')).toBe('')
  })

  it('still rejects unrelated Heritage routes as native app links', () => {
    expect(getNativeRouteFromUrl('https://heritage.faith/#/settings/sync')).toBe('')
    expect(getNativeRouteFromUrl('https://heritage.faith/')).toBe('')
  })

  it('opens About from its plain, # and older addresses', () => {
    for (const address of ['about', 'about/', '#/about']) {
      expect(getNativeRouteFromUrl(`https://heritage.faith/${address}`)).toBe('/about')
    }
    expect(getNativeRouteFromUrl('https://heritage.faith/#/settings/about')).toBe('/settings/about')
    expect(buildHeritageAppUrl('https://heritage.faith/about')).toBe('faith.heritage.app://about')
    expect(getNativeRouteFromUrl('faith.heritage.app://about')).toBe('/about')
  })
})
