# Spot-check syno-2: SYNO-W Old Testament word links

- **Translation:** SYNO-W (Russian Synodal), ref `origin/codex/syno-w-ot-drafts`
- **Chapters checked:** Joshua 5, 16, 24; Judges 5; Ruth 3; 1 Samuel 1, 20, 23; 2 Samuel 22; 1 Kings 4, 18
- **Verses checked:** 337 (every canonical row, including the duplicate and LXX-only rows)
- **Problems found:** 11. Four change meaning (1 Sam 1:24, 2 Sam 22:3, 1 Kgs 18:19, 1 Kgs 18:21). Seven are grouping or consistency issues. One more place is listed under "to check" and is not counted.
- **Problems per 100 verses:** 3.3 (1.2 that change meaning)
- **Separate finding, not a linking error:** the SYNO-W canonical versification map is broken in Joshua 5, Joshua 24, 1 Samuel 20, 1 Samuel 23 and 1 Kings 18:33. See the Joshua 24 section below.

Below, verse numbers are canonical SYNO-W rows. Where they differ, the physical Hebrew verse is given in brackets.

## Problems

Book c:v | Hebrew | target | what is wrong | fix

1. Joshua 5:13 [HE 5:14] | אֶל־ עַבְדּֽוֹ | рабу своему | אֶל־ is linked to «рабу» and עַבְדּוֹ to «своему». The noun and its suffix together are «рабу своему». | `g` אֶל־ עַבְדּוֹ = рабу своему
2. 1 Samuel 1:24 | עִמָּ֜הּ | с ним | «с ним» ("with him") renders the object suffix of וַתַּעֲלֵהוּ. עִמָּהּ means "with her", which the Russian does not express. | `g` וַתַּעֲלֵהוּ עִמָּהּ = пошла … с ним as one phrase (or וַתַּעֲלֵהוּ = пошла … с ним, with `s` on עִמָּהּ)
3. 1 Samuel 1:5, 11, 12, 14, 15, 16, 17, 19, 20, 21, 22, 23, 25, 27 | bare אֶת־ + noun | Анну, рабы Твоей, уста ее, душу мою … | The bare object marker is folded into its noun's link. In 1 Sam 1:23 itself, in 1 Sam 20 and 23 and in the other chapters it is left unlinked with the standard reason. | `s` on each bare אֶת־ (Claude rule 7)
4. 1 Samuel 20:19 | תֵּרֵד מְאֹד וּבָאתָ אֶל־הַמָּקוֹם | ты спустись и поспеши на то место | One group swallows four words. תֵּרֵד = «ты спустись» and הַמָּקוֹם = «то место» have clean counterparts. | Split: תֵּרֵד = ты спустись; מְאֹד וּבָאתָ = и поспеши; אֶל־ = на; הַמָּקוֹם = то место
5. 1 Samuel 23:2 | לֵךְ / וְהִכִּיתָ | «иди, ты» / «поразишь» | «ты» is the subject of поразишь, carried by the ending of וְהִכִּיתָ. It is linked to לֵךְ instead. | לֵךְ = иди; וְהִכִּיתָ = ты поразишь
6. 1 Samuel 23:4 and 23:28 | וַיּוֹסֶף … עוֹד / וּמַלְאָךְ | Тогда / тогда | Both are marked "Russian adds…" although each clause's ו-word carries the connective (rule 15). The same chapter links «Тогда» to the ו-word at 23:13, and so do Josh 24:6 and 1 Kgs 18:30. Minor. | Join «Тогда» to the וַיּוֹסֶף…עוֹד group and «тогда» to וּמַלְאָךְ
7. 2 Samuel 22:3 | אֱלֹהֵ֥י | Бог мой | This is registry place 2sam-22-3, whose preferred reading is the variant. «Бог мой» ("my God") follows the Greek and Ps 18:3 against the Masoretic construct "God of (my rock)". The Hebrew is linked anyway and the place is missing from `variantPlaces`. The BSB file leaves it unlinked with the place id. | `s` אֱלֹהֵי = "2sam-22-3: …"; `t` Бог мой = "[G] Swete ὁ θεός μου, as Ps 18:3"; add 2sam-22-3 to `variantPlaces`
8. 2 Samuel 22:35 | וְנִחַת קֶשֶׁת־נְחוּשָׁה זְרֹעֹתָי | и мышцы мои напрягает, как медный лук | A single group covers four words, and each has its own counterpart. | זְרֹעֹתָי = мышцы мои; וְנִחַת = и … напрягает; קֶשֶׁת־ נְחוּשָׁה = как медный лук
9. 1 Kings 4:16–18 (compare 4:15) | בְּאָשֵׁר, בְּיִשָׂשכָר, בְּבִנְיָמִן | в земле Асировой / Иссахаровой / Вениаминовой | The supplied «земле» is inside the name's link in 4:16–18. In 4:15 the same construction, «в земле Неффалимовой», has it as a supplied-word gap. Minor. | `t` земле in 4:16–18, as in 4:15
10. 1 Kings 18:19 | הָֽאֲשֵׁרָה֙ | дубравных | Missed link. «дубравных» renders this very word: the Synodal and the Greek interpret Asherah as a grove. The reason treats an interpretation as a different text. Elsewhere SYNO-W links the word to дубраву/дубравы (1 Kgs 16:33, 2 Kgs 18:4, 21:3). | `g` הָאֲשֵׁרָה = дубравных; drop the `-TR` reason
11. 1 Kings 18:21 | הַסְּעִפִּים | колена | Missed link. «колена» is the Greek-guided sense (ἰγνύαις) of the same Hebrew word, not another reading. Rule 43 says to link it with a note. | `g` הַסְּעִפִּים = колена // Greek and Russian take the word as knees

**To check (not counted):** 2 Samuel 22:33 | וַיַּתֵּר | устрояет | «устрояет» matches Synodal Ps 17:33. It looks like the "he made (my way blameless)" reading of 2sam-22-33b (some LXX mss, Ps 18:33; CSB and ESV) rather than MT "he set free". The registry prefers MT. Decide, and if the variant reading is accepted, unlink with 2sam-22-33b and a `t` naming the witness.

**Note nit (not counted):** The 1 Samuel 23 peer note says the En-gedi clause comes from "physical 1Sam.24.1". The installed Hebrew numbers that row 23:29 (western versification), and the anchors say 23:29.

## Why Joshua 24 (and 1 Samuel 20, 23) show so many unlinked Hebrew words

**The 82% is an artifact of `stats.py`.** For each canonical row it reads that row's own `sourceText`, and it skips every group that carries `sourceAnchors`. In SYNO-W Joshua 24, 25 of the 33 rows have only anchored groups:

- Canonical 24:7–30 hold the Hebrew of physical 24:8–33 (`sourceReference`).
- Canonical 24:6, 24:17 and 24:28 each absorb a second physical verse (24:7, 24:19 and 24:31).

I reproduced the figure exactly: 415 of 507 words, 82%. 1 Samuel 20 (rows 20:22–41) and 1 Samuel 23 (rows 23:17–29) inflate the same way.

**Real coverage** was counted per physical Hebrew word, resolving anchors against `public/data/original-languages/hebrew/<book>.json`:

| Chapter | Hebrew words | Unlinked | Share | Unlinked without a reason |
|---|---|---|---|---|
| Joshua 24 | 574 | 45 | 8% | 0 (about 38 of the 45 are the object marker) |
| 1 Samuel 20 | 708 | 40 | 6% | 0 |
| 1 Samuel 23 | 443 | 13 | 3% | 0 |

Across all 11 chapters no physical word is unaccounted for or owned twice. I read every shifted row, and its Russian matches its anchored Hebrew.

**Are the links correct?** Yes, for the text as installed. The installed verse numbering is not correct. `public/data/versification/SYNO-W.canonical-to-native.json` is on main since 24d2e55f / e89d5fd4. It squeezes surplus native verses into the western verse count by merging two native verses and shifting everything after them.

- **Joshua 24.** Native Synodal 24:1–33 equals Hebrew 24:1–33 verse for verse, plus three LXX verses (native 34–36). The western map should be the identity. Instead canonical 24:6 = native 6+7, 24:17 = 18+19 and 24:28 = 30+31, and 24:31–33 = the LXX pluses. So the Russian shown as Joshua 24:7 is really 24:8, and later rows are off by up to 3 verses. The BSB beside it no longer lines up.
- **Joshua 5.** 5:8 = native 8+9, rows 5:9–14 are shifted, and 5:15 duplicates 5:14. Native 5:16 is western 6:1.
- **1 Samuel 20.** 20:22 = native 22+23, and 20:23–42 are shifted. Western 20:42 should be native 20:42+43.
- **1 Samuel 23.** 23:16 duplicates 23:15, and 23:17–28 are shifted. 23:29 = native 23:28 + 24:1, but only the 24:1 part belongs there.
- **1 Kings 18:33.** It repeats the whole water command of native 18:34.

Codex noticed each of these and recorded it as given, in the row reasons and in status.md ("duplicate at canonical 5:15", "merged rows at 20:22 and 23:29"). It linked around them correctly but never flagged the map as wrong.

## Systematic patterns (all SYNO-W published files)

1. **Canonical map defects** (above; this is not Codex's linking). About 208 canonical OT rows in 17 chapters show Russian whose physical Hebrew has a different verse number. Psalm 90:0, a title, is the one legitimate case. 12 native verses appear in two canonical rows, and 11 canonical rows have no native verse at all. Examples:
   - Joshua 24:7 shows 24:8.
   - 1 Samuel 23:16 repeats 23:15.
   - 1 Kings 18:33 repeats 18:34.

   Others: Leviticus 14 (26 rows), Job 39 (22), Daniel 3 (21), Numbers 29 (19), Proverbs 4 (17), Hosea 13 (7), Jonah 1 (7), Isaiah 3 (6), Ecclesiastes 4 (6), Song 6 (5).

   Fix the map: identity for these chapters, western 20:42 → native 20:42–43, 23:29 → native 24:1, Josh 6:1 → native 5:16, and LXX-only native rows left unmapped or appended. Then regenerate the canonical text and re-home the links. Re-homing is mechanical, because every group carries physical Hebrew anchors.
2. **Asherah left unlinked where the Russian renders it.** This happens in 7 places, while the same word is linked in 26 others. Example: «дубраву» at 1 Kgs 16:33 is linked, but «дубравных» at 1 Kgs 18:19 is not. The 7 places:
   - Judges 3:7 (Астартам)
   - 1 Kings 15:13 (Астарты)
   - 1 Kings 18:19 (дубравных)
   - 2 Kings 21:7
   - 2 Kings 23:4, 23:6, 23:7 (Астарты)
3. **Bare object marker folded into its noun.** About 350 groups put a bare את together with other words; this count is rough and includes some את meaning "with". About 6,750 bare markers are left unlinked with the standard reason instead. The folding is concentrated in 1 Chronicles (104), Exodus (70), 2 Chronicles (49), Leviticus (34), 2 Kings (31) and 1 Samuel (24). Examples:
   - 1 Sam 1:5 «Анну»
   - Exod 2:3 «младенца»
   - Lev 1:2 «жертву вашу»

   This is cosmetic but inconsistent. A scripted sweep can split them.

## Verdict

The word-linking in these 337 verses is careful. Every physical Hebrew word is accounted for. Septuagint additions are identified with accurate [G] reasons (Joshua 24:4, 24:30a, 24:33a–b; 1 Samuel 1:9, 1:11, 1:14b, 1:25a; 1 Kings 18:29, 18:36). Written and read forms and the registered variant places are handled correctly. Only four links change meaning, about one per 100 verses. That is good enough to publish as "reviewed" after the 11 spot fixes and the cheap Asherah sweep.

The verse-numbering problem should be decided by the owner before publishing. In about 17 OT chapters, including Joshua 5 and 24 and 1 Samuel 20 and 23, the Russian appears under the wrong verse number, or appears twice. This comes from the SYNO-W versification map, not from Codex's links. It affects the parallel reader as well as the links, and fixing it will require a mechanical re-homing of the links in those chapters.
