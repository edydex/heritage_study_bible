import { expect, it } from 'vitest'
import { groupRenderingKeys, renderingForm, renderingKey, shorterRenderingKeys } from './renderingForms'

it('ignores case, outer punctuation and spacing, and keeps accents that change Spanish words', () => {
  expect(renderingKey('  “His  loving devotion,', 'BSB')).toBe('his loving devotion')
  expect(renderingKey('word … it.', 'BSB')).toBe('word … it')
  expect(renderingKey('Él', 'BES')).toBe('él')
  expect(renderingKey('él', 'BES')).not.toBe(renderingKey('el', 'BES'))
  expect(renderingKey('милость Его', 'SYNO-W')).toBe('милость его')
})

it('shortens only by grammatical words at the edges, or by whole pieces made of them', () => {
  expect(shorterRenderingKeys('according to your loving devotion', 'BSB')).toEqual(expect.arrayContaining([
    'according to your loving devotion', 'your loving devotion', 'loving devotion',
  ]))
  // "according" alone is not a grammatical word; "to your …" is never offered.
  expect(shorterRenderingKeys('according to your loving devotion', 'BSB')).not.toContain('to your loving devotion')
  expect(shorterRenderingKeys('in regard to', 'BSB').sort()).toEqual(['in regard', 'in regard to', 'regard', 'regard to'])
  expect(shorterRenderingKeys('with … words', 'BSB')).toEqual(expect.arrayContaining(['with … words', 'words']))
  expect(shorterRenderingKeys('милость его', 'SYNO-W')).toEqual(['милость его', 'милость'])
  expect(shorterRenderingKeys('to', 'BSB')).toEqual(['to'])
})

it('counts a phrase under a shorter rendering only when that rendering also occurs on its own', () => {
  const counts = new Map([['loving devotion', 38], ['his loving devotion', 53], ['in loving devotion', 10], ['in regard to', 34], ['to', 715], ['your loyalty', 1]])
  const grouped = groupRenderingKeys(counts, 'BSB')
  expect(grouped.get('his loving devotion')).toBe('loving devotion')
  expect(grouped.get('in loving devotion')).toBe('loving devotion')
  expect(grouped.get('loving devotion')).toBe('loving devotion')
  // "regard to" and "loyalty" never occur alone, so these stay whole.
  expect(grouped.get('in regard to')).toBe('in regard to')
  expect(grouped.get('your loyalty')).toBe('your loyalty')
})

it('lowercases a grammatical first word only at the start of a sentence', () => {
  expect(renderingForm('His loving devotion', 'BSB', true)).toBe('his loving devotion')
  // Mid-sentence, BSB's capital marks a pronoun for God and is kept.
  expect(renderingForm('His loving devotion', 'BSB', false)).toBe('His loving devotion')
  expect(renderingForm('God', 'BSB', true)).toBe('God')
  expect(renderingForm('I', 'BSB', true)).toBe('I')
  expect(renderingForm('LORD', 'BSB', true)).toBe('LORD')
  expect(renderingForm('И милость', 'SYNO-W', true)).toBe('и милость')
})
