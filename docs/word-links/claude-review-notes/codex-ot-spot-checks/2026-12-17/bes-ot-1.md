# BES OT word links: spot-check 1

Ref `origin/codex/bes-ot-drafts`, read-only.

- **Chapters checked (13):** Genesis 1, 31, 49; Exodus 15, 20, 28; Leviticus 5, 16; Numbers 23, 24; Deuteronomy 6, 32, 33
- **Verses checked:** 429. I read every verse. All of them have complete accounting, and no Spanish word is left without a link or a note.
- **Problems found:** 44 in 13 verses: 2 link problems and 42 reader notes.
- **Problems per 100 verses:** 10.3 overall. For links alone the rate is 0.5. Verses with any problem: 3.0 per 100.

Problem notes per chapter: Gen 1: 0; Gen 31: 3; Gen 49: 9; Exod 15: 0; Exod 20: 0; Exod 28: 0; Lev 5: 0; Lev 16: 4; Num 23: 0; Num 24: 0; Deut 6: 0; Deut 32: 9; Deut 33: 17.

## Link problems

- Exod 28:8 | אֲפֻדָּתוֹ | tejido | Wrong link. אֲפֻדָּה is "(its) ephod". "Tejido" belongs to חֵשֶׁב, the woven band, and the group for עָלָיו has taken "el efod". The parallel verse 39:5 is linked correctly. | Link חֵשֶׁב = "El cinturón tejido", אֲפֻדָּתוֹ = "el efod", עָלָיו = "sobre".
- Deut 32:16 | יַקְנִאֻהוּ | Dieron … el honor que pertenecía al Señor | Missed link. BES's paraphrase translates "they made him jealous", and "al Señor" renders the suffix. Instead the 7 Spanish words are noted as added and the verb as "replaced". | Link the verb to the paraphrase.

## Reader notes (shown raw when a reader taps the word; the bracket count is the number of notes)

- Gen 31:53 | יִשְׁפְּטוּ | Que … juzgue | [3] "agrees … with [S] at gen-31-53a. G also has…". Internal codes. | Name the witness in words and drop the id.
- Gen 49:10 | שילה | aquel a quien pertenece | [5] "gen-49-10 [S] BES expresses a possessor…". Codes. | Same fix.
- Gen 49:26 | (הוֹרַי עַד) | de las montañas antiguas | [4] "The mountain reading has no secure equivalent in the installed wording." This is jargon, and it doesn't say what the Spanish follows. | Say "BES reads 'ancient mountains' with the Septuagint. The Hebrew has 'my progenitors'".
- Lev 16:1 | בְּקָרְבָתָם | con fuego no autorizado | [4] "as in lev-16-1 [G]". Codes. | Witness name, no id.
- Deut 32:5 | לוֹ | n/a (Hebrew side) | [1] "No separate affected party." This says nothing a reader can use. | Write a sentence.
- Deut 32:13 | וַיֹּאכַל | y lo alimentó | [4] "deut-32-13 [S] The Spanish gives…" and "deut-32-13 The displayed verb…". Codes. | Witness name, no id.
- Deut 32:44 | וְהוֹשֵׁעַ | junto con Josué | [4] "deut-32-44 [S] BES gives Joshua, also as in G." and "The installed name is Hoshea". Codes and jargon. | Use plain words.
- Deut 33:2 | מֵרִבְבֹת קֹדֶשׁ; אַף (33:3) | desde Meriba-Cades; su ira devastó | [8] Five notes carry "deut-33-2b". Three say "devastation has no secure match to the affection predicate", which a reader can't follow. | Plain wording.
- Deut 33:12 | (none) | por el Altísimo | [3] "deut-33-12 BES uses a divine title…". Code. | Drop the id.
- Deut 33:17 | שׁוֹרוֹ | un toro | [3] "deut-33-17 BES gives a bull as in Q, S and G…". Codes. | Witness names.
- Deut 33:23 | יְרָשָׁה | serán suyos | [3] "deut-33-23 [G] … also as in S" and "The installed text gives a command." Codes. | Witness names.

Debatable, not counted:

- **Gen 31:53:** "juzgue" is left unlinked as following the Samaritan. A singular verb is the normal Spanish rendering of the Masoretic plural with God as subject, and the registry counts 0 of 5 translations following the variant. This is over-cautious but allowed by the README.
- **Lev 16:16:** בְּתוֹךְ = "a pesar de" is interpretive (the BSB has "surrounded by").
- **Names for a suffix left unlinked:** Exod 20:20 Dios, 28:43 Aarón, Lev 16:17 Aarón, Num 23:17 Balac. The BSB on main follows the same convention.

The following were all handled correctly:

- **Numbering:** Gen 31:55, Deut 32:45→46 (Moisés moved) and Deut 33:3→2 (עַמִּים moved).
- **Every registered variant place:** gen-49-4/10/20, exod-20-18, num-23-2/20, num-24-7/17, deut-32-8/13/15/19/31/35/43/44, deut-33-2/3/8/12/17/23/28. In each case the source-text or variant call matches the Spanish, and nothing was linked where BES follows another witness.

## Systematic patterns (all 39 published BES files)

1. **Witness codes and place ids in reader notes.** 1,700 notes in 479 verses across 35 books contain `[G]`, `[S]` or `[Q]`. The BSB on main has none. Counting bare place ids as well, the figures are 2,305 notes in 552 verses. The worst books are 1 Samuel (250 with brackets), 2 Samuel (203) and Ezekiel (184). Examples:
   - Deut 32:44: "deut-32-44 [S] BES gives Joshua, also as in G."
   - 1 Sam 10:1: "1sam-10-1 BES adds the first rulership phrase through the repeated anointing with the Greek [G]."
   - 1 Chr 18:6: "1chr-18-6 [G] BES includes garrisons."

   The fix is mechanical. Map G, S and Q to Septuagint, Samaritan Pentateuch and Dead Sea Scrolls, and strip the leading id, since `variantReadings` already carries it. The BSB on main also has place ids in 748 notes, so the id stripping would help there too.
2. **Notes too terse to help.** 6,908 notes (2,940 distinct) are 3 words or fewer. Many are fine, such as "Subject implicit.", but a share say nothing:
   - "Danger supplied." (27; Dan 6:27 "del peligro")
   - "Heart supplied." (24; Isa 45:22)
   - "Single title." (22; Amos 7:4 יְהוִה)
   - "No explicit all." (32; 1 Chr 18:4)

   My Torah chapters have only one of these (Deut 32:5). They are concentrated in other books.
3. **"Installed" jargon.** 93 BES notes in 48 verses (the BSB has 208), for example "the installed wording/pointing/text". This is minor.

I found no systematic wrong-link pattern. Grouping, the object marker, construct chains, negatives and clitics follow the README throughout my chapters.

## Verdict

The links themselves are ready to be called reviewed. In 429 verses of narrative, law and hard poetry (Gen 49, Num 23–24, Deut 32–33) I found one wrong link (Exod 28:8) and one missed paraphrase (Deut 32:16). BES's free renderings are matched sensibly, and verse shifts and variant places are handled to spec. What a reader would actually notice is the notes. At about 2% of verses, tapping a word shows text like "deut-32-44 [S] BES gives Joshua, also as in G." or "…no secure match to the affection predicate". A few hundred other verses show stubs like "Danger supplied." I'd go live as "reviewed" once a one-pass script has rewritten the `[G]/[S]/[Q]` codes and leading place ids into witness names. That script plus a skim of its output is a small job, not a reason to hold the set back. Exod 28:8, Deut 32:16 and the terse notes can be spot-fixed after release.
