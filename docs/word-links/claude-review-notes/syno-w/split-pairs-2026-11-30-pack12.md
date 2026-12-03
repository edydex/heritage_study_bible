# SYNO-W tail pack 12

Method: all 39 verses (8 chapter files) were read against the Nestle 1904 Greek and the Russian text as given. The input was `hints12.json`. Seven tail verses each had a hint naming a pattern that is now linked in a parallel verse. A tail verse was made consistent only where the Russian renders the Greek the same way. The precedents were read in fresh `totext --all` dumps of all 260 registered SYNO-W files (`work-12/regall/`), not in `../allfull/`. The other 32 verses (Revelation 12–13) arrived with a garbled leftover sentence already removed from their article reason. For each of them I checked that every token in the remaining reason ("These actually printed articles are unexpressed in the local Russian phrases.") is an article with no Russian counterpart under the SYNO-W convention, and read every other line for clear errors.
Decisions follow `split-pairs-2026-11-20.md` and the peer lessons: a role-change link keeps the same referent; a title swap with no textual variant stays `s`/`t`; a TR word with a different meaning stays `s`/`t`. TR words are named only where the reading is certain.
The edited pack (`work-12/pack12.txt`, built by `ops12.py` from `pack12.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 8 chapters, `chapters failing: 0`). Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 39 (7 tail verses + 32 Revelation 12–13 verses) |
| Verses changed in this review | 9: all 7 tail verses, plus Rev 12:15 and 13:17. The 32 Revelation verses also carry the reason cleanup that was already applied in the pack text; it is confirmed in all 32. |
| Links added (new `g` lines for previously unlinked Greek tokens) | 9 new `g` lines, 9 Greek tokens newly linked (Matt 13:20 ἐστιν; Matt 13:23 ἐστιν, καί; Matt 15:27 γάρ; Mark 3:30 ἔχει; Mark 5:15 τόν, ἐσχηκότα; Luke 13:2 ἀποκριθείς; 1 John 2:13 τόν). 8 `t` lines removed. |
| Other fixes | 3 in 2 verses: `h` heads in Rev 12:15 and Rev 13:17, where both heads sat on one token and the other token had none; 1 reason rewritten to name the TR word the Russian follows (Rev 13:17 или#0 = ἤ). |
| Candidates left unchanged | TR/textual: none of the hinted pairs. Inside changed verses, Luke 13:2 `t Иисус` (TR ὁ Ἰησοῦς), 1 John 2:13 `t Пишу#2` (TR γράφω) and Mark 5:15 `t и#1` (TR καί) stay as they are, and their TR claims are correct. Does not render, or SYNO-W convention: Rev 12:6 ἔχει / для нее; four article/demonstrative pairs (Rev 12:4 сей, 13:3 эта, 13:4 сему, 13:17 это); Rev 13:10 `t сам`. Supplied prepositions for bare numbers (Matt 13:23 во, крат, в#0, в#1) and complement markers (Mark 5:15 что) also stay `t`. |

## Changed verses

Format: Book c:v — before → after — why.

- Matt 13:20 — s ἐστιν(7) + t означает → g 7 = означает — the explanatory copula of the parable interpretation, exactly as in Matt 13:22 ("А посеянное … означает того, кто слышит слово").
- Matt 13:23 — s ἐστιν(8) + t означает; s καί(18) + t так что → g 8 = означает; g 18 = так что; s 7 21 24 kept with a narrower reason — the copula as in 13:22; the καί before ποιεῖ introduces the yield clause and is rendered as result, as καί → так что in 1 Cor 11:21 (καὶ ὃς μὲν … = так что иной …).
- Matt 15:27 — s γάρ(6) + t но → g 6 = но; s 1 10 kept — N1904 and TR both read καὶ γάρ, and Synodal renders it "но и" (KJV "yet"), a logic shift like γάρ → Но in Phil 1:18; Mark 7:28, where only TR has γάρ, rightly keeps `t но`.
- Mark 3:30 — s ἔχει(4) + t в Нем → g 4 = в Нем — "he has an unclean spirit" = "в Нем нечистый дух", as δαιμόνιον ἔχεις → в Тебе in John 8:48.
- Mark 5:15 — s τόν(13), s ἐσχηκότα(14) + t в#0 котором был → g 13 = котором; g 14 = в#0 + был — "the one who had had the Legion" = "в котором был легион", split as Luke 3:11 splits Ὁ ἔχων → у кого (article → relative, having → locative + existence verb); the referent stays the man.
- Luke 13:2 — s ἀποκριθείς(1) + t на это → g 1 = на это; s 0 kept — καὶ ἀποκριθεὶς εἶπεν = "сказал … на это", as in Luke 17:37 (καὶ ἀποκριθέντες, s 0) and 20:39.
- 1 John 2:13 — s τόν(5) + t Сущего → g 5 = Сущего — the article that makes ἀπ’ ἀρχῆς substantival is rendered by a participle, as ὁ ἐν τοῖς οὐρανοῖς → сущий in Matt 6:9 and τούς → бывших in Matt 5:12.
- Rev 12:15 — h 16 = увлечь, h 16 = рекою → h 16 17 = увлечь, h 16 = рекою — both heads pointed at ποταμοφόρητον and ποιήσῃ had none; the Russian verb renders the making verb with the "carried" part of the compound.
- Rev 13:17 — h 4 = нельзя, h 4 = будет → h 2 4 = нельзя, h 4 = будет; t или#0 reason → names TR ἤ — both heads pointed at δύνηται and μή had none, though нельзя fuses the negative and the ability; TR reads "τὸ χάραγμα, ἢ τὸ ὄνομα τοῦ θηρίου" (KJV "or the name of the beast"), so или#0 follows TR rather than being a Russian supply.

## Left unchanged

Revelation 12–13, article reason confirmed (every listed token is an article, and none has a Russian word of its own under the SYNO-W convention):
- Rev 12:1 — τῷ, τόν, ἡ, τῶν, τῆς are unexpressed; the reason is right.
- Rev 12:3 — τῷ, τάς are unexpressed; the reason is right.
- Rev 12:4 — 8 articles; the reason is right by convention, although ὁ(18) is arguably rendered by "Дракон сей" (see Follow-ups).
- Rev 12:5 — τά, τό, τόν, τόν are unexpressed; the reason is right.
- Rev 12:6 — ἡ, τήν, τοῦ are unexpressed; the reason is right; ἔχει / для нее left (see Follow-ups).
- Rev 12:7 — τῷ, ὁ, οἱ, τοῦ(15), ὁ, οἱ are unexpressed (the articular-infinitive τοῦ(12) is already in the воевали#0 group); the reason is right.
- Rev 12:8 — τῷ is unexpressed; the reason is right.
- Rev 12:9 — 10 articles, including the ones absorbed into называемый and обольщающий; the reason is right.
- Rev 12:10 — 11 articles, including the one absorbed into клеветавший; the reason is right.
- Rev 12:11 — τό, τοῦ, τόν, τῆς, τήν are unexpressed; the reason is right.
- Rev 12:12 — οἱ (absorbed into обитающие), τήν, τήν, ὁ; the reason is right, and `t живущим` correctly names TR τοῖς κατοικοῦσι.
- Rev 12:13 — ὁ, τήν, τήν, τόν are unexpressed; the reason is right.
- Rev 12:16 — 7 articles, all unexpressed; the reason is right.
- Rev 12:17 — 8 articles, including τῶν(17) absorbed into сохраняющими; the reason is right, and `t Христа` correctly names TR.
- Rev 12:18 — τήν, τῆς are unexpressed (Russian 12:18 is empty, and the m line sends the other words to 13:1); the reason is right.
- Rev 13:1 — τῆς, τῶν, τάς are unexpressed; the reason is right, and `t я` correctly names TR ἐστάθην.
- Rev 13:2 — τό, οἱ, τό, ὁ, τήν, τόν are unexpressed; the reason is right.
- Rev 13:3 — 5 articles; the reason is right by convention (ἡ(11) / эта, see Follow-ups); `t видел я` and `t который` correctly name TR εἶδον and ὅς.
- Rev 13:4 — 5 articles; the reason is right by convention (τῷ(17) / сему, see Follow-ups).
- Rev 13:6 — 6 articles, including τούς absorbed into живущих; the reason is right, and `t и#1` correctly names TR καί.
- Rev 13:7 — τῶν is unexpressed; the reason is right.
- Rev 13:8 — 7 articles, including τοῦ(22) absorbed into закланного; the reason is right.
- Rev 13:10 — ἡ, ἡ, τῶν are unexpressed; the reason is right, `t ведет` correctly names TR συνάγει, and `t сам` stays (audit minor item 19, not an error).
- Rev 13:11 — τῆς is unexpressed; the reason is right.
- Rev 13:12 — 8 articles, including τούς(15) absorbed into живущих; the reason is right.
- Rev 13:13 — τοῦ, τήν, τῶν are unexpressed; the reason is right.
- Rev 13:14 — 9 articles, including the ones absorbed into живущих and живущим; the reason is right.
- Rev 13:15 — 6 articles, all unexpressed; the reason is right.
- Rev 13:16 — the six τούς of the paired adjectives, τῆς, τῆς, τό are unexpressed; the reason is right.
- Rev 13:18 — ἡ, τόν, τοῦ, ὁ(17) are unexpressed; the reason is right, and the substantivizing ὁ(4) is already linked to Кто.

Kept inside changed verses:
- Rev 12:15 and 13:17 — the article reasons there are right too (ὁ, τοῦ, τῆς; τό, τό, τοῦ, τόν, τοῦ).
- Rev 13:17 `t это` — τό(12) before χάραγμα is anaphoric, but it is left as the SYNO-W convention (see Follow-ups).

## Hardest decisions

1. **Article rendered by a demonstrative (Rev 12:4 сей, 13:3 эта, 13:4 сему, 13:17 это): not linked.** Jas 2:14 (ἡ → эта, split-pairs pass) and Heb 7:6, 7:21, 7:24 (ὁ → Сей) link such pairs, and audit minor item 13 names Rev 12:4. But the registered SYNO-W files leave about 214 Synodal demonstratives as `t`, against about 48 article → demonstrative links. Revelation leaves every such demonstrative `t`: Rev 1:3 сего, 5:2–5 "сию книгу" four times, 8:11 сей, 14:3 сей, 17:7 "жены сей". Its only article links to a demonstrative are of other kinds: the substantival οἱ → те in 17:8 and the relative ὅ → Это in 21:8. So "unexpressed in the local Russian phrases" is the dominant convention, not a clear error. Linking four of them only in Rev 12–13 would make these chapters the exception. My brief for these verses was reasons only, with no restyling.
2. **Mark 5:15, one group or two.** Rule 3 would allow `g 13 14 = в#0 котором был`. I followed the closest registered construction instead: Luke 3:11 links Ὁ → кого#0 and ἔχων → у#0 separately, and links у#1 + есть for the second having participle. So the article goes to the relative котором, and the having participle goes to its locative frame + был. Both keep the same referent, the man.
3. **Matt 13:23 καί → так что and Matt 15:27 γάρ → но (logic shifts).** Both go beyond the plain copula hint. They are linked because each Greek word is the only connective of its clause, and the Russian connective stands in its place. 1 Cor 11:21 is an exact precedent for καί → так что before a distributive ὃς μὲν … ὃς δέ. For καὶ γάρ → "но и", the only reading of N1904 and TR is καὶ γάρ. The adversative rendering is the KJV's too ("yet the dogs"), and Phil 1:18 links γάρ → Но.

## Follow-ups outside the pack (not edited)

- Matt 13:19 still has `s 21` ἐστιν + `t означает` ("вот кого означает посеянное при дороге"), now the only split one of the four Matthew interpretation verses (13:19, 13:20, 13:22, 13:23).
- Rev 12:6 has `s 8` ἔχει + `t для нее`. "She has a place prepared" is rendered "приготовлено было для нее место". The possessor survives as a beneficiary with the same referent. By Luke 20:24 (ἔχει → на нем) and John 8:57 (ἔχεις → Тебе), `g 8 = для нее` would be consistent. It was left because the two reasons make a deliberate distinction, and the brief for these verses was reasons only.
- Article → demonstrative convention: about 214 `t` against about 48 `g`. One rule should be chosen. If linking wins, Rev 12:4, 13:3, 13:4 and 13:17 are ready candidates.
- The fresh dumps show pack 11's edits (for example Mark 4:16, 4:18, 4:20, Luke 7:33, Matt 16:17) as not yet registered. The links made here rest on precedents that are already registered (Matt 13:22, Mark 4:15, John 8:48, Luke 3:11, Luke 17:37, 20:39, Matt 6:9, 5:12, 1 Cor 11:21, Phil 1:18), so they do not depend on pack 11.
