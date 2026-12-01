# SYNO-W sense-shift pass (pack 05)

Method: each of the 53 verses in pack 05 (18 chapter files: Hebrews 11–12, James 1–3 and 5, John 1–14) was read against the Nestle 1904 Greek, the printed TR and the Russian as given, starting from the scanner hints in `hints.json` (Greek content tokens left `s`, Russian content words left `t`) and then reading every other line of the verse for meaning.
A Greek content word whose only Russian rendering was `t` became one `g` link with a one-sentence note on the shift, following `audit-2026-12-01.md` (category 3), `split-pairs-2026-11-30-pack13.md` and `split-pairs-2026-11-20.md`; a pronoun rendered by a noun was linked only where the referent is the same and TR has the same word; zero copulas were linked to a Russian pronoun only where that pronoun carries their person (the series' convention, e.g. 1 John 2:5, Luke 13:21, John 9:30).
TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` and the printed TR from memory, and named only where certain; precedents were read in the registered dumps (`syno2/work-12/regall/`).
Article pairs (article ↔ demonstrative, relative or participle) and connective split pairs were left as they are under the pass's scope and are listed as follow-ups.
The edited pack (`work-05/pack05.txt`, made from `pack05.orig.txt` by `ops05.py`) was compiled with `pack.py apply` (real `fromtext`, 18 chapters, `chapters failing: 0`); only the 33 changed verses differ from the registered files, and nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 (18 chapter files) |
| Verses changed | 33 |
| Links added (Greek tokens newly linked) | 36 new `g` lines linking 39 previously unlinked Greek tokens (three lines join two tokens: Heb 12:13 τροχιὰς ποιεῖτε, Heb 12:17 τόπον εὗρεν, Jas 3:5 μεγάλα αὐχεῖ; John 11:13 regroups the already linked ὕπνου with κοιμήσεως). 35 `t` lines removed; 3 added (Heb 12:17 `t отца`, narrowed from the whole phrase; John 7:25 `t Тот` and John 9:8 `t тот`, the supplied relative heads). |
| Other fixes | 9 in 7 verses: 1 over-claim (John 1:26, сказал moved from ἀπεκρίθη to λέγων); 2 wrong links (John 7:25 and 9:8, οὗτος relinked from Тот/тот to это); 1 `t` word folded into the link it belongs to (John 11:44 погребальными into κειρίαις); 5 reasons rewritten to name the TR word the Russian follows (John 4:51 его#1 and и; John 6:23 другие; John 10:12 А; John 11:44 И). Reasons were also narrowed where a token left an `s` group (Jas 3:18 `s 6`, John 7:22 `s 0 1 8`, John 8:44 `s 1 6`). |
| Candidates left unchanged | 20 verses unchanged; in all 53 verses, 38 hinted Greek tokens and 39 hinted Russian `t` items stay unlinked. TR/textual: 3 Russian items (Heb 11:11 будучи неплодна, John 6:23 другие, John 8:6 не обращая на них внимания). Does not render / supplied: all 38 Greek tokens (21 zero or absorbed forms of εἰμί; 17 unrendered particles, pronouns, adverbs and nouns) and 36 Russian items (correlatives, relative heads, question particles, explanatory additions, a repeated modal and article pairs). |

## Changed verses

- Heb 11:11 — s ἡγήσατο(15) + t знала → g 15 = знала — "she considered (him) faithful" is rendered "she knew (that he was) faithful", the clause's only verb (TR the same, KJV "she judged").
- Heb 11:16 — s ἐπικαλεῖσθαι(14) + t называя Себя → g 14 = называя Себя — the passive "to be called" is rendered by the active reflexive "calling Himself", so Себя belongs to the link (TR the same, KJV "to be called").
- Heb 11:17 — s ἀναδεξάμενος(13) + t имея → g 13 = имея — "having received" the promises is rendered "having" the promise (TR the same, KJV "he that had received").
- Heb 11:37 — s ἐπειράσθησαν(1) + t подвергаемы пытке → g 1 = подвергаемы пытке — "they were tested" is rendered "they were subjected to torture"; TR has the same verb (KJV "were tempted"), and Russian only follows TR's order of the three verbs.
- Heb 12:13 — s τροχιὰς ποιεῖτε(1 3) + t ходите; s ἰαθῇ(12) + t исправилось → g 1 3 = ходите; g 12 = исправилось — "make straight paths" is rendered "walk straight" (ὀρθάς → прямо was already linked), and "be healed" is rendered "be set right".
- Heb 12:17 — s μετανοίας τόπον εὗρεν(10 12 14) + t мог переменить мыслей отца → g 10 = переменить мыслей; g 12 14 = мог; t отца — "he found no place for a change of mind" is rendered "he could not change the father's mind", so the noun becomes a verb phrase, "found a place" becomes "could", and only отца is a Russian addition (TR the same, KJV "found no place of repentance").
- Jas 1:21 — s περισσείαν(5) + t остаток → g 5 = остаток — the "excess" of evil is rendered "remainder", a sense the περισσ- root also has (TR the same, KJV "superfluity").
- Jas 2:11 — s γέγονας(15) + t ты#1 → g 15 = ты#1 — "you have become" a transgressor has a zero copula in Russian and its person survives only in ты, under the series' zero-copula convention.
- Jas 3:5 — s μεγάλα αὐχεῖ(8 9) + t много#0 делает → g 8 9 = много#0 делает — "boasts of great things" is rendered "does much", and printed TR has the same meaning in one word, μεγαλαυχεῖ, which the note names (rule 9).
- Jas 3:12 — s ἁλυκόν ποιῆσαι(11 13) + t изливать соленую → g 11 = соленую; g 13 = изливать — "to produce" water is rendered "to pour out", and the same word ἁλυκόν "salt" describes the water, the role it has in printed TR (KJV "so can no fountain both yield salt water and fresh"), like θανάτου → смертоносным in 2 Cor 3:7.
- Jas 3:18 — s τοῖς ποιοῦσιν(6 7) + t хранят → g 7 = хранят; s 6 with its own reason — "those who make peace" is rendered "those who keep peace" (TR the same, KJV "them that make peace"), while the article stays `s` beside у тех, которые.
- John 1:26 — g ἀπεκρίθη(0) = сказал + в#0 ответ; s λέγων(4) → g 0 = в#0 ответ; g 4 = сказал — сказал renders the participle λέγων, not "answered", exactly as in Mark 15:9 (ἀπεκρίθη αὐτοῖς λέγων → "сказал им в ответ").
- John 1:38 — s ζητεῖτε(11) + t вам надобно → g 11 = вам надобно — "what are you seeking?" is rendered impersonally "what do you need?" (TR the same, KJV "What seek ye?").
- John 1:48 — s Πόθεν(3) + t почему → g 3 = почему — "from where, how do you know me?" is rendered "why" (TR the same, KJV "Whence").
- John 4:51 — s καταβαίνοντος(3) + t На дороге → g 3 = На дороге; t его#1 and t и reasons name TR — the genitive absolute "as he was going down" is rendered "on the road", and "слуги его … и сказали" follows printed TR οἱ δοῦλοι αὐτοῦ … καὶ ἀπήγγειλαν (KJV "his servants … and told him").
- John 5:28 — s αὐτοῦ(16) + t Сына Божия → g 16 = Сына Божия — the pronoun "his" is rendered by naming its referent as in 5:25, and TR has αὐτοῦ (KJV "his voice"), so the Matt 9:10 precedent applies.
- John 6:5 — s φάγωσιν οὗτοι(21 22) + t их накормить → g 21 = накормить; g 22 = их — "that these may eat" is rendered "to feed them", so the verb becomes causative and its subject becomes the object (TR the same, KJV "that these may eat").
- John 6:23 — s εὐχαριστήσαντος(12) + t по благословении → g 12 = по благословении; t другие reason names TR — "after the Lord had given thanks" is rendered "after the Lord's blessing", and другие follows printed TR ἄλλα δέ (KJV "other boats").
- John 6:39 — s πᾶν(9) + t все → g 9 = все — the pendent "all (that he has given)" is moved into the resumptive "все то", as both old reasons already said (like 2 Cor 3:7; TR the same).
- John 6:60 — s Σκληρός(8) + t странные → g 8 = странные — the "hard" saying is rendered "strange" words (TR the same, KJV "an hard saying").
- John 7:21 — s ἀπεκρίθη(0) + t продолжая речь → g 0 = продолжая речь — "answered" is rendered "continuing his speech", the only rendering of the verb (TR the same, KJV "answered").
- John 7:22 — s ἐστίν(12) + t оно → g 12 = оно; s 0 1 8 reason narrowed — in "not that it is from Moses" the copula is zero in Russian and its subject survives in оно, as Оно in Luke 13:21.
- John 7:25 — g οὗτος(7) = Тот + t это → g 7 = это + t Тот — οὗτος is the subject "this (man)", rendered это, while Тот is the supplied head of "Которого ищут убить", as Acts 9:21, John 6:42 and Luke 4:22 link the same construction.
- John 7:36 — s ἐστιν(1) + t значат → g 1 = значат — "what is this saying" is rendered "what do these words mean" (TR the same, KJV "What manner of saying is this").
- John 8:6 — s ἔχωσι(6) + t найти что-нибудь → g 6 = найти что-нибудь — "that they might have (grounds) to accuse him" is rendered "to find something for accusing him" (TR the same, KJV "that they might have to accuse him").
- John 8:28 — s ταῦτα(26) + t так → g 26 = так — the resumptive object "these things" after "as the Father taught me" is rendered by the correlative "so" (TR the same, KJV "I speak these things"), unlike 5:30, where так stays `t` because the Greek has no resumptive.
- John 8:44 — s ὑμεῖς(0) + t Ваш; s ἐστίν(42) + t он#1 → g 0 = Ваш; g 42 = он#1; s 1 6 reason narrowed — "you are from the father" is recast as "your father is", so the same pronoun becomes the possessor (TR the same, KJV "Ye are of your father"), and in "he is a liar" the zero copula's person survives in он#1.
- John 9:8 — s αὐτόν(6) + t он; g οὗτος(14) = тот + t это → g 6 = он; g 14 = это; t тот — the object "him" of "had seen him … that he was" becomes the subject он of the clause (TR the same, KJV "had seen him"), and οὗτος is relinked to это as in John 7:25 and Acts 9:21.
- John 10:12 — s αὐτά(26) + t овец#1 → g 26 = овец#1; t А reason names TR — "seizes them" is rendered "plunders the sheep" with the same referent and TR also has αὐτά there (its τὰ πρόβατα after σκορπίζει is why их stays `t`), and А follows TR ὁ μισθωτὸς δέ (KJV "But he that is an hireling").
- John 11:13 — s κοιμήσεως(14) + t обыкновенном; g ὕπνου(16) = сне → g 14 16 = сне обыкновенном — "the repose of sleep", the doubled phrase that marks natural sleep against the euphemism for death, is rendered as a whole by "ordinary sleep" (TR the same, KJV "taking of rest in sleep").
- John 11:44 — g κειρίαις(9) = пеленами + t погребальными → g 9 = погребальными пеленами; t И reason names TR — "grave-bands" is rendered by the two words "burial wrappings", and И follows printed TR καὶ ἐξῆλθεν (KJV "And he that was dead came forth").
- John 12:11 — s ὑπῆγον(4) + t приходили → g 4 = приходили — "were going away" (from the Jews) is told from the other end as "were coming" (to Jesus), the only rendering of the verb (TR the same, KJV "went away").
- John 12:30 — s ὑμᾶς(13) + t народа → g 13 = народа — "for your sake" is rendered "for the people", the same crowd named in the third person (TR the same, KJV "for your sakes").

## Left unchanged

Verses not changed:

- Heb 12:26 — λέγων(10) introduces the quotation, which Russian marks with a colon, so такое is a supplied determiner, Который a supplied relative subject, and ἐγώ(13) has no Russian pronoun.
- Jas 2:7 — ἐφ’(8) and которым do not pair, because которым stands for the articular participle τὸ ἐπικληθέν (an article pair, out of scope) and ἐφ’ ὑμᾶς is recast as the subject вы.
- Jas 3:17 — сходящая is a supplied participle for the adverb ἄνωθεν (unlike κατερχομένη in 3:15), and ἐστιν(7) is a zero copula with no pronoun.
- Jas 5:11 — ἐστιν(15) is a zero copula ("Господь весьма милосерд"), and оного is a supplied pointer back to Job's endurance.
- John 3:1 — αὐτῷ(8) of "Νικόδημος ὄνομα αὐτῷ" has no Russian word ("именем Никодим"), and один из is the Russian partitive frame for ἄρχων.
- John 3:23 — ἦν(0) is the auxiliary of the periphrastic ἦν … βαπτίζων, rendered as a whole by крестил, and туда is a supplied direction.
- John 4:35 — поспели is an explanatory doublet of λευκαί ("white" = ripe), not a rendering of ἤδη(27), which has no Russian word; ἐστιν(6) is a zero copula and ἰδού(11) is not rendered (А marks the contrast with "you say").
- John 4:42 — ἐστιν(18) is a zero copula whose subject οὗτος is already linked to Он, and той beside женщине is the article/demonstrative pair left for the global rule.
- John 5:10 — сегодня is a supplied time adverb for the impersonal "it is the Sabbath", not a pronoun carrying the copula's person, so ἐστιν(7) stays `s`.
- John 5:30 — ἐστίν(16) is a zero copula ("суд Мой праведен"), Сам strengthens от Себя, and так is the correlative of Как, which the Greek lacks.
- John 6:15 — αὐτός(17) of "αὐτὸς μόνος" has no Russian word (μόνος → один), and нечаянно qualifies взять, which already renders ἁρπάζειν.
- John 6:57 — так is the correlative of Как, while κἀκεῖνος(15), the resumptive "that one", has no Russian word.
- John 9:30 — ἐστιν(11) is a zero copula whose subject τούτῳ is already linked to это, and прозревший is a description neither Greek text has.
- John 9:40 — ἐσμεν(16) is a zero copula whose person is already carried by ἡμεῖς → мы, and некоторые is the Russian head of the partitive "из фарисеев".
- John 10:32 — ἔργον(15) is left unexpressed in "которое из них", and хотите adds the conative sense of λιθάζετε, which is linked to побить камнями.
- John 12:19 — ἴδε(11) is not rendered, and весь is a quantifier neither N1904 nor printed TR has.
- John 12:26 — εἰμί(8) is a zero copula whose person is carried by ἐγώ → Я, and the second Мой (with Отец) stays `t` as its reason says.
- John 14:2 — εἰσιν(8) is a zero copula ("обителей много"), and так fills the ellipsis of εἰ δὲ μή ("если бы не так").
- John 14:10 — ἐστιν(12) is a zero copula, and Разве is the Russian question particle for οὐ πιστεύεις.
- John 14:21 — ἐστιν(9) is absorbed with ὁ ἀγαπῶν into "тот любит", and Сам is the emphatic "Myself" beside явлюсь, which already carries ἐμαυτόν with its note.

Hinted items left inside changed verses:

- Heb 11:11 — будучи неплодна stays `t` because neither N1904 nor printed TR has στεῖρα (textual).
- Heb 11:16 — νῦν(0) stays `s` because Но renders δέ and Russian has no word for "now".
- Heb 11:37 — φόνῳ(4) stays `s` because "умирали от меча" drops "slaughter", and терпя stays `t` as one supplied verb governing the three nouns that render the participles.
- Jas 2:11 — посему and также stay `t`; посему stands where δέ(10) stands, but connective pairs are out of scope (follow-up).
- Jas 3:5 — ἐστίν(6) is a zero copula marked by a dash.
- Jas 3:12 — может#1 stays `t` as a repeated modal, since SYNO-W keeps such repeats as `t` (about 140 registered `t` lines describe a repeat).
- Jas 3:18 — у тех, которые stay `t` as the relative frame of the articular participle (an article pair, out of scope).
- John 1:26 — Некто stays `t` as the supplied head of "Которого вы не знаете".
- John 1:48 — когда stays `t` as the supplied conjunction for the participle ὄντα (g 16 = был).
- John 4:51 — ἤδη(0) and αὐτοῦ(2) stay `s` because Russian has no "already" and does not name the one going down.
- John 5:28 — находящиеся stays `t`; it stands for the article οἱ(9) of "οἱ ἐν τοῖς μνημείοις", an article pair the series links both ways (follow-up).
- John 6:23 — другие stays `t` because it follows printed TR ἄλλα (reason rewritten).
- John 6:39 — ничего stays `t` as the Russian object of "не погубить".
- John 6:60 — ἐστιν(9) and οὗτος(12) stay `s` and какие stays `t`, because Russian makes the statement an exclamation without copula or demonstrative.
- John 7:22 — τοῦτο(1) of διὰ τοῦτο is not rendered, and хотя stays `t` where ὅτι of οὐχ ὅτι stands (a function-word pair, out of scope).
- John 7:25 — ἐστιν(8) stays `s` as a zero copula, and Тут stays `t` although it stands where οὖν(1) stands (connective pair, follow-up).
- John 7:36 — туда stays `t` as the correlative of где.
- John 8:6 — не обращая на них внимания stays `t` as a textual addition that, as its reason says, neither retained Greek text has.
- John 8:28 — εἰμι(14) stays `s` and это `t`, as in 8 of the 9 registered "это Я" verses (John 6:20, 8:24, 13:19, 18:5, 18:6, 18:8; Matt 14:27; Luke 24:39; only John 4:26 links it).
- John 8:44 — ἐστέ(6) stays `s` with ἐκ(1) because "are from" has no Russian counterpart.
- John 9:8 — ἐστιν(15) stays `s` as a zero copula (это now renders οὗτος), and Тут stays `t` where οὖν(1) stands (connective pair, follow-up).
- John 10:12 — ὤν(4) and ἔστιν(8) are zero copulas with no pronoun.
- John 11:44 — αὐτόν(24) of "ἄφετε αὐτὸν ὑπάγειν" has no Russian word after пусть.

## Follow-ups outside this pass (not edited)

- Connective split pairs left by scope: Jas 2:11 δέ/посему, John 4:42 τε/А, John 6:15 οὖν/же, John 7:25 and 9:8 οὖν/Тут (registered John 16 and 18 link οὖν → Тут, while John 8:22 and 10:24 leave it `t`).
- Article pairs left by scope: John 4:42 τῇ/той, John 5:28 οἱ/находящиеся, John 6:23 τοῦ/тому, Jas 2:7 τό/которым, Jas 3:18 τοῖς/тех, которые.
- Possible folds, defensible as they are: John 6:15 нечаянно into взять (ἁρπάζειν), John 10:32 хотите into побить камнями (conative λιθάζετε), John 14:21 Сам as ἐμαυτόν.
