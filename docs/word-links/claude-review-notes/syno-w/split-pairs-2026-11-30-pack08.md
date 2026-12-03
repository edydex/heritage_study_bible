# SYNO-W split-pair pack 08 (2 Corinthians 8 – Ephesians 3), author review (Claude)

Method: each of the 48 verses in pack 08 (13 chapter files) was read against the Nestle 1904 Greek and the Russian text as given. Every scanner hint and every other Greek `s` + Russian `t` pair was checked, and the other lines of each verse were read for meaning. Decisions follow the earlier pass (split-pairs-2026-11-20.md) and packs 01 and 04. TR (Scrivener) readings were named only where certain.
Compile: `pack.py apply` rebuilt all 13 touched chapters, `chapters failing: 0`. Nothing was registered.
Edits are recorded as per-verse ops in `ops08.py`, which `../tools-01/apply_ops.py` applies to `pack08.orig.txt` to produce `pack08.txt`.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 |
| Verses changed | 39 (37 with new links; Gal 6:1 with a fold only; Gal 4:15 with a TR reason only) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 51 `g` lines (52 Greek tokens newly linked); 44 `t` lines dropped and 4 narrowed (2 Cor 8:14 `а после` → `после`; 2 Cor 11:12 `в том` → `том`; 2 Cor 12:16 `брал с вас` → `с`; Eph 1:18 `и#0 просветил` → `и#0`) |
| Other fixes | 2: a `t` word folded into the link it belongs to (Gal 6:1 чтобы with μή "lest", as 2 Cor 12:6); 1 `t` reason rewritten to name the TR word the Russian follows (Gal 4:15 Как = TR τίς) |
| Candidates left unchanged, TR/textual | 1 pair inside a changed verse: Gal 4:15 (ποῦ / Как = TR τίς). No whole verse was left for a textual reason. |
| Candidates left unchanged, "does not render" | 9 whole verses (2 Cor 8:12, 8:13, 9:2, 11:7; Gal 2:20, 3:17, 5:13, 6:6; Eph 3:6), plus hinted or paired words kept inside 10 changed verses (2 Cor 8:4 в; 9:13 видя; 10:2 δέ/чтобы; 11:5 что; 11:8 хотя; 12:16 δέ/что; 13:4 ἐκ, также; 13:7 δέ(1), и; Gal 4:15 οὖν; Eph 1:15 о) |

Inside changed verses, supplied copulas, correlatives (то, том, тот, для того), case prepositions (с, о, для, на, к, по before a Greek bare case) and TR words (принять = δέξασθαι, похвалившись = τῆς καυχήσεως, хотя#0 = εἰ, и#1 = καί) were left as `s`/`t`.

## Changed verses

- 2 Cor 8:2 — s εἰς(17) + t в; s ἁπλότητος(21) + t радушия → g 17 = в; g 21 = радушия — "overflowed into the wealth" = "преизбыточествует в богатстве"; ἁπλότης "generosity" rendered "warmheartedness" (sense-shift noun, as Titus 1:12).
- 2 Cor 8:4 — s χάριν(6) + t дар → g 6 = дар — χάριν stands in both texts and is rendered "gift"; принять stays t as TR δέξασθαι, which makes the gift its object.
- 2 Cor 8:6 — s εἰς(11) + t у → g 11 = у — εἰς ὑμᾶς = у вас (Gal 4:11).
- 2 Cor 8:14 — s ἵνα(11) + t а после → g 11 = а; t после; s 12 — purpose ἵνα rendered by coordination (Luke 20:14); после is a Russian time contrast with Ныне and καί "also" has no Russian word.
- 2 Cor 8:18 — s ἐν(9) + t за → g 9 = за — praise "in the gospel" rendered as praise "for the gospel work" (2 Tim 2:9 ἐν → за).
- 2 Cor 8:22 — s δέ(1) + t и#0 → g 1 = и#0 — continuative δέ rendered additive "also", as δέ → также in the parallel 8:18.
- 2 Cor 8:23 — s εἰς(6) + t у → g 6 = у — εἰς ὑμᾶς = у вас.
- 2 Cor 9:4 — s ἐν(17) + t с → g 17 = с — ἐν τῇ ὑποστάσει = с такою уверенностью; the phrase hangs on похвалившись, which stays t as TR τῆς καυχήσεως.
- 2 Cor 9:5 — s καί(22) + t а → g 22 = а — καί before the negated alternative rendered "а не".
- 2 Cor 9:12 — s διά(17), πολλῶν(18) + t во многих → g 17 = во; g 18 = многих — Synodal construes πολλῶν as "many people", a reading of the same Greek (Luke 24:12 precedent).
- 2 Cor 9:13 — s εἰς(24 27) + t с, со → g 24 = с; g 27 = со — κοινωνία εἰς "sharing toward" rendered "общение с".
- 2 Cor 10:2 — s τό(2) + t чтобы → g 2 = чтобы — the article of the articular infinitive rendered чтобы (Matt 2:13, Acts 26:18).
- 2 Cor 10:9 — s ὡς ἄν(3 4) + t что → g 3 4 = что — "as if" rendered by the content conjunction, ὡς read as "that" (Luke 4:41).
- 2 Cor 10:11 — s ἐσμεν(6) + t мы; s δι’(9) + t в → g 6 = мы; g 9 = в — zero copula whose person survives only in мы; "through letters" = "в посланиях" (1 Thess 4:14).
- 2 Cor 11:3 — s εἰς(24) + t во → g 24 = во — εἰς Χριστόν = во Христе.
- 2 Cor 11:5 — s γάρ(1) + t Но → g 1 = Но — the only connective, rendered adversatively; TR also has γάρ.
- 2 Cor 11:8 — s ἐσύλησα(2) + t причинял издержки → g 2 = причинял издержки — the main verb "I robbed" rendered mildly as "caused expenses" (the s and t reasons already said so).
- 2 Cor 11:12 — s ἐκκόψω(6) + t не дать; s ἐν(13) + t в том → g 6 = не дать; g 13 = в; t том — "cut off the occasion" = "не дать повода"; ἐν ᾧ is split into "чем … в том", where в carries ἐν and том is the correlative.
- 2 Cor 11:17 — s κατά(3) + t в#0 → g 3 = в#0 — κατὰ Κύριον = в Господе (Luke 15:14 κατά → в).
- 2 Cor 12:12 — s κατειργάσθη(5) + t оказались; s ἐν(6) + t перед → g 5 = оказались; g 6 = перед — the main predicate "were performed" rendered "proved evident" (Luke 8:23); ἐν ὑμῖν = перед вами.
- 2 Cor 12:16 — s ὑμᾶς(10), ἔλαβον(11) + t брал с вас → g 10 = вас#1; g 11 = брал; t с — Synodal reads "I took (money) from you" for "I caught you" but renders both words (Jas 4:11); с marks the new role.
- 2 Cor 13:4 — s ἐξ(3) + t в#0; s εἰς(23) + t в#2 → g 3 = в#0; g 23 = в#2 — "out of weakness" = "в немощи"; εἰς ὑμᾶς = в вас.
- 2 Cor 13:7 — s δέ(22) + t хотя бы → g 22 = хотя бы — the only connective of the last clause, contrast rendered as concession.
- Gal 2:2 — s αὐτοῖς(6) + t там; s δέ(16) + t и#1 → g 6 = там; g 16 = и#1 — "to them" (the Jerusalem believers) rendered by the place (Acts 13:1 οὖσαν → тамошней); δέ rendered и (the s reason already named it).
- Gal 2:6 — s ἀπό(0) + t в; s γάρ(19) + t И#1 → g 0 = в; g 19 = И#1 — "from those reputed" = "в знаменитых"; γάρ is the only connective of the renewed clause (1 Cor 15:41).
- Gal 2:21 — s γάρ(7) + t а → g 7 = а — the only connective, rendered as a transition; TR also has γάρ (Mark 16:4).
- Gal 4:9 — s πῶς(9) + t для чего; s γνωσθέντες ὑπὸ Θεοῦ(6 7 8) + t получив познание от Бога → g 9 = для чего; g 6 = получив познание; g 7 = от; g 8 = Бога#1 — rhetorical "how" rendered "why"; "being known by God" rendered as "receiving knowledge from God", voice changed but every word rendered (Rom 6:17).
- Gal 4:15 — t Как reason → names TR τίς — Как follows TR τίς οὖν ἦν, as the paired s 0 reason already said; N1904 ποῦ stays s.
- Gal 4:18 — s ζηλοῦσθαι(2) + t ревновать → g 2 = ревновать — passive "to be courted" rendered actively, voice changed (Rom 8:24).
- Gal 5:5 — s γάρ(1) + t а → g 1 = а — the only connective, rendered as a transition; TR also has γάρ.
- Gal 5:12 — s ἀποκόψονται(2) + t удалены были → g 2 = удалены были — the verb of the wish "cut themselves off" rendered "be removed".
- Gal 6:1 — g 19 = не + t чтобы → g 19 = чтобы + не — μή "lest" = чтобы … не (2 Cor 12:6); καί(20) stays s.
- Gal 6:11 — s πηλίκοις(1) + t как много → g 1 = как много — "with what large letters" read as "how much I wrote"; γράμμασιν stays s.
- Gal 6:12 — s εὐπροσωπῆσαι(2) + t хвалиться → g 2 = хвалиться — "make a good showing" rendered "boast" (sense-shift verb, no variant).
- Gal 6:14 — s γένοιτο(3) + t желаю → g 3 = желаю — the optative μὴ γένοιτο rendered as the speaker's wish "не желаю".
- Eph 1:12 — s εἶναι(2) + t послужить → g 2 = послужить — εἶναι εἰς ἔπαινον "to be for praise" = "послужить к похвале".
- Eph 1:15 — s Κυρίῳ(10) + t Христа → g 10 = Христа — both Greek texts have Κυρίῳ; Russian names the same person by another title (1 Cor 7:15 Θεός → Господь).
- Eph 1:18 — s πεφωτισμένους(0) + t и#0 просветил; s ἐν(25) + t для → g 0 = просветил; g 25 = для; t и#0 — the passive participle "enlightened" rendered as an active verb with God (1:17) as subject; ἐν τοῖς ἁγίοις = для святых.
- Eph 1:19 — s εἰς(8) + t в → g 8 = в — εἰς ἡμᾶς = в нас.

## Left unchanged

- 2 Cor 8:12 — что is the relative object of имеет, parallel to чего in the second clause, which has no ἐάν; кто stays t as TR τις.
- 2 Cor 8:13 — чтобы#1 repeats the purpose frame of ἵνα, while ἐξ "on the basis of" is not rendered; а stays t as TR δέ.
- 2 Cor 9:2 — перед is the case preposition for the bare dative Μακεδόσιν (ὑπέρ is the instrumental вами), and и#0 replaces the relative ἥν.
- 2 Cor 11:7 — ли is the Russian yes/no question particle, while Ἢ "or" ties the question to the argument and has no Russian word (as Matt 7:9); тем, что comes from the participle.
- Gal 2:20 — в is the preposition for the objective genitive (верою в Сына), while ἐν(15) is rendered by the instrumental верою.
- Gal 3:17 — что introduces the content after то, and δέ has no Russian word.
- Gal 5:13 — к угождению is a Russian supply for the dative τῇ σαρκί, while εἰς is rendered by the instrumental поводом.
- Gal 6:6 — с is the case preposition for the dative partner τῷ κατηχοῦντι, while ἐν is rendered by the instrumental добром.
- Eph 3:6 — и#0 is the emphatic "even" before язычникам, while καί(4) is rendered by a comma.
- 2 Cor 8:4 (changed verse) — в belongs to "участие в служении" (the genitive τῆς διακονίας), while εἰς τοὺς ἁγίους is rendered by the dative святым.
- 2 Cor 9:13 (changed verse) — видя adds a verb of seeing where διά "through" has no Russian word; the two do not mean the same.
- 2 Cor 10:2 (changed verse) — δέ(1) has no Russian word; чтобы now renders the article τό.
- 2 Cor 11:5 (changed verse) — что is the complementizer Russian needs for the infinitive ὑστερηκέναι, not a rendering of γάρ.
- 2 Cor 11:8 (changed verse) — хотя pairs with s καί(4) of 11:9, whose block is not in this pack; left for that verse.
- 2 Cor 12:16 (changed verse) — что is the complementizer after Положим, not δέ(1).
- 2 Cor 13:4 (changed verse) — ἐκ(7 20) "from (God's power)" is rendered by the instrumental силою, and также is the additive "also", not explanatory γάρ(11).
- 2 Cor 13:7 (changed verse) — чтобы#0 opens the content clause of the infinitive (δέ(1) has no Russian word), and и is the emphatic "even" before не тем.
- Gal 4:15 (changed verse) — οὖν(1) has no Russian word; Как follows TR τίς.
- Eph 1:15 (changed verse) — о#0 and о#1 are the prepositions Russian needs after услышав for the accusative objects; κατά(5) is absorbed into вашей.
