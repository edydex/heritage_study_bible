# BSB Revelation 17: author review (Claude)

## Scope

All 18 verses (17:1–18) reviewed from the publisher rows. No verse was kept
from an earlier review; nothing was marked KEEP. Every publisher row was
checked, including the unchanged ones. 81 publisher rows changed. About a
quarter of these changes only add a TODO token to an existing row, such as an
article + participle unit. The rest are real corrections: lone articles,
supplied words and split negatives. Final check:
`{"versesOk": 18, "problems": 0}`.

The settled Revelation choices (revelation-1 to -11) are followed: lone
articles carry only "the", "a/an" goes with its noun, article + participle
units are joined, a repeated attributive article is `s`, supplied subjects,
objects, possessives and adverbs are `t`, and negatives are split from verbs.

## Verse division 17:9 / 17:10

N1904 ends 17:9 with καὶ βασιλεῖς ἑπτά εἰσιν. BSB prints these words at the
start of 17:10 ("There are also seven kings"). The draft confirms it: the
17:9 EVIDENCE line has 4 unmatched N1904 words, the 17:10 line has 4
publisher words that are not in N1904, and the only unowned English in 17:10
was "There are also seven kings". The encoding follows Revelation 2:27–28 and
Romans 3:25–26:

- 17:9: `m 18 19 20 21 > 17:10` = "N1904 prints these words at the end of
  17:9; BSB begins 17:10 with them."
- 17:10: `g @17:9 18 = also` (with the division note), `g @17:9 19 = kings`,
  `g @17:9 20 = seven`, `g @17:9 21 = There are`.

No different reading is claimed for these words. The copula εἰσιν is real
Greek. BSB renders it as an existential "There are", so "There are" stays
with the verb (Acts 14:8, Romans 5:13). The brief suggested "They are", but
the BSB English reads "There".

17:16's EVIDENCE line says "differs" but shows 0 unmatched words on either
side. That is an order or form difference only, so no reading is claimed.
φάγονται = "will eat" is linked normally.

## Corrected publisher rows (verse: what, why)

- **Lone articles** (17:1, 2, 4, 5, 6, 7, 13, 17, 18): "of the", "to the",
  "on the", "OF THE" and a lone "of" were moved off articles. The article
  keeps "the" or is `s`, and "of"/"to"/"on" goes on the noun. Examples:
  τῆς = "the#3", πόρνης = "of + prostitute" (17:1); τῷ = "the",
  θηρίῳ = "to + beast" (17:13, 17:17). In 17:2, τὴν γῆν after κατοικοῦντες is
  a direct object. "on" goes on γῆν, as Acts 2:14 "in" + Jerusalem.
- **Article + participle joined**: 17:1 τῶν ἐχόντων = "with" and τῆς
  καθημένης = "who sits"; 17:2 and 17:8 οἱ κατοικοῦντες = "those who dwell";
  17:7 τοῦ βαστάζοντος = "that carries" and τοῦ ἔχοντος = "which has"; 17:9
  ὁ ἔχων = "with"; 17:18 ἡ ἔχουσα βασιλείαν = "that rules".
- **17:1**: ἐλάλησεν … λέγων joined as "said" (Matthew 28:18).
- **17:3**: ἀπήνεγκεν had "the angel carried me away". Now ἀπήνεγκεν =
  "carried + away", με = "me", and "the angel" is `t`. The "and" before "had"
  is `t`, because ἔχων follows γέμοντα with no καί. "a" moved from κόκκινον to
  θηρίον ("a + beast").
- **17:4**: "She" is `t`, because a participle has no person. "a" moved from
  χρυσοῦν to ποτήριον.
- **17:5**: "a" moved from μυστήριον to ὄνομα. μυστήριον = "mysterious".
- **17:6**: εἶδον had "I could see that", and γυναῖκα had "woman was". Now
  εἶδον = "I could see", "that" is `t`, and μεθύουσαν = "was drunk" (the
  auxiliary goes with the participle rendered as a finite verb). ἐθαύμασα had
  "I was utterly amazed". "utterly" now goes on the cognate θαῦμα μέγα, which
  was TODO, linked by meaning. The repeated ἐκ τοῦ αἵματος τῶν is `s`.
- **17:7**: Διὰ τί joined as "Why". "so" is `t`.
- **17:8, 17:11**: "now" is `t`, because there is no νῦν. Also in 17:8: "its"
  (supplied possessive), "they" (βλεπόντων is a participle) and "yet" are
  `t`. οὐ = "not" is split from γέγραπται = "were + written".
- **17:10**: ὁ had "and the". Now it has "the", and "and" is `t` (the Greek
  has no conjunction). οὔπω had "has not yet". Now it has "not yet", and
  ἦλθεν has "has + come". "only" is `t`. ὀλίγον = "for + a little while".
- **17:11**: ὄγδοος had "an eighth king". "king" is `t`. τῶν had "the other",
  and "other" is `t`. ἐστιν had "who belongs to". Now καί = "who" (the
  established καί → relative pattern, Luke 15:15, Acts 6:6), and ἐκ … ἐστιν
  = "belongs to". The resumptive αὐτός and the καί before it are `s`.
- **17:12**: οὔπω = "not yet", ἔλαβον = "have + received".
- **17:13**: οὗτοι had "These kings". "kings" is `t` (11:4).
- **17:14**: μετ’ had "He will be accompanied by", and πιστοί had "faithful
  ones". See the decisions below.
- **17:15**: λέγει had "the angel said". "the angel" is `t`.
- **17:16**: καί had "They". Now the καί is `s` (BSB starts a new sentence),
  and ποιήσουσιν = "They will leave". The TODO φάγονται = "will eat". The
  resumptive οὗτοι is `s`.
- **17:17**: "it" in "has put it" is `t`. γνώμην alone had "uniting". Now
  ποιῆσαι μίαν γνώμην = "uniting" as a unit, and the following καί is `s`.

## Notable decisions

- **17:14 οἱ μετ’ αὐτοῦ**: BSB recasts "those with Him" as "He will be
  accompanied by His … ones". Following Mark 1:36 (οἱ μετ’ = "companions",
  αὐτοῦ = "his"), οἱ μετ’ is one unit = "be accompanied by + ones", and
  αὐτοῦ = "He#1 + His". "will" is `t`, because the Greek clause has no verb.
- **17:17 καί = "by"**: BSB reads the second infinitive phrase as explaining
  the first. The explanatory καί is kept on "by", as in the publisher row,
  like the καί → "where/who/When" precedents. The next καί before δοῦναι is `s`.
- **17:9 ὅπου … ἐπ’ αὐτῶν**: "on which" is ἐπ’ = "on" plus ὅπου + the
  resumptive αὐτῶν joined as "which" (John 1:27 οὗ … αὐτοῦ = "whose").
- **17:3 καί = "where"** (publisher row kept, with a note). It follows the
  many καί → "where" precedents (Acts 13:14, Luke 8:5). The anarthrous
  γέμοντα keeps "that was covered with" (4:6, 9:1 "that had fallen").
- **17:8 "it was"**: kept on ἦν as the publisher had it. The "it" resumes τὸ
  θηρίον after BSB's dash, and the verb's person supports it (rule 4).
- **17:8, 17:11 οὐκ ἔστιν**: "no more" stays on οὐκ in 17:8, "not" on οὐκ in
  17:11, and "is" on ἔστιν in both.

## Doubts for the peer

- 17:14: whether "He#1" should be `t` (English subject) and only "His" stay
  on αὐτοῦ; and whether "ones" belongs on οἱ (as here) or on πιστοί (the
  publisher row).
- 17:10: "There are" on εἰσιν against the alternative "are" + `t` "There".
  The existential-"there" rule seems to fit, because BSB uses "There are"
  for a real copula.
- 17:17: καί = "by" against `s` + `t` "by".
- 17:6: θαῦμα μέγα joined as "utterly" against θαῦμα `s` (absorbed in
  "amazed") + μέγα = "utterly".
