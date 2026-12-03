# SYNO-W tail pack 12: independent peer review (Claude)

Scope: all 39 verses of pack 12 (8 chapter files): 7 tail verses and 32 Revelation 12–13 verses, read against the Nestle 1904 Greek and the Russian text as displayed. I checked every author change, every candidate the author left unchanged, and every other line of each verse. The original pack (`pack12.txt`) matches the current registered blocks, except for the 32 article reasons that already had the garbled sentence ("At source-only12:18 …") removed. No other Rev 12–13 verse carries that sentence. Precedents were read in fresh `totext --all` dumps of all 260 registered SYNO-W files (`peer-12/reg/`), made after pack 11 was registered. TR words were checked against the KJV wording in `scripts/bible-sources/KJVPCE-source.json` (read only) and against the printed TR from memory.

The peer pack (`peer-12/pack12.txt`) was compiled with `pack.py apply` (real `fromtext`): 8 chapters, `chapters failing: 0`. Nothing was registered. The compiled `out/matthew-13.json` and `out/mark-5.json` still contain pack 11's links, Matt 13:33 `g 14 = положила` and Mark 5:2 `g 13 = одержимый`, together with this pack's links. Only pack verses differ from the registered files.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 39 (7 tail + 32 Revelation) |
| Author changes checked | 9 verses (7 tail, Rev 12:15, Rev 13:17), plus the reason cleanup in all 32 Revelation verses |
| Author link count confirmed | 9 Greek tokens newly linked, 0 unlinked, recounted from the packs |
| Links reversed or moved by the peer | 0 |
| Peer changes | 4 verses (Rev 12:4, 13:3, 13:4, 13:17): 4 new `g` links, 4 `t` lines removed, 4 article `s` lines narrowed, 1 `s` reason rewritten (Rev 13:3 αὐτοῦ) |
| Totals after peer | 13 Greek tokens newly linked in 13 new `g` lines; 12 `t` lines removed against the original pack |
| Compiled output | identical to the author's except `revelation-12.json` and `revelation-13.json` |

## Changes made

- Rev 12:4 — `s` ὁ(18) in the article list + `t сей` → `g 18 = сей // The anaphoric article of "the dragon" (introduced in 12:3) is rendered by the demonstrative сей, as ἡ → эта in Jas 2:14.` — "Дракон сей" marks the same dragon that ὁ marks; the old reasons ("unexpressed", "without an independently printed actual Greek word") were false for this token.
- Rev 13:3 — `s` ἡ(11) in the article list + `t эта` → `g 11 = эта // The anaphoric article of "the wound" just described is rendered by the demonstrative эта, as ἡ → эта in Jas 2:14.`, and `s 15` is reworded to `The beast's possessive "his" with the death-wound is left implicit in Russian.` — эта stands in the determiner slot of ἡ πληγή, and the old `s 15` reason described эта, which is now linked.
- Rev 13:4 — `s` τῷ(17) in the article list + `t сему` → `g 17 = сему // The anaphoric article of "the beast" just worshipped is rendered by the demonstrative сему, as ἡ → эта in Jas 2:14.` — "кто подобен зверю сему?" renders τίς ὅμοιος τῷ θηρίῳ.
- Rev 13:17 — `s` τό(12) in the article list + `t это` → `g 12 = это // The anaphoric article of "the mark" from 13:16 is rendered by the demonstrative это, as ἡ → эта in Jas 2:14.` — "имеет это начертание" refers back to the χάραγμα of 13:16.

Why I reversed the author's first hard decision: the caller asked me to confirm the Revelation article reason. For these four tokens the reason is false, and the paired `t` reason is false too, because a printed Greek article does stand there. This split-pair series has linked the same pattern every time a verse was in a pack: Jas 2:14 ἡ → эта (11-20 pass), Luke 10:32 τόν → том (pack 03), 1 Cor 8:7 ἡ → такое and 2 Cor 7:11 τῷ → этом (pack 07, endorsed by its peer), and registered Acts 17:16 τήν → этого. The audit (minor item 13) names Rev 12:4. The author's count of "about 214 `t` against about 48 `g`" overstates the `t` side. My recount of single-word `t` lines of the сей/этот family is 209, and 117 of those are "это", mostly a supplied subject (for example Rev 13:18) rather than an article rendering. The cost is that Revelation is now mixed. Ten article → demonstrative pairs outside the pack are still `s`+`t` (see Follow-ups). This matches how the series handles partial progress, for example Matt 13:19 left split while 13:20 and 13:23 are fixed.

## Author decisions confirmed (not obvious)

- **Matt 13:20 and 13:23, ἐστιν → означает.** These are exactly the registered Matt 13:22 pattern: `g 7 = означает`, οὗτος → того, ὁ → кто. In 13:23 the Russian has no "того", so `s` οὗτος(7) is right.
- **Matt 13:23, καί(18) → так что.** Registered 1 Cor 11:21 `g 9 = так что` is the same construction: καί before a distributive ὃς μὲν … ὃς δέ, rendered "так что иной …". The new narrower `s 7 21 24` reason is accurate: οὗτος, μέν, and the δέ(24) of the second phrase.
- **Matt 15:27, γάρ → но.** The KJV "yet the dogs" confirms that TR also reads καὶ γάρ. Registered Mark 7:28 `t но` already says that "но и" renders καὶ γάρ "as in Matt 15:27", so this link makes the two verses consistent. Phil 1:18 γάρ → Но is the logic-shift precedent.
- **Mark 3:30, ἔχει → в Нем.** It follows registered John 8:48 `g 16 = в Тебе`, because "в Нем" is the only Russian trace of the predicate. Mark 3:22, which keeps `t в Себе`, is different: there "имеет" renders ἔχει.
- **Mark 5:15, τόν → котором and ἐσχηκότα → в#0 + был.** This is the same split as registered Luke 3:11 (Ὁ → кого#0, ἔχων → у#0; ἔχων → у#1 + есть). A single `g 13 14` group would also be defensible. `t и#1` correctly names TR καί before ἱματισμένον (KJV "sitting, and clothed, and in his right mind").
- **Luke 13:2, ἀποκριθείς → на это.** This matches registered Luke 17:37 and 20:39. `t Иисус` is TR ὁ Ἰησοῦς (KJV "And Jesus answering said").
- **1 John 2:13, τόν → Сущего.** This matches Matt 6:9 ὁ → сущий and Matt 5:12 τούς → бывших. In 2:14, `s` τόν with `g 13 14 = Безначального` is a different, one-word rendering, so the two verses do not conflict. `t Пишу#2` is TR γράφω ὑμῖν, παιδία (KJV "I write unto you, little children").
- **Rev 12:15, `h 16 17 = увлечь`, `h 16 = рекою`.** The fix is right. увлечь renders the "carried" part of ποταμοφόρητον together with ποιήσῃ, and рекою renders its ποταμο- part, so token 16 sits in both heads for a real reason. `h 17 = увлечь` alone would lose the "carried" sense. No registered SYNO-W head names two tokens, but the compiler supports it (`test_explicit_study_heads.py`, adjacent selected words) and keeps one anchor per word.
- **Rev 13:17, `h 2 4 = нельзя`, `h 4 = будет`, and `t или#0` = TR ἤ.** нельзя fuses μή with δύνηται. TR "εἰ μὴ ὁ ἔχων τὸ χάραγμα, ἢ τὸ ὄνομα τοῦ θηρίου" is certain (KJV "the mark, or the name of the beast").
- **Article reason in the other 28 Revelation verses.** Every listed token is an article with no Russian word of its own. Articles absorbed into participles or relatives (обитающие, живущих, обольщающий, клеветавший, сохраняющими, закланного) are correctly counted as unexpressed. Substantivizing articles that do have a Russian word are already linked outside the list: 12:4 τῆς(24) → которой, 12:7 τοῦ(12) in воевали#0, 13:17 ὁ(10) → того, кто, 13:18 ὁ(4) → Кто.
- **TR reasons inside Revelation, all correct:** 12:12 `t живущим` (τοῖς κατοικοῦσι, KJV "the inhabiters of"), 12:17 `t Христа`, 13:1 `t я` (ἐστάθην), 13:3 `t видел я` (εἶδον) and `t который` (ὅς), 13:6 `t и#1`, 13:8 plural имена, 13:10 `t ведет` (συνάγει).
- **Rev 12:6, `s` ἔχει + `t для нее` left as is.** The two reasons are coherent and do not contradict each other. Possession recast as a beneficiary is a role change that can reasonably stay unlinked. Linking it, by analogy with Luke 20:24 and John 8:57, is a possible follow-up.
- **Rev 13:10 `t сам`, 13:16 `t то`, 13:18 `t это`.** These are supplied words with no Greek article or pronoun under them, so they stay `t`.

## Uncertain

- Rev 13:3: эта could be read as Synodal's stand-in for the unexpressed αὐτοῦ rather than for the article. I linked the article because эта stands in the article's determiner slot and the αὐτοῦ possessor is simply dropped.
- Mark 5:15: `g 13 14 = в#0 котором был` as one group is an equally defensible alternative to the Luke 3:11-style split.
- Rev 12:15 and 13:17 multi-token heads are the first in SYNO-W. They compile and are supported by the app, but no registered example shows how they are displayed.

## Follow-ups outside the pack (not edited)

- If the four links above are accepted, these Revelation article → demonstrative pairs are still `s` + `t`: 1:3 τῆς/сего, 4:3 ὁ/Сей, 5:2, 5:3, 5:4 and 5:5 τό/сию, 8:11 τοῦ/сей, 14:3 τήν/сей and αἱ/сих, 17:7 τῆς/сей. The same applies to John 5:13 τῷ/том and 1 John 1:2 τήν/сию (audit items 13 and 4).
- Matt 13:19 still has `s 21` ἐστιν + `t означает` (as the author notes).
- Rev 12:6 ἔχει / для нее (see above).
