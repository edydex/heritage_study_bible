# SYNO-W sense-shift pass (pack 04)

Method: the 54 verses of pack 04 (26 chapter files: Acts 21–28, Colossians, Ephesians, Galatians, Hebrews 3–10) were read against the Nestle 1904 Greek, the printed TR and the Russian as given, starting from the scanner hints in `hints.json` (Greek content tokens left `s`, Russian content words left `t`), and every other line of each verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory, and are named only where certain. Precedents were read in the registered dumps (`syno2/work-12/regall/`) and the earlier SYNO-W notes.
Decisions follow `split-pairs-2026-11-20.md` and packs 11–13: a Russian content word that is the only rendering of a Greek word is linked with a note even when the sense, voice, part of speech or construction shifts; a zero copula (here also a participle of εἰμί) whose subject survives only in a Russian pronoun is linked to that pronoun; a TR word, a supplied head noun, copula, correlative or frame word, and a title swap with no textual variant (Eph 5:10, 5:17) stay `s`/`t`.
The edited pack (`work-04/pack04.txt`, from `pack04.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 26 chapters, `chapters failing: 0`); in every compiled chapter only the 28 changed verses differ from the registered file. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 |
| Verses changed | 28 |
| Links added (Greek tokens newly linked) | 22 new `g` lines, 24 Greek tokens newly linked (Gal 2:10 αὐτὸ τοῦτο and Gal 4:8 τοῖς … οὖσιν are two-token units); 23 `t` lines removed |
| Other fixes | 8 in 8 verses: 3 reasons rewritten to name the TR word the Russian follows (Acts 21:13 Но = δέ; Acts 23:27 его = αὐτόν, which also unlinks его from ἄνδρα; Acts 24:21 вами = ὑφ’ ὑμῶν); 2 groups with both `h` heads on one token repaired (Acts 26:2, ὑπό moved out of the group; Acts 27:21, heads merged and h 3 = как added); 2 false notes or reasons corrected (Col 4:6 g 8 11; Heb 8:9 s 12); 1 `t` word folded into the link it belongs to (Heb 10:28 наказывается) |
| Candidates left unchanged | 26 unchanged verses: TR/textual 2 (Acts 21:22, 28:25); does not render / supplied 24, including 2 title swaps kept by convention (Eph 5:10, 5:17). Inside changed verses, 14 hinted Greek tokens stay `s`: TR/textual 2 (Acts 21:13 τότε, 24:21 ἐφ’); does not render / supplied 12. |

## Changed verses

Format: Book c:v — before → after — why.

- Acts 21:3 — s ἦν(19) + t надлежало → g 19 = надлежало; s 1 narrowed — the periphrastic ἦν ἀποφορτιζόμενον means "was to unload" (KJV "was to unlade"), and Russian renders that auxiliary sense with надлежало while сложить already renders the participle.
- Acts 21:13 — s 0 13 18 + t Но → s 0 and t Но naming TR δέ, s 13 18 — Russian Но follows printed TR ἀπεκρίθη δὲ ὁ Παῦλος (Slavonic "Отвѣща же"), so N1904 τότε stays unlinked; хочу stays `t` because готов already renders ἑτοίμως ἔχω.
- Acts 21:36 — s Αἶρε(7) + t смерть → g 7 = смерть; g 8 note rewritten — the cry "take him away" (TR the same, KJV "Away with him") is rendered as the cry "death to him", the only rendering of the imperative.
- Acts 23:27 — s μέλλοντα(8) + t готовы были → g 8 = готовы были; g 1 = человека + его → g 1 = человека + t его — "about to be killed" is rendered "were ready to kill" as the clause turns active, like συλλημφθέντα → схватили in the same verse; его renders the αὐτόν that TR adds after ἐξειλόμην (KJV "rescued him"), as Acts 25:8 Он = TR αὐτοῦ.
- Acts 24:21 — s 1 17 reason rewritten — вами follows printed TR ὑφ’ ὑμῶν "by you" (KJV "by you"), so the old claim that ἐπί "has an equivalent" in the agent instrumental was false.
- Acts 26:2 — s μέλλων(13) + t могу → g 13 = могу; g 3 4 with h 3 + h 3 → g 3 = обвиняют + меня + s 4 — "being about to (defend myself)" is rendered "I can (defend myself)" (TR the same), like μέλλω → хотел in Luke 10:1; both heads sat on ἐγκαλοῦμαι because ὑπό renders no Russian word, as the agent prepositions in Acts 23:27.
- Acts 27:21 — h 2 = ели + h 2 = не#0 → h 2 = не#0 ели + h 3 = как — both heads sat on ἀσιτίας while the genitive-absolute participle ὑπαρχούσης, which the group renders with как, had none.
- Acts 27:29 — s ηὔχοντο(13) + t ожидали → g 13 = ожидали — the main verb "they prayed for (day to come)" is rendered "they waited for (day)" (TR the same, KJV "wished for the day"), like ἐζητήσαμεν → положили in Acts 16:10.
- Acts 28:26 — s βλέποντες(15) + t очами → g 15 = очами; s 0 narrowed — the intensifying participle of βλέποντες βλέψετε is rendered by the instrumental "with eyes", exactly as Ἀκοῇ ἀκούσετε → слухом услышите in the same verse.
- Col 2:19 — s ἐπιχορηγούμενον(15) + t будучи соединяемо → g 15 = будучи соединяемо — "being supplied" is rendered "being joined" in the slot before скрепляемо = συνβιβαζόμενον (TR the same, KJV "having nourishment ministered"), and будучи belongs to that participial phrase.
- Col 4:6 — g 8 11 note rewritten — ὑμᾶς is the subject of ἀποκρίνεσθαι under δεῖ, not of εἰδέναι, so the old note was false; the link itself (same referent вы) stands.
- Eph 2:10 — s περιπατήσωμεν(18) + t нам исполнять → g 18 = нам исполнять; s 15 16 17 reason rewritten — "that we should walk in them" is rendered "for us to carry out" (TR the same), with the subject as the dative нам.
- Eph 2:20 — s ὄντος(8) + t имея → g 8 = имея — the genitive absolute "Christ being the cornerstone" is turned into "having Christ as the cornerstone", a construction shift of the same predicate, like κρατοῦντος → не отходил от in Acts 3:11.
- Eph 4:15 — s ἀληθεύοντες(0) + t истинною → g 0 = истинною — the participle "speaking the truth" (TR the same) is rendered as the adjective "true" on love.
- Eph 5:19 — s λαλοῦντες(0) + t назидая → g 0 = назидая — "speaking (to one another)" is rendered "edifying" (TR the same), and g 1 already links ἑαυτοῖς to its object самих себя.
- Gal 2:10 — s αὐτὸ τοῦτο(8 9) + t в точности → g 8 9 = в точности + h 8 — the emphatic "this very thing" is rendered "exactly", since что already renders the object ὅ (TR the same); joined as a unit like Phil 1:6 αὐτὸ τοῦτο → в том.
- Gal 4:8 — s τοῖς(7), οὖσιν(10) + t которые → g 7 10 = которые — the articular participle "those who are" becomes a relative clause with a zero copula, so its subject которые is its only trace (1 Tim 1:13 ὄντα → который был; Col 2:13 ὄντας → которые были); богам stays a supplied head noun.
- Heb 3:2 — s ὄντα(1) + t Который → g 1 = Который — "being faithful" becomes "who is faithful" (KJV "Who was faithful") with a zero copula, so Который is the only trace of the participle.
- Heb 3:14 — s ὑποστάσεως(9) + t жизнь → g 9 = жизнь — "the beginning of our confidence (substance)" is rendered "the begun life" (TR the same), with ἀρχήν → начатую already linked.
- Heb 5:8 — s ὤν(1) + t Он → g 1 = Он — "though being Son" becomes "though He is Son" with a zero copula, so Он is the participle's only trace (καίπερ → Хотя was already linked).
- Heb 7:26 — s γενόμενος(17) + t превознесенный → g 17 = превознесенный — "having become (higher than the heavens)" (KJV "made higher") is rendered "exalted", with ὑψηλότερος → выше already linked.
- Heb 8:6 — s ἐστιν(8) + t он → g 8 = он — a zero copula whose subject survives only in он, as in registered Heb 5:13 and in Acts 23:27 g 20 = он of this pack.
- Heb 8:9 — s 12 reason rewritten — the Russian past взял has no person ending, so the old claim that Russian "supplies a finite first-person ending" was false.
- Heb 9:5 — s ἔστιν(11) + t нужно → g 11 = нужно — impersonal οὐκ ἔστιν "it is not possible (to speak)" (KJV "we cannot") is rendered "it is not needed".
- Heb 9:8 — s ἔτι(12) + t доколе → g 12 = доколе — "while the first tent still has standing" is rendered "as long as it stands", and доколе is the only Russian word for ἔτι (μήπω already has еще не).
- Heb 10:7 — s κεφαλίδι(5) + t начале → g 5 = начале — the "roll" (literally "little head") of the book is rendered "beginning", after Slavonic главизна (TR the same, KJV "volume").
- Heb 10:28 — g 11 = смертью + t наказывается → g 11 = наказывается смертью — the finite "dies" is rendered by the phrase "is punished with death", whose finite verb was left `t`.
- Heb 10:39 — s ἐσμέν(3) + t стоим → g 3 = стоим — ἐσμέν governs both genitives; Russian leaves it zero in the first clause and renders it in the parallel second clause as "we stand (in faith)" (rule 7).

## Left unchanged

- Acts 21:13 — τότε(0)/Но stays `s`/`t` as TR δέ (see above), and хочу is a second Russian readiness verb beside готов, not a rendering of τότε.
- Acts 21:22 — ἐστιν(2) is a zero copula in "что же?", and соберется народ and ибо render printed TR πάντως δεῖ πλῆθος συνελθεῖν· ἀκούσονται γάρ (KJV "the multitude must needs come together: for"), which the "printed comparison" reasons already say.
- Acts 22:22 — αὐτῶν(11) "their (voice)" has no Russian word in подняли крик, and засим is a supplied transition.
- Acts 23:6 — ἐστίν(8) is a zero copula whose subject часть is linked, εἰμι(22) has the explicit ἐγώ → я, and тут is a supplied deictic.
- Acts 23:27 — αὐτῶν(11), the agent "by them", has no word once Russian makes Иудеи the subject.
- Acts 24:5 — πᾶσιν(9) "all" is not rendered (TR also πᾶσι), and живущими and общества are explanatory additions.
- Acts 24:21 — ἐφ’(17) stays `s` because вами follows TR ὑφ’ ὑμῶν (reason rewritten, see above).
- Acts 25:4 — μέλλειν(12) is absorbed into the future отправится, and туда is a supplied destination.
- Acts 25:14 — τίς(17) is not rendered, and здесь is a supplied deictic beside есть = ἐστιν.
- Acts 27:21 — ὦ(14) has no Russian word before мужи, and чем is a supplied relative-result link.
- Acts 27:29 — που(3) is not rendered, and γενέσθαι(15) has no word because Russian makes "day" the object of ожидали.
- Acts 27:44 — ἐγένετο(17) is dropped before "все спаслись", and спасаться is supplied for the elliptical first clause (the Greek verb understood there is ἐξιέναι of 27:43).
- Acts 28:4 — ἐστιν(17) is a zero copula marked by a dash, and Божий and когда#1 are supplied.
- Acts 28:19 — ἔχων(12) "having (anything to accuse)" is recast as purpose чтобы обвинить, and впрочем is a supplied qualification.
- Acts 28:25 — ὑμῶν(25)/нашим stays `s`/`t` because Russian follows TR ἡμῶν (KJV "our fathers"), and следующие introduces the quotation rather than rendering ἕν "one".
- Acts 28:26 — λέγων(0) has no Russian word before the quotation (TR λέγον, KJV "Saying").
- Col 2:14 — αὐτό(18), the object of nailing, has no word in "пригвоздил ко кресту", and бывшее is a supplied participle.
- Col 4:6 — δεῖ(10) is implicit in the modal infinitive как отвечать, and да будет and дабы are a supplied copula and conjunction.
- Eph 2:10 — αὐτοῖς(17) "in them" has no word because которые already names the works.
- Eph 4:16 — σώματος(23) is not repeated in получает приращение, and взаимно and свою are explanatory additions.
- Eph 5:10 — Κυρίῳ(5)/Богу stays `s`/`t` as a title swap with no TR variant (KJV "unto the Lord"), the series convention of packs 08 and 11; ἐστιν(2) is a zero copula.
- Eph 5:17 — Κυρίου(11)/Божия stays `s`/`t` as a title swap with no TR variant (KJV "the will of the Lord").
- Eph 5:33 — ἕνα(5) is part of καθ’ ἕνα, expressed by каждый, and своего is a supplied possessor.
- Eph 6:8 — τοῦτο(7) resumes ἀγαθόν, which добра already renders, and по мере is a Russian proportion phrase.
- Gal 1:7 — ἔστιν(2) is a zero copula whose subject ὅ → которое is linked, and впрочем is supplied.
- Gal 2:9 — εἶναι(15) is absorbed into the instrumental столпами, and идти is a supplied motion infinitive.
- Gal 3:28 — ἐστε(19) has the explicit ὑμεῖς → вы, and пола is a supplied head noun.
- Heb 3:12 — ποτε(3) is not rendered in чтобы не, and дабы вам не is the Russian purpose frame for ἐν τῷ ἀποστῆναι.
- Heb 3:14 — βεβαίαν(12) "firm" has no Russian word.
- Heb 4:1 — ποτε(3) is not rendered, and когда is the frame of the genitive absolute.
- Heb 5:8 — ὧν(5) is part of ἀφ’ ὧν, recast in страданиями, and однако is a supplied correlative.
- Heb 6:6 — ἑαυτοῖς(7) "to themselves" is not rendered, and когда is a supplied frame.
- Heb 8:4 — ὄντων(10) is a zero existential whose Russian subject священники is TR ἱερέων, and здесь is a supplied deictic.
- Heb 8:6 — νῦν(0) has no Russian word, and Сей Первосвященник is a supplied subject.
- Heb 8:7 — ἐκείνη(4) is not rendered, and завет is a supplied head noun (KJV italic "covenant").
- Heb 8:9 — μου(12) has no separate Russian word, and когда is the frame of the genitive absolute (reason rewritten, see above).
- Heb 9:19 — παντί(9) is not rendered with the first народом, and пред renders the dative relation.
- Heb 10:2 — ἔτι(9) is not rendered, and жертву is a supplied object.
- Heb 10:28 — τις(1) is implicit in the substantival отвергшийся, and Если is the Russian conditional frame that 10:29 resumes with то.

## Doubts

- Heb 3:2, Heb 5:8 and Gal 4:8 extend the zero-copula rule to participles of εἰμί; seven registered verses outside this pack (2 Cor 8:22, 11:19, 11:31; John 8:47, 19:38; Luke 14:32; Phlm 1:9) still keep a participle of εἰμί `s` beside a `t` pronoun.
- Gal 2:10 could also link αὐτό alone and keep τοῦτο `s` as a resumptive of ὅ.
- Heb 9:8 ἔτι → доколе and Heb 10:39 ἐσμέν → стоим are structural links that `s`/`t` would also defend.
- Luke 23:18 (αἶρε/смерть), Matt 13:14 and Mark 4:12 (βλέποντες/глазами) have the same pattern as Acts 21:36 and 28:26 and are in other packs.
