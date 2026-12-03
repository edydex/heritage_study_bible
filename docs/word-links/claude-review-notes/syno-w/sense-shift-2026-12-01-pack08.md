# SYNO-W sense-shift pass (pack 08)

Method: all 52 verses of pack 08 (18 chapter files: Luke 23–24, Mark 1–10, 12, 14, 15, Matthew 2, 5, 6) that the sense-shift scan put in `hints.json` were read against the Nestle 1904 Greek, the printed TR and the Russian as given. For each hinted Greek content token I asked whether a Russian `t` word is its only rendering, and every other line of each verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory; a TR word is named only where certain. Precedents were read in a fresh `totext --all` dump of the current registered files (`syno3/work-08/reg/`): Luke 8:43, 4:21, 6:48, 7:40, 9:25, 11:43, 17:2, 18:11, 18:15, 20:46, 23:14, 23:22; Mark 9:31, 10:34; Matt 13:14, 15:17, 18:6, 19:13, 23:7; John 2:18; and Acts 21:36, 28:26 and John 7:21, re-dumped after pack 04 was registered (`syno3/work-08/reg2/`); a re-dump of all 18 pack chapters (`reg3/`) is identical to the first, so the compile stands.
Decisions follow `split-pairs-2026-11-20.md`, pack 13 and pack 06 with its peer review: a Russian word that is the only rendering of a Greek word is linked with a one-sentence note even when sense, voice, number or part of speech shifts; a zero copula whose person survives only in a Russian pronoun is linked to that pronoun; a pronoun rendered by a noun or name is linked only when TR has the same word; a change of role (addressee → destination), a supplied word, and a wording copied from a parallel passage (pack 06 peer, Luke 3:8) stay `s`/`t`; a different TR word or form that changes the meaning stays `s`/`t` with both reasons naming it, while a TR form with the same meaning (number, voice) is linked with a note (README rule 9).
The edited pack (`work-08/pack08.txt`, from `pack08.orig.txt`, edits in `edit08.py`) was compiled with `pack.py apply` (real `fromtext`, 18 chapters, `chapters failing: 0`); in every compiled chapter only pack verses differ from the registered file. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 52 |
| Verses changed | 34 (27 with new links, 7 with other fixes only: Luke 23:15, Luke 24:17, Mark 2:18, Mark 4:37, Mark 5:14, Mark 7:19, Mark 10:32) |
| Links added (Greek tokens newly linked) | 38 tokens in 35 new `g` lines: 33 lines (36 tokens, including ἐν of ἐν αὐτῷ and κατ’ of κατ’ ἐξουσίαν) for content-word sense shifts or pronoun/name links, 1 zero copula linked to its Russian subject pronoun (Mark 2:1), 1 function word inside a newly linked phrase (Mark 4:8 καί → и#1). 27 `t` lines removed and 6 narrowed to the word that stays unlinked (Mark 1:10 когда and Иоанн, Mark 4:8 который, Mark 5:25 которая, Mark 9:20 бесноватый, Mark 9:42 его). |
| Other fixes | 24: 1 wrong `#n` link (Luke 23:19 в#0/в#1 swapped); 3 links removed because Russian renders a different TR word, each now `s` + `t` with TR reasons (Mark 4:37 πλοῖον / она, Mark 5:14 αὐτούς / свиней, Mark 10:13 αὐτοῖς / приносящих); 6 verses whose `s`/`t` reasons now name the TR wording the Russian follows (Luke 23:15, Luke 24:17, Mark 2:18, Mark 4:8, Mark 7:19, Mark 10:32); 14 notes with leftover instruction-like text rewritten in 11 verses (Luke 23:15 g 1, 23:18 g 2, 23:19 g 11, 23:40 g 13 16 17 and g 14 15, 23:55 g 6, 24:17 g 4; Mark 2:18 h 8 and h 15, 5:25 h 4, 9:42 h 10, 10:32 h 10, 14:25 h 4 and h 5). |
| Candidates left unchanged | 38 lines below: 18 verses wholly unchanged and hinted items left inside 20 changed verses. TR/textual: 5 lines (Luke 23:15 first clause, Luke 24:17, Mark 2:18 Pharisees, Mark 4:8 yields, Mark 7:19 καθαρίζων). Does not render / supplied: 37 lines (4 of them also carry a TR item): supplied adverbs, subjects, relatives, particles and verbs, zero copulas without a pronoun, one change of role (Mark 2:18 αὐτῷ / к Нему), two wordings copied from other passages (Luke 23:15 найдено в Нем, Mark 8:31 в третий день), and one article/demonstrative pair out of scope (Mark 14:35). |

## Changed verses

Format: Book c:v — before → after — why.

- Luke 23:15 — s 0 3 5 6 7 and t я посылал Его к нему reasons rewritten; g 1 note trimmed — Russian "I sent Him to him" follows printed TR ἀνέπεμψα γὰρ ὑμᾶς πρὸς αὐτόν (KJV "for I sent you to him") in sender and direction, and the old reason ended with review instructions.
- Luke 23:18 — s Αἶρε(4) + t смерть → g 4 = смерть; s 3 alone; g 2 note trimmed — the cry "take (this man) away" is rendered as the cry "death to Him", as in the registered Acts 21:36 (TR the same, KJV "Away with this man").
- Luke 23:19 — s ὅστις(0) + t Варавва → g 0 = Варавва; s 4 alone; g 6 = в#0 / g 12 = в#1 → g 6 = в#1 / g 12 = в#0; g 11 note names TR βεβλημένος — the relative "who" is rendered by the name at a new sentence (TR the same, KJV "Who"), and the registered links pointed "in the city" at the в of "в темницу" and "in prison" at the в of "в городе".
- Luke 23:40 — s ἀποκριθείς(0) + t напротив → g 0 = напротив; two notes trimmed — the participle "answering" the first criminal is rendered "on the contrary", Synodal's word for the reply here, as ἀποκριθείς → Обратившись in Luke 7:40 (TR the same, KJV "answering").
- Luke 23:55 — s αὐτῷ(10) + t Иисусом → g 10 = Иисусом; s 4 5 alone; g 6 note trimmed — "came with him" is rendered "came with Jesus", the same referent, and TR has the same pronoun (KJV "which came with him").
- Luke 24:17 — t отчего вы reason names TR; g 4 note trimmed — вы is the subject of printed TR ἐστε σκυθρωποί (KJV "and are sad"), where N1904 has ἐστάθησαν, and the `s 14` reason already said so.
- Luke 24:26 — s ταῦτα(1) + t так → g 1 = так — the object "these things" is rendered by the adverb "thus", as registered in Luke 18:11 and John 2:18 (TR the same, KJV "these things").
- Mark 1:10 — s ἀναβαίνων(2) εἶδεν(6) + t когда выходил, t увидел Иоанн → g 2 = выходил, g 6 = увидел; t когда, t Иоанн — both verbs are rendered and only the seer's name is a Russian addition, as 1 Pet 1:12 διηκόνουν → служило was linked with a changed subject (TR the same, KJV "he saw").
- Mark 1:27 — s κατ’ ἐξουσίαν(12 13) + t со властью → g 12 13 = со властью — the same N1904 words are rendered, but construed with "commands" as in printed TR ὅτι κατ’ ἐξουσίαν … ἐπιτάσσει (KJV "for with authority commandeth he"), so only the editorial punctuation differs.
- Mark 2:1 — s ἐστίν(11) + t Он#1 → g 11 = Он#1 — the copula is zero in Russian and its person survives only in Он, as in Luke 6:48 (TR the same, KJV "that he was in the house").
- Mark 2:3 — s φέροντες(2) + t с → g 2 = с — "came bringing a paralytic" is rendered "came with a paralytic", as ἔχουσα → с in the registered Mark 14:3 (TR the same).
- Mark 2:8 — s ταῦτα(16) + t так#1 → g 16 = так#1 — "why do you reason these things" is rendered "why do you think so", as in Luke 18:11 (TR the same, KJV "these things").
- Mark 2:18 — s 21 and t фарисейские#0 reasons name TR; h 8 and h 15 notes rewritten — Russian follows printed TR "οἱ τῶν Φαρισαίων" in both places (KJV "the disciples of John and of the Pharisees"), and the h notes were instructions ("Open the actual …").
- Mark 2:21 — s πλήρωμα(13) + t пришитое → g 13 = пришитое — "the patch (that fills)" is rendered "the sewn-on piece", the only rendering of the subject noun (TR the same, KJV "the new piece that filled it up").
- Mark 3:26 — s ἔχει(14) + t пришел, t его → g 14 = пришел + его — the idiom "he has an end" is rendered "his end has come", the subject of ἔχει surviving as the possessor его (TR the same, KJV "hath an end").
- Mark 4:8 — s ἄλλα(1) + t иное#0; s 11 12 13 + t который взошел и вырос → g 1 = иное#0, g 11 = взошел, g 12 = и#1, g 13 = вырос, t который; TR reasons for иное#1–3 and s 16 18 19 22 — "other" and "coming up and growing" are rendered with the same meaning, the singular and the fruit as subject following printed TR ἄλλο and αὐξάνοντα (KJV "fruit that sprang up and increased"), while иное#1–3 render TR ἕν "some" where N1904 has prepositions.
- Mark 4:11 — s μυστήριον(5) + t тайны → g 5 = тайны — the same noun with only its number changed, as Mark 5:10 παρεκάλει → просили (TR also singular, KJV "the mystery").
- Mark 4:12 — s βλέποντες(1) + t своими#0 глазами; s ἀκούοντες(7) + t своими#1 ушами → g 1 = своими#0 глазами, g 7 = своими#1 ушами; s 6 alone — the intensifying participles are rendered "with their own eyes / ears", as βλέποντες → очами in the registered Acts 28:26 and Matt 13:14 in pack 09 (TR the same).
- Mark 4:37 — g πλοῖον(16) = она → s 16 + t она — Russian она renders printed TR αὐτό (KJV "so that it was now full"), and a noun rendered by a pronoun is linked only when TR has the same word.
- Mark 5:5 — s κατακόπτων ἑαυτόν(16 17) + t бился о → g 16 17 = бился о — "cutting himself with stones" is rendered by the reflexive "beat himself against the stones", with о governed by the Russian verb as от in Acts 3:11 (TR the same).
- Mark 5:14 — g αὐτούς(3) = свиней → s 3 + t свиней — Russian names the swine as printed TR τοὺς χοίρους does (KJV "they that fed the swine"), the same case as Acts 3:11 αὐτοῦ / исцеленный хромой.
- Mark 5:25 — s οὖσα(2) 3 + t которая страдала → g 2 = страдала, s 3 alone, t которая; h 4 note rewritten — "being in a flow of blood" is rendered "suffered from bleeding", matching the registered Luke 8:43 (`g 2 = страдавшая`).
- Mark 6:14 — s ἐνεργοῦσιν ἐν αὐτῷ(23 26 27) + t делаются им → g 23 = делаются, g 26 27 = им — "the powers are at work in him" is rendered "miracles are done by him", the verb shifting with its subject and the same John kept, as ὑμῶν → вами in Luke 4:21 (TR the same).
- Mark 7:19 — t чем очищается reason names TR — Russian "by which all food is cleansed" follows the construal of printed TR neuter καθαρίζον (KJV "purging all meats"), so the pair stays `s`/`t` as the `s 16` reason already said.
- Mark 8:36 — s ζημιωθῆναι(9) + t повредит → g 9 = повредит — the passive "suffer the loss of his soul" is rendered actively "harm his soul", as ζημιωθείς → повредить себе in Luke 9:25 (TR ζημιωθῇ, the same verb); the registered Matt 16:26 keeps the identical pair ζημιωθῇ / повредит as `s`/`t`, and I disagree with it (see Parallels).
- Mark 9:20 — s ἰδών(6), s εὐθύς(10) + t Как скоро, t бесноватый увидел → g 6 = увидел, g 10 = Как скоро, t бесноватый — the verb "seeing" is rendered with the boy added as the seer, and "immediately" is rendered "as soon as" inside the seeing clause (TR ἰδὼν αὐτόν, εὐθέως; KJV "when he saw him, straightway").
- Mark 9:42 — s περίκειται(15), s βέβληται(23) + t повесили, t бросили его → g 15 = повесили, g 23 = бросили, t его; h 10 note rewritten — both passives are rendered by active indefinite-personal verbs, exactly as περίκειται and ἔρριπται in the registered Luke 17:2 (TR the same).
- Mark 10:13 — s ἐπετίμησαν(10) + t не допускали → g 10 = не допускали; g αὐτοῖς(11) = приносящих → s 11 + t приносящих — "rebuked" is rendered "would not let (them)", as ἐπετίμησαν → возбраняли in Matt 19:13, and "those bringing" renders printed TR τοῖς προσφέρουσι (KJV "rebuked those that brought them"), not the N1904 pronoun.
- Mark 10:32 — t и reason names TR; h 10 note rewritten — и matches printed TR καὶ ἀκολουθοῦντες (KJV "and as they followed") where N1904 has οἱ δὲ ἀκολουθοῦντες.
- Mark 12:35 — s ἀποκριθείς(1) + t Продолжая → g 1 = Продолжая; s 0 alone — with no question before it ἀποκριθείς means "taking up the discourse", which "continuing" renders, as ἀπεκρίθη → продолжая речь in the registered John 7:21 and Matt 11:25, 22:1 in pack 09 (TR the same, KJV "answered").
- Mark 12:38 — s ἀγοραῖς(19) + t народных собраниях → g 19 = народных собраниях — "marketplaces" is rendered "public gatherings", as in the registered Luke 11:43 and 20:46 (TR the same); the registered Matt 23:7 keeps this pair `s`/`t`, and I disagree with it (see Parallels).
- Mark 14:25 — s αὐτό(18) + t вино → g 18 = вино; h 4 and h 5 notes rewritten — the pronoun "it", the fruit of the vine, is rendered by the noun "wine", the same referent with the same TR word (KJV "drink it new").
- Matt 2:16 — s ἀνεῖλεν(12) + t избить → g 12 = избить — "sent and killed" is rendered "sent to slaughter", the same verb as a purpose infinitive (TR the same, KJV "slew").
- Matt 6:34 — s κακία(15) + t заботы → g 15 = заботы — "its own trouble" is rendered "its own care", the only rendering of the subject noun (TR the same, KJV "the evil thereof").

## Left unchanged

- Luke 23:15 — the first clause stays `s`/`t` because Russian follows printed TR ἀνέπεμψα … πρὸς αὐτόν and describes Pilate's sending, a different event from N1904's "he sent him back to us"; ἐστὶν πεπραγμένον αὐτῷ / найдено в Нем stays `s`/`t` because Russian repeats Pilate's verdict of 23:14 and 23:22 instead of rendering "has been done by him" (TR the same), the kind of borrowed wording the pack 06 peer kept apart in Luke 3:8; ἰδού has no Russian word.
- Luke 23:19 — τινά "a certain" has no Russian word.
- Luke 23:40 — сам stays `t` as a Russian emphasis on ты.
- Luke 23:55 — the relative and auxiliary αἵτινες ἦσαν have no word of their own because the participle пришедшие renders the relative clause.
- Luke 24:17 — λόγοι and οὕς are absorbed in "о чем … рассуждаете", and отчего вы follows printed TR ἐστε σκυθρωποί (TR/textual).
- Mark 1:10 — когда (temporal frame) and Иоанн (added seer) stay `t`.
- Mark 1:27 — αὐτούς, λέγοντας and ἐστιν have no Russian word.
- Mark 2:1 — несколько is a supplied quantifier.
- Mark 2:3 — которого is a supplied relative.
- Mark 2:15 — γίνεται is the unrendered ἐγένετο-type formula and когда a supplied frame.
- Mark 2:18 — αὐτῷ / к Нему stay `s`/`t` because the addressee of speaking becomes the destination of coming, a change of role; Φαρισαῖοι / фарисейские#0 and μαθηταί(21) follow printed TR οἱ τῶν Φαρισαίων (TR/textual).
- Mark 3:7 — πολύ has no word of its own in "множество народа", and народа is a supplied genitive.
- Mark 3:11 — λέγοντα has no Russian word and пред marks the bare dative.
- Mark 3:16 — δώδεκα and Симона have different referents.
- Mark 3:31 — дома is a supplied noun after вне, and the first αὐτοῦ has no word of its own.
- Mark 4:8 — εἰς, ἐν, ἐν stay `s` and иное#1–3 `t` because Russian follows printed TR ἕν "some" (TR/textual).
- Mark 4:17 — εἰσιν is a zero copula and когда the frame of the genitive absolute.
- Mark 4:37 — ἀνέμου has no Russian word and водою is a supplied material noun.
- Mark 5:5 — ἦν is a periphrastic auxiliary and он a supplied subject.
- Mark 5:14 — ἐστιν is a zero copula and жители a supplied subject.
- Mark 5:25 — которая stays `t` as the supplied relative of the rendered participle.
- Mark 6:14 — об Иисусе is a supplied object.
- Mark 6:35 — ἤδη(1) and ἐστιν have no Russian word, and здесь is a supplied adverb.
- Mark 7:18 — ἐστε is a zero copula whose pronoun вы already renders ὑμεῖς, and неужели is a supplied particle.
- Mark 7:19 — ἀφεδρῶνα / вон stay `s`/`t` because "out" does not render "latrine", as registered in Matt 15:17 and kept by the pack 09 author; καθαρίζων / чем очищается follow printed TR καθαρίζον (TR/textual).
- Mark 8:31 — μετὰ τρεῖς ἡμέρας / в третий день stays `s`/`t` because Russian writes the third-day formula of Matt 16:21 and Luke 9:22 although N1904 and TR both read "after three days" (KJV), a wording copied from the parallels like Luke 3:8 in pack 06.
- Mark 9:21 — ἐστίν is a zero copula and Иисус a supplied subject.
- Mark 10:32 — συμβαίνειν is absorbed in будет (linked to μέλλοντα), and Когда and за Ним are supplied.
- Mark 12:26 — λέγων has no Russian word and разве is a supplied particle.
- Mark 12:38 — принимать is a supplied verb for the greetings.
- Mark 14:3 — the second αὐτοῦ has no word of its own and когда is the frame of the genitive absolute.
- Mark 14:35 — ἐστιν is a zero copula; ἡ / сей is an article/demonstrative pair, out of scope.
- Mark 14:47 — τις has no Russian word and тут is supplied.
- Mark 14:69 — ἐστιν is a zero copula and тут is supplied.
- Mark 15:33 — the participle γενομένης is not rendered by the time phrase "В шестом часу", and "и продолжалась" is a supplied predicate.
- Matt 5:20 — πλεῖον is absorbed in превзойдет and праведности is the supplied repeat of the head noun.
- Matt 6:3 — the second σου has no Russian word, когда is the frame of the genitive absolute and рука a supplied head noun.
- Matt 6:34 — дне, каждого and сам are Russian additions.

## Parallels

- Mark 7:19 ἀφεδρῶνα / вон, Mark 4:12 βλέποντες / глазами and Mark 12:35 ἀποκριθείς / Продолжая agree with the pack 09 author's decisions for Matt 15:17, 13:14, 11:25 and 22:1, and with the registered Acts 28:26 and John 7:21.
- Luke 23:18 Αἶρε → смерть agrees with the registered Acts 21:36.
- Mark 8:36: the registered Matt 16:26 keeps ζημιωθῇ `s` and повредит `t`, although its Russian "а душе своей повредит" is identical to Mark 8:36 and the registered Luke 9:25 links ζημιωθείς → повредить себе; I disagree with Matt 16:26 and think it should be linked the same way.
- Mark 12:38: the registered Matt 23:7 keeps ἀγοραῖς `s` and "в народных собраниях" `t`, while the registered Luke 11:43 and 20:46 link the same Russian; I disagree with Matt 23:7 and think it should be linked.
- Mark 8:31: Synodal's "в третий день" matches TR in Mark 9:31 and 10:34 (registered `s`/`t` as TR readings), but here TR reads "after three days", so the pair stays `s`/`t` as a borrowed wording, not as a TR reading.
