# SYNO-W sense-shift pass (pack 11, consistency sweep)

Method: the 10 verses (10 chapter files) of `pack11.txt` are the consistency points that packs 01–10 of this pass left open, given with one hint each in `hints11.json`; each hint was treated as a suspicion and checked against the Nestle 1904 Greek, the printed TR and the Russian as given, and every other line of each verse was read for meaning. The registered parallels were dumped fresh with `totext --all` after packs 01–10 were registered (`work-11/regall/`, all 260 chapters), and the pack blocks were confirmed identical to the registered text before editing: Luke 7:6 (я недостоин), Heb 5:13 and Luke 14:31 (zero copula → pronoun), Mark 8:36 and Luke 9:25 (повредит), Luke 11:43, 20:46 and Mark 12:38 (народных собраниях), Acts 23:19, James 4:14, John 10:6 and Acts 17:20 (что … такое). TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV) and the printed TR from memory; a TR word is named only where certain.
Decisions follow `split-pairs-2026-11-30-pack13.md`, `split-pairs-2026-11-20.md` and packs 01–10: a Russian word that is the only rendering of a Greek word is linked even when the sense shifts, a zero finite copula is linked to the Russian pronoun that alone carries its person (README rule 4), a `t` word that belongs to the Russian phrase rendering one Greek word is folded into that link, and a supplied word stays `t`.
The edited pack (`work-11/pack11.txt`, from `pack11.orig.txt`) was compiled with `pack.py apply` (real `fromtext`, 10 chapters, `chapters failing: 0`); a `totext` round trip of every compiled chapter differs from the registered file only in the pack verses. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 10 |
| Verses changed | 8 (Matt 8:8, 11:16, 23:7; Luke 7:32, 15:26, 18:36; John 9:30; Rom 2:1) |
| Links added (Greek tokens newly linked) | 6 tokens in 6 new `g` lines: 3 in the marketplace pairs (Matt 23:7 ἀγοραῖς → народных собраниях and its ἐν → в; Luke 7:32 ἀγορᾷ → улице), 2 zero copulas linked to their Russian subject pronoun (Matt 8:8 εἰμί → я; Luke 7:32 εἰσιν → Они), 1 connective (John 9:30 καί → а). 5 `t` lines removed for them. |
| Other fixes | 6 in 5 verses: 2 `t` words folded into the interrogative's link (Luke 15:26 and 18:36 такое); 1 over-claim removed (Rom 2:1 другого#0 and другого#2 taken out of the τὸν ἕτερον link and given true `t` reasons, and its instruction-like note dropped); 3 reasons rewritten (Matt 11:16 `t и` now names the TR καί; Luke 18:36 `s 6` no longer calls такое a supplied frame; John 9:30 `s` line called γάρ "an inference particle"). Matt 23:7 `s 3 5 8` and John 9:30 `s 3 6 8 11 18` were narrowed because tokens left them. |
| Candidates left unchanged | TR/textual: 2 hinted (John 12:26 `t Мой#1`; Matt 11:16 `t и`, which stays `t` with its TR reason now stated) and 5 more in the pack verses (John 12:26 И; Matt 11:16 своим; Matt 23:7 учитель#1; Luke 7:32 и#0, вам#1). Does not render / supplied: 7 in 4 verses (Luke 15:26 and 18:36 εἴη, a zero copula; Matt 23:7 ὑπό, их, чтобы; John 9:30 γάρ / emphatic и, ἐστιν). Already linked by pack 09, nothing to do: 1 hint (Matt 16:26 ζημιωθῇ → повредит). |

## Changed verses

Format: Book c:v — before → after — why.

- Matt 8:8 — s εἰμί(7) + t я → g 7 = я — "οὐκ εἰμὶ ἱκανός" is "я недостоин" with a zero copula whose person survives only in я, exactly as registered Luke 7:6 (`g 27 = я`), Heb 5:13 and Luke 14:31.
- Matt 11:16 — `t и` reason rewritten — the и follows the καί that printed TR has before its calling verb (KJV "and calling"), where N1904 has the relative ἃ προσφωνοῦντα, so the reason now says so (README rule 9).
- Matt 23:7 — s ἐν(3) ἀγοραῖς(5) + t в народных собраниях → g 3 = в; g 5 = народных собраниях; s 8 alone — "in the marketplaces" is rendered "in public gatherings" exactly as registered Luke 11:43, 20:46 and Mark 12:38 (TR the same, KJV "in the markets"), and ὑπό stays `s` because Russian makes люди the active subject.
- Luke 7:32 — s ἀγορᾷ(5) + t улице → g 5 = улице; s εἰσιν(1) + t Они → g 1 = Они — "in the marketplace" is rendered "on the street" as registered Matt 11:16 (pack 09), and the zero copula's person survives only in Они, as Matt 11:16 Он (TR the same, KJV "in the marketplace").
- Luke 15:26 — g τί(6) = что + t такое → g 6 = что + такое — "что это такое" renders τί … ταῦτα with the interrogative idiom "что … такое", which registered John 10:6 (τίνα → что такое, with ἦν `s`), James 4:14 and Acts 23:19 link to the interrogative; εἴη stays `s` as a zero copula.
- Luke 18:36 — g τί(5) = что#1 + t такое → g 5 = что#1 + такое; s 6 reason rewritten — the same idiom as Luke 15:26, and the εἴη reason no longer describes такое as a supplied frame.
- John 9:30 — s καί(18) + t а → g 18 = а; s line narrowed — "а Он отверз мне очи" renders the adversative καί "and yet" (TR the same, KJV "and yet he hath opened"), and the remaining `s` reason now calls γάρ an explanatory particle instead of "an inference particle".
- Rom 2:1 — g 12 13 = другого#0 + другого#1 + другого#2 → g 12 13 = другого#1; t другого#0; t другого#2 — τὸν ἕτερον is the object of κρίνεις only, while πᾶς ὁ κρίνων and the closing ὁ κρίνων are absolute in N1904 and TR (KJV "whosoever thou art that judgest", "thou that judgest"), so the other two другого are Russian objects supplied to судящий and судя, not repeats of a word the Greek leaves understood.

## Left unchanged

- Matt 16:26 — the hinted ζημιωθῇ / повредит pair is already `g 13 = повредит` (pack 09), identical to registered Mark 8:36 and Luke 9:25, and the verse's other lines are correct.
- John 12:26 — `t Мой#1` stays: its reason (neither N1904 nor printed TR has a possessive with ὁ πατήρ) agrees with my memory of the printed TR, and the KJV "my Father" supplies the English possessive without showing a Greek μου; `t И` (printed TR καὶ ἐάν) also stays, though the KJV has no "and" to confirm it.
- Luke 15:26 and 18:36 — εἴη stays `s` and is not linked to такое (registered Acts 17:20 is the only verse that links a being verb to такое), because "что это такое" is a zero-copula idiom, as pack 07 and its peer decided.
- John 9:30 — γάρ(8) / the emphatic и of "это и удивительно" stays `s`/`t`, because the и is not clearly a rendering of γάρ, and ἐστιν(11) is a zero copula whose subject τούτῳ is already linked to это.
- Matt 11:16 — the pack-09 rule-9 link `g 16 ἑτέροις = товарищам` (TR ἑταίροις αὐτῶν) and `t своим` stay as registered.
- Matt 23:7 — `t их` and `t чтобы` stay, because их only carries the implied subject of the passive infinitive and чтобы is the Russian frame for the infinitive.

## Uncertain

- Luke 7:32 `g 10 ἅ = которые`: Russian "которые сидят … кличут … и говорят" follows printed TR καὶ λέγουσιν (KJV "and saying"), which has no ἅ, so которые may better render the article τοῖς(3) of the attributive participle; I left the registered link because ἅ is a relative with the same referent and its verb говорят is in that clause.
- Rom 2:1 reverses the pack-10 reading of README rule 7 (understood-again repeats); I unlinked because rule 7 covers a word left understood in a parallel clause, while here the two participles have no object in the Greek and другого#0 even comes before the Greek word.
