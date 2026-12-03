# SYNO-W sense-shift pass (pack 11): peer review

Scope: all 10 verses of pack 11 (10 chapter files: Matthew 8, 11, 16, 23; Luke 7, 15, 18; John 9, 12; Romans 2), the consistency sweep that closes the pass, with one hint per verse in `hints11.json`. I read each verse against the Nestle 1904 Greek, the printed TR and the Russian as displayed. I checked every author change, every hinted pair the author left unchanged, and every other `g`, `s`, `t` and `h` line for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. The parallels the hints name were read in fresh `totext --all` dumps of all 260 registered SYNO-W chapters, made after packs 01–10 were registered (`peer-11/reg/`): Luke 7:6, Heb 5:13, Luke 14:31 (zero copula → pronoun); Mark 8:36, Luke 9:25 (повредит); Luke 11:43, 20:46, Mark 12:38 (народных собраниях); Acts 23:19, James 4:14, John 10:6, Acts 17:20 (что … такое); Matt 27:23 (γάρ → же).

The original pack (`syno3/pack11.txt`) is identical to the author's `work-11/pack11.orig.txt`, and every pack block was identical to the fresh registered dump before editing. The peer pack (`peer-11/pack11.txt`, from the author's copy `peer-11/pack11.author.txt`) is unchanged from the author's. It was compiled with `pack.py apply` (real `fromtext`): 10 chapters, `chapters failing: 0`. All 10 compiled files are byte-identical to the author's `work-11/out/`. A `totext` round trip (`peer-11/outtxt/`) differs from the registered dump only in the pack verses (8 of them; Matt 16:26 and John 12:26 are unchanged). Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 10 |
| Author changes checked | 8 verses: 6 new `g` lines (6 Greek tokens newly linked), 2 `t` folds (Luke 15:26, 18:36 такое), 1 over-claim removed (Rom 2:1, 2 new `t` lines), 3 reasons rewritten (Matt 11:16 `t и`, Luke 18:36 `s 6`, John 9:30 `s` line), 2 `s` lines narrowed |
| Author changes confirmed | All of them; none reversed or reworded |
| Hinted pairs left unchanged by the author | 2 (Matt 16:26, already linked by pack 09; John 12:26 `t Мой#1`), both confirmed |
| TR claims checked | 6, all correct (Matt 11:16 καὶ προσφωνοῦσι … ἑταίροις αὐτῶν; Matt 23:7 Ῥαββί twice; Luke 7:32 καὶ λέγουσιν and the second ὑμῖν; John 12:26 καὶ ἐάν and no μου with ὁ πατήρ; Rom 2:1 absolute ὁ κρίνων twice) |
| Peer changes | 0 |

## Changes made

None. I found no wrong link, over-claim or false reason in the author's pack.

## Author decisions confirmed (not obvious)

- **Matt 8:8, εἰμί → я.** "οὐκ εἰμὶ ἱκανός" → "я недостоин" is a finite zero copula whose first person survives only in я. This is the same phrase and link as registered Luke 7:6 (`g 27 = я`) and Matt 3:11 (`g 18 = я`), and README rule 4 as in Heb 5:13 and Luke 14:31. `t Ты` beside the linked вошел stays, as in Luke 7:6.
- **Matt 11:16, `t и` reason.** The printed TR reads παιδαρίοις ἐν ἀγοραῖς καθημένοις, καὶ προσφωνοῦσι τοῖς ἑταίροις αὐτῶν (KJV "and calling unto their fellows"). The Russian и stands where the first TR καί stands, so the new rule-9 reason is true. The pack-09 rule-9 link ἑτέροις → товарищам and `t своим` also stay correct.
- **Matt 23:7, ἐν → в and ἀγοραῖς → народных собраниях.** This now matches registered Luke 11:43, 20:46 and Mark 12:38 token for token; TR has the same words (KJV "in the markets"). `s 8` ὑπό is now true: Russian makes люди the active subject of звали. `t их` carries only the implied subject of the passive καλεῖσθαι, so the strictness rule keeps it `t`; `t учитель#1` correctly names the doubled TR Ῥαββί (KJV "Rabbi, Rabbi").
- **Luke 7:32, ἀγορᾷ → улице and εἰσιν → Они.** Both match registered Matt 11:16 (`g 12 = улице`, `g 7 = Он`). εἰσιν is a finite copula, so README rule 4 applies; мы/вы stay `t` beside their own linked verbs. The TR reasons on `t и#0` (καὶ λέγουσιν, KJV "and saying") and `t вам#1` (ἐθρηνήσαμεν ὑμῖν, KJV "mourned to you") are true.
- **Luke 15:26 and 18:36, такое folded into τί with εἴη left `s`.** In "что это такое" the copula is zero; "что это было такое" shows that такое is not the copula. Folding такое into the interrogative matches John 10:6 (τίνα → что такое, with ἦν `s`), the closest structural parallel (an indirect question with a copula). It also matches James 4:14 and the pack-07 decision. Acts 23:19 (`g 12 13 = что такое`, copula inside the group) and Acts 17:20 (θέλει εἶναι → такое) use other styles; these are left for a global decision. The rewritten Luke 18:36 `s 6` reason is accurate.
- **John 9:30, καί(18) → а.** The adversative καί "and yet" (KJV "and yet he hath opened") is rendered а; TR has the same word. The narrowed `s 3 6 8 11` line is accurate. "Explanatory particle" is not wrong, but the old "inference particle" was not wrong either: from memory, BDAG lists this γάρ ("why, …") with the inferential/emphatic uses.
- **John 12:26, `t Мой#1` and `t И`.** I agree with the author and with the pack-05 peer that the printed TR reads τιμήσει αὐτὸν ὁ πατήρ, with no μου. The KJV "my Father" follows the English/Vulgate tradition ("Pater meus"), not a TR word. The printed TR has καὶ ἐάν before the second conditional; the KJV leaves that καί untranslated.
- **Rom 2:1, τὸν ἕτερον → другого#1 only.** τὸν ἕτερον is the object of κρίνεις alone. πᾶς ὁ κρίνων and the closing ὁ κρίνων are absolute in N1904 and TR (KJV "whosoever thou art that judgest", "thou that judgest"). So the other two другого are objects that Russian supplies, not repeats of a word the Greek leaves understood in a parallel clause (README rule 7 does not reach them). Both new `t` reasons are true, and the dropped note was pipeline text.
- **Matt 16:26.** The hinted ζημιωθῇ → повредит is already `g 13` (pack 09), identical to Mark 8:36 and Luke 9:25. The other lines are correct (`t за` is the Russian preposition of "выкуп за душу").
- **Unchanged lines in all 10 verses.** I read every other line for meaning and found nothing that is clearly wrong.

## Uncertain

- **John 9:30, γάρ(8) / emphatic и ("это и удивительно").** From memory, BDAG groups this γάρ with Matt 27:23 τί γὰρ κακὸν ἐποίησεν, and registered SYNO-W links that γάρ to the emphatic же. Also from memory, Slavonic has бо where Synodal has и. A link γάρ → и is therefore arguable. The и can equally be read as part of the Russian identificational idiom ("это и есть …") that renders ἐν τούτῳ τὸ θαυμαστόν. Function-word pairs are out of scope unless clearly wrong, so I left `s`/`t`. The `t и` reason ("no separately printed counterpart at this position") is boilerplate and loose, because γάρ does stand there.
- **Luke 7:32, `g 10 ἅ = которые`.** Russian "которые сидят …, кличут … и говорят" follows printed TR τοῖς … καθημένοις καὶ προσφωνοῦσιν … καὶ λέγουσιν, where которые would render the article τοῖς(3), as registered Luke 20:46 τῶν → которые. I left the registered link because ἅ is a relative with the same referent, its verb говорят is in that clause, and registered Matt 11:16 links ἃ → которые the same way. Moving it would split the two parallels.
- **Rom 2:1, `g 8 9 = тем же + каким`.** The "same" sense of же is a Russian addition, and тем же is the correlative of каким. It is registered and not clearly wrong, so I left it.

## Follow-ups outside the pack (not edited)

- **Baptist "я недостоин" (οὐκ εἰμὶ ἱκανός).** Matt 3:11 links the zero copula to я. Mark 1:7 (`t я`) and Luke 3:16 (`t я#1`) still keep `s` + `t`. The Mark 1:7 reason even says that я is "the overt subject encoded in the actual first-person copula". With Matt 8:8 now linked, these two are the remaining inconsistencies of this exact phrase.
- John 8:47 ἐστέ / вы ("что вы не от Бога") is still `s` + `t`, as the pack-06 peer noted. A broad scan of the fresh dumps finds many more finite zero copulas left `s` beside a `t` subject pronoun (for example Matt 4:3 and Luke 4:3 εἶ / Ты, Luke 5:8 εἰμι / я). README rule 4 permits either choice, so a global decision would be needed before anyone sweeps them.
- After this pack, every ἀγορά noun in SYNO-W is linked (Matt 11:16, 20:3, 23:7; Mark 6:56, 7:4, 12:38; Luke 7:32, 11:43, 20:46; Acts 16:19, 17:5, 17:17), and every "что (это) такое" verse links такое (Acts 17:20 and 23:19 in their own styles).
