# BSB Revelation 16: independent peer review (Claude)

Checked: 21 of 21 verses (16:1-21). There are no KEEP verses in this chapter.
Final check: `fromtext` → `{"versesOk": 21, "problems": 0}`. A `totext --all`
round trip of the peer JSON gives the same decision lines.

I checked every `g`, `s` and `t` line of every verse against the Greek and
the BSB English, against the registered Revelation chapters (1:8, 4:8, 6:10,
7:2, 8:7-12, 9:3, 9:5, 9:13, 9:20-21, 11:17, 14:10, 14:19, 15:1, 15:3,
15:7-8), 1 Corinthians 9:15, and the settled Revelation conventions. I
checked every reading claim against the `partial` records in
public/data/original-languages/bsb-word-links/revelation.json.

## Changes (3 verses)

- 16:15 βλέπωσιν. Before: "let + be exposed". After: βλέπωσιν = "be
  exposed" (passive rendering of "they see"); "let" `t` ("English supplies
  let to keep he as the subject; the Greek has only βλέπωσιν").
  Why: this "let" is not a jussive. In BSB it is a verb whose subject is
  "he" ("so that he will not go naked and [not] let his shame be
  exposed"). It means "allow", which no Greek word says. The jussive rule
  ("let" on the imperative) does not apply, and registered 1 Corinthians
  9:15 makes a supplied "let" `t`.
- 16:17 ἐκ (14). Before: ἐκ = "in" (note: ἐκ the temple is rendered in the
  temple). After: ἐκ `s` ("BSB has the voice come from the throne and
  places the throne in the temple, so ἐκ ("out of") has no English word");
  "in" `t` ("English supplies in to place the throne in the temple; the
  Greek says the voice came out of (ἐκ) the temple").
  Why: "in" here says where the throne is. ἐκ says where the voice came
  from, so the two words mean different things. A word that BSB renders
  with a word of different meaning stays `s` with the English `t`. This is
  not a split pair, because "in" does not render ἐκ. I did not join ἐκ to
  ἀπό's "from": in English "from" governs only "the throne".
- 16:21 ταλαντιαία. Before: "weighing + a hundred pounds each". After:
  "weighing + a hundred pounds"; "each" `t` ("English adds each because BSB
  makes the hail plural hailstones; the Greek has no distributive word").
  Why: "weighing" is part of the adjective's meaning ("weighing a talent"),
  and "a hundred pounds" converts the unit, which is the same meaning. But
  "each" is an added distributive adverb. It is needed only because BSB
  turns the collective χάλαζα into plural "hailstones".

No other row changed. The peer JSON differs from the author JSON only in
16:15, 16:17 and 16:21.

## Readings

- 16:6: the record has sourceWords 13, matchedSourceWords 12,
  publisherGreekWords 13: one N1904 word unmatched, with one publisher
  word in its place, and all 21 English words accounted for. The unmatched
  word is πεῖν, and "to drink" is its English. The note "Same verb, spelled
  differently in BSB's Greek text" is right, and it does not name the
  publisher's spelling.
- 16:12: 28 of 28 N1904 words matched, 29 publisher Greek words, and 29 of
  29 English words matched. Every N1904 word and every English word is
  accounted for, so the extra publisher word adds no English. Nothing is
  claimed, which is right.
- 16:18: the Greek counts are 25/25/25, so the publisher's Greek is the
  same as N1904. Only two English words ("and" before rumblings and before
  peals) had no publisher owner. Linking them to their own καί is right.
- No other verse has a `partial` record. No review-file note names the
  publisher's Greek.

## Points checked

- Bowl formula (16:2, 3, 4, 8, 10, 12, 17): it is the same in all seven
  verses. ὁ = "the", the ordinal alone = "first" … "seventh", "angel" `t`
  (the Greek never has ἄγγελος here), ἐξέχεεν = "poured out", τήν `s`,
  φιάλην = "bowl", αὐτοῦ = "his". It matches the trumpet formula (8:7
  "angel" `t` where the Greek lacks ἄγγελος). The one difference is right:
  for the trumpets "his" is `t` because ἐσάλπισεν has no possessive, while
  for the bowls the Greek has αὐτοῦ, which takes "his", and its article is
  `s` with the possessive reason (as 9:21).
- 16:5-7 titles and vocatives: Δίκαιος = "Righteous", εἶ = "are You" (the
  Ἄξιος εἶ convention). ὁ ὤν = "who is", ὁ ἦν = "was" (1:8, 4:8). ὁ Ὅσιος:
  ὁ = "O" on the article of an articular nominative of address (6:10,
  15:3). 16:7 Κύριε = "Lord": BSB has no "O" here, so none is linked. The
  articles of Θεός and Παντοκράτωρ are `s` (11:17, 15:3), and "are" `t`.
- 16:13: the three ἐκ joined = "out of" and the three στόματος = "mouths"
  are right: BSB's plural renders all three singular mouths, as 9:21 and
  16:11 render a repeated ἐκ once. The repeated articles (9, 15) `s`, καί
  (7) `s` (list with commas), "coming" `t` and "that looked" `t` (no Greek
  verb) are right. One "of" on δράκοντος is enough for the list.
- 16:14: εἰσίν = "These are" (the subject from the person ending),
  δαιμονίων = "demonic", ὅλης = "all" (moved from the earth to the kings,
  same meaning) and ἡμέρας = "on + day" are right. Lone-article rows are
  all "the" only.
- 16:18 τηλικοῦτος σεισμὸς οὕτω μέγας: see doubt 4.
- 16:21: χάλαζα = "hailstones" is not over-claimed ("hail" and
  "hailstones" mean the same thing). ὡς = "almost" (ὡς "about" with a
  measure) is a shifted rendering of the same approximation. οὐρανοῦ =
  "above" and ἡ πληγὴ αὐτῆς = "it" are right.
- Lone articles: no "of the", "to the", "on the" or "for the" sits on a
  lone article anywhere in the chapter. Each "a" goes with its noun (16:1,
  16:15, 16:17, 16:18, 16:21).
- Supplied words: "angel" ×7, "that" (16:3), "as" (16:6), "are" (16:7),
  "power" (16:8), "and" (16:9, 16:14, 16:19), "men" (16:10), "that looked"
  and "coming" (16:13), "is" and now "let" (16:15), now "in" (16:17), "was"
  (16:18) and now "each" (16:21) are all `t`.

## Answers to the author's doubts

1. 16:17 ἐκ τοῦ ναοῦ: changed (see above). 16:10 is different, so I kept
   it. There ἐκ τοῦ πόνου is causal, and "in anguish" is the usual English
   for that cause (ESV and NRSV word it the same way), so "in" renders ἐκ
   with a shift. In 16:17 "in" gives the throne's location, which is not
   the "out of" meaning of ἐκ.
2. 16:14 ποιοῦντα = "that perform", ἅ `s`, "and" `t`: keep. In English,
   "that perform signs" renders the attributive participle as a relative
   clause, the usual treatment. BSB then replaces the real relative ἅ with
   "and", which does not mean "which", so ἅ `s` and "and" `t` are right.
   Moving "that" to ἅ would also be defensible, since one English relative
   serves both verbs. But the publisher row is not wrong, so changing it
   would be a change of taste.
3. 16:13: keep (see Points checked).
4. 16:18: keep the publisher's mapping. μέγας = "great" is the exact word,
   τηλικοῦτος ("so great") = "mighty" and οὕτω = "so". The other option
   (οὕτω μέγας = "so mighty", τηλικοῦτος = "great") follows the Greek
   syntax a little more closely, but the publisher row is not wrong, and
   rule 10 says to keep it. "was" `t` and σεισμός = "the + quake" are right.
5. 16:15 "let + be exposed": changed. "let" is `t` (see above).

## Still uncertain

- 16:4 ἐγένετο = "they turned to": the Greek verb is singular ("it became
  blood"), and BSB's "they" means the rivers and springs. I kept "they" on
  the finite verb as the subject from the person ending (as 16:16
  συνήγαγεν = "they assembled"). Making it `t` would also be defensible.
- 16:20 εὑρέθησαν = "could be found": I left "could" with the verb as part
  of how the negated passive is rendered.
- 16:6 ἄξιοι = "deserve", εἰσιν = "they": kept. Joining both as "they
  deserve" would be the other option.
