import { describe, expect, it } from 'vitest'
import { readerLinkNote } from './linkNotes'

describe('readerLinkNote', () => {
  it.each([
    // An opening place id names this verse; its witness leads the sentence.
    ['zeph-3-8 The source has plunder.', 'The source has plunder.'],
    ['hos-11-3 [G] First-person arms.', 'Septuagint: First-person arms.'],
    ['[G] judg-16-13. The sleeping is a Greek addition.', 'Septuagint: The sleeping is a Greek addition.'],
    ['jer-16-7 [G]: Ukrainian explicitly names bread.', 'Septuagint: Ukrainian explicitly names bread.'],
    ['ps-22-16; like a lion stays unlinked.', 'Like a lion stays unlinked.'],
    ['[G] Greek makes the word explicit.', 'Septuagint: Greek makes the word explicit.'],
    ['deut-32-44 [S] BES gives Joshua, also as in G.', 'Samaritan Pentateuch: BES gives Joshua, also as in the Septuagint.'],
    // BSB wording.
    ['Variant place ps-22-16: the BSB follows the Dead Sea Scrolls.', 'Variant reading: the BSB follows the Dead Sea Scrolls.'],
    ['Variant 2kgs-18-29: the BSB follows some Septuagint manuscripts.', 'Variant reading: the BSB follows some Septuagint manuscripts.'],
    // Elsewhere ids become references, and sigla witness names.
    ['BES gives the gathering with [G] at 1sam-4-1.', 'BES gives the gathering with the Septuagint at 1 Sam 4:1.'],
    ['At ps-22-16 wounding suggests a verbal reading [Q, G].', 'At Ps 22:16 wounding suggests a verbal reading (Dead Sea Scrolls, Septuagint).'],
    ['BSB follows the Septuagint here (hos-7-14).', 'BSB follows the Septuagint here (Hos 7:14).'],
    // Placeholder codes and lower-case fragments.
    ['grammar', 'A grammatical word with no separate counterpart in the other column.'],
    ['supplied copula', 'Supplied copula'],
    // Ordinary sentences stay as they are.
    ['The Greek article has no separate Spanish equivalent here.', 'The Greek article has no separate Spanish equivalent here.'],
  ])('%s', (input, expected) => expect(readerLinkNote(input)).toBe(expected))

  it('leaves missing notes alone', () => {
    expect(readerLinkNote(undefined)).toBeUndefined()
    expect(readerLinkNote('')).toBe('')
  })
})
