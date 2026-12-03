# SYNO-W split-pair pack 07 (1 Corinthians 8 – 2 Corinthians 7): independent peer review (Claude)

Scope: all 54 verses of pack 07 were read against the Nestle 1904 Greek and the Russian text as displayed, starting from the original pack (`../pack07.txt`) and the author's edited pack (`../work-07/pack07.txt`). Every author change, every candidate the author left unchanged, every scanner hint (`../hints.json`) and every other line was checked for meaning. Where a choice was a matter of convention, I checked how the registered SYNO-W chapters (`../allfull/`) handle the same construction.
TR claims were checked against the KJV wording in the repository (`scripts/bible-sources/KJVPCE-source.json`, read only) and the Stephanus/Scrivener text from memory.
Compile: `pack.py apply` on `peer-07/pack07.txt` rebuilt all 14 touched chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 (43 changed by the author, 11 left unchanged) |
| Author changes accepted | All 43 changed verses; 0 links reversed or moved |
| Verses changed by the peer | 2 (1 Cor 8:3, 2 Cor 1:11) |
| Lines changed by the peer | 1 `g` line added, 1 `s` and 1 `t` line removed (2 Cor 1:11); 2 `g` notes rewritten (1 Cor 8:3) |
| Greek tokens newly linked by the peer | 1 (2 Cor 1:11 προσώπων) |
| Author's counts confirmed (recounted by script) | 65 new `g` lines, 67 Greek tokens newly linked, 65 `t` lines dropped, 8 remnant `t` lines added |
| Pack total after the peer | 66 new `g` lines; 68 previously unlinked Greek tokens now linked; 7 remnant `t` lines |

## Changes made

- 2 Cor 1:11 — `s 10` προσώπων + `t ходатайству` → `g 10 = ходатайству` (note: "persons" rendered interpretively as the intercession of those many; no Greek witness differs) — the author linked ἐκ → по but left по's own noun as a Russian addition, which is inconsistent: по governs ходатайству, so "по ходатайству многих" maps one-to-one onto ἐκ πολλῶν προσώπων (ἐκ → по, πολλῶν → многих already linked, προσώπων → ходатайству). Both texts have προσώπων, and the noun stands in its slot and role, so it follows the sense-shift precedents the author applied in this same pack (1 Cor 8:3, 2 Cor 6:5 изгнаниях, 7:7 усердии) and Titus 1:12, Acts 2:24.
- 1 Cor 8:3 — `g 7` note "The perfect passive "has been known (by him)" is rendered as knowledge given to him." → "Synodal renders the perfect passive "has been known (by God)" interpretively as knowledge given to him; no Greek witness has a verb of giving here." — the link stands; the note now says plainly that the roles differ and why the link is still made.
- 1 Cor 8:3 — `g 8` note "… rendered by Synodal agentive от, now with "given"." → "ὑπό marking the agent of the passive is rendered by от, the Synodal agent marker (as Mark 1:9), here naming the giver." — the old wording was unclear; registered Mark 1:9 links ὑπό → от ("крестился от Иоанна").

## Author decisions confirmed that were not obvious

- **1 Cor 8:3 ἔγνωσται → "дано знание", ὑπ’ → от (linked, not an over-claim).** The earlier reviewer's `s`/`t` said the Russian has a different proposition (he is given knowledge, not known). That is true, but no Greek witness has a giving verb (the known variants only omit τὸν Θεόν or ὑπ’ αὐτοῦ), so "дано знание" can only be Synodal's interpretive rendering of the one predicate, with the same participants: God is the agent (ὑπ’ αὐτοῦ → от Него, the pronoun already linked) and the man the affected party. This is the convention of Luke 8:23 κατέβη → поднялся, Acts 2:24 ὠδῖνας → узы and Acts 7:53 διαταγάς → служении. It is not an over-claim in the README sense (no other Greek word's rendering is folded in). Leaving it `t` would tell the reader the Russian predicate has no Greek source. See Follow-ups for Gal 4:9.
- **2 Cor 1:11 ἐκ → по.** Accepted, with προσώπων now linked too (above). Synodal follows the KJV construal ("for the gift bestowed upon us by the means of many persons thanks may be given by many"), which the registered links already assume (πολλῶν(9) → многих, πολλῶν(16) → многие, διά → the subject).
- **1 Cor 12:15–16.** εἰμί → я#1 is a zero copula whose person survives only in я, as in the six earlier precedents; я#0 correctly stays `t`, as принадлежу already carries εἰμί(9). ἐκ → к follows Gal 5:10 and 2 Cor 7:4: Greek has a preposition here (not a bare case), and Russian к is the preposition of the recast verb принадлежать. The outer οὐ → неужели is right: οὐ denies the conclusion "it is not of the body", and неужели asks it as a question expecting denial; KJV ("is it therefore not of the body?") also reads it as a question.
- **Articular-infinitive articles → conjunctions.** 2 Cor 2:13 τῷ → потому что is the clearest: the dative article marks the causal relation ("by not finding"), like τοῦ → чтобы in registered Acts 13:47 and 15:20. 1 Cor 14:39 τό → чтобы with `t о том` matches registered 1 Cor 14:1 in the same chapter (`g 9 = чтобы`, `t о#1 том` for the same "ревнуйте о том, чтобы пророчествовать") and 1 Thess 4:6 and 3:3 (τό → чтобы). 2 Cor 7:11 τό → что matches Luke 16:15 and 1 Thess 4:6.
- **Anaphoric articles → demonstratives.** 1 Cor 8:7 ἡ → такое and 2 Cor 7:11 τῷ → этом follow Jas 2:14 ἡ → эта and registered Acts 17:16 τήν → этого; KJV also has "that knowledge" and "in this matter".
- **κατὰ Θεόν → ради Бога (2 Cor 7:9, 7:10, 7:11).** Accepted. Both texts have κατά; ради is the Russian preposition in its slot with the same noun, the relation shifted from accordance to motive, as with Acts 13:38 διά → ради and 1 Cor 15:15 κατά → о. The three verses are treated alike.
- **2 Cor 6:8.** Now matches registered 6:9 exactly: ὡς → почитают with `t нас`, καί → но with `t мы`; διά → в / при matches 6:7 διά → с.
- **TR reason rewrites.** All five are correct, and the KJV wording confirms each: 1 Cor 14:25 "And thus are the secrets … and so falling down" (TR has καὶ οὕτω twice); 15:10 "the grace of God which was with me" (ἡ σὺν ἐμοί); 16:7 "but I trust" (ἐλπίζω δέ); 2 Cor 7:12 "our care for you" (σπουδὴν ἡμῶν τὴν ὑπὲρ ὑμῶν); 7:16 "I rejoice therefore" (χαίρω οὖν). In 7:12 and 7:16 the old reasons ("both compared printed editions put you as the owner", "neither compared Greek opening has it") were wrong. Linking ὑπέρ → о in 7:12 while the pronouns stay `s`/`t` follows Rev 2:9 (the word is in both texts; only its neighbour differs).
- **2 Cor 6:14 `h` heads.** The fix is the only possible one: ярмо can come only from ἑτεροζυγοῦντες, so преклоняйтесь moves to γίνεσθε.
- **Other TR words kept as `t`**, all confirmed by KJV: 1 Cor 8:2 ничего ("knoweth nothing"), 8:7 с совестью ("with conscience of the idol"), 9:15 чтобы#1 кто ("than that any man should"), 12:12 одного ("that one body"), 14:39 no μου ("Wherefore, brethren"), 16:24 Аминь; 2 Cor 2:3 вам ("I wrote this same unto you"), 2:10 кого#1 ("to whom I forgave it"), 4:17 наше ("our light affliction"), 5:18 Иисусом ("by Jesus Christ"), 7:8 ибо ("for I perceive"), 7:11 вы#0 ("that ye sorrowed").
- **Sense-shifted nouns** 2 Cor 6:5 ἀκαταστασίαις → изгнаниях (read in patristic exegesis as being driven from place to place, as the author's note says) and 7:7 ἐπιπόθησιν → усердии: both texts have the noun, no variant, same slot. Accepted.
- **Connectives with a logic shift** (1 Cor 11:7 μὲν γάρ → Итак, 14:11 οὖν → Но, 2 Cor 1:13 γάρ → И, 7:8 ὅτι → Посему): each is the only connective of its clause, TR has the same word, and the shift is noted. Accepted.

## Unchanged verses

All 11 are correct as they stand: 1 Cor 8:2, 12:3, 13:2, 13:12, 14:22, 16:24; 2 Cor 2:3, 2:14, 5:11, 5:18, 6:1. The hinted Russian words render another Greek word or relation (12:3 на belongs to the anathema phrase; 13:2 и#2 is already καί(13), ἐάν(14) is unrendered; 14:22 для#0–#3 are case prepositions for the datives; 2 Cor 2:3 и#1 is "also"; 2:14 о goes with the genitive αὐτοῦ; 5:11 что is the content conjunction; 5:18 с goes with the dative ἑαυτῷ; 6:1 как introduces the role noun). The hinted pairs the author kept inside changed verses (1 Cor 8:7 и#0, 14:25 и#1, 14:27 на незнакомом; 2 Cor 1:13 как#1, 2:13 я#0, 7:9 ἐν(15), 7:11 в#0/в#1, 7:12 πρός) are also right.

## Uncertain (accepted)

- 2 Cor 1:11 — the Greek can also be construed the RSV way ("many will give thanks … for the blessing granted us in answer to many prayers"), with "по ходатайству многих" rendering διὰ πολλῶν and "многие" rendering ἐκ πολλῶν προσώπων. The Russian fits both. I kept the KJV construal that the registered links already use, and did not remap πολλῶν(9)/πολλῶν(16).
- 1 Cor 12:12 `g 17 = хотя` for ὄντα. Russian has a zero copula, and хотя carries only the participle's concessive force. This is a structural link (like a zero copula linked to a pronoun); `s`/`t` would also be defensible. In 11:7 the same kind of participle keeps `t потому что`, because there Russian has "есть" for it.
- 1 Cor 8:3 — linked as above, but the Russian meaning differs more than in most sense-shift links. The rewritten note says so.
- 2 Cor 7:11 — the repeated какие … какое#3 stay `t` as repeats of πόσην. Under README rule 7 ("words understood again") they could link to πόσην(8); this is not a split pair and was left.

## Follow-ups outside the pack (not edited)

- Gal 4:9 (registered) has the same Synodal rendering, γνωσθέντες ὑπὸ Θεοῦ → "получив познание от Бога", still as `s 6 7 8` + `t получив познание от Бога`. Even Θεοῦ → Бога#1, which is plainly the same word, is unlinked. To match 1 Cor 8:3, it should become `g 6 = получив познание`, `g 7 = от`, `g 8 = Бога#1`.
- 1 Cor 13:12 `s 5` ἐν with `g 6 = гадательно`: grouping `g 5 6 = гадательно` would match `g 14 15 = отчасти` in the same verse. This is cosmetic and was not part of this pass.
