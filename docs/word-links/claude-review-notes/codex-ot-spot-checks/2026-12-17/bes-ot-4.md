# BES OT spot-check, checker 4

- Chapters checked (13): Psalms 3, 18, 22, 45, 51, 60, 90, 114; Proverbs 8, 31; Ecclesiastes 12; Song of Solomon 1, 7
- Verses checked: 273. Every verse was read with its groups, gap notes and group notes. No `!!` words. Every verse has completeAccounting=true.
- Problems found: 10 real problems (5 links, 5 notes), plus 58 notes that are too terse to help a reader.
- Problems per 100 verses: 3.7 for real problems; 24.9 if the terse notes are counted.
- Psalm titles: all handled correctly. The Spanish title words in 3, 18, 22, 45, 51 and 60 link to the Hebrew title row (installed verse 0). The verse-1 words link to Hebrew verse 1, and 18:1 "Dijo" links to וַיֹּאמַר. Ps 90's title shares verse 1 with the Hebrew. The BES superscription data in `src/data/psalm-superscriptions-localized.json` matches the Spanish prefixes exactly.
- Variant places in these chapters: ps-18-13, ps-18-42, ps-18-43, ps-22-16, ps-90-1, ps-90-10, prov-8-16, prov-8-21, prov-8-28, prov-8-30, prov-31-21, song-1-2 and song-7-9. Every decision is right. Only the wording of the ps-22-16 and song-7-9 notes is a problem (see below).
- Qere words (18:50, 51:2, 60:5, 90:8, Prov 8:17, 8:35, 31:4, 31:16, 31:18, Eccl 12:6, Song 1:17) are linked and explained in group notes. Note that `render_ot.py` does not print group notes.

## Problems

Book c:v | Hebrew | Spanish | what is wrong | fix

1. Ps 22:21 | עֲנִיתָנִי | líbrame | BES's only verb in this slot renders "answer/rescue me", as in NIV "save me" and DHH. It is left unlinked with the note "BES repeats the rescue request instead." | Link עֲנִיתָנִי = "líbrame" and note that the Hebrew says "you have answered me".
2. Song 1:14 | הַכֹּפֶר | de ciprés | BES names the kopher plant with the old Spanish "ciprés/cipre", from the Vulgate's *cypri* (RV 1909 has "racimo de cipre"). It is unlinked. The note "The cypress is distinct, as at 7:11." is wrong, and it is an internal cross-reference. | Link הַכֹּפֶר = "de ciprés". Note: "BES names the plant cypress; the Hebrew is the henna plant."
3. Song 7:11 | בַּכְּפָרִים | entre los cipreses | This is the same word, read as henna bushes rather than villages, which is a legitimate MT reading. BES uses the same "ciprés" identification. It is unlinked with "Cypresses give a different setting." (BES 4:13 links the same word as "alheña".) | Link the word, with a note on the plant name.
4. Ps 18:29 | גְּדוּד | la muralla que me encerraba | BES consistently takes the word as a barrier (גְּדוּד also means "ridge" in Ps 65:10; NEB/REB have "barricade/rampart"). It is left unlinked. The note ends "The second wall has its own anchor." (jargon). 2 Sam 22:30 has the same issue. | Link with a note that the usual sense is "troop", or at least drop the "anchor" sentence. (Medium-low confidence on the link; the note fix is certain.)
5. Prov 31:25 | וְהָדָר | el respeto por sí misma | "por sí misma" is part of BES's rendering of "dignity" (self-respect), but it is noted as "Self regard supplied." | Extend the הָדָר link to "el respeto por sí misma".
6. Ps 22:16 | כָּאֲרִי | han herido | The readers' notes say "At ps-22-16 wounding suggests a verbal reading [Q, G], without distinguishing the reading precisely." and "Like a lion is not expressed at ps-22-16." These are codes, and no witness is named in words. | "BES has 'pierced/wounded', like a Dead Sea Scroll and the Septuagint; the Masoretic text reads 'like a lion'."
7. Song 7:9 | שִׂפְתֵי יְשֵׁנִים | mis labios y mis dientes | The notes say "song-7-9 [G] Possessive lips and teeth." and "song-7-9 [G] The lips of sleepers are replaced." These are codes, too terse, and name no witness. | "BES follows the Septuagint 'my lips and teeth'; the Hebrew has 'the lips of sleepers'."
8. Prov 8:28 | בַּעֲזוֹז | estableció | The group note reads "As in the unnoted causatives counted for the Hebrew in pack-noted-19, BES continues with God as subject." This is internal process jargon. The link itself is fine: KJV and ESV render the MT the same way. | "BES makes God the subject, as many translations of the Hebrew do."
9. Ps 18:22 | מֶנִּי | (gap) | "The separate reference away from me is implicit." is unintelligible. | "BES does not translate 'from me'."
10. Eccl 12:3 | (gap) | el grano | "The material ground is explicit." reads as if "ground" were a noun. | "BES adds 'the grain' as what is milled."

Checked and accepted: Ps 18:12, 18:13, 18:27, 18:40 and Prov 8:26 link a content word to "y"/"pero" alone, but group notes explain it (for example, "Only the conjunction remains from coals."). Prov 8:12 (דַּעַת = "amiga") and Eccl 12:8 (הֲבָלִים = "Todo") are free but have explanatory group notes.

## Terse notes, per chapter

These are notes of 4 words or fewer, in the style "X supplied." / "No explicit X.":

| Chapter | Count | Examples |
|---|---:|---|
| Ps 3, 22, 45, 51, 60; Song 1 | 0 | |
| Ps 18 | 1 | "The beneficiary is implicit." |
| Ps 90 | 10 | "Bringing supplied.", "No separate in them.", "No explicit thus.", "No explicit fear.", "No explicit causal marker." ×4 |
| Ps 114 | 6 | "Exit repeated.", "Why supplied.", "Leap repeated.", "Event supplied.", "Divine name supplied for suffix." |
| Prov 8 | 1 | "No explicit abundance modifier." |
| Prov 31 | 22 | "Propriety supplied.", "Speech supplied.", "Universal unstated.", "Case supplied.", "Waist implicit.", "Subject carried forward." |
| Eccl 12 | 10 | "Time supplied.", "Even adds emphasis.", "No separate matter word.", "Demonstrative added." |
| Song 7 | 8 | "Possessive supplied.", "No separate position above.", "Relative added." |

## Systematic patterns, across all 39 published BES OT files

The scripts are in `(scratch scripts) ` (sys.py, gsys.py, terse_dist.py).

- **A. Variant notes show codes instead of witness names.** 1,021 distinct per-verse notes contain a record id and 627 contain bracket sigla such as `[G]`. Of the coded notes, 914 never name the witness in words. The README mandates "record id and `[G]`". The reader shows `note.reason` verbatim (`wordStudy.js` `unpairedReason`, shown at `ParallelBibleChapter.jsx` ~l.273), so readers see the codes. Examples:
  - Ps 22:16 "At ps-22-16 … [Q, G] …"
  - Song 7:9 "song-7-9 [G] Possessive lips and teeth."
  - 1 Chr 6:27 "1chr-6-27 [G] Samuel added as the next generation."

  The Claude-reviewed BSB names the witnesses ("the BSB follows the Dead Sea Scrolls, the Septuagint…").
- **B. Terse notes.** 4,136 of 46,560 distinct per-verse notes (8.9%) are "X supplied./repeated./implicit./omitted." in 4 words or fewer, or "No explicit/separate X." in 5 words or fewer. They cluster by chapter: 166 of 928 chapters are at least 25% terse, while 498 have none. This suggests particular batches or reviewers. Examples:
  - Prov 31:4 "Propriety supplied."
  - Ps 114:6 "Why supplied."
  - 1 Chr 7:40 "No explicit battle term."
- **C. Review-process jargon in notes.** 11 notes contain words like pack-, registry, anchor or "rule N". Examples:
  - Prov 8:28 "pack-noted-19"
  - 2 Sam 16:15 "The registry treats this compression…"
  - Job 41:15 "job-41-15a [G] back as reported in the registry."
  - Ps 18:29 "has its own anchor"
- **D. Henna rendered as "ciprés" (minor, likely recurring).** BES's plant-name choices for one Hebrew word are being treated as "different readings" and left unlinked (Song 1:14, 7:11), even though 4:13 links the same word as "alheña". This is worth a grep of other plant and animal names.
- **E. Conjunction-only links (low priority).** About 600 groups link a vav-prefixed word to a bare "y/pero/ni" with no group note. This is an upper bound; it includes pronouns, where it is fine. In my chapters it occurs at Prov 31:15 וְחֹק = "y" and 31:27 וְלֶחֶם = "y": a reader who taps "y" sees "and a portion" or "and bread" without being told that BES drops them.

## Verdict

The links themselves are good enough to go live as "reviewed", with spot fixes later. In 273 verses I found 5 questionable links (under 2 per 100 verses). None of them misleads badly; most are plant or idiom identifications left unlinked with a note. Psalm titles, verse-boundary moves and every variant place in my chapters are handled correctly. What a reader will actually notice are the notes. Tapping an unlinked word in Proverbs 31, Psalms 90/114, Ecclesiastes 12 or Song 7 often gives two-word telegrams ("Propriety supplied.", "Why supplied."). At every variant place the reader sees internal codes like "song-7-9 [G]" instead of "the Septuagint". I would ship the links but hold the "reviewed" label until two mechanical passes are done:

1. Rewrite the roughly 1,000 coded variant notes so they name the witness in words. This can be scripted from the record ids and sigla, and the README rule that requires the codes in reader text should change.
2. Expand the roughly 4,100 terse notes and remove the 11 jargon notes.

Neither pass touches any link.
