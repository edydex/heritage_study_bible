import { describe, expect, it } from 'vitest'
import {
  formatPassage,
  isPassageLinkPath,
  isVerseInPassage,
  parseLinkTranslations,
  parsePassageLink,
  passageRoute,
  passageUrl,
} from './passageLinks.js'
import { buildHeritageAppUrl, getNativeRouteFromUrl } from './nativeDeepLinks.js'

describe('public passage links', () => {
  it('reads a verse, a range and a range into the next chapter', () => {
    expect(parsePassageLink('john', '3', '16')).toEqual({
      book: 'John', startChapter: 3, startVerse: 16, endChapter: 3, endVerse: 16,
    })
    expect(parsePassageLink('mark', '16', '9-20')).toEqual({
      book: 'Mark', startChapter: 16, startVerse: 9, endChapter: 16, endVerse: 20,
    })
    expect(parsePassageLink('john', '7', '53-8:11')).toEqual({
      book: 'John', startChapter: 7, startVerse: 53, endChapter: 8, endVerse: 11,
    })
    expect(parsePassageLink('1-john', '5', '7–8')).toMatchObject({ book: '1 John', endVerse: 8 })
    expect(parsePassageLink('song-of-solomon', '2', '1')).toMatchObject({ book: 'Song of Solomon' })
  })

  it('allows a Psalm title as verse 0 but nowhere else', () => {
    expect(parsePassageLink('psalms', '51', '0-2')).toMatchObject({ startVerse: 0, endVerse: 2 })
    expect(parsePassageLink('john', '3', '0')).toBeNull()
  })

  it('rejects anything it cannot read exactly', () => {
    for (const [book, chapter, verses] of [
      ['jn', '3', '16'], ['john', '22', '1'], ['john', '3', '18-16'], ['john', '8', '1-7:53'],
      ['john', '3', '16,18'], ['john', '3', 'abc'], ['john', '3', '1000'], ['jude', '2', '1'],
      ['john', '3', ''],
    ]) {
      expect(parsePassageLink(book, chapter, verses), `${book}/${chapter}/${verses}`).toBeNull()
    }
  })

  it('reads one or two translations, case-insensitively', () => {
    expect(parseLinkTranslations('?t=kjv')).toEqual({ primary: 'KJV', secondary: null })
    expect(parseLinkTranslations('?t=KJV,BSB')).toEqual({ primary: 'KJV', secondary: 'BSB' })
    expect(parseLinkTranslations('?t=syno-w,ukrk')).toEqual({ primary: 'SYNO-W', secondary: 'UKRK' })
    expect(parseLinkTranslations('?t=BSB,ORIGINAL')).toEqual({ primary: 'BSB', secondary: 'ORIGINAL' })
    expect(parseLinkTranslations('?t=ORIGINAL')).toBeNull()
    expect(parseLinkTranslations('?t=NIV')).toBeNull()
    expect(parseLinkTranslations('?t=KJV,KJV')).toBeNull()
    expect(parseLinkTranslations('?t=KJV,BSB,LSV')).toBeNull()
    expect(parseLinkTranslations('')).toBeNull()
  })

  it('marks every verse of a passage that crosses a chapter', () => {
    const passage = parsePassageLink('john', '7', '53-8:11')
    expect(isVerseInPassage(passage, 'John', 7, 52)).toBe(false)
    expect(isVerseInPassage(passage, 'John', 7, 53)).toBe(true)
    expect(isVerseInPassage(passage, 'John', 8, 1)).toBe(true)
    expect(isVerseInPassage(passage, 'John', 8, 11)).toBe(true)
    expect(isVerseInPassage(passage, 'John', 8, 12)).toBe(false)
    expect(isVerseInPassage(passage, 'Mark', 7, 53)).toBe(false)
    expect(isVerseInPassage(null, 'John', 7, 53)).toBe(false)
  })

  it('builds the canonical link and a readable label', () => {
    const passage = parsePassageLink('john', '7', '53-8:11')
    expect(passageRoute(passage)).toBe('/john/7/53-8:11')
    expect(passageUrl(passage, ['KJV', 'BSB'])).toBe('https://heritage.faith/#/john/7/53-8:11?t=KJV,BSB')
    expect(passageUrl(parsePassageLink('john', '3', '16'))).toBe('https://heritage.faith/#/john/3/16')
    expect(passageRoute(parsePassageLink('mark', '16', '9-20'), ['KJV'])).toBe('/mark/16/9-20?t=KJV')
    expect(formatPassage(passage)).toBe('John 7:53–8:11')
    expect(formatPassage(parsePassageLink('mark', '16', '9-20'))).toBe('Mark 16:9–20')
    expect(formatPassage(parsePassageLink('john', '3', '16'))).toBe('John 3:16')
  })

  it('recognises passage paths for the router and the Android app', () => {
    expect(isPassageLinkPath('/john/7/53-8:11')).toBe(true)
    expect(isPassageLinkPath('/john/7')).toBe(false)
    expect(isPassageLinkPath('/resources/books/x')).toBe(false)
    expect(isPassageLinkPath('/john/7/%E2%80%93')).toBe(false)
    expect(isPassageLinkPath('/john/7/%')).toBe(false)

    const link = 'https://heritage.faith/#/john/7/53-8:11?t=KJV,BSB'
    expect(getNativeRouteFromUrl(link)).toBe('/john/7/53-8:11?t=KJV,BSB')
    expect(buildHeritageAppUrl(link)).toBe('faith.heritage.app://john/7/53-8:11?t=KJV,BSB')
    expect(getNativeRouteFromUrl('faith.heritage.app://john/7/53-8:11?t=KJV,BSB')).toBe('/john/7/53-8:11?t=KJV,BSB')
    expect(getNativeRouteFromUrl('https://heritage.faith/#/john/7')).toBe('/john/7')
  })
})
