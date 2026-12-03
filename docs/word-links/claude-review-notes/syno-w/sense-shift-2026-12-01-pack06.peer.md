# SYNO-W sense-shift pass (pack 06): peer review

Scope: all 54 verses of pack 06 (16 chapter files: John 15, 16, 18, 20, 21; Jude 1; Luke 1–10). I read every verse against the Nestle 1904 Greek, the printed TR and the Russian as given: each author change, each hinted pair the author left unchanged, and every other line for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. Precedents were read in the registered dumps (`syno2/work-12/regall/`): John 8:47, Matt 3:9, Matt 8:9, Matt 10:14, Mark 6:11, Mark 9:9, Mark 5:25, Matt 9:20, Heb 5:13, Luke 14:31.

The original pack (`syno3/pack06.txt`) is identical to the author's `pack06.orig.txt`. The peer pack (`peer-06/pack06.txt`, from the author's copy saved as `peer-06/pack06.author.txt`) was compiled with `pack.py apply`: 16 chapters, `chapters failing: 0`. The compiled output matches the author's except `luke-2.json`, `luke-3.json`, `luke-4.json` and `luke-9.json`. Nothing was registered. No `KEEP` block was in the pack.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 |
| Author changes checked | 35 verses: 31 new links (21 content sense shifts, 3 zero copulas, 7 function words), 12 other fixes |
| Author changes confirmed | 32 verses; 3 new links reversed |
| Peer changes | 4 verses: 3 author links reversed to `s` + `t` (Luke 3:8, 4:36, 9:36); 1 reason corrected to name TR (Luke 2:37) |
| Totals after peer, against the original pack | 28 Greek tokens newly linked in 28 new `g` lines (18 content sense shifts, 3 zero copulas, 7 function words) |
| TR claims checked | about 25, all correct; one TR reading was missing from a reason (Luke 2:37) |

## Changes made

- Luke 3:8 — g 8 = думайте → s 8 + t думайте — "думайте" is the verb of the parallel Matt 3:9 (μὴ δόξητε "do not think"), copied into Luke, and does not render ἄρξησθε "begin". N1904 and TR both read ἄρξησθε (KJV "begin not"), so this is a harmonization, not a shifted sense.
- Luke 4:36 — g 12 = значит → s 12 + t значит — in "что это значит", что renders Τίς and это renders οὗτος, so "ὁ λόγος οὗτος" collapses into это. значит is a predicate the Russian supplies for the verbless question; it does not render the noun "word" (KJV "What a word is this!").
- Luke 9:36 — g 19 = о том → s 19 + t о том — "о том" is the correlative antecedent of "что видели", the same Russian as Mark 9:9 (registered `t о том`). It does not render οὐδέν "nothing", whose negation is absorbed into никому не. Linking it would only reflect that it stands where οὐδέν stood.
- Luke 2:37 — s 3 reason → names TR ὡς — the Russian age "лет восьмидесяти четырех" (inverted order = "about") follows TR ὡς "about" (KJV "of about fourscore and four years"), not N1904 ἕως "until". The old reason was incomplete under rule 9. This is the same kind of fix as the author's Luke 3:23 ὡσεί.

## Author decisions confirmed (not obvious)

- **Zero copulas → pronoun (John 15:27 ἐστε → вы#1, Luke 6:48 ἐστιν → Он, Luke 7:6 εἰμι → я).** These follow the registered convention (Heb 5:13, Luke 14:31 `g = он`): the copula is zero in Russian, and its person is rendered only by the pronoun. I distinguish them from μέλλετε → вам (pack 03), which the strictness rule names: μέλλετε has its own lexical meaning, which вам does not render. Registered Matt 8:8 and John 8:47 still keep `s` + `t`. See Uncertain.
- **John 18:37 ὁ → кто.** "πᾶς ὁ ὢν ἐκ τῆς ἀληθείας" matches registered John 8:47 (ὁ → Кто, ὤν `s`). The old `t кто` reason denied a Greek word that is there.
- **John 20:7 ἕνα → другом.** εἰς ἕνα τόπον "in a place by itself" (KJV) is rendered "на другом месте". "One (separate) place" becomes "another place", and it is the only qualifier of τόπον.
- **Jude 1:15 ἠσέβησαν → произвело.** Russian folds "ἔργων ἀσεβείας αὐτῶν ὧν ἠσέβησαν" into "делах, которые произвело их нечестие". нечестие/их keep ἀσεβείας/αὐτῶν, and произвело renders the committing in ἠσέβησαν, with the subject shifted from "they" to their ungodliness. It is the same kind of shift as ἐζητήσαμεν → положили.
- **Jude 1:19 split of `t себя от единства веры`.** TR reads ἀποδιορίζοντες ἑαυτούς (KJV "separate themselves"), so the old reason ("neither Greek witness") was false for себя.
- **Luke 1:17 ἑτοιμάσαι → представить.** ἑτοιμάζω τινί τι "make ready / provide for someone" is rendered "present to the Lord". It has the same dative and object, and Russian moves the preparing onto приготовленный only to avoid a tautology. This is borderline but within the series' shifted-verb links.
- **Luke 2:15 ῥῆμα → что.** In "посмотрим, что там случилось", что is the free relative for "the thing (that has happened)", with the same referent as the Hebraistic ῥῆμα "thing". The article τό (25) could also claim it, as in John 18:37 ὁ → кто; I accept the content-word link. τοῦτο / там stay apart: one points to a thing, the other to a place.
- **Luke 2:32 ἀποκάλυψιν → просвещению, 2:34 σημεῖον → предмет, 1:5 θυγατέρων → рода, 4:21 ὠσίν → слышанное.** Each is the only Russian word for the noun, and the sense shifts at word level ("revelation" → "enlightenment", "sign" → "object", "daughters" → "lineage", "ears" → "heard"). They are not clause paraphrases. TR has the same words (KJV "to lighten", "a sign", "daughters", "in your ears").
- **Luke 7:8 regrouping (ὑπ’ → в подчинении, ἐμαυτόν → у себя, καί → но).** The Russian sentence is identical to registered Matt 8:9, which links it exactly this way.
- **Luke 7:29 ἐδικαίωσαν → воздали славу, 7:40 ἀποκριθείς → Обратившись, 9:21 ἐπιτιμήσας → строго, 9:25 ζημιωθείς → повредить себе, 9:42 συνεσπάραξεν → стал бить.** Each renders the Greek word's own meaning with a shift. Acknowledging God as just becomes glorifying him. Обратиться к кому also means "to address". The participle "rebuking" becomes the adverb "sternly". The passive "suffer loss" becomes the active "harm oneself". Russian бить also means to convulse, as in a fit.
- **Luke 8:9 εἴη → бы значила.** εἰμί in "what is X?" has the recognized sense "signify", and бы renders the optative. This matches registered Matt 13:22 ἐστιν → означает. Luke 4:36 differs because it has no copula token.
- **Luke 8:41 οὗτος → который, αὐτοῦ → к#1 нему.** Both are pronouns for Jairus in the same role, and "к нему в дом" is the Russian idiom for "into his house" (KJV "into his house").
- **Luke 8:43 οὖσα → страдавшая.** "Being in a flow of blood" means being afflicted with it, and "страдавшая кровотечением" renders that state. Registered Matt 9:20 links αἱμορροοῦσα → страдавшая кровотечением. Registered Mark 5:25 still has the same split pair (`s 2 3` + `t которая страдала`); it is hinted in pack 08, which should match.
- **Function words (Luke 9:5, 10:10, 10:35 ἄν → если; Luke 9:47 παρ’ → пред; Luke 10:7 παρ’ → у).** ἄν → если follows registered Matt 10:14 and Mark 6:11. In 9:47 and 10:7 the old `t` reasons denied a Greek word that is there. Luke 9:5 ὅσοι / где correctly stay apart, because people and places are different referents.
- **Other fixes.** Luke 3:15 в#0/в#1 swap, Luke 2:36 and 8:43 `h` repairs, Luke 3:23 ὡσεί reason, John 21:17 TR Ἰωνᾶ in both reasons, and the trimmed notes are all correct. The TR claims hold: John 21:4 γενομένης, John 16:17 ἐγώ, John 16:25 ἀλλ’, Jude 1:15 τοὺς ἀσεβεῖς αὐτῶν, Luke 5:17 αὐτούς, 5:39 εὐθέως and χρηστότερος, 6:48 τεθεμελίωτο, 7:6 πρὸς αὐτόν, 8:43 the clause about the physicians, 9:5 καί, 10:35 ἐξελθών and αὐτῷ, 10:38 αὐτῆς.
- **Left unchanged by the author (agreed).** John 16:25 Ταῦτα / Доселе is a thing versus a time. Jude 1:23 обличайте is a different verb, not a rendering of ἐλεᾶτε. Luke 1:65 стране, 5:39 вино and Jude 1:15 словах are supplied head nouns. Luke 8:15 упавшее is a supplied participle. Luke 2:36 αὕτη / Тут and 10:38 τις / здесь are different referents. The ἐγένετο formulas and periphrastic auxiliaries are unrendered.

## Uncertain

- Zero copula → pronoun (John 15:27, Luke 6:48, 7:6). This is the registered convention, but the strictness line ("carry a subject … the Greek word implies") could be read to cover it. If the lead extends that line to copulas, all three links, and the same links in packs 01 and 04, should go back to `s` + `t` together.
- Luke 10:7 αὐτοῦ → свои: the possessor is the same worker, but Russian attaches свои to the added "за труды" rather than to награды. I kept the author's link; `t за труды свои` with `s 18` would also be defensible.
- Luke 1:17 представить and Luke 2:15 что are the weakest links I confirmed (see above).
- Luke 9:29 `t сделалась` arguably renders the ἐγένετο understood again with λευκός (rule 7), and Luke 9:42 folds the inchoative стал into its link, while Luke 1:59 keeps the conative хотели as `t`. The series has not settled this, so I left all three alone.
- John 21:17 `g 16` note ("physically separate from the question at6") is odd and has a missing space, but it is harmless.
