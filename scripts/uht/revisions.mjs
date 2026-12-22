// UHT's revisions, in order. Each turns the current text of one verse into
// edits ([start, end, replacement]); scripts/uht/build-uht.mjs applies them to
// UKRK and records how every verse lines up with it. The reader-facing
// description of each revision is in src/data/uhtRevisions.js.
import { modernizeZhelekhivka } from '../../src/utils/translationDisplay.js'

export const revisions = [
  {
    number: 1,
    // Zhelekhivka ї after a consonant → і: one letter for one, no offset moves.
    edits(text) {
      const modern = modernizeZhelekhivka(text)
      if (modern.length !== text.length) throw new Error('Revision 1 must keep every offset.')
      const edits = []
      for (let index = 0; index < text.length; index++) {
        if (modern[index] !== text[index]) edits.push([index, index + 1, modern[index]])
      }
      return edits
    },
  },
]
