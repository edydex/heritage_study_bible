# Hebrew variant layer: pilot proposal

Status: pilot data only, checked 30 November 2026; Dead Sea Scroll and
Samaritan readings re-read from transcription datasets on 1 December 2026.
Nothing here is wired into the reader. Data:
`scripts/original-languages/hebrew-variants.json` (the pilot's 36 entries plus
reviewed packs; it was `hebrew-variants-pilot.json`).

## What the layer is

The Hebrew base text is the Leningrad Codex as corrected in UXLC 2.6, on Open
Scriptures Hebrew Bible words, ids and lemmas (`docs/HEBREW-UXLC.md`). In some
places modern translations print, or footnote, a reading from another ancient
witness instead of the Masoretic one:

- **Q**: Dead Sea Scrolls (Hebrew manuscripts from Qumran and other Judean
  Desert sites);
- **G**: Septuagint (Old Greek);
- **S**: Samaritan Pentateuch.

The layer records those places, word by word, with the Masoretic words, each
witness's reading, and what ESV, NIV, NRSVUE, CSB, NET and BSB do with it.
It covers only differences of meaning, never spelling alone. It is not a full
critical apparatus, and it never changes the Masoretic data: a toggle changes
only what is displayed.

The verses in `public/data/original-languages/hebrew/*.json` already have a
`variants` field, which holds qere/ketiv. This layer needs a different name
(for example `witnessVariants`) and lives in its own file, keyed by OSHB word
id.

## Display (a request to Codex)

The reader is Codex's code. This section is a request, not an implementation.

1. **Marker.** Put a superscript witness letter after the last affected word
   (a quiet one where there is no toggle; see item 4):
   Q, G or S, combined when several witnesses agree (for example `QG`). For an
   addition, put it after `afterWordId`. When the addition opens the next verse,
   put it at the start of that verse (`beforeWordId`; Deuteronomy 32:15,
   Judges 16:14).
2. **Bidi isolation.** The marker is Latin text inside right-to-left Hebrew.
   Wrap it in its own isolate, for example `<sup dir="ltr"><bdi>QG</bdi></sup>`
   or LRI…PDI (U+2066…U+2069). It must not reorder the neighbouring Hebrew
   words, maqqef or sof pasuq, and it must not change the word's text, its
   offsets or its word-study link.
3. **Tap.** A tap opens a panel with:
   - the Masoretic words and a gloss;
   - each reading: witness, siglum, text, gloss and edition;
   - which translations print each reading in their text, which only
     footnote it, and which do neither, each with its link;
   - for a Q or S reading, the manuscript transcription from
     `readings[].dataset`, with its brackets (letters the editors
     reconstruct) and damage marks, and the credit line its licence requires;
   - the other manuscripts checked (`witnessChecks`), at least those that
     support a reading or have the Masoretic wording (for example 4QGenᵇ at
     Genesis 4:8).
4. **Toggle.** A toggle appears only where the `preferred` reading is not the
   Masoretic one (owner's decision, 1 December 2026; 19 of the 35 pilot
   variants). Everywhere else the reader shows the Masoretic text with no
   toggle, which is nearly all of the Old Testament. Where there is a toggle,
   its default is the `preferred` reading: the reading most of ESV, NIV,
   NRSVUE, CSB and NET print in their text. BSB is shown but not counted.
   Records whose preferred reading is Masoretic (16 in the pilot) stay in the
   data, because a recount or a `uhtDecision` can change them. They get no
   toggle, only a quiet marker (owner's decision, 1 December 2026): smaller
   and lighter than a toggle marker, it opens the same panel, which shows the
   Masoretic reading as preferred and the other readings as noted.
   - A Q or S reading with recorded Hebrew may replace the Masoretic words.
     Mark the replacement visibly. When `dataset.preserved` is `partly`, the
     replacement includes letters the editors reconstruct; show them in
     brackets or lighter.
   - A reading may have its own `afterWordId`. In Isaiah 60:19, 1QIsaᵃ puts
     "by night" after "the moon", while the Greek has it at the end of the
     clause.
   - A G reading is always shown in Greek with an English gloss, beside the
     Hebrew, never as Hebrew. The data never contains a Hebrew retroversion.
   - When a reading's `text` is null (its wording was not read), the panel
     shows only the gloss, and the toggle cannot insert words.
5. **Whole-book editions.** Jeremiah gets an edition label, not a toggle.
   The Greek is a shorter, differently arranged edition, and 33:14–26 has no
   Greek at all.
6. **`uhtDecision`.** This field is reserved for the owner's future Ukrainian
   Heritage Translation decision on each variant. It is null throughout, and
   the display can ignore it for now.

## Data format (schemaVersion 1)

Each entry in `variants` has these fields:

| Field | Meaning |
|---|---|
| `id`, `ref`, `hebrewRef`, `osisRef` | `ref` uses the app's English numbering; `hebrewRef` appears only when the Hebrew numbering differs (Psalm 22:17, 49:12). |
| `kind` | `substitution` (the `wordIds` are replaced), `addition` (words added after `afterWordId`), or `edition` (whole-book label). |
| `wordIds` | OSHB word ids from `wlc/*.xml` at 3d15126; one contiguous span. |
| `masoretic` | `text` gives the words exactly as in the app data; `gloss` gives English. Additions have `anchorText` instead. |
| `readings[]` | `witness` (Q/G/S), `sigla`, `text` (Hebrew for Q/S, Greek for G; null if not read), `textForm` (`edition`, `transcription` or `cited`), `gloss`, `edition`, `sources`, optional `textNote`, optional `afterWordId` (when this reading inserts its words somewhere else). |
| `readings[].dataset` | Where a Q or S reading was read. For Q: `etcbc-dss`, the scroll, fragment and lines as the dataset labels them, the words with Abegg's marks (`[ ]` reconstructed by the editors; `#` or `?` after a letter, damaged or uncertain; `(^ ^)` written above the line), and `preserved` (`all`, `partly`, `none`). For S: `dt-ucph-sp`, the manuscript, and whether Florentin & Tal (MS Nablus 6) differ. |
| `witnessChecks` | Other manuscripts read in the same datasets. `finding` is `reading`, `masoretic`, `other` (a third wording), `inconclusive`, `not preserved` (lost or only reconstructed) or `no text`. |
| `followedBy`, `notedBy`, `neither`, `notMentionedBy` | Each entry has the translation, the witnesses its footnote names (`cites`, abbreviated, not quoted) and the page checked. |
| `preferred` | `variant` or `masoretic`, the witnesses involved, and the count out of five. |
| `uhtDecision` | Always null. |
| `kind: omission` | The witness lacks the `wordIds`; its reading has `lacks: true` and no text. |
| `readings[].license`, `sweteRef` | The licence of the quoted reading text (see `dataLicense`); for Swete's Greek, the Swete verse it was copied from. |
| `review`, `dropped` | Records from review packs name their pack and notes (`docs/hebrew-variants/reviews/`); verses a pack left out are listed in `dropped` with the reason. |
| `confidence`, `note` | `verified` or `partly verified`, and one sentence. |

The file also has a `sources` registry, the `licensing` findings, a
`dataLicense` statement, and `counts`.

Two choices need review:

- Deuteronomy 32:43 is split into four separate variants (43a–d), so that
  each can be toggled on its own.
- 1 Samuel 10:27 has two records: the Nahash paragraph (Q only) and
  "about a month later" (Q and G).

## Licensing findings (from the pages linked in the JSON)

| Resource | Terms read | Consequence |
|---|---|---|
| ETCBC `dss` (Abegg transcriptions) | Data CC BY-NC 4.0 (LICENSE, README, `.zenodo.json`); code MIT; Abegg allowed distribution under CC BY-NC (`docs/about.md`). | Used for every Q reading (version 2.0.5, commit `0b7774a7`). Credit Abegg and ETCBC, and keep the data under CC BY-NC. |
| Leon Levy DSS Digital Library (IAA) | © IAA, all rights reserved; single private copies only; licence on request. | Link out only. |
| Israel Museum, Digital Dead Sea Scrolls | © Israel Museum 2011, all rights reserved; single copies for research or private study only. | Link out only. |
| CCAT/CATSS LXX (Greek shown by Blue Letter Bible) | Non-commercial only; recipients must register through CCAT's User Declaration; Rahlfs 1935 base. | Use it to check readings, not to bundle. |
| Swete LXX in First1KGreek | Repository CC BY-SA 4.0; the text is Swete (Cambridge, 1901, vol. 1). | Best open Greek source (share-alike). Swete's own public-domain status was not read on a primary page. |
| eliranwong/LXX-Swete-1930 | Labelled GPL-3.0; Swete 1909–1930. | Possible, but GPL is awkward for text. |
| Rahlfs–Hanhart, Göttingen | Not read (publisher site returned 403). | Unverified. |
| DT-UCPH/sp (CACCHT; Halle transcription of MS CBL 751 and MS Garizim 1) | CC BY-NC 4.0: the LICENSE file is the legal text, and the README badge agrees. | Used for every S reading (version 7.5.0, commit `e8a120f2`), with credit and its own licence. |
| Florentin & Tal 2024 (OBP, MS Nablus 6) | CC BY-NC 4.0 (copyright page). | Usable for S text, with credit and its own licence. Its differences from MS CBL 751 come through the dataset above; there are none at the pilot's places. |
| von Gall 1914–1918 | Public domain only per a third-party card. | Unverified. |

The app is MIT-licensed, and each resource keeps its own licence (README).
Heritage is free, open source and non-commercial (owner, 1 December 2026), so
CC BY-NC sources may be used. Their data must keep its own licence and credit,
in its own file, and must not be relicensed under MIT. Someone who reuses the
app commercially would have to remove or replace that data. The pilot file
says so in `dataLicense`.

The Q and S readings now come from the two transcription datasets above.
The secondary sources (NET notes, TheTorah.com articles by Tov and Brettler,
Text & Canon, the Seforim Blog) remain listed as the places where each
variant was found. The pilot first quoted the Greek from the CCAT text as
shown by Blue Letter Bible, which may be read but not bundled. On 4 December
2026 (after Codex's audit found 31 such quotations still in the layer) every
one was replaced by Swete's wording (First1KGreek, CC BY-SA 4.0), with the
Swete verse named in `sweteRef`. In 25 the words match; in five Swete's
manuscript text differs in form or order (Judges 16:13–14, 1 Samuel 14:41,
2 Samuel 23:8, Isaiah 51:19, and Genesis 2:2 without iota subscripts) and is
quoted as Swete prints it. Deuteronomy 32:43a has no Greek quoted: the
digitized Swete line lacks words the translations cite, so it waits for a
check against the printed page. No reading in the layer now carries the
"not for bundling" licence.

## Pilot counts

The file has 36 entries: 35 toggleable variants and 1 edition label
(Jeremiah).

| Measure | Count |
|---|---|
| Entries with a Q reading | 25 (Hebrew read in all 24 variants; the Jeremiah edition label has no text) |
| Entries with a G reading | 33 (Greek recorded in 31 of 34 G readings) |
| Entries with an S reading | 7 (Hebrew read in all 7) |
| Greek-only cases | 6: Judges 16:13–14; 1 Samuel 13:1 and 14:41; 2 Samuel 23:8 and 24:13; Psalm 49:11 |
| Q-only cases | 3: 1 Samuel 10:27 (Nahash); Isaiah 21:8 and 33:8 |
| Confidence | 33 verified, 3 partly verified (1 Samuel 13:1, 2 Samuel 23:8, Jeremiah) |
| Preferred reading | non-Masoretic in 19, Masoretic in 16 |

Times each translation prints the non-Masoretic reading in its text, out of
35: NRSVUE 29, BSB 26, NIV 20, ESV 19, CSB 15, NET 14. The cases were chosen
because translations follow or note them, so these numbers do not represent
the Bible as a whole.

## First pass from the BSB footnotes (1 December 2026)

The owner chose to reach the whole Old Testament first through the Berean
Standard Bible's footnotes, which are public domain and can be shown word for
word. `scripts/original-languages/extract-bsb-footnotes.py` reads eBible.org's
BSB USFM (`engbsb_usfm.zip`, sha256 `75ca91d5…`) and writes two things:

- **Every BSB footnote** in `public/data/translations/BSB-footnotes/<book>.json`:
  4,846 notes. 4,810 stand in verses, of which 4,807 are placed at a character
  offset in the app's BSB verse text (2 of them in the neighbouring verse,
  where the verse division differs) and 3 could not be placed. The other 36
  stand in psalm titles, which the app does not show. Each note keeps the
  word before it and the witnesses it names.
- **The variant first pass** in
  `scripts/original-languages/hebrew-variants-first-pass.json`: 498 verses.
  31 are the pilot's reviewed verses; 467 have a BSB note naming the Dead Sea
  Scrolls (DSS), the Septuagint (LXX) or the Samaritan Pentateuch (SP). Of the
  512 notes:
  - in 236, BSB prints the reading of the witnesses its note lists first;
  - in 255, BSB prints the Hebrew and the note gives another reading;
  - in 4, BSB follows a witness outside Q, G and S;
  - 17 are unclear (for example "Or X; see also LXX", which may be a
    different sense rather than a different text).

  The script leaves out 13 notes (name forms such as "Eloth is a variant of
  Elath", and explanations such as "That is, Heliopolis, as in LXX") and
  lists them in `leftOut`.

The BSB notes reach 28 of the pilot's 31 verses. The three without a BSB note
are Genesis 2:2, Deuteronomy 32:15 and Isaiah 40:6, where BSB prints "I said"
without a note. But the pilot's places were chosen because they are well
known, so this overstates coverage.

**Recall check (1 December 2026).** 40 random Old Testament chapters were read
on BibleGateway's five-version pages (ESV, NIV, NRSVUE, CSB, NET). In 32
verses at least one of the five prints a Dead Sea Scroll, Septuagint or
Samaritan reading in its text; the BSB notes cover 9 of them (about 30%).
Another 47 verses have such a reading only in a footnote, mostly NET's
text-critical notes; the BSB notes cover 3. The pages were cut at about
40,000 characters, so most NRSVUE, CSB and NET rows came from the fetch
tool's summary, not the page text; the numbers are an estimate, not a count.
Scaled to the whole Old Testament, that suggests roughly 700–800 verses where
at least one of the five prints another witness's reading, so the BSB first
pass is about a third of the layer. Of the pilot's 19 places where the
majority prints the other reading, NRSVUE prints 16 and BSB notes all 19, so
BSB and NRSVUE together would have found all of them.

**Display (a request to Codex):**

1. **BSB column.** Show each footnote after the character at its `offset`,
   as a small marker that opens the note. Notes with `offset: null` can sit at
   the end of the verse.
2. **Hebrew column.** A first-pass verse with `status: bsb-note` gets a quiet
   marker at the end of the verse, with no toggle. It opens a panel with the
   BSB note verbatim, labelled "Berean Standard Bible footnote, not yet
   reviewed". A verse with `status: reviewed` uses its full record instead:
   word markers, and a toggle where the preferred reading is not Masoretic.

**Review.** Each `bsb-note` verse becomes a full record, in packs of about 40
with an author review and an independent peer review. Each record gets the
word ids, the Q and S text from the two datasets, the Greek from Swete
(First1KGreek, CC BY-SA 4.0, commit `ed91552c`), what the five translations
do, and the preferred reading. The recall check reads all five translations
for about 40 random chapters and counts variant places that BSB's notes miss.

## Review packs (from 1 December 2026)

**Finding the places.** Because the BSB notes reach only about a third of
them, every Old Testament chapter is read once on BibleGateway's five-version
page, at the site's robots.txt crawl delay (one page per 15 seconds). A script
parses each footnote that names the Dead Sea Scrolls, the Septuagint or the
Samaritan Pentateuch, classifies it from each translation's conventions
(NRSVUE "Gk: Heb …", CSB "LXX; MT …", ESV "Hebrew; Septuagint …"), and keeps
the verse text of all five translations for those verses. Only facts go into
the repository; the pages and footnote texts stay outside it. A verse where at
least one of the five, or BSB, prints another witness's reading is reviewed in
full; verses where they only footnote one get a quiet marker later.

**Reviewing.** Packs of about 30 verses, each with an author review and an
independent peer review. Every verse's pack shows the five translations'
wording and footnotes, BSB and its notes, the Hebrew words with OSHB ids,
Swete's Greek with neighbouring verses, the scroll transcriptions and the
Samaritan text, so reviewers judge from the data, not from memory.
`vmerge.py` (outside the repository) then checks every word id, Hebrew word,
Greek quotation and Samaritan reading against the data and recomputes the
count of the five. Two rules came out of pack 01:

- **Idiom is not evidence.** A translation counts as printing the variant only
  when its wording could not come from a natural rendering of the Masoretic
  text (Genesis 49:20 "Asher's food" counts as the Masoretic text).
- **Names.** A different name (different consonants: Iob/Jashub,
  Medanites/Midianites) is a record; a spelling of the same name
  (Puvah/Puah, Hushim/Hashum) is dropped.

**Pack 01, Genesis (31 verses):** 24 records, 7 verses dropped (name
spellings, and the Greek rendering the same Hebrew its own way). Most of the
five print the other reading in 5 places: Genesis 4:15 (Greek "Not so"),
22:13 ("one ram"), 37:36 (Midianites), 46:13 (Jashub) and 49:10 (the Shiloh
line, a different vocalization). The peer changed 4 records, all by the
idiom rule; 41:56 and 49:20 moved from the variant to the Masoretic reading.
Notes: `docs/hebrew-variants/reviews/pack-01.md`.

**Pack 02, Exodus to Numbers 21 (32 verses):** 26 records, 8 verses dropped.
Most of the five print the other reading in 5 places: Exodus 8:23
("distinction"), 14:25 ("bound"), Leviticus 15:3 (the longer text, also in
11QpaleoLevᵃ), Numbers 2:14 (Deuel) and 9:16 ("by day"). The peer moved
Exodus 1:22 to the Masoretic reading by the idiom rule, applied the same way
as in pack 01: wording without a note counts as the variant only when no
Hebrew word or context could give it. Notes:
`docs/hebrew-variants/reviews/pack-02.md`.

**Pack 03, Numbers 24 to Deuteronomy (34 verses):** 32 records, 6 verses
dropped. Most of the five print the other reading in 4 places: Numbers 26:39
(Shupham), 33:8 (Pi-hahiroth), Deuteronomy 11:30 ("oak") and 32:44 (Joshua for
Hoshea, all five). The peer dropped Deuteronomy 28:22 ("drought" for "sword"):
it is the same letters with other vowels, and no Q, G or S text in the data
reads "drought". Notes: `docs/hebrew-variants/reviews/pack-03.md`.

**Pack 04, Joshua and Judges (39 verses):** 33 records, 8 verses dropped.
Most of the five print the other reading in 9 places, among them Judges 18:30
("Moses" for "Manasseh", all five) and 14:15 (all five). Swete's Judges is
mainly Codex Vaticanus here; readings found only in Alexandrinus, which the
digitization pastes into some entries from Swete's apparatus, have no Greek
text and quote the apparatus. The peer counted Joshua 19:29 "Mahalab" as
following the Greek, because the name is built on the Greek's letters (the
Genesis 49:10 rule). Notes: `docs/hebrew-variants/reviews/pack-04.md`.

Later packs, with the places where most of the five print the other reading
(notes in `docs/hebrew-variants/reviews/pack-NN.md`):

- **Pack 05, Ruth 2 to 1 Samuel 10:** 39 records, 2 dropped; 11 places, among
  them Ruth 4:4 ("you"), 1 Samuel 3:13 (all five) and three places in 2:33.

- **Pack 06, 1 Samuel 12–20:** 35 records, 2 dropped; 10 places, among them
  12:11 (Barak) and 13:20 ("sickle"), both printed by all five. 15:5
  ("ambush") is not a variant: the Masoretic form itself reads "lay in wait".
- **Pack 07, 1 Samuel 21 to 2 Samuel 8:** 30 records, 8 dropped; 10 places,
  among them 2 Samuel 7:16, 8:12 and 8:13 (all five). NRSVUE's "Ishbaal" is
  recorded at each of its five places; it is the only one of the five to print it.
- **Pack 08, 2 Samuel 9–20:** 29 records, 3 dropped; 14 places, among them
  12:14 ("the LORD" without "the enemies of", all five) and 13:39 ("the
  spirit of the king", from 4QSamᵃ).
- **Pack 09, 2 Samuel 21 to 1 Kings 5:** 29 records, 7 dropped; 7 places,
  among them 2 Samuel 21:8 (Merab, all five) and 22:3 ("my God", all five;
  Swete reads it).
- **Pack 10, 1 Kings 6–20:** 30 records, 5 dropped; 8 places, among them 9:8
  ("heap of ruins", from Greek manuscripts outside our data), 13:12 and 17:1
  (other vowels, read by Swete's Greek). Swete's 3 Kingdoms is reordered;
  each record names the Swete verse used.
- **Pack 11, 1 Kings 21 to 1 Chronicles 1:** 20 records, 17 dropped (qere
  notes, and names differing only in vowel letters); 6 places, among them
  2 Kings 20:12 (Merodach-baladan, all five). 2 Kings 19:26 is dropped: its
  only scroll is 1QIsaᵃ at the parallel Isaiah 37:27, which witnesses Isaiah,
  not Kings.
- **Pack 12, 1 Chronicles 2–12:** 22 records, 9 dropped; 6 places, among them
  4:3 ("sons of Etam"), 4:13 (Meonothai) and 9:41 (Ahaz), each printed by all
  five. Tiglath-pileser (5:6, 5:26) is not recorded: the familiar form comes
  from the Masoretic text of 2 Kings, and no witness in the data reads it here.
- **Pack 13, 1 Chronicles 15–29:** 16 records, 10 dropped; 7 places, among them
  18:6 ("garrison") and 24:23 ("Hebron"), both printed by all five.
- **Pack 14, 2 Chronicles 1–33:** 21 records, 10 dropped; 13 places, among
  them 8:16, 9:4, 10:14, 20:1, 22:6 and 26:5, each printed by all five. The
  peer moved 6:26 and 24:25 to the Masoretic reading: the Hebrew vowels or a
  collective plural can give the unnoted wording.
- **Pack 15, 2 Chronicles 34 to Nehemiah 12:** 19 records, 11 dropped; 10
  places, mostly names and numbers (2 Chronicles 36:9 "eighteen", Ezra 8:5
  Zattu, 8:10 Bani, 8:17 "his brothers"). Swete's 2 Esdras lacks Ezra 8:5 and
  part of Nehemiah 12; 1 Esdras is a separate book and not used as a witness.
- **Pronoun rule (settled after pack 16):** a pronoun made clearer in the same
  person counts as the Masoretic text; a change of person (me → him, them → us,
  he → you) counts as following the other witness for every translation that
  prints it. Packs 01–15 are to be swept for this rule.
- **Pack 16, Esther and Job:** 29 records, 5 dropped; 9 places, all in Job, among
  them 19:28 and 22:17 (changes of person, all five).
- **Pack 17, Psalms 10–69:** 29 records, 5 dropped; 10 places, among them 19:4
  and 28:8 (all five).
- **Pack 18, Psalm 71 to Proverbs 1:** 33 records, 2 dropped; 6 places, among
  them 145:12 (two places, "your" for "his", all five) and 144:2 ("peoples",
  11QPsᵃ).
- **Pack 19, Proverbs 3–28:** 27 records, 6 dropped; 4 places: 7:22 (the Greek
  "stag" for "fool", all five), 13:11, 13:15 and 21:6. Greek Proverbs
  paraphrases freely; its own wording for the same Hebrew is not recorded.
- **Pack 20, Proverbs 31 to Isaiah 23:** 30 records, 5 dropped; 14 places, among
  them Ecclesiastes 2:25 ("apart from him") and 8:10 ("praised"), both all five,
  and Isaiah 19:18 ("City of the Sun", 1QIsaᵃ and 4QIsaᵇ). NRSVUE's "vanity" at
  Ecclesiastes 9:2 rests on the Syriac and is not recorded.
- **Pack 21, Isaiah 27 to Jeremiah 9:** 31 records, 5 dropped; 12 places, among
  them Isaiah 36:5 ("you say"), 37:27 ("scorched") and 54:9 ("like the days of
  Noah"), all five, from 1QIsaᵃ. At 34:13 ("abode") and 48:10 ("tested") the
  translations print words a known sense of the Masoretic word can give, mostly
  without a note, so they count as the Masoretic text; the scroll readings stay as
  notes.
- **Pack 22, Jeremiah 11–33:** 29 records, 5 dropped; 14 places, among them
  22:23 ("groan"), 23:33 and 32:12 ("cousin", all five). Greek Jeremiah has
  another chapter order; each record names its Swete verse.
- **Pack 23, Jeremiah 38 to Ezekiel 1:** 27 records, 6 dropped; 9 places, among
  them Jeremiah 49:1 and 49:3 ("Milcom", the Ammonite god, for "their king") and
  38:23 ("will be burned": the Greek passive leaves out the king's own part), all
  five. Memphis for Noph is the same city and is not recorded.
- **Pack 24, Ezekiel 5–29:** 32 records, 6 dropped; 10 places, among them 5:15
  ("you shall be", 11QEzek and the Greek), 7:24 ("their holy places"), 8:2 ("a
  man" for "fire") and 29:7 ("crushed"), all five. A Greek guess at an obscure
  Hebrew word, with no other letters behind it, is not recorded (21:15, 23:24).
- **Pack 25, Ezekiel 30–42:** 38 records, 6 dropped; 18 places, most of them in
  the temple vision: "cubits" for "reeds" (42:16–18), "south" for "east" (40:44,
  42:10) and the fourteen-cubit width (40:48), all five. Ezekiel 40:8, which
  repeats a measurement and which the Greek lacks, was added to the pack after
  the first review (2 of 5). An unnoted omission that leaves out content counts
  as following the witness; one that leaves out only a repetition is English
  style.
- **Pack 26, Ezekiel 43 to Daniel 9:** 28 records, 8 dropped; 7 places, all in
  Ezekiel, among them 44:7 ("you broke"), 45:5 ("cities to live in") and 47:13
  ("these" for the non-word gēh), all five. Daniel's Greek readings name their
  text: "LXX (Theodotion)", the Greek Daniel the church read, or "LXX (Old
  Greek)", which Swete prints from the Chigi manuscript. No Daniel place in this
  pack reaches 3 of 5.
- **Pack 27, Daniel 10 to Hosea 14:** 27 records, 1 dropped; 10 places, all in
  Hosea, among them 13:10 and 13:14 ("where", the Greek ποῦ that 1 Corinthians
  15:55 quotes, for the Hebrew "I will be"), 2:6 and 7:14 ("they cut
  themselves"). No Daniel place reaches 3 of 5.
- **Pack 28, Joel to Habakkuk:** 26 records, 5 dropped; 8 places, among them
  Micah 4:13 and Nahum 3:9 (changes of person, all five) and Micah 6:9 ("fear
  your name": the Hebrew letters with the vowels the Greek reads). The
  Habakkuk Pesher (1QpHab) is in the scroll data's non-biblical part; its
  readings at Habakkuk 1:5, 2:5 ("wealth"), 2:16 ("stagger") and 2:17 are cited
  by column and line.
- **Pack 29, Zephaniah to Malachi:** 24 records, 1 dropped; 4 places: Haggai
  2:16, Zechariah 5:6 ("their iniquity"), 14:5 ("with him", all five) and 14:6
  ("cold and frost"). Zephaniah 1:5 "Milcom" is not recorded: it is other vowels
  on the letters of "their king", and Swete reads "their king".
- **Pack 30, Isaiah (15 verses found by the second crawl):** 15 records; 3
  places from 1QIsaᵃ: 27:7 ("slayers"), 44:4 ("like grass") and 45:8 ("let
  salvation sprout"). The first crawl missed these because NRSVUE writes "Q ms"
  in lower case.
- **Pack 31, Leviticus to 1 Samuel (18 verses found by the second crawl):** 20
  records, 4 dropped; no place reaches 3 of 5. Most are 4QSamᵃ readings that
  only NRSVUE prints.
- **Pack 32, 2 Samuel to Psalms (18 verses found by the second crawl):** 18
  records, 2 dropped; 3 places: 2 Kings 15:10 ("at Ibleam"), 1 Chronicles 11:22
  ("sons of Ariel"), both from Greek manuscripts outside Swete, and Psalm 138:1
  ("O LORD", 11QPsᵃ and the Greek).
- **Omission rules (settled in packs 20–25):** a witness lacking a repeated
  clause is recorded when a translation prints the shorter text with a note; an
  unnoted omission of a repetition counts as English style; an unnoted omission
  of content (a name, a place, a measure) counts as following the witness; a
  translation printing both readings counts as neither. Packs 01–19 are to be
  swept for these rules with the pronoun rule.
- **Sweep of packs 01–19 (2 December 2026):** the pronoun, omission and
  "printed alike, counted alike" rules applied to Genesis–Proverbs, with the
  full footnotes of the second crawl. 45 records changed. Six places now prefer
  the other witness (Numbers 24:17, Deuteronomy 29:10 and 33:28, 1 Samuel
  15:18, and two restored from the dropped list as changes of person: 2 Kings
  18:29 "my hand", 2 Chronicles 25:19 "I have struck"); 2 Kings 10:16 moves
  back to the Masoretic text (a change of number in the third person). Psalm
  37:20 is now dropped: 4QpPsᵃ, now in the data, reads the Masoretic letters.
  Greek cited from manuscripts outside Swete has one label, "some LXX
  manuscripts". Each pack's review file ends with a "Sweep" section. Left for
  later: 1 Chronicles 16:19 ("they" for "you", noted by NIV at 16:20) is in no
  pack.
- **Data fixes (2 December 2026):** the Swete index had lost text after
  self-closing `<note/>` tags (100 verses recovered, 63 of them in Jeremiah;
  no merged record depended on them) and had read an English file for Isaiah.
  NRSVUE's lower-case "Q ms" footnotes had been dropped by the first crawl; a
  second crawl keeps every footnote, and the places it adds go into extra packs.

## Note-only verses (2 December 2026)

`scripts/original-languages/hebrew-variants-noted.json` lists 904 Old Testament
verses where one or more of the five translations footnote a Q, G or S reading
that none of them prints, and that have no reviewed record. It keeps facts only
(verse, translation, witnesses), no footnote text. A note counts when it names a
witness and is a textual note (for NET, a "tc" note); notes that only mention a
Greek word or the Dead Sea as a place are left out. These verses were not
reviewed: a note may concern spelling or a name form. Display proposal: a quiet
marker with no toggle, "ESV, NET note a Septuagint reading here (not reviewed)".
Counts: NET 687, CSB 171, NIV 54, ESV 48, NRSVUE 22; Septuagint 832, Samaritan
116, Dead Sea Scrolls 86.

## Re-sourcing the Q and S readings (1 December 2026)

Every Q reading was found in Abegg's transcriptions (ETCBC/dss 2.0.5) and
every S reading in the Samaritan dataset (CACCHT 7.5.0). A script located each
expected wording in the transcription and stopped if it was missing. The
transcription, the scroll or manuscript, and what is preserved are recorded
in `readings[].dataset`. `scripts/original-languages/check-hebrew-variant-witnesses.py`
re-checks all 58 dataset entries against the two datasets. The datasets are
not bundled; the script's header says which files to fetch.

- **Hebrew for the nine Q readings that had none:** 4QSamᵃ at 1 Samuel 1:23
  (היוצא מפיך), 1:24 (בקר משלש preserved; בפר בן reconstructed), 17:4
  (ארבע) and the Nahash paragraph (mostly preserved); 1QDeutᵇ at
  Deuteronomy 31:1 (ויכל משה לדבר); 4QPhyl N, a phylactery, at Deuteronomy
  32:15 ([י]אכ[ל י]עקוב וישבע); 1QIsaᵃ at Isaiah 40:6 (ואומרה), 45:2
  (והררים) and 60:19 (בלילה).
- **Cited forms replaced by the scroll text:** Deuteronomy 32:8 and 32:43a–d
  (all preserved), Psalm 22:16 (כארו), and Isaiah 14:4, 21:8, 33:8, 49:24,
  51:19 and 53:11.
- **Corrections:**
  - Psalm 145:13: 11QPsᵃ writes אלוהים, not אלוקים.
  - Deuteronomy 32:43c: 4QDeutq's added line begins with ו (ולמשנאיו).
  - Genesis 10:4: the Samaritan text is ורודנים, not רדנים.
  - Isaiah 60:19: 1QIsaᵃ has בלילה after הירח ("the moon by night"), not
    where the Greek has it, so this reading has its own `afterWordId`.
  - Deuteronomy 32:43d now has an S reading: MS Garizim 1 reads אדמת עמו, as
    4QDeutq and the Greek do. NRSVUE and CSB cite it; the pilot had wrongly
    taken Tov's table to say MT = SP here.
- **Samaritan manuscripts agree:** at all seven S readings, the dataset
  records no difference between MS CBL 751 (or Garizim 1) and Florentin &
  Tal's MS Nablus 6.
- **Other manuscripts checked (`witnessChecks`):**
  - With the Masoretic text: 4QGenᵇ at Genesis 4:8 (אחיו ויה[י], with no
    room for "Let us go out to the field") and 1QIsaᵇ at Isaiah 60:19 (no
    בלילה). The Samaritan text has the Masoretic wording at Exodus 1:5,
    Deuteronomy 31:1, 32:8 and 32:43a–c.
  - Partly preserved: 4QGen-Exodᵃ at Exodus 1:5 has [שבעים] וחמש נפש,
    "seventy-five".
  - Another wording: 4QExodᶜ at Exodus 12:40 reads בארץ מצרים, "in the land
    of Egypt", with no Canaan in what survives; 1QIsaᵇ at Isaiah 45:2 reads
    והרורים.
  - Inconclusive: 4QSamᵇ at 1 Samuel 14:41 and 4QPsᶠ at Psalm 22:16 (כר with
    no aleph; the last letter is lost).
  - Several other manuscripts have the words at issue only in reconstruction.
- **Noticed but not added:** 4QSamᵃ at 1 Samuel 1:22 preserves
  ]תיהו נזיר עד עולם כול ימי[, "…him a Nazirite for ever, all the days…",
  which the Masoretic text lacks. That is a candidate for the next batch.

## Not verified

- Abegg's transcription is one editor's reading. The DJD plates and photos
  were not consulted; where a letter is marked damaged, other editors may
  read it differently.
- Conventional sigla were matched to the dataset's numbers on Wikipedia's
  scroll lists. 4Q141 (4QPhyl N) and 5/6Ḥev 1b were seen only in a page
  summary.
- DJD volumes for 4QExodᵇ, 4QDeutʲ, 4QDeutq and 4QSamᵃ are inferred from the
  volume titles. Those for 1QDeutᵇ, 4QPhyl N, 4QJerᵇ, 4QJerᵈ and 4QIsaᵈ were
  not checked.
- 4QJerᵈ (43:2–10) is in the dataset but was not compared with the Greek.
- The Greek of the "some LXX manuscripts" behind 1 Samuel 13:1 ("thirty")
  and 2 Samuel 23:8 ("spear"). Rahlfs has no 13:1 and reads "he drew his
  sword" at 23:8, and CSB credits the spear reading to Hebrew manuscripts.
- None of the Greek was checked against Rahlfs–Hanhart or Göttingen. Which of
  Rahlfs's two Judges texts Blue Letter Bible shows was not confirmed. Blue
  Letter Bible's Greek lacks the Psalm 145:13 line; it was read in another
  LXX export.
- NET's own site was not checked; NET notes were read on BibleGateway.

## Open questions

1. Answered 1 December 2026: Heritage's distribution is non-commercial (free,
   open source, code under MIT). CC BY-NC sources (ETCBC `dss`, Florentin & Tal,
   DT-UCPH `sp`) may be used, each with credit and its own licence.
2. Should the default count only the five translations, as now, or include
   BSB? How should a tie be decided? The pilot has none; Masoretic is
   suggested.
3. Translations change between editions. For example, NET's note lists NRSV
   among versions reading "three" at 2 Samuel 24:13, but NRSVUE reads "seven".
   Each check should be dated and repeated before release.
4. Should weak or indirect support be shown? Examples: a few late Greek
   manuscripts (1 Samuel 13:1), the Greek "unjustly" at Isaiah 49:24, and
   readings shared with Masoretic manuscripts (Genesis 10:4).
5. How should renderings that follow neither reading appear, such as NET at
   Psalm 22:16 and Isaiah 14:4, and NRSVUE at Psalm 22:16?
6. Should a toggled Q or S reading replace the Hebrew inline, or appear only
   in the panel?
7. How should Ukrainian Heritage Translation decisions be recorded and
   reviewed (`uhtDecision`)?
8. Answered 1 December 2026: where the Masoretic reading is preferred but
   translations print or footnote another (for example Isaiah 53:11 "light",
   printed by NIV and CSB), the reader shows a quiet marker that opens the
   panel, with no toggle.
9. Should the panel list every manuscript checked (`witnessChecks`), or only
   those that support a reading or the Masoretic text?
