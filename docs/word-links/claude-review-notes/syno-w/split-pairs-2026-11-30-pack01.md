# SYNO-W split-pair pack 01 (Matthew), author review (Claude)

Method: each of the 48 verses in pack 01 was read against the Nestle 1904 Greek and the Russian text as given. Every scanner hint and every other Greek `s` + Russian `t` pair was checked, and the other lines were read for meaning. Decisions follow the earlier pass (split-pairs-2026-11-20.md). TR (Scrivener) readings were named only where certain.
Compile: `pack.py apply` rebuilt all 22 touched chapters, `chapters failing: 0`. Nothing was registered.
Edits are recorded as per-verse ops in `ops01.py`, which `../tools-01/apply_ops.py` applies to the original `pack01.txt`.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 |
| Verses changed | 36 (34 with new links; 22:27 and 24:37 with TR reasons only) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 39 `g` lines (40 Greek tokens newly linked); 39 `t` lines dropped (the 16:22 `t будь милостив к Себе` line became `t будь` + `t к`) |
| Other fixes | 2 verses: 4 reasons rewritten to name the TR word the Russian follows (22:27 и = καί; 24:37 но = δέ, и = καί, and the paired γάρ `s`) |
| Candidates left unchanged, TR/textual | 4 verses: 6:5 (что = TR ὅτι), 15:6 (заповедь = TR ἐντολήν), 22:27 (и = TR καί), 24:37 (но = TR δέ, и = TR καί) |
| Candidates left unchanged, "does not render" | 11 whole verses (3:3, 6:27, 9:27, 18:34, 20:28, 21:19, 26:8, 26:58, 26:73, 27:21, 27:66), plus hinted pairs kept inside 6 changed or TR verses (1:11 в, 5:12 и#1, 6:5 которые, 9:18 и#0, 25:24 и#1, 27:55 и) |

Inside changed verses, supplied copulas (будь), case prepositions (в Вавилон, к Себе, за Ним, при Мне), Russian-only coordinators (и between a participle made finite and the next verb) and the expletive не after пока/доколе were left as `s`/`t`.

## Changed verses

- Matt 1:11 — s ἐπί(9) + t перед → g 9 = перед — temporal ἐπί "at the time of" the deportation rendered "before"; в stays t for the bare genitive Βαβυλῶνος.
- Matt 2:6 — s ἡγεμόσιν(10) + t воеводств → g 10 = воеводств — the rulers of Judah rendered as the districts they govern; ἐν(8) stays s because Russian uses a genitive of comparison.
- Matt 2:13 — s μέλλει(31) + t хочет; s τοῦ(37) + t чтобы → g 31 = хочет; g 37 = чтобы — μέλλω rendered as intention (Luke 10:1), and the articular-infinitive purpose marker rendered чтобы (Acts 26:18).
- Matt 3:11 — s εἰμί(18) + t я → g 18 = я — zero copula whose first person survives only in я; ἐστιν(15) stays s.
- Matt 4:20 — s δέ(1) + t И → g 1 = И — connective split pair.
- Matt 4:22 — s δέ(1) + t И → g 1 = И — connective split pair.
- Matt 5:12 — s τούς(16) + t бывших → g 16 = бывших — the article that makes πρὸ ὑμῶν attributive is rendered by the participle (as Mark 1:36 οἱ → бывшие).
- Matt 7:9 — s ἐξ(3) + t между → g 3 = между — partitive "of you" = "между вами"; the s reason already named the Russian word.
- Matt 8:19 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then"; TR also has καί.
- Matt 8:25 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then"; TR also has καί.
- Matt 8:32 — s δέ(5) + t И#1 → g 5 = И#1 — connective split pair.
- Matt 9:1 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then"; TR also has καί.
- Matt 9:4 — s καί(0) + t же → g 0 = же — opening καί rendered by postpositive же (Acts 4:33); TR also has καί.
- Matt 9:16 — s δέ(1) + t И → g 1 = И — connective split pair.
- Matt 9:18 — s ἐτελεύτησεν(16) + t умирает → g 16 = умирает — the main verb was unlinked only because the aorist "has died" is rendered "is dying" (Luke 8:23 precedent).
- Matt 14:2 — s ἐνεργοῦσιν(20), αὐτῷ(22) + t делаются, им → g 20 = делаются; g 22 = им — Synodal turns "powers work in him" into "miracles are done by him" but renders both words; ἐν(21) stays s (instrumental).
- Matt 14:6 — s ἐν τῷ μέσῳ(10 12) + t перед собранием → g 10 12 = перед собранием — "in the midst" (of the guests) rendered "before the assembly", with no Greek variant.
- Matt 15:6 — s καί(10) + t таким образом → g 10 = таким образом — the only connective of the result clause, rendered "thus"; λόγον/заповедь stays as TR ἐντολήν.
- Matt 15:28 — s ἀπό(21) + t в#1 → g 21 = в#1 — "from that hour" rendered "in that hour" (Heb 4:3 ἀπό → в).
- Matt 15:32 — s καί(23) + t же#1 → g 23 = же#1 — καί rendered by postpositive же; ἐπί(9) stays s (genitive object after жаль).
- Matt 15:35 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then"; TR also has καί.
- Matt 16:22 — s ἵλεως σοι(9 10) + t будь милостив к Себе → g 9 = милостив; g 10 = Себе — Synodal makes Jesus the one asked to show mercy but renders both words; будь (supplied copula) and к (case preposition) stay t.
- Matt 17:18 — s ἀπό(15) + t в → g 15 = в — "from that hour" rendered "in that hour", as in 15:28.
- Matt 18:8 — s ἤ(30) + t и#1; s ἔχοντα(33) + t с#0, с#1 → g 30 = и#1; g 33 = с#0 + с#1 — disjunction rendered "and"; "having" rendered by "с" before each pair (Luke 3:11 ἔχων → у).
- Matt 19:10 — s αἰτία(8), μετά(11) + t обязанность, к → g 8 = обязанность; g 11 = к — "the case of the man with his wife" rendered "the man's duty toward his wife" (sense-shift noun, Titus 1:12 precedent).
- Matt 20:10 — s καί(0) + t же → g 0 = же — opening connective rendered же; printed TR reads ἐλθόντες δέ, noted (Luke 15:12 precedent).
- Matt 20:17 — s δέ(1) + t И → g 1 = И — connective rendered И; printed TR reads Καὶ ἀναβαίνων, noted on the link and on μέλλων(0), which stays s.
- Matt 22:27 — t и reason → names TR καί — Russian "умерла и жена" follows TR ἀπέθανε καὶ ἡ γυνή; nothing to link in N1904.
- Matt 24:37 — s γάρ(1), t но, t и reasons → name TR δέ and καί — но follows TR ὥσπερ δέ, and и follows TR οὕτως ἔσται καί; γάρ "for" is not rendered by но (1 Cor 8:11 precedent).
- Matt 24:49 — s δέ(7) + t и#1 → g 7 = и#1 — connective split pair.
- Matt 25:19 — s μετά(13) + t у → g 13 = у — "settles accounts with them" = "требует у них отчета"; the verb was already linked with the same shift.
- Matt 25:24 — s εἶ(14) + t ты → g 14 = ты — zero copula whose second person survives only in ты; δέ(1)/и#1 left because и joins the two finite verbs.
- Matt 26:32 — s εἰς(7) + t в → g 7 = в — "into Galilee" = "в Галилее" (same as Mark 14:28).
- Matt 27:1 — s κατά(13) + t об → g 13 = об — "council against Jesus" rendered "council about Jesus" (Gal 5:10 εἰς → о).
- Matt 27:7 — s ἐξ(4) + t на → g 4 = на — "bought out of the money" = "купили на них", the means of purchase.
- Matt 27:55 — s δέ(1) + t также → g 1 = также — continuative δέ rendered "also" (the s reason already said so); ἀπό(5) stays s, fused in издали.

## Left unchanged

- Matt 3:3 — "о котором" renders the topic of the passive ῥηθείς, not the agent preposition διά, which Russian turns into the subject Isaiah.
- Matt 6:5 — что follows TR ὅτι after λέγω ὑμῖν; causal ὅτι(8) is not rendered by the relative pronoun которые, which stands for the hypocrites.
- Matt 6:27 — ἐπί marks what is added to (the stature), while на marks the measure of the increase (one cubit).
- Matt 9:27 — καί(9) joins κράζοντες and λέγοντες, while Russian и joins "followed" and "shouted" after λέγοντες is dropped.
- Matt 18:34 — не is the expletive negation after пока, not a rendering of the relative οὗ in ἕως οὗ.
- Matt 20:28 — для governs the ransom noun (purpose), while ἀντί "in place of" governs πολλῶν; the substitution sense is not rendered.
- Matt 21:19 — же is an emphatic particle inside the curse, not the narrative καί(19), which Russian drops when it makes "found" a participle.
- Matt 26:8 — и joins "were indignant" and "said" (participle made finite); the paired tokens are articles.
- Matt 26:58 — за belongs to "следовал за Ним" (bare dative), not to ἀπό, which is fused in издали.
- Matt 26:73 — и#0 joins the two finite verbs, while δέ is dropped and εἶ is a zero copula whose subject σύ is already linked to ты.
- Matt 27:21 — чтобы and я are Russian supplies for the bare deliberative subjunctive; ἀποκριθείς and δέ have no Russian counterpart.
- Matt 27:66 — у belongs to "у гроба" (the tomb), while μετά goes with the guard that Russian makes the object; и#0 and и#1 join verbs made finite.
- Matt 1:11 (changed verse) — в stays t because Βαβυλῶνος is a bare genitive of destination.
- Matt 5:12 (changed verse) — и#1 is the focus particle "also" before пророков, not the explanatory γάρ(12).
- Matt 9:18 (changed verse) — и#0 joins подошел and говорил, not the recitative ὅτι(11).
- Matt 15:6 (changed verse) — заповедь follows TR ἐντολήν, and N1904 λόγον stays s.
- Matt 25:24 (changed verse) — и#1 joins подошел and сказал, not the sentence-initial δέ(1).
- Matt 27:55 (changed verse) — и joins были and смотрели (participle made finite), not ἀπό(5).
