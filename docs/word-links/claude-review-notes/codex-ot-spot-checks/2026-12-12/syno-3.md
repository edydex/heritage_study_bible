# Spot-check syno-3: SYNO-W (Russian Synodal) Old Testament word links

- Translation: SYNO-W, ref `origin/codex/syno-w-ot-drafts`
- Chapters checked: 2 Kings 5; 1 Chronicles 6:1–30 and 6:54–81; 2 Chronicles 36; Ezra 4; Nehemiah 4 and 9; Esther 4; Job 3, 39, 40 and 41 (11 chapters)
- Verses checked: 344 (27 + 58 + 23 + 24 + 23 + 38 + 17 + 26 + 30 + 24 + 34)
- Problems found: 12. One is a data defect covering all of Job 39, and one is a grouping pattern at about 110 places in 1 Chronicles 6.
- Problems per 100 verses: 3.5. Counting only link-level problems: 10, or 2.9 per 100.

Canonical (English) verse numbers are used below. The Hebrew verse is given in brackets where it differs.

## Problems

- Job 39 (whole chapter) | all rows | all rows | The versification map is wrong. This is app data that has been on main since the 2026-03-25 import (`public/data/versification/SYNO-W.canonical-to-native.json`). Native Synodal Job 39:1–30 matches Hebrew 39:1–30 verse for verse, but the map joins native 4+5, 11+12, 18+19 and 24+25 into canonical 39:4, 10, 16 and 21. Canonical 39:5–26 therefore show the wrong verses, and canonical 39:27–30 repeat 39:23–26 word for word. The `no-corresponding-hebrew-row` reasons for 39:27–30 are false. The Hebrew links inside the shifted rows do point at the right words. | Map `Job\|39\|N` → `Job\|39\|N` for N = 1–30, rebuild canonical `SYNO-W/job.json`, and re-project the links 1:1. The existing links can be kept, but rows 4, 10, 16 and 21 must be split.
- Job 39:21 (Heb 39:24) | יַאֲמִין | может стоять | Missed link with a false note. Here יַאֲמִין means "stand firm/still", and BSB links it to "stand still". The note says the Hebrew means belief or trust. | Link יַאֲמִין = «может стоять» and drop both notes.
- Job 39:11 (Heb 39:13) | רְנָנִים (and חֲסִידָה) | павлину (страусу) | Missed link. «павлину» is the traditional identification of the rare bird name (KJV has "peacocks"). It is not another text. This is inconsistent with רֵים = «единорог», which is linked at 39:8–9. | Link רְנָנִים = «павлину». Optionally link חֲסִידָה = «страусу».
- Job 40:18 | עֲצָמָיו | у него (ноги) | Partial link. «ноги» renders עֲצָמָיו, and the parallel גְּרָמָיו = «кости у него» in the same verse is linked as a whole. | Link עֲצָמָיו = «ноги у него» and drop the -TR note.
- Job 40:23 | יַעֲשֹׁק | он пьет | Missed link. Russian takes the traditional reading "drinks up the river" (KJV "drinketh up"), and נָהָר = «из реки» is already linked as its object. | Link יַעֲשֹׁק = «он пьет».
- Job 40:24 | בְּמוֹקְשִׁים | багром | Missed link. The instrument of piercing is in the same slot; BSB links it to "with a snare". | Link בְּמוֹקְשִׁים = «багром».
- Job 41:20 (Heb 41:12) | וְאַגְמֹן | или (котла) | Partial link. «котла» is the traditional rendering of אַגְמֹן here (KJV "caldron"). | Link וְאַגְמֹן = «или котла».
- Job 41:30 (Heb 41:22) | יִרְפַּד חָרוּץ | он … лежит … на острых камнях | Missed link. Russian freely renders "he spreads (his bed on) sharp things", which is close to KJV and to the Greek bedding image. | Link יִרְפַּד = «он … лежит» and חָרוּץ = «на острых камнях».
- Ezra 4:2 | אֲנַחְנוּ | и мы | Wrong link across clauses. אֲנַחְנוּ is the subject of "we sacrifice" (זֹבְחִים), but «и мы» belongs to «будем и мы строить» (נִבְנֶה). | Unlink אֲנַחְנוּ with a note (the subject is implicit in «приносим»). Join «и мы» to נִבְנֶה or give it a -TR note.
- Ezra 4:11 | עֲלוֹהִי … עַל־ | к нему | The group takes a word that belongs to its neighbour. עַל־ governs ארתחששתא מַלְכָּא, which Russian gives in the dative («Царю Артаксерксу»). | Link עֲלוֹהִי = «к нему». Put עַל־ with ארתחששתא, or give it the usual dative-case note.
- Esther 4:8 | כְּתָב־ | с | Wrong link. «с» is the preposition of «список с указа». כְּתָב ("writing") has no Russian word of its own. | Give כְּתָב־ a note, or link כְּתָב־ + הַדָּת = «с указа».
- 1 Chronicles 6:4–15, 55–81 (about 110 places) | אֶת־ / וְאֶת־ | the object noun | The object marker is grouped with the following noun (6:4 אֶת־ … פִּינְחָס = «Финееса»; 6:57 וְאֶת־ … לִבְנָה = «и Ливну»). Elsewhere (2 Kings 5, 2 Chronicles 36, Nehemiah, Esther, Job) bare את gets the note "no separate Russian rendering" and וְאֶת links to «и» only. The chapter is not even consistent with itself (6:55 וְאֶת־ = «и», but 6:56 וְאֶת־ … שְׂדֵה = «поля же»). | Split them: את gets a note, and וְאֶת = «и».

The following were checked and are fine. Variant places carry the place ids: 1chr-6-26, 1chr-6-27, 1chr-6-28, 2chr-36-9, neh-9-6, job-3-6 and job-41-13. The Greek pluses at 2 Chronicles 36:1–3, 8 and 17 are handled correctly. Ketiv/qere is documented in the chapter notes (Ezra 4:2, Nehemiah 9:6 and 9:17, 2 Kings 5:9). The Aramaic of Ezra 4:8–24 is fine. The Nehemiah 4 (Heb 3:33–4:17) and 1 Chronicles 6 (Heb 5:27–6:66) renumbering is linked to the right Hebrew.

## Job 39 "85% of Hebrew unlinked": why, and is it correct?

- **Why:** the 85% figure is an artifact of `stats.py`. It ignores every group that carries `sourceAnchors`. Canonical rows 39:5–26 have a `sourceReference` (Hebrew verse N+1 to N+4), so all of their groups are anchored and every Hebrew word in them counts as "unlinked" (155 of 182). Counting through the anchors, the physical Hebrew of Job 39:1–30 has 207 of 213 words linked (97.2%), 6 with notes, and 0 unaccounted.
- **Is it correct?** The coverage is correct, but the row layout is not. The shift comes from the faulty canonical-to-native map described above. The app shows Russian Job 39 with merged verses and wrong numbers from 39:5 on, and with 39:23–26 repeated as 39:27–30. Codex's peer note saw the merges and duplicates but accepted the map as given.

## Systematic patterns

1. **Canonical-map defects (app data, not Codex links).** 23 rows in 15 chapters are marked `unavailable: no-corresponding-hebrew-row`. Only Nehemiah 7:68 is a genuine Masoretic absence. The other 22 sit on empty or duplicated canonical slots. In 12 of them I confirmed that the native verse with the same number exists and matches the Hebrew of that verse, so the map, not the text, is at fault: Leviticus 14:30, Numbers 12:9, Numbers 29:21, 1 Samuel 23:16, Job 39:27–30, Psalm 90:8, Ecclesiastes 4:16, Song of Songs 6:8, Isaiah 3:14 and Jonah 1:10.
   - Examples:
     - Numbers 12:9 repeats 12:8, and «И воспламенился гнев Господа» appears only at canonical 12:10.
     - Jonah 1:10 repeats 1:9.
     - Psalm 13:6 shows a verse of Psalm 14 («Вы посмеялись над мыслью нищего»).
   - Hebrew coverage stays complete in these chapters, because the links are anchored under the shifted rows.
   - The same 17 chapters with `sourceReference` rows are the ones `stats.py` inflates. Examples: Leviticus 14 (26 rows), Joshua 24 (24), Job 39 (22), Daniel 3 (21), Numbers 29 (19).
   - Fix the map first, then re-project.
2. **Traditional or free equivalents left unlinked.** In 995 verses a Hebrew content word and a Russian content word both carry gap notes, with no witness or place id. In a random sample of 18, about 7 were linkable renderings rather than real differences: Job 31:35 תָּוִי = «желание» (KJV "my desire"), Song of Songs 4:3 לְצַמָּתֵךְ = «кудрями» and וּמִדְבָּרֵיךְ = «уста», Job 34:13 פָקַד = «промышляет», Psalm 59:13 כַּלֵּה = «Расточи». The same Hebrew word is sometimes linked and sometimes not. אֲשֵׁרָה is linked 29 times (1 Kings 16:33 = «дубраву»; 2 Kings 17:10 = «изображения Астарт»), but left unlinked 7 times with the same kind of rendering: 1 Kings 18:19 (grove), and 2 Kings 21:7, 23:4, 23:6 and 23:7 (Astarte). The pattern is densest in Job (83 verses), Psalms (119), Isaiah (78), Ezekiel (78) and Lamentations (21 of 154).
3. **Object-marker grouping.** Across the whole translation, bare את is grouped with its noun in 365 places and noted in 6,740. וְאֶת is grouped in 223 places and linked to «и» alone in 1,803. The grouping is concentrated in 1 Chronicles (104 + 118), Exodus (70 + 24), 2 Chronicles (49 + 25), Leviticus (34 + 12) and 2 Kings (31 + 11). Examples: Exodus 2:25 אֶת־ = «сынов»; 1 Chronicles 4:11 אֶת־ = «Махира»; Genesis 32:7 וְאֶת־ = «и скот мелкий». Low severity. It can be fixed mechanically.

## Verdict

Codex's narrative chapters are good. The links are accurate, the notes are factual and specific, the variant places carry ids and name the witness, and the Aramaic, renumbered and ketiv/qere places are handled correctly. 2 Kings 5, 2 Chronicles 36, Nehemiah 4 and 9, Esther 4 and Job 3 need at most one small fix each. These books can be published as "reviewed" with the spot fixes above, plus a mechanical clean-up of the 1 Chronicles object-marker grouping. Two things should hold back the rest:

- **The map defects.** The SYNO-W canonical-to-native map is wrong in 22 rows, including all of Job 39. This is app data: the Russian text itself shows wrong verse numbers and duplicated verses, independent of Codex. It must be fixed and re-projected before those chapters are called reviewed.
- **The poetic books.** Job 39–41 alone had 7 problems in 88 verses. In nearly every case Codex left a rare Hebrew word unlinked where the Synodal gives its traditional (often KJV-like) equivalent. It needs a targeted second pass over the roughly 1,000 "paired-gap" verses, linking free or traditional renderings as phrases. Job, Psalms, Isaiah, Ezekiel, Lamentations and the Minor Prophets come first.
