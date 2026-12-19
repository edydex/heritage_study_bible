// The Ukrainian Heritage Translation (UHT): its principles and every change
// from the starting text, shown on its translation page. Each revision's code
// is in scripts/uht/revisions.mjs; scripts/uht/build-uht.mjs applies them and
// records the counts shown here (uhtRevisionCounts.json).
import counts from './uhtRevisionCounts.json'

export const uhtPrinciples = [
  {
    title: 'Starting text',
    text: 'UHT starts from the Kulish, Nechui-Levytsky and Pulyui translation, as published by eBible.org (ukr1871). That text stays available unchanged as UKRK, and every UHT change is listed under Revision history.',
  },
  {
    title: 'New Testament',
    text: 'Follows the critical Greek text, as the BSB does. Until a passage is revised, UHT keeps the Textus Receptus readings of the 1905 text.',
  },
  {
    title: 'Old Testament',
    text: 'Follows the Berean Standard Bible’s translation decisions for the most part.',
  },
  {
    title: 'Spelling',
    text: 'Historic Western Ukrainian, modernized. The first step writes і where the older spelling has ї after a consonant.',
  },
  {
    title: 'Names',
    text: 'As in UKRK. God’s name is written Господь, as the BSB writes LORD.',
  },
  {
    title: 'How literal',
    text: 'About as literal as the BSB: closer to the original wording than the 1905 text in places, but not word for word like the LSV.',
  },
]

export const uhtRevisions = [
  {
    number: 1,
    date: 'Nov 20, 2026',
    title: 'Modern і after consonants',
    text: 'The 1905 text uses the Zhelekhivka spelling, where ї after a consonant is read as і. UHT writes і. ї stays where it is read as йі, as in її and їсти. Until December 2026 this text was listed as UKRK-R.',
    words: counts[1].words,
    verses: counts[1].verses,
    example: { reference: 'Psalm 23:4', before: 'по долинї тїни смертної', after: 'по долині тіни смертної' },
  },
  {
    number: 0,
    date: '1905',
    title: 'Starting text',
    text: 'Kulish, Nechui-Levytsky and Pulyui, as published by eBible.org (ukr1871), with its verse numbers.',
  },
]

export const uhtPlanned = [
  { title: 'Western verse numbers', text: 'Verses numbered as in the BSB and KJV. Today 55 chapters are numbered differently, and some join two verses into one, as Genesis 3 does.' },
  { title: 'Critical Greek text', text: 'New Testament passages revised to follow the critical text.' },
  { title: 'Old Testament wording', text: 'Passages revised toward the BSB’s translation decisions.' },
]
