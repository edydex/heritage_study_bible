# SYNO-W split-pair pack 01 (Matthew): independent peer review (Claude)

Scope: all 48 verses of pack 01 were read against the Nestle 1904 Greek and the Russian text as displayed, starting from the original pack (`../pack01.txt`) and the author's edited pack (`../work-01/pack01.txt`). Every author change, every candidate the author left unchanged, and every other line was checked for meaning. Where a choice was a matter of convention, I counted how the other registered SYNO-W chapters (`../allfull/`) handle the same construction.
TR claims were checked from memory against the Stephanus/Scrivener text and the KJV wording. The repository has no TR text to check them against.
Compile: `pack.py apply` on `peer-01/pack01.txt` rebuilt all 22 touched chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 (36 changed by the author, 12 left unchanged) |
| Author changes accepted | All 36 changed verses; 0 links reversed or moved; 0 author notes rewritten |
| Verses changed by the peer | 4 (18:34, 21:19, 26:58, 27:55) |
| Lines changed by the peer | 4 `g` lines rewritten (3 gain a Greek token, 1 gains a Russian word), 3 `h` lines added, 3 `s` lines and 1 `t` line removed |
| Greek tokens newly linked by the peer | 3 (18:34 οὗ, 26:58 ἀπό, 27:55 ἀπό), all candidate tokens |
| Pack total after the peer | 39 new `g` lines from the author; 43 previously unlinked Greek tokens now linked (40 author + 3 peer) |

## Changes made

- Matt 18:34 — `g 9 = пока`, `s 10` → `g 9 10 = пока` + `h 9 = пока` — ἕως οὗ is one conjunction, and the old `s 10` reason itself said οὗ is fused in пока. 14 of the other 16 ἕως οὗ verses in SYNO-W join it (Matt 13:33, 14:22, 17:9; Luke 15:8, 22:18; Acts 23:14). `t не` stays, as the expletive negative is `t` in 27 of about 36 SYNO-W cases.
- Matt 21:19 — `g 27 = будет`, `t да` → `g 27 = да + будет` — да is the jussive part of the Russian rendering of γένηται, as in this pack's 16:22 (`g 14 = да + будет`) and the earlier pass's Matt 26:42.
- Matt 26:58 — `g 6 = издали`, `s 5` → `g 5 6 = издали` + `h 6 = издали` — ἀπὸ μακρόθεν is one adverb. Every other SYNO-W occurrence joins it, including the Mark 14:54 parallel.
- Matt 27:55 — `g 6 = издали`, `s 5` → `g 5 6 = издали` + `h 6 = издали` — as 26:58, and as the Mark 15:40 parallel.

## Author decisions confirmed that were not obvious

- **20:10 and 20:17 linked; 24:37 kept `s`/`t`.** This follows README rule 9 and the earlier pass. In 20:10 the Russian же follows TR ἐλθόντες δέ, but N1904 καί has the same continuative function and is rendered by же elsewhere (9:4, Acts 4:33). So it is linked with a TR note, as Luke 15:12 δέ → И (TR καί) was. 20:17 is the same case in reverse: δέ → И, with TR Καὶ ἀναβαίνων. In 24:37 но follows TR ὥσπερ δέ, and N1904 γάρ "for" does not mean "but", so it stays `s`/`t`, as 1 Cor 8:11 γάρ/И (TR καί) did. и "also" follows TR καί, which N1904 lacks. All four TR words named are certain: the KJV has "But when the first came", "And Jesus going up", and "But as the days of Noe … so shall also". The 20:17 `t учеников` (TR μαθητάς) and the `s 0` μέλλων reason are also correct.
- **Nouns linked despite a sense shift.** These are 19:10 αἰτία → обязанность, μετά → к, and 2:6 ἡγεμόσιν → воеводств. Both Greek texts have the same noun, and the Russian noun stands in its slot and role, so these follow the Titus 1:12 προφήτης → стихотворец precedent. The notes state the shift.
- **16:22.** Linking ἵλεως → милостив and σοι → Себе is right: Synodal construes the verbless wish as "be merciful to Yourself". будь (a supplied copula) and к (a preposition needed for the bare dative) correctly stay `t`.
- **14:2.** ἐνεργοῦσιν → делаются is the same verb with its voice changed. αὐτῷ → им has the same referent, with "in" becoming the instrumental "by". ἐν stays `s` because no Russian preposition renders it, as in 3:11 `s 26`.
- **2:13.** μέλλει → хочет follows the Luke 10:1 precedent. τοῦ → чтобы follows Acts 26:18, where the registered data has `h 3 = чтобы` on τοῦ. Linking τοῦ alone works here, because погубить already carries ἀπολέσαι.
- **5:12 τούς → бывших.** The attributive article is rendered by the participle. The cited precedent is real: Mark 1:36 has `g 5 = бывшие` for οἱ μετ’ αὐτοῦ.
- **Zero copulas 3:11 εἰμί → я and 25:24 εἶ → ты.** In each verse the Greek clause has no explicit subject pronoun, the Russian copula is zero, and the pronoun is the subject of exactly that clause. That matches the six copula-to-pronoun precedents. Where Greek has an explicit pronoun, the copula correctly stays `s` (2:6 εἶ with σύ → ты; 26:73 εἶ with σύ → ты).
- **9:18 ἐτελεύτησεν → умирает.** Both Greek texts have the aorist, so the Russian present is a tense shift on the same verb, not a different reading.
- **Prepositions linked with a shift.** These are 1:11 ἐπί → перед, 7:9 ἐξ → между, 15:28 and 17:18 ἀπό → в, 25:19 μετά → у, 26:32 εἰς → в, 27:1 κατά → об and 27:7 ἐξ → на. Each Russian preposition does the Greek preposition's job, with no textual variant, consistent with Gal 5:10, Heb 4:3 and Mark 14:28.
- **Connectives linked.** These are 8:19, 8:25, 9:1 and 15:35 καί → Тогда (TR also καί in all four), 9:4 καί → же (TR καὶ ἰδών), 15:6 καί → таким образом, 15:32 καί → же#1, 27:55 δέ → также, 18:8 ἤ → и#1, and the plain δέ → И/и pairs. All are accepted.
- **Kept as "does not render".** I agree with every verse the author kept in this category:
  - 3:3: о котором renders the topic of ῥηθείς, not διά.
  - 6:5: которые is the relative subject, not causal ὅτι, and что is TR ὅτι.
  - 6:27: на measures the cubit, while ἐπί marks the stature.
  - 9:27: и joins следовали and кричали.
  - 20:28: для governs the ransom noun. Mark 10:45 has the same `s ἀντί` / `t для#1`.
  - 21:19: же is emphatic.
  - 26:8, 26:73, 27:21, 27:66: и joins participles made finite, and чтобы/я/у are Russian supplies.
- **2:13 ἕως ἄν kept apart** (`s 28` ἄν, `t не`). This is the SYNO-W convention: ἄν stays `s` in 17 of 19 cases, unlike ἕως οὗ.

## Still uncertain (left as is)

- Matt 15:6 `t и` ("может и не почтить"): this may render the TR καί in καὶ οὐ μὴ τιμήσῃ, but Russian "может и не" is also plain idiom. I did not name a TR word.
- Matt 1:11 `s 2` ἐγέννησεν: Russian has two "родил", because it adds the Jehoiakim generation, a non-TR reading. ἐγέννησεν could be linked to родил#0, which shares its subject Josiah. The original reason, that no single verb keeps both Greek participants, is also defensible.
- Matt 7:9 `g 1 = такой` for interrogative τίς: the question force arguably sits in ли. This is a pre-existing choice and was not a candidate.
- Matt 14:6 `g 2 = празднования` for γενομένοις: the Russian noun follows TR ἀγομένων "being celebrated". The link crosses a small meaning difference, which the note states.

## Follow-ups outside the pack (not edited)

- The same joins would make the remaining outliers consistent: Matt 26:36 (`s 17` οὗ) and Luke 13:21 (`s 12` οὗ) for ἕως οὗ → пока/доколе.
- The jussive да is still `t` in Matt 20:26, 20:27 and 23:11, while the Mark 10:43–44 parallels link it.
- Matt 20:28 has `t Ему`, while the Mark 10:45 parallel has `g 8 = Ему служили`.
- Acts 23:12, 23:14, 23:21 and Luke 24:49 put two `h` heads on the same token: ἕως gets both пока/доколе and не. This looks like the pattern fixed in Eph 5:5, though it may be intended.
