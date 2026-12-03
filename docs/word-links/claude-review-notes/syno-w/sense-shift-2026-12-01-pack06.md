# SYNO-W sense-shift pass (pack 06)

Method: all 54 verses of pack 06 (16 chapter files: John 15–21, Jude 1, Luke 1–10) that the sense-shift scan put in `hints.json` were read against the Nestle 1904 Greek, the printed TR and the Russian as given. For each hinted Greek content token I asked whether a Russian `t` word is its only rendering, and every other line of each verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory; a TR word is named only where certain. Precedents were read in the registered dumps (`syno2/work-12/regall/`): Matt 8:8, 8:9, 10:14, 3:9, 13:22; Mark 6:11, 9:9, 9:20; John 1:42, 3:31, 8:47, 21:15–16; Heb 5:13; Luke 14:31; Acts 22:15.
Decisions follow `split-pairs-2026-11-20.md` and pack 13: a Russian word that is the only rendering of a Greek word is linked with a one-sentence note even when sense, voice, number or part of speech shifts; a zero copula whose person survives only in a Russian pronoun is linked to that pronoun (Heb 5:13, Luke 14:31); a change of referent or role (object → time adverb, person → place) or a supplied head noun, relative, correlative or object stays `s`/`t`; a different TR word stays `s`/`t` with both reasons naming it. Function-word split pairs were changed only where a registered parallel handles the same Russian the other way (Matt 8:9, Matt 10:14, John 8:47) or where the `t` reason was false.
The edited pack (`work-06/pack06.txt`, from `pack06.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 16 chapters, `chapters failing: 0`); in every compiled chapter only pack verses differ from the registered file. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 |
| Verses changed | 35 (29 with new links, 6 with other fixes only: John 21:4, John 21:17, Jude 1:19, Luke 2:36, Luke 3:15, Luke 3:23) |
| Links added (Greek tokens newly linked) | 31 tokens in 31 new `g` lines: 21 content-word sense shifts, 3 zero copulas linked to their Russian subject pronoun (John 15:27, Luke 6:48, Luke 7:6), 7 function words (John 18:37 ὁ; Luke 7:8 καί; Luke 9:5, 10:10, 10:35 ἄν; Luke 9:47, 10:7 παρά). 30 `t` lines removed, 2 narrowed (Luke 9:5 где, Luke 10:7 за труды), 1 split (Jude 1:19). |
| Other fixes | 12: 1 wrong `#n` link (Luke 3:15 в); 1 re-linked pair to match the parallel (Luke 7:8 ὑπ’/ἐμαυτόν, as Matt 8:9); 2 `h` fixes (Luke 2:36 two heads on token 10; Luke 8:43 two heads on token 13 merged); 3 false or incomplete reasons (Luke 3:23 ὡσεί; Jude 1:19 TR ἑαυτούς; John 21:17 TR Ἰωνᾶ in both reasons); 5 notes with leftover instruction-like text trimmed (John 18:37 g 16; John 21:4 g 3, g 4; John 21:17 g 12, g 28). |
| Candidates left unchanged | 19 verses wholly unchanged, plus hinted items left inside 22 changed verses (41 lines below). TR/textual: 3 (Jude 1:23; John 21:17 Ἰωάνου/Ионин; Jude 1:19 себя). Does not render / supplied: 18 unchanged verses and the leftovers listed below (zero copulas without a pronoun, the ἐγένετο formula, periphrastic auxiliaries, supplied когда/тут/там/здесь, supplied head nouns and relatives, role changes). |

## Changed verses

Format: Book c:v — before → after — why.

- John 15:27 — s ἐστε(9) + t вы#1 → g 9 = вы#1 — the copula is zero in Russian and its person survives only in вы, as in Heb 5:13.
- John 18:37 — s ὁ(33, article list) + t кто → g 33 = кто; g 16 note trimmed — "πᾶς ὁ ὢν ἐκ τῆς ἀληθείας" = "всякий, кто от истины" is handled as registered John 8:47 (ὁ → Кто, ὤν `s`), and the old `t кто` reason denied a Greek word that is there.
- John 20:7 — s ἕνα(18) + t другом → g 18 = другом — "in one place (by itself)" is rendered "in another place", the only qualifier of τόπον (TR the same, KJV "in a place by itself").
- John 21:4 — g 3 and g 4 notes trimmed — "not substituted here" and "the real histemi lemma remains" were reviewer instructions, not facts.
- John 21:17 — s 5 and t Ионин reasons rewritten; g 12 and g 28 notes trimmed — Russian Ионин follows TR Ἰωνᾶ (KJV "son of Jonas"), as John 1:42 and 21:15–16 already say, and two notes carried instruction-like text.
- Jude 1:15 — s ἠσέβησαν(16) + t произвело → g 16 = произвело — the only verb of the relative clause "which they committed impiously" is rendered "which their ungodliness produced" (TR the same).
- Jude 1:19 — t себя от единства веры → t себя + t от единства веры — the old reason said neither Greek text has себя, but TR reads ἀποδιορίζοντες ἑαυτούς (KJV "separate themselves"); от единства веры stays a Russian addition.
- Luke 1:5 — s θυγατέρων(20) + t рода → g 20 = рода — "of the daughters of Aaron" is rendered "of the lineage of Aaron", the only rendering of the noun (TR the same).
- Luke 1:17 — s ἑτοιμάσαι(20) + t представить → g 20 = представить — the purpose infinitive "to make ready" is rendered "to present", because приготовленный already renders κατεσκευασμένον; дабы stays `t` like чтобы in the same verse.
- Luke 2:15 — s ῥῆμα(23) + t что → g 23 = что; s 24 reason narrowed — "let us see this thing that has happened" = "посмотрим, что там случилось", where что fills the noun's slot, and the old s 23 reason described the participle instead of the noun.
- Luke 2:32 — s ἀποκάλυψιν(2) + t просвещению → g 2 = просвещению — "a light for revelation to the Gentiles" is rendered "for enlightenment" (TR the same, KJV "to lighten").
- Luke 2:34 — s σημεῖον(24) + t предмет → g 24 = предмет — "a sign spoken against" is rendered "an object of disputes" (TR the same).
- Luke 2:36 — h 10 = старости → h 12 = старости; h notes rewritten — старости renders ἡμέραις, not προβεβηκυῖα, so token 10 had two heads and token 12 none; the "Select the actual …" notes were instructions.
- Luke 3:8 — s ἄρξησθε(8) + t думайте → g 8 = думайте — "do not begin to say" is rendered "do not think to say", the wording of the parallel Matt 3:9 (TR has ἄρξησθε, KJV "begin not").
- Luke 3:15 — g ἐν(7) = в#0 + t в#1 → g 7 = в#1 + t в#0 — the registered link pointed "in their hearts" at the в of "в ожидании", and the `t` reason for expectation sat on the в of "в сердцах".
- Luke 3:23 — s 5 reason rewritten — Russian does mark ὡσεί "about": the inverted order "лет тридцати" means "about thirty years", so "without that qualification" was false.
- Luke 4:21 — s ὠσίν(13) + t слышанное → g 13 = слышанное — "fulfilled in your ears" is rendered "heard by you", the only rendering of the noun (TR the same).
- Luke 4:36 — s λόγος(12) + t значит → g 12 = значит — "what is this word" is rendered "what does this mean", λόγος taken as "account, meaning" (TR the same, KJV "What a word is this!").
- Luke 6:48 — s ἐστιν(1) + t Он → g 1 = Он; s 7 16 24 reason narrowed — the copula is zero and its person survives only in Он, as in Heb 5:13.
- Luke 7:6 — s εἰμι(27) + t я → g 27 = я — the copula is zero and its person survives only in я, as in Heb 5:13 and Luke 14:31.
- Luke 7:8 — g 9 = у, g 10 = себя, s καί(12) + t но, t в подчинении → g 9 = в подчинении, g 10 = у себя, g 12 = но — the Russian sentence is identical to registered Matt 8:9, which links ὑπ’ "under" to в подчинении and καί to но placed before the participle.
- Luke 7:29 — s ἐδικαίωσαν(8) + t воздали славу → g 8 = воздали славу — the main verb "they justified God" is rendered "they gave glory to God" (TR the same, KJV "justified God").
- Luke 7:40 — s ἀποκριθείς(1) + t Обратившись → g 1 = Обратившись — the participle "answering" is rendered "turning", as ἀποκριθείς → "По сему случаю" / "На это" in Luke 14:3, 17:37, 20:39 (TR the same).
- Luke 8:9 — s εἴη(8) + t бы значила → g 8 = бы значила — the optative copula "what might it be" is rendered "what would it mean", as ἐστιν → означает in Matt 13:22 (TR the same, KJV "What might this parable be?").
- Luke 8:41 — s οὗτος(8) + t который → g 8 = который; s αὐτοῦ(25) + t к#1 нему → g 25 = к#1 нему — the demonstrative subject is rendered by the relative for the same man, and "into his house" is rendered by the Russian possessive idiom "к нему в дом" (KJV "into his house").
- Luke 8:43 — s οὖσα(2) + t страдавшая → g 2 = страдавшая, s 3 alone; h 13 = ни + h 13 = одним → h 13 = ни одним — "being in a flow of blood" is rendered "suffering from bleeding", and both heads of the merged negative belonged to one token.
- Luke 9:5 — s ἄν(2) + t если (in "если где") → g 2 = если; s 1 + t где — ἄν is linked as in Matt 10:14 and Mark 6:11, while ὅσοι "whoever" (people) and где "anywhere" (place) stay apart because the referent changes.
- Luke 9:21 — s ἐπιτιμήσας(2) + t строго → g 2 = строго — the participle "sternly warning" is rendered by the adverb with приказал, as ἐμβριμησάμενος → посмотрев + строго in Mark 1:43 (TR the same, KJV "straitly charged").
- Luke 9:25 — s ζημιωθείς(12) + t повредить себе → g 12 = повредить себе — the passive "suffer loss" is rendered actively "harm himself" (TR the same).
- Luke 9:36 — s οὐδέν(19) + t о том → g 19 = о том — "nothing of what they had seen" is rendered "about what they saw", with the negative carried by не under negative concord; unlike Mark 9:9 (t о том), the Greek here has a head word.
- Luke 9:42 — s συνεσπάραξεν(9) + t стал бить → g 9 = стал бить — "convulsed him" is rendered "began to beat him", the only rendering (TR the same, KJV "tare him"; Mark 9:20 links συνεσπάραξεν → сотряс).
- Luke 9:47 — s παρ’(13) + t пред → g 13 = пред — "beside himself" is rendered "in front of himself", and the `t` reason itself named παρά (TR the same).
- Luke 10:7 — s παρ’(10) + t у → g 10 = у; s αὐτοῦ(18) + t за труды свои → g 18 = свои + t за труды — "the things from them" is "что у них есть", where the `t у` reason falsely denied a Greek word, and "his pay" keeps its possessor in свои, moved onto the added "за труды" (TR the same, KJV "his hire").
- Luke 10:10 — s ἄν(3) + t Если → g 3 = Если — "into whichever city" is rendered "if into some city", as ἄν → если in Matt 10:14.
- Luke 10:35 — s ἄν(17) + t если → g 17 = если — "whatever you spend" is rendered "if you spend anything", as ἄν → если in Matt 10:14.

## Left unchanged

- John 15:27 — также stays `t` as a Russian reinforcement of "и вы" (καί "also" is linked to и), a function-word matter.
- John 16:17 — ἐστιν stays `s` because "что это Он говорит" has no copula, and некоторые is the supplied head of the partitive ἐκ τῶν μαθητῶν.
- John 16:25 — Ταῦτα / Доселе stay `s`/`t` because the object "these things" becomes a time adverb "until now", a change of role like αὐτούς / там in Acts 16:10.
- John 18:37 — ὤν(34) stays `s` (zero copula), as in John 8:47.
- John 21:4 — ἤδη stays `s` (no Russian word) and когда stays `t` as the frame of the genitive absolute.
- John 21:17 — Ἰωάνου / Ионин stay `s`/`t` because Russian follows TR Ἰωνᾶ (KJV "son of Jonas").
- Jude 1:8 — μέντοι has no Russian word and которые is a supplied relative.
- Jude 1:15 — словах stays `t` as a supplied head noun for τῶν σκληρῶν.
- Jude 1:19 — εἰσιν stays `s` (zero copula, Это renders Οὗτοι), люди is a supplied head noun, and себя follows TR ἑαυτούς.
- Jude 1:23 — οὓς / "а других" stay `s`/`t` because Russian follows the TR order "οὓς δὲ ἐν φόβῳ σῴζετε" (KJV "And others save with fear"), and обличайте "rebuke" is a different verb from N1904 ἐλεᾶτε "have mercy", so no link is made.
- Luke 1:5 — τις stays `s`; Russian has no word for "a certain" priest.
- Luke 1:17 — αὐτός stays `s` (no Russian word) and дабы stays `t`, like чтобы in the same verse.
- Luke 1:59 — ἐγένετο is the unrendered narrative formula, and хотели stays `t` as the conative sense added to ἐκάλουν, which is already linked to назвать (like the inchoative стал in Mark 7:35).
- Luke 1:65 — ῥήματα has no Russian word in "обо всем этом", and стране is a supplied head noun for τῇ ὀρεινῇ.
- Luke 2:15 — ἐγένετο stays `s`, and τοῦτο / там stay `s`/`t` because "this (thing)" and "there" (Bethlehem) have different referents.
- Luke 2:36 — αὕτη / Тут stay `s`/`t` because the resumptive "she" and the setting adverb "here" differ.
- Luke 2:37 — αὐτή has no Russian word and Богу is a supplied object of λατρεύουσα.
- Luke 3:15 — εἴη stays `s` (zero copula, αὐτός → он) and Когда stays `t` as the frame of the genitive absolute.
- Luke 3:23 — αὐτός has no Russian word, ὡσεί has none either (the approximation is word order), and "Свое служение" is a supplied object of ἀρχόμενος.
- Luke 4:36 — λέγοντες stays `s`; the quotation is introduced by punctuation.
- Luke 5:17 — ἐγένετο is the narrative formula, ἦν/ἦσαν/ἦσαν are periphrastic auxiliaries, and когда and тут are supplied.
- Luke 5:29 — ἦσαν is a periphrastic auxiliary and там a supplied adverb.
- Luke 5:39 — ἐστιν is a zero copula and вино a supplied head noun for παλαιόν.
- Luke 6:43 — πάλιν has no Russian word and которое#0/#1 are supplied relatives.
- Luke 6:48 — когда, почему and то stay `t` as Russian additions around the genitive absolute.
- Luke 6:49 — ἐστιν stays `s` because no pronoun carries it, and когда and который stay `t` (ᾗ is linked to него).
- Luke 7:6 — когда stays `t` as the frame of the genitive absolute.
- Luke 7:8 — εἰμι stays `s` because ἐγώ already owns я.
- Luke 8:15 — εἰσιν stays `s` (это renders οὗτοι), упавшее is a Russian participle added for τό, and the closing appeal is in Russian only.
- Luke 8:32 — ἦν is a periphrastic auxiliary and бесы a supplied name for the subject of παρεκάλεσαν (TR also has no noun, KJV "they besought").
- Luke 8:41 — ᾧ stays `s`; the dative relative is expressed by the instrumental именем.
- Luke 9:5 — ὅσοι / где stay `s`/`t` because the generalization moves from people to places.
- Luke 9:29 — αὐτόν has no Russian word, and сделалась renders the ἐγένετο understood again, which is already in the изменился group.
- Luke 9:36 — сей stays `t` beside the article τήν under the article/demonstrative rule that is out of scope.
- Luke 9:37 — Ἐγένετο is the unrendered narrative formula and когда frames the genitive absolute.
- Luke 9:39 — ἰδού has no Russian word, and "так что он испускает" recasts the preposition μετά, a function-word matter left as is.
- Luke 9:42 — Когда stays `t` as the frame of the genitive absolute.
- Luke 9:51 — Ἐγένετο is the unrendered narrative formula and "от мира" is a Russian addition.
- Luke 10:10 — αὐτῆς stays `s`; Russian "на улицу" has no possessor.
- Luke 10:35 — με stays `s` because the first person is already in возвращусь and я.
- Luke 10:38 — τις has no Russian word and здесь is a supplied adverb.

## Doubts

- Luke 9:36 οὐδέν → "о том": the correlative "о том" could also be read as a supplied antecedent, as in Mark 9:9, but here N1904 and TR both have a head word (οὐδὲν ὧν) in that slot.
- Luke 2:15 ῥῆμα → что: что is the interrogative of an indirect question; I linked it because it is the only word in the noun's slot (object of seeing, subject of happening).
- Luke 10:7 αὐτοῦ → свои: the possessor is the same worker, but it is attached to the added "труды" rather than to "награды".
- Luke 8:41: I believe TR reads καὶ αὐτός for N1904 καὶ οὗτος, but the KJV cannot show it, so the note does not name TR; both are pronouns of the same man.

## Follow-ups outside the pack (not edited)

- Matt 8:8 has `s` εἰμί + `t я` for the same "я недостоин" that Luke 7:6 now links (and Heb 5:13, Luke 14:31 link the same way).
- Luke 1:59 хотели (conative) and Mark 7:35 стал (inchoative) stay `t` beside a linked verb; the series has not settled whether such aspect words join the verb's group.
