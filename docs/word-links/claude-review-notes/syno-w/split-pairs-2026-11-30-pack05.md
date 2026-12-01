# SYNO-W split-pair pack 05 (John 6 – Acts 9), author notes (Claude)

Method: every one of the 48 verses was read against the Nestle 1904 Greek and the Russian text as given; each Greek `s` token was checked for a Russian `t` word that renders it (the scanner hints were treated as suspicions), and every other line of the verse was read for meaning.
Decisions follow `split-pairs-2026-11-20.md`: a split pair became one `g` link (with a one-sentence note where the sense shifts) unless the Russian follows a word N1904 lacks, in which case `s`/`t` stayed and the reasons now name the TR word; supplied copulas, correlatives, case prepositions and TR words stayed `s`/`t`.
The edited pack was compiled with `pack.py apply` (real `fromtext`, 18 chapters, `chapters failing: 0`); nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 |
| Verses changed | 37 (34 with new links, 3 with reason fixes only) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 38 (42 Greek tokens newly linked; 35 `t` lines removed) |
| Other fixes | 4: three reasons rewritten to name the TR word the Russian follows (John 8:48 На это = TR οὖν; John 9:9 а = TR δέ, both reasons; John 19:14 и = TR δέ) and one wrong reason corrected (John 11:32 туда, which assumed αὐτοῦ was the adverb "there") |
| Candidates left unchanged | 16: 2 TR/textual (John 9:9 а, John 19:14 и) and 14 where the Russian word does not render the Greek one (John 6:66, 8:12, 8:25 же, 8:48 что#1, 12:17, 15:5; Acts 1:16, 5:9 входят, 5:16, 8:27, 8:30, 9:32, 9:37, 9:39) |

Consistency note (outside this pack): John 2:18, 2:20, 5:19, 6:30, 7:6 and 8:57 also have `s` οὖν with `t На это`; John 6:34 here links οὖν → На это.

## Changed verses

Format: Book c:v — before → after — why.

- John 6:32 — s οὖν(1) + t же → g 1 = же — resumptive οὖν is rendered by narrative же.
- John 6:34 — s οὖν πρός(1 2) + t На это → g 1 = На это; s 2 — οὖν introducing the reply is rendered "на это", and πρός stays s as the dative Ему.
- John 6:53 — s οὖν(1) + t же → g 1 = же — as 6:32, with то left t as the correlative.
- John 6:70 — s καί ἐστιν(10 15) + t но → g 10 = но; s 15 — καί is rendered contrastively, and the copula stays s because Russian writes neither copula nor pronoun.
- John 7:30 — s οὖν(1) + t И → g 1 = И — connective split pair.
- John 7:33 — s οὖν(1) + t же → g 1 = же — connective split pair, with им left t as TR αὐτοῖς.
- John 8:25 — s ὅ τι(12 13) + t как → g 12 13 = как — the relative "what I also tell you" is rendered "как и говорю вам", while the hinted εἶ/же is no pair (же is emphatic and Ты already renders σύ).
- John 8:48 — t На это reason → names TR οὖν — Russian follows TR Ἀπεκρίθησαν οὖν, while the hinted εἶ/что#1 is no pair (что#1 repeats the complementizer).
- John 9:9 — s Οὐχί ἀλλά(7 8) + t а → pair kept, both reasons now name TR ἄλλοι δὲ ὅτι — а follows TR δέ, and N1904's correction "No, but" has no Russian counterpart.
- John 9:39 — s καί(17) + t а → g 17 = а — additive καί between the two outcomes is rendered contrastively.
- John 9:41 — s νῦν(11) + t как → g 11 = как — logical νῦν "as it is" after the unreal condition is rendered causally "как" ("since").
- John 10:4 — s καί(8) + t а → g 8 = а — connective split pair.
- John 10:39 — s καί(5) + t но → g 5 = но — connective split pair.
- John 11:10 — s ἐν(13) + t с → g 13 = с — "the light is not in him" = "нет света с ним".
- John 11:32 — s οὖν(1) + t же; s αὐτοῦ(11) + t Его#1 → g 1 = же; g 11 = Его#1; t туда reason corrected — αὐτοῦ is the fronted possessive "his (feet)" per the project's own N1904 metadata correction, not the adverb "there", so both old reasons were wrong.
- John 11:50 — s καὶ μή(12 13) + t нежели чтобы → g 12 13 = нежели; t чтобы#1 — "and not (the nation perish)" is rendered "rather than" after лучше, and the repeated чтобы stays t because ἵνα is stated once.
- John 13:29 — s γάρ(1) + t А → g 1 = А — connective split pair.
- John 15:4 — s οὐδέ(22) + t и#1 → g 22 = и#1 — "neither (you)" is rendered "так и вы", with the negation understood from the first clause.
- John 15:13 — s ἵνα(5) + t как если → g 5 = как если — epexegetic ἵνα "that someone lay down" is rendered "as when".
- John 18:16 — s πρός(4) + t за → g 4 = за — "at the door" is rendered "за дверями".
- John 19:14 — t и reason → names TR δέ — и follows TR ὥρα δὲ ὡσεὶ ἕκτη and does not render the hinted ὡς.
- Acts 2:8 — s καί(0) + t же → g 0 = же — the s reason already said the opening καί is expressed by the particle.
- Acts 2:12 — s θέλει εἶναι(10 12) + t значит → g 10 12 = значит — the idiom "what does this want to be" means "what does this mean".
- Acts 2:24 — s ὠδῖνας(6) + t узы → g 6 = узы — "pangs" is rendered "bonds", the other sense of the Hebrew חֶבְלֵי מָוֶת behind the phrase, with no textual variant.
- Acts 2:28 — s μετά(7) + t пред → g 7 = пред — "with your presence" is rendered "пред лицом Твоим".
- Acts 2:33 — s τε(7) + t и#0 → g 7 = и#0 — postpositive τε joining the two participles.
- Acts 3:16 — s διά(20) + t от; s ἡ(19) + t которая → g 20 = от; g 19 = которая — the preposition and the attributive article (as 2 Cor 12:21).
- Acts 5:9 — s ὅτι(6) + t это; s ἐπί(21) + t в → g 6 = это; g 21 = в; πόδες(15) / входят stay s/t — Τί ὅτι is rendered "что это" and "at the door" "в двери", but the noun "feet" is not rendered by the verb входят.
- Acts 5:41 — s μὲν οὖν(1 2) + t же → g 1 2 = же — as Heb 7:18 μὲν γάρ.
- Acts 7:2 — s ἐν(25) + t в#1 → g 25 = в#1 — locative ἐν with "settle" becomes directional в with the noun переселения.
- Acts 7:29 — s δέ ἐν(1 3) + t От → g 3 = От; s 1 — causal ἐν "at this word" is rendered "от сих слов", and δέ stays s.
- Acts 7:41 — s ἐν(13) + t перед → g 13 = перед — "rejoiced in the works" is rendered "веселились перед делом".
- Acts 7:45 — s ἐν(9) + t во → g 9 = во — ἐν with the taking of possession is rendered as direction after внесли.
- Acts 7:53 — s εἰς διαταγάς(4 5) + t при служении → g 4 = при; g 5 = служении — "by angelic ordinances" is rendered "при служении Ангелов", unlinked only because of the sense shift.
- Acts 8:3 — s κατά(5) + t в#0 → g 5 = в#0 — distributive "house by house" is rendered "в дома".
- Acts 8:22 — s ἀπό(2) + t в → g 2 = в — the preposition after "repent" is rendered by the в that покаяться governs, with Богу left t as TR Θεοῦ.
- Acts 8:39 — s γάρ αὐτοῦ(19 22) + t и#1 → g 19 = и#1; s 22 — γάρ is the only connective of the clause, and αὐτοῦ stays s.

## Left unchanged

- John 6:66 — "от Него" names the person left, while εἰς τὰ ὀπίσω means "backward", and both reasons already say so.
- John 8:12 — и joins сказал (λέγων made finite) and does not render οὖν, and εἰμι's person is already in Я (ἐγώ).
- John 12:17 — что makes the raising the content of the testimony, while ὅτε, printed by both N1904 and TR, is temporal.
- John 15:5 — а is supplied for the asyndetic contrast, and the hinted tokens are articles.
- Acts 1:16 — в belongs to "в Писании" (Scripture recast as the place of the prophecy), while διά is carried by the instrumental устами.
- Acts 5:16 — из is the preposition Russian needs for the partitive genitive, δέ is unexpressed and ὑπό is the instrumental духами.
- Acts 8:27 — и joins встал and пошел (participle made finite), and the opening καί is unexpressed.
- Acts 8:30 — что#0 turns the participle complement into a clause, and δέ and γε are unexpressed.
- Acts 9:32 — что introduces the Ἐγένετο + infinitive clause, and δέ is unexpressed.
- Acts 9:37 — и#0 and и#1 join participles made finite, and neither δέ is rendered.
- Acts 9:39 — и#0 opens the clause that Greek joins by the relative ὅν (already linked to его), and δέ is unexpressed.
