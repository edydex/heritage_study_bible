# Spot-check syno-4: SYNO-W (Russian Synodal) OT word links

- Translation: SYNO-W, ref `origin/codex/syno-w-ot-drafts`
- Chapters: Psalms 3, 12, 22, 51, 60, 93; Proverbs 4, 9, 25; Ecclesiastes 5; Song of Solomon 6, 7
- Verses checked: 207 rows, every verse read (includes 6 detached Psalm titles, 3 Greek-only or duplicate rows)
- Problems found: 11 in the link layer and 3 numbering problems in the installed canonical text (14 in all)
- Problems per 100 verses: 5.3 in the link layer, 6.8 including numbering
- Wrong links (target does not translate the Hebrew): 0 found. All 11 link-layer problems are conservative ones: missed links, or reasons that leave out the witness.

## Problems

Book c:v | Hebrew | target | what is wrong | fix

Psalms 12:5 | יָפִיחַ | уловить хотят | "того, кого уловить хотят" is the Synodal rendering of יָפִיחַ לוֹ, read as laying a snare (cf. פַּח). The word is left unlinked as if the Russian had no counterpart. | Link יָפִיחַ = "уловить хотят" and note the interpretation. Minor.
Psalms 22:24 | וּבְשַׁוְּעוֹ | но | "но" opens the clause and renders the ו of וּבְשַׁוְּעוֹ. The t reason ("Russian makes the contrast … explicit") is false. | Add "но" to the וּבְשַׁוְּעוֹ group.
Psalms 22:30 | — | мое | "Потомство мое" follows the Greek τὸ σπέρμα μου, but the t reason does not name the witness. | Reword the reason: "[G] Russian follows the Greek 'my seed'."
Psalms 51:5 | חוֹלָלְתִּי; יֶחֱמַתְנִי | я … зачат; родила меня | Both clause verbs and their Russian are unlinked. Russian swaps the senses ("зачат" from Greek συνελήμφθην), but each Russian verb still renders the Hebrew verb of its own clause, and "меня" renders the suffix of יֶחֱמַתְנִי. | Link חוֹלָלְתִּי = "я … зачат" and יֶחֱמַתְנִי = "родила меня", with a note on the swap.
Psalms 51:12 | נְדִיבָה | владычественным | Greek ἡγεμονικῷ translates the same word (noble, princely). It is not another reading. Codex links the parallel Greek-flavored choice at 22:21 רֵמִים = единорогов. | Link with a note.
Psalms 60:3 | תַּרְעֵלָה | изумления | "вином изумления" (wine of stupor) renders תַּרְעֵלָה (reeling, stupor). The same word is linked at Isaiah 51:17 and 51:22 (= опьянения). | Link.
Psalms 60:8 | אַשְׁלִיךְ | простру | Greek ἐκτενῶ renders the same verb and is not another reading; the Russian verb fills the same slot. | Link with a note. Borderline.
Ecclesiastes 5:6 | הַמַּלְאָךְ (eccl-5-6) | Божиим | "Божиим" comes from the Greek "God" at the registered place eccl-5-6, but the t reason names neither the place nor the witness. The chapter note does name them. | Reason: "eccl-5-6 [G] Russian adds God's from the Greek; Ангелом follows the Hebrew."
Ecclesiastes 5:9 | לְשָׂדֶה נֶעֱבָד | заботящийся о стране | A free rendering of "a king for a tilled field", yet both sides are left as gaps. | Link the two phrases to each other, with a note.
Ecclesiastes 5:17 | וְחָלְיוֹ | в огорчении | חֳלִי also means grief (Isaiah 53:3), and "огорчении" renders it. The s/t reasons ("Hebrew adds his illness") miss this. | Link.
Song of Solomon 6:7 | לְצַמָּתֵךְ | кудрями твоими | "locks" for צַמָּה is a standard rendering (KJV "within thy locks"). The same word is unlinked at 4:1 and 4:3 too, while Isaiah 47:2 links צַמָּתֵךְ = покрывало твое. | Link at 4:1, 4:3 and 6:7.

### Numbering (installed canonical SYNO-W text on main; Codex's anchors point to the right Hebrew)

Psalms 12:6 | — | Я же уповаю … облагодетельствовавшему меня | Canonical 12:6 appends all of native 12:6, which is canonical 13:5 and is linked there. Canonical 13:6 repeats 14:6. | Fix the canonical map, then remove the t gaps.
Proverbs 4:8–27 | — | — | The canonical map merges native 4:8+9 into 4:8 and 4:22+23 into 4:21. As a result, canonical 4:9–25 show native 4:10–27, and canonical 4:26–27 show only the Greek lines (native 4:28–29). English and Hebrew 4:9–27 sit beside the wrong Russian, and Hebrew 4:26–27 is linked under 4:24–25. | Set canonical 4:n = native 4:n for verses 1–27 and append Greek 4:28–29 to 4:27 as t. Rebuild this chapter's links.
Song of Solomon 6:8–13 | — | — | Canonical 6:8 duplicates 6:7. Canonical 6:9–12 show native 6:8–11, and canonical 6:13 is native 6:12 plus 7:1. | Set canonical 6:n = native 6:n for 8–12 and 6:13 = native 7:1. Rebuild the links.

## Systematic patterns

A. **The same Hebrew word rendered in another valid sense (often the Greek translator's choice) is treated like a different reading**, with an s gap and a t gap instead of a link. This accounts for 8 of my 11 problems (Ps 12:5, 51:5, 51:12, 60:3, 60:8; Eccl 5:9, 5:17; Song 6:7). Ps 22:0 אַיֶּלֶת = "появлении" is borderline.
   - OT-wide check: 131 verses have a paired "Hebrew names/describes X" / "Russian names/describes Y" s/t gap with no place id or witness tag.
   - In a random sample of 30 of them, about 13 are missed links, which projects to roughly 50–60 across the OT. Examples: Malachi 4:3 אֵפֶר = прахом; Psalm 66:14 פִּי = язык мой; 2 Kings 21:7 and 23:4 אֲשֵׁרָה = Астарты; Hosea 12:11 אָוֶן = Авеном; Lamentations 1:7 מִשְׁבַּתֶּהָ = субботами; Song 8:10 שָׁלוֹם = полноты; Psalm 68:13 בִּירַקְרַק = чистым.
   - Codex is inconsistent with itself here: it links Isaiah 47:2 צַמָּה, Isaiah 51:17 תַּרְעֵלָה and Psalm 22:21 רֵמִים = единорогов.

B. **The canonical SYNO-W projection merges or duplicates native rows, and the link files are built on top of it.**
   - 17 OT chapters have rows whose Hebrew comes from a different verse number: Lev 14, Josh 5, Josh 24, Job 39, Dan 3, Num 12, Num 29, 1 Sam 20, 1 Sam 23, Prov 4, Eccl 4, Song 6, Hos 13, Jonah 1, Isa 3, Ps 90, Jer 33. There are also 23 sourceAbsent rows.
   - Some are genuine (the Greek additions in Daniel 3). Others are clear artifacts, checked against the native text: Prov 4, Song 6, Eccl 4 (canonical 4:15 = 4:16, with native 4:10 absorbed), and Ps 12:6 and 13:6.
   - Codex records these as facts of the installed text rather than defects. If the map is fixed, these chapters' link resources must be rebuilt.

Not problems:
- The "69% unlinked Hebrew" figure for Proverbs 4 comes from stats.py. Its rows 4:9–25 link through `sourceAnchors`, which the script does not count. Every Hebrew word in Proverbs 4 is linked.
- The 22% unlinked Russian in Proverbs 9 is the Greek 9:12a–c plus (37 words) and the Greek "Сын мой … и для ближних твоих". All of it is t, with the Greek named.

Variant places: my chapters contain 12 registry places, and 11 are handled exactly right.
- Where the Russian follows the Hebrew, the Hebrew is linked: prov-4-7, prov-9-1, prov-9-11, prov-9-18 (plus absent in the Russian), prov-25-20a, song-6-12 and song-7-9.
- Where it follows the Greek, the Hebrew is s and the Russian t, with the id and the Greek named: ps-22-16, prov-4-27 and prov-25-20b/c.
- The exception is eccl-5-6, whose reason is incomplete (see above).
- Greek pluses with no registry id are t with the Greek named: Ps 51:1, 93:1 heading, Prov 9:12a–c, 25:10a, 25:22, 25:25, Ps 22:31.
- The Synodal's Septuagint lines in Proverbs are handled as Septuagint lines.

## Verdict

The links themselves are careful and accurate. I found no wrong link in 207 rows. Prefix, suffix, object-marker and connective handling is consistent, the Psalm titles and cross-verse anchors point to the right Hebrew, and the variant places and Proverbs Septuagint lines are handled correctly. Every problem errs on the side of leaving a pair unlinked. Most come from one habit: Codex treats a legitimate lexical choice, often the Greek's, as if it were a different reading.

That is good enough to publish as "reviewed" with spot fixes, plus a targeted sweep of the roughly 131 paired s/t candidates. The exception is the chapters whose installed canonical rows are merged or duplicated (Prov 4, Song 6, Eccl 4, Ps 12/13 and the others in pattern B). The owner should decide whether to fix the SYNO-W canonical map before those chapters are called reviewed, because fixing it later means rebuilding their link files.
