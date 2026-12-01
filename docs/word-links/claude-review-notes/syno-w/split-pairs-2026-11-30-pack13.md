# SYNO-W audit fixes (pack 13)

Method: the 9 verses (9 chapter files) are the real errors that the random audit of 2026-12-01 (`audit-2026-12-01.md`) found in SYNO-W; the tenth finding, Rom 8:24, is not in the pack because Codex's test requires that word to stay unlinked. The input was `hints13.json`, which gives each audit finding and its proposed fix. Each finding was checked again against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of the verse was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV). Precedents were read in the registered dumps (`work-12/regall/`): Acts 1:10, Luke 9:38 (вдруг), Matt 12:10 (Иисуса), Luke 8:23 (поднялся), Luke 10:1 (хотел), 1 Tim 2:15 and 2 Cor 3:16 (number shift), Acts 9:7 and Mark 6:2 (в оцепенении, с изумлением).
Decisions follow `split-pairs-2026-11-20.md` and the earlier packs: a Russian content word that is the only rendering of a Greek word is linked with a note even when the sense shifts, a TR word with a different wording stays `s`/`t`, and a `t` word that belongs to a phrase rendering one Greek word is folded into that link.
The edited pack (`work-13/pack13.txt`, from `pack13.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 9 chapters, `chapters failing: 0`). Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 9 |
| Verses changed | 9 (all 9 audit findings agreed with and applied) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 8 new `g` lines, 8 Greek tokens newly linked (2 Cor 3:7 θανάτου; 2 Tim 3:8 ἀδόκιμοι; Acts 16:10 ἐζητήσαμεν; Acts 2:17 ἐνυπνιασθήσονται; Acts 3:11 Κρατοῦντος; Luke 24:4 ἰδού; Mark 5:10 παρεκάλει; Matt 9:10 αὐτοῦ). 9 `t` lines removed (8 split-pair words and Acts 3:11 в#0). |
| Other fixes | 3 in 2 verses: 1 wrong link removed (1 Cor 7:17 `g 14 = и` → `s 14` + `t и`); 1 `t` word folded into the link it belongs to (Acts 3:11 в#0 into ἔκθαμβοι, audit minor item); 1 reason rewritten to name the TR words the Russian follows (Acts 3:11 `s 2`, τοῦ ἰαθέντος χωλοῦ). The Luke 24:4 `s 1 8` reason was narrowed because ἰδού left it. |
| Candidates left unchanged | None of the 9 hinted findings. Inside the changed verses, TR/textual: 5 pairs in 4 verses (1 Cor 7:17 Κύριος/Бог and Θεός/Господь; 2 Cor 3:7 на#0; Acts 16:10 Θεός/Господь; Acts 3:11 αὐτοῦ/исцеленный хромой). Does not render, or SYNO-W convention: Acts 16:10 τό/сего, αὐτούς/там and мы; Mark 5:10 τῆς/той; Acts 3:11 как, то; Matt 9:10 когда, и#1. |

## Changed verses

Format: Book c:v — before → after — why.

- 1 Cor 7:17 — g καί(14) = и → s 14 + t и — the и joins the two "each … as" clauses, which have no conjunction in N1904 or TR (KJV "as God hath distributed …, as the Lord hath called"), while this καί stands before "Так я повелеваю", which Russian starts as a new sentence without a conjunction.
- 2 Cor 3:7 — s θανάτου(5) + t смертоносным → g 5 = смертоносным — "the ministry of death in letters" is rendered "the ministry of death-bearing letters", so the word for death is rendered and only moved onto the letters (TR has the same word).
- 2 Tim 3:8 — s ἀδόκιμοι(18) + t невежды → g 18 = невежды — "невежды в вере" renders ἀδόκιμοι περὶ τὴν πίστιν with a shifted sense; "в вере" was already linked to the rest of the phrase, and TR has the same word.
- Acts 16:10 — s ἐζητήσαμεν(6) + t положили → g 6 = положили — the main verb "we sought (to set out)" is rendered "we resolved" (TR the same, KJV "we endeavoured"), like μέλλω → хотел in Luke 10:1.
- Acts 2:17 — s ἐνυπνιασθήσονται(37) + t вразумляемы будут → g 37 = вразумляемы будут — the clause's only predicate renders the passive-form future "will dream" as "will be instructed" by the dreams, like κατέβη → поднялся in Luke 8:23.
- Acts 3:11 — s Κρατοῦντος(0) + t не отходил от → g 0 = не отходил от; s 2 reason names TR; t в#0 → g 20 = в#0 изумлении — "holding on to Peter and John" is rendered "did not leave" them; the man is named as in TR τοῦ ἰαθέντος χωλοῦ (KJV "the lame man which was healed"); в belongs to the phrase that renders ἔκθαμβοι, as in в оцепенении (Acts 9:7) and с изумлением (Mark 6:2).
- Luke 24:4 — s ἰδού(9) + t вдруг → g 9 = вдруг; s 1 8 reason narrowed — narrative καὶ ἰδού before the sudden appearance is rendered вдруг, exactly as in the parallel Acts 1:10 (g 10 = вдруг) and in Luke 9:38 (g 1 = Вдруг).
- Mark 5:10 — s παρεκάλει(1) + t просили → g 1 = просили — the verb is the same and only the number changes (singular in N1904 and TR, KJV "he besought"), and number-shifted predicates are linked elsewhere (1 Tim 2:15 пребудет, 2 Cor 3:16 обращаются).
- Matt 9:10 — s αὐτοῦ(2) + t Иисус → g 2 = Иисус — Russian, like the KJV, swaps pronoun and name, and τῷ Ἰησοῦ → Ним was already linked; TR equals N1904 here, so the referent link stands, as αὐτόν → Иисуса in Matt 12:10.

## Left unchanged

- 1 Cor 7:17 — Κύριος(6)/Бог and Θεός(11)/Господь stay s/t because TR swaps the two titles (KJV "as God hath distributed … as the Lord hath called"), and both reasons already say so.
- 2 Cor 3:7 — t на#0 stays because TR reads ἐν λίθοις (KJV "in stones"); s ἐν(6), s ἐν(11) and t так stay because Russian uses a dative, a predicate adjective and a degree correlate there.
- Acts 16:10 — Θεός(15)/Господь stays s/t because TR reads ὁ Κύριος (KJV "the Lord"); t мы stays beside положили (rule 4 allows either), and τό/сего and αὐτούς/там stay s/t (audit minor items 3 and 4: article/demonstrative convention and a changed meaning).
- Acts 3:11 — αὐτοῦ(2)/исцеленный хромой stays s/t because Russian follows the TR noun phrase τοῦ ἰαθέντος χωλοῦ; t как and t то stay as the Russian correlative frame of the genitive absolute.
- Mark 5:10 — τῆς(9)/той stays s/t under the article/demonstrative convention (audit minor item 5).
- Matt 9:10 — t когда and t и#1 stay as Russian supplies (the genitive-absolute frame and the и between participle and verb), and s καὶ ἰδού(7 8) stays because Russian has no word for them.
- Rom 8:24 — the tenth audit finding is not in this pack, because Codex's test `src/services/reviewedRomansHebrews.test.js` requires βλεπομένη to stay unlinked.
