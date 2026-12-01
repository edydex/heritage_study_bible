# SYNO-W sense-shift pass (pack 07)

Method: all 53 verses of pack 07 (12 chapter files, Luke 11–22) that the sense-shift scan put in `hints.json` were read against the Nestle 1904 Greek, the printed TR and the Russian as given. For each hinted Greek content token I asked whether a Russian `t` word renders that Greek word's meaning (a shifted sense, voice, number or part of speech is fine), and every other line of each verse was read for meaning. A Russian word that only stands in the slot of the Greek word in a paraphrase, or only carries a subject or modality the Greek implies (a zero copula's pronoun, a "must" implied by ἵνα), was not linked. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory, and a TR word is named only where certain. Precedents were read in the registered dumps (`syno2/work-12/regall/`): Luke 19:20 (ὁ ἕτερος → третий), Luke 23:29 (relative + verb → participle), Luke 5:12 (ἰδού left beside пришел), Luke 11:18 and Mark 3:24–25 (ἐφ’ ἑαυτόν), Luke 13:25–26 (ἄρξησθε → станете), Matt 13:22 and Acts 10:17 (copula → "mean"), Acts 17:20 and 23:19 (такое), the ζητέω renderings (Matt 12:46 желая, Matt 21:46 старались, Acts 21:31 хотели), and the 74 registered article → который/кто links (2 Cor 12:21, 1 Pet 1:10).
Decisions follow `split-pairs-2026-11-20.md`, pack 13 and pack 06: a Russian word that is the only rendering of a Greek word is linked with a one-sentence note; a pronoun rendered by a noun (or the reverse) is linked only for the same referent with the same TR word; a change of referent or semantic category, a supplied head noun, relative, correlative or object, and a different TR word stay `s`/`t`. Notes that still carried pipeline instructions ("is not retagged", "no … lemma is substituted", "raw fields") were trimmed to their factual part.
The edited pack (`work-07/pack07.txt`, from `pack07.orig.txt`, edits in `work-07/tools/edit.py`) was compiled with `pack.py apply` (real `fromtext`, 12 chapters, `chapters failing: 0`); in every compiled chapter only the 32 changed pack verses differ from the registered file. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Verses changed | 32 (22 with new links; 10 with other fixes only: Luke 12:15, 12:36, 14:9, 18:36, 19:11, 20:1, 20:28, 21:36, 22:3, 22:53) |
| Links added (Greek tokens newly linked) | 25 tokens in 23 new `g` lines: 21 content-word sense shifts in 19 lines (two two-token groups: Luke 11:27 οὓς ἐθήλασας, Luke 19:17 ἴσθι … ἔχων), 3 pronouns kept with the same referent (Luke 12:46 αὐτοῦ, 18:7 αὐτοῖς, 21:21 αὐτῆς), 1 participle article rendered by a relative (Luke 19:27 τούς). 25 `t` lines removed, 1 narrowed (Luke 18:7 защищать). |
| Other fixes | 28: 2 `h` fixes (Luke 14:20 and 21:34, two heads on one token); 3 `t` words folded into the link they belong to (Luke 19:17 в#1; Luke 21:34 чтобы#0, чтобы#1); 7 reasons rewritten (Luke 12:15 s 8 and 21:36 s 7 now name the TR word; 12:36 s 8 false; 14:9 s 14, 19:27 s 16, 20:28 s 12 14, 21:21 t него#0 pipeline text); 16 notes trimmed of instruction-like text (Luke 18:7, 18:13 ×3, 18:36, 19:11, 19:27, 20:1 ×2, 20:20, 21:5, 21:21 ×2, 21:36, 22:3, 22:53). |
| Candidates left unchanged | 21 verses wholly unchanged, plus hinted items left inside 13 changed verses (listed below). TR/textual: 4 (Luke 12:15 πάσης; 14:24; 17:1; 17:4). Does not render / supplied: the rest (event formulas, zero copulas and their pronouns, supplied когда/Там/человек/вещь/бедствий/одного, implied modality должен, role or category changes such as σου → свое and αὕτη → теперь, a different meaning such as ἄρξῃ → должен будешь). |

## Changed verses

Format: Book c:v — before → after — why.

- Luke 11:27 — s οὓς ἐθήλασας(24 25) + t Тебя#1 питавшие → g 24 25 = Тебя#1 питавшие + h 25 — "the breasts which you sucked" is rendered with the roles reversed, "the breasts that fed You", and the relative + verb → participle grouping follows registered Luke 23:29 (непитавшие).
- Luke 12:1 — s καταπατεῖν(8) + t теснили → g 8 = теснили — "so that they trampled one another" is rendered "pressed one another", the only rendering of the infinitive (TR the same, KJV "trode one upon another").
- Luke 12:15 — s 8 split out with a TR reason — Russian has no "all" because it follows printed TR ἀπὸ τῆς πλεονεξίας (KJV "beware of covetousness").
- Luke 12:30 — s ἔθνη(4) + t люди → g 4 = люди — "the nations of the world" is rendered "the people of this world", the only rendering of the subject noun (TR the same).
- Luke 12:36 — s 8 reason rewritten — it said Russian moved πότε into "когда", but that когда renders the genitive absolute ἐλθόντος καὶ κρούσαντος and the t когда reason already says it is supplied.
- Luke 12:46 — s αὐτοῦ(23) + t его#1 → g 23 = его#1 — "his portion" is rendered "subject him to the lot", the same servant as object; the s reason itself said so (as 1 Pet 3:7 ὑμῶν → вам).
- Luke 12:58 — s πράκτορι, πράκτωρ(30 33) + t истязателю, истязатель → g 30 = истязателю; g 33 = истязатель — "officer, exactor" is rendered by the Slavonic word for "exactor" (modern "tormentor"), the only rendering of both nouns (TR the same, KJV "officer").
- Luke 14:2 — s ἦν(4) + t предстал → g 4 = предстал — "was before Him" is rendered as the event "appeared before Him", the only predicate of the clause.
- Luke 14:9 — s 14 reason rewritten — it carried pipeline text ("tagged … in both raw fields"); the pair stays unlinked (see below).
- Luke 14:20 — s ἕτερος(1) + t Третий → g 1 = Третий; h 4 = я removed — "another" is rendered "the third" guest, as registered Luke 19:20 ὁ ἕτερος → третий, and token 4 had two heads (я, женился), of which only the verb is a lexical head.
- Luke 14:34 — s ἀρτυθήσεται(12) + t исправить → g 12 = исправить — "with what will it be seasoned" is rendered actively "with what to restore it" (TR the same, KJV "seasoned").
- Luke 15:25 — s χορῶν(18) + t ликование → g 18 = ликование — "music and dancing" is rendered "singing and jubilation", the only rendering of the noun (TR the same).
- Luke 16:20 — s ἐβέβλητο(5) + t лежал → g 5 = лежал — the pluperfect passive "had been laid" is rendered by its resulting state "lay" (TR the same verb; Был and который stay as TR ἦν and ὅς).
- Luke 17:33 — s ζητήσῃ(2) + t станет → g 2 = станет — "seeks to preserve" is rendered "sets about preserving", the auxiliary of the clause, as ζητέω → желая, старались, хотели in registered verses and ἄρξησθε → станете in Luke 13:25–26.
- Luke 18:7 — s ἐπ’ αὐτοῖς(19 20) + t защищать их → g 20 = их; s 19; t защищать; g 5 7 note trimmed — "delay over them" is rendered "delay to defend them", so the elect stay the same pronoun with a new head while защищать is added and ἐπί has no word.
- Luke 18:13 — s ἤθελεν(6) + t смел → g 6 = смел; g 5 7, g 18, g 22 notes trimmed — "would not even lift" is rendered "did not dare even to lift", like μέλλω → хотел in Luke 10:1 (TR the same, KJV "would not").
- Luke 18:36 — g 3 note trimmed — "is not retagged as finite" was a pipeline instruction.
- Luke 18:39 — s ἐπετίμων(3) + t заставляли → g 3 = заставляли — "rebuked him that he should be silent" is rendered "made him be silent", the only rendering of the main verb (TR the same, KJV "rebuked").
- Luke 19:11 — g 18 note trimmed — "It remains the actual mello lexeme, not … dei" was a pipeline instruction.
- Luke 19:17 — s ἴσθι ἔχων ἐπάνω(11 13 14) + t возьми, t в#1 → g 11 13 = возьми + h 13; g 12 = в#1 управление; s 14 — the periphrastic imperative "be having authority" is rendered "take into management", and в belongs to the phrase that renders ἐξουσίαν; "over" has no Russian word.
- Luke 19:27 — s τούς(5) + t которые → g 5 = которые; g 15 and s 16 trimmed — the participle article of τοὺς μὴ θελήσαντας is rendered by the relative, as in the 74 registered article → который/кто links (2 Cor 12:21), so "no separately printed Greek word" was false.
- Luke 20:1 — g 6 and g 14 notes trimmed — "nonfinite form is retained" and "without changing the actual analyses" were pipeline instructions.
- Luke 20:17 — s ἐστιν(7) + t значит → g 7 = значит; s 6 18 — "what is this that is written" is rendered "what does it mean", as ἐστιν → означает in Matt 13:22 (audit) and εἴη → значило in Acts 10:17.
- Luke 20:20 — s ἐνκαθέτους(3) + t лукавых людей → g 3 = лукавых людей; g 10 note trimmed — "planted agents, spies" is rendered "crafty men", the only rendering of the substantival adjective (TR the same, KJV "spies").
- Luke 20:28 — s 12 14 reason rewritten — it now names printed TR ἀποθάνῃ (KJV "and he die without children") instead of "are not made into a dying verb".
- Luke 21:5 — s καλοῖς(8) + t дорогими → g 8 = дорогими; g 2 note trimmed — "beautiful stones" is rendered "costly stones" (TR the same, KJV "goodly stones").
- Luke 21:21 — s αὐτῆς(13) + t городе → g 13 = городе; s 12; g 14, g 21, t него#0 trimmed — "those in the midst of her" (Jerusalem, 21:20) is rendered "whoever is in the city", the same referent named by a noun, consistent with εἰς αὐτήν → в него#1 in the same verse (TR the same).
- Luke 21:34 — s κραιπάλῃ(10) + t объедением → g 10 = объедением; g 3 4 = не#0 + не#1 + t чтобы#0, t чтобы#1 → g 3 4 = чтобы#0 + не#0 + чтобы#1 + не#1; h 3 = не#0 + h 3 = не#1 → h 3 = не#0 + не#1 — "dissipation" is rendered "overeating" (KJV "surfeiting"), μή ποτε "lest" is "чтобы … не" as in Luke 12:58, 14:8 and Mark 14:2, and token 3 had two heads.
- Luke 21:36 — s 7 reason now names printed TR καταξιωθῆτε (KJV "accounted worthy"); g 5 note trimmed — the old reason ended with "kept distinct without a kataksioo substitution".
- Luke 22:3 — g 6 note trimmed — "without altering the actual lemma" was a pipeline instruction; the TR ἐπικαλούμενον claim stays.
- Luke 22:26 — s νεώτερος(12) + t меньший → g 12 = меньший — "as the younger" is rendered "as the lesser, junior" (TR the same, KJV "the younger").
- Luke 22:53 — g 10 note trimmed — "ekteino remains rather than a substituted lifting lemma" was a pipeline instruction.

## Left unchanged

- Luke 11:14 — ἐγένετο is the event formula and Однажды, когда are Russian narrative framing, not renderings of it.
- Luke 11:17 — the second clause "дом, разделившийся сам в себе" is a harmonization with Matt 12:25, so οἶκον/ἐπί stay `s` and the phrase `t`; ἐφ’ beside g 11 = само в себе matches registered Luke 11:18.
- Luke 11:29 — γενεά (repeated predicate noun) and ἐστιν have no Russian words ("род сей лукав"), and Когда, он are supplied.
- Luke 11:38 — πρῶτον has no Russian word, and рук is a Russian specification of the washing.
- Luke 11:44 — ἐστέ is a zero copula whose person only survives in вы, which carries the implied subject and so stays `t`; которыми and того are supplied.
- Luke 12:15 — πάσης stays `s` as a TR difference (reason now says so), and При этом is a Russian transition, not αὐτοῦ.
- Luke 12:36 — πότε has no Russian word; будьте is a supplied imperative copula and когда renders the genitive-absolute frame.
- Luke 12:46 — одной ("the same" lot) is a Russian addition.
- Luke 13:4 — человек is the supplied counting noun of "восемнадцать человек", not αὐτοί or ἀνθρώπους (a different group).
- Luke 13:11 — Там is a locative pointing back to the synagogue, not a rendering of ἰδού (unlike registered Luke 7:12 тут), and παντελές has no Russian word.
- Luke 14:5 — ἡμέρᾳ is absorbed into "в субботу", and если is the Russian conditional frame of the paratactic question.
- Luke 14:9 — ἄρξῃ "you will begin" and "должен будешь" "you will have to" differ in meaning (phase versus obligation), so the Russian only stands in the auxiliary's slot and the pair stays `s`/`t`.
- Luke 14:24 — the clause "ибо много званых, но мало избранных" is in neither N1904 nor TR (KJV lacks it), and ἀνδρῶν is not rendered.
- Luke 14:29 — ποτε (in μή ποτε) and the genitive-absolute subject αὐτοῦ have no Russian words; когда is the supplied frame.
- Luke 14:34 — вещь is the supplied head noun of "добрая вещь".
- Luke 15:7 — более is the comparative Russian supplies for "ἤ", and οἵτινες is absorbed into the participle имеющих (as the verse already says).
- Luke 15:26 — "что это такое" is a Russian idiom with a zero copula, so такое does not render εἴη (registered Acts 17:20 links θέλει … εἶναι → такое; left for a global decision).
- Luke 15:30 — свое changes the possessor from the father (σου "your living") to the son, so it is not the same referent (TR the same, KJV "thy living").
- Luke 15:31 — ἐστιν is a zero copula, and мой is a possessive Russian adds to the vocative.
- Luke 16:24 — αὐτός has no Russian word, and надо is the preposition governed by умилосердись.
- Luke 17:1 — Иисус does not render αὐτοῦ, which is a possessor of the disciples and absent from TR (KJV "unto the disciples").
- Luke 17:4 — в#1 день#1 follows TR τῆς ἡμέρας in the second clause (KJV "seven times in a day turn again"), and πρὸς σέ is not rendered.
- Luke 18:36 — "что это такое" is the same idiom as Luke 15:26, so εἴη stays `s`.
- Luke 19:2 — некто is a supplied indefinite while ἀνήρ is linked to человек, and αὐτός/ἦν are absorbed into the appositions.
- Luke 19:11 — εἶπεν is absorbed into присовокупил притчу, and Когда is the genitive-absolute frame.
- Luke 19:22 — Господин is a supplied speaker (KJV "And he saith"), and εἰμι is a zero copula.
- Luke 19:27 — αὐτούς (object of slaying) has no Russian word; the hinted которые renders the participle article instead.
- Luke 19:37 — ἤδη has no Russian word, and когда is the genitive-absolute frame.
- Luke 20:1 — ἐγένετο is the event formula and когда the genitive-absolute frame; тех follows TR ἐκείνων (KJV "those days").
- Luke 20:20 — ἑαυτούς and εἶναι are absorbed into притворившись благочестивыми; за Ним, каком-либо, в and которые are Russian additions.
- Luke 20:28 — должен only carries the obligation implied by ἵνα, and λέγοντες is not rendered.
- Luke 21:34 — ἐφ’ (and ἐν) have no Russian words, and за is the preposition of "смотрите за собою".
- Luke 21:36 — бедствий is the supplied head noun of "будущих бедствий", not γίνεσθαι, and сподобитесь follows TR καταξιωθῆτε.
- Luke 22:3 — одного is the supplied head of the partitive "из числа двенадцати", not ὄντα (KJV "being of the number").
- Luke 22:47 — появился is the verb Russian supplies to present the crowd, as registered Luke 5:12 leaves пришел `t` beside an unlinked ἰδού.
- Luke 22:53 — теперь "now" does not render αὕτη "this", because the demonstrative subject becomes a time adverb, and ἐστίν is a zero copula.
