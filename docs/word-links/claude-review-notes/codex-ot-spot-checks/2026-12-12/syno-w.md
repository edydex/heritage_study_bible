# SYNO-W Old Testament: Claude's spot-check, 2026-12-12

Six independent reviewers read every verse of 69 chapters across the Old
Testament: 1,813 verses of Codex's SYNO-W links on `codex/syno-w-ot-drafts`.
Their reports, one line per problem, are `syno-1.md` to `syno-6.md` beside
this file. (Their "`stats.py`" is Claude's first coverage count. It ignored
anchored groups, so its high "unlinked" figures for Joshua 24, Job 39,
Proverbs 4 and Daniel 3 were wrong.)

## Verdict

The links are careful and accurate. Wrong links are rare (1 Sam 1:24, 2 Sam 22:3, 1 Kgs 18:19 and 18:21, and three in syno-5). Variant places and the Septuagint lines in Proverbs are handled correctly, and accounting is complete. Problems per 100 verses by reviewer: 4.1, 3.3, 3.5, 5.3, 9.8 and 9.7, or 5.7 overall.

The reviewers' main finding was not in the links. **The installed SYNO-W Old Testament text was misnumbered** in 20 chapters: the converter spread unequal chapters proportionally. Claude fixed this in PR #131, `claude/syno-w-map`. Your links pointed to the right Hebrew throughout. They had to anchor shifted rows, and they marked 22 rows "no Hebrew".

**Publishable as "reviewed" after:**

1. relinking the 20 chapters onto #131's rows;
2. the title fix;
3. two sweeps;
4. the line fixes in the six reports.

## 1. Relink 20 chapters onto the corrected rows (PR #131)

Rebuild these chapters against `public/data/translations/SYNO-W.json` from `claude/syno-w-map`:

- Lev 14; Num 12, 29;
- Josh 5, 24; 1 Sam 20, 23; 1 Kgs 18;
- Job 39; Ps 12, 13, 90; Prov 4; Eccl 4;
- Song 1, 6; Isa 3; Dan 3; Hos 13; Jonah 1.

Each Russian verse now sits beside its own verse number. Your Hebrew links can be kept; only the rows and offsets move. The 22 rows marked "no Hebrew" become ordinary rows. Six western verses have no Russian row now, because the Russian prints their words in the verse before:

- Lev 14:56;
- 1 Kgs 18:34;
- Ps 13:6, 90:6;
- Song 1:1;
- Isa 3:20.

Anchor those words from the earlier Russian verse.

## 2. Psalm title rows 51, 52, 54 and 60

`targetText` has a line break where the reader's title (from `psalm-superscriptions-localized.json`) has a space. Replace `\n` with a space. Offsets don't change, and the reader then accepts these four rows.

## 3. Sweeps

1. **Paired gaps.** A Hebrew word and its Russian rendering are both left unlinked with "Hebrew says X / Russian says Y" notes, often where the Russian takes the Greek translator's sense of the same word. A strict heuristic flags 131–188 verses and a broad one about 1,000; samples found 40–70% to be real links. Link them with a note on the sense. Examples:
   - Ps 60:3 תַּרְעֵלָה = изумления; Ps 51:12 נְדִיבָה; Ps 51:5;
   - Song 4:1, 4:3, 6:7 צַמָּה = кудрями;
   - Mal 4:3 אֵפֶר = прахом; Jonah 2:8;
   - Lam 3:42; Dan 9:15;
   - Job 39:24, 40:23, 41:12;
   - Gen 49:10 שילה = Примиритель; Gen 49:21.

   You already link Isa 47:2, Isa 51:17 and Ps 22:21 this way.
2. **Connectives.** In 112 places «Тогда», «Потом» or «когда» renders the ו of the next word but is left unlinked; elsewhere you link it. In the "days are coming" formula, «когда» is linked 3 times and left `t` 7 times.
3. **Asherah.** It is linked 26–29 times and left unlinked 7 times with the same kind of rendering: Judg 3:7, 1 Kgs 18:19, 2 Kgs 21:7, 23:4.
4. **Object marker.** About 350 links fold את into its noun, against about 6,750 unlinked with a reason. About 110 of them are in 1 Chr 6 alone. Unlink them, as everywhere else.
5. **עַל / אֶל + פְּנֵי.** This is grouped 83 times, linked separately 46 times and left unlinked 21 times (Gen 1:2, 1:20, 1:29). Pick one rule.
6. **A variant id with no witness.** 32 verses leave the Hebrew unlinked under a variant id, although the Russian follows no recorded witness there (Gen 49:10, 1 Sam 13:1, 1 Kgs 12:2). Link them, or name the witness.
7. **Greek additions not attributed.** Gen 31 has about 8; others are Isa 6:9, Ezek 21:11 and Dan 4:33 (Theodotion's "lions"). The eccl-5-6 reason names neither the place nor the Greek.
