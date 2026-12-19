import { describe, expect, it } from 'vitest'
import { applyEdits, baseLength, regionsOf, replacementEdits, startAlignment, toBaseRange, toRevisedRange } from './textAlignment'

const revise = (text, ...revisions) => revisions.reduce((state, edits) => applyEdits(state, edits(state.text)), startAlignment(text))
const slice = (state, [start, end]) => state.text.slice(start, end)

describe('text alignment', () => {
  it('keeps same-length spelling changes aligned', () => {
    const state = revise('по долинї тїни', text => replacementEdits(text, /ї/g, () => 'і'))
    expect(state.text).toBe('по долині тіни')
    expect(regionsOf(state)).toEqual([])
    expect(toRevisedRange(regionsOf(state), state.text.length, 3, 9)).toEqual([3, 9])
  })

  it('records an inserted apostrophe as one point and maps words around it', () => {
    const base = 'дав йому імя Ісус'
    const state = revise(base, text => replacementEdits(text, /імя/g, () => 'ім\u02bcя'))
    const regions = regionsOf(state)
    expect(state.text).toBe('дав йому імʼя Ісус')
    expect(regions).toEqual([[10, 12, 10, 11]])
    expect(slice(state, toRevisedRange(regions, state.text.length, 9, 12))).toBe('імʼя')
    expect(slice(state, toRevisedRange(regions, state.text.length, 13, 17))).toBe('Ісус')
    expect(toBaseRange(regions, state.text.length, 9, 13)).toEqual([9, 12])
    expect(baseLength(regions, state.text.length)).toBe(base.length)
  })

  it('joins a separate reflexive particle and keeps both words mappable', () => {
    const base = 'і стало ся так'
    const state = revise(base, text => replacementEdits(text, / ся(?![а-яієїґ])/gu, () => 'ся'))
    const regions = regionsOf(state)
    expect(state.text).toBe('і сталося так')
    expect(slice(state, toRevisedRange(regions, state.text.length, 2, 7))).toBe('стало')
    expect(slice(state, toRevisedRange(regions, state.text.length, 8, 10))).toBe('ся')
    expect(slice(state, toRevisedRange(regions, state.text.length, 11, 14))).toBe('так')
  })

  it('composes revisions, including an edit inside an earlier one', () => {
    const base = 'життє сього брата'
    const state = revise(base,
      text => replacementEdits(text, /життє/g, () => 'життя'),
      text => replacementEdits(text, /сього/g, () => 'цього'),
      text => replacementEdits(text, /життя/g, () => 'життячко'))
    const regions = regionsOf(state)
    expect(state.text).toBe('життячко цього брата')
    expect(slice(state, toRevisedRange(regions, state.text.length, 0, 5))).toBe('життячко')
    expect(slice(state, toRevisedRange(regions, state.text.length, 6, 11))).toBe('цього')
    expect(slice(state, toRevisedRange(regions, state.text.length, 12, 17))).toBe('брата')
    expect(toBaseRange(regions, state.text.length, 15, 20)).toEqual([12, 17])
  })

  it('collapses a range whose words were removed, and leaves inserted words out of base ranges', () => {
    const state = revise('він же сказав', text => replacementEdits(text, / же/g, () => ''))
    const regions = regionsOf(state)
    expect(state.text).toBe('він сказав')
    const [start, end] = toRevisedRange(regions, state.text.length, 4, 6)
    expect(end - start).toBe(0)
    const added = revise('і сказав', text => [[2, 2, 'Ісус ']])
    const [b0, b1] = toBaseRange(regionsOf(added), added.text.length, 2, 6)
    expect(b1 - b0).toBe(0)
    expect(slice(added, toRevisedRange(regionsOf(added), added.text.length, 2, 8))).toBe('сказав')
  })

  it('rejects overlapping edits and inconsistent regions', () => {
    expect(() => applyEdits(startAlignment('abcdef'), [[0, 3, 'x'], [2, 4, 'y']])).toThrow('Overlapping')
    expect(() => toRevisedRange([[2, 3, 5, 5]], 10, 0, 1)).toThrow('Inconsistent')
  })
})
