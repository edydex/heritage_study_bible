# BSB Revelation 14: author review (Claude)

Verses reviewed: all 20 (14:1-20). No KEEP blocks in this chapter. Final
check: `fromtext` → `{"versesOk": 20, "problems": 0}`. A `totext --all`
roundtrip of the output matches the reviewed text line for line.

108 of the 481 publisher `g` rows changed. Only 14:5 keeps every publisher
row. About a quarter of the changes are joins: a TODO token added to a
publisher row (numbers, εἰ μή, ὅπου ἄν, ἐν μεσουρανήματι, εἰς αἰῶνας, and
article + participle units). I checked the unchanged rows too. After the
review no "of the", "to the" or "from the" sits on a lone article. No
supplied copula, object, possessive or "that" sits on a Greek word. No
person word sits on a participle. Every "a" sits with its noun, not with
an adjective.

Readings: EVIDENCE shows publisher Greek = N1904 in every verse except
14:3 and 14:13. 14:18-20 are N1904 word for word, so no reading is claimed
there.
- 14:3: the publisher's Greek has one extra word (probably ὡς, "as it
  were", before ᾠδήν). BSB does not render it ("they sang a new song").
  All N1904 tokens and all English words are matched, so nothing is
  claimed.
- 14:13: one N1904 word is unmatched and two publisher words are extra.
  This is probably ἀπάρτι, written as two words in the publisher's Greek.
  The meaning is the same, so ἀπάρτι = "from#1 this moment on". The note
  is "Same expression, spelled differently in BSB's Greek text."
There are no cross-verse links.

Conventions followed (Revelation 1-7, 10 and the brief):
- Καὶ εἶδον, καὶ ἰδού (14:1, 14:14): εἶδον = "I looked", ἰδού = "saw".
- ἑκατὸν τεσσεράκοντα τέσσαρες χιλιάδες joined = "144,000" (14:1, 14:3, as
  7:4). χιλίων ἑξακοσίων joined = "1,600" (14:20).
- φωνῇ μεγάλῃ: with ἐν (14:7, 14:9, 14:15), "in" on ἐν, φωνῇ = "a + voice",
  μεγάλῃ = "loud". Without ἐν (14:18), φωνῇ = "in a + voice".
- εἰς αἰῶνας = "forever", αἰώνων = "and#0 ever" (14:11).
- ὅμοιον υἱὸν ἀνθρώπου (14:14) as 1:13: ὅμοιον = "like", υἱόν = "the#1 Son",
  ἀνθρώπου = "of Man", "was One" `t`.
- Article + participle titles joined: τῷ ποιήσαντι = "the#1 One who made"
  (14:7), τῷ καθημένῳ = "to#0 the One seated" (14:15), ὁ καθήμενος = "the#0
  One seated" (14:16).
- Μακάριοι = "Blessed", "are" `t` (14:13, as 1:3).
- "Here is a call for" (14:12): ἐστίν = "is", "a call for" `t`. This
  matches the Revelation 13 drafts for 13:10 and 13:18.
- ἐνώπιον = "in#1 the presence of" (14:10). The repeated ἐνώπιον is linked
  to "of#3" ("and of the Lamb").
- Partitive ἐκ with πίνω/ποτίζω (14:8, 14:10) is `s`. BSB makes "the wine"
  the direct object.
- Repeated attributive articles are `s`: 14:18 τὸ ὀξύ (twice), 14:19 τὸν
  μέγαν. The noun's own article carries "the".

## Publisher rows corrected

Lone articles carrying a case word or preposition (the article now gets
"the" or `s`, and the word goes on the noun):
- 14:4 τῷ (27) "to#1 the" → "the#2", with Ἀρνίῳ = "to#1 + Lamb#1".
- 14:7 τῆς "of#0" → `s`, with κρίσεως = "of#0 + judgment".
- 14:8 τοῦ (15) "of#0 the" → "the#3", with θυμοῦ = "of#0 + passion". τῆς
  "of#1" → `s`, with πορνείας = "of#1 + immorality".
- 14:10 τῆς "of#1" → `s`, with ὀργῆς = "of#1 + wrath". τοῦ (30) "of#3 the"
  → "the#4". The "of#3" goes to the second ἐνώπιον, which was TODO.
- 14:11 τοῦ (3) "of#0" → `s`, with βασανισμοῦ = "of#0 + torment".
- 14:12 τῶν "of#0 the" → "the#1", with ἁγίων = "of#0 + saints".
- 14:15 τῆς (31) "of#1 the" → "the#5", with γῆς = "of#1 + earth".
- 14:18 τῆς (34) "from#1 the" → "the#5", with ἀμπέλου = "from#1 + vine"
  (noted). τῆς (36) "of#1 the" → "the#6", with γῆς = "of#1 + earth".
- 14:19 τῆς "of#0 the" → "the#3", with γῆς = "of#0 + earth#1".
- 14:20 τῶν (16) "of#0 the" → "the#4", with ἵππων = "of#0 + horses".

Genitive "of" moved from the wrong word to its genitive noun:
- 14:2 πολλῶν "of#0 many" → "many", with ὑδάτων = "of#0 + waters".
- 14:10 Θεοῦ "of#0 God’s" → "God’s", with θυμοῦ = "of#0 + anger".
  14:19 is the same: Θεοῦ → "God’s", θυμοῦ = "of#1 + wrath".
- 14:11 αὐτοῦ (33) "of#1 its" → "its#1", with ὀνόματος = "of#1 + name".

"a/the" moved from an adjective to its noun:
- 14:3 καινήν "a new" → "new", ᾠδήν = "a + song#0".
- 14:6 αἰώνιον "the#0 eternal" → "eternal", εὐαγγέλιον = "the#0 + gospel".
- 14:7, 14:9, 14:15 μεγάλῃ "a loud" → "loud", φωνῇ = "a + voice". 14:18
  μεγάλῃ "in a loud" → "loud", φωνῇ = "in a + voice".
- 14:2 μεγάλης "the#1 loud" → "loud" (noted: it describes the thunder in
  the Greek), φωνήν (12) = "the#1 + rumbling".
- 14:10 ἁγίων "the#3 holy" → "holy", ἀγγέλων = "the#3 + angels".
- 14:14 λευκή, χρυσοῦν, ὀξύ "a white/a golden/a sharp" → adjective only.
  The nouns get "a#0 + cloud#0", "a#1 + crown", "a#2 + sickle". The same in
  14:17: δρέπανον = "a + sickle", ὀξύ = "sharp".
- 14:8 ἄλλος "a" → `s`, ἄγγελος = "a + angel". 14:9 τρίτος "a#0 third" →
  "third", ἄγγελος = "a#0 + angel", and ἄλλος (TODO) `s`.

Supplied words moved off Greek words (`t`):
- 14:2 "was" off ὡς (20). This is a supplied copula.
- 14:7 "And he" off the participle λέγων, which is now "said".
- 14:9 "its#1" off χάραγμα. This is a supplied possessive.
- 14:11 "for#1" off εἰ. εἴ τις = "anyone who" (joined).
- 14:12 "a call for" off ἐστίν.
- 14:13 "me" off λεγούσης. "are" off Μακάριοι.
- 14:14 "was One" off ὅμοιον.
- 14:17 "and" off καί. καί = "too", αὐτός = "he", as in 14:10.
- 14:19 "them" off ἔβαλεν, which is now "he threw".
- 14:20 "that" and "rose" off ἐξῆλθεν/ἄχρι. ἐξῆλθεν = "flowed", ἄχρι =
  "as#0 high as".

Other over-claims and wrong owners:
- 14:4 ἐμολύνθησαν "have#0 not been defiled" → "have#0 + been#0 defiled",
  with οὐκ (TODO) = "not".
- 14:8 ἥ "who has made" → "who". πεπότικεν "drink" → "has made + drink"
  (noted). The relative does not carry the verb.
- 14:9 τήν (28) "his#1" → `s`. αὐτοῦ (30), which was TODO, = "his#1".
- 14:19 τόν (25) "the#4" → `s`. The noun's article τήν (19), which was
  TODO, = "the#4".

Joins with TODO tokens (the publisher English is unchanged): 14:1, 14:3
"144,000"; 14:3 εἰ μή = "except", οἱ ἠγορασμένοι = "who had been
redeemed"; 14:4 οἱ ἀκολουθοῦντες = "follow", ὅπου ἄν = "wherever"; 14:6
ἐν μεσουρανήματι = "overhead" (as the Revelation 8:13 draft), τοὺς
καθημένους = "those who dwell"; 14:10 τοῦ κεκερασμένου = "poured"; 14:11
εἰς αἰῶνας = "forever", οἱ προσκυνοῦντες = "for#0 those who worship";
14:12 οἱ τηροῦντες = "who keep"; 14:13 οἱ … ἀποθνῄσκοντες = "those who
die"; 14:18 ὁ ἔχων = "with#0", τῷ ἔχοντι = "to the angel with"; 14:20
"1,600".

## Notable decisions

- 14:18 τῷ ἔχοντι = "to the angel with" (joined, noted). BSB names the
  referent of the substantival participle. I kept "angel#1" in the unit,
  as John 5:10 τῷ τεθεραπευμένῳ = "to the man who had been healed", and
  as the 11:11 convention links a referent BSB gives for a pronoun. The
  publisher row already put "angel" on τῷ.
- 14:8 and 14:9 ἄλλος ἄγγελος δεύτερος/τρίτος, "a second/third angel":
  ἄλλος is `s`. The "a" goes with ἄγγελος, and BSB's ordinal carries the
  "another" sense. The publisher row had ἄλλος = "a" in 14:8 and left it
  TODO in 14:9.
- 14:11: BSB's wording is "there is no rest for those who". Here
  ἀνάπαυσιν has its own English noun, so the 4:8 join is not used: οὐκ =
  "no", ἔχουσιν = "there is", ἀνάπαυσιν = "rest". The "for#0" goes with
  the subject phrase οἱ προσκυνοῦντες as its case word. The repeated
  "for#1" is `t`, because the Greek turns there to a conditional (εἴ
  τις).
- 14:8 "fallen is" kept on the second ἔπεσεν (noted). The "is" is BSB's
  stative rendering of the verb, not a copula supplied where there is no
  verb.
- 14:4 οἱ ἀκολουθοῦντες: BSB turns "these are the ones following" into
  "They follow". The article and participle are joined on "follow". "They"
  stays on οὗτοι, and there is no supplied "are".
- 14:13: ἵνα is `s` (BSB: "they will rest", a plain statement). μετ’ is `s`
  ("follow them"). Γράψον = "to write" (reported speech, noted).
- 14:20 ἀπό = "for a distance of" (publisher row kept, noted). This is
  BDAG's sense of ἀπό with a measure. The "of" is part of that idiom, not
  a genitive "of" on the number.
- 14:2: the second ὡς (11) is `s`, because BSB does not repeat "like".
  The relative ἥν is `s`, as 4:1. ἐν before ταῖς κιθάραις is `s`
  ("strumming their harps").

## Doubts for the peer

- 14:20 "rose" `t`. One could instead keep the publisher's "rose as high
  as" whole on ἄχρι. I followed the rule that a supplied verb with no
  Greek word behind it is `t` ("looked", "what sounded").
- 14:18 "angel#1" inside the τῷ ἔχοντι unit, against `t` as an added
  identifying noun. The publisher row and the John 5:10 precedent favour
  the link.
- 14:8/14:9 ἄλλος `s`, against joining it with the ordinal ("second",
  "third").
- 14:11 "for#0" on οἱ προσκυνοῦντες, against putting it on ἔχουσιν
  ("there is + for#0").
- 14:17 ἐξῆλθεν = "came" and ἐκ = "out of" (publisher kept), while 14:15
  has ἐξῆλθεν = "came out" and ἐκ = "of#0" (publisher kept). Both are
  defensible, so I did not harmonise them for style.
- 14:18 Καί = "Still" (publisher kept, noted). BSB's "Still another" does
  the work of the opening connective.
- The coordinator expected the reading difference around 14:18-20.
  EVIDENCE shows it in 14:3 and 14:13 instead, and I followed EVIDENCE.
