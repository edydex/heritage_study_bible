# BES Old Testament: Claude's spot-check, 2026-12-17

Six independent reviewers read every verse of 77 chapters across all 39
books: 2,136 verses of Codex's Spanish links on `codex/bes-ot-drafts`. Their
reports, one line per problem, are `bes-ot-1.md` to `bes-ot-6.md` beside this
file. They chose the hard places: Psalm titles, verse shifts (Joel, Malachi,
Jonah, Hosea, Nahum, 1 Kings 4–5, Daniel 4), the Aramaic of Ezra and Daniel,
Nehemiah 7:68, and chapters dense with variant places.

## Verdict

The links are the best of the three translations checked so far and can go
live as "reviewed" (PR #142). Every Spanish word is linked or explained. Verse
shifts, Psalm titles, the Aramaic and nearly all registered variant places
are right.

| Reviewer | Chapters | Verses | Link problems | Per 100 verses |
|---|---:|---:|---:|---:|
| 1 (Torah) | 13 | 429 | 2 | 0.5 |
| 2 (history) | 12 | 399 | 12 | 3.0 |
| 3 (Chronicles–Job) | 10 | 350 | 7 | 2.0 |
| 4 (poetry) | 13 | 273 | 5 | 1.8 |
| 5 (major prophets) | 12 | 400 | 7 | 1.8 |
| 6 (minor prophets) | 17 | 285 | 3 | 1.1 |
| **All** | **77** | **2,136** | **36** | **1.7** |

For comparison, the 2026-12-12 spot-checks found 12.5 problems per 100 verses
in UKRK, mostly missed links, and 5.7 in SYNO-W.

**What readers notice is the notes**, the text shown when they tap an unlinked word.

## Link fixes

- **2 Sam 22:36:** BES "tu ayuda" follows 4QSam, but the Hebrew is linked. Ps 18:35 renders the Masoretic word as "misericordia". Unlink it and name the witness.
- **Judg 5:30:** BES reads "queen", an emendation of "spoil". The Hebrew note says the spoil noun "is absent", which is false.
- **Hab 3:19:** YHWH and Adonai are crossed against Señor and Dios. Amos 9:5 maps them the other way.
- **Exod 28:8:** אֲפֻדָּתוֹ is linked to "tejido"; 39:5 has it right.
- **Deut 32:16:** BES's paraphrase of יַקְנִאֻהוּ is left unlinked.
- **Joel 3:12:** "bajen" is unlinked, and the verb is linked only to "y".
- **Obad 1:19:** "y" is linked to "and Benjamin", but BES leaves Benjamin out.
- **Ps 22:21** "líbrame", **Ps 18:29** "muralla", **Prov 31:25** "por sí misma", **Song 1:14 and 7:11** "ciprés/cipreses" (henna; 4:13 links it as "alheña"), **Job 24:6** "ricos": translated but left unlinked.
- **2 Chr 6:30:** "pues" is linked one clause too late.
- **2 Chr 24:25:** BES prints singular "son" like the BSB, which leaves the Hebrew unlinked as a variant; BES links it with a note citing an internal "counting decision".
- **lam-3-17:** the variant status is wrong.
- **עַד** is linked to a bare "y" 6 times.
- The rest of the line fixes are in the six reports.

## Note sweeps

1. **Codes.** 2,305 notes in about 555 verses show a variant place id and/or a siglum: "zeph-3-8 The source has plunder.", "hos-11-3 [G] First-person arms.", "jer-31-7b [G] His people.". In 1,965 the witness is never named in words. PR #143 makes the reader show these in words for every translation. The data should still say it in words: drop an opening id that names the verse itself, write the witness ("the Greek (Septuagint)"), and keep the id only where the builder needs it.
2. **Unnamed witnesses.** At 285 of 494 places where BES follows another witness, the note on the unlinked Hebrew names none: "zeph-3-7 The Hebrew has dwelling." Name it.
3. **Fragments.** About 6,000 notes are three words or fewer: "Danger supplied." (27), "Single title." (22), "No also.", "No land.". They cluster in Isaiah through 2 Kings, the Psalms, Kings and Chronicles; Genesis to Joshua has almost none. Write each as a sentence that says what the Spanish does.
4. **False stock notes.** "does not repeat this word in the coordinate clause" appears 285 times, often with no coordinate clause. 137 of the 587 "BES leaves this repeated word implicit." notes sit on a word that does not occur again in the verse (Jer 31:12 עוֹד, Jer 29:11 אֲשֶׁר, Amos 7:13).
5. **Jargon.** 116 notes say installed, registry, registered, Swete, anchor or diagnostic ("where Swete has be found", "pack-noted-19").
6. **Ketiv.** 102 of 1,175 linked ketiv words have no "Written …, read …" note (Ezek 21:23, 1 Sam 24:4, 2 Kgs 14:6).
7. **Names for suffixes.** About 173 names are noted as standing for a Hebrew suffix but left unlinked, while the same case is linked elsewhere. Link them.
8. **Missing place notes.** At 94 places marked uncertain or as following another witness, no note mentions the place at all (Hos 11:5).

Joel 2:23 "alimento" (the Septuagint's "food") is a candidate for the variant registry.
