# SYNO-W sense-shift pass (pack 07): peer review

Scope: all 53 verses of pack 07 (12 chapter files, Luke 11–22). I read every verse against the Nestle 1904 Greek, the printed TR and the Russian as given: each author change, each hinted pair the author left unchanged, and every other line for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. Precedents were read in the registered dumps (`syno2/work-12/regall/`): Heb 5:13 and Luke 14:31 (zero copula → pronoun), Luke 23:29 (relative + verb → participle), Luke 23:50, 9:38 and John 3:1 (ἀνήρ/ἄνθρωπος → некто), Luke 19:20 (ὁ ἕτερος → третий), Mark 10:48 and Matt 20:31 (ἐπετίμων → заставляли), Mark 12:19 (ἵνα / пусть), Acts 19:13 (ἐπεχείρησαν → стали), Acts 17:20 (такое), Matt 13:22 (означает), Luke 5:12, 7:12 and the other registered ἰδού links, Matt 26:48 and Mark 14:44 (Synodal kiss-sign wording), and the registered δέ links (δέ → и 182 times).

The original pack (`syno3/pack07.txt`) is identical to the author's `pack07.orig.txt`. The peer pack (`peer-07/pack07.txt`, from the author's copy saved as `peer-07/pack07.author.txt`) was compiled with `pack.py apply`: 12 chapters, `chapters failing: 0`. The compiled output matches the author's except `luke-11.json`, `luke-19.json` and `luke-22.json`, and in those only the four verses below differ. Nothing was registered. No `KEEP` block was in the pack.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Author changes checked | 32 verses: 25 Greek tokens newly linked in 23 `g` lines, 28 other fixes (2 `h`, 3 folds, 7 reasons, 16 trimmed notes) |
| Author changes confirmed | All 32 verses; none reversed or reworded |
| TR claims checked | 16 (Luke 11:29, 11:44, 12:15, 13:4, 13:11, 14:5, 14:24, 14:34, 16:20, 17:1, 17:4, 17:33, 20:1, 20:28, 21:36, 22:3), all correct |
| Peer changes | 4 verses: 2 new `g` links (Luke 11:44 ἐστέ → вы under the zero-copula clarification; Luke 11:14 δέ → и#0), 1 link moved (Luke 19:2 ἀνήρ from человек to некто), 1 false reason corrected (Luke 22:47) |
| Totals after peer, against the original pack | 36 verses changed; 27 Greek tokens newly linked in 25 new `g` lines (780 → 805); `t` lines 144 → 117 (27 removed, Luke 18:7 narrowed, Luke 19:2 некто replaced by человек); `s` lines 129 → 112 |

## Changes made

- Luke 11:44 — s ἐστέ(3) + t вы → g 3 = вы — in "что вы - как гробы скрытые" the copula is zero (marked by the dash) and its second person survives only in вы; there is no ὑμεῖς in the ὅτι clause, so this is the case the clarification allows, registered as Heb 5:13 and Luke 14:31 and confirmed in pack 06 for John 15:27 ἐστε → вы#1 (TR the same, KJV "for ye are as graves").
- Luke 19:2 — g ἀνήρ(2) = человек + t некто → g 2 = некто + t человек — "И вот, некто, именем Закхей" is Synodal's standing formula for the presentational ἀνήρ + name, linked exactly so in registered Luke 23:50 (Καὶ ἰδοὺ ἀνὴρ ὀνόματι Ἰωσήφ → Тогда некто, именем Иосиф), Luke 9:38 and John 3:1; человек stands in the second apposition "и человек богатый", which renders καὶ αὐτὸς πλούσιος, so it is a supplied head noun for богатый, and the old `t некто` reason ("without a separately printed actual Greek word") was false.
- Luke 11:14 — s δέ(9) (inside s 0 4 8 9) + t и#0 → g 9 = и#0; s 0 4 8 — the clause "ἐγένετο δὲ τοῦ δαιμονίου ἐξελθόντος …" is rendered "; и когда бес вышел …", δέ is its only connective, registered SYNO-W links δέ → и 182 times, and the old `t и#0` reason denied a Greek word that is there (a function-word split pair outside the sense-shift scope; it can be reverted on its own).
- Luke 22:47 — t "Ибо он такой им дал знак: Кого я поцелую, Тот и есть" reason — the old reason ended "No words are borrowed from the parallel Gospels", which is false: "Кого я поцелую, Тот и есть" is word for word the Synodal of Matt 26:48 and Mark 14:44; the reason now says the sentence is in neither N1904 nor printed TR (KJV lacks it) and matches those parallels.

## Author decisions confirmed (not obvious)

- **Luke 11:27, οὓς ἐθήλασας → Тебя#1 питавшие.** θηλάζω "suck" is rendered with the roles reversed ("the breasts that fed You"); the relative + verb → participle grouping matches registered Luke 23:29 (οἳ οὐκ ἔθρεψαν → непитавшие), and Тебя carries the verb's own second person, so folding it in stays within rule 4.
- **Luke 14:2 ἦν → предстал, 16:20 ἐβέβλητο → лежал, 19:17 ἴσθι … ἔχων → возьми.** Each is the clause's only predicate and renders the Greek verb with a state/event shift ("was before Him" → "appeared before Him"; "had been laid" → "lay"; "be having authority" → "take into management"), not a paraphrase of the sentence; в#1 belongs to "в управление" and ἐπάνω correctly stays `s`.
- **Luke 17:33 ζητήσῃ → станет.** Russian "Кто станет сберегать" renders the conative "seeks to preserve" with the inceptive/undertaking auxiliary, the same move as registered Acts 19:13 ἐπεχείρησαν "undertook" → стали; TR has the same verb (KJV "shall seek to save"). See Uncertain.
- **Luke 18:13 ἤθελεν → смел, 18:39 ἐπετίμων → заставляли.** "would not even lift" → "did not dare even to lift" is a modal shift of the same predicate, like μέλλω → хотел; ἐπετίμων … ἵνα σιγήσῃ → заставляли … молчать is exactly how registered Mark 10:48 and Matt 20:31 link it.
- **Pronouns kept with the same referent (Luke 12:46 αὐτοῦ → его#1, 18:7 αὐτοῖς → их, 21:21 αὐτῆς → городе).** In each the referent is the same and TR has the same word; in 21:21 αὐτῆς is Jerusalem (KJV "in the midst of it … enter thereinto"), consistent with εἰς αὐτήν → в него#1 in the same verse. In 18:7 защищать is correctly left `t` and ἐπ’ `s`.
- **Luke 20:17 ἐστιν → значит.** There is a copula token, so this follows Matt 13:22 ἐστιν → означает and pack 06 Luke 8:9 εἴη → бы значила, unlike Luke 4:36 (no copula token).
- **Luke 21:34 fold of чтобы#0/чтобы#1 into μή ποτε.** It matches 12:58 `g 17 18 = чтобы + не#0` in the same pack; the second чтобы … не repeats the one μή ποτε that governs both clauses (rule 7). The single `h 3 = не#0 + не#1` correctly replaces the two heads on one token.
- **Content sense shifts (12:1 теснили, 12:30 люди, 12:58 истязателю/истязатель, 14:20 Третий, 14:34 исправить, 15:25 ликование, 20:20 лукавых людей, 21:5 дорогими, 21:34 объедением, 22:26 меньший).** Each is the only Russian rendering of the noun, adjective or verb, with a word-level shift (истязатель in its Slavonic sense "exactor"; Третий as registered Luke 19:20), and TR has the same word in each (KJV "trode", "nations", "officer", "another", "seasoned", "dancing", "spies", "goodly", "surfeiting", "younger").
- **Luke 19:27 τούς → которые.** The article of τοὺς μὴ θελήσαντας is rendered by the relative while τούτους keeps тех, as in the registered article → который/кто links.
- **Kept apart, agreed.** Luke 14:9 ἄρξῃ / должен будешь ("begin" against "have to"; Slavonic has начнеши, so this is not the станете case). Luke 20:28 ἵνα / должен, matching registered Mark 12:19 (`s ἵνα`, `t пусть`). Luke 15:26 and 18:36 εἴη / такое (registered Acts 17:20 is the outlier). Luke 13:11 ἰδού / Там (a locative pointing back to the synagogue of 13:10). Luke 22:47 ἰδού / появился (as Luke 5:12 пришел). Luke 22:53 αὕτη / теперь and 15:30 σου / свое (a change of category or of possessor). Luke 22:3 ὄντα / одного and 21:36 γίνεσθαι / бедствий (supplied heads). Luke 13:4 человек (a counting noun).
- **Zero copulas the clarification does not reach.** Luke 15:31 εἶ and 19:22 εἰμι: their person is carried by ты and я, but those already render the explicit σύ and ἐγώ. Luke 11:29 ἐστιν, 15:31 ἐστιν and 22:53 ἐστίν have no pronoun at all, and 22:3 ὄντα is a participle.
- **Other author fixes.** The TR reasons in 12:15 (ἀπὸ τῆς πλεονεξίας), 20:28 (ἀποθάνῃ) and 21:36 (καταξιωθῆτε) are correct, and so is the rewritten 12:36 `s 8`. The `h` repair in 14:20 is right, and the 16 trimmed notes now state only fact.

## Uncertain

- Luke 17:33 станет is the weakest author link I confirmed: "станет" also works as a plain future auxiliary, so `s 2` + `t станет` would be defensible. I kept it because of Acts 19:13 стали.
- Luke 19:2 (my change): ἀνήρ → человек was a lexical match in a reordered sentence. I moved it to некто on the Luke 23:50 formula. If the lead prefers the lexical match, revert this verse on its own.
- Luke 11:44 follows the zero-copula clarification. If the lead later extends the strictness line to copulas, this link should go back to `s` + `t` together with John 15:27, Luke 6:48, 7:6 and the earlier packs.
- Luke 11:27 Тебя#1 could also be `t` (the same person, but as object). Luke 14:34 leaves the parallel ее `t`, and rule 4 allows either.
- Luke 21:36 `g 1 = итак` links N1904 δέ to the Russian that follows TR οὖν (KJV "Watch ye therefore"). Registered Acts 16:11 does the same, so I left it. Under rule 9, `s 1` + `t итак` with a TR reason is arguable.
- Luke 12:15 При этом and 14:5 При сем stay `t` beside an unlinked δέ/καί. Registered SYNO-W is mixed on this (Matt 9:3 `g 0 1 = При сем`, Mark 8:14 `g 0 = При сем`, Luke 13:14 `g 1 = При этом`, but Luke 5:36, 9:49, John 2:17 and 7:35 use `t`), so I left both.
- Luke 15:7 leaves οἵτινες `s` beside имеющих, while 11:27 groups the relative with the verb → participle. Both conventions are registered, and neither is wrong.
