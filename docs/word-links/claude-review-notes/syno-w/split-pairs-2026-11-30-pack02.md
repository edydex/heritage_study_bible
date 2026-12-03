# SYNO-W split-pair pack 02 (Matthew 28 – Luke 1), author review (Claude)

Method: each of the 49 verses in `pack02.txt` was read against the Nestle 1904 Greek and the Russian text as given, following the rules of `split-pairs-2026-11-20.md`.
Each scanner hint and every other Greek `s` + Russian `t` pair was checked, and every other line was read for meaning.
A split pair became one `g` link (with a short note where the sense shifts) unless the Russian follows a word N1904 lacks, in which case `s`/`t` stayed and both reasons now name that reading.
All 16 touched chapters were rebuilt with the edited verse blocks and compiled with the real `fromtext` compiler (`chapters failing: 0`); nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 49 |
| Verses changed | 37 (36 with new links; 1 with reasons only, Mark 15:36) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 46 (47 Greek tokens newly linked; 48 `t` lines removed, 9 narrower `t` lines kept for the words that remain unlinked) |
| Other fixes | 4 reason sets rewritten to name the text the Russian follows: Mark 1:34 (что#1, Христос = manuscripts adding Χριστὸν εἶναι), Mark 6:11 (s 1 3 and t кто = TR ὅσοι ἄν), Mark 14:72 (s 1: TR lacks εὐθύς), Mark 15:36 (s 3 and t и = TR τε). Also Mark 10:30 now treats ἐὰν μή as one unit (g 1 = не merged into g 0 1). |
| Candidates left unchanged | TR/textual: 1 verse (Mark 15:36), plus inside changed verses Mark 1:34 что#1/Христос and Mark 6:11 кто. Does not render: 12 verses (Mark 5:23, 5:35, 6:12, 6:33, 7:28, 8:20, 10:45, 10:49, 12:2, 12:28, 14:12, 14:58), plus 2 hint pairs inside changed verses (Mark 4:19 περί/в#1 них; Mark 15:44 δέ/что). |

Narrative καί or δέ rendered by a clause-initial "Тогда" is linked with the note `Narrative καί/δέ is rendered "Тогда".`, as in Acts 15:5, Luke 1:11, Luke 24:25 and Mark 1:26 (12 verses here).

## Changed verses

Format: Book c:v — before → after — why.

- Matt 28:7 — s εἰς(16) + t в → g 16 = в — "into Galilee" = "в Галилее", as in Mark 14:28.
- Mark 1:23 — s ἐν(8) + t одержимый → g 8 = одержимый — ἐν "in (the power of)" an unclean spirit is rendered "possessed (by)".
- Mark 1:34 — s ὅτι(17) + t что#0; s αὐτόν(19) + t что#1 Он Христос → g 17 = что#0; g 19 = Он#1; t что#1, t Христос — Synodal reads ὅτι as "that" (as in Luke 4:41) and follows manuscripts adding Χριστὸν εἶναι, so only что#1 and Христос stay unlinked.
- Mark 4:15 — s εἰσιν(2) + t означает; s καί(11) + t но к которым → g 2 = означает; g 11 = но; t к которым — the parable copula as in Matt 13:22, and additive καί rendered contrastively.
- Mark 4:19 — s καί(0) + t но в которых → g 0 = но; t в#0 которых — additive καί rendered contrastively; the added relative stays t.
- Mark 4:22 — s ἀλλ’ ἵνα(12 13) + t что#1 не → g 12 13 = что#1 не — the same negative relative as the already linked ἐὰν μὴ ἵνα of the first clause.
- Mark 5:4 — s καί(8) + t но → g 8 = но — connective split pair.
- Mark 5:7 — s καί(7) + t до → g 7 = до — idiom τί ἐμοὶ καὶ σοί = "что Тебе до меня", as in Mark 1:24 and Luke 8:28.
- Mark 6:11 — s δέξηται(5) + t примет; s ὑποκάτω(16) + t от → g 5 = примет; g 16 = от; s 1 3 and t кто now name TR ὅσοι ἄν — the same verb "receive" with TR's personal subject, and "the dust under your feet" rendered "прах от ног".
- Mark 6:39 — s καί(0) + t Тогда; s ἀνακλιθῆναι(3) + t рассадить → g 0 = Тогда; g 3 = рассадить — narrative καί, and the same verb in another voice (TR has the active ἀνακλῖναι).
- Mark 8:6 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί.
- Mark 9:12 — s πῶς(11) + t как; s ἐπί(13) + t о Нем; s ἵνα(18) + t надлежит → g 11 = как; g 13 = о; g 18 = надлежит; t Нем — "how" made comparative, ἐπί "concerning", and ἵνα with the subjunctive ("that he should") rendered as obligation.
- Mark 9:41 — s γάρ(1) + t И; s ἐστε(11) + t вы → g 1 = И; g 11 = вы — connective split pair, and a zero copula whose person survives only in вы.
- Mark 10:30 — s ἐάν(0) + t и#0; g 1 = не → g 0 1 = и#0 не — ἐὰν μή "unless" after "no one who has left" = "и не (получил бы)".
- Mark 10:35 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί.
- Mark 10:48 — s ἐπετίμων(1) + t заставляли → g 1 = заставляли; s 4 kept — the main verb "sternly told (him to be silent)" was unlinked; ἵνα is rendered by the infinitive.
- Mark 11:20 — s ἐκ(7) + t до → g 7 = до — "withered from the roots" = "засохла до корня".
- Mark 11:33 — s καί(7) + t Тогда → g 7 = Тогда — narrative καί.
- Mark 12:14 — s περί(13) + t об угождении → g 13 = об; t угождении — "about no one" = "об угождении кому-либо"; only the added noun stays t.
- Mark 13:2 — s καταλυθῇ(19) + t все это будет разрушено → g 19 = будет разрушено; s 16 17 18; t все это — the verb of the relative clause, restated positively.
- Mark 13:34 — s καί(7) + t и#0 → g 7 = и#0 — the only connective of the participle series, moved before оставляя (as in Matt 8:9).
- Mark 14:48 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί.
- Mark 14:50 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί.
- Mark 14:60 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί.
- Mark 14:63 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ, as in Acts 15:5.
- Mark 14:72 — s καί(0) + t Тогда; s ἐκ(2) + t во; s ἐπιβαλών(26) + t начал → g 0 = Тогда; g 2 = во; g 26 = начал; s 1 now says TR lacks εὐθύς — idiom ἐκ δευτέρου = "во второй раз", and ἐπιβαλών "setting to" = "began (to weep)".
- Mark 15:7 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ.
- Mark 15:14 — s γάρ(6) + t же → g 6 = же — γάρ in an indignant question.
- Mark 15:15 — s δέ(1) + t Тогда; s ἵνα(18) + t на → g 1 = Тогда; g 18 = на — purpose ἵνα rendered by на with the verbal noun, as 1 Cor 9:25 does with для.
- Mark 15:36 — s καί(3) + t и → kept as s/t; both reasons now name TR περιθείς τε — the и stands where TR has τε, while N1904's καί before γεμίσας has no Russian word.
- Mark 15:44 — s εἰ(4) + t что → g 4 = что — εἰ after a verb of wondering means "that".
- Mark 15:46 — s ἐκ(16) + t в → g 16 = в — "hewn out of rock" = "высечен в скале".
- Mark 16:7 — s εἰς(12) + t в → g 12 = в — "into Galilee" = "в Галилее", as in Matt 28:7 and Mark 14:28.
- Mark 16:15 — s εἰς(4) + t по → g 4 = по — "into all the world" = "по всему миру", as in Luke 14:21.
- Luke 1:27 — s καί(10) + t же → g 10 = же — connective split pair, as in Acts 4:33.
- Luke 1:38 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ.
- Luke 1:58 — s μετά(14) + t над → g 14 = над — "showed mercy with her" = "милость над нею".

## Left unchanged

- Mark 5:23 — и#1 joins приди and возложи (ἐλθών made finite); the request ἵνα is carried by the imperatives, not by и.
- Mark 5:35 — и joins приходят and говорят (participle λέγοντες); recitative ὅτι is rendered by punctuation.
- Mark 6:12 — и joins пошли and проповедывали (participle ἐξελθόντες); verse-initial Καί and ἵνα have no Russian word.
- Mark 6:33 — как introduces the finite clause that replaces the participle ὑπάγοντας, so it does not render the verse-initial καί.
- Mark 7:28 — у governs детей, a bare genitive in Greek; partitive ἀπό governs the crumbs and is rendered by the case of крохи.
- Mark 8:20 — оставшихся "remaining" does not render πληρώματα "full loads", which TR also has.
- Mark 10:45 — для marks the purpose of giving and governs искупления, while ἀντί governs πολλῶν, which Russian makes a genitive.
- Mark 10:49 — и#0 and и#1 join finite verbs made from the participles στάς and λέγοντες; the two sentence-opening καί have no Russian word.
- Mark 12:2 — из governs виноградника, a bare genitive in Greek; partitive ἀπό governs the fruits and is rendered by the genitive плодов.
- Mark 12:28 — и#0 and и#1 join participles made finite; the verse-initial Καί and the copula ἐστίν are different words.
- Mark 14:12 — и joins пойдем and приготовим (participle ἀπελθόντες), so it does not render ἵνα, whose clause moves next to хочешь.
- Mark 14:58 — как introduces the heard clause that replaces the genitive participle, while ὅτι(0) introduces the witnesses' quoted words.
- Mark 4:19 (hint inside a changed verse) — в#1 них is the destination of входя, not περί "concerning".
- Mark 15:44 (hint inside a changed verse) — что renders εἰ(4), not the opening δέ.

## Same pairs outside this pack (not edited)

- Mark 5:2 has the same split as Mark 1:23 (s ἐν(13) + t одержимый).
- Mark 4:16, 4:18 and 4:20 keep `t означает` with the copula unlinked, unlike Mark 4:15 and Matt 13:22.
