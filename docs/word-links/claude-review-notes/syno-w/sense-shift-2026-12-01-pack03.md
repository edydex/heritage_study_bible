# SYNO-W sense-shift pass (pack 03)

Method: the 53 verses of pack 03 (17 chapter files, Acts 4–20) are the verses where the scanner (`hints.json`) found a Greek content token left `s` beside a Russian content word left `t`. Each verse was read against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of the verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and memory of the printed TR. Precedents were read in a fresh `totext --all` dump of all 260 registered SYNO-W files (`work-03/reg/`): Luke 4:36 (ἐγένετο → напал), Acts 11:30 (διὰ χειρός → через), Acts 14:24 and 11:25 (καί/δέ → Потом), Luke 7:12 (ἰδού → тут), Acts 1:10 and Luke 24:4 (ἰδού → вдруг), Acts 5:26 and 4:1 (στρατηγός = начальник стражи), Acts 5:36 (λέγων εἶναι → выдавая).
Decisions follow `split-pairs-2026-11-30-pack13.md`, its peer note and `split-pairs-2026-11-20.md`: a Russian word or phrase that is the only rendering of a Greek word is linked with a one-sentence note even when sense, voice, number, part of speech or construction shifts; a Russian word that follows a different TR word stays `s`/`t` with reasons that say so; a Russian word with a different role, or a supplied word, stays `t`.
The edited pack (`work-03/pack03.txt`, from `pack03.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 17 chapters, `chapters failing: 0`); a `totext` diff of the compiled files against the registered files shows changes only in the 30 changed verses. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Verses changed | 30 (29 with new links, 1 with TR reasons only) |
| Links added (Greek tokens newly linked) | 32 content tokens in 29 new `g` lines (7:35 σύν joins χειρί as one idiom); with the 4 function-word fixes below, 36 tokens in 33 new `g` lines, 32 of them among the 79 hinted Greek tokens |
| Other fixes | 6 in 6 verses: 4 function-word split pairs linked inside the same phrases (8:23 εἰς → в, 15:17 ἐφ’ → между, 12:8 and 12:17 καί → Потом); 1 `t` phrase folded into the word it renders (8:9 перед тем into προϋπῆρχεν); 1 pair of reasons rewritten to name the TR word (16:13 ἐνομίζετο) |
| Line totals | 33 new `g` lines (36 Greek tokens) and 1 new `h` line; 31 `t` lines removed and 3 narrowed (5:3, 7:26, 16:13); 26 `s` lines removed and 6 narrowed or rewritten (5:5, 5:7, 5:11, 5:35, 9:11, 16:13) |
| Candidates left unchanged, TR/textual | 7 hinted Greek tokens in 7 verses: 7:26 ἐστε (вы renders TR ὑμεῖς), 12:13 αὐτοῦ (TR τοῦ Πέτρου), 16:13 ἐνομίζομεν (TR ἐνομίζετο), 19:33 συνεβίβασαν (TR προεβίβασαν), 19:37 ἡμῶν (TR ὑμῶν), 20:7 ἡμῶν (TR τῶν μαθητῶν), 20:32 Κυρίῳ (TR τῷ Θεῷ); 5 of these verses are otherwise unchanged |
| Candidates left unchanged, does not render / supplied | 40 hinted Greek tokens (18 otherwise unchanged verses): zero copulas (ἐστιν, εἰμί, εἶναι, ἦν), unrendered pronouns and nouns (αὐτοῦ, αὐτοῖς, πρᾶγμα, ἡμερῶν, ἀριθμός, θύραν, σανδάλια, Ἰσραήλ, ἱεροῦ), unrendered participles (Ἀναστάς, ἀποκριθείς, λέγων, μέλλοντα) and particles; the hinted Russian words in these verses are additions (великого, незадолго, Апостолов, разным, много, точно, обещанные, Артемиды), relative or temporal frames (который, когда, Когда) or supplied subjects (Ангел, Господь) |

## Changed verses

- Acts 4:10 — s παρέστηκεν(29) + t поставлен → g 29 = поставлен — the perfect "stands (before you)" is rendered by the passive "has been set", the clause's only predicate; TR the same (KJV "doth this man stand").
- Acts 5:3 — s ἐπλήρωσεν Σατανᾶς(7 9) + t ты допустил сатане вложить → g 7 = вложить; g 9 = сатане; t ты допустил — Satan's action "filled (your heart)" is rendered "to put (a thought) into" the heart and Satan becomes its dative agent, while "ты допустил" is a permission frame that neither N1904 nor TR has (KJV "why hath Satan filled thine heart").
- Acts 5:4 — s μένον(1) + t Чем ты владел; s πραθέν(5) + t приобретенное продажею → g 1 = Чем ты владел; g 5 = приобретенное продажею — both subject participles are rendered by Russian clauses in the same slots ("what you owned", "what was gained by the sale"); TR the same (KJV "Whiles it remained … after it was sold").
- Acts 5:5 — s ἐγένετο(10) + t объял → g 10 = объял; s 13 narrowed — "fear came upon all" is rendered "fear seized all", as γίνομαι → напал in Luke 4:36; ἐπί stays `s` because Russian has a direct object.
- Acts 5:7 — s διάστημα(5) + t через → g 5 = через; s 0 1 narrowed — the "interval" of about three hours is rendered by the preposition of elapsed time; "после сего" stays `t` as an added reference point (KJV "about the space of three hours after").
- Acts 5:11 — s ἐγένετο(1) + t объял → g 1 = объял; s 4 9 narrowed — as in 5:5.
- Acts 5:17 — s οὖσα(10) + t принадлежавшие к → g 10 = принадлежавшие к — the participle identifying the group as the sect is rendered "belonging to" the sect; TR the same (KJV "which is the sect").
- Acts 5:24 — s γένοιτο(19) + t значило → g 19 = значило — the verb of the indirect question "what this might come to be" is rendered "what this might mean" (KJV "whereunto this would grow").
- Acts 5:35 — s μέλλετε(13) + t вам → g 13 = вам; s 2 narrowed — "what you are about to do" is rendered by the modal dative-infinitive "что вам … делать", whose вам is the only word carrying the verb's subject, as zero copulas are linked to the Russian pronoun in the first fix pass.
- Acts 7:26 — s αὐτοῖς(5) + t некоторые из них → g 5 = из них; t некоторые — the dative pronoun of "them (fighting)" is rendered "of them", the same referent (his brothers of 7:25); "некоторые" is a Russian narrowing with no Greek word in either text.
- Acts 7:35 — s σὺν χειρί(20 21) + t чрез → g 20 21 = чрез — the idiom "with the hand of (the angel)" is rendered "through", as διὰ χειρός → через in Acts 11:30; TR has the same idiom with ἐν (KJV "by the hand of").
- Acts 8:9 — s λέγων εἶναι(16 17) + t выдавая → g 16 17 = выдавая, h 16; g 5 = Находился + t перед тем → g 5 = Находился + перед тем — the claim is rendered "passing himself off as" exactly as in 5:36, and перед тем renders the προ- of προϋπῆρχεν (KJV "which beforetime … used sorcery").
- Acts 8:23 — s ὄντα(9) + t исполненного; s εἰς(0) + t в → g 9 = исполненного; g 0 = в — "being (in the gall)" is rendered "filled with (the gall)", and the one εἰς is rendered by в before the bonds; TR the same (KJV "thou art in the gall").
- Acts 8:33 — s ἤρθη(6) + t совершился → g 6 = совершился — "his judgment was taken away" is rendered "his judgment was accomplished"; TR the same (KJV "was taken away").
- Acts 9:11 — s ἰδού(21) + t теперь → g 21 = теперь; s 22 narrowed — "for behold, he is praying" is rendered "he is now praying", like ἰδού → тут in Luke 7:12 and ἰδού → вдруг in Acts 1:10.
- Acts 9:21 — s πορθήσας(11) + t гнал → g 11 = гнал — "who ravaged" is rendered by the more general "who persecuted"; TR the same (KJV "destroyed").
- Acts 9:27 — s ἤγαγεν(4) + t пришел → g 4 = пришел — the main verb "brought (him)" is rendered "came", with the man carried by "взяв его"; TR the same (KJV "brought him").
- Acts 11:23 — s προθέσει(14) + t искренним → g 14 = искренним — "with purpose of heart" is rendered "with a sincere heart", the noun becoming an adjective as in 2 Cor 3:7 смертоносным; TR the same (KJV "with purpose of heart").
- Acts 11:29 — s τις(5) + t своему → g 5 = своему — in "καθὼς εὐπορεῖτό τις" → "по достатку своему" the verb becomes the noun достатку and its subject becomes the possessor своему.
- Acts 12:8 — s καί(15) + t Потом → g 15 = Потом — the `s` reason already said Russian uses "a temporal continuation", and Acts 14:24 links καί → Потом the same way.
- Acts 12:15 — s οὕτως ἔχειν(9 10) + t свое → g 9 10 = свое — the content of her insistence, "that it was so", is rendered by the object of the idiom "утверждала свое"; TR the same (KJV "that it was even so").
- Acts 12:17 — s καί(24) + t Потом → g 24 = Потом — as in 12:8.
- Acts 14:18 — s κατέπαυσαν(4) + t убедили → g 4 = убедили — "they restrained (the crowds)" is rendered "they persuaded"; TR the same (KJV "scarce restrained they").
- Acts 15:17 — s ἐφ’ ἐπικέκληται(13 15) + t между, возвестится → g 13 = между; g 15 = возвестится — the relative clause "over whom my name has been called" is rendered "among whom my name will be proclaimed", verb and preposition shifting together; TR the same (KJV "upon whom my name is called").
- Acts 16:13 — s ἐνομίζομεν(12) and t по обыкновению reasons rewritten — Russian follows TR ἐνομίζετο "it was customary" (KJV "where prayer was wont to be made"), and the `t` reason did not say so.
- Acts 17:21 — s ἕτερον(9) + t охотнее → g 9 = охотнее — "in nothing other than" is rendered "in nothing more gladly than", the comparative taking the slot that pairs with ἤ → как; TR the same (KJV "in nothing else, but").
- Acts 18:14 — s ῥᾳδιούργημα(19) + t умысел → g 19 = умысел — "wicked villainy" is rendered "evil design", the only rendering of the noun; TR the same (KJV "wicked lewdness").
- Acts 19:14 — s τινος(2) + t какие-то → g 2 = какие-то — the indefinite "a certain (Sceva)" is rendered by какие-то on the sons, the word moved to another noun as in 2 Cor 3:7; printed TR (from memory, not visible in the KJV) reads τινες υἱοί, the same word placed as in the Russian.
- Acts 19:19 — s ἀργυρίου(19) + t драхм → g 19 = драхм — "of silver" is rendered by the coin name "drachmas", like προφήτης → стихотворец in Titus 1:12; TR the same (KJV "pieces of silver").
- Acts 20:3 — s ἐπιβουλῆς(5) + t возмущения → g 5 = возмущения — "plot" is rendered "uprising", the only rendering of the noun; TR the same (KJV "laid wait for him").

## Left unchanged

- Acts 5:3 — σε(14) stays `s`: it is the subject of lying, while ты is the subject of the added "допустил"; мысль stays `t` as the object Russian supplies.
- Acts 5:4 — πρᾶγμα(19) stays `s` because Russian has the demonstrative "это" alone.
- Acts 5:7 — Ἐγένετο(0) stays `s` because Russian has no verb for the interval, and "после сего" stays `t` as an added reference point.
- Acts 5:17 — Ἀναστάς(0) stays `s` because Russian omits "rose up", which TR also has (KJV "rose up").
- Acts 5:24 — ἱεροῦ(10) stays `s` because "начальник стражи" renders στρατηγός alone, as in 5:26; αὐτῶν(16) is not rendered; первосвященник is TR ἱερεύς, and прочие is added after it.
- Acts 5:35 — "с ними" stays `t` as a Russian repetition of the people already linked in "о людях сих".
- Acts 5:36 — ἡμερῶν(4) and ἀριθμός(14) have no Russian word; незадолго and великого are Russian additions (KJV "before these days", "to be somebody").
- Acts 5:39 — ἐστιν(4) is a zero copula and ποτε(10) is not rendered by берегитесь, an added imperative before the "lest" clause (KJV "lest haply").
- Acts 6:2 — ἐστιν(11) is a zero copula, and Апостолов is added to "the twelve" (KJV "the twelve").
- Acts 7:10 — ἐναντίον(14) is expressed by the genitive "благоволение … фараона", and который is the relative Russian adds to make Pharaoh the subject of поставил.
- Acts 7:21 — αὐτοῦ(2), subject of the genitive absolute, is left implicit, and когда is the Russian temporal frame.
- Acts 7:26 — Ἄνδρες(13) is omitted, and ἐστε(15) stays `s` because вы renders TR ὑμεῖς (ἀδελφοί ἐστε ὑμεῖς).
- Acts 7:31 — αὐτοῦ(9) is left implicit, and когда is the temporal frame.
- Acts 7:37 — ἐστιν(1) is a zero copula; который belongs to the participle ὁ εἴπας (article ↔ relative, outside this pass).
- Acts 7:38 — ἐστιν(1) is a zero copula; который#0 belongs to ὁ γενόμενος as in 7:37.
- Acts 8:1 — ἦν(2) is part of the periphrasis rendered by одобрял, and разным is a Russian addition.
- Acts 8:9 — который stays `t` as the relative frame of the magic clause.
- Acts 8:26 — λέγων(6) and ἐστίν(22) have no Russian word, and которая is a supplied relative.
- Acts 8:34 — ἀποκριθείς(0) is not rendered, and сказать is the object infinitive Russian adds to прошу.
- Acts 9:11 — сказал (no verb in N1904 or TR) and так (in "так называемую") stay `t`.
- Acts 9:21 — ἐστιν(9) is a zero copula; да and самый are Russian additions.
- Acts 9:27 — Господь stays `t` as a supplied subject (KJV "he had spoken").
- Acts 9:36 — ὧν(19) is not rendered because Russian uses the finite творила, and много is added.
- Acts 10:4 — ἐστιν(9) is a zero copula, and Ангел is a supplied subject (KJV "And he said").
- Acts 11:29 — αὐτῶν(8) has no Russian word beside каждый.
- Acts 12:8 — σανδάλιά σου(10 11) are not rendered because обуйся carries the footwear sense of ὑπόδησαι.
- Acts 12:13 — αὐτοῦ(2)/Петр stays `s`/`t` because TR reads τοῦ Πέτρου (KJV "as Peter knocked"); θύραν(4) is not rendered.
- Acts 12:15 — ἐστιν(16) stays `s` and это stays `t` as the presentative frame of "это Ангел его".
- Acts 12:17 — αὐτοῖς(2) of the hand signal is left implicit.
- Acts 13:17 — Ἰσραήλ(5) is omitted (TR has it, KJV "this people of Israel"), and сей renders the article τόν (outside this pass).
- Acts 13:25 — εἶναι(10) and εἰμί(12) are zero copulas, and своего is a supplied reflexive.
- Acts 13:34 — μέλλοντα(7) is absorbed into the future обратится; "так что" is a result frame and обещанные an explanatory addition (KJV "the sure mercies of David").
- Acts 15:17 — ἐπ’ αὐτούς(19 20) is the resumptive object Russian does not repeat.
- Acts 16:12 — ἐστίν(4) is a zero copula, and той renders the article τῆς (outside this pass).
- Acts 16:13 — ἐνομίζομεν(12)/по обыкновению stays `s`/`t` because Russian follows TR ἐνομίζετο; там and мы stay `t`.
- Acts 17:11 — ἔχοι(21) has no Russian verb, and точно is added emphasis.
- Acts 18:14 — ὦ(21) is not rendered, and Когда is the frame of the genitive absolute.
- Acts 19:33 — συνεβίβασαν(4)/вызван был stays `s`/`t` because Russian follows TR προεβίβασαν (KJV "they drew Alexander out"), which differs in meaning; αὐτόν(7) is not rendered.
- Acts 19:37 — ἡμῶν(11)/вашей stays `s`/`t` because TR reads ὑμῶν (KJV "your goddess"), and Артемиды is a Russian addition.
- Acts 20:7 — ἡμῶν(7)/ученики stays `s`/`t` because TR reads τῶν μαθητῶν (KJV "the disciples").
- Acts 20:32 — Κυρίῳ(6)/Богу stays `s`/`t` because TR reads τῷ Θεῷ (KJV "to God"); братия and более follow TR as their reasons say.

## Follow-ups outside this pass (not edited)

- 2 Cor 5:17 (pack 02) has the same ἰδού / теперь pair as Acts 9:11.
- Acts 5:39 μή ποτε / чтобы … не, Acts 7:37–38 ὁ / который and Acts 13:17, 16:12 article / demonstrative are function-word or article pairs left for the global rules.
- Acts 18:14 has both `h` lines of `g 23 24 = имел + причину` on λόγον(24); the note explains it, and κατά has no better Russian head, so it was left.
