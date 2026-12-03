# SYNO-W split-pair pack 06 (Acts 10 – 1 Cor 7): independent peer review (Claude)

Scope: the author's edited pack (`work-06/pack06.txt`) was compared verse by verse with the original pack (`pack06.txt`). All 51 verses were read against the Nestle 1904 Greek and the Russian text as displayed: the 37 changed verses (every new `g` link, rewritten reason and split `t` line) and the 14 verses left unchanged (each candidate pair and every other line). Precedent claims were checked against the full SYNO-W text (`syno2/allfull`). TR claims were checked from memory, since the repository has no TR text.

After the peer edits the pack was compiled with `pack.py apply` (real `fromtext`): `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 51 (37 changed by the author, 14 unchanged) |
| Author links accepted | 45 of 46 new `g` lines (50 of 51 newly linked tokens) |
| Peer changes | 4 verses: 1 link reverted to `s`/`t` (Acts 27:2), 1 link added (Acts 22:5), 2 notes corrected (Acts 27:40 contradiction, 1 Cor 7:36 wording) |
| Pack totals after peer | 38 verses changed from the original; 46 new `g` lines, 51 Greek tokens newly linked |
| Compile | `chapters failing: 0` |

## Changes made

- Acts 27:2 — `g 4 = намереваясь` → `s 4` + `t намереваясь`, both naming TR μέλλοντες — N1904 dative μέλλοντι describes the ship ("about to sail"); Russian follows the TR nominative plural "intending", so both form and meaning differ, and Heb 9:9 (ἥν / TR ὅν, `t которое`) is the matching precedent, not Heb 6:10 or Rev 2:9, where the Greek word was the same in both texts.
- Acts 22:5 — `s 18` εἰς + `t в#0` → `g 18 = в#0` — Synodal reads εἰς Δαμασκόν with the brothers (locative εἰς, a Koine use); Δαμασκόν was already linked to Дамаске across the same shift, and the author linked εἰς → по#0 in Acts 27:40 on the same reasoning; the `g 19` note now says εἰς goes with в#0; живущим stays `t`.
- Acts 27:40 — `g 7 = морю` note "… not a source going-by-sea predicate" → "The same sea noun; under Synodal's reading of εἴων εἰς τὴν θάλασσαν it is the sea the ship goes out on, not where the anchors are left." — the old note contradicted the new `g 4 = пошли`.
- 1 Cor 7:36 — `g 15` note "within the Synodal's reading" → "within Synodal's reading" — wording only.

## Author decisions confirmed that were not obvious

- Acts 27:40 — `g 3 = подняв#0`, `g 4 = пошли`, `g 5 = по#0`. This is not an over-claim. There is no textual difference: TR has the same words, and Slavonic "пущаху въ море" shows the slot. Synodal "подняв якоря, пошли по морю" maps one-to-one onto περιελόντες / εἴων / εἰς / θάλασσαν under the KJV-type reading ("taken up … committed themselves unto the sea"). θάλασσαν was already linked across the same change. The sense shift ("let go" → "went") is no larger than κατέβη → поднялся (Luke 8:23, audit). I accept the KJV references in the notes as factual.
- 1 Cor 7:36 — `g 15 = оставалась` with `s 14` ὀφείλει. οὕτως already owns так, so the verb it modifies goes with γίνεσθαι ("be so" → "remain so"). ὀφείλει really is unrendered: the чтобы-subjunctive is required by "почитает неприличным … то, чтобы", so it does not carry "must".
- 1 Cor 2:14 — `g 13 = почитает` for ἐστίν ("it is folly to him" → "he considers it folly"). αὐτῷ → он is already linked. This matches Matt 13:22 ἐστιν → означает. `τά → что#0`, with того as a `t` correlative, is consistent with Acts 10:33 and Luke 16:15. Linking это to ἐστίν's implicit subject would also be defensible, but the `t` reason is accurate.
- 1 Cor 5:3 — `g 16 = дело` for τοῦτο. The original `s 16` reason gave τοῦτο's sense to такое, which belongs to οὕτως (g 15). The noun rendering of a pronoun object matches Acts 23:15 τά → дело.
- 1 Cor 2:2 — `g 12 = притом` for τοῦτον. Synodal renders καὶ τοῦτο(ν) as "и притом", and the dataset already links τοῦτο → притом in 1 Cor 6:6 and 6:8.
- Acts 10:19, 11:19 — δέ / μὲν οὖν → Между тем. This is attested in the dataset (Acts 8:4 is identical to 11:19; also Acts 12:16, 14:4, 20:12; John 18:18).
- Acts 12:3 — δέ → тогда in a background remark. KJV "(Then were the days of unleavened bread.)" renders the same δέ the same way.
- Acts 13:27 — καί(11) → и#1. Synodal's construal, with καί joining ἀγνοήσαντες and κρίναντες and τὰς φωνάς as the object of ἐπλήρωσαν, is a possible parse of the Greek, so и#1 renders καί.
- Acts 23:21 — `h 20 = доколе` + `h 20 = не#3`, both on ἕως. This is the standing dataset pattern for ἕως οὗ → доколе/пока не (Acts 23:12, 23:14; Luke 24:49; Rev 20:3, 20:5). οὗ cannot head не, so it is not the audit's double-`h` fault.
- TR claims are all correct: Acts 15:7 ἐν ἡμῖν; Acts 20:15 "τῇ δὲ ἑτέρᾳ … καὶ μείναντες ἐν Τρωγυλλίῳ, τῇ ἐχομένῃ", with no δέ before ἐχομένῃ; 1 Cor 3:3 καὶ διχοστασίαι; 1 Cor 7:38 ὁ δὲ μὴ ἐκγαμίζων. The untouched TR lines are also correct: Acts 10:19 τρεῖς / αὐτῷ, 10:23 ὁ Πέτρος, 10:33 Θεοῦ, 27:41 τῶν κυμάτων, 1 Cor 2:13 Ἁγίου, 4:6 φρονεῖν, 7:5 τῇ νηστείᾳ καί, Rom 14:5 no γάρ.
- I agree with all 14 unchanged verses. In each, the Russian word marks a different relation or is required by Russian syntax.

## Still uncertain

- 1 Cor 6:2 — `g 0 = Разве` for ἤ (author, following Rom 7:1). I believe, but am not certain, that the TR/Majority text lacks ἤ here. Synodal uses "Разве не знаете" for a plain οὐκ οἴδατε (1 Cor 3:16 and 6:3 keep `t Разве`) and "Или не знаете" for ἢ οὐκ οἴδατε (6:9, 6:16). If TR lacks ἤ, the link should revert to `s 0` + `t Разве` (rule 9: Russian leaves out an N1904 word). Left as the author has it.
- Acts 25:20 (unchanged) — TR probably reads "ἀπορούμενος δὲ ἐγὼ εἰς τὴν περὶ τούτου ζήτησιν". That would account for both в#0 and the singular "этого", but I am not certain enough to name it, so the `t в#0 решении` reason stays as it is.
- Acts 27:41 (unchanged) — καί(8) stays `s` at a Russian sentence break, while the original `g 1 = и#0` links the opening δέ to an и that has the same participle-to-finite role. Either treatment is defensible, and I did not change it.
- Acts 25:8 (outside the candidates) — `g 1 = Он` for Παύλου. The Russian pronoun likely follows TR "ἀπολογουμένου αὐτοῦ". The link is acceptable because the referent is the same, but the note does not mention TR.
