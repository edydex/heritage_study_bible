import fs from 'node:fs'
import path from 'node:path'
import { bibleBooks } from '../src/data/bible-books.js'
import { chronologicalTimelineAids } from './chronologicalTimelineAids.mjs'
import { prophecyHistoricalContext } from './prophecyHistoricalContext.mjs'

const totalDays = 365
const generatorVersion = 13
const planRevision = '2026-12-nt-writing-order'

const sourceNotes = [
  {
    id: 'biblical_superscriptions',
    title: 'Internal biblical headings, date notices, and contextual anchors',
    use: 'Explicit book openings, psalm titles, dated prophetic headings, and internal contextual signals such as Isaiah 1:1, Zephaniah 1:1, Psalm 90, and Habakkuk 1:6.',
    url: 'https://www.biblegateway.com/versions/World-English-Bible-WEB/',
    rightsNote: 'Primary biblical reference data; translation text remains separately licensed.',
  },
  {
    id: 'townsend_ot_nt',
    title: 'George Townsend chronological Old and New Testament arrangements',
    years: '1826-1837',
    use: 'Whole-Bible chronological backbone and the principle of inserting Psalms, Prophets, and Epistles near their historical setting.',
    url: 'https://books.google.com/books/about/The_Holy_Bible.html?id=luuSd4gNlegC',
    rightsNote: 'Public-domain-era source; used as a historical guide, not copied as a day-by-day reading schedule.',
  },
  {
    id: 'merrill_kings_prophets',
    title: 'Stephen Merrill, A Harmony of the Kings and Prophets',
    year: 1832,
    use: 'Kings, Chronicles, and Prophets alignment during the monarchy.',
    url: 'https://search.worldcat.org/title/A-Harmony-of-the-Kings-and-Prophets/oclc/1000381978',
    rightsNote: 'Public-domain-era source; used as a historical guide.',
  },
  {
    id: 'josiah_reform_context',
    title: 'Josiah-era reform passages',
    use: '2 Kings 22-23 and 2 Chronicles 34-35 for Josiah, the book of the law, Huldah, and Judah\'s covenant reform.',
    url: 'https://www.biblegateway.com/passage/?search=2%20Kings%2022-23%3B%202%20Chronicles%2034-35&version=WEB',
    rightsNote: 'Primary biblical reference data; translation text remains separately licensed.',
  },
  {
    id: 'late_judah_biblical_timeline',
    title: 'Late-Judah history and Jeremiah date notices',
    use: '2 Kings 23:29-25:30 and 2 Chronicles 36 provide the controlling royal timeline; Jeremiah 21-52 supplies explicit reign, exile, siege, and aftermath notices within that frame.',
    url: 'https://www.biblegateway.com/passage/?search=2%20Kings%2023%3A29-25%3A30%3B%202%20Chronicles%2036%3B%20Jeremiah%2021-52&version=WEB',
    rightsNote: 'Primary biblical reference data; translation text remains separately licensed.',
  },
  {
    id: 'lamentations_authorship_setting',
    title: 'Adele Berlin, “An Introduction to Lamentations”',
    use: 'Ancient Jeremiah attribution, the poems’ post-destruction setting, and the uncertainty surrounding their exact author, date, and place of composition.',
    url: 'https://www.thetorah.com/article/an-introduction-to-lamentations',
    rightsNote: 'Used for high-level scholarly context only.',
  },
  {
    id: 'lamentations_esv_study_bible',
    title: 'ESV Study Bible, “Introduction to Lamentations”',
    use: 'Conservative evangelical overview of the traditional Jeremiah attribution and the narrator, individual, Jerusalem, and communal voices within the poems.',
    url: 'https://www.thegospelcoalition.org/course/lamentations/',
    rightsNote: 'Used for high-level literary and authorship context only.',
  },
  {
    id: 'ezekiel_esv_global_study_bible',
    title: 'ESV Global Study Bible, “Introduction to Ezekiel”',
    use: 'Ezekiel’s ministry among the 597 BC exiles while Zedekiah still ruled Jerusalem, overlapping Jeremiah’s final years in Judah.',
    url: 'https://www.esv.org/resources/esv-global-study-bible/introduction-to-ezekiel/',
    rightsNote: 'Used for high-level historical context only.',
  },
  {
    id: 'nahum_nineveh_context',
    title: 'Nahum and Nineveh historical context',
    use: 'Historical context for placing Nahum before Nineveh\'s fall and near the late Assyrian/Josiah-era crisis.',
    url: 'https://www.encyclopedia.com/philosophy-and-religion/bible/old-testament/nahum',
    rightsNote: 'Used for high-level historical context only.',
  },
  {
    id: 'merkle_nt_dating',
    title: 'Benjamin L. Merkle, “Introduction to the New Testament,” The Gospel Coalition Bible Commentary',
    use: 'Approximate date ranges for the New Testament books, which set the order of the New Testament readings.',
    url: 'https://www.thegospelcoalition.org/essay/introduction-to-the-new-testament/',
    rightsNote: 'Used for approximate date ranges only.',
  },
  {
    id: 'nt_internal_references',
    title: 'Acts and the New Testament letters’ own references to place and circumstance',
    use: 'Settings for the letters, such as 1 Thessalonians 3:1–6, 1 Corinthians 16:8, Romans 15:25–26 and 2 Timothy 4:6, and where each fits in Acts.',
    url: 'https://www.biblegateway.com/passage/?search=Acts%2013-28&version=WEB',
    rightsNote: 'Primary biblical reference data; translation text remains separately licensed.',
  },
  {
    id: 'eusebius_church_history',
    title: 'Eusebius, Church History 3.39 and 6.25',
    years: 'c. AD 325',
    use: 'Papias on Mark writing down Peter’s teaching, and Origen naming Matthew as the first Gospel written.',
    url: 'https://www.newadvent.org/fathers/250103.htm',
    rightsNote: 'Public-domain translation (Nicene and Post-Nicene Fathers, 1890).',
  },
  {
    id: 'irenaeus_against_heresies',
    title: 'Irenaeus, Against Heresies 3.1.1 and 5.30.3',
    years: 'c. AD 180',
    use: 'Early testimony that Matthew wrote first and John last, at Ephesus, and that Revelation was seen near the end of Domitian’s reign.',
    url: 'https://www.newadvent.org/fathers/0103301.htm',
    rightsNote: 'Public-domain translation (Ante-Nicene Fathers, 1885).',
  },
  {
    id: 'conybeare_howson_paul',
    title: 'Conybeare and Howson, The Life and Epistles of St. Paul',
    year: 1852,
    use: 'The order of Paul’s letters, including the letters from his Roman imprisonment.',
    url: 'https://openlibrary.org/books/OL20423759M/The_life_and_epistles_of_St._Paul',
    rightsNote: 'Public-domain-era source; used as a historical guide.',
  },
  {
    id: 'westminster_scripture_canon',
    title: 'Westminster Confession of Faith, chapter 1',
    use: 'The Protestant canon and the status of the Apocrypha in the Reformed tradition.',
    url: 'https://opc.org/wcf.html',
  },
  {
    id: 'catholic_scripture_canon',
    title: 'Catechism of the Catholic Church, §120',
    use: 'The Catholic list of Old Testament books.',
    url: 'https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iv_the_canon_of_scripture.html',
  },
  {
    id: 'maccabees_temple_rededication',
    title: '1 Maccabees 4',
    use: 'The recovery and rededication of the temple in Jerusalem.',
    url: 'https://bible.usccb.org/bible/1maccabees/4',
  },
  {
    id: 'web_word_counts',
    title: 'Archived World English Bible generator source',
    use: 'Approximate word and character counts for generating balanced daily readings.',
    url: 'https://worldenglish.bible/',
    rightsNote: 'Public-domain WEB is retained as a generator input outside the app bundle; the plan stores references plus derived counts only.',
  },
]

const sourceTitleById = new Map(sourceNotes.map(source => [source.id, source.title]))
const sourceLinkById = new Map(sourceNotes.map(source => [source.id, {
  id: source.id,
  title: source.title,
  url: source.url || '',
}]))

function note(id, title, text, sources = []) {
  return {
    type: 'note',
    id,
    title,
    text,
    sources,
    ...(chronologicalTimelineAids[id] ? { timeline: chronologicalTimelineAids[id] } : {}),
    ...(prophecyHistoricalContext[id] ? { prophecyContext: prophecyHistoricalContext[id] } : {}),
  }
}

const betweenTestaments = {
  ...note(
    'between-the-testaments',
    'Between the Testaments',
    'The Apocrypha includes Jewish histories, stories, and wisdom writings that help explain the world of the New Testament. This plan treats them as background reading because it follows the Protestant Old Testament, which has the same books as the Hebrew Bible. Catholic and other Christian traditions include some of these writings in their Old Testament canon.',
    ['westminster_scripture_canon', 'catholic_scripture_canon', 'maccabees_temple_rededication'],
  ),
  optional: true,
  toolId: 'apocrypha',
  table: {
    caption: 'A short guide to the Apocrypha',
    columns: ['Where to start', 'What it adds'],
    rows: [
      ['I Maccabees 1–4', 'Greek rule in Judea, the Maccabean revolt, and the rededication of the Jerusalem temple remembered at Hanukkah.'],
      ['Sirach 2 and 6', 'Examples of Jewish wisdom on enduring trials, choosing friends, and learning from others.'],
    ],
  },
}

const readingRhythmPsalmSprinkles = [
  {
    id: 'undated-psalms-covenant-sprinkle',
    target: 'covenant_law',
    note: note(
      'undated-psalms-covenant-sprinkle',
      'Why this Psalm is added to a hard reading day',
      'Psalm chronology is ambiguous for these worship and praise Psalms. Instead of pretending we know their exact dates, the plan sprinkles them one at a time onto dense covenant-law and wilderness days as breathing spaces. In other words: this placement is for reading rhythm, not because these Psalms were written during Leviticus or Numbers.',
      ['biblical_superscriptions', 'townsend_ot_nt']
    ),
    psalms: [111, 112, 113, 115, 116, 117, 118, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 71, 104],
  },
  {
    id: 'undated-psalms-genealogy-sprinkle',
    target: 'chronicles_genealogies',
    note: note(
      'undated-psalms-genealogy-sprinkle',
      'Why this Psalm is added to a genealogy day',
      'The early chapters of Chronicles preserve important genealogy and tribal memory, but they are naturally slower to read. These Psalms have no clear event setting, so the plan uses them as one-at-a-time worshipful pauses at the end of genealogy days while marking the placement as intentionally non-chronological.',
      ['biblical_superscriptions', 'townsend_ot_nt']
    ),
    psalms: [1, 33, 66, 67],
  },
]

const readingRhythmPsalmKeys = new Set(readingRhythmPsalmSprinkles.flatMap(group =>
  group.psalms.map(psalm => `Psalms ${psalm}`)
))

const chronologicalSections = [
  {
    title: 'Primeval History and Patriarchal Wisdom',
    period: 'creation_to_patriarchs',
    confidence: 'medium',
    sources: ['townsend_ot_nt'],
    passages: [
      'Genesis 1-11',
      note(
        'job-patriarchal-placement',
        'Why Job is here',
        'Job is not dated inside the book, so this is a traditional early placement rather than a hard chronological claim. Public-domain chronological arrangements such as Townsend commonly place Job with the patriarchal age because its setting reads earlier than Israel under Moses or the monarchy.',
        ['townsend_ot_nt']
      ),
      'Job 1-42',
      'Genesis 12-50',
    ],
  },
  {
    title: 'Exodus, Wilderness, and Covenant',
    period: 'exodus_wilderness',
    confidence: 'high',
    sources: ['townsend_ot_nt'],
    passages: [
      'Exodus 1-40',
      'Leviticus 1-27',
      'Numbers 1-36',
      'Psalms 90',
      'Deuteronomy 1-34',
      note(
        'psalm-119-torah-meditation',
        'Why Psalm 119 follows Deuteronomy',
        'Psalm 119 is not dated to Moses, but it is an extended meditation on Yahweh\'s law, word, commandments, and ways. The plan places it after Deuteronomy as a substantial Torah-reflection reading rather than treating it like one of the shorter reading-rhythm Psalms.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 119',
      note(
        'exodus-wilderness-psalms',
        'Why these Psalms follow Moses',
        'Psalm 90 is explicitly titled as a prayer of Moses. Psalms 78, 105, 106, 114, 135, and 136 are not all Mosaic compositions; they are later worshipful retellings of the Exodus and wilderness story, so they are grouped after the Mosaic narrative as theological reflection on that period.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 78',
      'Psalms 105-106',
      'Psalms 114',
      'Psalms 135-136',
    ],
  },
  {
    title: 'Conquest, Judges, and Ruth',
    period: 'conquest_judges',
    confidence: 'high',
    sources: ['townsend_ot_nt'],
    passages: [
      'Joshua 1-24',
      'Judges 1-21',
      'Ruth 1-4',
      '1 Chronicles 1-9',
    ],
  },
  {
    title: 'Samuel, Saul, and David in Exile',
    period: 'united_monarchy_sauls_reign',
    confidence: 'medium',
    sources: ['townsend_ot_nt'],
    passages: [
      '1 Samuel 1-18',
      note(
        'david-flight-psalms',
        'Why these Psalms are inside David\'s flight from Saul',
        'Several Psalm headings tie individual prayers to episodes while David is fleeing Saul: Saul watching David\'s house, David at Gath, Doeg reporting Ahimelech, the Ziphites, and David hiding in the cave. The plan places those Psalms next to the nearest matching Samuel narrative instead of holding them all until the end of David\'s life.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 7',
      '1 Samuel 19',
      'Psalms 59',
      '1 Samuel 20-21',
      'Psalms 34',
      'Psalms 56',
      '1 Samuel 22',
      'Psalms 52',
      '1 Samuel 23',
      'Psalms 54',
      'Psalms 63',
      '1 Samuel 24',
      'Psalms 57',
      'Psalms 142',
      '1 Samuel 25-31',
      '1 Chronicles 10',
    ],
  },
  {
    title: 'David the King',
    period: 'united_monarchy_david',
    confidence: 'medium',
    sources: ['townsend_ot_nt'],
    passages: [
      note(
        'samuel-chronicles-parallel-history',
        'Why Samuel and Chronicles are intertwined',
        'Chronicles often retells the same monarchy history from a later priestly and temple-focused angle. Rather than reading all of Samuel and then a large repeated Chronicles block, this plan interleaves the clearest parallels so David\'s reign is followed as a single event-flow with complementary accounts.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      '2 Samuel 1-4',
      '2 Samuel 5',
      '1 Chronicles 11-12',
      '2 Samuel 6',
      '1 Chronicles 13-16',
      '2 Samuel 7',
      '1 Chronicles 17',
      '2 Samuel 8-10',
      '1 Chronicles 18-19',
      'Psalms 60',
      '2 Samuel 11-12',
      'Psalms 51',
      '1 Chronicles 20',
      '2 Samuel 13-14',
      '2 Samuel 15-18',
      'Psalms 3',
      '2 Samuel 19-20',
      '2 Samuel 21',
      note(
        'psalm-18-samuel-parallel',
        'Why Psalm 18 follows David\'s song in Samuel',
        'Psalm 18 is explicitly tied to the day Yahweh delivered David from his enemies and from Saul, and 2 Samuel 22 preserves the same song inside David\'s story. The plan reads Psalm 18 immediately after that Samuel parallel rather than burying it in a general Davidic collection.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      '2 Samuel 22',
      'Psalms 18',
      '2 Samuel 23-24',
      '1 Chronicles 21',
      note(
        'david-temple-preparation-psalms',
        'Why Psalm 30 is near David\'s temple preparations',
        'Psalm 30 is titled as a song for the dedication of the temple and by David. Since the temple itself is built under Solomon, this is not an exact event timestamp; the plan places it near David\'s altar, temple-site, and preparation material while marking the connection as title-based rather than certain.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 30',
      '1 Chronicles 22-29',
      note(
        'levitical-psalm-collections',
        'Why the Asaph and Korah Psalms are near David\'s worship organization',
        'The headings for many of these Psalms name Asaph, the sons of Korah, Heman, or Ethan, while Chronicles describes David organizing temple singers and gatekeepers. Their final dates are not always obvious, and some titles may represent later guild collections, so this is a worship-organization placement rather than a precise claim about when each Psalm was written.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 42-50',
      'Psalms 73',
      'Psalms 75-77',
      'Psalms 80-84',
      'Psalms 87-88',
      note(
        'general-davidic-psalms',
        'Why these Davidic Psalms stay as a collection',
        'These Psalms are titled as Davidic or are traditionally royal/Davidic, but most do not name a specific life event the way Psalms 3, 18, 34, 51, 52, 54, 56, 57, 59, 60, and 142 do. The plan keeps them in David\'s reign, but does not pretend we know a tighter date for each one.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 2',
      'Psalms 4-6',
      'Psalms 8-17',
      'Psalms 19',
      'Psalms 20-29',
      'Psalms 31-32',
      'Psalms 35-41',
      'Psalms 53',
      'Psalms 55',
      'Psalms 58',
      'Psalms 61-62',
      'Psalms 64-65',
      'Psalms 68-70',
      'Psalms 86',
      'Psalms 101',
      'Psalms 103',
      'Psalms 108-110',
      'Psalms 122',
      'Psalms 124',
      'Psalms 131',
      'Psalms 133',
      'Psalms 138-141',
      'Psalms 143-145',
    ],
  },
  {
    title: 'Solomon and Wisdom',
    period: 'united_monarchy_solomon',
    confidence: 'medium',
    sources: ['townsend_ot_nt'],
    passages: [
      '1 Kings 1-2',
      '1 Kings 3-4',
      '2 Chronicles 1',
      '1 Kings 5-8',
      '2 Chronicles 2-7',
      '1 Kings 9-11',
      '2 Chronicles 8-9',
      'Song of Solomon 1-8',
      'Proverbs 1-31',
      'Ecclesiastes 1-12',
      'Psalms 72',
      'Psalms 127',
    ],
  },
  {
    title: 'Divided Kingdom and Early Prophets',
    period: 'divided_kingdom_early',
    confidence: 'medium',
    sources: ['townsend_ot_nt', 'merrill_kings_prophets'],
    passages: [
      note(
        'kings-chronicles-parallel-history',
        'Why Kings and Chronicles are intertwined',
        'Kings and Chronicles overlap heavily from the divided kingdom onward, but they do not emphasize the same things. Kings keeps Israel and Judah together in one political narrative; Chronicles focuses on Judah, the temple, and Davidic continuity. The plan alternates the parallel blocks so the shared reigns stay close together instead of making Chronicles feel like a long rewind.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      '1 Kings 12-14',
      '2 Chronicles 10-12',
      '1 Kings 15-16',
      '2 Chronicles 13-16',
      '1 Kings 17-19',
      '1 Kings 20-22',
      '2 Chronicles 17-20',
      '2 Kings 1-8',
      '2 Chronicles 21-22',
      note(
        'obadiah-traditional-placement',
        'Why Obadiah is here',
        'Obadiah does not give a dated royal heading, so this is a tentative traditional placement rather than a hard chronological claim. The plan is not aligning Obadiah by a later fulfillment event; it is following older chronological arrangements that place the book among the early divided-kingdom prophets while marking the date as uncertain.',
        ['townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Obadiah 1',
      note(
        'joel-traditional-placement',
        'Why Joel is here',
        'Joel also lacks a dated royal heading, and interpreters have placed it in more than one period. This plan keeps Joel in the early-prophet block because that is how the public-domain chronological guides used here arrange it, but the note is intentionally explicit: this is traditional and tentative, not a claim that Joel must have been written at this exact point.',
        ['townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Joel 1-3',
      '2 Kings 9-11',
      '2 Chronicles 23',
      '2 Kings 12-13',
      '2 Chronicles 24',
      note(
        'jonah-jeroboam-ii',
        'Why Jonah appears during Israel\'s monarchy',
        'Jonah is not placed here only because of its canonical location among the Twelve. 2 Kings 14:25 names Jonah son of Amittai during the reign of Jeroboam II, so the plan places Jonah near that northern-kingdom setting and follows the same broad alignment used in older chronological arrangements.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Jonah 1-4',
      note(
        'amos-hosea-eighth-century',
        'Why Amos and Hosea follow Jonah',
        'Amos 1:1 names Uzziah of Judah and Jeroboam II of Israel, and Hosea 1:1 stretches from Uzziah through Hezekiah while also naming Jeroboam. That puts both prophets in the same eighth-century northern-kingdom crisis that Kings and Chronicles are narrating here.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Amos 1-9',
      'Hosea 1-14',
    ],
  },
  {
    title: 'Assyrian Crisis and Judah in Decline',
    period: 'divided_kingdom_late',
    confidence: 'medium',
    sources: ['townsend_ot_nt', 'merrill_kings_prophets'],
    passages: [
      '2 Kings 14',
      '2 Chronicles 25',
      '2 Kings 15',
      '2 Chronicles 26-27',
      note(
        'isaiah-uzziah-transition',
        'Why Isaiah begins here',
        'Isaiah 1:1 places Isaiah\'s ministry during the reigns of Uzziah, Jotham, Ahaz, and Hezekiah, and Isaiah 6:1 specifically locates Isaiah\'s temple vision in the year Uzziah died. The first Isaiah block is therefore read near the Uzziah/Jotham-era material rather than as one undifferentiated prophetic book.',
        ['biblical_superscriptions', 'merrill_kings_prophets']
      ),
      'Isaiah 1-6',
      '2 Kings 16',
      '2 Chronicles 28',
      note(
        'isaiah-ahaz-crisis',
        'Why Isaiah 7-12 follows Ahaz',
        'Isaiah 7:1 explicitly places the Syria-Ephraim crisis in the days of Ahaz. Chapters 7-12 are kept together as the surrounding Immanuel/Assyria material connected to that same crisis-era setting.',
        ['biblical_superscriptions', 'merrill_kings_prophets']
      ),
      'Isaiah 7-12',
      note(
        'micah-isaiah-overlap',
        'Why Micah follows Isaiah',
        'Micah 1:1 names Jotham, Ahaz, and Hezekiah, overlapping Isaiah\'s superscription. This places Micah in the same broad prophetic generation as Isaiah, so the plan keeps their early monarchy-era material together.',
        ['biblical_superscriptions', 'merrill_kings_prophets']
      ),
      'Micah 1-7',
      note(
        'isaiah-burdens-ahaz-sargon',
        'Why Isaiah 13-23 is here',
        'Isaiah 13-23 contains a collection of burdens against the nations. Some are undated, but Isaiah 14:28 anchors one oracle in the year Ahaz died, and Isaiah 20:1 anchors another in Sargon\'s Ashdod campaign, so this block is placed in the Ahaz-to-Assyria crisis period while acknowledging that not every chapter has its own date stamp.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Isaiah 13-23',
      '2 Kings 17',
      '2 Kings 18',
      '2 Chronicles 29-31',
      '2 Kings 19-20',
      '2 Chronicles 32',
      note(
        'isaiah-hezekiah-assyrian-crisis',
        'Why Isaiah 24-39 follows Hezekiah',
        'Isaiah 36:1 ties the Sennacherib narrative to Hezekiah\'s fourteenth year, and Isaiah 38-39 stay in Hezekiah\'s reign. Isaiah 24-35 are less directly dated but fit the surrounding Assyrian-crisis material, so they are grouped immediately before the explicitly Hezekiah-era narrative.',
        ['biblical_superscriptions', 'merrill_kings_prophets']
      ),
      'Isaiah 24-39',
      note(
        'isaiah-comfort-prophecy',
        'Why Isaiah 40-66 stays with Isaiah',
        'Isaiah 40-66 looks ahead to exile, comfort, restoration, and return, but this plan aligns prophetic books primarily by the prophet\'s ministry or writing setting rather than by the later events being prophesied. So these chapters stay with Isaiah\'s Uzziah-through-Hezekiah-era ministry, with this note marking the later horizon they point toward.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Isaiah 40-66',
    ],
  },
  {
    title: 'Late Judah Prophets, Fall of Jerusalem, and Exilic Psalms',
    period: 'judah_fall_exile',
    confidence: 'medium',
    sources: ['townsend_ot_nt', 'merrill_kings_prophets'],
    passages: [
      '2 Kings 21',
      '2 Chronicles 33',
      note(
        'josiah-prophetic-cluster',
        'Why so many prophets cluster around Josiah',
        'Josiah\'s reign sits at a strange pressure point: Judah has one last serious covenant reform after the book of the law is found, Assyria is collapsing, Babylon is rising, and Jerusalem is still heading toward judgment. Zephaniah explicitly names Josiah, Jeremiah begins in Josiah\'s thirteenth year, Nahum fits the still-living Nineveh crisis, and Habakkuk looks toward the Chaldeans. So this cluster is not just a random pile-up of prophets; it is a real historical hinge where reform, warning, empire-collapse, and coming exile all meet.',
        ['biblical_superscriptions', 'josiah_reform_context', 'nahum_nineveh_context', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      note(
        'josiah-context-before-jeremiah',
        'Context first: Josiah\'s reform before Jeremiah',
        'Jeremiah begins during Josiah\'s reign, so this plan first reads the complete Josiah reform overview in 2 Kings 22-23 and 2 Chronicles 34-35. That lets the discovery of the book of the law, Huldah\'s warning, the covenant renewal, the Passover, and Josiah\'s death establish the setting before Jeremiah 1 opens. This is a contextual overview: Jeremiah\'s ministry overlaps these events, so the placement is meant to orient the reader rather than claim that every event happened before Jeremiah spoke.',
        ['biblical_superscriptions', 'josiah_reform_context', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      '2 Kings 22-23',
      '2 Chronicles 34-35',
      note(
        'nahum-zephaniah-late-judah-setting',
        'Why Nahum and Zephaniah are here',
        'Zephaniah 1:1 explicitly places his ministry in Josiah\'s reign. Nahum is not dated by a king, but Nineveh is still the living object of the oracle, so the plan places Nahum in the late Assyrian period before Nineveh\'s fall. This is a writing-setting placement, not a jump forward to the fulfillment of the prophecy.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Nahum 1-3',
      'Zephaniah 1-3',
      note(
        'jeremiah-fall-of-jerusalem',
        'Jeremiah 1-20: the Josiah-era opening',
        'Jeremiah 1:2 dates the prophet\'s call to Josiah\'s thirteenth year, while Jeremiah 1:3 says his ministry continued through Jehoiakim and Zedekiah. Chapters 1-20 contain the book\'s opening covenant warnings, but most individual units—including chapter 20—do not name a king or year. The plan therefore keeps this opening band readable after the Josiah history without claiming that every chapter happened before Josiah died.',
        ['biblical_superscriptions', 'josiah_reform_context', 'late_judah_biblical_timeline', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Jeremiah 1-20',
      note(
        'jeremiah-era-band-compromise',
        'Historical frame after Jeremiah 20',
        'Jeremiah is not a simple diary, and chapter 20 itself gives no king or year. Instead of inventing a date or scattering the book chapter by chapter, the plan now pauses for the late-Judah historical spine. 2 Kings 23:31-37 has already introduced Jehoahaz and Jehoiakim; after Habakkuk, 2 Kings 24 carries the narrative through Jehoiakim\'s Babylonian crisis, Jehoiachin\'s exile, and Zedekiah\'s accession before Jeremiah resumes. 2 Chronicles 36 covers the same kings but continues through Jerusalem\'s fall and Cyrus in one chapter, so it remains with the fall rather than pulling that whole later sequence forward.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      note(
        'habakkuk-babylonian-rise-setting',
        'Why Habakkuk is here',
        'Habakkuk is not dated by a royal heading, but Habakkuk 1:6 speaks of the Chaldeans being raised up, which fits late Judah as Babylon is rising. The plan places Habakkuk by that likely writing setting before Jerusalem\'s fall, not by the later completion of the judgment it announces.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Habakkuk 1-3',
      '2 Kings 24',
      note(
        'jeremiah-last-kings-survey',
        'Jeremiah 21-24: the last kings of Judah',
        'Jeremiah is not arranged as a straight timeline. Chapter 21 begins near the end, during Zedekiah\'s siege. Chapters 22-24 then look back over Jehoiakim, Jehoiachin, and Judah\'s other last kings, ending after the first exile. For the surrounding history, see 2 Kings 23:31-24:20 and 2 Chronicles 36:1-13.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'merrill_kings_prophets']
      ),
      'Jeremiah 21-24',
      note(
        'jeremiah-jehoiakim-fourth-year',
        'Jeremiah 25-26: Jehoiakim',
        'The reading moves backward several years: chapter 25 comes from Jehoiakim\'s fourth year, while chapter 26 returns to the beginning of his reign. For the surrounding history, see 2 Kings 23:34-24:7 and 2 Chronicles 36:4-8.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'merrill_kings_prophets']
      ),
      'Jeremiah 25-26',
      note(
        'jeremiah-zedekiah-first-exiles',
        'Jeremiah 27-29: Zedekiah and the first exiles',
        'These chapters belong after the first group of exiles was taken to Babylon, but before Jerusalem\'s final fall. Ezekiel\'s dated ministry begins among those exiles a few years later and overlaps Zedekiah\'s later years. For the surrounding history, see 2 Kings 24:10-20 and 2 Chronicles 36:9-13.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'merrill_kings_prophets']
      ),
      'Jeremiah 27-29',
      note(
        'ezekiel-dated-exile-visions',
        'Jeremiah in Judah, Ezekiel among the exiles',
        'Ezekiel begins in Babylon in the fifth year of Jehoiachin’s exile, while Zedekiah still rules Jerusalem and Jeremiah is still preaching there. The plan therefore enters Ezekiel beside Jeremiah 27-29, returns to Ezekiel around the dated start of the final siege, and continues his post-fall messages afterward. Ezekiel 29:17 is a later dated addition within an earlier Egypt-oracle block, so that paragraph remains an acknowledged exception.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt']
      ),
      'Ezekiel 1-7',
      note(
        'jeremiah-consolation-siege-flashback',
        'Jeremiah 30-36: promise, siege, then a Jehoiakim flashback',
        'The reading begins with promises of restoration, moves into Jerusalem\'s final siege under Zedekiah, and then looks back to events under Jehoiakim. That backward step is part of Jeremiah\'s arrangement, so the chapters stay together here. Ezekiel 1-23 supplies the parallel warning ministry among the earlier exiles during Zedekiah\'s reign. For the reigns in view, see 2 Kings 24 and 2 Chronicles 36:4-13.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'merrill_kings_prophets']
      ),
      'Jeremiah 30-36',
      'Ezekiel 8-23',
      note(
        'daniel-early-babylonian-exile',
        'Why Daniel begins here',
        'Daniel 1 opens in Jehoiakim\'s third year; Jeremiah 25:1 and 46:2 place Babylon\'s victory at Carchemish in his fourth year, and Daniel 2 follows in Nebuchadnezzar\'s second year. Jeremiah 24:1 and 2 Kings 24:10-17 then mark Jehoiachin\'s later 597 BC exile, which should not be confused with Daniel\'s earlier removal. Ezekiel\'s dated call among that later group follows in 593 BC.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt']
      ),
      'Daniel 1-2',
      note(
        'jeremiah-zedekiah-siege-anchors',
        'Jeremiah 37-38 and Ezekiel 24: the final siege',
        'Jeremiah 37-38 stays in Zedekiah\'s last siege, including the temporary Babylonian withdrawal when Pharaoh\'s army approaches and Jeremiah\'s confinement. From Babylon, Ezekiel 24:1-2 dates the siege\'s beginning to the same year, month, and day as 2 Kings 25:1. 2 Chronicles 36:11-20 gives the parallel fall summary before Jeremiah 39 narrates the city\'s capture.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Jeremiah 37-38',
      'Ezekiel 24',
      note(
        'ezekiel-egypt-oracles',
        'Ezekiel’s Egypt oracles: dates and proposed fulfillment',
        'Ezekiel 29–32 gathers messages about Egypt rather than following a single chronological sequence. The headings move among the tenth, eleventh and twelfth years of Jehoiachin’s exile. The twenty-seventh-year message in 29:17–21 is later even than the twenty-fifth-year temple vision in 40:1. These are dates reported for the oracles and visions, not dates of fulfillment or a claim about the book’s final composition. The optional comparison below separately considers later Egyptian events.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible']
      ),
      'Ezekiel 29-31',
      note(
        'jeremiah-appendix-oracles',
        'Jeremiah 45-51: an appendix spanning two reigns',
        'Jeremiah 45 and 46 are explicitly set in Jehoiakim\'s fourth year; chapter 47 is before Pharaoh struck Gaza; chapters 48-50 give no firm royal heading; and Jeremiah 51:59 reaches Zedekiah\'s fourth year. Rather than scatter this Baruch-and-nations appendix across several earlier days, the plan keeps it together before the fall and records its Jehoiakim-to-Zedekiah reach here. Ezekiel 25-32 supplies a parallel foreign-nations block around the siege and fall.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt']
      ),
      'Jeremiah 45-51',
      note(
        'late-judah-fall-history-first',
        'History first: Jerusalem falls',
        'Before returning to Jeremiah\'s fall narratives, the plan reads the historical anchors. 2 Kings 25 follows Zedekiah\'s siege and capture, the temple\'s destruction, Gedaliah\'s governorship and death, the remnant\'s flight to Egypt, and Jehoiachin\'s eventual release. 2 Chronicles 36 supplies the parallel Judah-and-temple summary and then reaches Cyrus. Ezekiel 24 dates the siege from Babylon, and Ezekiel 33:21 records the news reaching the exiles. Together these accounts frame Jeremiah 39-44 and 52.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      '2 Kings 25',
      '2 Chronicles 36',
      note(
        'jeremiah-fall-and-aftermath',
        'Jeremiah 39-44 beside Ezekiel, Kings, and Chronicles',
        'Jeremiah 39 narrates Jerusalem\'s fall; chapters 40-41 follow Gedaliah\'s brief governorship and death; and chapters 42-44 follow the remnant into Egypt. Ezekiel 24 dates the siege from Babylon, and Ezekiel 33:21 records the news reaching the exiles. 2 Kings 25:1-26 supplies the siege-to-flight sequence, while 2 Chronicles 36:17-21 gives the parallel fall and destruction summary.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'merrill_kings_prophets']
      ),
      'Jeremiah 39',
      note(
        'jeremiah-historical-appendix',
        'Jeremiah 52 beside Jeremiah 39: a retrospective appendix',
        'Jeremiah 52 is read beside Jeremiah 39 because verses 1-30 retell Zedekiah\'s reign, Jerusalem\'s siege and fall, and the deportations already framed by 2 Kings 24:18-25:21 and 2 Chronicles 36:11-21. Ezekiel 24 and 33:21 supply the matching siege and fall-news markers from Babylon. It is not a second capture of Jerusalem; verses 31-34 then jump forward to Jehoiachin\'s release around 561 BC.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'merrill_kings_prophets']
      ),
      'Jeremiah 52',
      note(
        'lamentations-after-jerusalem-falls',
        'Lamentations beside Jerusalem’s fall',
        'The poems give voice to personified Jerusalem, an individual sufferer, and the surviving community. Lamentations does not name its author or place of composition, though ancient Jewish and Christian tradition associates the book with Jeremiah. The plan therefore reads the poems beside Jerusalem’s 586 BC fall, while Ezekiel 33:21 locates the news among the Babylonian exiles and Jeremiah 40-44 follows the remnant toward Egypt; this placement describes their historical setting, not where Jeremiah wrote them.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'lamentations_authorship_setting', 'lamentations_esv_study_bible']
      ),
      'Lamentations 1-5',
      'Jeremiah 40-44',
      note(
        'exilic-psalm-laments',
        'Why these Psalms follow Jerusalem\'s fall',
        'These Psalms are not all dated by a royal heading, but their contents fit the shock of exile, ruined sanctuary, threatened covenant, or Babylon more directly than a generic Davidic placement would. Psalm 137 is the clearest Babylon Psalm; Psalms 74, 79, 89, and 102 are kept nearby as destruction-and-restoration laments. The timeline keeps Jeremiah, Ezekiel, Kings, and Chronicles visible as the historical accounts and prophetic voices continue from Jerusalem’s destruction into displacement, hope, release, and return.',
        ['biblical_superscriptions', 'late_judah_biblical_timeline', 'ezekiel_esv_global_study_bible', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Psalms 74',
      'Psalms 79',
      'Psalms 85',
      'Psalms 89',
      'Psalms 102',
      'Psalms 137',
    ],
  },
  {
    title: 'Exile and Return',
    period: 'exile_return',
    confidence: 'medium',
    sources: ['townsend_ot_nt', 'merrill_kings_prophets'],
    passages: [
      'Ezekiel 25-28',
      'Ezekiel 32',
      'Ezekiel 33-39',
      'Ezekiel 40-48',
      note(
        'daniel-later-reign-markers',
        'Why Daniel is not read straight through',
        'Daniel 7-8 are dated to Belshazzar before the fall of Babylon in Daniel 5, while Daniel 9 is dated to Darius and Daniel 10-12 to Cyrus. The plan therefore reads Daniel\'s later chapters by their internal reign markers instead of simple chapter order.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Daniel 3-4',
      'Daniel 7-8',
      'Daniel 5-6',
      'Daniel 9',
      'Daniel 10-12',
      'Ezra 1-6',
      note(
        'haggai-zechariah-temple-rebuild',
        'Why Haggai and Zechariah interrupt Ezra',
        'Ezra 5:1 names Haggai and Zechariah as prophets who encouraged the returned exiles during the temple rebuilding, and both prophetic books are dated to the reign of Darius. So the plan pauses Ezra after the first return and reads those prophets at the temple-rebuilding moment.',
        ['biblical_superscriptions', 'townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Haggai 1-2',
      'Zechariah 1-14',
      'Esther 1-10',
      'Ezra 7-10',
      'Nehemiah 1-13',
      note(
        'return-and-pilgrimage-psalms',
        'Why these Psalms follow the return',
        'Several Psalms in this group look like restored-community, pilgrimage, or temple-worship songs rather than dated monarchy episodes. Psalm 126 explicitly celebrates restored fortunes, and many Songs of Ascents fit pilgrimage worship. The plan places them after Ezra and Nehemiah as return-era worship, while still treating the exact composition dates as uncertain.',
        ['biblical_superscriptions', 'townsend_ot_nt']
      ),
      'Psalms 107',
      'Psalms 120-121',
      'Psalms 123',
      'Psalms 125-126',
      'Psalms 128-130',
      'Psalms 132',
      'Psalms 134',
      'Psalms 146-150',
      note(
        'malachi-post-exilic-close',
        'Why Malachi closes the Old Testament',
        'Malachi is not dated by a named king, but its temple, priesthood, and covenant concerns fit the restored post-exilic community. Older chronological plans commonly place it after Ezra and Nehemiah as one of the final prophetic words before the New Testament gap, so this plan lets Malachi close the Old Testament readings.',
        ['townsend_ot_nt', 'merrill_kings_prophets']
      ),
      'Malachi 1-4',
    ],
  },
  {
    title: 'The New Testament in the order it was written',
    period: 'new_testament',
    confidence: 'medium',
    sources: ['merkle_nt_dating', 'nt_internal_references', 'conybeare_howson_paul', 'irenaeus_against_heresies', 'eusebius_church_history'],
    passages: [
      {
        ...note(
          'new-testament-writing-order',
          'Reading the New Testament in the order it was written',
          'From here the plan reads each New Testament book whole, roughly in the order the books were written. It opens with Matthew, whose date is disputed, so that the letters are read with the story of Jesus in mind. Many books can be dated only within a range, so the order is approximate. Paul’s letters can be placed fairly closely from Acts and from the letters themselves; the Gospels and several of the general letters are more debated. Acts comes after Luke, its first volume, so short notes give each of Paul’s letters its setting in Acts as you go.',
          ['merkle_nt_dating', 'nt_internal_references', 'irenaeus_against_heresies']
        ),
        table: {
          caption: 'Approximate dates (AD)',
          columns: ['Book', 'Likely written'],
          rows: [
            ['Matthew', 'Disputed: first of the Gospels in early tradition; many modern scholars date it in the 60s'],
            ['James', 'Before 62; often placed in the 40s'],
            ['Galatians', 'c. 48, before the Jerusalem council (some date it c. 55)'],
            ['1 and 2 Thessalonians', 'c. 50, from Corinth'],
            ['1 and 2 Corinthians', 'c. 55'],
            ['Romans', 'c. 55–57, before Paul’s last journey to Jerusalem'],
            ['Mark', 'Late 50s or 60s'],
            ['Colossians, Philemon, Ephesians, Philippians', 'c. 60–62, while Paul was held in Rome'],
            ['1 Timothy and Titus', 'c. 62–64'],
            ['1 Peter', 'Early to mid 60s, before Peter’s death'],
            ['2 Timothy', 'c. 64–67, Paul’s last letter'],
            ['2 Peter and Jude', 'Mid to late 60s'],
            ['Hebrews', 'c. 65–70, while the temple still stood'],
            ['Luke', 'Late 60s or later'],
            ['Acts', 'After Luke, its first volume (Acts 1:1)'],
            ['John', 'Late first century; traditionally c. 85–90'],
            ['1, 2 and 3 John', 'Late first century'],
            ['Revelation', 'c. 95, near the end of Domitian’s reign'],
          ],
        },
      },
      note(
        'matthew-opens-new-testament',
        'Why Matthew opens the New Testament',
        'Which Gospel was written first is disputed. Early Christian writers such as Irenaeus and Origen name Matthew as the first. Many modern scholars think Mark came first and that Matthew and Luke drew on it, which would place Matthew in the 60s. Because the order is uncertain, the plan begins with Matthew, as the New Testament itself does, so that the letters that follow are read in light of Jesus’ life, death and resurrection.',
        ['irenaeus_against_heresies', 'eusebius_church_history', 'merkle_nt_dating']
      ),
      'Matthew 1-28',
      note(
        'james-early-letter',
        'James, one of the earliest letters',
        'James writes “to the twelve tribes of the Dispersion” (James 1:1), Jewish believers scattered beyond Judea. The letter does not mention the question of circumcising Gentile believers that the Jerusalem council settled (Acts 15), so many place it before that meeting, in the 40s. Its author is usually taken to be James the Lord’s brother, who led the church in Jerusalem (Acts 15:13; Galatians 1:19).',
        ['nt_internal_references', 'merkle_nt_dating']
      ),
      'James 1-5',
      note(
        'galatians-first-journey',
        'Galatians and Paul’s first journey',
        'Paul and Barnabas founded churches in southern Galatia on their first journey (Acts 13–14). Galatians answers teachers who were requiring Gentile believers to be circumcised, the question the Jerusalem council took up (Acts 15). If Paul wrote before that council, as this plan follows, Galatians is his earliest surviving letter; others date it after the council, around 55.',
        ['nt_internal_references', 'merkle_nt_dating']
      ),
      'Galatians 1-6',
      note(
        'thessalonians-second-journey',
        'The Thessalonian letters',
        'On his second journey Paul founded the church at Thessalonica but had to leave after three Sabbaths of teaching (Acts 17:1–10). He wrote 1 Thessalonians from Corinth after Timothy brought news of the church (1 Thessalonians 3:1–6; Acts 18:5), and 2 Thessalonians soon after, again with Silas and Timothy.',
        ['nt_internal_references', 'conybeare_howson_paul']
      ),
      '1 Thessalonians 1-5',
      '2 Thessalonians 1-3',
      note(
        'corinthians-romans-third-journey',
        'Corinth, Ephesus and Romans',
        'Paul spent a year and a half founding the church at Corinth (Acts 18:1–11). He wrote 1 Corinthians from Ephesus (1 Corinthians 16:8; Acts 19) and 2 Corinthians from Macedonia (2 Corinthians 2:13; 7:5). Romans followed during his three months in Greece, as he prepared to take the churches’ gift to Jerusalem (Romans 15:25–26; Acts 20:2–3).',
        ['nt_internal_references', 'conybeare_howson_paul']
      ),
      '1 Corinthians 1-16',
      '2 Corinthians 1-13',
      'Romans 1-16',
      note(
        'mark-and-peter',
        'Mark’s Gospel',
        'Many scholars think Mark was the first Gospel written and that Matthew and Luke drew on it. Papias, writing early in the second century, reports that Mark wrote down what Peter taught. Mark is read here, in the late 50s or 60s.',
        ['eusebius_church_history', 'merkle_nt_dating']
      ),
      'Mark 1-16',
      note(
        'prison-letters-order',
        'The letters from Paul’s imprisonment',
        'Acts ends with Paul under guard in Rome for two years (Acts 28:16, 30–31), and most place these letters there. Colossians, Philemon and Ephesians were carried together by Tychicus, with Onesimus returning to his master (Colossians 4:7–9; Ephesians 6:21–22; Philemon 10–12), so they are read together. Philippians comes last because Paul expects his case to be decided soon (Philippians 1:19–26; 2:23–24).',
        ['nt_internal_references', 'conybeare_howson_paul']
      ),
      'Colossians 1-4',
      'Philemon 1',
      'Ephesians 1-6',
      'Philippians 1-4',
      note(
        'after-acts-timothy-titus',
        'After Acts: 1 Timothy and Titus',
        'Acts ends before Paul’s case is decided. 1 Timothy and Titus describe travels Acts does not record: Paul had left Timothy in Ephesus and Titus in Crete (1 Timothy 1:3; Titus 1:5). Many take this as evidence that Paul was released and worked again in the east before a second imprisonment.',
        ['nt_internal_references', 'merkle_nt_dating']
      ),
      '1 Timothy 1-6',
      'Titus 1-3',
      '1 Peter 1-5',
      note(
        'second-timothy-last-letter',
        '2 Timothy, Paul’s last letter',
        'Paul writes in chains again, expecting to die soon: “the time of my departure has come” (2 Timothy 4:6). Most of his companions have gone, and he asks Timothy to come quickly and to bring Mark (2 Timothy 4:9–11).',
        ['nt_internal_references']
      ),
      '2 Timothy 1-4',
      note(
        'second-peter-and-jude',
        '2 Peter and Jude',
        'Both letters warn against false teachers in strikingly similar words (compare 2 Peter 2 with Jude 4–18). In 2 Peter, Peter expects his death soon (2 Peter 1:14), so it is placed near the end of his life. Jude, “brother of James” (Jude 1), is hard to date and is read beside it.',
        ['nt_internal_references', 'merkle_nt_dating']
      ),
      '2 Peter 1-3',
      'Jude 1',
      note(
        'hebrews-before-70',
        'Hebrews before the temple fell',
        'The author of Hebrews is not named. The letter speaks of the priests’ sacrifices as still being offered year after year (Hebrews 10:1–3) and does not mention the temple’s destruction in AD 70, so it is usually dated before that event.',
        ['nt_internal_references', 'merkle_nt_dating']
      ),
      'Hebrews 1-13',
      'Luke 1-24',
      {
        ...note(
          'acts-story-behind-letters',
          'Acts: the story behind the letters',
          'Luke wrote Acts as the second volume of his work for Theophilus (Luke 1:1–4; Acts 1:1). It tells the story behind most of the letters already read. The table shows where each letter fits.',
          ['nt_internal_references', 'conybeare_howson_paul']
        ),
        table: {
          caption: 'Paul’s letters in the story of Acts',
          columns: ['Letter', 'Setting in Acts'],
          rows: [
            ['Galatians', 'Acts 13–15: the first journey and the Jerusalem council'],
            ['1 and 2 Thessalonians', 'Acts 17–18: Thessalonica, then Corinth'],
            ['1 Corinthians', 'Acts 19: Ephesus'],
            ['2 Corinthians', 'Acts 20:1–2: Macedonia'],
            ['Romans', 'Acts 20:2–3: three months in Greece'],
            ['Colossians, Philemon, Ephesians, Philippians', 'Acts 28:16–31: under guard in Rome'],
            ['1 Timothy, Titus, 2 Timothy', 'After Acts ends'],
          ],
        },
      },
      'Acts 1-28',
      note(
        'john-in-ephesus',
        'John’s Gospel and letters',
        'Irenaeus says John wrote his Gospel while living in Ephesus, after the other three Gospels. The Gospel and the three letters of John are usually dated late in the first century.',
        ['irenaeus_against_heresies', 'merkle_nt_dating']
      ),
      'John 1-21',
      '1 John 1-5',
      '2 John 1',
      '3 John 1',
      note(
        'revelation-patmos',
        'Revelation',
        'John received this vision on the island of Patmos, where he was exiled “on account of the word of God and the testimony of Jesus” (Revelation 1:9). Irenaeus says it was seen near the end of Domitian’s reign, about AD 95; some date it earlier, in the late 60s.',
        ['nt_internal_references', 'irenaeus_against_heresies']
      ),
      'Revelation 1-22',
    ],
  },
]

const chapterByBook = new Map(bibleBooks.map(book => [book.name, book.chapters]))
const bookOrder = new Map(bibleBooks.map((book, index) => [book.name, index + 1]))

function bookToSlug(bookName) {
  return String(bookName || '').toLowerCase().replace(/\s+/g, '-')
}

function loadWebChapterMetrics() {
  const metrics = new Map()
  const source = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'scripts/bible-sources/WEB.json'), 'utf8'))

  for (const book of bibleBooks) {
    const data = source.books.find(entry => entry.name === book.name)
    for (const chapter of data.chapters || []) {
      const text = (chapter.verses || []).map(verse => verse.text || '').join(' ')
      const words = text.match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)?/g) || []
      metrics.set(`${book.name} ${chapter.number}`, {
        wordCount: words.length,
        characterCount: text.replace(/\s+/g, ' ').trim().length,
      })
    }
  }

  return metrics
}

function parseChapterReference(reference) {
  const match = String(reference || '').trim().match(/^(.+?)\s+(\d+)(?:-(\d+))?$/)
  if (!match) throw new Error(`Unsupported chapter reference: ${reference}`)

  const book = match[1]
  const start = Number(match[2])
  const end = Number(match[3] || match[2])
  const maxChapter = chapterByBook.get(book)

  if (!maxChapter) throw new Error(`Unknown book in reference: ${reference}`)
  if (start < 1 || end > maxChapter || start > end) {
    throw new Error(`Chapter range outside ${book}: ${reference}`)
  }

  return { book, start, end }
}

function expandChronology(chapterMetrics) {
  const items = []
  const seen = new Map()

  chronologicalSections.forEach((section, sectionIndex) => {
    section.passages.forEach(entry => {
      if (entry?.type === 'note') {
        items.push({
          ...entry,
          section: section.title,
          period: section.period,
          confidence: section.confidence,
          wordCount: 0,
          characterCount: 0,
          sequence: items.length + 1,
          sectionIndex,
        })
        return
      }

      const reference = entry
      const parsed = parseChapterReference(reference)
      for (let chapter = parsed.start; chapter <= parsed.end; chapter += 1) {
        const key = `${parsed.book} ${chapter}`
        const previous = seen.get(key)
        if (previous) {
          throw new Error(`Duplicate chapter ${key}: ${previous} and ${section.title}`)
        }

        seen.set(key, section.title)
        items.push({
          type: 'chapter',
          book: parsed.book,
          chapter,
          reference: key,
          canonicalOrder: bookOrder.get(parsed.book),
          section: section.title,
          period: section.period,
          confidence: section.confidence,
          sources: section.sources,
          wordCount: chapterMetrics.get(key)?.wordCount || 0,
          characterCount: chapterMetrics.get(key)?.characterCount || 0,
          sequence: items.length + 1,
          sectionIndex,
        })
      }
    })
  })

  const missing = []
  for (const book of bibleBooks) {
    for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
      const key = `${book.name} ${chapter}`
      if (!seen.has(key) && !readingRhythmPsalmKeys.has(key)) missing.push(key)
    }
  }

  if (missing.length) {
    throw new Error(`Missing chapters: ${missing.join(', ')}`)
  }

  const chapterCount = items.filter(item => item.type === 'chapter').length
  const expectedChapterCount = 1189 - readingRhythmPsalmKeys.size
  if (chapterCount !== expectedChapterCount) {
    throw new Error(`Expected ${expectedChapterCount} base chapters, found ${chapterCount}`)
  }

  return items
}

function monthLabel(day) {
  const months = [
    ['January', 31],
    ['February', 28],
    ['March', 31],
    ['April', 30],
    ['May', 31],
    ['June', 30],
    ['July', 31],
    ['August', 31],
    ['September', 30],
    ['October', 31],
    ['November', 30],
    ['December', 31],
  ]

  let cursor = day
  for (const [label, length] of months) {
    if (cursor <= length) return label
    cursor -= length
  }
  return 'December'
}

function toPassages(dayChapters) {
  const segments = []
  for (const item of dayChapters.filter(row => row.type === 'chapter')) {
    const last = segments[segments.length - 1]
    if (!last || last.book !== item.book || item.chapter !== last.end + 1) {
      segments.push({ book: item.book, start: item.chapter, end: item.chapter })
    } else {
      last.end = item.chapter
    }
  }

  return segments.map(segment => {
    if (segment.start === segment.end) return `${segment.book} ${segment.start}`
    return `${segment.book} ${segment.start}-${segment.end}`
  })
}

function toReadingItems(dayItems) {
  const items = []
  let pendingChapters = []

  const flushChapters = () => {
    if (!pendingChapters.length) return
    toPassages(pendingChapters).forEach(passage => {
      items.push({ type: 'passage', passage })
    })
    pendingChapters = []
  }

  for (const item of dayItems) {
    if (item.type === 'note') {
      flushChapters()
      items.push(toNoteReadingItem(item))
      continue
    }
    pendingChapters.push(item)
  }

  flushChapters()
  return items
}

function toNoteReadingItem(noteItem) {
  return {
    type: 'note',
    id: noteItem.id,
    title: noteItem.title,
    text: noteItem.text,
    sources: noteItem.sources || [],
    sourceLabels: (noteItem.sources || []).map(source => sourceTitleById.get(source) || source),
    sourceLinks: (noteItem.sources || []).map(source => sourceLinkById.get(source)).filter(Boolean),
    ...(noteItem.timeline ? { timeline: noteItem.timeline } : {}),
    ...(noteItem.prophecyContext ? { prophecyContext: noteItem.prophecyContext } : {}),
    ...(noteItem.optional ? { optional: true } : {}),
    ...(noteItem.table ? { table: noteItem.table } : {}),
    ...(noteItem.toolId ? { toolId: noteItem.toolId } : {}),
  }
}

function readingHasPsalm(reading) {
  return reading.passages.some(passage => passage.startsWith('Psalms '))
}

function readingMatchesSprinkleTarget(reading, target) {
  const chapterRefs = reading.passages.flatMap(passage => {
    if (passage.startsWith('Psalms ')) return []
    const parsed = parseChapterReference(passage)
    const chapters = []
    for (let chapter = parsed.start; chapter <= parsed.end; chapter += 1) {
      chapters.push({ book: parsed.book, chapter })
    }
    return chapters
  })

  if (target === 'covenant_law') {
    return chapterRefs.some(ref => ref.book === 'Leviticus' || ref.book === 'Numbers')
  }

  if (target === 'deuteronomy') {
    return chapterRefs.some(ref => ref.book === 'Deuteronomy')
  }

  if (target === 'chronicles_genealogies') {
    return chapterRefs.some(ref => ref.book === '1 Chronicles' && ref.chapter <= 9)
  }

  return false
}

function appendReadingRhythmPsalms(readings, chapterMetrics) {
  const usedDays = new Set()

  for (const group of readingRhythmPsalmSprinkles) {
    const candidates = readings
      .filter(reading => readingMatchesSprinkleTarget(reading, group.target))
      .filter(reading => !readingHasPsalm(reading))

    if (candidates.length < group.psalms.length) {
      throw new Error(`Not enough candidate days for ${group.id}: ${candidates.length} for ${group.psalms.length} Psalms`)
    }

    const availableCandidates = candidates
      .filter(reading => !usedDays.has(reading.day))
      .sort((a, b) => a.wordCount - b.wordCount || a.day - b.day)

    if (availableCandidates.length < group.psalms.length) {
      throw new Error(`Not enough unused candidate days for ${group.id}: ${availableCandidates.length} for ${group.psalms.length} Psalms`)
    }

    const selectedCandidates = availableCandidates
      .slice(0, group.psalms.length)

    const assignments = group.psalms
      .map(psalm => {
        const reference = `Psalms ${psalm}`
        const metrics = chapterMetrics.get(reference)
        if (!metrics) throw new Error(`Missing metrics for ${reference}`)
        return { psalm, reference, metrics }
      })
      .sort((a, b) => b.metrics.wordCount - a.metrics.wordCount)
      .map((psalmInfo, index) => {
        const reading = selectedCandidates[index]
        usedDays.add(reading.day)
        return { ...psalmInfo, reading }
      })
      .sort((a, b) => a.reading.day - b.reading.day)

    assignments.forEach((assignment, index) => {
      const { reading, reference, metrics } = assignment

      if (index === 0) {
        reading.items.push(toNoteReadingItem(group.note))
        reading.sources = [...new Set([...reading.sources, ...(group.note.sources || [])])]
      }

      reading.items.push({ type: 'passage', passage: reference })
      reading.passages.push(reference)
      reading.sections = [...new Set([...reading.sections, 'Reading Rhythm Psalms'])]
      reading.periods = [...new Set([...reading.periods, 'reading_rhythm_psalms'])]
      reading.sources = [...new Set([...reading.sources, 'biblical_superscriptions', 'townsend_ot_nt'])]
      reading.wordCount += metrics.wordCount
      reading.characterCount += metrics.characterCount
    })
  }
}

function findCharacterPartition(chapters, average, tolerance, totalDays) {
  const lower = average * (1 - tolerance)
  const upper = average * (1 + tolerance)
  const nextByDay = Array.from({ length: totalDays + 2 }, () => new Map())
  const chapterCountsFrom = Array.from({ length: chapters.length + 1 }, () => 0)
  for (let index = chapters.length - 1; index >= 0; index -= 1) {
    chapterCountsFrom[index] = chapterCountsFrom[index + 1] + (chapters[index].type === 'chapter' ? 1 : 0)
  }
  nextByDay[totalDays + 1].set(chapters.length, chapters.length)

  for (let day = totalDays; day >= 1; day -= 1) {
    const daysLeftAfterToday = totalDays - day

    for (let start = chapters.length - 1; start >= 0; start -= 1) {
      if (chapterCountsFrom[start] < totalDays - day + 1) continue

      let characterCount = 0
      for (let end = start; end < chapters.length; end += 1) {
        characterCount += chapters[end].characterCount

        const nextStart = end + 1
        if (chapterCountsFrom[nextStart] < daysLeftAfterToday) break
        if (characterCount > upper) break
        if (characterCount < lower) continue
        if (!nextByDay[day + 1].has(nextStart)) continue

        nextByDay[day].set(start, nextStart)
        break
      }
    }
  }

  if (!nextByDay[1].has(0)) return null

  const partition = []
  let cursor = 0
  for (let day = 1; day <= totalDays; day += 1) {
    const next = nextByDay[day].get(cursor)
    partition.push(chapters.slice(cursor, next))
    cursor = next
  }

  return {
    partition,
    lower,
    upper,
  }
}

// The Old Testament keeps its own days, so a change to the New Testament
// order never moves an Old Testament reading to another day (and the reverse).
const oldTestamentDays = 286

function partitionChaptersByCharacters(chapters, totalCharacters) {
  const average = totalCharacters / totalDays
  const targetTolerance = 0.2
  const split = chapters.findIndex(item => item.period === 'new_testament')
  const segments = [[chapters.slice(0, split), oldTestamentDays], [chapters.slice(split), totalDays - oldTestamentDays]]

  for (let percentage = 20; percentage <= 50; percentage += 1) {
    const tolerance = percentage / 100
    const results = segments.map(([items, days]) => findCharacterPartition(items, average, tolerance, days))
    if (results.some(result => !result)) continue
    const result = { partition: results.flatMap(item => item.partition), lower: results[0].lower, upper: results[0].upper }

    return {
      partition: result.partition,
      characterBounds: {
        average: Math.round(average),
        lower: Math.ceil(result.lower),
        upper: Math.floor(result.upper),
        targetTolerance,
        actualTolerance: tolerance,
        targetMet: tolerance === targetTolerance,
      },
    }
  }

  throw new Error('Could not partition readings by character count within a 50% whole-chapter tolerance')
}

function generateReadings(chapters, totalCharacters) {
  const { partition, characterBounds } = partitionChaptersByCharacters(chapters, totalCharacters)
  const readings = []

  partition.forEach((dayChapters, index) => {
    const day = index + 1
    const chapterItems = dayChapters.filter(item => item.type === 'chapter')
    const dayWords = chapterItems.reduce((sum, item) => sum + item.wordCount, 0)
    const dayCharacters = chapterItems.reduce((sum, item) => sum + item.characterCount, 0)
    const sections = [...new Set(chapterItems.map(item => item.section))]
    const periods = [...new Set(chapterItems.map(item => item.period))]
    const sources = [...new Set(dayChapters.flatMap(item => item.sources || []))]
    const confidence = chapterItems.some(item => item.confidence === 'low')
      ? 'low'
      : chapterItems.some(item => item.confidence === 'medium')
        ? 'medium'
        : 'high'
    const orderedItems = toReadingItems(dayChapters)

    readings.push({
      day,
      month: monthLabel(day),
      passages: orderedItems.filter(item => item.type === 'passage').map(item => item.passage),
      items: orderedItems,
      sections,
      periods,
      sources,
      confidence,
      wordCount: dayWords,
      characterCount: dayCharacters,
    })
  })

  return { readings, characterBounds }
}

function summarizeReadings(readings, field) {
  const counts = readings.map(reading => reading[field])
  return {
    min: Math.min(...counts),
    max: Math.max(...counts),
    average: Math.round(counts.reduce((sum, value) => sum + value, 0) / readings.length),
  }
}

function summarizeCharacterBounds(readings, totalCharacters) {
  const average = totalCharacters / totalDays
  const counts = readings.map(reading => reading.characterCount)
  const min = Math.min(...counts)
  const max = Math.max(...counts)
  const actualTolerance = Math.ceil(Math.max(
    Math.abs(average - min) / average,
    Math.abs(max - average) / average
  ) * 100) / 100
  const targetTolerance = 0.2

  return {
    average: Math.round(average),
    lower: Math.ceil(average * (1 - actualTolerance)),
    upper: Math.floor(average * (1 + actualTolerance)),
    targetTolerance,
    actualTolerance,
    targetMet: actualTolerance <= targetTolerance,
  }
}

function validateReadingChapterCoverage(readings) {
  const seen = new Map()

  readings.forEach(reading => {
    reading.passages.forEach(passage => {
      const parsed = parseChapterReference(passage)
      for (let chapter = parsed.start; chapter <= parsed.end; chapter += 1) {
        const key = `${parsed.book} ${chapter}`
        const previous = seen.get(key)
        if (previous) {
          throw new Error(`Duplicate chapter ${key}: day ${previous} and day ${reading.day}`)
        }
        seen.set(key, reading.day)
      }
    })
  })

  const missing = []
  for (const book of bibleBooks) {
    for (let chapter = 1; chapter <= book.chapters; chapter += 1) {
      const key = `${book.name} ${chapter}`
      if (!seen.has(key)) missing.push(key)
    }
  }

  if (missing.length) {
    throw new Error(`Missing chapters after reading generation: ${missing.join(', ')}`)
  }

  if (seen.size !== 1189) {
    throw new Error(`Expected 1189 final chapters, found ${seen.size}`)
  }

  return seen.size
}

const chapterMetrics = loadWebChapterMetrics()
const chronologyItems = expandChronology(chapterMetrics)
const chapterItems = chronologyItems.filter(item => item.type === 'chapter')
const baseCharacters = chapterItems.reduce((sum, chapter) => sum + chapter.characterCount, 0)
const { readings } = generateReadings(chronologyItems, baseCharacters)
appendReadingRhythmPsalms(readings, chapterMetrics)
// Place the optional context after partitioning so existing reading days stay stable.
const firstNewTestamentDay = readings.find(reading => reading.periods.includes('new_testament'))
firstNewTestamentDay.items.unshift(toNoteReadingItem(betweenTestaments))
firstNewTestamentDay.sources = [...new Set([...firstNewTestamentDay.sources, ...betweenTestaments.sources])]
const totalChapters = validateReadingChapterCoverage(readings)
const totalWords = readings.reduce((sum, reading) => sum + reading.wordCount, 0)
const totalCharacters = readings.reduce((sum, reading) => sum + reading.characterCount, 0)
const characterBounds = summarizeCharacterBounds(readings, totalCharacters)

const output = {
  id: 'chronological-bible',
  title: 'Chronological Bible in 365 Days',
  description: 'A full-Bible plan arranged by broad biblical chronology: the Old Testament with Psalms and Prophets placed near their historical settings where possible, then the New Testament book by book in the order the books were likely written. Undated Psalms are sprinkled into dense reading sections as reading-rhythm pauses, but the plan is not claiming they were written at those moments.',
  attribution: 'Original generated plan for Heritage Study Bible. Built from public-domain-era chronology sources, a published summary of New Testament dates, and archived WEB character counts; not copied from a modern 365-day schedule.',
  licenseNote: 'The plan data is an original reference compilation generated by this project. Bible translation text remains separately licensed by translation module.',
  generatorVersion,
  revision: planRevision,
  methodology: [
    'Build an ordered chapter sequence from independent chronology sections.',
    'Align historical narrative and retrospective books with the time period they describe, while noting when the placement is traditional rather than explicit.',
    'During the monarchy, use Kings as the controlling reign-and-event sequence and Chronicles as its parallel Judah-and-temple frame; read those historical anchors before corresponding prophetic narratives when whole-chapter granularity permits, and use explicit cross-references when a single historical chapter spans too many eras to move cleanly.',
    'Align prophetic and other prospective books primarily by the prophet\'s ministry or likely writing setting, not by the later events being prophesied.',
    'When prophetic books give internal chapter-level date markers, split them at whole-chapter boundaries and keep undated adjacent material near the nearest anchored block.',
    'For long prophetic books whose internal order is mixed, prefer readable era bands over a brittle chapter-by-chapter reshuffle, and explain the compromise in a plan note.',
    'When a prophetic book lacks an explicit date, label the placement as inferred, tentative, or traditional instead of treating it like a fixed timestamp.',
    'Use plan notes to mark when a prophecy points forward to a later period or when a book-to-book connection is less obvious.',
    'Read each New Testament book whole, in the approximate order the books were written, opening with Matthew because the Gospels’ order is disputed. Give the dates followed in a table, and give each of Paul’s letters its setting in Acts in a short note, rather than interleaving the Gospels or splitting Acts around the letters.',
    'Give placement-focused editorial notes an event-first historical situation track with passage bars; attach concise dates only to defensible anchor events, mark converted calendar years as estimated, and keep fulfillment dates off the track.',
    'Validate that every Protestant-canon Bible chapter appears exactly once.',
    'Keep event-titled Psalms near their named historical settings, place author- or guild-titled Psalms near the broad setting their headings suggest, and use clearly labeled undated Psalms as reading-rhythm pauses in dense sections without forcing false precision.',
    'Use archived World English Bible character counts to balance daily readings; the generated metadata records whether the 20 percent target is feasible at whole-chapter granularity.',
    'Keep the app-facing plan at whole-chapter granularity because the current reader tracks plan progress by chapter.',
  ],
  sourceNotes,
  totalDays,
  totalChapters,
  totalWords,
  totalCharacters,
  characterBounds,
  characterCountSummary: summarizeReadings(readings, 'characterCount'),
  wordCountSummary: summarizeReadings(readings, 'wordCount'),
  readings,
}

const outPath = path.join(process.cwd(), 'public/data/reading-plans/chronological-bible.json')
fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`)

console.log(`Wrote ${outPath}`)
console.log(`Days: ${output.totalDays}, chapters: ${output.totalChapters}, characters: ${output.totalCharacters}`)
console.log(`Daily characters: ${output.characterCountSummary.min}-${output.characterCountSummary.max}, active bounds ${output.characterBounds.lower}-${output.characterBounds.upper}`)
console.log(`Character tolerance target met: ${output.characterBounds.targetMet}`)
console.log(`Sample day 1: ${output.readings[0].passages.join(', ')}`)
console.log(`Sample day 365: ${output.readings[364].passages.join(', ')}`)
