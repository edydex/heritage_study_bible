import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { bsbFootnotePlainText, bsbFootnoteTerms, parseBsbFootnote, WITNESS_TERMS } from './bsbFootnoteText'

const footnoteDirectory = resolve('public/data/translations/BSB-footnotes')
const allNotes = readdirSync(footnoteDirectory).filter(name => name.endsWith('.json')).flatMap(name => {
  const data = JSON.parse(readFileSync(resolve(footnoteDirectory, name), 'utf8'))
  return data.notes.map(note => ({ book: data.book, ...note }))
})

// [book, reference, the BSB's exact note, the expected display text]
// Display text: **bold** witness names, “quoted” readings.
const realNotes = [
  // A witness list, then a qualified witness with its reading.
  ['Psalms', '22:16', 'DSS, LXX, Vulgate, and Syriac; most MT like a lion at my hands and feet',
    '**Dead Sea Scrolls, Septuagint, Vulgate and Syriac**; most **Masoretic** manuscripts: “like a lion at my hands and feet”'],
  // Two alternative renderings that begin alike are quoted separately.
  ['Psalms', '2:9', 'LXX You will rule them or You will shepherd them',
    '**Septuagint**: “You will rule them” or “You will shepherd them”'],
  // "Or" keeps its lead word; the cross-reference stays plain.
  ['Psalms', '2:1', 'Or noisily assemble; see Revelation 11:18.', 'Or “noisily assemble”; see Revelation 11:18.'],
  ['Psalms', '2:2', 'Cited in Acts 4:25–26', 'Cited in Acts 4:25–26'],
  ['Psalms', '2:7', 'Literally today I have begotten You; cited in Acts 13:33, Hebrews 1:5, and Hebrews 5:5',
    'Literally “today I have begotten You”; cited in Acts 13:33, Hebrews 1:5, and Hebrews 5:5'],
  // A "see also" parenthesis after the witnesses is not part of a reading.
  ['1 Chronicles', '1:6', 'Many Hebrew manuscripts and Vulgate (see also LXX and Genesis 10:3); most Hebrew manuscripts Diphath',
    'Many **Hebrew manuscripts and Vulgate** (see also LXX and Genesis 10:3); most **Hebrew manuscripts**: “Diphath”'],
  ['1 Chronicles', '2:6', 'Most Hebrew manuscripts; many Hebrew manuscripts, some LXX manuscripts, and Syriac (see also 1 Kings 4:31) Darda',
    'Most **Hebrew manuscripts**; many **Hebrew manuscripts**, some **Septuagint** manuscripts and **Syriac** (see also 1 Kings 4:31): “Darda”'],
  // "do not include" keeps its verb; the words left out are quoted.
  ['1 Chronicles', '1:17', 'One Hebrew manuscript and some LXX manuscripts (see also Genesis 10:23); most Hebrew manuscripts do not include The sons of Aram.',
    'One **Hebrew manuscript** and some **Septuagint** manuscripts (see also Genesis 10:23); most **Hebrew manuscripts** do not include “The sons of Aram.”'],
  // A measurement stays as printed; "this sentence" is not a reading.
  ['1 Kings', '7:26', '2,000 baths is approximately 11,600 gallons or 44,000 liters; LXX does not include this sentence.',
    '2,000 baths is approximately 11,600 gallons or 44,000 liters; **Septuagint** does not include this sentence.'],
  // A trailing parenthesis naming witnesses or explaining stays outside the quotes.
  ['1 Kings', '15:6', 'Literally war between Rehoboam (most Hebrew manuscripts); some Hebrew manuscripts and Syriac war between Abijam (that is, Abijah); most LXX texts do not contain this verse.',
    'Literally “war between Rehoboam” (most Hebrew manuscripts); some **Hebrew manuscripts and Syriac**: “war between Abijam” (that is, Abijah); most **Septuagint** texts do not contain this verse.'],
  // A long reading of several sentences from a manuscript.
  ['1 Samuel', '10:27', 'MT and LXX; One DSS manuscript includes Nahash, king of the Ammonites, had viciously oppressed the people of Gad and Reuben, gouging out the right eye of each Israelite dwelling there. He would not allow anyone to rescue them, and there was no Israelite east of the Jordan whose right eye had not been gouged out. But 7,000 men had escaped from the Ammonites and settled in Jabesh-gilead.',
    '**Masoretic Text and Septuagint**; One **Dead Sea Scrolls** manuscript includes “Nahash, king of the Ammonites, had viciously oppressed the people of Gad and Reuben, gouging out the right eye of each Israelite dwelling there. He would not allow anyone to rescue them, and there was no Israelite east of the Jordan whose right eye had not been gouged out. But 7,000 men had escaped from the Ammonites and settled in Jabesh-gilead.”'],
  // A description of the text, not a reading of it.
  ['1 Samuel', '14:41', 'LXX and Vulgate; MT contains only the short quotation, “Give a perfect (lot).”',
    '**Septuagint and Vulgate**; **Masoretic Text** contains only the short quotation, “Give a perfect (lot).”'],
  ['Daniel', '10:16', 'Most MT manuscripts; literally with the likeness of sons of man; DSS, LXX, and one MT manuscript with the likeness of the hand of a man',
    'Most **Masoretic** manuscripts; literally “with the likeness of sons of man”; **Dead Sea Scrolls, Septuagint** and one **Masoretic** manuscript: “with the likeness of the hand of a man”'],
  ['Exodus', '1:5', 'MT (see also Genesis 46:27); DSS and LXX (see also Acts 7:14) seventy-five',
    '**Masoretic Text** (see also Genesis 46:27); **Dead Sea Scrolls and Septuagint** (see also Acts 7:14): “seventy-five”'],
  ['Genesis', '36:16', 'Hebrew; SP (also in verse 11 and 1 Chronicles 1:36) does not include Korah.',
    '**Hebrew**; **Samaritan Pentateuch** (also in verse 11 and 1 Chronicles 1:36) does not include “Korah.”'],
  // "Aramaic Targum" is one witness; "has set up" is the reading.
  ['Proverbs', '9:1', 'Hebrew; LXX, Syriac, and Aramaic Targum has set up',
    '**Hebrew**; **Septuagint, Syriac and Aramaic Targum**: “has set up”'],
  ['2 Kings', '13:6', 'LXX, Syriac, Targum Yonaton, and Vulgate; Hebrew he continued to walk in them',
    '**Septuagint, Syriac, Targum Yonaton and Vulgate**; **Hebrew**: “he continued to walk in them”'],
  // An explanation after the word stays plain.
  ['Hosea', '2:1', 'Or Mercy is shown; Hebrew Ruhamah, which means she has received mercy',
    'Or “Mercy is shown”; **Hebrew**: “Ruhamah”, which means she has received mercy'],
  ['Acts', '15:14', 'Greek Simeon, a variant of Simon', '**Greek**: “Simeon”, a variant of Simon'],
  ['Ezra', '7:12', 'Aramaic Perfect now (probably a greeting)', '**Aramaic**: “Perfect now” (probably a greeting)'],
  // A citation after a quoted reading stays plain.
  ['Hosea', '13:14', 'LXX Where, O Death, is your penalty? Where, O Hades, is your sting? Cited in 1 Corinthians 15:55',
    '**Septuagint**: “Where, O Death, is your penalty? Where, O Hades, is your sting?” Cited in 1 Corinthians 15:55'],
  ['Genesis', '4:8', 'SP, LXX, Syriac, and Vulgate; Hebrew Then Cain spoke to his brother Abel.',
    '**Samaritan Pentateuch, Septuagint, Syriac and Vulgate**; **Hebrew**: “Then Cain spoke to his brother Abel.”'],
  ['Deuteronomy', '32:8', 'DSS; LXX according to the number of the angels of God; MT according to the number of the sons of Israel',
    '**Dead Sea Scrolls**; **Septuagint**: “according to the number of the angels of God”; **Masoretic Text**: “according to the number of the sons of Israel”'],
  ['1 Samuel', '13:1', 'Or over Israel forty years (see Acts 13:21); MT over Israel two years',
    'Or “over Israel forty years” (see Acts 13:21); **Masoretic Text**: “over Israel two years”'],
  ['2 Samuel', '18:12', 'A few Hebrew manuscripts, LXX, Vulgate, and Syriac; most Hebrew manuscripts Whoever you may be, protect the young man Absalom. or Let no one touch the young man Absalom.',
    'A few **Hebrew manuscripts, Septuagint, Vulgate and Syriac**; most **Hebrew manuscripts**: “Whoever you may be, protect the young man Absalom.” or “Let no one touch the young man Absalom.”'],
  // A parenthesis inside a reading belongs to it.
  ['Numbers', '24:17', 'SP foreheads; Hebrew corners (of the head); LXX princes',
    '**Samaritan Pentateuch**: “foreheads”; **Hebrew**: “corners (of the head)”; **Septuagint**: “princes”'],
  ['1 Kings', '15:10', 'Or The queen mother’s; Hebrew His mother’s; see verses 2 and 13.',
    'Or “The queen mother’s”; **Hebrew**: “His mother’s”; see verses 2 and 13.'],
  ['Hebrews', '10:20', 'Literally through the veil that is His flesh', 'Literally “through the veil that is His flesh”'],
  ['2 Samuel', '8:18', 'Literally priests, or possibly chief officials; see LXX, Targum Yonaton, and 1 Chronicles 18:17.',
    'Literally “priests”, or possibly chief officials; see LXX, Targum Yonaton, and 1 Chronicles 18:17.'],
  ['Ecclesiastes', '1:1', 'Or the Convener or the Preacher or the leader of the assembly; Hebrew Qoheleth is rendered as the Teacher throughout Ecclesiastes.',
    'Or “the Convener” or “the Preacher” or “the leader of the assembly”; Hebrew Qoheleth is rendered as the Teacher throughout Ecclesiastes.'],
  // Mixed: segments that fit are read, the rest stay as printed.
  ['Isaiah', '7:14', 'Immanuel means God with us; literally and she will call His name Immanuel; DSS and His name will be called Immanuel or and he will call His name Immanuel; LXX you will call His name Immanuel; cited in Matthew 1:23.',
    'Immanuel means God with us; literally “and she will call His name Immanuel”; DSS and His name will be called Immanuel or and he will call His name Immanuel; **Septuagint**: “you will call His name Immanuel”; cited in Matthew 1:23.'],
  ['Isaiah', '15:9', 'MT, twice in this verse; DSS and Vulgate Dibon; Dimon, a wordplay on Dibon (see verse 2), sounds like the Hebrew for blood.',
    'MT, twice in this verse; **Dead Sea Scrolls and Vulgate**: “Dibon”; Dimon, a wordplay on Dibon (see verse 2), sounds like the Hebrew for blood.'],
  ['1 Chronicles', '6:59', 'Syriac and the parallel text at Joshua 21:16; MT does not include Juttah,',
    'Syriac and the parallel text at Joshua 21:16; **Masoretic Text** does not include “Juttah,”'],
  ['Genesis', '4:15', 'LXX, Vulgate, and Syriac; Hebrew “Very well!” or “Therefore:”',
    '**Septuagint, Vulgate and Syriac**; Hebrew “Very well!” or “Therefore:”'],
]

// Notes that do not fit a known shape are shown exactly as printed.
const unchangedNotes = [
  ['Acts', '10:9', 'That is, about noon'],
  ['John', '1:39', 'That is, about four in the afternoon'],
  ['2 Kings', '18:17', 'Hebrew Tartan is the title of a field marshal, general, or commander in the Assyrian military.'],
  ['Habakkuk', '2:16', 'DSS, LXX, and Syriac and stagger'],
  ['2 Kings', '19:31', 'LXX, many Hebrew manuscripts, and an alternate MT reading; the other alternate reads The zeal of the LORD.'],
  ['1 Samuel', '17:4', 'Goliath was approximately 9 feet 9 inches or 297 centimeters tall; LXX, DSS, and Josephus four cubits and a span in height (approximately 6 feet 9 inches or 206 centimeters tall).'],
  ['1 Corinthians', '1:23', 'BYZ and TR to Greeks'],
  ['Psalms', '6:0', 'Sheminith is probably a musical term; here and in 1 Chronicles 15:21 and Psalms 12:1.'],
  ['Revelation', '12:17', 'Literally And he stood on the sand of the sea. BYZ and TR And I stood on the sand of the sea. Some texts number this sentence as verse 18; others include it with Revelation 13:1.'],
]

const findNote = (book, reference, text) => allNotes.find(note => note.book === book && note.fr === reference && note.text === text)

describe('BSB footnote reading', () => {
  it('uses real BSB notes for every example', () => {
    expect(allNotes).toHaveLength(4846)
    for (const [book, reference, text] of [...realNotes, ...unchangedNotes]) {
      expect(findNote(book, reference, text), `${book} ${reference}`).toBeTruthy()
    }
    expect(realNotes.length + unchangedNotes.length).toBeGreaterThanOrEqual(25)
  })

  it.each(realNotes)('%s %s reads clearly without changing the words', (book, reference, text, expected) => {
    const { parts } = parseBsbFootnote(text)
    expect(bsbFootnotePlainText(parts)).toBe(expected)
  })

  it.each(unchangedNotes)('%s %s is shown as printed', (book, reference, text) => {
    const result = parseBsbFootnote(text)
    expect(result.parsed).toBe(false)
    expect(bsbFootnotePlainText(result.parts)).toBe(text)
  })

  it('never drops, adds or reorders the words of any of the 4,846 notes', () => {
    let read = 0
    for (const note of allNotes) {
      const result = parseBsbFootnote(note.text)
      // Every part keeps the exact characters it came from.
      expect(result.parts.map(part => part.source).join(''), `${note.book} ${note.fr}`).toBe(note.text)
      for (const part of result.parts) {
        if (!part.source) {
          // Added text is display punctuation, or "manuscripts" after "most MT".
          expect([':', ' manuscripts']).toContain(part.text)
        } else if (part.kind === 'witness') {
          // An expanded name stands only for its abbreviation.
          const names = { MT: ['Masoretic Text', 'Masoretic'], DSS: ['Dead Sea Scrolls'], LXX: ['Septuagint'], SP: ['Samaritan Pentateuch'] }
          expect(names[part.source] || [part.source]).toContain(part.text)
        } else {
          // Text is unchanged, except "…, Vulgate, and Syriac" reads "…, Vulgate and Syriac".
          expect([part.source, part.source.replace(/^,\s+(and|or)\s+$/, ' $1 ')]).toContain(part.text)
        }
      }
      if (result.parsed) read += 1
    }
    // Most notes fit; the rest are left exactly as the BSB prints them.
    expect(read).toBeGreaterThan(2400)
  })

  it('names each witness the note uses, with the explanations given for them', () => {
    expect(bsbFootnoteTerms(parseBsbFootnote(realNotes[0][2]).parts)).toEqual(['dss', 'lxx', 'vulgate', 'syriac', 'mostMt'])
    expect(bsbFootnoteTerms(parseBsbFootnote('MT; DSS for this').parts)).toEqual(['mt', 'dss'])
    expect(bsbFootnoteTerms(parseBsbFootnote('LXX and Targum; Hebrew middle').parts)).toEqual(['lxx', 'targum'])
    expect(bsbFootnoteTerms(parseBsbFootnote('Some Hebrew manuscripts and LXX Jadah').parts)).toEqual(['hebrewManuscripts', 'lxx'])
    expect(WITNESS_TERMS.mt.explanation).toBe('The standard Hebrew text, copied and given vowel signs by Jewish scribes (the Masoretes) between about AD 600 and 1000. Our Hebrew is the Leningrad Codex, AD 1008.')
    expect(WITNESS_TERMS.mostMt.explanation).toBe('Most medieval Hebrew manuscripts of the Masoretic tradition.')
    expect(WITNESS_TERMS.hebrewManuscripts.explanation).toBe('Medieval Hebrew manuscripts of the Masoretic tradition; the note says how many (most, some, one).')
    expect(WITNESS_TERMS.greekRevisions.explanation).toBe('Greek translations from the 2nd century AD that follow the Hebrew closely; known mostly from fragments.')
  })
})
