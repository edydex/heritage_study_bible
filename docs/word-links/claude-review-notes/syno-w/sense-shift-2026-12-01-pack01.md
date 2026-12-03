# SYNO-W sense-shift pass (pack 01)

Method: the 53 verses of pack 01 (28 chapter files, 1 Corinthians through 1 Timothy) are the verses where the scanner (`hints.json`) found a Greek content token left `s` beside a Russian content word left `t`; each hint was treated as a suspicion and checked against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of each verse was read for meaning.
TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory, and precedents were read in the registered dumps (`syno2/work-12/regall/`): 1 Cor 12:12, Gal 2:3, 4:1 and Rom 5:6 (a circumstantial participle of εἰμί linked to хотя/когда), 1 John 2:28, 3:2 and 1 Thess 3:8 (ἐάν → когда), Gal 5:10 (ἐάν → бы + ни), 1 Cor 12:5 (καί → а), Heb 5:13 and Luke 14:31 (zero copula → pronoun), Matt 13:22 (copula → означает), and 1 Cor 14:26 and Acts 21:22 (τί οὖν ἐστιν with zero copula).
Decisions follow `split-pairs-2026-11-20.md` and pack 13: a Russian word that is the only rendering of a Greek word is linked with a one-sentence note even when sense, voice, mood, number or part of speech shifts; a TR word or wording stays `s`/`t`; supplied head nouns, copulas, correlatives, repeated verbs and explanatory additions stay `t`; and a `t` function word that belongs to the rendering phrase is folded into the link.
Function-word split pairs were changed only where the `s` and `t` reasons themselves named the correspondence and a registered precedent links the same pair.
The edited pack (`work-01/pack01.txt`, from `pack01.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 28 chapters, `chapters failing: 0`); only the 30 changed pack verses differ from the registered files, and nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Verses changed | 30 (24 with new content-word links, 3 more with function-word links only, 3 with a rewritten note only) |
| Links added (Greek tokens newly linked) | 41 tokens in 39 new `g` lines: 35 content-word tokens in 33 lines (the sense-shift class) and 6 function-word tokens in 6 lines; 32 `t` lines removed and 5 narrowed to the supplied part |
| Other fixes | 11: the 6 function-word split pairs above (1 Cor 10:20 καί → а; 1 John 2:27 καί → Впрочем and καθώς → то, чему; 1 John 5:14 ἐάν → когда; 1 John 5:15 ἐάν → когда and ἐάν → бы + ни) and 5 instruction-like notes rewritten as facts (1 Cor 11:20 `h 2`; 1 Cor 12:23 `m` reason; 1 John 2:27 `h 34`; 1 Pet 2:12 `h 10`; 1 Pet 5:12 `h 9`) |
| Candidates left unchanged | 42 verses listed below. In 27 no hinted pair was linked: TR/textual 2 (1 Cor 7:34; 1 John 5:6), does not render / supplied 25. In 15 changed verses some hinted items stay: TR/textual 1 (1 John 5:20 свет и), does not render / supplied 14. |

## Changed verses

Format: `- Book c:v — before → after — why.`

- 1 Cor 2:16 — s ὃς(5) + s συμβιβάσει(6) + t чтобы мог судить → g 5 = чтобы; g 6 = мог судить — the relative with a future verb has final force (KJV "that he may instruct him"), and "will instruct" is rendered "could judge" in the same slot (TR the same).
- 1 Cor 4:3 — s ὑπὸ ἀνθρωπίνης ἡμέρας(10 11 12) + t как#1 судят другие люди → g 11 12 = другие люди; s 10; t как#1 судят — "by a human day" (KJV "of man's judgment") is rendered as the agents "other people", while ὑπό and the repeated frame and verb stay unlinked as in the first clause.
- 1 Cor 4:9 — s ἀπέδειξεν(8) + t судил быть → g 8 = судил быть — the main verb "exhibited (us last)" (KJV "hath set forth") is rendered "decreed (us) to be".
- 1 Cor 5:5 — s ὄλεθρον(6) + t измождение → g 6 = измождение — "destruction of the flesh" is rendered "wearing down of the flesh" (TR the same).
- 1 Cor 6:5 — s οὕτως(4) + t неужели → g 4 = неужели — οὕτως opens the indignant question (KJV "Is it so, that"), and неужели is its only rendering.
- 1 Cor 8:10 — s ὄντος(16) + t как; s οἰκοδομηθήσεται(17) + t расположит → g 16 = как; g 17 = расположит — "being weak" is rendered "as weak" (like ὄντα → хотя in 1 Cor 12:12), and the passive "will be emboldened" becomes the active "will dispose" with the conscience as subject.
- 1 Cor 9:22 — s πάντως(13) + t по крайней мере → g 13 = по крайней мере — πάντως is rendered in its sense "at any rate, at least" (TR the same).
- 1 Cor 10:11 — s κατήντηκεν(16) + t достигшим → g 16 = достигшим; s 10 11 narrowed — "upon whom the ends of the ages have come" is rendered "who have reached the last ages", with the readers as subject.
- 1 Cor 10:20 — s καί(5) + t а → g 5 = а — καὶ οὐ Θεῷ is rendered "а не Богу", the same pair as 1 Cor 12:5 (TR also καί).
- 1 Cor 11:20 — h 2 note "Select the actual second-person pronoun." → a factual note — the note gave an instruction instead of a fact.
- 1 Cor 12:2 — s ἀπαγόμενοι(13) + t ходили → g 13 = ходили — the passive "being led away (to the idols)" is rendered by the active "went"; ἤγεσθε → вели вас stays linked separately.
- 1 Cor 12:23 — s τιμήν(8) + t попечения → g 8 = попечения; s ἔχει(17) → m 17 > 12:24; m reason rewritten — "honor" is rendered "care", and the predicate of the closing clause is rendered in Russian 12:24 with the rest of that clause.
- 1 Cor 12:24 — t покрываются → g @12:23 17 = покрываются; s δούς τιμήν(16 17) + t внушив, t попечение → g 16 = внушив; g 17 = попечение — "have greater decorum" is rendered "are more decorously covered", and "giving greater honor" is rendered "instilling greater care" (TR the same words, KJV "having given more abundant honour").
- 1 Cor 15:2 — s τίνι λόγῳ(4 5) + t так, как → g 4 5 = как; t так — the indirect question "in what terms (I preached)" is rendered as the manner clause "как я благовествовал"; так stays as the correlative and преподанное as the supplied object.
- 1 Cor 16:9 — s ἐνεργής(6) + t широкая → g 6 = широкая — "effective" is rendered "wide" (KJV "effectual").
- 1 John 2:27 — s καί(0) + t Впрочем; s ὑμεῖς(1) + t вы#0; s ἐστιν(30) + t оно#0; s καθώς(36) + t то, чему → g 0 = Впрочем; g 1 = вы#0; g 30 = оно#0; g 36 = то, чему; s 35 — the opening καί is rendered adversatively (KJV "But"), the fronted ὑμεῖς becomes the subject of "которое вы получили" (KJV "which ye have received"), the zero copula keeps only its subject оно (as Heb 5:13 ἐστίν → он), and καθώς "as" is recast as "that which".
- 1 John 5:11 — s ἐστίν(2) + t состоит в том → g 2 = состоит в; t том — the identifying "this is the testimony, that" is rendered "the testimony consists in this, that", as ἐστιν → означает in Matt 13:22.
- 1 John 5:14 — s ἐάν(10) + t когда → g 10 = когда — conditional ἐάν with the subjunctive is rendered "when", as in 1 John 2:28 and 3:2.
- 1 John 5:15 — s ἐάν(1) + t когда; s ἐάν(7) + t бы мы ни → g 1 = когда; g 7 = бы + ни; t мы#1 — the same ἐάν → когда, and the indefinite ἐάν of ὃ ἐάν is rendered by бы … ни as in Gal 5:10.
- 1 John 5:20 — s ἐσμέν(17) + t да#1 будем; s ἀληθινῷ(20) + t истинном → g 17 = да#1 будем; g 20 = истинном; s 18 — the indicative "we are" (TR the same, KJV "and we are") is rendered as a second purpose clause, and "in the true one, in his Son" is merged into "in his true Son".
- 1 Pet 2:12 — h 10 note "Open the actual relative pronoun." → a factual note — the note gave an instruction instead of a fact.
- 1 Pet 3:6 — s ἐγενήθητε(9) + t Вы → g 9 = Вы — "whose children you have become" is rendered "you are her children" (KJV "whose daughters ye are"), so only the subject of the verb is written.
- 1 Pet 4:5 — s ἑτοίμως(4) + t вскоре → g 4 = вскоре — "him who is ready (to judge)" is rendered "him who is to judge soon" (TR the same).
- 1 Pet 5:12 — h 9 note "Open actual few in the brevity construction." → a factual note — the note gave an instruction instead of a fact.
- 1 Thess 1:8 — s ἐξελήλυθεν(26) + t прошла слава о → g 26 = прошла; t слава о — "your faith has gone forth" is rendered "the report of your faith has spread"; only "the report of" is a Russian addition (TR the same verb).
- 1 Tim 1:18 — s καλὴν στρατείαν(18 19) + t добрый воин → g 18 = добрый; g 19 = воин — the cognate object "war the good warfare" is rendered "(war) as a good soldier" (TR the same).
- 1 Tim 2:2 — s σεμνότητι(18) + t чистоте → g 18 = чистоте — "dignity" is rendered "purity" (KJV "honesty").
- 1 Tim 3:10 — s διακονείτωσαν(6) + t допускать до служения; s ὄντες(8) + t если → g 6 = допускать до служения; g 8 = если — "let them serve" is rendered "(they must be) admitted to service", and "being blameless" is rendered "if blameless" with zero copula; надобно stays as the shared modal.
- 1 Tim 3:13 — s καλόν(6) + t высшую → g 6 = высшую — "a good standing" is rendered "a higher standing" (KJV "a good degree").
- 1 Tim 3:16 — s ἐδικαιώθη(12) + t оправдал Себя; s ὤφθη(15) + t показал Себя → g 12 = оправдал Себя; g 15 = показал Себя — the passives "was vindicated" and "was seen (by angels)" are rendered actively with a reflexive (TR the same verbs).

## Left unchanged

- 1 Cor 3:2 — ἔτι is not rendered (да и теперь has no "still"), and твердою is an explanatory adjective on пищею.
- 1 Cor 3:5 — both ἐστιν are zero copulas in the Russian questions, and притом is a Russian addition after и.
- 1 Cor 3:17 — ἐστιν and ἐστε are zero copulas, and храм#2 is a supplied head noun for the relative οἵτινες (→ этот).
- 1 Cor 4:3 — ἀλλ’ has no Russian word (the clauses are juxtaposed), and как#1 судят repeats the frame and verb of the first clause for the second agent.
- 1 Cor 5:5 — τὸν τοιοῦτον is not rendered here because Russian 5:3 already names the object (сделавшего такое дело).
- 1 Cor 5:13 — среды belongs to the idiom "из среды" for ἐξ and does not render the intensive αὐτῶν "yourselves".
- 1 Cor 7:9 — ἐστιν is a zero copula beside лучше, and могут is a supplied modal before воздержаться.
- 1 Cor 7:14 — ἐστιν(28) is a zero copula, and верующею and верующим are explanatory adjectives found in neither Greek text.
- 1 Cor 7:19 — both ἐστιν are zero copulas, and "все в" is a supplied predication.
- 1 Cor 7:34 — μεμέρισται, γυνή and παρθένος are rendered in Russian 7:33 ("Есть разность между замужнею и девицею") after the TR wording μεμέρισται ἡ γυνὴ καὶ ἡ παρθένος (KJV "There is difference also between a wife and a virgin"), whose meaning differs from N1904 "he is divided", and "как угодить Господу" is a Russian repeat from 7:32.
- 1 Cor 9:2 — εἰμι and ἐστε are zero copulas, and Апостол#1 repeats the predicate noun instead of rendering the copula.
- 1 Cor 9:3 — ἐστιν is a zero copula (αὕτη → Вот), and против is a supplied preposition for the dative.
- 1 Cor 10:11 — the relative οὕς (with εἰς) has no separate word, because the participle достигшим agrees with нам.
- 1 Cor 10:20 — Нет is a Russian response word, and ἅ "what (they sacrifice)" stays inside the periphrasis принося жертвы.
- 1 Cor 11:18 — τι is covered by отчасти for μέρος τι, and когда (genitive absolute) and чему (relative object) are supplied.
- 1 Cor 11:20 — ἐπὶ τὸ αὐτό "in one place" is not rendered (TR the same, KJV "into one place"), and "так, что это" is a supplied result frame.
- 1 Cor 12:2 — так is the supplied correlative of как бы вели вас.
- 1 Cor 12:18 — νῦν (logical "but as it is") and ἓν … αὐτῶν have no Russian words beside Но and каждый, and составе is a supplied noun.
- 1 Cor 12:23 — εἶναι after δοκοῦμεν is a zero infinitive after кажутся.
- 1 Cor 13:8 — the three εἴτε are a function-word recast (conditional series → хотя и … и … и), not clearly a one-to-one pair, so they stay `s` with хотя `t`.
- 1 Cor 14:7 — the first εἴτε has no Russian word, and вещи is a supplied head noun for the substantival ἄψυχα.
- 1 Cor 14:15 — "Что же делать?" adds the notion of doing, while the copula itself is zero, as the same τί οὖν ἐστιν is rendered "что же?" in 1 Cor 14:26 and Acts 21:22.
- 1 Cor 15:2 — преподанное is a supplied object of удерживаете, and так is the correlative of the manner clause.
- 1 John 3:3 — ἐστιν is a zero copula, and так is the supplied correlative of как.
- 1 John 3:20 — ἐστίν is a zero copula, наше is a second possessive beside нас, and "то кольми паче Бог" is a Russian interpretive addition.
- 1 John 4:3 — ἐστιν(15) is a zero copula in "это дух", and дух#1 is a supplied head noun for the article τό.
- 1 John 5:6 — "и Духом" is in neither N1904 nor TR (KJV "by water and blood"), and ἐστιν stays with its reason because ἐστιν τὸ μαρτυροῦν is already rendered by свидетельствует.
- 1 John 5:11 — the final ἐστιν(20) is a zero copula.
- 1 John 5:14 — ἐστίν is a zero copula in the presentational "вот какое", as in 1 Cor 9:3.
- 1 John 5:15 — ἃ ᾐτήκαμεν is compressed into просимое (already linked to αἰτήματα), and "во всем" is a supplied antecedent.
- 1 John 5:20 — Бога is a supplied head noun for τὸν ἀληθινόν (KJV "him that is true"), and "свет и" is in neither Greek text.
- 1 Pet 2:12 — ваши qualifies дела, which has no possessive in Greek, while ὑμῶν belongs to "conduct", which Russian renders by the idiom провождать жизнь without a possessive.
- 1 Pet 3:4 — ἐστιν is a zero copula, and красоте is a supplied head noun for the substantival ἀφθάρτῳ.
- 1 Pet 3:6 — если is the supplied conditional frame of the participles, which are already linked to делаете добро and смущаетесь.
- 1 Pet 4:11 — ἐστιν is a zero copula in the doxology, and говори and служи are supplied imperatives repeating the verbs of the conditions.
- 1 Pet 5:12 — εἶναι is a zero copula in "что это … благодать", and вашего and "чтобы уверить вас" are Russian additions (TR the same Greek).
- 1 Thess 1:8 — ἔχειν is covered by нужно together with χρείαν (no Russian `t` word renders it).
- 1 Thess 5:5 — ἐστε is a zero copula, and сыны#2 is a supplied repeat of the predicate noun.
- 1 Tim 1:18 — мой is a supplied possessive with сын for the vocative τέκνον.
- 1 Tim 3:8 — πολλῷ "much" is not rendered (пристрастны already implies excess), and "должны быть" is a supplied modal and copula.
- 1 Tim 3:10 — надобно is a supplied modal shared by both infinitives.
- 1 Tim 3:16 — ἐστίν is a zero copula, and Бог stays `t` for the TR reading θεός against N1904 ὅς (KJV "God was manifest").

## Doubts and follow-ups (not edited)

- 1 Cor 5:13 — `t Итак` calls the word a Russian supply; printed TR very likely reads καὶ ἐξαρεῖτε (KJV "Therefore put away"), but I am not certain enough to name it.
- 1 Cor 4:3 — ἵνα (5) is `s` while как#0 introduces the same content clause; the pair is a recast and was left as a function word.
- 1 Cor 13:8 — εἴτε … εἴτε … εἴτε / хотя и … и … и could also be linked one to one; I left it as a recast.
- 1 Pet 5:12 — the `g 22 = стоите` note calls στῆτε a subjunctive form; the form is identical to the aorist imperative, so the note is not false, but "imperative" would be the more usual analysis.
