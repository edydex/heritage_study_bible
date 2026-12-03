# SYNO-W split-pair pack 10 (Hebrews 7 – Revelation 22), author review (Claude)

Method: each of the 59 verses in pack 10 was read against the Nestle 1904 Greek and the Russian text as given. Every scanner hint and every other Greek `s` + Russian `t` pair was checked, and the other lines were read for meaning. Decisions follow the earlier pass (split-pairs-2026-11-20.md) and the peer-checked packs 01, 04 and 05; registered SYNO-W parallels were looked up in `../allfull/` (Heb 1:7, 1 John 2:3, Acts 4:24). TR (Stephanus/Scrivener) readings were checked from memory against the printed TR and KJV wording, and named only where certain.
Compile: `pack.py apply` rebuilt all 32 touched chapters, `chapters failing: 0`. Nothing was registered.
Edits are recorded as per-verse ops in `ops10.py`, which `../tools-01/apply_ops.py` applies to the original `../pack10.txt`.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 59 |
| Verses changed | 46 |
| Links added (new `g` lines for previously unlinked Greek tokens) | 78 `g` lines; 82 Greek tokens newly linked (1 token, δέ in Heb 13:22, unlinked by the wrong-link fix); 74 `t` lines removed and 2 narrowed (Heb 10:29 `t за святыню` → `t за`; Heb 13:11 `t для очищения` → `t очищения`) |
| Other fixes | 9 lines in 5 verses: 1 wrong link (Heb 13:22 же moved from δέ to γάρ); 1 double `h` head (Heb 13:22, two heads on token 12 → one); 6 reasons rewritten to name the TR word the Russian follows (1 John 3:2 только = δέ; Rev 18:20 `s 7` and `g 6` note = οἱ ἅγιοι ἀπόστολοι; Rev 22:19 и#2 = καί, книге#0 and `s 20` = βίβλου); 1 garbled article reason repaired (Rev 12:14 "At source-only12:18 …") |
| Candidates left unchanged, TR/textual | 2 whole verses (Heb 11:31 and Jude 1:16: Russian additions with no Greek source), plus kept pairs inside 5 changed verses (Heb 9:11 будущих = TR μελλόντων; 2 Pet 2:17 облака = TR νεφέλαι, вечной = TR εἰς αἰῶνα; 1 John 2:20 все = TR πάντα; 1 John 3:2 только = TR δέ; Rev 22:19 книге#0 = TR βίβλου) and 3 unchanged verses (Heb 11:32 и#0 = TR καί; 2 John 1:12 ваша = variant ὑμῶν; 3 John 1:12 вы знаете = TR οἴδατε) |
| Candidates left unchanged, "does not render" | 11 whole verses (Heb 10:1, 10:19, 11:32; 1 Pet 1:11; 2 Pet 2:7, 2:20; 2 John 1:12; 3 John 1:12; Rev 1:12, 17:6, 19:10), plus hinted or paired words kept inside 5 changed verses (Heb 10:29 ἐν/за; Heb 12:9 εἴχομεν, мы; Heb 12:25 γάρ/и, οἱ/если; 1 John 2:19 они#1 вышли; Rev 10:6 καί/что) |

Inside changed verses, supplied copulas, correlatives, case prepositions (в#0 мире in 1 John 3:17, за in Heb 10:29, в#2 in Rev 22:19), Russian-only subjects (пророк, мы, Он) and TR words were left as `s`/`t`.

## Changed verses

- Heb 7:1 — s ἀπό(15) + t после → g 15 = после — "returning from the slaughter" is rendered temporally, "after the defeat" (Matt 1:11 ἐπί → перед).
- Heb 7:15 — s εἰ(5) + t из того, что → g 5 = из того, что — εἰ of a real condition ("since") is rendered by the compound conjunction "from the fact that", as ἵνα is by "для того чтобы"; это stays t.
- Heb 7:21 — s διά(4), λέγοντος(6), πρός(7) + t потому что, сказано, о → g 4 = потому что; g 6 = сказано; g 7 = о — the phrase is rendered word for word with shifts, as registered Heb 1:7 links πρός → Об and λέγει → сказано; по чину Мелхиседека stays t (TR).
- Heb 8:8 — s γάρ(1), καί(9), ἐπί(11 16) + t Но, когда, с#0, с#1 → g 1 = Но; g 9 = когда; g 11 = с#0; g 16 = с#1 — two connectives with shifted logic and ἐπί marking the covenant party; пророк stays t.
- Heb 9:11 — s διά(7) + t с → g 7 = с — "through the tent" is rendered "with the tent"; будущих stays t (TR μελλόντων).
- Heb 9:12 — s διά(1 6) + t с, со → g 1 = с; g 6 = со — instrumental διά "by means of blood" = "с кровью".
- Heb 9:17 — s ἐπί(2) + t после → g 2 = после — "valid in the case of the dead" is rendered temporally.
- Heb 10:29 — s κοινόν(16) + t не, за святыню → g 16 = не + святыню; t за — "regarding as common" = "not regarding as holy" (litotes, as Acts 19:11); за stays t as the predicate preposition of почитает.
- Heb 11:5 — s τοῦ(3), οὐχ ηὑρίσκετο(8 9) + t так, что, не#1 стало его → g 3 = так, что; g 8 = не#1; g 9 = стало его — result-infinitive article (Matt 2:13 τοῦ → чтобы) and "was not found" in the wording of Synodal Gen 5:24; своего stays t (TR αὐτοῦ).
- Heb 11:13 — s κατά(0), ἀσπασάμενοι(14), εἰσιν(21) + t в, радовались, они → g 0 = в; g 14 = радовались; g 21 = они — preposition, a sense-shifted participle that TR also has, and a zero copula.
- Heb 11:18 — s πρός(0) + t О → g 0 = О — πρός read as "concerning", as Heb 1:7 renders it.
- Heb 11:20 — s περί(2) + t в → g 2 = в — Russian attaches περὶ μελλόντων to faith, but в governs the already linked будущее (Luke 24:12 reattachment precedent).
- Heb 11:39 — s διά(4) + t в → g 4 = в — "through faith" = "in faith" (1 Thess 4:14 διά → в).
- Heb 12:9 — s ἐνετρεπόμεθα(10), καί(19) + t боялись, чтобы → g 10 = боялись; g 19 = чтобы — the protasis verb "respected" is rendered as reverent fear, and καί as purpose (John 12:40).
- Heb 12:25 — s τόν(19) + t Глаголющего → g 19 = Глаголющего — the article "the one" from heaven, with χρηματίζοντα understood, is rendered "the Speaker".
- Heb 13:9 — s ἐν(14) + t от → g 14 = от — ἐν οἷς "by which" = "от которых" (1 Cor 8:11 ἐν → от).
- Heb 13:11 — s περί(6) + t для очищения → g 6 = для; t очищения — περὶ ἁμαρτίας "for sin"; the noun "cleansing" is a Russian addition.
- Heb 13:22 — g 1 = же; s καί(9), γάρ(10), τοῦ(5) + t и, сие; h 12 twice → g 10 = же; g 9 = и; g 5 = сие; s 1; one h 12 = не много — же stands in the καὶ γάρ clause, not in the appeal that δέ opens (wrong link); the article is rendered "this" (Jas 2:14 ἡ → эта).
- Jas 1:17 — s ἤ(20) + t и#1 → g 20 = и#1 — ἤ under a negation = "и ни" (2 Cor 9:7).
- Jas 2:3 — s ὑπό, ὑποπόδιον(24 26) + t у ног → g 24 = у; g 26 = ног — "under my footstool" is rendered "at my feet"; ему and здесь#1 stay t (TR αὐτῷ, ὧδε).
- Jas 2:9 — s ἐλεγχόμενοι, ὑπό(5 6) + t оказываетесь, перед → g 5 = оказываетесь; g 6 = перед — "convicted by the law as transgressors" = "turn out to be transgressors before the law".
- Jas 3:13 — s τὰ ἔργα(12) + t на самом деле → g 12 = на самом деле; s 13 — "his works" are rendered adverbially, "in actual deed", and это stays t as the supplied object.
- 1 Pet 2:5 — s οἰκοδομεῖσθε(5) + t устрояйте → g 5 = устрояйте — the form is read as an imperative and its voice changed (Rom 6:17 precedent).
- 1 Pet 3:20 — s διά(21) + t от → g 21 = от — "brought safely through water" is rendered "saved from water".
- 2 Pet 2:17 — s καί(4) + t и → g 4 = и — Russian conflates TR νεφέλαι with N1904 καὶ ὁμίχλαι ("облака и мглы"), so и is the N1904 καί; облака stays t.
- 2 Pet 3:5 — s λανθάνει(0), αὐτούς(2), τοῦτο(3), θέλοντας(4), ἦσαν(7), συνεστῶσα(16) + t не знают, Думающие, так, составлены → g 0 = не знают; g 2 4 = Думающие; g 3 = так; g 7 16 = составлены — Synodal reads αὐτοὺς τοῦτο θέλοντας as "them, maintaining this" and renders every word, the main verb conversely.
- 1 John 2:5 — s Ἐν(15), ἐσμεν(21) + t из, мы → g 15 = из; g 21 = мы — ἐν τούτῳ = "из сего" as in 1 John 2:3; zero copula.
- 1 John 2:19 — s ἵνα(18), φανερωθῶσιν(19) + t и через то, открылось → g 18 = и через то; g 19 = открылось — purpose rendered as consequence (Luke 20:14), and the passive made impersonal.
- 1 John 2:20 — s καί(0) + t Впрочем → g 0 = Впрочем — opening καί rendered adversatively (2 Cor 12:6 γάρ → Впрочем); все stays t (TR πάντα).
- 1 John 2:28 — s Καὶ νῦν(0 1), ἐάν(7), ἀπό(14) + t Итак, когда, пред → g 0 1 = Итак; g 7 = когда; g 14 = пред — Acts 7:34 precedent; ἐάν means "when" here, so TR ὅταν is noted on the link (Luke 15:12 precedent); "shrink from him" = "before Him".
- 1 John 3:2 — s ἐσμεν(4), καί(5), ἐάν(12) + t мы, но, когда → g 4 = мы; g 5 = но; g 12 = когда; t только reason names TR δέ — zero copula, connective, and ἐάν "when" (both texts).
- 1 John 3:17 — s καί(8), ἔχοντα(14) + t но, в#1 → g 8 = но; g 14 = в#1 — connective; "having need" = "in need" (Luke 3:11 ἔχων → у).
- 1 John 4:6 — s ἐκ(20) + t По → g 20 = По — the s reason already said ἐκ is expressed by по.
- 1 John 4:9 — s ἐν(7) + t к → g 7 = к — ἐν ἡμῖν is rendered as the direction of the love, "toward us".
- 1 John 4:16 — s ἐν(11) + t к → g 11 = к — as in 4:9.
- 1 John 4:17 — s Ἐν τούτῳ(0 1), μεθ’(5), ἵνα(7), ἐσμεν(21) + t до того, в#0, что#0, поступаем → g 0 1 = до того; g 5 = в#0; g 7 = что#0; g 21 = поступаем — "in this … that" is rendered as the degree pair "до того … что", and "we are" as "we act" (Rom 9:11 μένῃ → происходило).
- 1 John 5:8 — s οἱ(9), εἰς(11) + t сии, об → g 9 = сии; g 11 = об — anaphoric article (Jas 2:14); εἰς "with respect to" (Gal 5:10 εἰς → о).
- Rev 3:3 — s πῶς(2) + t что → g 2 = что — the interrogative of the indirect question, "how" rendered "what"; на#0 тебя stays t (TR ἐπὶ σέ).
- Rev 10:6 — s τά(15 22 29) + t что#0, что#1, что#2 → g 15 = что#0; g 22 = что#1; g 29 = что#2 — the substantivizing article is rendered by the relative, as Acts 4:24 does; все#0–2 stay t.
- Rev 10:8 — s ἐν(20) + t из → g 20 = из — the book lying open "in" the hand is taken "from" the hand.
- Rev 12:14 — s ὅπου(20) + t и#0 → g 20 = и#0; article reason repaired — the relative "where" (resumed by ἐκεῖ → там) is rendered by coordination.
- Rev 16:11 — s ἐκ(18) + t в → g 18 = в — μετανοέω ἐκ "repent of" = "раскаяться в".
- Rev 18:20 — s ἐξ(20) + t над → g 20 = над; s 7 and g 6 reasons name TR οἱ ἅγιοι ἀπόστολοι — the preposition of the already linked pronoun; "святые Апостолы" follows TR.
- Rev 18:23 — s ὅτι(29) + t и#3 → g 29 = и#3 — the second "because" is rendered as a coordinated second reason under ибо.
- Rev 21:25 — s γάρ(9) + t а → g 9 = а — explanatory γάρ rendered contrastively (Mark 16:4).
- Rev 22:19 — s ἀπό(18), ἐκ(24) + t в#0, в#1 → g 18 = в#0; g 24 = в#1; ξύλου/книге#0 and и#2 reasons name TR βίβλου and καί — partitive "share of" = "участие в"; the noun книге follows TR.

## Left unchanged

- Heb 10:1 — а marks the asyndetic contrast "а не самый образ", not the sentence connective γάρ, which Russian leaves out.
- Heb 10:19 — во is the preposition входить needs for the genitive τῶν ἁγίων, while εἰς marks the goal of the boldness, rendered by the infinitive.
- Heb 11:31 — the hint pairs two articles with the parenthesis "и проводивши их другим путем", which no Greek witness has.
- Heb 11:32 — чтобы introduces the infinitive that renders διηγούμενον and γάρ is left out; и#0 correctly follows TR καὶ Ἰεφθάε.
- 1 Pet 1:11 — на#1 repeats the one εἰς(1) for the second question, while εἰς(14) "for Christ" is fused in Христовы.
- 2 Pet 2:7 — между renders the genitive relation of τῶν ἀθέσμων (conduct "among" them), while ὑπό is rendered by the instrumental обращением.
- 2 Pet 2:20 — и#1 joins запутываются and побеждаются (participle made finite), not δέ, which Russian leaves out.
- 2 John 1:12 — но comes from making the concessive participle ἔχων finite, while καί(8) joins paper and ink; ваша follows the variant ὑμῶν, not N1904 or TR ἡμῶν.
- 3 John 1:12 — О is the topic preposition for the bare dative Δημητρίῳ and ὑπό is the instrumental; вы знаете follows TR οἴδατε, a different person from N1904 οἶδας.
- Jude 1:16 — нечестиво и беззаконно has no Greek source, and καί(9) is replaced by punctuation.
- Rev 1:12 — чтобы introduces the purpose infinitive βλέπειν, not the opening Καί; чей is Russian's interrogative recast, not the relative ἥτις.
- Rev 17:6 — что introduces the clause made from the participle μεθύουσαν, not the opening καί.
- Rev 19:10 — чтобы introduces the purpose infinitive προσκυνῆσαι, not the opening καί.
- Heb 9:11 (changed verse) — будущих follows TR μελλόντων, so N1904 γενομένων stays s.
- Heb 10:29 (changed verse) — ἐν(18) is rendered by the instrumental которою, not by за.
- Heb 12:9 (changed verse) — εἴχομεν stays s because it is recast into the passive "будучи наказываемы", and мы, если, то, ли, должны are Russian supplies.
- Heb 12:25 (changed verse) — и is the Russian "you too" particle, not γάρ(6); οἱ(18) stays s because если comes from reading the participle as a condition.
- 1 John 2:19 (changed verse) — они#1 вышли repeats the departure that ἀλλ’ ἵνα leaves elliptical.
- 1 John 2:20 (changed verse) — все follows TR πάντα, so N1904 πάντες stays s.
- 1 John 3:2 (changed verse) — только follows TR οἴδαμεν δέ.
- 2 Pet 2:17 (changed verse) — облака follows TR νεφέλαι and вечной follows TR εἰς αἰῶνα.
- Rev 10:6 (changed verse) — καί(18) is replaced by punctuation; the hinted что are the relatives now linked to the articles.
- Rev 22:19 (changed verse) — книге#0 follows TR βίβλου, so N1904 ξύλου stays s; в#2 is the preposition for the genitive τῶν γεγραμμένων.

## Uncertain (a reasonable reviewer could choose `s`/`t`)

- Heb 7:21 διά → потому что and 1 Pet 3:20 διά → от: the Russian preposition or conjunction stands in the slot of διά but states a different relation (ground, separation).
- Heb 11:20 περί → в: the link depends on accepting the Russian reattachment of περὶ μελλόντων to Πίστει.
- Jas 3:13 τὰ ἔργα → на самом деле: "на самом деле" is an adverbial idiom; the link rests on its "деле" standing for the works, which nothing else in the Russian renders.
- 2 Pet 3:5: the links follow the Synodal construal (τοῦτο as object of θέλοντας "maintaining this"); on the common reading (τοῦτο subject of λανθάνει, θέλοντας "willingly"), так and Думающие would be Russian reinterpretations.
- Rev 3:3 πῶς → что: "how" and "what" differ, but the word does the same job in the same indirect question.

## Follow-ups outside the pack (not edited)

- The garbled article reason "These actually printed articles are unexpressed in the local Russian phrases. At source-only12:18 they remain local explanations rather than transferred words." is still in 17 lines of revelation-12 and 16 lines of revelation-13 (audit minor item 20); only Rev 12:14 was repaired here.
- Rev 10:8 `g 17 = книжку` could note that the diminutive follows TR βιβλαρίδιον (N1904 βιβλίον); the link itself is right.
- Heb 11:20 `s 1` καί could note that printed TR lacks this καί, which would explain why Russian has no "и"; left as is because the reason is not wrong.
