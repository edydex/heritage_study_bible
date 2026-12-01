# SYNO-W split-pair pack 04 (Luke 12 – John 5), Claude author

Method: all 53 verses of pack 04 (15 chapter files) were read against the Nestle 1904 Greek and the Russian text as given; every hinted pair and every other Greek `s` + Russian `t` pair was checked, and the remaining lines of each verse were read for meaning.
Decisions follow the earlier pass (split-pairs-2026-11-20.md): a Russian word that renders the Greek word becomes one `g` link with a short note when the sense shifts; TR or other readings, supplied copulas, correlatives (то, тот, тогда after когда) and case prepositions stay `s`/`t`.
Every touched chapter was rebuilt with the pack's verse blocks and compiled with the real `fromtext` compiler (`chapters failing: 0`); nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Verses changed | 46 |
| Links added (new `g` lines linking a previously unlinked Greek token) | 59 (60 Greek tokens newly linked; 62 `t` lines removed, 1 narrowed: Luke 19:42 `t что служит` → `t служит`) |
| Other fixes | 3: a `t` word folded into the link it belongs to in 2 verses (Luke 17:17 ли with οὐχ, as Luke 12:6; Luke 19:23 чтобы with κἀγώ); 1 verse whose `s`/`t` reasons now name the reading the Russian follows (John 4:1 ὁ Ἰησοῦς for ὁ Κύριος) |
| Candidates left unchanged | 7 verses unchanged: 1 TR/textual (Luke 17:10) and 6 where the Russian word does not render the Greek one (Luke 14:1, 17:6, 19:16, 19:18, 22:13; John 3:26). Inside changed verses: 1 more textual pair (John 4:1 Κύριος / Иисус) and 6 hinted words that do not render a Greek word (Luke 12:48 и#1; Luke 19:20 и; Luke 19:42 и#0; John 2:10 а#1; John 4:11 и; John 5:7 так, но). Supplied copulas, correlatives and case prepositions also stay `s`/`t`. |

## Changed verses

Format: Book c:v — before → after — why.

- Luke 12:22 — s δέ(1 2) + t И → g 1 = И; s 2 — narrative δέ rendered и; the address preposition stays s beside the Russian dative.
- Luke 12:25 — s δέ(1) + t Да и → g 1 = Да и — δέ rendered by the emphatic question opening (the s reason already said so).
- Luke 12:29 — s καί(0) + t Итак → g 0 = Итак — the only opening connective, rendered inferentially.
- Luke 12:41 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ, as Luke 1:11 and Acts 15:5.
- Luke 12:42 — s καί(0) + t же → g 0 = же — же matches TR δέ but renders the same narrative transition, as Luke 15:12 (rule 9).
- Luke 12:48 — s δέ(5) + t и#0; s πληγῶν(7) + t наказания; s δέ(11) + t И → g 5 = и#0; g 7 = наказания; g 11 = И — two connectives and the genitive of desert, "blows" rendered more generally as "punishment".
- Luke 12:49 — s εἰ(9) + t чтобы → g 9 = чтобы — after θέλω, εἰ introduces the content of the wish.
- Luke 13:7 — s ἵνα(22) + t на#1; s καταργεῖ(27) + t занимает → g 22 = на#1; g 27 = занимает — ἵνα τί = "на что"; the main verb "uses up" the ground is rendered "occupies" (sense shift, no variant).
- Luke 13:19 — s ἐστίν(1) + t Оно; s ἔβαλεν εἰς(7 8) + t посадил, в#0 → g 1 = Оно; g 7 = посадил; g 8 = в#0 — zero copula leaves only Оно; "cast into" the garden rendered "planted in" (TR also ἔβαλεν).
- Luke 13:21 — s ἐστίν(1) + t Оно; s ἔκρυψεν(6) + t положила; g 11 = доколе + s οὗ(12) + t не → g 1 = Оно; g 6 = положила; g 11 12 = доколе не — zero copula; "hid" rendered "put" (TR ἐνέκρυψεν, same sense); ἕως οὗ as one unit, as Acts 23:12 and Luke 24:49.
- Luke 13:25 — s καί(10 14) + t тогда, и#1; s ἐστέ(30) + t вы#1 → g 10 = тогда; g 14 = и#1; g 30 = вы#1 — Russian reads καί(10) as opening the main clause; the one καί of the infinitive chain moves before говорить (as Matt 8:9); zero copula.
- Luke 15:2 — s καί(0) + t же → g 0 = же — opening καί rendered by postpositive же, as Acts 4:33.
- Luke 15:14 — s κατά(7) + t в → g 7 = в — κατὰ τὴν χώραν "throughout the country" = "в той стране".
- Luke 15:20 — s δέ(8) + t И → g 8 = И — connective split pair; когда stays t for the genitive absolute.
- Luke 16:3 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ.
- Luke 16:27 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ.
- Luke 16:31 — s δέ(1) + t Тогда → g 1 = Тогда — narrative δέ; Авраам stays t (in neither Greek text).
- Luke 17:17 — s ἀποκριθεὶς δέ(0 1) + t Тогда; g 5 = не + t ли → g 1 = Тогда; s 0; g 5 = не + ли — narrative δέ; ли completes the question negator, as Luke 12:6.
- Luke 18:38 — s καί λέγων(0 2) + t Тогда → g 0 = Тогда; s 2 — καί rendered "тогда"; the saying participle stays s.
- Luke 18:40 — s δέ(1 10) + t и → g 10 = и; s 1 — the second δέ rendered и; the first has no Russian word.
- Luke 19:20 — s ἕτερος(2) + t третий; s ἀποκειμένην(12) + t завернув → g 2 = третий; g 12 = завернув — "the other" servant rendered "the third"; "laid away" in a cloth rendered "wrapped" (no variant); the и from λέγων stays t.
- Luke 19:23 — s ἐπὶ τράπεζαν(8 9) + t в оборот; g 10 = я + t чтобы → g 8 9 = в оборот; g 10 = чтобы + я — "on the bankers' table" rendered idiomatically "into circulation"; κἀγώ's καί read as purpose (as John 12:40).
- Luke 19:42 — s τά(10) + t что служит → g 10 = что; t служит — substantivizing article = что, as Luke 16:15; the serving verb stays t.
- Luke 24:29 — s τοῦ(18) + t и → g 18 = и — purpose τοῦ + infinitive rendered by coordination, as Luke 20:14 and Acts 26:18.
- Luke 24:31 — s ἀπ’(12) + t для → g 12 = для — "vanished from them" = "невидим для них", as Luke 18:34.
- John 1:46 — s καί(0) + t Но → g 0 = Но — connective split pair.
- John 2:9 — s καί(9) + t а; s δέ(15) + t только → g 9 = а; g 15 = только — contrastive δέ "but the servants knew" rendered by restrictive "only the servants knew".
- John 2:10 — s καί(10) + t а#0 → g 10 = а#0 — the s reason already named the Russian contrast; а#1 stays t (asyndeton in both texts).
- John 2:15 — s καί(22) + t а → g 22 = а — connective split pair.
- John 2:22 — s οὖν(1) + t же → g 1 = же — οὖν rendered by transitional же; то stays as correlative.
- John 2:23 — s δέ(1) + t И → g 1 = И — connective split pair.
- John 3:6 — s καί(7) + t а → g 7 = а — connective split pair.
- John 3:11 — s καί(12) + t а → g 12 = а — connective split pair.
- John 3:19 — s καί(12) + t но → g 12 = но — connective split pair.
- John 4:1 — s οὖν(1) + t же; s ὅτι(5) + t о; s ἤκουσαν(6) + t дошедшем → g 1 = же; g 5 = о; g 6 = дошедшем — "learned that the Pharisees heard" = "learned of the report that reached the Pharisees" (converse verb, as Jas 4:11); Κύριος/Иисус kept, both reasons now name the reading ὁ Ἰησοῦς.
- John 4:11 — s καί ἐστίν(6 9) + t а → g 6 = а; s 9 — καί after οὔτε rendered contrastively; the copula stays s.
- John 4:20 — s καί(8) + t а → g 8 = а — connective split pair.
- John 4:37 — s καί(12) + t а → g 12 = а — connective split pair.
- John 4:38 — s καί(10) + t а → g 10 = а — connective split pair.
- John 4:39 — s δέ(1) + t И → g 1 = И — connective split pair.
- John 5:4 — s οὖν(13) + t и#1 → g 13 = и#1 — οὖν rendered и.
- John 5:6 — s ἔχει(11) + t лежит → g 11 = лежит — "has been (so) a long time" rendered by repeating "lies" (the t reason already named ἔχει).
- John 5:7 — s ἵνα(8) + t который, бы → g 8 = который + бы — "no man to put me" rendered by a relative clause with бы.
- John 5:18 — s οὖν(2) + t И → g 2 = И — οὖν rendered и.
- John 5:39 — s καί(11) + t а → g 11 = а — connective split pair.
- John 5:40 — s καί(0) + t Но → g 0 = Но — connective split pair.

## Left unchanged

- Luke 14:1 — ἐν(2) belongs to ἐν τῷ ἐλθεῖν, while в#0 is the preposition Russian needs for the bare dative σαββάτῳ.
- Luke 17:6 — Russian moves the saying into the if-clause, so и#0 joins the two protasis verbs and то is the correlative of если; neither renders καί(21), which joins the two apodosis verbs.
- Luke 17:10 — потому что follows the second ὅτι of TR (ὅτι ὃ ὠφείλομεν); N1904's ὅτι(10) is recitative and stays s beside the colon.
- Luke 19:16 — и comes from rendering λέγων as "и сказал"; the sentence connective δέ has no Russian word.
- Luke 19:18 — и comes from rendering λέγων as "и сказал"; the opening καί has no Russian word.
- Luke 22:13 — и#0 comes from rendering the participle ἀπελθόντες as "пошли, и"; δέ has no Russian word.
- John 3:26 — при "by the Jordan" does not render πέραν "beyond the Jordan", matching the registered John 1:28.
- Inside changed verses (hinted words that render no Greek word): Luke 12:48 и#1 ("и потребуется", "also"); Luke 19:20 и (from λέγων); Luke 19:42 и#0 (from λέγων, not ὅτι); John 2:10 а#1 (asyndeton in N1904 and TR); John 4:11 и (intensifier, "even"); John 5:7 так and но (Russian additions, no variant).
