# SYNO-W consistency sweep (pack 11)

Method: every one of the 36 verses (26 chapter files) was read against the Nestle 1904 Greek and the Russian text as given. The input was `hints11.json`: each hint names a pattern that the split-pair packs linked in one verse but left split in a parallel verse. Each hint was checked against its precedent. The precedents were read in fresh `totext --all` dumps of the registered files (`work-11/reg/`), not in `../allfull/`, which predates the registration of packs 01–08. A verse was made consistent only when the Russian renders the Greek in the same way.
Every other line of each verse was also read for meaning. Decisions follow `split-pairs-2026-11-20.md` and the peer lessons: a role-change link keeps the same referent; a title swap with no textual variant stays `s`/`t`; a TR word with a different meaning stays `s`/`t`. TR words are named only where the reading is certain.
The edited pack (`work-11/pack11.txt`, built by `ops11.py` from `pack11.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 26 chapters, `chapters failing: 0`). Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 36 |
| Verses changed | 35 (29 with new links; 6 with other fixes only: John 8:41, Mark 7:28, 8:20, Acts 25:8, 2 Cor 9:5, 1 Cor 7:15) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 28 new `g` lines. 30 Greek tokens were newly linked: the 28 lines carry 29 tokens, and Matt 26:36 οὗ joined an existing group. 2 tokens were unlinked (Acts 25:8 Παύλου, 1 Cor 7:15 Θεός), so the net gain is 28 tokens. 33 `t` lines were removed and 2 added. |
| Other fixes | 13 in 11 verses: 5 Russian words folded into the link they belong to (Matt 20:26 да#0 and да#1, 20:27 да, 23:11 да, as Mark 10:43–44; Matt 20:28 Ему, as Mark 10:45); 1 unit joined (Matt 26:36 ἕως οὗ, as Matt 18:34); 4 reasons rewritten to name the TR word the Russian follows (John 8:41 οὖν; Matt 20:26 но = δέ; Mark 7:28 но = γάρ; Mark 8:20 А = δέ); 2 links returned to `s`/`t` (Acts 25:8 Παύλου/Он, TR αὐτοῦ; 1 Cor 7:15 Θεός/Господь, title swap); 1 note rewritten as one plain sentence (2 Cor 9:5) |
| Candidates left unchanged | 1 verse, Luke 10:30, where the registered text already links ὑπολαβών → На это. Inside changed verses, 5 TR/textual pairs stay `s`/`t` with reasons that name the TR word (John 8:41, Matt 20:26, Mark 7:28, Mark 8:20, Acts 25:8). 3 items stay as "does not render" or by convention: 1 Cor 7:15 Θεός/Господь; Matt 13:33 `t не`, the expletive negative after ἕως οὗ; John 2:18 and 5:19, where the answering verb has no Russian word because На это belongs to οὖν. |

## Changed verses

Format: Book c:v — before → after — why.

- John 2:18 — s οὖν(1) + t На это → g 1 = На это; s 0 kept — οὖν introducing the reply is rendered "на это", as in John 6:34; the answering verb has no Russian word of its own (TR John 8:48 Ἀπεκρίθησαν οὖν → "На это … отвечали" shows На это belongs to οὖν).
- John 2:20 — s οὖν(1) + t На это → g 1 = На это — the John 6:34 pattern exactly (εἶπαν οὖν → "На это сказали").
- John 5:19 — s οὖν(1) + t На это → g 1 = На это; s 0 kept — Ἀπεκρίνατο οὖν … καὶ ἔλεγεν, decided together with 2:18.
- John 6:30 — s οὖν(1) + t На это; s ποιεῖς(5) + t дашь → g 1 = На это; g 5 = дашь — as 6:34; the main verb "do (a sign)" is rendered "give (a sign)" with the same subject and object; the second οὖν stays linked to же.
- John 7:6 — s οὖν(1) + t На это → g 1 = На это — as John 6:34.
- John 7:20 — s ἔχεις(4) + t в#1 Тебе → g 4 = в#1 Тебе — "you have a demon" is rendered "бес в Тебе", as in John 8:48.
- John 8:41 — t На это reason → names TR οὖν (Εἶπον οὖν αὐτῷ; KJV "Then said they") — N1904 has no οὖν, so it stays t, as in John 8:48.
- John 8:49 — s ἔχω(5) + t во → g 5 = во — Ἐγώ is already linked to Мне, so the verb of having survives only in the locative во (as ἔχων → у in Luke 3:11, ἔχεις → в Тебе in John 8:48).
- John 8:52 — s ἔχεις(8) + t в Тебе → g 8 = в Тебе — as in John 8:48.
- John 8:57 — s οὖν(1) + t На это; s ἔχεις(9) + t Тебе → g 1 = На это; g 9 = Тебе — as in 6:34; "you do not yet have fifty years" keeps the same possessor as the dative Тебе (Luke 12:19 ἔχεις → у тебя); πρός stays s, carried by Ему as in 6:34.
- John 9:12 — s καί(0) + t Тогда → g 0 = Тогда — narrative καί → Тогда, as in Matt 8:19 and Mark 14:50; no TR word is claimed.
- Luke 2:25 — s Καί(0) + t Тогда → g 0 = Тогда; s 1 6 9 — as in Luke 23:50, where Καὶ ἰδού gives Тогда from καί and ἰδού stays s.
- Luke 7:33 — s ἔχει(14) + t в нем → g 14 = в нем — as in John 8:48.
- Luke 8:25 — s δέ(1) + t Тогда → g 1 = Тогда; s 11 16 — narrative δέ → Тогда, as in Luke 1:11 and Acts 15:5.
- Luke 9:20 — s εἶπεν(0) + t спросил; s λέγετε εἶναι(7 8) + t почитаете → g 0 = спросил; g 7 8 = почитаете — "said" before a question is rendered "asked" (Mark 8:29 links ἐπηρώτα ↔ говорит the other way); "say … to be" = "consider", as in Mark 8:29 and Luke 9:18.
- Luke 11:45 — s Ἀποκριθείς(0) + t На это → g 0 = На это; s 1 — the same Ἀποκριθεὶς δέ τις shape as Luke 20:39, which links the participle to На это.
- Matt 11:18 — s ἔχει(10) + t в нем → g 10 = в нем — as in John 8:48 and Luke 7:33.
- Matt 13:33 — s ἐνέκρυψεν(14) + t положила → g 14 = положила — as ἔκρυψεν in Luke 13:21; ἕως οὗ was already joined, and t не stays (see below).
- Matt 16:17 — s δέ εἶ(1 7) + t Тогда, ты; s ὁ(21) + t Сущий → g 1 = Тогда; g 7 = ты; g 21 = Сущий — narrative δέ; a zero copula carried by its pronoun (Matt 4:6); the article of ὁ ἐν τοῖς οὐρανοῖς rendered by a participle (Matt 5:12 τούς → бывших).
- Matt 20:26 — g 2 = будет#0, g 13 = будет#1 + t да#0, да#1 → g 2 = да#0 + будет#0; g 13 = да#1 будет; t но now names TR δέ — the jussive да belongs to the verb, as in Mark 10:43; но follows TR οὐχ οὕτως δὲ ἔσται (KJV "But it shall not be so").
- Matt 20:27 — g 8 = будет + t да → g 8 = да будет — as in Mark 10:44.
- Matt 20:28 — g 7 = служили + t Ему → g 7 = Ему служили — as in Mark 10:45 (the passive "to be served" made active with the same person served).
- Matt 23:11 — g 4 = будет + t да → g 4 = да будет — the future ἔσται rendered as a jussive, as in Mark 10:44.
- Matt 26:36 — g 16 = пока + s οὗ(17) → g 16 17 = пока, h 16 = пока — ἕως οὗ is one conjunction, as in Matt 18:34.
- Mark 4:16 — s εἰσιν(2) + t означает → g 2 = означает — the explanatory copula, as in Mark 4:15 and Matt 13:22.
- Mark 4:18 — s εἰσιν(9) + t означает → g 9 = означает; s 0 1 2 8 — the second clause οὗτοί εἰσιν οἱ … ἀκούσαντες has the Matt 13:22 shape (the copula equating the sown ones with the hearers); ἄλλοι εἰσίν of the first clause has no Russian words.
- Mark 4:20 — s εἰσιν(2) + t означает → g 2 = означает — as in Mark 4:15.
- Mark 5:2 — s ἐν(13) + t одержимый → g 13 = одержимый — as in Mark 1:23 (ἄνθρωπος ἐν πνεύματι ἀκαθάρτῳ = человек, одержимый … духом).
- Mark 7:28 — t но reason → names TR γάρ — TR reads καὶ γάρ, which Synodal renders "но и" in the parallel Matt 15:27; N1904 lacks γάρ, so но stays t.
- Mark 8:20 — t А reason → names TR δέ — TR reads Ὅτε δέ (KJV "And when", against "When" in 8:19, as the Russian also has); N1904 lacks it.
- Acts 25:8 — g 1 = Он → s Παύλου(1) + t Он, both naming TR αὐτοῦ — Russian follows TR ἀπολογουμένου αὐτοῦ (KJV "While he answered"), and a name/pronoun swap across a textual variant stays s/t, as Κύριος/Иисус in John 4:1.
- 2 Cor 11:8 — t хотя + s καί(4) of 11:9 → g @11:9 4 = хотя — the καί joining the second participle is rendered concessively; the link sits in the cross-verse block with the rest of 11:9's opening.
- 2 Cor 11:9 — s καί(4) → linked from 11:8; the m line now lists 4 — see 11:8.
- 2 Cor 9:5 — g 13 note → one plain sentence — the old note ended with an instruction ("Note the same … lemma."); the link is unchanged.
- 1 Cor 7:15 — g 22 = Господь → s Θεός(22) + t Господь — both Greek texts have Θεός and no Κύριος reading supports the Russian, so this title swap stays s/t, as in Eph 5:10 and 5:17.

## Left unchanged

- Luke 10:30 — the registered text already links ὑπολαβών → На это (`g 0`), matching Luke 17:37 and 20:39.

Kept inside changed verses:
- Matt 13:33 `t не` — the expletive negative after ἕως οὗ stays t, as in Matthew's other ἕως verses (2:13, 5:18, 5:25, 5:26, 10:11, 12:20, 17:9, 18:30, 18:34 peer-checked, 23:39, 24:39). Luke 13:21 "доколе не" is the exception, so it was not copied.
- John 2:18 and 5:19 `s 0` — the answering verb keeps its s line because На это renders οὖν.

## Hardest decisions

1. **John 2:18 and 5:19 (ἀπεκρίθη(σαν) οὖν … καὶ εἶπ-).** Synodal uses На это for ἀπεκρίθησαν alone (John 7:52) and for οὖν alone (John 6:34). Here both stand before a single "сказал(и)". I linked οὖν and left the answering verb `s`. The deciding evidence is TR John 8:48: the same Greek, Ἀπεκρίθησαν οὖν … καὶ εἶπαν, is rendered "На это … отвечали и сказали". There На это belongs to οὖν, and the answering verb has its own Russian word.
2. **Acts 25:8 and 1 Cor 7:15: two registered links undone.** Он renders TR αὐτοῦ, not Παύλου. It has the same referent, but it is a different word from a different reading, so it is treated like John 4:1. The 1 Cor 7:15 title swap has no variant and is treated like Eph 5:10, 5:17 and 1:15. Both changes cost a visible link.
3. **Mark 4:18.** Russian collapses two Greek identity clauses into one "означает". I linked the second copula (9) because its clause, οὗτοί εἰσιν οἱ … ἀκούσαντες, is the Matt 13:22 structure. The first clause, ἄλλοι εἰσίν, is left without a Russian word. Linking both copulas to one word would over-claim.
4. **Naming TR words in Mark 7:28 and 8:20.** Both readings are named because the evidence is independent of memory alone. For 7:28, the parallel Matt 15:27 shows Synodal rendering καὶ γάρ as "но и". For 8:20, the KJV and Synodal both add a connective in 8:20 and not in 8:19.

## Follow-ups outside the pack (not edited)

- Matt 13:20 and 13:23 still have `s` ἐστιν + `t означает`. Matt 13:22 and Mark 4:15–20 now link it.
- Mark 3:30 has `s` ἔχει + `t в Нем` (Πνεῦμα ἀκάθαρτον ἔχει). Mark 5:15 has `s` ἐσχηκότα + `t в#0 котором был` (Legion). Both are the John 8:48 "has a demon" recast.
- Luke 13:2 has `s` ἀποκριθείς + `t на это`, as Luke 17:37 and 20:39 linked.
- Matt 15:27 has `s` γάρ + `t но` (καὶ γάρ → "но и"). This is a split pair with a logic shift, like Phil 1:18 γάρ → Но.
- 1 John 2:13 has `s` τόν + `t Сущего`. This is the attributive article rendered by a participle, as in Matt 5:12 and now Matt 16:17.
- The expletive не after ἕως is split: it is grouped in Luke 13:21, 24:49 and Acts 23:12, 23:14, 23:21, and it is `t` in most of the others (about two dozen). One convention should be chosen.
