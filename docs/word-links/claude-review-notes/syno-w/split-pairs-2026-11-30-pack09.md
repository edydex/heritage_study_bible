# SYNO-W split-pair pack 09 (Ephesians 4 – Hebrews 6), author notes (Claude)

Method: every one of the 48 verses was read against the Nestle 1904 Greek and the Russian text as given; each Greek `s` token was checked for a Russian `t` word that renders it (the scanner hints were treated as suspicions), and every other line of the verse was read for meaning.
Decisions follow `split-pairs-2026-11-20.md` and the peer-checked packs 01, 04 and 05: a split pair became one `g` link (with a one-sentence note where the sense shifts) unless the Russian follows a word N1904 lacks, in which case `s`/`t` stayed and the reasons name the reading; supplied copulas, correlatives, case prepositions and TR words stayed `s`/`t`; fixed units were joined.
Registered parallels were checked in `../allfull/` where a convention was involved (Eph 3:2 εἴ γε → Как; Rom 1:10 εἴ πως → чтобы; 2 Cor 6:1, Gal 2:2, Phil 2:16 εἰς κενόν joined; Rom 15:17 τὰ πρός grouped; μέν → правда/впрочем/а in eight verses).
The edited pack was compiled with `pack.py apply` (real `fromtext`, 27 chapters, `chapters failing: 0`); nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 |
| Verses changed | 38 (37 with new links, 1 with reason fixes only: Col 3:4) |
| Links added (new `g` lines for previously unlinked Greek tokens) | 45 (49 Greek tokens newly linked; 42 `t` lines removed and 1 narrowed, 1 Tim 5:13 "и#0 бывают" → "бывают") |
| Other fixes | 4: one `t` word folded into the link it belongs to (1 Thess 3:5 чтобы with μή "lest", as 2 Cor 12:6); one over-claim removed (1 Tim 3:5 ли taken out of the ἐπιμελήσεται group and given to πῶς); two pairs of reasons rewritten to name the reading the Russian follows (Col 3:4 ваша = ὑμῶν; Heb 3:16 некоторые = TR τινές) |
| Candidates left unchanged | 10 verses: 2 TR/textual (Col 3:25 А = TR δέ; 1 Tim 2:9 и#0 = TR καί) and 8 where the Russian word does not render the Greek one (Eph 4:2, Phil 1:12, 4:14, Col 2:1, 1 Thess 2:4, 4:11, Heb 1:13, 5:7). Inside changed verses, 2 more TR/textual pairs stayed `s`/`t` with corrected reasons (Col 3:4, Heb 3:16 τίνες) and 6 hinted or found pairs were judged "does not render" (Col 3:4 ὁ, ἡ/же; 1 Thess 3:5 εἰς τό/о; 2 Thess 3:11 γάρ/что; 1 Tim 1:3 ἵνα/чтобы, with ἵνα linked to и instead; Heb 2:3 εἰς/от Него, with в linked to εἰς instead; Heb 4:13 ἡμῖν/дадим). |

## Changed verses

Format: Book c:v — before → after — why.

- Eph 4:21 — s εἴ γε(0 1) + t потому что → g 0 1 = потому что, h 0 — "if indeed", a condition taken as true, is rendered causally, as Eph 3:2 links εἴ γε to Как.
- Phil 1:18 — s γάρ(1) + t Но → g 1 = Но — the γάρ of τί γάρ "what then?" is the only connective, rendered adversatively.
- Phil 2:22 — s σὺν ἐμοί(9 10) + t мне → g 10 = мне; s 9 — the pronoun is the same person, recast from fellow worker to the one served (as 1 Pet 3:7 ὑμῶν → вам).
- Phil 3:11 — s εἴ πως(0 1) + t чтобы → g 0 1 = чтобы, h 0 — the hopeful "if somehow" is rendered as purpose, as Rom 1:10 links εἴ πως to чтобы.
- Phil 3:20 — s γάρ(1) + t же → g 1 = же — γάρ rendered by же, as 1 Cor 12:14 and Rev 19:8.
- Col 2:23 — s μέν(3) + t только → g 3 = только — μέν without δέ implies "only in appearance", and только is the Russian word in its slot (μέν → правда/впрочем elsewhere).
- Col 3:4 — s ἡμῶν(6) + t ваша reasons → both now name the reading ὑμῶν — Russian follows ὑμῶν (the NA reading), which N1904 and TR lack, so the pair stays `s`/`t`; the hinted ὁ, ἡ / же is no pair.
- 1 Thess 2:16 — s εἰς τό(7 8) + t через это → g 7 8 = через это, h 7 — the result construction with the infinitive is rendered "thereby", the same link between their conduct and the filling up of sins.
- 1 Thess 3:5 — g 12 = не#1 + t чтобы; s εἰς(19) → g 12 = чтобы + не#1; g 19 20 = тщетным — μή "lest" = чтобы … не (2 Cor 12:6); εἰς κενόν is joined as in every other SYNO-W verse; the hinted εἰς τό / о is no pair.
- 1 Thess 3:8 — s ἐάν(3) + t когда → g 3 = когда — the conditional connective is rendered temporally.
- 2 Thess 2:2 — s μηδέ(9) + t и → g 9 = и — "nor" under the initial negative is rendered и, as ἤ → и under negation (2 Cor 9:7, Gal 3:15).
- 2 Thess 3:11 — s γάρ(1) + t Но → g 1 = Но — the only connective, rendered adversatively (TR also γάρ); что stays t as the complementizer.
- 2 Thess 3:12 — s μετά(11) + t в → g 11 = в — "with quietness" = "в безмолвии", a manner phrase in both.
- 2 Thess 3:14 — s διά(8), τῆς(9) + t в сем; s ἐντραπῇ(17) + t устыдить его → g 8 = в; g 9 = сем; g 17 = устыдить + его — "through this letter" = "в сем послании"; the main verb of the purpose clause was unlinked only because Russian makes it causative.
- 2 Thess 3:15 — s καί(0) + t Но → g 0 = Но — additive καί rendered contrastively (TR also καί).
- 1 Tim 1:3 — s ἵνα(9) + t и → g 9 = и — purpose rendered by coordination, as Luke 20:14; чтобы stays t because it introduces the content of the charge (μὴ ἑτεροδιδασκαλεῖν).
- 1 Tim 2:15 — s μείνωσιν(6) + t пребудет → g 6 = пребудет — the verb of the condition, with plural "they" made singular "she" (no Greek variant).
- 1 Tim 3:2 — s οὖν(1) + t Но → g 1 = Но — the only connective; inferential οὖν rendered adversatively (TR also οὖν).
- 1 Tim 3:5 — s εἰ δέ(0 1) + t ибо; s πῶς(9); g 12 = будет ли пещись → g 1 = ибо; g 9 = ли; g 12 = будет + пещись; s 0 — δέ opening the parenthesis = "for"; the s reason already said ли renders the question of πῶς, so ли leaves the verb group; εἰ is absorbed in кто … тот.
- 1 Tim 5:13 — s δέ(10) + t и#0 бывают → g 10 = и#0; t бывают — οὐ μόνον δέ "and not only" = "и … не только"; the supplied copula stays t.
- 1 Tim 6:21 — s περί(3) + t от → g 3 = от — "missed the mark concerning the faith" = "уклонились от веры"; ὑμῶν/тобою and Аминь stay as TR σοῦ and ἀμήν.
- 2 Tim 1:10 — s μέν δέ(12 16) + t и#0 → g 16 = и#0; s 12 — δέ answering μέν joins the two participles and is rendered и.
- 2 Tim 2:18 — s περί(1) + t от → g 1 = от — as 1 Tim 6:21, with the same verb ἀστοχέω.
- 2 Tim 2:26 — s καί(0), ἀνανήψωσιν(1), ἐζωγρημένοι ὑπ’ αὐτοῦ(7 8 9) + t чтобы они, освободились, который уловил их → g 0 = чтобы; g 1 = они + освободились; g 7 = уловил + их; g 9 = который; s 8 — καί → чтобы as John 12:40; the main verb is rendered with a sense shift, and the passive with agent becomes active as in 1 Thess 2:4.
- 2 Tim 3:15 — s καὶ ὅτι(0 1) + t Притом же → g 0 = Притом же; s 1 — additive καί = "moreover"; ὅτι has no word because Russian makes the clause independent.
- 2 Tim 4:8 — s δέ(21) + t и#0 → g 21 = и#0 — as 1 Tim 5:13; а stays t (λοιπόν = теперь).
- Heb 2:3 — s εἰς(16) + t в → g 16 = в — "to us" = "в нас"; ὑπό stays s (instrumental слышавшими) and от Него is a Russian addition.
- Heb 2:8 — s γάρ(8) + t же#0 → g 8 = же#0 — γάρ rendered by же (TR also γάρ).
- Heb 3:6 — s ἐπί(4) + t в → g 4 = в — the preposition of the house phrase, "over" rendered "in" to match Moses "in" the house in 3:5, no variant.
- Heb 3:11 — s ὡς(0) + t Посему → g 0 = Посему — consecutive ὡς "so (I swore)", the LXX rendering of אֲשֶׁר, is rendered "therefore" (in 4:3 the same ὡς has no Russian word and stays s).
- Heb 3:16 — s οὐ(5) + t не; s διά(11) + t с; s τίνες(0) + t некоторые reasons → g 5 = не; g 11 = с; both reasons name TR τινές — οὐ is the same word in both texts (ἀλλ’ → но was already linked), and Russian follows the TR punctuation; τίνες vs TR τινές is a different word, so that pair stays.
- Heb 4:6 — s καί(7) + t а → g 7 = а — additive καί rendered contrastively (TR also καί).
- Heb 4:7 — s ἐν(5) + t чрез → g 5 = чрез — instrumental ἐν Δαυείδ "in David" = "through David".
- Heb 4:13 — s ἐνώπιον(5) + t от → g 5 = от — "unseen before him" = "hidden from Him", as Luke 18:34 ἀπό → для.
- Heb 5:1 — s τά πρός(9 10) + t на служение → g 9 10 = на служение — "in the things relating to God" = "for the service of God", grouped as Rom 15:17 groups τὰ πρός.
- Heb 5:11 — s καί(6) + t но → g 6 = но — καί joining the two predicates rendered contrastively.
- Heb 5:12 — s διά(5) + t судя по; s γεγόνατε(24) + t вас#1 → g 5 = судя по; g 24 = вас#1 — "because of the time" = "judging by the time"; the copulative perfect survives only in вас, as zero copulas link to their pronoun (Heb 5:13); а stays t as TR καί.
- Heb 6:18 — s διά(1) + t в#0 → g 1 = в#0 — "through two things" = "in two things", as 1 Thess 4:14 διά → в.

## Left unchanged

- Eph 4:2 — и#1 coordinates the third noun under the single со, while the repeated μετά is a preposition with no Russian counterpart.
- Phil 1:12 — чтобы turns the infinitive γινώσκειν into a finite clause, and δέ is unexpressed.
- Phil 4:14 — в is the preposition Russian needs for the bare dative τῇ θλίψει, and the article is unexpressed.
- Col 2:1 — чтобы turns the infinitive εἰδέναι into a finite clause, and γάρ is unexpressed.
- Col 3:25 — А follows TR ὁ δὲ ἀδικῶν (KJV "But he that doeth wrong"), and N1904 explanatory γάρ does not mean "but"; both reasons already say so.
- 1 Thess 2:4 — и is the focus particle of "так мы и говорим", while ὡς before ἀνθρώποις is unexpressed.
- 1 Thess 4:11 — "о том, чтобы" is the Russian complement frame of стараться, while καί(3) between the infinitives became a comma.
- 1 Tim 2:9 — и#0 follows TR Ὡσαύτως καὶ τὰς γυναῖκας (KJV "In like manner also"), and the joiners καί/ἤ are rendered by the repeated не, as the reason says.
- Heb 1:13 — из is the preposition Russian needs for the partitive genitive, and πρός is carried by the dative Кому.
- Heb 5:7 — со repeats μετά before the second noun, and πρός is carried by the dative могущему.

## Pairs kept inside changed verses

- Heb 4:13 — `s 17` ἡμῖν + `t дадим` stay: дадим "we will give" supplies a verb for the verbless πρὸς ὃν ἡμῖν ὁ λόγος, so linking it to ἡμῖν would claim "give" for a pronoun.
- Heb 2:3 — `s 13` ὑπό stays (agent in the instrumental слышавшими), and `t от Него` is a Russian addition.
- 1 Tim 3:5 — `t тот` stays as the correlative of кто, and `t о` as the case preposition.

## Notes on base text

- Heb 5:1 — the source omits "дары" (δῶρά τε stays `s`), as the existing reason already records.
