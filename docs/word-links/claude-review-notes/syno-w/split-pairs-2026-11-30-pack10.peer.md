# SYNO-W split-pair pack 10 (Hebrews 7 – Revelation 22): independent peer review (Claude)

Scope: I read all 59 verses of pack 10 (32 chapter files) against the Nestle 1904 Greek and the Russian text as displayed. I started from the original pack (`../pack10.txt`) and the author's edited pack (`../work-10/pack10.txt`), and checked every author change, every candidate the author left unchanged, and every other line for meaning. Where a choice was a matter of convention, I checked how the registered SYNO-W chapters (`../allfull/`) handle the same construction.
Every TR claim in the pack was checked against the KJV wording in the repository (`scripts/bible-sources/KJVPCE-source.json`, read only) and the Stephanus/Scrivener text from memory.
Compile: `pack.py apply` on `peer-10/pack10.txt` rebuilt all 32 touched chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 59 (46 changed by the author, 13 left unchanged) |
| Author changes accepted | All 46 changed verses; 0 links reversed or moved |
| Unchanged verses accepted | All 13 (Heb 10:1, 10:19, 11:31, 11:32; 1 Pet 1:11; 2 Pet 2:7, 2:20; 2 John 1:12; 3 John 1:12; Jude 1:16; Rev 1:12, 17:6, 19:10) |
| Lines changed by the peer | 1 `h` note in 1 verse (2 Pet 3:5); no link changed |
| Author's counts confirmed (recounted by script) | 78 new or changed `g` lines; 82 Greek tokens newly linked; 1 token unlinked (Heb 13:22 δέ); 79 `t` lines removed or rewritten, 5 `t` lines added or rewritten (2 narrowed, 3 TR reasons) |
| TR claims checked against KJV | 27 lines in 16 verses, all correct |

## Changes made

- 2 Pet 3:5 — `h 4 = Думающие // θέλω here means "maintain", rendered "think".` → `h 4 = Думающие // Synodal reads θέλοντας in its recognized sense "maintaining (this)", not "willingly", and renders it "think".` — The link stands. The old note stated a disputed construal as fact. KJV ("this they willingly are ignorant of") reads τοῦτο as the subject and θέλοντας as "willingly". The note now says the link follows the Synodal construal (the NASB one: "when they maintain this, it escapes their notice").

## Author decisions confirmed that were not obvious

- **2 Pet 3:5, six tokens relinked.** This is not an over-claim. "Думающие так не знают, что …" can only come from the construal "when they maintain this, it escapes them that …". In that construal τοῦτο is the object of θέλοντας, θέλω means "maintain", and the ὅτι-clause is the subject of λανθάνει. This is a recognized reading of the same Greek (NASB, and the lexicon sense "maintain" for this verse), and no Greek variant exists (TR = N1904 here). Each link keeps its referent:
  - λανθάνει → не знают is the converse of the same predicate.
  - αὐτοὺς θέλοντας → Думающие: the same people, the experiencer becoming the subject.
  - τοῦτο → так: the scoffers' claim of 3:4 in both.
  - ἦσαν + συνεστῶσα → составлены: Synodal takes the verb and participle as one predicate of heaven and earth, and the copula-plus-participle grouping follows Heb 7:20 (`g 11 13 = были`) and Jas 1:17 (`g 8 9 = нисходит`).

  This is the Luke 24:12, 2 Cor 9:12 and 2 Cor 1:11 type: Synodal follows a standard construal of the same words. Only the `h 4` note was softened (above).
- **Heb 13:22 relinking.** же stands in the καὶ γάρ clause ("я же не много и написал"), not in the appeal, so the old `g 1 = же` was a wrong link. γάρ → же follows 1 Cor 12:14 and Rev 19:8. καί → и is the emphatic particle before the verb, and δέ `s` is right, because the appeal opens with no connective (KJV likewise renders καὶ γάρ as one "for"). τοῦ → сие follows Jas 2:14 ἡ → эта. The double `h 12` became one `h 12 = не много`, the same pattern as `h 7 = наши#0` in 1 John 2:19.
- **Jas 3:13 τὰ ἔργα → на самом деле.** Accepted. In Synodal Russian "на (самом) деле" is "in (very) deed", and its дело stands for the works. Nothing else in the Russian renders ἔργα, and nothing else in the Greek gives на самом деле. The object of showing moves to the supplied это (`t`). αὐτοῦ correctly stays `s`.
- **Heb 7:21 διά → потому что.** Accepted. διά with the genitive recast as a causal clause is registered at 2 Pet 3:6 (δι’ ὧν → потому). λέγοντος → сказано and πρός → о both follow registered Heb 1:7. по чину Мелхиседека stays `t` (KJV "after the order of Melchisedec" = TR).
- **Heb 11:20 περί → в.** Accepted on the Luke 24:12 reattachment precedent. Both texts have περὶ μελλόντων. Russian construes it with Πίστει ("faith in the future"), and в governs the same, already linked noun.
- **1 Pet 3:20 διά → от.** Accepted. The preposition is in its own slot with the same noun, "saved through water" read as "saved from water", like Matt 4:4 διά → из. No variant (KJV "saved by water").
- **Rev 3:3 πῶς → что.** Accepted. The word introduces the same indirect question after "remember". Russian reads it as the content ("what you received", which храни then keeps). This is an interrogative-to-interrogative shift, like Gal 4:9 πῶς → для чего (pack 08) and the registered 2 Cor 3:8 πῶς → ли. Both texts have πῶς (KJV "how thou hast received").
- **1 John 2:28 ἐάν → когда, with TR ὅταν noted.** Accepted. ἐάν with the subjunctive here has the recognized sense "when" (as in 3:2, John 12:32, 14:3), so TR ὅταν (KJV "when he shall appear") is a synonym, not a different meaning. This is the Luke 15:12 rule-9 case. In 3:2 both texts have ἐάν, so it is linked the same way.
- **TR reason rewrites.** All are correct:
  - 1 John 3:2 только = TR οἴδαμεν δέ (KJV "but we know").
  - Rev 18:20 `s 7` and the `g 6` note: TR οἱ ἅγιοι ἀπόστολοι (KJV "ye holy apostles and prophets"). `g 6 = святые` was already linked before this pass, and ἅγιοι is the same token in both texts, so the Rev 2:9 / Heb 6:10 type applies.
  - Rev 22:19 книге#0 and `s 20` = TR βίβλου (KJV "out of the book of life"), and и#2 = TR καὶ τῶν γεγραμμένων (KJV "and from the things which are written"). ἀπό → в#0 is linked because ἀπό is in both texts (TR ἀπὸ βίβλου), and only its noun differs (Rev 2:9, 2 Cor 7:12).
- **Other links with a sense or relation shift**, each in its own slot with no variant:
  - Heb 7:1 ἀπό → после, and Heb 9:17 ἐπί → после (KJV likewise "of force after men are dead").
  - Heb 8:8 καί → когда (KJV likewise "when I will make").
  - Heb 11:5 οὐχ ηὑρίσκετο → не стало его, the Synodal wording of LXX Gen 5:24 καὶ οὐχ ηὑρίσκετο.
  - Heb 11:13 ἀσπασάμενοι → радовались. Both texts have the participle; TR's extra πεισθέντες is not in the Russian.
  - Heb 11:18 πρός → О (KJV "Of whom").
  - Heb 12:9 ἐνετρεπόμεθα → боялись, and καί → чтобы (John 12:40).
  - Jas 2:3 ὑπό → у, and ὑποπόδιον → ног. This is a metonymy for the same low place. μου → моих was already linked to the noun.
  - Jas 2:9 ἐλεγχόμενοι → оказываетесь and ὑπό → перед, with the same referent (the law).
  - 1 John 4:9 and 4:16 ἐν ἡμῖν → к нам (KJV likewise "toward us", "hath to us").
  - 1 John 4:17 Ἐν τούτῳ → до того, ἵνα → что#0, and ἐσμεν → поступаем.
  - 1 John 5:8 οἱ → сии (KJV "these three").
  - Rev 10:6 τά → что (registered Acts 4:24 `g 25 = что`; KJV "the things that therein are").
  - Rev 10:8 ἐν → из, and Rev 18:20 ἐξ → над.
  - Rev 18:23 second ὅτι → и#3. Both texts have it (KJV "for … for").
- **Zero copulas linked to a pronoun:** Heb 11:13 εἰσιν → они, 1 John 2:5 ἐσμεν → мы, and 1 John 3:2 ἐσμεν → мы. In each, Greek has no explicit pronoun, and the Russian pronoun is the subject of exactly that clause.
- **TR words kept as `t`/`s`, all confirmed by KJV:**

  | Verse | TR reading | KJV wording |
  |---|---|---|
  | Heb 9:11 | μελλόντων | "good things to come" |
  | Heb 11:5 | αὐτοῦ | "his translation" |
  | Heb 11:32 | καί before Jephthah | "and of Jephthae" |
  | Heb 13:9 | aorist participle | "have been occupied" |
  | Jas 2:3 | καί, αὐτῷ, a second ὧδε | "And ye have respect", "say unto him", "sit here under" |
  | 1 Pet 2:5 | no εἰς | "an holy priesthood" |
  | 2 Pet 2:17 | νεφέλαι, εἰς αἰῶνα | "clouds", "for ever" |
  | 1 John 2:20 | πάντα | "ye know all things" |
  | 1 John 5:8 | the added witness clause | "And there are three that bear witness in earth" |
  | 2 John 1:12 | ἡμῶν, so ваша is neither N1904 nor TR | "our joy" |
  | 3 John 1:12 | οἴδατε | "ye know" |
  | Rev 3:3 | the first ἐπὶ σέ | "I will come on thee" |

## Unchanged verses

All 13 are right as they stand. The hinted Russian word renders another Greek word or relation, or none:

- Heb 10:1: а marks the asyndetic "а не".
- Heb 10:19: во is the preposition of входить, while εἰς governs the entry noun.
- Heb 11:31: the parenthesis has no Greek source.
- Heb 11:32: чтобы introduces the infinitive.
- 1 Pet 1:11: на#1 repeats the one εἰς.
- 2 Pet 2:7: между is the frame for the genitive, and ὑπό is the instrumental.
- 2 Pet 2:20: и#1 comes from making the participle finite.
- 2 John 1:12: но comes from making ἔχων finite.
- 3 John 1:12: О is the topic preposition for the dative.
- Jude 1:16: нечестиво и беззаконно has no source.
- Rev 1:12, 19:10: чтобы marks the purpose infinitive.
- Rev 17:6: что comes from the participle made into a clause.

The pairs the author kept inside changed verses are also right: Heb 10:29 за, Heb 12:9 мы/если/то/ли/должны, Heb 12:25 и and если, 1 John 2:19 они#1 вышли, 1 John 4:17 мы, and Rev 10:6 все#0–#2.

## Uncertain (accepted; a reasonable reviewer could choose `s`/`t`)

- Jas 3:13 τὰ ἔργα → на самом деле: it rests on reading the idiom as "in very deed".
- Rev 3:3 πῶς → что: "how" becomes "what". The registered data are split on interrogative shifts (1 Tim 3:5, Acts 4:21 and Eph 5:15 keep πῶς `s`).
- Heb 7:21 διά → потому что, 1 Pet 3:20 διά → от and Rev 10:8 ἐν → из: in each, the relation changes (ground, separation, source).
- Heb 11:20 περί → в: it depends on accepting the Russian reattachment.
- 2 Pet 3:5: it is correct for the Synodal construal, but a reader who knows only the KJV construal may be surprised. The softened note now says so.

## Follow-ups outside the scope of this pass (not edited)

- Rev 18:20 `g 2 = сем` (αὐτῇ "over her", the city). Russian "о сем" ("about this") refers to the event, not the city, so the referent changes. The link predates this pass and was not a candidate.
- Heb 12:9 `s 7` εἴχομεν: "εἴχομεν παιδευτάς" is rendered as a whole by "будучи наказываемы". A grouped `g 7 8 = будучи наказываемы` would be more exact than `s 7`, but the current reason is not wrong.
- I agree with the author's follow-ups:
  - The garbled article reason in Revelation 12 and 13.
  - A note on Rev 10:8 книжку for TR βιβλαρίδιον (KJV "little book").
  - A note on Heb 11:20 `s 1` for printed TR lacking καί (KJV "By faith Isaac blessed … concerning things to come", with no "also").
