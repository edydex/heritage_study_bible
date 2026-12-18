# Original languages in parallel reading

Choose **Original languages** in the Parallel Bible selector. The reader names the actual source witness: **Leningrad Codex (UXLC 2.6) · Open Scriptures Hebrew Bible** for Hebrew and Aramaic, and **Nestle 1904** (the default) or the **Textus Receptus (Scrivener 1894)** for the Greek New Testament; see [Textus Receptus](#textus-receptus). These are named textual editions, not a claim to possess the authors' lost physical manuscripts. The Septuagint is an ancient Greek translation of the Old Testament and can be a separate named option later.

The NT package contains 27 books, 260 chapters and 7,943 verse records. The OT package contains all 39 books and 23,144 mapped verse records, with Hebrew/Aramaic language labels from OSHB morphology and right-to-left display. The exact written reading remains in the verse; traditional read-aloud alternatives (**qere**) appear separately, never concatenated as though both were spoken text. Pointing and cantillation are preserved without Unicode normalization; morphological slashes are display separators and are removed.

## Hebrew and Aramaic source

The displayed text uses the [Unicode/XML Leningrad Codex (UXLC 2.6)](https://tanach.us/) corrections on the word IDs, lemmas, and morphology of [Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb/tree/3d15126fb1ef74867fc1434be1942e837932691f/wlc), pinned at `3d15126fb1ef74867fc1434be1942e837932691f`. UXLC biblical Hebrew text: may be copied without restriction (tanach.us); OSHB metadata: CC BY 4.0.

Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb. Our adaptation removes morphology slashes, applies written-text corrections while retaining OSHB word identities, separates reading notes, labels languages, and maps references for BSB comparison. See [Hebrew text corrections](./HEBREW-UXLC.md) for the edition and correction process. The OSHB license is in `scripts/original-languages/OSHB-LICENSE.md`.

In parallel mode, witness markers open the Hebrew reading details and their
source and licence credits. A preferred alternate reading can be switched
back to the Masoretic wording for that passage. Greek quotations display in
Greek beside the Hebrew. BSB markers open the publisher's public-domain
footnotes. See the [Hebrew variant proposal](./hebrew-variants/PROPOSAL.md) for
the witnesses and scoring rules.

The generator validates the pinned, unmodified source and records every source-file hash. It accounts for all **305,507 written source words** exactly once across mapped verses and separate headings. The 269 verse records containing Aramaic include mixed Hebrew/Aramaic boundaries, such as Daniel 2:4 and Genesis 31:47. Mixed verses retain both labels.

OSHB's VerseMap supplies the source-to-KJV mappings. The reader accounts for BSB's different partial boundaries. Full merge cases are 1 Samuel 20:42, 1 Kings 22:43, 1 Chronicles 12:4 and Numbers 26:1. BSB keeps the full source boundaries at 1 Kings 18:33–34, 20:2–3 and 22:21–22. Isaiah 63:19 / 64:1 splits before source word `23sJ1` (לוּא); Psalm 13:5–6 splits before אָשִׁירָה. Source references remain visible. Hebrew title verses in 63 Psalms are displayed separately, not folded into English verse 1. Where a title and body share one source verse, the witness's complete verse is preserved.

**Nehemiah 7:68 is absent from the installed Leningrad Codex text.** The parallel shows that absence; it does not copy Hebrew from Ezra or invent a replacement. Other source verses are checked against the app's BSB chapter/verse reference set. This reference mapping supports comparison, not word-level Hebrew-to-English equivalence. Primary editions marked with Western numbering (including SYNO-W) use the same mapped references. UKRK, UHT and the original text use independent columns in chapters with unchecked numbering. The reader shows both sets of references and lets you study Greek, Hebrew, and Aramaic words directly. Checked Ukrainian chapters keep their existing parallel word links.

OT books load individually when opened, so enabling Genesis does not fetch the entire Hebrew Bible. Failed source loading leaves the primary text readable and does not substitute Greek. The APK bundles the static source files for offline use.

To reproduce the corrected text from the pinned OSHB clone and committed correction table:

```sh
python3 scripts/generateHebrewOriginal.py --oshb /path/to/morphhb
npx vitest run src/data/hebrewOriginal.test.js
```

## Greek New Testament word links and occurrences

The Greek comparison always uses Nestle 1904, not the underlying Greek text of every translation. The translation selector and Word Study identify the NT textual tradition: BSB (critical-text tradition), KJV (Textus Receptus), LSV ([publisher's preface](https://www.lsvbible.com/the-preface-to-the-literal-standard-version): TR and Majority Text, with occasional other readings), SYNO-W, UKRK and UHT (TR readings evidenced in the installed texts; their precise Greek source editions are unconfirmed). See Matthew 6:13, Acts 8:37, 1 John 5:7, Revelation 8:7 and 22:19 for examples. These are context labels, not a claim that either edition agrees with every reading of a named Greek corpus. The N1904 word anchors remain unchanged.

With BSB, LSV, KJV or reviewed Russian Synodal and Ukrainian Kulish/Pulyui passages compared with Original languages or with each other, the Greek New Testament offers
**Word links**. Each distinct checked correspondence has its own tint within a
verse, plus a shared background texture: diagonal strokes, dots, horizontal or
vertical lines, crosshatching, grids or rings. Nearby matches favor different
colors and textures using the actual ordering in both translated columns and
the original. Words translated together share the same combination, including
counterparts at another verse reference. Uncertain words remain uncolored.
**Settings → B&W** retains the six monochrome underline patterns. Light and dark
fills preserve text contrast, and saved text highlights keep their own colors.
Tap a word to emphasize its counterpart in both columns. **Study word**, a hold
(450 ms), or **Shift+Enter** opens occurrences while retaining the selection.
Moving a finger cancels a pending hold so scrolling is not mistaken for a word
action. The release click from a completed hold cannot immediately dismiss its
new study dialog. A reading note explains documented witness or grammar differences.
If links are still loading, the reader keeps the tapped or held word and shows
the loading state. Its match and requested study resolve when the links arrive.
**Clear word match** also cancels a study requested during loading.

UKRK is the Ukrainian edition credited to Kulish, Nechui-Levytsky and Pulyui
and catalogued as 1905 by [eBible.org](https://ebible.org/find/details.php?id=ukr1871),
shown with its published spelling and verse numbers. UHT (Ukrainian Heritage
Translation) starts from the same text and lists each change on its translation
page (`src/data/uhtRevisions.js`). Revision 1 displays consonant-adjacent `ї` as `і`:
the [Zhelekhivka spelling convention](https://esu.com.ua/article-18996) used this
letter for the vowel `і` after soft consonants. The display keeps `ї` where it
represents `йі`, including after vowels and apostrophes. Until December 2026 this
reading was listed as UKRK-R. UHT reads UKRK's installed file, verse numbering,
word links, layout and annotation offsets (`textSourceId` in
`src/utils/translationDisplay.js`); a revision that changes words needs its own
links for those verses. Greek comparison is available in chapters with
checked Ukrainian verse references. Select a word to follow an exact link across
verse numbers. Word Study shows Ukrainian context where the source reference has
a checked counterpart.

The eBible Ukrainian USFM has paragraph markers at chapter starts only. The
1912 Vienna printing begins each numbered verse on a new line in the sampled
chapters. UKRK and UHT use editorial reading breaks from the published Berean
Standard Bible paragraph, section, and stanza layout across all 66 books.
The layout generator transfers breaks at existing Ukrainian verse starts and
uses reviewed reference windows where the numbering differs. The reader labels
the resulting marks as editorial. [Berean publisher USFM](https://bereanbible.com/bsb_usfm.zip)

The Psalm reader displays leading titles from the bundled Ukrainian and Russian
sources in verse 0. The [Ukrainian Psalm 51](https://ebible.org/ukr1871/PSA051.htm)
source has the title and prayer together in verse 1. The
[Russian Synodal Psalm 50](https://ebible.org/russyn/PSA050.htm) source gives
the title verses 1–2, which become verse 0 in Western Psalm 51. In Ukrainian
Psalm 60 the two title rows also move to verse 0. Parallel comparison matches
its body verses 3–14 with Western verses 1–12 and displays both editions'
references. Russian Psalm 87 displays its combined first body row as 1–2.
In Western Psalms 116 and 147, an internal “Аллилуия” remains where its native
section begins. The imported text files retain the exact source wording and
numbering. The exact title in the bundled edition determines whether it has a
verse 0.

For verse-boundary differences, **Show Original / BSB / LSV / KJV / SYNO-W** identifies the
actual matching reference rather than forcing a same-number pairing. Greek words use the source's
actual lemma metadata, including inflected forms throughout all 27 NT books.
Translated phrases with an installed correspondence look up those same Greek
lemmas. Multiple source lemmas remain separate choices. Hebrew and Aramaic
source words now use the pinned OSHB lexical identifiers across the entire OT,
including inflected and attached-prefix forms. Other English words use explicitly
labeled matching word forms. For an unlinked English word, **Study original words
in this verse** opens the complete source verse and lets the reader choose a source
word; it does not guess which source word translates the selected English word.
Tap a result to navigate to that verse.

Each original-language occurrence includes the full selected translated verse
(**BSB**, **LSV**, **KJV**, or **Russian Synodal**, with BSB as fallback). For
checked Greek correspondences, it also says **BSB · “translated phrase”** and
highlights the actual translated wording and the matching Greek form. The same
lemma can appear as “servant,” “slaves,” or “in slavery” in different contexts;
these are the publisher's row correspondences, not generated glosses or a
Strong-number guess. Repeated occurrences in one verse retain separate marks.
Unmapped words, differing editions and Hebrew/Aramaic results show the whole translated
verse with an explicit notice that an exact word match is unavailable. Other
translations' word-form searches remain labeled as such; this change does not
invent Russian/Ukrainian word alignments.

### Romans and Colossians grammar pilot

**Word form here** describes the selected Greek occurrence, reached directly
from Original or through a checked **LSV**, **BSB**, **KJV** or **Russian Synodal** word link. It shows
the actual form, dictionary form (lemma), part of speech and applicable tense /
aspect, voice, mood, person, number, case and gender. A compact grid has three
columns on wider screens and two on phones. Hover, focus or tap a term for its
short explanation in **English** or **Russian**; Escape dismisses an open explanation
before closing Word Study, including when help was opened only by hovering.
The explanation language is remembered.
Grammar belongs to that exact occurrence, rather than every occurrence of its lemma.
Device volume scrolling follows the open Word Study dialog. At its end, repeated
down presses cannot advance the Bible chapter behind it; closing the dialog
restores Bible scrolling.

The pilot preserves all **8,675 source tokens** in Romans and Colossians, including
**71 occurrences with different functional and form-oriented tags**. Both analyses
remain visible in source details; they are annotations of the same printed word,
not different textual witnesses. Unknown code parts are never guessed. The
optional Strong TVM suffix is not used because the source says it is not
synchronized with its morphology.

These are published per-occurrence tags with shared definitions of the grammar
terms. For example, the aorist definition describes an event viewed as a whole
and explains what the tag itself establishes. Word Study provides forms,
dictionary resources, grammar, occurrences and translation correspondence;
passage interpretation belongs in Commentary. There are no passage-specific
interpretive notes or explanations generated on tap in this pilot. A lemma is a
dictionary form, not an assertion about a word's historical root or its meaning
in every passage.

**Common translation** beside the dictionary form is a brief sourced English
gloss from STEPBible TBESG. The match requires the actual Greek headword and
Strong identity; shared numbering alone cannot join different dictionary words.
Multiple source glosses remain general alternatives, and unavailable matches
are not guessed. Russian grammar labels explicitly identify the gloss as English.
Source credit, license and the filtering notice appear in the source details.
See [the glossary source and rebuild notes](../scripts/original-languages/GREEK-BRIEF-GLOSSES.md).

For **Russian Synodal**, reviewed links open the actual Greek form directly and
highlight matching Russian occurrence wording. Unlinked words retain an explicit
original-word chooser. Russian NT matching is now in progress, beginning with
Romans and Colossians; see [sources, coverage and rebuild notes](SYNO-W-WORD-LINKS.md).
Ukrainian word alignment remains outside this pilot. User/pastor
review precedes grammar expansion beyond these two books; the NT mapping goal's
review boundary before OT work remains in place.

Rebuild the separate pilot artifact from the same pinned CSV as the concordance:

```sh
python3 scripts/original-languages/build-greek-morphology-pilot.py /path/to/Nestle1904/morph/Nestle1904.csv
npx vitest run src/services/greekMorphology.test.js src/services/wordStudyRussianContext.test.js
npx playwright test e2e/word-grammar-pilot.spec.js
```

Source code descriptions are retained under
`scripts/original-languages/morphology-sources/` with checksums in the generated
artifact. See [the source tagging guide](https://github.com/biblicalhumanities/Nestle1904/blob/713f28a3b7d4d66132f5aa809fa223fe79762e5d/morph/parsing.txt)
and [Mounce's discussion of the aorist and context](https://www.billmounce.com/newtestamentgreek1/exegetical-insight-chapter-23).

### Old Testament lemma concordance

`hebrew-concordance.json` indexes all **305,507 written source words** in all 39
books, including the 63 separately displayed Psalm headings. Its **9,521 distinct
language-specific lemma identities** preserve OSHB's homograph suffixes and
Hebrew/Aramaic distinctions. Strong's numbers use the **H** prefix; OSHB's more
specific identifiers remain visible. Attached grammatical prefix codes are omitted
when a lexical identifier exists; standalone prefix-only words retain their source
codes. These are source identifiers and occurrence matches, not invented dictionary
definitions or English word alignments.

The generator uses the same pinned, unmodified OSHB XML and reference mapping as
the reader. It checks every source word exactly once. The index keeps the exact
displayed pointing, cantillation, maqqef, written readings and source references.
Traditional qere alternatives remain separate and are not indexed as though both
written and read forms were separate written words. Nehemiah 7:68 remains absent
from this witness. Unit checks compare every indexed verse/heading and word range
against the installed source, including the reviewed verse splits and merges.
The index loads only when an OT source lemma is opened and is bundled for offline
Android use. Regenerate it with `generateHebrewOriginal.py` above.

Mappings load by book for the visible results (40 verses at a time), reuse the
parallel reader's cache and are bundled in Android. Loading failure keeps source
verses available and offers **Retry translations**. Turning off link colors or
patterns does not disable the underlying Greek lemma lookup.

No verse notes are displayed or opened by ordinary parallel taps.
Turning off correspondence colors/patterns retains word lookup. Multi-verse
selection temporarily pauses word interactions. Saved annotations are unchanged.

The generated Greek concordance has 137,779 source-word records and 5,402 distinct
lemma labels. The generator checks every word range against the exact installed
verse text and pins the same morphology file SHA-256 as the reader. Three exact
occurrence corrections in `greek-nt-metadata-errata.json` distinguish the place
name Assos (Acts 20:13–14) and the possessive pronoun in John 11:32 from lookalike
adverbs. The generated concordance retains their original annotations, corrected
annotations, reasons and primary-source citations. Raw Greek text and its source
checksum remain unchanged; unrelated lemma indexes remain stable:

```sh
python3 scripts/original-languages/build-concordance.py /path/to/Nestle1904/morph/Nestle1904.csv
npx vitest run src/services/wordStudy.test.js
```

The links come from the [publisher’s BSB translation tables](https://berean.bible/downloads.htm),
not generated translations or a Strong-number lookup. A source word may
correspond to several English words, including translator-supplied syntax.
Patterns show the publisher’s correspondence, not an assertion of one-to-one
lexical equivalence.

The importer transfers only token correspondences present in every optimal exact
sequence alignment across the publisher and installed editions. A changed verse
can retain its unambiguous phrases; ambiguous repeated words remain unlinked.
Every publisher English phrase must survive whole and contiguous. Greek matching
ignores accents, punctuation and case, with two reviewed spelling pairs:
Δαυεὶδ/Δαυὶδ and συνπαρακληθῆναι/συμπαρακληθῆναι. Accepted semantic corrections
then replace misleading publisher edges, including the three Mark 4 cases where
accent removal had confused the preposition ἐν with the numeral ἕν.

The per-book manifests record current counts, source hashes and artifact hashes.
Runtime checks require exact displayed texts and valid source/target ranges.
Tests check every shipped mapping against both editions, alongside contextual,
repeated-word and independently reviewed correction examples. Mechanical checks
and publisher provenance do not establish human review of every interpretation.
Changing BSB text or the Greek source requires regeneration and review.

## Old Testament BSB word links (draft)

With **BSB** beside **Original languages** in an Old Testament book, Hebrew and
Aramaic words share colors with their BSB phrases, as in the New Testament. The
box above the chapter says: “Word links for the Old Testament come from
Berean’s translation tables and are not yet reviewed.” Unreviewed chapters keep
the `publisher-table-draft` groups, some marked `+folded` or `+connective`
(below); a chapter registered after assistant review replaces them, and its box
says the links are reviewed (see the end of this section).

`scripts/original-languages/build-bsb-ot-links.py` reads the publisher table
([bsb_tables.tsv](https://bereanbible.com/bsb_tables.tsv), public domain under
[Berean’s terms](https://berean.bible/terms.htm), SHA-256
`aa2a9a0f004d015738cd1839c7c56c3be2549e0d4f4537090c2017268c223c60`) and writes
`public/data/original-languages/bsb-ot-word-links/`. For each verse it:

- aligns the table's Hebrew rows (Hebrew order) with the installed words, split
  at spaces and after maqqef (דְּבַר־יְהוָ֔ה is two words). Only consonants are
  compared, because the installed text carries UXLC corrections. A pair must be
  in every longest common subsequence and have one possible counterpart. Two
  table habits are then resolved when exactly one explanation fits: a paragraph
  letter (ס or פ) written after a word, and words joined or split differently
  (אַחֲרֵי כֵ֔ן / אַחֲרֵיכֵ֔ן). Each such verse is listed under `hebrewDifferences`;
- links a row only when its whole English phrase appears contiguously in the
  installed BSB verse. Rows the table leaves untranslated (`-`) stay uncolored;
- joins a word the table folds into a neighbouring phrase (`. . .`, `vvv`) to
  that phrase's group only where the carrier is plain: `vvv` with its next row
  when that is also its Hebrew neighbour; a repeated word (בֵּין … וּבֵין →
  “from”); a negative or number word with the one neighbour whose phrase holds
  a negative or a number. These groups are marked `+folded`;
- moves English that renders a ו (an opening And/Then/So/Now/But/When/After,
  or however/nevertheless/furthermore/meanwhile) from a word without a
  conjunction to the ו word that opens its clause: the nearest ו word before
  it in Hebrew order, whose own English shows no conjunction and sits in the
  same English clause (Jonah 1:1 וַיְהִי → “Now … came”). An untranslated ו word
  right before it may take an “and” (Jonah 1:9). These groups are marked
  `+connective`, and every case, moved or skipped, is listed in
  `docs/word-links/claude-review-notes/ot-bsb-connectives.tsv`;
- applies the pilot's placement rules (README-ot rules 14–18), each logged in
  `docs/word-links/claude-review-notes/ot-bsb-repairs.tsv`: English the table
  brackets, and a copula on a word that is no verb, become unlinked supplied
  words (`+supplied`); a prefix's or possessive suffix's English at the start
  of a phrase moves to the Hebrew neighbour that carries it (“her two sons”,
  `+prefix`); a wish's “May” or “Let” moves to the verb next to it (`+wish`);
  and a two-word name joins one group (בֵּית לֶחֶם, `+name`). Each rule has
  guards found by checking samples by hand;
- aligns Psalm titles but never links them: the installed BSB verse 1 has no title;
- leaves unlinked the Masoretic words of reviewed variant places
  (`hebrew-variants.json`) where the BSB prints another witness, and for an
  addition the anchor word and a neighbour whose phrase carries the bracketed
  addition. The manifest lists these places.

The reader also drops links into Masoretic words hidden behind a preferred
variant reading; they return with **Show: Masoretic text**. A linked BSB word
opens its Hebrew lemma in Word Study. Book files load only when opened.

The files are compact: a group omits its id, its same-verse `sourceAnchors` and
the default method; the reader's loader restores them. Chapters are reviewed with
`scripts/original-languages/ot-review.py` (totext, fromtext, register) under the
rules and workflow in
[claude-review-notes/README-ot.md](word-links/claude-review-notes/README-ot.md).
A registered chapter (`bsb-ot-review-status.json`, files in `reviewed-bsb-ot/`)
replaces the draft for that chapter, and the box then says its links are
reviewed. `build-bsb-ot-links.py --apply-reviews` re-applies the registered
reviews without the table; the full build applies them too.

Of 269,709 table phrases, 267,991 are linked (99.4%), and 271,921 of 305,137
Hebrew words: 2,956 folded words are linked and 15,040 are not. 6,018
connectives moved and 2,310 were skipped; 4,848 bracketed and 3,384 copula
repairs leave supplied English unlinked; 1,732 prefix or suffix words, 267
wishes and 55 two-word names were repaired. 22,167 of 23,145 BSB
verses are fully linked, 975 partly; Ezra 10:38, Nehemiah 7:68 (absent from the
witness) and Ezekiel 40:8 have none. 11 of 305,137 installed words have no table
counterpart: the five UXLC consonant corrections, a fuller spelling in the table
(Exodus 36:21), a qere given for the written form (Ezekiel 4:6), and two written
(ketiv) words the table orders or counts differently (Psalm 21:1, Jeremiah 51:3).
Most unlinked phrases come from wording or verse-division differences between
the installed BSB and the table's edition, such as installed “an offering made by
fire” where the table has “a food offering”.

```sh
python3 -I scripts/original-languages/build-bsb-ot-links.py /path/to/bsb_tables.tsv
python3 -m unittest scripts/original-languages/test_bsb_ot_links.py
node --test tests/ot-word-links.test.mjs
npx vitest run src/services/otWordLinks.test.js src/components/ParallelBibleChapter.otWordLinks.test.jsx
npx playwright test e2e/ot-bsb-word-links.spec.js
```

## Textus Receptus

For the New Testament, **Greek text: Nestle 1904 · Textus Receptus (Scrivener 1894)**
chooses the Greek shown in the Original column. The same choice appears under
**New Testament Greek text** in the Parallel Bible selector. Nestle 1904 stays
the default. The choice is remembered on the device (`heritage-greek-nt-source`
in local storage; without storage it lasts until reload). Old Testament books
always show the Hebrew and Aramaic text.

**Edition.** Scrivener's 1894 Textus Receptus, taken from Maurice A. Robinson's
tagged Textus Receptus: [byztxt/greektext-textus-receptus](https://github.com/byztxt/greektext-textus-receptus/tree/33af6e9361f8db0afd353714d05c75f44e5555b9/parsed),
commit `33af6e9361f8db0afd353714d05c75f44e5555b9`. Licence: public domain
(“Public Domain. Copy freely.”). Credit: Frederick H. A. Scrivener; Maurice A.
Robinson (text, Strong's numbers and parsing); Ulrik Sandborg-Petersen (maintainer).
At each of the source's **261** `| A | B |` variant places, A is Stephanus 1550 and
B is Scrivener 1894 (the repository README identifies them by comparison with the
printed editions); the build takes B everywhere. Strong's numbers after the
second bar apply to both readings. Stephanus's book subscriptions occur only in
A and are omitted; alternate verse numbers in parentheses are dropped. The
generator pins a SHA-256 over all 27 source files and refuses a different source.

**Verses.** 27 books, 260 chapters, **7,957 verses**, 140,658 words. The
source's verse numbers are exactly the app's English New Testament references
(the KJV's), so the TR lines up with BSB, KJV and LSV rows by number. Compared
with Nestle 1904's 7,943 records, the TR has 17 verses Nestle 1904 lacks:
Matthew 17:21, 18:11, 23:14; Mark 7:16, 9:44, 9:46, 11:26, 15:28; Luke 17:36,
23:17; Acts 8:37, 15:34, 19:41, 24:7, 28:29; Romans 16:24; 2 Corinthians 13:14.
Three Nestle 1904 references have no TR counterpart: Mark 16:99 (the shorter
ending), 3 John 1:15 (in TR 1:14) and Revelation 12:18 (TR 13:1 begins
“and I stood”). In 2 Corinthians 13, Nestle 1904's verses 12–13 are the English
12–14; in Acts 19 Nestle 1904 includes verse 41 in verse 40. 1 John 5:7 has the
Johannine Comma.

**Accents.** Robinson's text is unaccented and has no punctuation. Accents,
breathings and capitals are borrowed from the Nestle 1904 spelling of the same
word: first the same unaccented form (case and accents ignored) with the same
Strong's number in the same Nestle 1904 verse, aligning the two verses in word
order so a repeated word takes its own counterpart's spelling; otherwise a table
built from all of Nestle 1904 (unaccented form + Strong's number → spelling),
used only when that spelling is unique. Accent changes that depend only on the
word's place in a sentence do not count as another spelling: grave for acute, a
capital, an acute added to the final syllable before an enclitic (εἶπέν μοι);
the most frequent of them is used. Nestle 1904's capitalised inscriptions are
left out of the table. A capital that only opens a Nestle 1904 paragraph (Καὶ,
Ἐν) is kept where the TR word follows the same word as in Nestle 1904 or both
open the verse, and is lower case elsewhere. A grave on a verse's last word
becomes acute. No punctuation is added, but Nestle 1904's elision mark (’) is
part of the spelling and is kept (“πάντα δι’ αὐτοῦ”, John 1:3); an unmatched
elided preposition or particle (δι, ἀλλ, κατ, μεθ, οὐδ and the like) takes the
same mark. An unmatched name stays unaccented but is capitalised: Robinson tags
it N-PRI, or its Strong's number has a capitalised Nestle 1904 lemma.

| Accent source | Words |
|---|---:|
| Same verse of Nestle 1904 | 132,696 |
| Whole Nestle 1904 table | 5,860 (2,414 with one spelling; 3,446 with positional variants) |
| No match, left unaccented | 2,102 (1.5%), of which 546 names capitalised |
| Elision mark kept from Nestle 1904 | 1,339 |
| Elision mark added to an unmatched word | 1 (χρησθ’, 1 Corinthians 15:33) |

Unaccented words are mostly names Nestle 1904 spells differently (Δαβιδ /
Δαυείδ, Ιωαννης / Ἰωάνης, Πιλατος / Πειλᾶτος, Μωσεως / Μωϋσέως), words Nestle 1904
lacks (βηθαβαρα, μηποτε where it prints μή ποτε) and forms whose accent the table
cannot decide (εἶπον or εἰπόν, ἐστιν or ἐστίν or ἔστιν, γῆ or γῇ). Βηθαβαρα stays
lower case: Robinson tags it as a declined noun and Nestle 1904 has no lemma for it.

**Word Study.** `greek-concordance-tr.json` has the shape of
`greek-concordance.json`: per verse, `[start, end, lemmaIndex]` spans into the TR
text. Lemma indexes point into the same lemma list (indexes 0–5,401 are Nestle
1904's own): a word takes the lemma of its matched Nestle 1904 word, otherwise
the most frequent Nestle 1904 lemma with that unaccented form and Strong's
number, otherwise the most frequent lemma with that Strong's number. Every TR
word has a Strong's number; 140,543 spans use Nestle 1904 lemmas and 131 spans
use 75 Strong's numbers Nestle 1904 lacks, appended as entries labelled by the
number (for example `G3379`, μήποτε). A word with two Strong's numbers (a
compound such as ἄραγε) has a span for each. Robinson's parsing codes are not
kept: the Word Study grammar panel is a Nestle 1904 pilot.

**Reader.** With the TR chosen, the column's source line reads “Textus Receptus
(Scrivener 1894) · Maurice A. Robinson. Public domain. Accents supplied from
Nestle 1904 forms.” Word links are not shown, because the reviewed links point
at Nestle 1904 words; the panel says “Word links are not available for the
Textus Receptus yet.” Tapping a TR word and choosing **Study word** (or holding
it) opens its lemma and every TR occurrence, each with the chosen translation's
verse in full. **Study original words in this verse** from an English word
offers the TR verse.

Rebuild and check:

```sh
python3 -I scripts/original-languages/build-greek-tr.py /path/to/greektext-textus-receptus
GREEK_TR_SOURCE=/path/to/greektext-textus-receptus python3 -m unittest discover -s scripts/original-languages -p 'test_greek_tr.py'
npx vitest run src/data/textusReceptus.test.jsx
npx playwright test e2e/textus-receptus.spec.js
```

The generated files are `public/data/original-languages/greek-nt-tr.json`
(1.89 MB; 419 KB gzip) and `greek-concordance-tr.json` (1.98 MB; 542 KB gzip).
They load only when the TR is chosen.

## Sources and licensing

- [Nestle 1904 morphology dataset](https://github.com/biblicalhumanities/Nestle1904/tree/713f28a3b7d4d66132f5aa809fa223fe79762e5d/morph),
  commit `713f28a3b7d4d66132f5aa809fa223fe79762e5d`. The base text is public
  domain; this morphology dataset is dedicated under CC0. Credit: Eberhard
  Nestle; Diego Renato dos Santos; Ulrik Sandborg-Petersen; Maurice A. Robinson;
  Biblical Humanities. Only its `morph/Nestle1904.csv` is used, not the separately
  licensed XML markup or glosses. This pins the repository’s edition, rather
  than implying it is the latest transcription on the author’s website.
- [BSB translation tables](https://bereanbible.com/bsb_tables.tsv).
  [Berean’s public-domain terms](https://berean.bible/terms.htm) apply to the
  published tables/text. The generated artifact records the source download’s
  SHA-256 and the exact bundled BSB file hash.
- [Diego Santos’s source description](https://sites.google.com/site/nestle1904/).
- [Robinson's tagged Textus Receptus](https://github.com/byztxt/greektext-textus-receptus/tree/33af6e9361f8db0afd353714d05c75f44e5555b9),
  commit `33af6e9361f8db0afd353714d05c75f44e5555b9`, public domain. The
  Scrivener 1894 reading at every variant; see [Textus Receptus](#textus-receptus).

The data files contain source/rights metadata and cryptographic hashes. They
are fetched only when the parallel is opened; no source text is sent to an AI
service. The website’s existing data cache can retain them after use, and the
Android build bundles the static data.

## Word Study: “Translated in … as”

Word Study shows how the translation chosen under **Verse wording** renders the
studied Greek or Hebrew/Aramaic lemma, most frequent first, with a bar for each
rendering's share of all occurrences. Tapping a rendering filters the verse list
to the verses that translate the lemma that way and lists the exact phrases
counted under it. Two further rows count occurrences a checked verse leaves
without a word of their own (“No separate word”) and occurrences in verses
without checked links (“Not linked yet”). Counts exist for every translation with
word links: Nestle 1904 to BSB, LSV, KJV, SYNO-W, UKRK/UHT and BES; OSHB to BSB,
SYNO-W, UKRK/UHT and BES. The Textus Receptus has no links, so no counts.

Each occurrence is matched with the same function that highlights Word Study
verses (`occurrenceWordAnchors`), so a count and the verses it filters to agree.
A linked phrase is counted under a shorter rendering only when the words removed
are small grammatical words at its edges (articles, conjunctions, prepositions,
possessives and personal pronouns, listed per language in
`src/utils/renderingForms.js`) and the shorter rendering also occurs on its own
for the same lemma. A Hebrew prefix or suffix (“in”, “and”, “His”) or a Greek
case (“of God”) is folded in this way; “in regard to” stays whole because
“regard to” never occurs alone. Russian and Ukrainian case forms are listed
separately. UHT shows UKRK's counts in UHT spelling.

The counts are built ahead of time into
`public/data/original-languages/renderings/<translation>-<nt|ot>/NN.json`
(64 files per edition, by lemma id) with the verses as indexes into the
concordance's verse order. `renderings/index.json` records the hash of every
input file; `src/services/wordRenderings.test.js` fails when a word-link file, a
translation text or a concordance changes until the counts are rebuilt:

```sh
node scripts/word-study/build-renderings.mjs          # all editions, about 20 s
node scripts/word-study/build-renderings.mjs BSB KJV  # some of them
```

The Old Testament verse list in Word Study now highlights linked words for
BSB, SYNO-W and UKRK/UHT as well as BES; UKRK/UHT are offered beside the Hebrew
through their checked references.

## Rebuild

Download the pinned repository and the publisher TSV. Then, from this repo:

```sh
python3 scripts/generateOriginalLanguages.py \
  --nestle /path/to/Nestle1904/morph/Nestle1904.csv \
  --berean /path/to/bsb_tables.tsv --all-nt-links
python3 scripts/original-languages/build-concordance.py /path/to/Nestle1904/morph/Nestle1904.csv
python3 scripts/original-languages/build-kjv-links.py --osis /path/to/kjv.osis.xml
python3 scripts/original-languages/build-lsv-links.py
python3 scripts/original-languages/audit-nt-word-links.py --output /tmp/nt-word-accounting.json
npx vitest run src/data/originalLanguages.test.js src/services/wordStudyTranslations.test.js src/components/WordLinks.test.jsx src/components/VerseText.test.jsx
npm run build
```

The Greek input hash must match the pinned source. A deliberate source upgrade
requires reviewing and updating the generator’s commit/hash, not merely passing
a different file. The generated files are in `public/data/original-languages`.

## Verification of the Hebrew/Aramaic increment

All 271 reader unit tests and 124 protocol tests passed. Chromium and Firefox
each passed five focused browser cases covering book/source switching, Hebrew
and Aramaic direction, Psalm headings, qere notes, missing Nehemiah 7:68, and
the visible BSB audio marker in phone parallel mode. The production web build
passed. The generator checks all written source-word identities and output
hashes; these checks do not establish word alignment with every translation.
Physical-phone and e-ink acceptance, deployment and a new APK remain separate.

## LSV correspondence reviews

LSV mappings are being completed chapter by chapter across all 27 New Testament
books. This work remains in progress; neither a linked-verse count nor a high
color percentage establishes complete or correct correspondence.

The reproducible base transfers exact shared BSB phrases, and preserves all
publisher correspondences when the complete displayed English word sequences
are identical. It does not guess synonyms or trust the defective eBible LSV
Strong tags. A broader lexical-scoring experiment was withheld after independent
samples found wrong articles, pronouns and repeated verbs; its proposals are not
part of the installed corpus.

`/scripts/original-languages/reviewed-lsv/` holds explicit verse reviews. Each
source token is either linked to exact English wording, accounted for at its
actual neighboring translated reference, or given a specific explanation for a
real witness difference or unexpressed grammatical word. Supplied English words
also have explicit explanations. Source and English phrase offsets are compiled
from the unchanged displayed corpora. Disjoint source and target segments remain
separate; intervening words are not swept into a highlight.

`lsv-review-status.json` admits a resource to the canonical build only after
mechanical validation and a separate assistant semantic review. Accepted source
files are hash-pinned; editing one requires renewing that review entry. New draft
chapters are excluded. This is assistant review, with the reader's review still
pending, rather than a claim of human scholarly certification. The generated
index records the current accepted resources and reviewed-entry count, including
source-only boundary records whose English counterpart is at another reference.
The compiler also uses the exact occurrence's article identity to reject a sole
Greek article linked to English `is`, `are`, `was` or `were`. Such an auxiliary
belongs with an actual predicate or needs a supplied-copula explanation. Complete
nominal constituents remain supported; this guard does not invent a substitute
verb or replace semantic review.

Case relations stay with their actual nominal or infinitival heads. For example,
Colossians 4:18 “by ... hand” selects the dative hand constituent, while “my”
retains its separate possessive anchor. Bounded corrections to accepted reviews
preserve the exact previous resource and a separate author-and-peer proof of
the changed groups; the registry then pins the reviewed replacement. Other
candidate constructions remain subject to individual review.

Word study retains every lemma in a checked phrase. For English content words,
the initial selection prefers the content head over a supporting Greek being
verb, article or other function word. In Colossians 2:8, clicking LSV “carrying”
opens the actual carrying participle, while “be” opens the actual future being
form. Original-language clicks continue to select their exact original word.
In negative-plus-verb phrases, English content words such as John 4:2's
“immersing” open the actual verb before the negative. Explicit negative words
such as “not,” “never,” “neither” and “without” retain their previous selection
order. Every original head remains available; this adjustment does not split
an inseparable phrase or change its source identities.

The source witness reference is an explicit part of an anchor. For example,
Philippians 1:16–17 is transposed between LSV and N1904; John and Romans also move
clauses across verse boundaries. The reader joins exact original token identities
across these references and shows the actual matching reference. It never changes
the named Greek source to agree with a translation. Source-lemma lookup retains
those original references, even from an English word in a different verse.

Acts 22:17–18 shares the one written accusative subject of its two coordinated
infinitives; the repeated English “I” keeps that actual 22:17 anchor. Acts 24:18
places the Asian Jews phrase before “found,” while N1904 prints those words at
24:19. Each linked word keeps its true 24:19 identity. The longer LSV passage in
24:6–8 has explicit witness notes, including the wholly absent Greek 24:7.

All 28 chapters of Acts now have full LSV author-and-peer correspondence
reviews. The double-bracketed LSV 28:29 remains explained as absent from N1904,
with no neighboring Greek borrowed to fill it. At 28:27, the second hearing
clause is printed in both Greek witnesses but omitted in the installed LSV and
its pinned publisher USFM; those actual source words remain explicitly
unpaired. These reviews preserve the named texts rather than silently editing
either witness.

All thirteen chapters of 2 Corinthians have full LSV author-and-peer reviews.
At 2:10, the two actual perfect forgiveness predicates retain their distinct
occurrences despite the English clause order. The final supplied forgiveness
resumption shares only its immediate real predicate. At 4:14, N1904's
with-Jesus relation differs from LSV's through-Jesus relation following printed
TR; the preposition stays explicitly unpaired while the actual Jesus name
retains its dative analysis. Differences in English expression do not change
the source tags. For example, 1:23's actual negative-temporal word is left
separate from LSV's “not ... yet”; the note distinguishes this translation
difference from a written N1904/TR variant.

The light/darkness question in 6:15 retains its original 6:14 identities. The two
equality nouns in English 8:14 remain distinct: its first is the genitive noun
from original 8:13, and its last is the local nominative noun. At 7:12, the
opposite personal roles in the installed English wording remain explicitly
unpaired; the pinned printed TR also differs from that English wording. At
9:10, the actual future predicates keep their source analyses under LSV's
"may ... supply and multiply ... increase" wording.

At 11:6, the actual active revealing participle remains separate from LSV's
different passive reading. At 12:9, the actual grace possessor is not duplicated
into the additional power and weakness possessors. The expanded chapter 13
review preserves its three previously accepted verse objects exactly, including
English 13:14's actual original 13:13 benediction reference.

Repeated words also retain their identities when clauses change order within a
verse. In 1 Corinthians 8:8, LSV puts the eating/being-in-advance condition before
the not-eating/being-behind condition; N1904 has the reverse order. The two actual
eating predicates, condition markers and negatives stay with their own clauses.
The unlike habit/conscience readings in 8:7 remain explicitly unpaired rather
than assigning the later conscience occurrence to both English words.

First Corinthians 11:24 keeps LSV's additional taking/eating and broken-body
wording explicitly unpaired where absent from the pinned witness. Its earlier
actual breaking predicate stays linked to “broke” and is not borrowed for the
added “broken.” In 13:3, the actual feeding/distributing verb supports the verbal
paraphrase, while the English recipient “others” remains explicitly supplied.

All 16 chapters of 1 Corinthians now have full LSV author-and-peer reviews.
The Greek body question in 15:35 is absent from both the installed LSV and its
pinned publisher USFM, so those original words remain studyable without an
invented English match. In 15:44, the three actual body nouns keep their separate
occurrences; LSV's fourth body noun remains explained as additional wording.

All twenty-two chapters of Revelation have accepted LSV reviews.
English 1:10's "saying" retains its original 1:11 participle. The received-from-
Father comparison at the end of English 2:27 keeps its actual original 2:28
identities; the unexpressed Father article stays an explained original word.
These reference differences do not move or retag the original text.
The two English "what" words in 3:3 retain their different actual Greek heads.
The having participle and later having finite in 4:8 retain separate occurrences
and their actual source forms. At 5:7, the local scroll noun added in the printed
TR reading remains explained as absent from N1904; the separately printed 5:8
scroll noun keeps its own occurrence.

At 6:11, “each one” retains its actual distributive word, without borrowing the
separate unexpressed recipient pronoun. At 7:1, N1904's singular demonstrative
and the printed TR/LSV plural expression remain an explained witness gap. The
continuous tribe list in 7:5–8 shares its real first sealing participle where
the translation repeats it, while the separately printed final Benjamin
participle keeps its own identity. At 8:7, the earth-burning clause absent from
LSV remains studyable in Original without borrowing the separate tree clause.
The eagle/messenger noun difference in 8:13 stays explicitly unpaired.

At the 12:18/13:1 chapter boundary, the sand and first sea keep their actual
original 12:18 references; the second sea retains its separate 13:1 occurrence.
The first-person English standing predicate stays unpaired against the actual
third-person original. In 13:10, the first English passive killing expression
does not borrow the separately printed passive infinitive later in the verse.
At 13:16, the changed giving predicate remains explained as unpaired while its
real recipient stays linked. The different guile/falsehood nouns in 14:5 keep
an explicit witness gap rather than an invented common source lemma.

The being-full participle in 15:7 keeps its actual stative head. In 16:3,
English “living” retains the actual life noun rather than importing a living
participle from the printed TR. The extra “another out of” frame in 16:7 remains
unpaired, while the actual altar noun and saying participle retain their forms.
The supplied plural English subject in 16:16 does not invent a source pronoun
or settle the actor from the singular Greek verb form.

The kings clause displayed in English 17:10 retains its actual 17:9 words,
including the second being occurrence. The final concessive present wording
in 17:8 stays separate from the actual coordinated future presence expression.
At 18:5, “reached up” retains the actual piling-to-height head, with the passive
source form and different TR head documented. The second “went away” and the
changed finding predicate in 18:14 remain explained gaps instead of borrowing
the first departure verb or inventing a second-person original.

The visible alternative in 19:17 keeps the actual banquet adjective attached
to the banquet, while the main English great-God modifier stays explained as
a different printed attachment. The repeated English banquet/God mentions
retain their single actual source identities. In 20:12, the second scroll
noun also supplies its immediate nominal resumption “that”; the different
throne/God reading remains unpaired.

English 21:4's continued God subject retains the actual 21:3 subject noun,
separate from the added final God title in English 21:3. At 21:6, the actual
plural perfect completion verb keeps its form under “is done,” while the
supplied singular “It” remains explicit. The spirits/holy difference in 22:6,
personal/demonstrative wording in 22:18, and tree/Scroll difference in 22:19
remain explained. Both real book nouns in 22:19 retain their own occurrences
and are not borrowed for the unlike middle Scroll wording.

All 27 New Testament books now have accepted LSV reviews. The full NT audit
accounts for all 137,779 Greek source words and 182,613 LSV words, with zero
unresolved words. Mapped words and explicitly explained unpaired words remain
separate categories; human reader verification is still pending.

Both Timothy letters have complete BSB and KJV author-and-separate-assistant
reviews across all ten chapters. Their 390 newly reviewed target records retain
the previously accepted BSB 1 Timothy 1:12 and 2 Timothy 1:3 entries exactly.
Repeated willing, qualification, instruction and personal-owner expressions
retain their actual earlier references. Shared source identities are declared
explicitly and distinguished from exclusively moved words. Supplied participants,
unprinted copulas and genuinely different witness clauses remain explained.
The installed KJV 2 Timothy 4:22 subscription is retained as English paratext;
it does not acquire Greek words absent from the pinned witness.

Galatians 1–2 now have full BSB and KJV author-and-separate-assistant reviews,
adding 89 reviewed target records and preserving the accepted BSB 1:23 entry
exactly. The co-crucifixion clause displayed in 2:20 retains its actual N1904
2:19 identities. The moved dative Christ remains separate from the local
nominative Christ; the repeated law nouns retain their distinct case roles.
Galatians 3–6 now also have full BSB and KJV author-and-peer reviews, completing the letter's word accounting. Hebrews 1–7 have the same full source review; later chapters remain in progress.

BSB Hebrews 4:13's “Nothing” opens the actual negative first while retaining
the creation noun and the complete phrase correspondence. In 4:2, BSB's active
share construction and the source's singular passive mixed participle retain
separate explanations where their participant roles differ; the KJV passive
wording keeps its actual source link. Original selections still study the
precise printed Greek word.

In Hebrews 7, explicit source preferences distinguish the first dictionary
choice within four unchanged joint phrases: KJV “therefore,” BSB “So,” BSB
“others,” and KJV “those.” The explanatory or inferential connector, or actual
personal article, opens first; the correlative particle remains available.
KJV “those” retains its actual Greek 7:20 occurrence while displayed at 7:21.

Fresh complete independent checks of LSV John 1–4 retain all original forms
and texts. Immediate Spirit and personal-all renderings have precise source
anchors. John 3's life noun and adjective, and Son noun and only-begotten
adjective, now have separate study links. The accusative infinitive subject
in 3:30 owns the English case phrase “[for] Him” without inventing a Greek
preposition. Notes retain actual adjective analyses and singular/plural witness
differences rather than retagging the original from English wording.
John 4 separates clear adjective/numeral/participle heads from their nouns,
including living/water, true/worshipers, own/country, seventh/hour and
whole/house. The bracketed “[for] Him” infinitive subject retains its actual
accusative pronoun. Notes distinguish the printed Greek future indicative
thirst form from the TR subjunctive and English wording, and keep the actual
compound coming verb separate from “here.” Existing witness gaps remain
explained.

John 5 now also has a fresh full source-author and distinct full-peer review.
The source's printed parenthetical 5:4 words remain present. The actual life
noun and its adjective have separate study links in 5:24 and 5:39; LSV's
“continuous” opens that printed adjective. In 5:15, “told” retains the actual
Greek saying verb while a note records the different printed TR reporting
verb. The original is not retagged or replaced from the translation.

Complete accounting does not establish the scope of a semantic review. The
retained-evidence inventory now covers all 260 LSV chapters: 51 have intact
original-author and distinct full-source-peer chains; four further chains have
secondary-artifact retention limits; eight fresh full-source peer reviews do not
establish the original author's historical scope. Another 144 retain substantive
full semantic-read receipts with incomplete source/analysis/primary/author scope;
six have author-only evidence, ten bounded reviews, and 37 mechanical or otherwise
unproven full-peer scope. These classify retained evidence, not mapping errors or
proof that a historical review never occurred. Fresh source reviews continue
alongside BSB, KJV and Russian Synodal work.

Fresh full author-and-distinct-peer source reviews now also cover LSV Romans 1
and Philippians 4. Romans 1:15 separates the readiness adjective from the
extent phrase and supplied copula wording. Philippians 4:2 separates “the”
from “same,” so each opens its actual article or pronoun. The remaining
refinements explain actual nominal, participial and finite forms without
retagging Greek from its English rendering. These two new review chains
supplement the historical inventory above rather than rewriting its evidence.

All four Philippians chapters have full BSB and KJV author-and-peer reviews.
KJV's 1:16 and 1:17
clauses retain their actual original 1:17 and 1:16 references, so the love clause
matches BSB 1:16 across the verse boundary. In 1:7, the notes distinguish the
translations' chosen "I have you" syntax from what the two Greek accusative
forms alone establish; the notes do not rule out the other grammatical reading.
BSB 1:16's repeated preaching expression uses only its immediately preceding
actual preaching predicate, with the retained local use and shared scope
declared explicitly.

English 2:8's appearance/fashion noun retains its actual original 2:7 reference.
KJV's repeated purpose connector in 2:11 shares the actual 2:10 connector and
stays separate from the local confession connector. At 2:28, BSB's “send” and
“eager” open their distinct actual sending and promptness heads. At 4:17,
“account” retains its actual noun head, separate from the preceding increase-
to-account construction recast as “may be credited to” in BSB. The actual active
participle remains unchanged. The full KJV chapter 3 resource preserves its
previously accepted 3:21 object and serialized entry exactly.

All six Ephesians chapters have full BSB and KJV author-and-separate-
assistant-peer reviews. BSB 1:4's single “us” retains both actual Greek pronoun
occurrences. Its first “Him” in 1:11 keeps the original 1:10 anchor and matches
KJV there. BSB 2:6's repeated God and first Christ retain their actual earlier
references; its second Christ keeps the distinct local occurrence. The repeated
remembering command in 2:12 retains the actual 2:11 imperative.

KJV's supplied opening quickening expression in 2:1 stays explicitly unpaired
where a hard correspondence to the later main predicate is uncertain. At 2:16,
the installed BSB “extinguished” and KJV “slain” retain the actual killing verb;
the note distinguishes the installed BSB wording from the pinned publisher
table and current official wording without inventing an extinguishing lemma.
The purpose connector and encoded ability subject displayed at the end of
KJV 3:17 retain their real 3:18 source words. Shared encoded-subject renderings
are declared separately from exclusive movement of words across references.

In 4:13, “mature” opens the actual adjective rather than an unexpressed man noun.
In 4:16, “builds ... up” retains the actual edification noun and matches KJV's
“edifying.” In 4:29, the negative and universal adjective jointly correspond
to “no”; Word Study initially selects the actual negative while retaining both
dictionary heads and precise Original-word choices.

KJV 5:13's active-agent “doth make manifest” remains an explicit translation-
role/form gap against the source's functional passive and formal nonactive
analyses. N1904 and the printed TR have the same word here. The note preserves
the shared middle/passive shape's ambiguity rather than asserting a textual
variant or settling contextual interpretation. The earlier real manifesting
finite keeps its separate English occurrence; the unpaired original participle
remains studyable.

In 6:8, the receiving/recompense head keeps its actual nonactive form under
BSB's reward construction, with the same giver/receiver roles traced through
the converse wording. In 6:14, the belt/buckled-around expression retains the
actual girding participle, not an invented belt noun. The repeated Pray in
6:19 retains the actual 6:18 praying participle; the later supplied Pray in
6:20 remains explained. BSB's “it” and KJV's “therein” share the actual
preposition/pronoun construction. Word Study opens the actual pronoun first
for “it,” while retaining the preposition and exact Original-word choices.

An English name can clarify a printed Greek pronoun; its link retains the actual
pronoun and identifies the naming as the translation's wording. When source
evidence instead documents a different printed noun/pronoun reading, the unlike
heads remain unpaired with a witness note. For example, Luke 6:10 has N1904
«to him» versus the named «to the man» reading documented in the pinned TR.
LSV USFM Strong tags do not establish these identities; some tags do not match
the words they annotate.

The generic compiler also supports hash-pinned `reviewed-bsb/` and `reviewed-kjv/`
corrections. The LSV build stages accepted BSB corrections before deriving shared
phrases and promotes them only after review validation succeeds. The KJV builder
applies its own accepted registry. KJV Philippians
3:21 corrects a publisher's pronoun assignment: the actual genitive **His** is
linked to **his**, while the longer witness's **that it may be** is explicitly
unpaired. Publisher data is source evidence, not a guarantee against semantic
annotation errors. See [KJV sources and reproduction](KJV-WORD-LINKS.md).

`audit-nt-word-links.py` counts actual original identities and every translated
word across the entire NT, including references with no same-numbered Greek
verse. Each word is mapped, explicitly explained as unpaired, or unresolved.
Moved clauses count at their actual source reference. Linked verses, mapped word
percentages, and fully reviewed verses are reported separately. An unresolved
word is not automatically classified as a witness difference or omitted grammar.

All mappings retain Covenant Press attribution and CC BY-SA 4.0 for the LSV
adaptation. Old Testament mapping has begun with the unreviewed BSB drafts
described above; their review follows the reader's New Testament review.

### LSV paragraph source audit

The existing importer uses `englsv_vpl`. Its bundled `englsv_about.htm` explicitly
says formatting and paragraph breaks were removed. The richer archive at
<https://ebible.org/Scriptures/englsv_usfm.zip>, inspected October 7, 2026, has
66 book files, 1,189 chapters and 1,189 `\p` markers, each at a chapter start.
It contains no paragraph markers within chapters and no `\q`, `\m` or `\b`
markers. Archive SHA-256:
`1944530ca36074c5666060ad8ba9345c2db4a9b841c318cc14446539a58e4618`.
There are no recoverable source paragraph breaks to import. This change does
not infer paragraph divisions from another translation or alter LSV wording.
