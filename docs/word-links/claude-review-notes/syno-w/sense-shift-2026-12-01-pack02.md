# SYNO-W sense-shift pass (pack 02)

Method: the 52 verses (25 chapter files) of `pack02.txt` were each read against the Nestle 1904 Greek, the printed TR and the Russian as given. For every Greek content token left `s`, the question was whether a Russian `t` word or phrase is its only rendering, even with a shifted sense, voice, number, part of speech or construction. Every other line of the verse was also read for meaning. `hints.json` was used only as a list of suspicions. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and against the printed TR. Precedents were read in the registered dumps (`syno2/work-12/regall/`) and in the reviewed BSB and KJV files.
Decisions follow `split-pairs-2026-11-30-pack13.md` and `split-pairs-2026-11-20.md`:
- A Russian content word that is the only rendering of a Greek word is linked with a note.
- A word that follows a different TR wording stays `s`/`t`, and both reasons name the TR.
- Supplied head nouns, correlatives, frames and role changes stay `s`/`t`.
- A zero copula whose person survives only in a Russian pronoun is linked to that pronoun. This is the 2026-11-20 rule (Heb 5:13, Luke 14:31), and registered SYNO-W already links about 90 such pairs against about 53 that are left split.

Out of scope and left alone: article ↔ demonstrative and article ↔ relative pairs, function-word pairs, the negative after ἕως, and Rom 8:24.
The edited pack (`work-02/pack02.txt`, from `pack02.orig.txt`) was compiled with `pack.py apply`, which runs the real `fromtext`: 25 chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 52 |
| Verses changed | 33: 31 with new links, plus 2 with reason fixes only (2 Pet 3:4, Acts 3:18) |
| Links added (Greek tokens newly linked) | 45 tokens in 40 new `g` lines. 4 of them are zero copulas linked to the Russian subject pronoun: 1 Tim 6:2 ×2, 2 Cor 3:3, 2 Cor 12:11. 4 `h` heads were added for multi-token groups. |
| `t` lines | 41 removed and 7 written: 5 split off from removed multi-word `t` phrases (1 Tim 6:2 и#1 and им#1, 2 Cor 3:1 с вами, 2 Thess 2:7 не#1, 2 Tim 4:3 которые), and 2 with rewritten reasons |
| Other fixes | 5 fixes. Two instruction-like `h` notes were rewritten (2 Pet 1:20 "Open actual negation…", 2 Pet 3:4 "Open the actual relative pronoun"). Two reasons now name the TR word the Russian follows (2 Cor 11:6 `t известны`, Acts 3:18 `t Своих`). One Russian word was linked under rule 7 (2 Tim 3:14 что with οἷς). Reasons reworded only as a consequence of new links: 2 Cor 5:2 `s 1`, 2 Cor 3:3 `s 22`, 1 Tim 6:2 `s 18 19`. |
| Candidates left unchanged: TR/textual | 3 pairs, all inside changed verses: 2 Cor 3:3 καρδίαις/сердца (TR καρδίας), 2 Cor 11:6 φανερώσαντες/известны (TR φανερωθέντες), Acts 3:18 αὐτοῦ/Своих (TR αὐτοῦ after "prophets"). None of the 19 unchanged verses is a TR case. |
| Candidates left unchanged: does not render / supplied | 19 unchanged verses, plus hinted words left in 13 changed verses. These are supplied head nouns, frames and correlatives, unrendered words, role changes, and function-word pairs outside this pass. |

## Changed verses

Format: Book c:v — before → after — why.

- 1 Tim 4:3 — s ἀπέχεσθαι(2) + t употреблять → g 2 = употреблять — Russian renders "to abstain (from foods)" with its opposite, "to consume", placed under запрещающих, so the sense is kept, like κατέβη → поднялся in Luke 8:23 (TR the same, KJV "to abstain").
- 1 Tim 5:17 — s ἀξιούσθωσαν(6) + t должно оказывать → g 6 = должно оказывать — the main verb "let them be counted worthy" is rendered as the impersonal duty "one must render" honour (TR the same, KJV "be counted worthy").
- 1 Tim 6:2 — s εἰσιν(9, 15) + t они#0, они#1 → g 9 = они#0, g 15 = они#1; s εὐεργεσίας ἀντιλαμβανόμενοι(20 21) + t и благодетельствуют им → g 20 21 = благодетельствуют (h 20), t и#1, t им#1 — the two zero copulas keep their person only in the pronouns, and "those devoted to the good service" becomes a third predicate of the masters, "and do good (to them)" (TR the same).
- 2 Cor 3:1 — s ἑαυτοὺς συνιστάνειν(2 3) + t знакомиться с вами → g 2 3 = знакомиться (h 3), t с вами — "to commend ourselves" is rendered "to introduce ourselves, become acquainted", with the reflexive carried by -ся, as verb and reflexive are grouped in Acts 23:12 (заклялись) and Eph 4:19 (предались).
- 2 Cor 3:3 — s φανερούμενοι(0), ἐστέ(2), σαρκίναις(23) + t вы#0 показываете собою, вы#1, плотяных → g 0 = вы#0 показываете собою, g 2 = вы#1, g 23 = плотяных; s 22 reason now names TR καρδίας — the passive "being made manifest" is rendered actively, the dash-copula keeps its person only in вы, and σαρκίναις is the same word in both Greek texts, which Russian attaches to the tablets as TR does (KJV "fleshy tables of the heart").
- 2 Cor 5:2 — s ἐν τούτῳ(2 3) + t Оттого → g 2 3 = Оттого (h 3); s 1 reason narrowed to γάρ — Synodal takes ἐν τούτῳ causally, "for this reason", as ἐν τούτῳ → Посему in Acts 24:16.
- 2 Cor 5:17 — s ἰδού(10) + t теперь → g 10 = теперь — "behold", presenting the new state, is rendered "now", as ἰδού → тут in Luke 7:12 and καὶ ἰδού → тогда in Luke 11:41.
- 2 Cor 6:6 — s γνώσει(3) + t благоразумии → g 3 = благоразумии — "knowledge" is rendered "prudence" in the same list slot, and TR has the same noun (KJV "by knowledge"), like προφήτης → стихотворец in Titus 1:12.
- 2 Cor 7:15 — s ἐστιν(7) + t расположено → g 7 = расположено — "(his affections) are toward you" is rendered "is disposed toward you", and registered SYNO-W links ἐστιν to lexical predicates such as находится, принадлежит and означает.
- 2 Cor 8:16 — s αὐτήν(7) + t такое → g 7 = такое — "the same diligence" is rendered "such diligence", cf. τὰ αὐτά → такие же in 1 Pet 5:9 (TR the same, KJV "the same earnest care").
- 2 Cor 9:3 — s ἡμῶν(8) + t моя → g 8 = моя — only the number changes (TR ἡμῶν, KJV "our boasting"), since Paul writes ἔπεμψα and ἔλεγον in the singular, like παρεκάλει → просили in Mark 5:10.
- 2 Cor 10:10 — s βαρεῖαι(5), ἰσχυραί(7), ἀσθενής(13) + t строг, силен, слаб → g 5 = строг, g 7 = силен, g 13 = слаб — the three predicate adjectives move from the letters and the bodily presence onto the man, like θανάτου → смертоносным in 2 Cor 3:7 (TR the same, KJV "weighty and powerful … weak").
- 2 Cor 10:15 — s μεγαλυνθῆναι(17) + t увеличить → g 17 = увеличить — the passive "to be enlarged" is rendered actively, with удел наш as object (TR the same, KJV "enlarged").
- 2 Cor 11:6 — s ἐν πᾶσιν(14 15) + t совершенно → g 14 15 = совершенно (h 15); t известны reason names TR φανερωθέντες — the doubled "in all (things)" after ἐν παντί → во всем is rendered by the intensifier "completely", while известны stays `t` because it follows the TR passive (KJV "made manifest").
- 2 Cor 12:2 — s τοιοῦτον(23) + t который → g 23 = который — "such a one" takes up the man after the parenthesis and is rendered by the relative placed before it, as BSB links τὸν τοιοῦτον → "who" in this verse and SYNO-W links ὁ τοιοῦτος → он in 2 Cor 2:7.
- 2 Cor 12:8 — s ἀποστῇ(7) + t удалил его → g 7 = удалил его — the intransitive "that it depart" is rendered transitively, "that He remove it" (TR the same, KJV "that it might depart").
- 2 Cor 12:11 — s ὤφειλον(7), εἰμι(20) + t бы надлежало, я → g 7 = бы надлежало, g 20 = я — "I ought (to be commended)" is rendered as the commenders' obligation, and the zero copula keeps its person only in я.
- 2 John 1:6 — s αὕτη(1) + t в том → g 1 = в том — the demonstrative that points ahead to the ἵνα clause is rendered "(consists) in this", which points ahead to the чтобы clause.
- 2 Pet 1:8 — s καθίστησιν(10) + t останетесь → g 10 = останетесь — "(these) make you" is rendered with the addressees as subject, "you will remain" (TR the same, KJV "they make you").
- 2 Pet 1:14 — s ἐστιν(3) + t должен → g 3 = должен — "the putting off of my tent is imminent" becomes "I must soon put off", and the KJV review links ἐστιν to "I must put off" in the same verse.
- 2 Pet 1:20 — s γίνεται(10) + t нельзя → g 10 = нельзя; h 9 note rewritten — "(no prophecy) comes about from one's own interpretation" is rendered "cannot be explained by oneself", and the old `h` note was an instruction.
- 2 Pet 3:4 — h 10 note rewritten — "Open the actual relative pronoun" was an instruction, and the note now states the head.
- 2 Thess 2:7 — s γένηται(14) + t не#1 будет взят → g 14 = будет взят, t не#1 — "comes out of the midst" is rendered "is taken from the midst", as in KJV "be taken out of the way", and the не of пока не stays `t` (the negative after ἕως is out of scope).
- 2 Thess 2:10 — s αὐτούς(18) + t своего → g 18 = своего — the subject of "be saved" becomes the reflexive possessor of спасения with the same referent (TR the same), like αὐτῶν → свои in John 12:40.
- 2 Tim 3:14 — s ἐπιστώθης(7) + t что тебе вверено → g 7 = тебе вверено; g 4 = чему + что — "you were assured (of)" is rendered "was entrusted to you" (TR the same, KJV "hast been assured of"), and что repeats the relative οἷς that serves both verbs (rule 7).
- 2 Tim 4:3 — s κνηθόμενοι(17), ἀκοήν(19) + t которые льстили бы слуху → g 17 = льстили бы, g 19 = слуху, t которые — "having itching ears" becomes the teachers' act, "who would flatter the hearing", and ἀκοή and слух are the same noun (TR the same).
- Acts 1:18 — s μέσος(13) + t чрево его → g 13 = чрево его — "he burst in the middle" is rendered "his belly burst" (TR the same, KJV "in the midst").
- Acts 1:21 — s εἰσῆλθεν(10), ἐξῆλθεν(12) + t пребывал, обращался → g 10 = пребывал, g 12 = обращался — the idiom "went in and out among us" is rendered verb for verb as "stayed and associated with us" (TR the same, KJV "went in and out").
- Acts 2:31 — s προϊδών(0) + t прежде → g 0 = прежде — "foreseeing, he spoke" is rendered "he spoke beforehand" (TR the same, KJV "seeing this before").
- Acts 3:4 — s εἶπεν(8) + t сказали → g 8 = сказали — only the number changes (TR singular too), as with παρεκάλει → просили in Mark 5:10.
- Acts 3:7 — s σφυδρά(16) + t колени → g 16 = колени — "ankles" is rendered "knees", and TR has the same noun (KJV "ancle bones"), so this is a sense shift, not a variant.
- Acts 3:17 — s καὶ νῦν(0 1) + t Впрочем → g 0 1 = Впрочем — the transitional "and now" is rendered "nevertheless", as καὶ νῦν → Итак in Acts 22:16 and Acts 7:34.
- Acts 3:18 — t Своих reason names TR — Своих follows TR αὐτοῦ after "the prophets" (KJV "all his prophets"), as `s 13` already said.

## Left unchanged

- 1 Tim 6:2 — с ними is the supplied object of обращаться.
- 2 Cor 1:8 — ἡμᾶς is the infinitive's subject, which Russian leaves to не надеялись, and оставить belongs to the idiom оставить в неведении for the already linked ἀγνοεῖν (registered SYNO-W folds it in 1 Cor 10:1, 12:1 and Rom 1:13 but not in Rom 11:25 or 1 Thess 4:13).
- 2 Cor 2:7 — уже says the punishment has gone far enough and does not render the adversative τοὐναντίον, and дабы belongs to μή πως "lest", a function-word pair outside this pass (elsewhere it is grouped, e.g. 1 Cor 9:27 `g 7 8 = дабы + не`).
- 2 Cor 3:1 — Ἀρχόμεθα "we begin" has no Russian rendering, нам carries only its person, and Неужели#0 frames the question.
- 2 Cor 3:3 — καρδίαις(22) / сердца stays `s`/`t` because сердца follows the printed TR genitive καρδίας (KJV "of the heart"), and both reasons now say so.
- 2 Cor 5:10 — εἴτε is the first "either" and живя в is a Russian paraphrase around διά; both are function words, outside this pass.
- 2 Cor 5:17 — γέγονεν stays `s` as the zero-copula present of "все новое", and все stays `t` as TR τὰ πάντα (KJV "all things").
- 2 Cor 8:11 — καθάπερ … οὕτως "as … so" are recast as the relative чего and the correlative то, which is a change of role, and самое is an emphatic addition.
- 2 Cor 8:17 — ἐδέξατο "he accepted" has no Russian rendering, because Russian says only that Paul asked him, and хотя и is the concessive frame for μέν, a function-word pair.
- 2 Cor 8:19 — μόνον belongs to the not-only lead-in that и притом absorbs, в соответствие is the second purpose phrase under πρός, and которому stands for the participle's article (article ↔ relative).
- 2 Cor 8:20 — τοῦτο is unrendered, приношений is an explanatory head noun, and вверяемых belongs to the paraphrase of διακονουμένῃ, which is already linked to служению.
- 2 Cor 10:7 — εἶναι is the zero copula of the content clause, τοῦτο and πάλιν are unrendered, and сам belongs to сам по себе for ἐφ’ ἑαυτοῦ.
- 2 Cor 10:10 — некто is the supplied subject of говорит (singular φησίν).
- 2 Cor 10:18 — ἐστιν is a zero copula with no Russian pronoun, кто stands for the participle's article (article ↔ relative), and сам is an intensifier.
- 2 Cor 11:6 — φανερώσαντες(13) / известны stays `s`/`t` because Russian follows the printed TR passive φανερωθέντες (KJV "made manifest").
- 2 Cor 11:19 — люди is a supplied head noun of the apposition, and ὄντες has no Russian word.
- 2 Cor 12:9 — Господь is a supplied name (TR also has only εἴρηκεν, KJV "he said"), and ἐπί → во is a preposition pair outside this pass.
- 2 Cor 12:11 — против marks the bare genitive of comparison.
- 2 Cor 13:1 — раз is the supplied noun of "в третий раз", and τοῦτο has no Russian counterpart, since уже adds emphasis rather than rendering it.
- 2 John 1:6 — ἐστιν(14) is a zero copula beside Это (linked to αὕτη), and которую replaces the comparative καθώς, which is a change of role.
- 2 Pet 1:8 — Если, то вы and без are supplied frame words.
- 2 Pet 3:4 — ἐστιν is a zero copula, and стали is the inchoative auxiliary beside the already linked ἐκοιμήθησαν → умирать.
- 2 Thess 2:7 — не совершится до тех пор is a predicate that Russian supplies for the Greek ellipsis.
- 2 Tim 2:14 — служит is a supplied finite verb of the Russian relative clause, and ἐπ’ before οὐδέν is a preposition (its parallel ἐπί → к#1 is linked), outside this pass.
- Acts 1:7 — дело is a supplied head noun (не ваше дело), and ἐστιν is a zero copula.
- Acts 1:10 — ἦσαν is the periphrastic auxiliary carried by смотрели, and во время frames the genitive absolute.
- Acts 1:13 — ἦσαν is the periphrastic auxiliary carried by пребывали, and брат is a supplied kinship noun.
- Acts 1:14 — ἦσαν is the periphrastic auxiliary carried by пребывали, and некоторыми is a supplied quantifier.
- Acts 1:18 — οὗτος is unrendered because Russian continues the subject, and когда is the temporal frame of the participle.
- Acts 1:21 — ἀνδρῶν is unrendered, которые stands for the participle's article, and ἐφ’ → с#1 is a preposition pair outside this pass.
- Acts 2:15 — теперь is a Russian addition beside the zero copula of "it is the third hour" (KJV "it is but the third hour").
- Acts 2:45 — всякую is a supplied qualifier (KJV "possessions and goods"), αὐτά is unrendered, and εἶχεν is absorbed in "по нужде каждого".
- Acts 3:7 — αὐτόν(7), the repeated object of ἤγειρεν, has no Russian word.
- Acts 3:18 — ἅ is recast as the comparative как … так, which is a change of role, so `s 3` and `t как` stay as they are.
