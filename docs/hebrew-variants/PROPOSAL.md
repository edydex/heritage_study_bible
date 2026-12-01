# Hebrew variant layer: pilot proposal

Status: pilot data only, checked 30 November 2026. Nothing here is wired into
the reader. Data: `scripts/original-languages/hebrew-variants-pilot.json`.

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
     footnote it, and which do neither, each with its link.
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
     Mark the replacement visibly.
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
| `readings[]` | `witness` (Q/G/S), `sigla`, `text` (Hebrew for Q/S, Greek for G; null if not read), `textForm` (`edition`, `transcription` or `cited`), `gloss`, `edition`, `sources`, optional `textNote`. |
| `followedBy`, `notedBy`, `neither`, `notMentionedBy` | Each entry has the translation, the witnesses its footnote names (`cites`, abbreviated, not quoted) and the page checked. |
| `preferred` | `variant` or `masoretic`, the witnesses involved, and the count out of five. |
| `uhtDecision` | Always null. |
| `confidence`, `note` | `verified` or `partly verified`, and one sentence. |

The file also has a `sources` registry, the `licensing` findings, and
`counts`.

Two choices need review:

- Deuteronomy 32:43 is split into four separate variants (43a–d), so that
  each can be toggled on its own.
- 1 Samuel 10:27 has two records: the Nahash paragraph (Q only) and
  "about a month later" (Q and G).

## Licensing findings (from the pages linked in the JSON)

| Resource | Terms read | Consequence |
|---|---|---|
| ETCBC `dss` (Abegg transcriptions) | Data CC BY-NC 4.0 (LICENSE, README, `.zenodo.json`); code MIT; Abegg allowed distribution under CC BY-NC (`docs/about.md`). | Usable for Q text: Heritage is non-commercial. Credit Abegg and ETCBC, and keep the data under CC BY-NC. |
| Leon Levy DSS Digital Library (IAA) | © IAA, all rights reserved; single private copies only; licence on request. | Link out only. |
| Israel Museum, Digital Dead Sea Scrolls | © Israel Museum 2011, all rights reserved; single copies for research or private study only. | Link out only. |
| CCAT/CATSS LXX (Greek shown by Blue Letter Bible) | Non-commercial only; recipients must register through CCAT's User Declaration; Rahlfs 1935 base. | Use it to check readings, not to bundle. |
| Swete LXX in First1KGreek | Repository CC BY-SA 4.0; the text is Swete (Cambridge, 1901, vol. 1). | Best open Greek source (share-alike). Swete's own public-domain status was not read on a primary page. |
| eliranwong/LXX-Swete-1930 | Labelled GPL-3.0; Swete 1909–1930. | Possible, but GPL is awkward for text. |
| Rahlfs–Hanhart, Göttingen | Not read (publisher site returned 403). | Unverified. |
| DT-UCPH/sp (Samaritan, Halle transcription of MS CBL 751) | README badge CC BY-NC 4.0. | Usable for S text (Heritage is non-commercial), with credit and its own licence. The badge should be confirmed in the repository's LICENSE file first. |
| Florentin & Tal 2024 (OBP, MS Nablus 6) | CC BY-NC 4.0 (copyright page). | Usable for S text (Heritage is non-commercial), with credit and its own licence; used here to check S readings. |
| von Gall 1914–1918 | Public domain only per a third-party card. | Unverified. |

The app is MIT-licensed, and each resource keeps its own licence (README).
Heritage is free, open source and non-commercial (owner, 1 December 2026), so
CC BY-NC sources may be used. Their data must keep its own licence and credit,
in its own file, and must not be relicensed under MIT. Someone who reuses the
app commercially would have to remove or replace that data. The pilot quotes
short readings from secondary public sources, chiefly NET notes, TheTorah.com
articles (Tov, Brettler), Text & Canon and the Seforim Blog, so that each one
can be checked. Before anything is displayed, every reading should be
re-sourced from an edition whose licence fits Heritage's distribution.

## Pilot counts

The file has 36 entries: 35 toggleable variants and 1 edition label
(Jeremiah).

| Measure | Count |
|---|---|
| Entries with a Q reading | 25 (Hebrew recorded in 16; wording not read in 9) |
| Entries with a G reading | 33 (Greek recorded in 31 of 34 G readings) |
| Entries with an S reading | 6 (Hebrew recorded in all 6) |
| Greek-only cases (marked `greekOnly`) | 6: Judges 16:13–14; 1 Samuel 13:1 and 14:41; 2 Samuel 23:8 and 24:13; Psalm 49:11 |
| Q-only cases | 3: 1 Samuel 10:27 (Nahash); Isaiah 21:8 and 33:8 |
| Confidence | 24 verified, 12 partly verified |
| Preferred reading | non-Masoretic in 19, Masoretic in 16 |

Times each translation prints the non-Masoretic reading in its text, out of
35: NRSVUE 29, BSB 26, NIV 20, ESV 19, CSB 15, NET 14. The cases were chosen
because translations follow or note them, so these numbers do not represent
the Bible as a whole.

## Not verified

- The Hebrew wording of 4QSamᵃ at 1 Samuel 1:23, 1:24, 17:4 and the Nahash
  paragraph; only English renderings were read.
- Which Qumran manuscripts support Deuteronomy 31:1, 32:15, Isaiah 40:6 and
  60:19 (sigla null).
- The exact scroll spelling of several Isaiah readings. NET cites them in
  vocalized form (`textForm: cited`).
- Isaiah 45:2: 1QIsaᵃ is said to read "mountains", but its Hebrew was not
  read.
- The Greek of the "some LXX manuscripts" behind 1 Samuel 13:1 ("thirty")
  and 2 Samuel 23:8 ("spear"). Rahlfs has no 13:1 and reads "he drew his
  sword" at 23:8, and CSB credits the spear reading to Hebrew manuscripts.
- The 11QPsᵃ line at Psalm 145:13. The only transcription read writes אלוקים,
  a modern reverential spelling, so check it in DJD IV before display. Blue
  Letter Bible's Greek lacks the line; it was read in another LXX export.
- DJD volumes for 4QExodᵇ, 4QDeutʲ, 4QDeutq and 4QSamᵃ are inferred from the
  volume titles; 4QIsaᵈ's volume was not checked.
- None of the Greek was checked against Rahlfs–Hanhart or Göttingen. Which of
  Rahlfs's two Judges texts Blue Letter Bible shows was not confirmed.
- The Samaritan reading at Deuteronomy 32:43d is cited by NRSVUE and CSB, but
  Tov marks MT = SP there, so no S reading is recorded.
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
