# SYNO-W sense-shift pass (pack 09)

Method: the 53 verses of pack 09 (18 chapter files, Matthew 9–27) are the verses where the scanner (`hints.json`) found a Greek content token left `s` beside a Russian content word left `t`. Each verse was read against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of the verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and memory of the printed TR; a TR word is named only where the KJV confirms it. Precedents were read in a fresh `totext --all` dump of all 260 registered SYNO-W files (`work-09/reg/`, taken after packs 04 and 05 were registered): Acts 28:26 (βλέποντες → очами), John 7:21 (ἀπεκρίθη → продолжая речь), Luke 7:40, 14:3, 17:37, 20:39 (ἀποκριθείς → Обратившись, По сему случаю, На это), Matt 13:22 (ἐστιν → означает), Mark 14:34 (περίλυπός ἐστιν → скорбит), Mark 12:14 (ἀληθής → справедлив, εἶ → Ты, μέλει σοι → заботишься), Luke 9:25 (ζημιωθείς → повредить себе), Matt 5:31, 10:14, 12:32, Luke 9:5 (ἄν → если), John 3:1 (ἄνθρωπος → некто), Luke 11:43 and 20:46 (ἀγοραί → народных собраниях), Mark 7:19 (ἀφεδρῶνα / вон, unlinked), Heb 5:13 and Luke 14:31 (zero copula → pronoun).
Decisions follow `split-pairs-2026-11-30-pack13.md`, its peer note, `split-pairs-2026-11-20.md` and the registered sense-shift packs 01 and 03–06: a Russian word or phrase that is the only rendering of a Greek word is linked with a one-sentence note even when sense, voice, number, part of speech or construction shifts; a zero copula whose person survives only in a Russian pronoun is linked to that pronoun; a Russian word that follows a different TR word stays `s`/`t` with reasons that say so; a supplied head noun, correlative, frame word or a word with a different role stays `t`. Matt 13:14 βλέποντες / глазами is handled exactly as the registered Acts 28:26 (`g 15 = очами`).
The edited pack (`work-09/pack09.txt`, from `pack09.orig.txt`, identical to `syno3/pack09.txt`) was compiled with `pack.py apply` (real `fromtext`, 18 chapters, `chapters failing: 0`); a `totext` diff of the compiled files against the registered files (`work-09/diff.txt`) shows changes only in the 33 changed verses. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Verses changed | 33 (31 with new links, 2 with TR reasons only: 21:33, 24:2) |
| Links added (Greek tokens newly linked) | 40 tokens in 37 new `g` lines and 2 widened groups (22:16 μέλει σοι, 26:38 περίλυπός ἐστιν): 27 content-word sense shifts, 5 zero copulas linked to their Russian subject pronoun (11:16, 19:6, 22:16, 23:31, 27:42), 4 copulas rendered by a Russian verb (13:19 означает, 20:23 зависит, 26:38 скорбит, 27:62 следует), 4 function words (ἄν → если in 23:16 and 23:18); 34 of them are among the 65 hinted Greek tokens |
| Other fixes | 3 in 3 verses: 2 reasons rewritten to name the TR wording the Russian follows (21:33 Ἄνθρωπός τις, 24:2 ὁ δὲ Ἰησοῦς εἶπεν without ἀποκριθείς); 1 `t` phrase split (26:25 "При сем и": При сем linked, и given its own reason). The 4 ἄν links above also repair split pairs whose `s` reason named если while `t если` denied any counterpart. |
| Line totals | 37 new `g` lines, 2 widened `g` groups, 2 new `h` lines; 38 `t` lines removed and 2 added (26:25 и, 21:33 некоторый rewritten); 35 `s` lines removed and 13 narrowed or rewritten |
| Candidates left unchanged, TR/textual | 4 hinted Greek tokens: 21:33 Ἄνθρωπος (некоторый renders TR τις), 24:2 ἀποκριθείς (absent from TR), 24:38 ἐκείναις (absent from TR), 23:25 ἀκρασίας (неправды renders another reading) |
| Candidates left unchanged, does not render / supplied | 27 hinted Greek tokens: 13 zero copulas with no pronoun of their own (12:23, 13:21, 13:32, 13:47, 13:55, 14:15, 20:15 ×2, 21:10, 23:16, 23:18, 26:25, 26:39), 3 unrendered ἰδού (9:32, 11:8, 12:46), unrendered λέγοντες, λέγουσαι, φαγεῖν, τοῦτο, ἐγένετο, ἀνθρώπων, ἦσαν, σοί (27:19), αὐτός (27:57), the negated relative ὅς (24:2) and ἀφεδρῶνα (15:17); the hinted Russian words there are genitive-absolute frames (Когда, когда), correlatives (то), question particles (разве, неужели), supplied head nouns, verbs and adverbs (рыб, дома, здесь, там, делай, всех, Христос, Иосий as TR) or a directional adverb (вон) |

## Changed verses

- Matt 10:39 — s εὑρών, εὑρήσει(1 15) + t Сберегший, сбережет → g 1 = Сберегший; g 15 = сбережет — both "find" verbs are rendered "save", the only renderings of the two words (TR the same, KJV "findeth … shall find").
- Matt 11:16 — s ἐστίν(7) + t Он; s ἀγοραῖς(12) + t улице → g 7 = Он; g 12 = улице — the copula is zero and its person survives only in Он, and "in the marketplaces" is rendered "on the street", as registered ἀγοραί → народных собраниях (Luke 11:43, 20:46).
- Matt 11:25 — s ἀποκριθείς(4) + t продолжая речь → g 4 = продолжая речь — the participle "answering" is rendered "continuing the speech", exactly as registered John 7:21 (TR the same, KJV "answered").
- Matt 12:33 — s ποιήσατε(1 11) + t признайте#0, признайте#1 → g 1 = признайте#0; g 11 = признайте#1 — both imperatives "make (the tree good)" are rendered "acknowledge (it as good)" (TR the same, KJV "make").
- Matt 13:3 — s ἐλάλησεν(1) + t поучал → g 1 = поучал — "he spoke" is rendered by the more specific "he taught" (TR the same, KJV "he spake").
- Matt 13:6 — s ἐκαυματίσθη(3) + t увяло → g 3 = увяло — "it was scorched" is rendered "it wilted" (TR the same, KJV "they were scorched").
- Matt 13:14 — s βλέποντες(15) + t глазами → g 15 = глазами — the intensifying participle of βλέποντες βλέψετε is rendered by the instrumental "with eyes", as ἀκοῇ → слухом in the same verse and as in registered Acts 28:26.
- Matt 13:19 — s ἐστιν(21) + t означает → g 21 = означает — the identifying copula of the interpretation is rendered "signifies", as in registered Matt 13:22.
- Matt 13:26 — s ἐποίησεν(7) + t показался → g 7 = показался — "(the blade) produced fruit" is rendered "the fruit appeared", the same event with the fruit as subject (TR the same, KJV "brought forth fruit").
- Matt 13:28 — s Ἐχθρὸς ἄνθρωπος(4 5) + t враг человека → g 4 = враг; g 5 = человека — each word is rendered, and only the apposition "a hostile man" becomes the genitive "an enemy of man" as printed in this source.
- Matt 16:26 — s ζημιωθῇ(13) + t повредит → g 13 = повредит — the passive "suffer the loss of" is rendered actively "harm", as registered ζημιωθείς → повредить себе in Luke 9:25 (TR the same).
- Matt 18:6 — s ὀνικός(17) + t мельничный → g 17 = мельничный — "of a donkey" (the large millstone) is rendered "of a mill" (TR the same, KJV "a millstone").
- Matt 19:6 — s εἰσίν(2) + t они → g 2 = они — the copula is zero and its person survives only in они, as in Heb 5:13.
- Matt 20:23 — s ἔστιν(17) + t от, зависит → g 17 = от + зависит; s 3 19 24 narrowed — "it is not mine (to give)" is rendered "it does not depend on Me", with от as the preposition зависеть governs and ἐμόν → Меня already linked.
- Matt 21:33 — s 3 and t некоторый reasons rewritten — некоторый renders the τις of printed TR Ἄνθρωπός τις ἦν οἰκοδεσπότης (KJV "a certain householder"), so Ἄνθρωπος stays `s` and the `t` reason now names TR.
- Matt 22:1 — s ἀποκριθείς, πάλιν(1 4) + t продолжая → g 1 4 = продолжая; s 0 6 narrowed — Synodal's rendering of narrative ἀποκριθείς ("продолжая речь" in 11:25) and "again" collapse into the one word "continuing".
- Matt 22:16 — s ἀληθής, εἶ(13 14) + t справедлив, Ты; s σοι(26) → g 13 = справедлив; g 14 = Ты; g 25 = заботишься → g 25 26 = заботишься + h 25; s 34 narrowed — the verse now matches registered Mark 12:14 word for word: "true" rendered "just", the zero copula's person in Ты, and impersonal μέλει σοι rendered "you care".
- Matt 22:43 — s Πνεύματι(6) + t вдохновению → g 6 = вдохновению — "in the Spirit" is rendered "by inspiration" (TR the same, KJV "in spirit").
- Matt 23:16 — s ἄν(7 16) + t если#0, если#1 → g 7 = если#0; g 16 = если#1; s 9 13 18 narrowed — the `s` reason said Russian realizes the indefinite conditions with "if" while `t` denied a counterpart, and registered Matt 5:31, 10:14, 12:32 and Luke 9:5 link ὃς ἄν → если кто the same way.
- Matt 23:18 — s ἄν(2 11) + t если#0, если#1 → g 2 = если#0; g 11 = если#1; s 4 8 13 narrowed — as in 23:16.
- Matt 23:23 — s ἄνηθον(12) + t аниса → g 12 = аниса; s 10 narrowed — "dill" is rendered by the traditional "anise", as in the KJV (TR the same word).
- Matt 23:31 — s ἐστε(5) + t вы#1 → g 5 = вы#1 — the copula is zero and its person survives only in the second вы; вы#0 stays `t` beside the finite μαρτυρεῖτε.
- Matt 24:2 — s 0 2 5 19 20 split into s 0 2 (TR reason) and s 5 19 20 — printed TR reads ὁ δὲ Ἰησοῦς εἶπεν with no answering participle (KJV "And Jesus said"), which is why Russian has the name and no "answering"; t Иисус already said so.
- Matt 24:38 — s γαμίζοντες(16) + t выходили замуж → g 16 = выходили замуж — "giving in marriage" is rendered from the bride's side, "were getting married", the same event.
- Matt 25:18 — s ὤρυξεν(6) + t закопал → g 6 = закопал — "dug (the ground)" is rendered "buried (by digging)" with the talent as object; ἔκρυψεν → скрыл was already linked (TR the same, KJV "digged").
- Matt 26:25 — s ἀποκριθείς(0) + t При сем и → g 0 = При сем; t и; s 1 9 narrowed — "answering" is rendered "at this", as registered ἀποκριθέντες → На это (Luke 17:37, 20:39) and ἀποκριθείς → По сему случаю (Luke 14:3); и is the Russian "also" (Judas asks as the others did in 26:22).
- Matt 26:29 — s αὐτό(19) + t вино → g 19 = вино — the pronoun "it" (the fruit of the vine) is rendered by the noun naming the same referent, and TR has the same αὐτό (KJV "when I drink it new").
- Matt 26:38 — s ἐστιν(4) + g 3 = скорбит → g 3 4 = скорбит + h 3 — the adjective with its copula is rendered by one verb, exactly as registered Mark 14:34.
- Matt 26:74 — s καταθεματίζειν(2) + t клясться → g 2 = клясться — "to call down curses (on oneself)" is rendered "to swear"; ὀμνύειν → божиться was already linked in the same order (TR the same, KJV "to curse").
- Matt 27:10 — s συνέταξεν(9) + t сказал → g 9 = сказал — "directed" is rendered by the more general "said" (TR the same, KJV "appointed").
- Matt 27:32 — s ἄνθρωπον(3) + t одного → g 3 = одного; s 1 9 narrowed — "a man (of Cyrene)" is rendered "a certain Cyrenian", the indefinite person carried by одного as ἄνθρωπος → некто in registered John 3:1; TR has no τις here (KJV "a man of Cyrene").
- Matt 27:42 — s ἐστιν(8) + t Он → g 8 = Он — the copula is zero and its person survives only in Он; если stays `t` as TR εἰ (KJV "If he be").
- Matt 27:62 — s ἐστίν(4) + t следует → g 4 = следует; s 1 narrowed — "which is after the Preparation" is rendered "which follows Friday", with μετά → за already linked (KJV also "that followed").

## Left unchanged

- Matt 9:32 — ἰδού(3) has no Russian word; то is the correlative of the genitive-absolute frame Когда, not a rendering of "behold".
- Matt 11:8 — ἰδού(8) has no Russian word, and одежды#1 is a supplied head noun for τὰ μαλακά (TR the same; одежды#0 is TR ἱματίοις).
- Matt 11:16 — the earlier rule-9 link `g 16 ἑτέροις = товарищам` (TR ἑταίροις αὐτῶν) was left as registered; see Uncertain.
- Matt 12:10 — λέγοντες(9) has no Russian word, and там is a supplied presentational adverb.
- Matt 12:23 — ἐστιν(9) is a zero copula whose subject οὗτος is already linked to это, and Христос is an addition neither Greek text has (KJV "the son of David").
- Matt 12:46 — ἰδού(5) has no Russian word, Когда is the genitive-absolute frame, and дома is a supplied noun after вне.
- Matt 13:14 — которое renders the article of ἡ λέγουσα (article ↔ relative, left for the global rule), and над is a supplied preposition for the dative.
- Matt 13:21 — ἐστιν(8) is a zero copula in "непостоянен", and когда is the genitive-absolute frame.
- Matt 13:32 — the first ἐστιν(3) is a zero copula, and всех#1 is a Russian addition (TR also μεῖζον τῶν λαχάνων, KJV "the greatest among herbs").
- Matt 13:47 — ἐστίν(2) is a zero copula, and рыб is a supplied object noun for ἐκ παντὸς γένους.
- Matt 13:55 — ἐστιν(2) is a zero copula whose subject οὗτος is already linked to Он, and Иосий stays `t` as TR Ἰωσῆς (KJV "Joses").
- Matt 14:15 — ἐστιν(9) is a zero copula, здесь is a supplied deictic, and Когда is the genitive-absolute frame.
- Matt 15:17 — ἀφεδρῶνα(15) stays `s`: вон names only the direction "out", not the latrine, as in registered Mark 7:19.
- Matt 20:15 — ἐστιν(14) is a zero copula whose subject ὀφθαλμός is linked, εἰμι(18) has its person in ἐγώ → я#1, and разве is a supplied question particle.
- Matt 20:23 — τοῦτο(19) has no Russian word, because "дать сесть" is not resumed by a demonstrative.
- Matt 21:10 — ἐστιν(11) is a zero copula whose subject οὗτος is linked to Сей, and когда is the genitive-absolute frame.
- Matt 21:33 — Ἄνθρωπος(3) stays `s` and некоторый `t` because Russian follows TR Ἄνθρωπός τις (both reasons now say so).
- Matt 21:42 — ἐγένετο(21) has no Russian verb in "Это от Господа", and неужели is a supplied question particle.
- Matt 22:16 — ἀνθρώπων(34) has no Russian word, because "ни на какое лице" generalizes "the face of people"; ни, какое and угождении stay as supplied.
- Matt 23:16 and 23:18 — ἐστιν is a zero copula in "то ничего", and то#0, то#1 are supplied correlatives.
- Matt 23:25 — ἀκρασίας(21) stays `s`: неправды "injustice" does not render "self-indulgence" (TR the same, KJV "excess") and matches the Byzantine reading ἀδικίας (from memory), so the reasons, which make no reading claim, stay.
- Matt 24:2 — ὅς(19) and οὐ(20) stay `s` and все#1 `t`: the positive "все будет разрушено" replaces the negated relative, as registered Mark 13:2 handles the same sentence.
- Matt 24:38 — ἦσαν(2) is the periphrastic auxiliary of four participles rendered by finite verbs, and ἐκείναις(6) is absent from printed TR (KJV "in the days that were before the flood").
- Matt 25:9 — λέγουσαι(4) has no Russian word, and случилось is a supplied verb for the noun недостатка, which already renders ἀρκέσῃ.
- Matt 26:17 — φαγεῖν(15) has no Russian word, and день is a supplied head noun for Τῇ πρώτῃ.
- Matt 26:25 — εἰμι(9) is a zero copula whose person is carried by ἐγώ → я, and Иисус is a supplied subject (KJV "He said").
- Matt 26:38 — Иисус is a supplied subject (KJV "Then saith he").
- Matt 26:39 — ἐστιν(14) is a zero copula in "если возможно", and да is the Russian particle of the third-person imperative.
- Matt 27:19 — σοί(14) stays `s` because делай is a supplied verb: "nothing to you and that righteous man" becomes "do nothing to that Righteous man".
- Matt 27:57 — αὐτός(12) is not rendered beside также, and Когда is the genitive-absolute frame.

## Uncertain

- Matt 15:17 ἀφεδρῶνα / вон: вон stands where "into the latrine" stood and is a euphemistic replacement for it, so a sense link is arguable; I kept the non-link because "out" does not render the word's meaning and registered Mark 7:19 is unlinked.
- Matt 22:1 g 1 4 = продолжая: продолжая could be read as rendering πάλιν alone ("again spoke" = "continued speaking") or ἀποκριθείς alone (Synodal's usual "продолжая" for narrative ἀποκριθείς); the joint link records that it renders both.
- Matt 27:32 ἄνθρωπον → одного and 21:33 Ἄνθρωπος / некоторый are treated differently on purpose: in 27:32 nothing else renders the indefinite person, while in 21:33 некоторый matches the TR τις.
- Matt 20:23 ἔστιν → от + зависит: "depends on" paraphrases "is mine (to give)" without adding meaning, unlike Eph 6:1 требует, but a reader could call it a construction change rather than a rendering.
- Matt 13:28: the source prints "враг человека"; the two links hold for either the genitive or the appositive form "враг человек".
- Matt 11:16 `g 16 ἑτέροις = товарищам` links N1904 "others" to Russian "companions", which renders TR ἑταίροις; it names the same group, but rule 9 would also allow `s`/`t` with TR reasons.

## Follow-ups outside the pack (not edited)

- Luke 7:32 ἀγορᾷ / улице is still `s` + `t`, the same rendering as Matt 11:16, and Matt 23:7 ἀγοραῖς / "в народных собраниях" is still `s` + `t`, although registered Luke 11:43 and 20:46 link that phrase.
- Pack 08 has the Mark parallels of several decisions here: Mark 4:12 βλέποντες / своими глазами (as Acts 28:26 and Matt 13:14), Mark 7:19 ἀφεδρῶνα / вон (as Matt 15:17), Mark 8:36 ζημιωθῆναι / повредит (as Matt 16:26), Mark 12:35 ἀποκριθείς / Продолжая (as Matt 11:25 and 22:1) and Mark 12:38 ἀγοραῖς (as Matt 11:16); Mark 9:42 differs from Matt 18:6 because there TR reads λίθος μυλικός.
