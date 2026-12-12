# UKRK Old Testament: Claude's spot-check, 2026-12-12

Six independent reviewers read every verse of 70 chapters across all 39
books: 1,967 verses of Codex's UKRK links on `codex/ukrk-ot-pilot-20261210`.
Their reports, one line per problem, are `ukrk-1.md` to `ukrk-6.md` beside
this file. (Their "`stats.py`" is Claude's first coverage count. It ignored
anchored groups, so its high "unlinked" figures for shifted chapters were
wrong; every Hebrew word in those chapters is accounted for.)

## Verdict

The hard parts are right:

- verse shifts and Psalm titles, including Psalm 60, Jonah 2:1 = Hebrew 1:17, Hosea 14, and Daniel 3:31–4:34;
- registered variant places;
- the Aramaic in Daniel;
- complete accounting: every Ukrainian word in all 23,127 verses is linked or has a reason.

The reader shows all 929 chapters, and every one matches its rows.

The links that exist are mostly right. Only a handful of wrong links turned up: Isa 53:11, Jer 9:4, Ezek 21:12, and the transpositions at Gen 31:12, 31:28 and Num 24:15. The main fault is **under-linking**: Kulish's free but plain renderings are left unlinked on both sides. Problems per 100 verses by reviewer: 6.4, 4.9, 17.2, 20.7, 16.5 and 12.7, or 12.5 overall.

**Not yet "reviewed" as published. It does not need a full new pass.**
It needs the targeted sweeps below, then the line fixes in the six reports.

## Sweeps, in priority order

1. **Verb linked only to its connective or pronoun.** A Hebrew content word is linked to «і», «А тодї» or «Я» alone, while its real rendering stays unlinked. Readers see a false match. Of 77 flagged places, about 15 are clear: Joel 2:18, 2:19, 3:8; Jer 4:2, 5:17; Ps 114:3. Fix every one.
2. **Free renderings left unlinked on both sides.** These carry paired "Hebrew says X / Ukrainian says Y" or "instead / rather than" notes with no witness named. Depending on the heuristic, 480 to 634 verses are flagged, and samples found a quarter to four in five to be real links. Link the Ukrainian phrase that renders the Hebrew word and keep a note on the sense. Start with Job, Judges, Joshua, Proverbs, Psalms and the poetry of Gen 49, Num 23–24 and Deut 32–33. Examples:
   - Hos 11:11, Joel 2:8, Amos 9:9, Zech 1:9;
   - Prov 8:7 (palate → tongue), Ps 18:34 (bronze → iron), Ps 18:42;
   - Gen 49:6, 49:11; Deut 32:41–42;
   - Judg 2:2, 1 Chr 10:3, Job 24:20;
   - 2 Chr 6:20, Amos 6:4, Jer 6:7.
3. **ענה rendered "hear".** It is left unlinked and attributed to Swete in 10 places (Ps 3:4, 18:41, 22:21…), but linked in 25+ others. At Ps 22:21 the Ukrainian follows the Hebrew against Swete. Link them.
4. **Asherah.** 37 occurrences have a Kulish equivalent (grove, Astarte, idol, tree): 18 are linked and 19 are not. Examples: 1 Kgs 16:33 and 18:19, 2 Kgs 21:7. Link them all.
5. **Waw connectives (rule 15).** 263 of 562 «тодї / Тодї / Оттак / одначе» notes sit right before the ו-word that should carry them. Examples: 1 Chr 16:2, 1 Kgs 1:39, 1 Kgs 8:49.
6. **Subject pronouns** (your README rule). 1,199 have a target note, against 7,166 linked with their verb. About half of a sample belong with the verb beside them: Isa 58:2, 2 Kgs 1:4, Ps 86:7, Ps 60:3–6, Job 40:16.
7. **Qere/ketiv.** 961 to 1,002 of about 1,130 linked written-form words have no note naming both forms. Add the note. Where the Ukrainian follows the qere and the meaning changes, say so: Isa 9:3, Jer 31:40, Ezek 37:22, Ps 60:7, Prov 8:17, Job 41:4. One linked ketiv is wrong: 1 Sam 20:2.
8. **Object marker joined to its noun.** 162 groups put a bare את with its noun, 143 where the Ukrainian has no preposition; your README says unlink these. Most are in Deut 9–16 (100) and Exod 11–13 (30). This is a safe mechanical fix.
9. **`uncertain` variant notes without the place id.** 66 of 189: gen-49-4, gen-49-10, 1chr-1-41, 1 Chr 1:17, 6:27–28, 1 Kgs 5:11. About 20 `uncertain` places keep the Hebrew linked; 1kgs-5-11b is confirmed. Settle the two conflicting decisions for one place: 1 Sam 20:14 against 20:15, and 2 Chr 10:13 against 10:14.
10. **Placeholder and internal text in reader-visible notes:**
    - "grammar" (230) and "supplied-grammar" (144), in Judges, Daniel, Hosea, Nehemiah, Amos and Joshua;
    - internal ids such as "Exact 33Ft4" or "OSHB H853" (19–25 notes).

    Replace each with a plain sentence.
11. **Supplied «і / й / та / а» linked into a word with no ו.** About 1,570 are flagged by heuristic: Job 40:7, Ps 51:8, Song 1:15. Check them, and give a supplied conjunction a note.
12. **Divine titles.** אֱלֹהִים is linked to «Господь» 35 times and יְהוָה to «Бог» 67 times, without a note. Keep the links, but add a one-line note naming the substitution.
13. **Names unlinked only for spelling.** About 15, mostly in 1 Chr (6:20, 6:26, 6:67). Link them.

## Also seen

- **Gen 49:21:** «пишним дубом» follows the reading אֵלָה "terebinth", not "doe". Identify it as rule 43 asks.
- **2 Sam 22:42:** Kulish follows Ps 18 and the Septuagint ("they cried"), so unlink the "looked" pair and name the witness.
- **Exod 20:10:** the eBible source itself has only the verse's first half ("День же семий субота Господеві, Богу твойму."). The Hebrew of the second half should carry a source-gap reason.
