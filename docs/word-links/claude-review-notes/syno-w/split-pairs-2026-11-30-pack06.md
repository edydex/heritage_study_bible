# SYNO-W split-pair pack 06 (Acts 10 – 1 Cor 7), author notes (Claude)

Method: every one of the 51 verses in pack 06 (23 chapter files) was read against the Nestle 1904 Greek and the Russian text as given; each scanner hint and every other Greek `s` + Russian `t` pair was checked, and every other line was read for meaning.
Decisions follow the earlier pass (split-pairs-2026-11-20.md): a Russian word that renders the Greek word, even with a shift in logic, case or sense, became one `g` link with a one-sentence note; TR words, supplied copulas, correlatives (то, тот, того) and prepositions Russian needs for a bare Greek case stayed `s`/`t`.
The pack was compiled with `pack.py apply` (real `fromtext`): `chapters failing: 0`; nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 51 |
| Verses changed | 37 (35 with new links, 2 with TR reasons only) |
| Links added (new `g` lines linking a previously unlinked Greek token) | 46 `g` lines (51 Greek tokens newly linked; 45 `t` lines removed or reduced) |
| Other fixes | 2 reasons rewritten to name the TR words the Russian follows (Acts 20:15 καὶ μείναντες ἐν Τρωγυλλίῳ; 1 Cor 3:3 καὶ διχοστασίαι). Inside changed verses: TR named in 3 notes or reasons (Acts 15:7 ἡμῖν, Acts 27:2 μέλλοντες, 1 Cor 7:38 ὁ δὲ μή); 1 self-contradicting `s` reason removed by its link (1 Cor 5:3 τοῦτο, whose reason gave its sense to такое, which belongs to οὕτως); 5 combined `t` lines split so that the leftover supplied words keep their own reasons (Acts 15:7 нас, Rom 11:35 Он, 1 Cor 2:14 того / от / это, 1 Cor 6:7 то, 1 Cor 7:5 потом). |
| Candidates left unchanged | 14 verses, all "does not render" (Acts 10:17, 10:23, 11:12, 16:15, 16:16, 22:5, 25:8, 25:20, 26:6, 26:26, 27:41; Rom 14:5; 1 Cor 2:13, 4:4). TR/textual candidates: 2 verses (Acts 20:15, 1 Cor 3:3) kept `s`/`t` with their reasons corrected (counted above as changed). Inside changed verses, TR words (Acts 10:19 три, ему; 10:23 Петр; 10:33 Бога; 15:7 нас; 1 Cor 2:13 Святаго; 4:6 мудрствовать; 7:5 посте и), supplied copulas, correlatives and case prepositions also stayed `s`/`t`. |

Considered and left: Acts 23:21 `h 20 = доколе` + `h 20 = не#3` (both heads on ἕως, none on οὗ) follows the dataset's standing pattern for ἕως οὗ → доколе не, and не has no other Greek home, so it is not a wrong link.

## Changed verses

Format: Book c:v — before → after — why.

- Acts 10:5 — s καὶ νῦν(0 1) + t Итак → g 0 1 = Итак — "and now" introducing the instruction, as Acts 7:34 and 22:16.
- Acts 10:15 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then".
- Acts 10:19 — s δέ(1) + t Между тем → g 1 = Между тем — transitional δέ rendered "meanwhile" (the dataset links δέ → Между тем elsewhere); как stays t for the genitive absolute.
- Acts 10:33 — s τά(20) + t что#1 → g 20 = что#1 — the article of the substantival participle rendered by the relative, as Luke 16:15.
- Acts 11:19 — s μὲν οὖν(1 2) + t Между тем; s ἐπί(9) + t после → g 1 2 = Между тем; g 9 = после — resumptive μὲν οὖν as in Acts 8:4; ἐπὶ Στεφάνῳ rendered temporally.
- Acts 12:3 — s δέ(12) + t тогда → g 12 = тогда — the δέ of the background remark rendered "at that time".
- Acts 12:10 — s ἀπ’(31) + t с → g 31 = с — "departed from him" = "не стало с ним", as ἀπό → с in Luke 16:18.
- Acts 12:11 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί rendered "then".
- Acts 13:27 — s καί(11) + t и#1 → g 11 = и#1 — the only connective of the clause, moved to join the two participles (as Matt 8:9).
- Acts 15:7 — s ἐν ὑμῖν(17 18) + t из#0 нас; s διά(22) + t из#1 → g 17 = из#0; g 22 = из#1; s 18 + t нас — ἐν is in both texts (partitive, as 1 Cor 15:12) while нас follows TR ἡμῖν; "through my mouth" = из уст, as Matt 4:4.
- Acts 15:38 — s ἀπό(7) + t в → g 7 = в — "from Pamphylia" rendered as the place of departure (as ἀπό → в in Heb 4:3).
- Acts 20:15 — s δέ(14) + t и, побывав в Трогиллии → both reasons now name TR καὶ μείναντες ἐν Τρωγυλλίῳ — links unchanged; the Russian follows TR.
- Acts 23:21 — s οὖν(1) + t Но; s ἐπαγγελίαν(32) + t распоряжения → g 1 = Но; g 32 = распоряжения — the only connective, logic shifted; the head noun in both texts, sense shifted "assent" → "instruction" (as Titus 1:12).
- Acts 27:2 — s μέλλοντι(4) + t намереваясь → g 4 = намереваясь — μέλλω is in both texts; Russian follows TR μέλλοντες, so the voyagers rather than the ship intend (as Heb 6:10 and Rev 2:9, changed attachment).
- Acts 27:15 — s καί(4) + t так, что → g 4 = так, что — καί joining "seized" and "unable" rendered as result (as καί → чтобы in John 12:40); t и stays.
- Acts 27:40 — s περιελόντες(3), εἴων(4), εἰς(5) + t подняв#0, пошли, по#0 → g 3 = подняв#0; g 4 = пошли; g 5 = по#0 — Synodal (like KJV) reads the clause as weighing anchor and committing the ship to the sea; sense-shifted predicates are linked as in Luke 8:23; ἅμα / и#0 stays.
- Acts 28:27 — s καί(32) + t чтобы → g 32 = чтобы — the last καί rendered as purpose, as John 12:40.
- Rom 11:35 — s καί(4), ἀνταποδοθήσεται(5) + t чтобы Он должен был воздать → g 4 = чтобы; g 5 = должен был воздать; t Он — καί as purpose (John 12:40); the future passive rendered actively (voice change, as Rom 6:17).
- Rom 14:8 — s γάρ(2) + t а → g 2 = а — explanatory γάρ (also in TR) rendered continuatively, as Mark 16:4.
- Rom 16:7 — s γέγοναν(20) + t уверовавших → g 20 = уверовавших — "came to be in Christ" = "believed in Christ"; ἐν and Χριστῷ were already linked.
- 1 Cor 1:6 — s καθώς(0) + t ибо → g 0 = ибо — causal καθώς "inasmuch as" (as 2 Cor 9:7, Heb 4:3).
- 1 Cor 2:2 — s τοῦτον(12) + t притом → g 12 = притом — emphatic καὶ τοῦτον "and him at that" = "и притом".
- 1 Cor 2:14 — s τά(5) + t того, что от; s ἐστίν(13) + t почитает это → g 5 = что#0; g 13 = почитает; t того, t от, t это — substantivizing article rendered by the relative (Luke 16:15); "it is folly to him" = "he considers it folly" (as Matt 13:22 ἐστιν → означает).
- 1 Cor 3:3 — s καί(9) + t и разногласия → s 9 reason now names TR ζῆλος καὶ ἔρις καὶ διχοστασίαι — links unchanged; the Russian list follows TR.
- 1 Cor 3:15 — s διά(12) + t из → g 12 = из — "as through fire" = "как бы из огня" (as Matt 4:4); εἴ / А left.
- 1 Cor 3:18 — s ἐν(8) + t из → g 8 = из — partitive "among you", as 1 Cor 15:12.
- 1 Cor 3:19 — s γάρ(12) + t как → g 12 = как — the only connective introducing the quotation, logic shifted.
- 1 Cor 4:6 — s ἐν(11) + t от; s ἵνα(19) + t и#1 → g 11 = от; g 19 = и#1 — instrumental ἐν "by us" (as 1 Cor 8:11); purpose ἵνα rendered by и (as Luke 20:14).
- 1 Cor 5:3 — s μὲν γάρ(1 2) + t А; s τοῦτο(16) + t дело → g 1 2 = А; g 16 = дело — connective pair (as Heb 7:18); the object τοῦτο is rendered by дело, and its reason wrongly gave it to такое.
- 1 Cor 6:2 — s ἤ(0) + t Разве; s καί(9) + t же → g 0 = Разве; g 9 = же — question-opening ἤ as Rom 7:1; connective καί as Acts 4:33.
- 1 Cor 6:4 — s μὲν οὖν(1 2) + t А → g 1 2 = А — resumptive connective rendered "а".
- 1 Cor 6:7 — s μὲν οὖν(1 2) + t И то → g 1 2 = И; t то — connective linked; то stays as the correlative of the что-clause.
- 1 Cor 7:5 — s καί(14) + t а потом → g 14 = а; t потом — καί → а; потом is an added sequence word (πάλιν owns опять).
- 1 Cor 7:35 — s αὐτῶν(5) + t же; s πρός(14) + t чтобы#1 → g 5 = же; g 14 = чтобы#1 — the s reason already said the reflexive is a Russian particle (вашей же "your own"); purpose πρός rendered by a purpose clause.
- 1 Cor 7:36 — s ὀφείλει γίνεσθαι(14 15) + t оставалась → g 15 = оставалась; s 14 — "be so" rendered "remain so" in Synodal's reading (as μένῃ → происходило in Rom 9:11); ὀφείλει stays s.
- 1 Cor 7:37 — s περί(14) + t в#1 → g 14 = в#1 — "authority concerning his will" = "властен в своей воле".
- 1 Cor 7:38 — s καί(9) + t а → g 9 = а — καί → а; TR ὁ δὲ μή has the same function (rule 9).

## Left unchanged

- Acts 10:17 — ὑπό is rendered by the agent instrumental Корнилием; о is the preposition расспросить needs for the accusative object.
- Acts 10:23 — ἀπό is absorbed into the adjective Иоппийских; из renders the partitive genitive after τινες.
- Acts 11:12 — both δέ are unrendered; чтобы introduces the indirect command (infinitive συνελθεῖν).
- Acts 16:15 — εἶναι is an unrendered infinitive copula; "у меня" has no word in either Greek text.
- Acts 16:16 — δέ is unrendered; что is the complementizer of "Случилось, что".
- Acts 22:5 — εἰς marks Paul's destination, while в#0 marks where the letter recipients live (attachment changed, живущим supplied).
- Acts 25:8 — recitative ὅτι is the colon; же is a Russian supply (no δέ in N1904 or TR).
- Acts 25:20 — δέ and περί are unrendered; "в решении" is Russian framing, with в governed by затрудняться for the accusative ζήτησιν.
- Acts 26:6 — εἰς is rendered by the dative нашим отцам; на is the preposition надежду needs for the objective genitive.
- Acts 26:26 — the second γάρ is unrendered; чтобы introduces the content clause that replaces the infinitive λανθάνειν.
- Acts 27:41 — καί(8) stands at a Russian sentence break; и#1 is supplied to join the participle ἐρείσασα to ἔμεινεν.
- Rom 14:5 — по governs the supplied phrase поступай по удостоверению, while ἐν's noun ума appears as a genitive.
- 1 Cor 2:13 — от#0 and от#1 render the genitives of agent; both ἐν are rendered by the bare instrumental.
- 1 Cor 4:4 — ἐν τούτῳ is rendered by bare тем; за belongs to "знать за собою" for the dative ἐμαυτῷ.
