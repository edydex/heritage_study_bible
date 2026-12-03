# SYNO-W sense-shift pass (pack 10)

Method: the 34 verses of pack 10 (17 chapter files: Philemon 1, Philippians 3–4, Revelation 2–21, Romans 1–15) are the verses where the scanner (`hints.json`) found a Greek content token left `s` beside a Russian content word left `t`; each hint was treated as a suspicion and checked against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of each verse was read for meaning.
TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory, and precedents were read in the registered dumps (`syno2/work-12/regall/`): Acts 1:15 (ὀνομάτων → человек), Rev 16:6 and 14:5 (zero copula εἰσιν → они), Rom 10:18 and 9:20 (μενοῦνγε → Напротив / А), Rev 14:4 (Οὗτοι → это те), and the pack 13, pack 01, 03 and 06 notes and peer notes.
Decisions follow `split-pairs-2026-11-20.md`, pack 13 and the earlier sense-shift packs: a Russian word that is the only rendering of a Greek word's meaning is linked with a one-sentence note even when sense, voice, number or part of speech shifts; a word that only stands in the slot, or only carries the subject, is not; supplied head nouns, copulas, correlatives, relatives, repeated words and explanatory additions stay `t`; article ↔ demonstrative pairs and function-word pairs were left alone unless the reasons themselves named the correspondence and a registered precedent links it.
The edited pack (`work-10/pack10.txt`, from `pack10.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 17 chapters, `chapters failing: 0`); only the 16 changed pack verses differ from the registered files, and nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 34 |
| Verses changed | 16 (11 with new links, 5 with other fixes only) |
| Links added (Greek tokens newly linked) | 16 tokens in 12 new `g` lines: 11 content tokens (Phm 1:9 τοιοῦτος; Phil 3:21 δύνασθαι; Phil 4:6 γνωριζέσθω; Phil 4:8 τις; Phil 4:10 ἠκαιρεῖσθε; Rev 2:6 ἔχεις; Rev 3:4 ὀνόματα and the zero copula εἰσιν; Rev 3:9 διδῶ; Rev 7:16 πέσῃ; Rev 18:19 χοῦν) and 5 function tokens (Phil 3:8 ἀλλὰ μὲν οὖν γε; Phil 4:8 εἴ); 11 `t` lines removed, 1 narrowed (Rev 2:6 в тебе хорошо → хорошо) and 1 added (Rom 2:3 Неужели) |
| Other fixes | 7 in 7 verses: 1 link moved (Phil 3:21 ἐνέργειαν from силою to действует), 1 over-claim removed (Rom 2:3 Неужели out of the λογίζῃ link) and 5 instruction-like notes rewritten as facts (Rev 17:11 `g 20`; Rev 18:19 `g 1 3`; Rom 9:10 `h 9`; Rom 15:16 `h 24`; Rom 15:24 `h 0`) |
| Candidates left unchanged | 33 verse lines below. In 23 verses no hinted pair was linked: TR/textual 0, does not render / supplied 23 (two of them also hold out-of-scope pairs: Rev 8:11 article ↔ demonstrative, Rev 7:15 a preposition pair). In 10 changed verses some hinted items stay: TR/textual 0, does not render / supplied 10. |

## Changed verses

Format: `- Book c:v — before → after — why.`

- Philemon 1:9 — s τοιοῦτος ὤν(5 6) + t не иной кто → g 5 = не иной кто; s 6 — in "being such a one as Paul" → "none other than I, Paul", the correlative τοιοῦτος of ὡς (→ как) is rendered by the identifying correlative "none other", while the participle "being" has no verb in the verbless Russian (TR the same, KJV "being such an one as Paul").
- Phil 3:8 — s ἀλλὰ μὲν οὖν γε(0 1 2 3) + t Да → g 0 1 2 3 = Да — the emphatic "yea rather" (KJV "Yea doubtless") is rendered by the affirmative Да, as registered Rom 10:18 and 9:20 link μενοῦνγε to Напротив and А, and the old `s` reason already said the particles were condensed into the Russian opening.
- Phil 3:21 — s δύνασθαι(17) + t действует, g 15 = силою → g 15 = действует; g 17 = силою — "силою, которою Он действует" ("by the power with which he works") swaps the parts of speech of "the working (ἐνέργειαν) of his being able (δύνασθαι)", so "works" renders the working and "power" the being able (TR the same, KJV "the working whereby he is able").
- Phil 4:6 — s γνωριζέσθω(15) + t открывайте → g 15 = открывайте — the third-person passive "let your requests be made known" is rendered by the active "disclose your desires", a voice shift of the same predicate (TR the same).
- Phil 4:8 — s εἴ τις(16 17) + t что#6 только → g 16 17 = что#6 только; s 20 21 — the conditional indefinite "if there is any (virtue)" is rendered by the generalizing relative "whatever", which Russian writes once for virtue and praise, so the second εἴ τις stays `s` (TR the same, KJV "if there be any virtue, and if there be any praise").
- Phil 4:10 — s ἠκαιρεῖσθε(17) + t вам не благоприятствовали обстоятельства → g 17 = вам не благоприятствовали обстоятельства — "you lacked opportunity" is rendered "circumstances did not favour you", and вам stays in the group like the other subject pronouns of this verse (Я, вы#0, вы#1) (TR the same, KJV "ye lacked opportunity").
- Rev 2:6 — s ἔχεις(2) + t в тебе хорошо → g 2 = в тебе; t хорошо — "this you have" is rendered as a quality "in you", as ἔχεις → у тебя есть in Rev 3:4, and only the evaluation хорошо is a Russian addition (TR the same, KJV "this thou hast").
- Rev 3:4 — s ὀνόματα(3) + t человек; s εἰσιν(20) + t они → g 3 = человек; g 20 = они — "names" in its sense "persons" is rendered "people", as registered Acts 1:15 ὀνομάτων → человек, and the zero copula of ἄξιοί εἰσιν keeps its person in они, as registered Rev 16:6 and 14:5 (TR the same, KJV "a few names", "they are worthy").
- Rev 3:9 — s διδῶ(1) + t сделаю#0 → g 1 = сделаю#0; s 11 — "I give (some) of the synagogue" is rendered "I will make (it so) that", as the KJV renders the same TR verb δίδωμι ("I will make"); Я#0 stays `t` like Я#1 beside the already linked сделаю#1.
- Rev 7:16 — s πέσῃ(8) + t будет палить → g 8 = будет палить; s 9 — "the sun will not fall on them" is rendered "will not scorch them", the clause's only predicate with the same subject and object (TR the same, KJV "light on"), and ἐπί stays `s` because палить takes its object directly.
- Rev 17:11 — g 20 note "…; retain actual morphology." → a factual note — the note ended with an instruction.
- Rev 18:19 — s χοῦν(2) + t пеплом → g 2 = пеплом; g 1 3 note rewritten — "dust" thrown on the head in mourning is rendered by the Russian mourning idiom "ash", the only rendering of the word (TR the same, KJV "dust"), and the `g 1 3` note ended with an instruction ("retain actual throwing verb …").
- Rom 2:3 — g 0 = Неужели думаешь ты → g 0 = думаешь ты; t Неужели — неужели marks the rhetorical question and does not render λογίζῃ "you reckon", so it must not sit in the verb's link (like другие in 1 Cor 4:3, pack 01 peer); neither N1904 nor TR has a particle there (KJV "And thinkest thou this").
- Rom 9:10 — h 9 note "Prefer the actual … participle …; the conception noun remains an alternative." → a factual note — the note gave an instruction; the head itself (ἔχουσα → она) is unchanged.
- Rom 15:16 — h 24 note "Open the actual Spirit noun." → a factual note — the note gave an instruction.
- Rom 15:24 — h 0 note "Open the actual temporal comparison adverb in the construction." → a factual note — the note gave an instruction.

## Left unchanged

- Philemon 1:9 — ὤν stays `s` because the Russian self-identification is verbless, and я stays `t` as a supplied pronoun beside Павел.
- Phil 3:6 — γενόμενος has no Russian verb (the dash is a zero copula), and Божией is in neither N1904 nor TR (KJV "persecuting the church").
- Phil 3:8 — εἶναι is a zero infinitive before the predicative instrumental тщетою, and все#1 repeats an object the Greek leaves unstated in the second clause (series practice keeps such repeats `t`).
- Phil 3:12 — the second ἤδη has no Russian word, and "Говорю так" is a supplied speech frame (KJV "Not as though").
- Phil 3:21 — которою is the supplied relative that turns the articular infinitive into a clause.
- Phil 4:8 — ἐστίν is a zero copula in the list, and мои is a supplied possessive with братия.
- Phil 4:10 — ποτέ and ἐφ’ ᾧ have no Russian words, and прежде states the time of the imperfect without a Greek word (KJV "wherein ye were also careful").
- Phil 4:18 — посланное is a supplied predicate for τὰ παρ’ ὑμῶν "the things from you" (KJV likewise adds "which were sent"), so the article and παρά stay `s`.
- Rev 2:6 — хорошо stays `t` as the Russian evaluation, and ты is a supplied subject.
- Rev 2:17 — the resumptive αὐτῷ(13) has no Russian word, and слышать is in neither N1904 nor TR (KJV "He that hath an ear, let him hear").
- Rev 3:4 — одеждах is a supplied head noun for the substantival λευκοῖς "white (garments)".
- Rev 3:9 — εἶναι has no verb in "что они Иудеи", and которые and таковы are supplied (the relative of the article-participle and the pro-predicate of "не суть таковы").
- Rev 3:10 — μελλούσης is not rendered beside the Russian future придет (as μέλλω in John 11:51 and Acts 13:34), and которая belongs to the article-participle frame, which is left to the global article rule.
- Rev 5:12 — ἐστιν is a zero copula with no pronoun, and которые is a supplied relative for the participle λέγοντες.
- Rev 7:14 — εἰσιν is a zero copula inside "это те" (registered Rev 14:4 links Οὗτοι the same way), and которые and свои#1 are supplied.
- Rev 7:15 — ныне is in neither N1904 nor TR (KJV "Therefore are they before the throne"), and ἐπ’ / в#1 is a preposition pair whose reasons already state the shift from "over" to "in".
- Rev 7:16 — the second ἔτι is not repeated in Russian, and ἐπ’ has no preposition because палить takes its object directly.
- Rev 8:11 — λέγεται has no verb in the nominal "Имя сей звезде", and сей is an article ↔ demonstrative pair left to the global rule.
- Rev 14:17 — the intensive αὐτός has no Russian word beside также, and находящегося is a supplied participle for the attributive article phrase.
- Rev 17:11 — αὐτός and the second ἐστιν are not rendered, and которого repeats the relative for the negative existence (series practice keeps repeats `t`).
- Rev 18:19 — λέγοντες is not rendered before the lament.
- Rev 21:12 — ἅ ἐστιν is condensed into the genitive "имена двенадцати колен", and "на#1 воротах" repeats the location already given in the angel clause.
- Rev 21:17 — ἐστιν is a zero copula, and мера repeats the head noun of мерою.
- Rom 1:32 — εἰσίν is a zero copula in "достойны смерти", and однако supplies the concessive relation of the participle ἐπιγνόντες, which is already linked to знают.
- Rom 2:1 — the vocative ὦ has no Russian word, and судом is a supplied noun in "тем же судом, каким".
- Rom 2:3 — τοῦτο, ὦ and the emphatic σύ of the ὅτι clause have no Russian words, and сам is a Russian intensifier with делая, not a moved σύ.
- Rom 2:28 — ἐστιν is a zero copula, and таков is a pro-predicate standing for Иудей.
- Rom 3:8 — ἐστιν is a zero copula in "Праведен суд", and так points back to the maxim that Russian moves to the front of the sentence.
- Rom 9:7 — εἰσίν is a zero copula, and "которые от" is a supplied relative frame for the recast clause.
- Rom 9:10 — ἑνός "by one (man)" is reinterpreted as "at one time" (в одно время), a different referent and role, and "двух сыновей" is in neither N1904 nor TR (KJV "had conceived by one").
- Rom 15:16 — the subject με of εἶναι has no Russian word, and Богу is a supplied recipient (KJV "acceptable").
- Rom 15:20 — οὕτως has no Russian word, and там is the supplied antecedent of где.
- Rom 15:24 — πρῶτον has no Russian word, and общением and хотя are supplied around "наслажусь … с вами, … отчасти".

## Doubts and follow-ups (not edited)

- Rev 2:6 в тебе is the weakest new link: it carries the addressee as well as the possession; if a reviewer reads it as only the subject, the verse should go back to `s 2` + `t в тебе хорошо` with the old reasons.
- Phil 4:10 вам is folded into the ἠκαιρεῖσθε group for consistency with this verse; `t вам` beside `g 17 = не благоприятствовали обстоятельства` would also be defensible (pack 03 peer, Acts 5:4).
- Philemon 1:9 не иной кто shifts likeness ("such") to identity ("none other"); the link rests on the shared correlative role with как.
- Rom 2:1 `g 12 13 = другого#0 + другого#1 + другого#2` links one τὸν ἕτερον to three Russian words, two of them supplied objects of κρίνων; README rule 7 allows understood-again repeats, but the series usually keeps repeats `t`.
- Phil 3:8 `t от` could be folded into `я + отказался`, as the pack 13 peer cites registered folds of "отказался от".
- Rev 7:15 ἐπ’ → в#1 could be linked as a shifted preposition if function-word pairs are revisited.
