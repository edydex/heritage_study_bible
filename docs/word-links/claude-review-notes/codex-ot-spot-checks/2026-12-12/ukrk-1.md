# Spot-check ukrk-1: UKRK (Kulish/Pulyui) OT word links

- Translation: UKRK, ref `origin/codex/ukrk-ot-pilot-20261210`
- Chapters checked: Genesis 1, 31, 49; Exodus 8, 20; Leviticus 6, 16; Numbers 16, 24; Deuteronomy 12, 32
- Verses checked: 391. Every installed Ukrainian row was read: Gen 31 + 55 + 33, Exod 32 + 26, Lev 22 + 34, Num 50 + 25, Deut 32 + 51.
- Problems found: 25. About 12 change which Ukrainian words a reader sees as a Hebrew word's rendering. The other 13 are notes or supplied-word hygiene.
- Problems per 100 verses: 6.4

## Problems

`Book c:v | Hebrew | target | what is wrong | fix`

- Gen 1:11 | עֵ֚שֶׂב | "травне, зело" | "травне" is the neuter adjective of "биллє" (= דֶּ֗שֶׁא, "grassy growth"). The group takes a word that belongs to its neighbour. | Move "травне" into the דֶּשֶׁא group.
- Gen 1:12 | עֵ֣שֶׂב | "травне, зело" | Same as 1:11. | Same fix.
- Gen 31:12 | נְקֻדִּ֖ים / וּבְרֻדִּ֑ים | "крапасті" / "пестрі й" | The mapping is crossed, and the "й" that belongs to the last color sits on the middle one. It also contradicts 31:8, where נְקֻדִּים = "Пестрі". | Map by position: נְקֻדִּים = "пестрі", וּבְרֻדִּים = "й крапасті".
- Gen 31:18 | בְּפַדַּ֣ן … אֲרָ֑ם | "у Падам-Арамі в Мезопотамії" | "в Мезопотамії" is an added gloss (Swete's Μεσοποταμία). It is identity information the Hebrew does not write. | Add a `t` note on "в Мезопотамії" naming the gloss.
- Gen 31:28 | הִסְכַּ֥לְתָּֽ / עֲשֽׂוֹ׃ | "по дурному" / "учинив єси", with "вдїявши" as `t` | The finite second-person verb renders הִסְכַּלְתָּ ("you acted foolishly"). The infinitive עֲשׂוֹ is "вдїявши". | הִסְכַּלְתָּ = "учинив єси по дурному". עֲשׂוֹ = "вдїявши". Make "таке" a `t` note.
- Gen 49:4 | עָלָֽה׃ | unlinked | The decision is `uncertain` for gen-49-4, but the source note names neither the place id nor the uncertainty. | Put "gen-49-4" and the uncertainty in the note.
- Gen 49:6 | וּבִרְצֹנָ֖ם | "в безумі свойму" (`t`) | This is a free rendering of "in their self-will" in the same slot, with the suffix rendered by "свойму". It is plainly that word's rendering. | Link וּבִרְצֹנָם = "в безумі свойму".
- Gen 49:10 | שילה; יִקְּהַ֥ת | "мир" and "чаяннє в народах" (`t`) | The decision is `uncertain` for gen-49-10, but the note lacks the place id. "чаяннє в народах" follows Swete's προσδοκία ἐθνῶν, yet the target note does not name [G]. | Add the place id, and name [G] on "чаяннє".
- Gen 49:11 | וּבְדַם־ עֲנָבִ֖ים | "у" / "червонім" (`t`), עֲנָבִים unlinked | "у червонім" ("in the red") is the rendering of "in the blood of grapes". As linked, "blood" points only at "у". | Make one group: וּבְדַם־ … עֲנָבִים = "у червонім".
- Gen 49:21 | אַיָּלָ֣ה שְׁלֻחָ֑ה … אִמְרֵי־שָֽׁפֶר׃ | all unlinked; "гіллє розкине пишним дубом" (`t`) | Kulish follows the consonant-preserving reading אֵלָה שְׁלֻחָה … אֲמִירֵי שֶׁפֶר ("a spreading terebinth/oak putting out lovely boughs"). Rule 43 was not applied. The notes only contrast "doe" and Swete. | Link אילה = "дубом", שלחה (+ הנתן) = "розкине", אמרי = "гіллє", שפר = "пишним", with a rule-43 note naming the reading.
- Exod 20:1 | אֱלֹהִ֔ים | "Господь" | Kulish follows Swete κύριος here (20:19 and 20:20 have "Бог"). The link pairs God with Lord and has no note. | Unlink with a note naming Swete, or keep the link and add the note.
- Exod 20:17 | לְרֵעֶֽךָ׃ | "є близьнього твого" | The group includes a supplied copula "є". | Make "є" a `t` note.
- Num 16:11 | כִּ֥י | "бо … що" | "бо" opens the clause ("бо що таке Арон"). It does not render כִּי ("that ye murmur"). | Make "бо" a `t` note, or move it to וְאַהֲרֹן.
- Num 16:32 | אֲשֶׁ֣ר | "що були" | The group includes a supplied copula "були". | Make "були" a `t` note.
- Num 24:8 | גּוֹיִ֣ם | "побє всї народи" | The noun group takes in an added verb and "всї". | גּוֹיִם = "народи". Make "побє всї" `t` notes.
- Num 24:15 | נְאֻ֤ם / וּנְאֻ֥ם | "се … рече" / "промовляє"; the later "рече і звіщає" is `t` | Both oracle formulae are put on the two halves of "рече-промовляє" in Balaam's clause. The second formula belongs to the man-clause's "рече" (і звіщає), as 24:3 does it. | נְאֻם = "рече-промовляє". וּנְאֻם = "рече". "і звіщає" stays `t`.
- Deut 12 (16 groups, e.g. 12:3 ×2) | bare אֶת־ … noun | e.g. "жертівники їх" | A bare object marker is joined to its noun where Ukrainian has a plain accusative. The README says it should be unlinked, and the rest of the corpus does that. See pattern A. | Unlink with the standard reason.
- Deut 12:11 | לְשַׁכֵּ֤ן | unlinked; "щоб … сьвятилось" (`t`) | This is a free rendering of the purpose infinitive. 12:5 and 12:21 link לָשׂוּם = "щоб … поставити". | Link לְשַׁכֵּן = "щоб … сьвятилось".
- Deut 32:18 | צ֥וּר | "А про скелю" | "А" is a connective with no ו behind it, inside the noun group. | Make "А" a `t` note.
- Deut 32:27 | אוֹיֵב֙ | "ворогів їх" | "їх" is a supplied possessive; there is no suffix. | Make "їх" a `t` note.
- Deut 32:29 | לְאַחֲרִיתָֽם׃ | "який конець їм буде" | The group includes a supplied copula "буде". | Make "буде" a `t` note.
- Deut 32:36 | יָ֔ד | "їх сила" | "їх" is a supplied possessive. | Make "їх" a `t` note.
- Deut 32:41 | וְתֹאחֵ֥ז | unlinked; "і … підніметься" (`t`) | The note says Ukrainian "supplies the conjunction", but the ו is on וְתֹאחֵז. The verb "rises" is a free rendering of "grasps". | Link וְתֹאחֵז = "і … підніметься", or at least correct the note.
- Deut 32:42 | תֹּאכַ֣ל | unlinked; "нагодую" (`t`) | The same verb is recast as a causative ("my sword shall eat" becomes "I will feed my sword"). | Link תֹּאכַל = "нагодую".
- Deut 32:46 | תְּצַוֻּם֙ | "ви заповідали"; the second "їх" is `t` ("independently resumes") | That "їх" renders the object suffix ־ם of תְּצַוֻּם. | Add the second "їх" to the group.

Not counted: Exod 20:10. The installed UKRK row ends after "субота Господеві, Богу твойму". The work ban and its list are missing, and the installed `public/data/translations/UKRK/exodus.json` has the same short text. The gap notes are accurate. Check the corpus against the 1903 print, because this may be an eBible text defect.

## What is right

- Cross-verse and numbering work is correct in every case I checked:
  - Gen 1:6 takes "it was so" from 1:7.
  - Gen 31:55 is physical Gen 32:1.
  - Gen 49:23 takes קַשְׁתּוֹ from 49:24.
  - UKRK Lev 6:1–22 maps to the installed Hebrew 6:8–30, with 6:22 holding 6:29–30.
  - Num 16:20 takes the second half of 16:19, and 16:32 the second half of 16:31.
  - Deut 32:45 takes the opening of 32:46.
  - Deut 32:51 holds 32:51 and 32:52.
  - Deut 12:32 is correct.
- Variant places are handled correctly:
  - Followed witnesses are unlinked with the place id and witness: gen-31-53a [S], exod-8-23 [G], exod-8-24 [G], gen-49-20 [G], num-24-17 [S], deut-32-13 [S], deut-32-44 [S]. Kulish's "Йозей" is Joshua; Hoshea is "Гозей" in Num 13:8.
  - Places where UKRK follows the Hebrew stay linked: gen-31-53b, exod-8-3, exod-20-18, lev-16-1, num-16-1a, num-16-5, num-24-7, deut-12-26, deut-32-8, deut-32-15, deut-32-19, deut-32-31, deut-32-35a/b, deut-32-43a–d.
- Prefixes, construct chains, negatives, jussive "нехай" and ketiv/qere are consistent with the README. The Lev 16:21 ידו qere is recorded in the peer note.
- Notes are mostly specific and accurate.

## Systematic patterns (grep of all UKRK published files)

**A. Bare object marker joined to its noun (convention break).** 162 groups put a bare אֶת/אֵת in a discontinuous group with its noun. In 143 of them the Ukrainian has no preposition. They are concentrated in one batch: Deut 9–16 has 100 (9:17, 10:13, 11:23, 12:16, 13:5, 14:7, 15:11, 16:8) and Exod 11–13 has 30. About 6,900 other bare markers are unlinked with a reason, as the README requires.
- Examples: Deut 9:4 אֶת־…הָאָרֶץ = "землю"; Deut 12:3 אֶת־…מִזְבּחֹתָם = "жертівники їх"; Exod 12:8 אֶת־…הַבָּשָׂר = "мясиво".
- A mechanical fix is safe. Keep the roughly 19 cases where Ukrainian needs a preposition or dative ("за", "Аронові").

**B. `uncertain` variant decisions without a place id in any note.** 66 of 189 `uncertain` decisions have none, so the reader cannot see why the Hebrew is unlinked.
- Examples: gen-49-4, gen-49-10, 1chr-1-41.
- Separately, a few `uncertain` places keep the Masoretic word linked, against the README's "leave disputed spans unlinked". 1kgs-5-11b כֹּר = "мір" is verified. A rough match suggests about 20 such places; that needs a proper check.

**C. Divine-title swaps linked without a note.** This is rare and a policy question, not clearly an error.
- אֱלֹהִים / אֱלוֹהַּ is linked to "Господь" 35 times out of about 3,600 elohim-family links, for example Gen 21:2, Exod 20:1, Judg 4:23.
- יְהוָה (qamets) is linked to "Бог" 67 times, for example Ruth 1:6, Gen ×11, Isa ×13.
- Decide whether a swap of the same referent is linked with a note or left unlinked.

**D. Free renderings left unlinked (mainly poetry).** In these cases the Hebrew word and its freely rendered Ukrainian counterpart in the same slot are both left unlinked, with a "rather than / instead / replaces" note. There are 1,229 such source notes corpus-wide (Isaiah 210, Genesis 129, Jeremiah 102), and 19 distinct ones in my chapters.
- In my chapters about a quarter were plain renderings that should be linked; they are counted above: Gen 49:6, 49:11, Deut 32:41, 32:42.
- The rest are defensible judgement calls: Gen 31:8 עֲקֻדִּים = "Крапасті", 49:9 כָּרַע = "опочинеш", Deut 12:29 יַכְרִית = "прожене", 32:23 אֲכַלֶּה = "оберну", 32:27 כַּעַס = "пиха".

**E. Supplied copulas and possessives inside groups.** This is minor and scattered: Exod 20:17, Num 16:32, Deut 32:27, 32:29, 32:36. The README gives these their own target reason.

## Verdict

Good enough to publish as "reviewed" once the spot fixes are made; no need for another full pass. In 391 verses I found no case of a Ukrainian word linked to the wrong Hebrew word outright. The few mislinks are local transpositions (Gen 31:12, 31:28, Num 24:15). Verse-boundary anchoring is exact, and variant places follow the README.

Before publishing, do three things:
1. Fix the 25 lines above.
2. Run a mechanical sweep that unlinks the object-marker batch in Deut 9–16 and Exod 11–13 (pattern A).
3. Run a sweep that adds the place id and uncertainty to the 66 `uncertain` notes, and unlinks any `uncertain` span that is still linked (pattern B).

Optionally, do a light pass over the poetic chapters (Gen 49, Num 23–24, Deut 32–33) for pattern D, to link free renderings that plainly render their Hebrew word. It is not a blocker.

