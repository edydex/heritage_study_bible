# SYNO-W split-pair pack 07 (1 Corinthians 8 – 2 Corinthians 7), author review (Claude)

Method: each of the 54 verses in pack 07 was read against the Nestle 1904 Greek and the Russian text as given. Every scanner hint and every other Greek `s` + Russian `t` pair was checked, and the other lines were read for meaning. Decisions follow the earlier pass (split-pairs-2026-11-20.md) and pack 01. TR (Scrivener) readings were named only where certain.
Compile: `pack.py apply` rebuilt all 14 touched chapters, `chapters failing: 0`. Nothing was registered.
The edited pack is `pack07.txt`; the untouched input is kept as `pack07.orig.txt`; `progress.md` holds the per-section log.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 |
| Verses changed | 43 (42 with new links; 1 Cor 16:7 with TR reasons only) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 65 `g` lines (67 Greek tokens newly linked); 65 `t` lines dropped, 8 left-over `t` lines written where a dropped `t` phrase was split (9:26 только; 12:12 их, и#1; 14:39 о том; 2 Cor 1:11 ходатайству; 6:8 нас, мы; 7:12 вас) |
| Other fixes | 6 verses: 1 `h` fix (2 Cor 6:14, both heads pointed at token 2); TR reasons rewritten in 5 verses (1 Cor 14:25 καὶ οὕτω; 15:10 ἡ σὺν ἐμοί; 16:7 ἐλπίζω δέ; 2 Cor 7:12 σπουδὴν ἡμῶν / ὑπὲρ ὑμῶν, where the old reasons wrongly said both editions agree; 7:16 χαίρω οὖν, where the old reason wrongly said neither text has it) |
| Candidates left unchanged, TR/textual | 1 hinted pair (1 Cor 16:7 γάρ / а = TR δέ); TR words also kept as `t` inside changed verses: 8:7 с совестью (συνειδήσει), 9:15 чтобы#1 кто (ἵνα τις), 12:12 одного (τοῦ ἑνός), 14:25 И таким образом (καὶ οὕτω), 15:10 которая (ἡ), 2 Cor 2:10 кого#1 (ᾧ), 4:17 наше (ἡμῶν), 7:8 ибо (γάρ), 7:11 вы#0 (ὑμᾶς), 7:12 наше, вас, 7:16 Итак (οὖν) |
| Candidates left unchanged, "does not render" | 11 whole verses (1 Cor 8:2, 12:3, 13:2, 13:12, 14:22, 16:24; 2 Cor 2:3, 2:14, 5:11, 5:18, 6:1), plus hinted pairs kept inside 9 changed verses (1 Cor 8:7, 14:25, 14:27; 2 Cor 1:11, 1:13, 2:13, 7:9, 7:11, 7:12) |

Inside changed verses, supplied copulas, correlatives (то, тот, так, о том), case prepositions for bare Greek cases (для, к, с, у, в, о before accusatives and datives), supplied subject pronouns and Russian emphatic и were left as `s`/`t`.

## Changed verses

- 1 Cor 8:3 — s ἔγνωσται(7) + t дано знание; s ὑπ’(8) + t от → g 7 = дано знание; g 8 = от — the only predicate, "has been known" rendered as knowledge given, with Synodal agentive от for ὑπό (Luke 8:23, Matt 14:2 precedent).
- 1 Cor 8:7 — s ἡ(4) + t такое → g 4 = такое — the anaphoric article of "the knowledge" rendered by a demonstrative (Jas 2:14 ἡ → эта).
- 1 Cor 9:15 — s ἐν(13) + t для#1 → g 13 = для#1 — ἐν ἐμοί "in my case" = "для меня"; чтобы#1 and кто stay t as TR ἵνα τις.
- 1 Cor 9:26 — s ὡς οὐκ(9 10) + t не#1, чтобы только → g 9 = чтобы; g 10 = не#1; t только — the comparison is rendered as result, and its negation moves before так exactly as не#0 does in the first clause.
- 1 Cor 11:7 — s μὲν γάρ(1 2) + t Итак → g 1 2 = Итак — the only sentence connective, explanatory rendered inferentially (Heb 7:18 μὲν γάρ precedent).
- 1 Cor 11:21 — s καί(9) + t так что → g 9 = так что — καί introducing the consequence (Matt 15:6 precedent).
- 1 Cor 11:30 — s ἐν(2) + t из → g 2 = из — partitive "among you" (1 Cor 15:12 precedent).
- 1 Cor 12:12 — s καί(6) + t но; s δέ(11) + t и#0; s ὄντα(17) + t хотя их и → g 6 = но; g 11 = и#0; g 17 = хотя; t их, t и#1 — two connective pairs, and the concessive participle rendered by its хотя clause (Acts 13:1 οὖσαν precedent).
- 1 Cor 12:15 — s εἰμί(6) + t я#1; s ἐκ(10 18) + t к#0, к#1; s οὐ(13) + t неужели → g 6 = я#1; g 10 = к#0; g 18 = к#1; g 13 = неужели — zero copula, ἐκ "of the body" after принадлежать, and the outer negation rendered as a question expecting denial.
- 1 Cor 12:16 — s εἰμί(7) + t я#1; s ἐκ(11 19) + t к#0, к#1; s οὐ(14) + t неужели → g 7 = я#1; g 11 = к#0; g 19 = к#1; g 14 = неужели — as 12:15.
- 1 Cor 12:27 — s δέ(1) + t И; s καί(5) + t а → g 1 = И; g 5 = а — two connective pairs.
- 1 Cor 14:11 — s οὖν(1) + t Но; s ἐν(15) + t для#1 → g 1 = Но; g 15 = для#1 — connective with logic shift, and ἐν ἐμοί "in my eyes" = "для меня" (as 9:15); для#0 stays t for the bare dative.
- 1 Cor 14:21 — s καί(15) + t но → g 15 = но — connective pair.
- 1 Cor 14:24 — s δέ(5) + t и → g 5 = и — the s reason already said δέ is expressed by the coordination.
- 1 Cor 14:25 — s ἐν(20) + t с → g 20 = с; s 8 and t И таким образом reasons now name TR καὶ οὕτω — "God is among you" = "с вами Бог"; the opening formula follows TR.
- 1 Cor 14:27 — s καί(13) + t а → g 13 = а — connective pair.
- 1 Cor 14:39 — s καί(6) + t но; s τό(4) + t о том, чтобы → g 6 = но; g 4 = чтобы; t о том — connective pair, and the articular-infinitive article rendered by чтобы with the correlative left t (Matt 2:13 τοῦ → чтобы).
- 1 Cor 15:10 — s εἰς(11) + t во → g 11 = во; t которая reason now names TR ἡ σὺν ἐμοί — "grace toward me" = "во мне".
- 1 Cor 15:15 — s κατά(8) + t о#1 → g 8 = о#1 — "witnessed against God" = "о Боге" (Matt 27:1 precedent); о#0 stays t for the genitive.
- 1 Cor 15:52 — s καί(16) + t а → g 16 = а — connective pair.
- 1 Cor 15:58 — s ἐν(22) + t пред → g 22 = пред — "not in vain in the Lord" = "пред Господом".
- 1 Cor 16:7 — s γάρ(9), t а reasons → name TR ἐλπίζω δέ — а follows TR δέ, and γάρ "for" is not rendered by а (Matt 24:37 precedent).
- 1 Cor 16:12 — s καί(15) + t но → g 15 = но — connective pair.
- 2 Cor 1:11 — s ἐκ(8) + t по ходатайству → g 8 = по; t ходатайству — "by means of many persons", construed with the gift, = "по ходатайству многих"; προσώπων stays s because ходатайству names the intercession, not the persons.
- 2 Cor 1:13 — s γάρ(1) + t И; s δέ(13) + t и → g 1 = И; g 13 = и — the only sentence connective (1 Cor 15:41 precedent), and the δέ of the hope clause, which Russian makes a parenthesis.
- 2 Cor 2:10 — s ἐν(15) + t от → g 15 = от — ἐν προσώπῳ Χριστοῦ = "от лица Христова".
- 2 Cor 2:13 — s τῷ(6) + t потому что → g 6 = потому что — the causal dative articular infinitive "by not finding" rendered as a causal clause.
- 2 Cor 4:2 — s ἐν(8) + t к → g 8 = к — "walking in craftiness" = "прибегая к хитрости"; the preposition follows the shifted verb (2 Cor 7:4, Gal 5:10 precedent).
- 2 Cor 4:7 — s καί(16) + t а → g 16 = а — connective pair.
- 2 Cor 4:17 — s εἰς(8) + t в → g 8 = в — εἰς ὑπερβολήν = "в … преизбытке"; κατά(6) stays s, absorbed in безмерном.
- 2 Cor 5:12 — s καί(19) + t а → g 19 = а — connective pair.
- 2 Cor 5:15 — s καί(0) + t А → g 0 = А — connective pair.
- 2 Cor 6:5 — s ἐν ἀκαταστασίαις(4 5) + t в#1 изгнаниях → g 4 = в#1; g 5 = изгнаниях — both Greek texts have the word, and Synodal renders "unsettled conditions" as "expulsions" (Titus 1:12 sense-shift precedent).
- 2 Cor 6:8 — s διά(0 4) + t в, при; s ὡς(8) + t нас почитают; s καί(10) + t но мы → g 0 = в; g 4 = при; g 8 = почитают; g 10 = но; t нас, t мы — the known pair, linked exactly as in 6:9.
- 2 Cor 6:14 — s καί(8) + t с#1 → g 8 = с#1; h 2 = преклоняйтесь → h 1 = преклоняйтесь — καί joining the two parties = "с" (Mark 1:24 καί → до); both heads had pointed at token 2.
- 2 Cor 6:15 — s πρός(4) + t между, и → g 4 = между + и — "Christ with Belial" = "между Христом и Велиаром".
- 2 Cor 7:7 — s δέ(2) + t и#0; s ἐπί(14) + t о#0; s ἐπιπόθησιν(20) + t усердии → g 2 = и#0; g 14 = о#0; g 20 = усердии — connective, shifted preposition, and the noun "longing" rendered "ardour" (no variant).
- 2 Cor 7:8 — s ὅτι(0) + t Посему; s εἰ καί(18 19) + t впрочем → g 0 = Посему; g 18 19 = впрочем — the opening connective with logic shift, and the second concession rendered as the first one is (хотя и).
- 2 Cor 7:9 — s κατά(12) + t ради → g 12 = ради — κατὰ Θεόν "godly" = "ради Бога".
- 2 Cor 7:10 — s κατά(2) + t ради → g 2 = ради — as 7:9.
- 2 Cor 7:11 — s κατά(5) + t ради; s τό(4) + t что; s τῷ(30) + t этом → g 5 = ради; g 4 = что; g 30 = этом — as 7:9; the articular-infinitive article rendered что (Luke 16:15 τό → что); the article of "the matter" rendered by a demonstrative.
- 2 Cor 7:12 — s ὑπέρ(21) + t о вас → g 21 = о; s ἡμῶν(22), t вас, s ὑμῶν(19), t наше reasons now name TR σπουδὴν ἡμῶν τὴν ὑπὲρ ὑμῶν — ὑπέρ stands in both texts, and only the two pronouns follow TR (the old reasons said both editions agree).
- 2 Cor 7:16 — s ἐν(5) + t на → g 5 = на; t Итак reason now names TR χαίρω οὖν — "confident in you" = "положиться на вас"; the old reason said neither Greek text has a connective.

## Left unchanged

- 1 Cor 8:2 — "что он" is the content clause for the infinitive ἐγνωκέναι, not εἴ, which the relative-correlative Кто … тот absorbs; ничего already noted as TR οὐδέν.
- 1 Cor 8:7 (changed verse) — и#0 is the emphatic "even" before доныне, not the connective δέ(7), which Russian replaces with a colon.
- 1 Cor 12:3 — на belongs to "анафемы на Иисуса", the rendering of the quoted cry, while both ἐν are rendered by bare instrumentals.
- 1 Cor 13:2 — ἐάν(14) has no Russian word, and the hinted и#2 is already linked to καί(13).
- 1 Cor 13:12 — "как бы" is an added approximation, while γάρ(1) is left untranslated.
- 1 Cor 14:22 — для#0–#3 are case prepositions for the four bare datives, and εἰς(3) "for a sign" has no Russian word.
- 1 Cor 14:25 (changed verse) — и#1 joins скажет to the preceding verbs (participle made finite), not ὅτι or ἐστιν.
- 1 Cor 14:27 (changed verse) — "на незнакомом" goes with языке (bare dative plus an added adjective), not with distributive κατά(4).
- 1 Cor 16:24 — и is a Russian opener, not the article ἡ(0); Аминь is already noted as TR.
- 2 Cor 1:11 (changed verse) — ходатайству names the intercession, not προσώπων "persons", and нам renders εἰς ἡμᾶς by case alone.
- 2 Cor 1:13 (changed verse) — как#1 introduces the Russian parenthesis "как надеюсь", not καί(10) or δέ(13).
- 2 Cor 2:3 — и#1 is the emphatic "also" before для всех вас, not the article ἡ(19).
- 2 Cor 2:13 (changed verse) — я#0 is the subject of имел (ἔσχηκα), while με is the subject of the finding infinitive.
- 2 Cor 2:14 — о belongs to "познания о Себе" (genitive αὐτοῦ), while διά(18) is rendered by the instrumental нами.
- 2 Cor 5:11 — что is the content conjunction for the infinitive πεφανερῶσθαι, not δέ(12).
- 2 Cor 5:18 — с belongs to "с Собою" (dative ἑαυτῷ), while διά(10) is rendered by the instrumental; Иисусом is already noted as TR.
- 2 Cor 6:1 — как introduces the role noun споспешники, not καί(2) "also".
- 2 Cor 7:9 (changed verse) — ἐν(15) is absorbed in нисколько; the hinted ради belongs to κατά(12).
- 2 Cor 7:11 (changed verse) — в#0 and в#1 are case prepositions for the datives ὑμῖν and τῷ πράγματι, and the repeated какие … какое#3 repeat πόσην, not the particles ἀλλά.
- 2 Cor 7:12 (changed verse) — πρός(23) is rendered only by the dative вам#1, and вас follows TR ὑμῶν, not N1904 ἡμῶν.
