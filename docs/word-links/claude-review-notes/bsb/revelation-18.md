# BSB Revelation 18: author review (Claude)

Verses reviewed: all 24 (18:1-24). There are no KEEP blocks in this chapter.
Final check: `fromtext` → `{"versesOk": 24, "problems": 0}`.

107 of the 500 publisher `g` rows changed, in 21 verses. Some of these are
rows joined into one unit (article + participle, οὐ μή). 18:1, 18:5 and
18:13 keep every publisher row; only their TODO tokens are resolved. I
checked the unchanged rows too. After the review:
- no "of the"/"to the"/"from" sits on a lone article (18:3 ×4, 18:9 ×2,
  18:10 ×2, 18:11, 18:15, 18:16, 18:17, 18:18 ×2, 18:19, 18:23 moved);
- no supplied copula, subject, object, possessive or noun sits on a Greek
  word (18:6 "to others", "her", "portion"; 18:8 "is"; 18:11 "there is";
  18:14 "they will say"; 18:15 "their"; 18:17 "their"; 18:18 "was ever";
  18:20 "His"; 18:21 "it");
- no person word sits on a participle (18:10 ἑστηκότες, 18:15 κλαίοντες,
  18:18 λέγοντες, 18:19 κλαίοντες: "they"/"They" `t`);
- every article + participle unit is joined (18:8 ὁ κρίνας, 18:9 οἱ …
  πορνεύσαντες, 18:16 ἡ περιβεβλημένη, 18:19 οἱ ἔχοντες, 18:24 τῶν
  ἐσφαγμένων);
- negatives are split off verbs: οὐ μή = "never" and the verb keeps
  "will" (18:7, 18:21, 18:22, 18:23 ×2), 18:4 μή = "not".

Readings: only 18:2 and 18:23 show a word difference in EVIDENCE. 18:13,
18:15 and 18:20 say "differs" with 0/0 Greek words (the difference is on the
English side of the publisher table), so no reading is claimed there.
- 18:23 φαρμακίᾳ = "sorcery", noted "Same word, spelled differently in
  BSB's Greek text" (probably φαρμακείᾳ; the `partial` record shows 37 of 38
  N1904 words matched and φαρμακίᾳ is the only unpaired one).
- 18:2: see the decisions below.

Conventions followed (Revelation conventions file and registered chapters):
- ἐν ἰσχυρᾷ φωνῇ: ἐν = "in", φωνῇ = "a + voice", ἰσχυρᾷ = "mighty" (18:2).
- Μετὰ ταῦτα = "After" + "this" (18:1, as 4:1).
- διὰ τοῦτο joined = "Therefore" (18:8, as 7:15).
- Κύριος ὁ Θεός: ὁ = "the" with the 1:8 note (18:8).
- Partitive ἐκ with πίνω is `s` (18:3, as 14:8).
- εἷς as an indefinite article = "a" (18:21, as 8:13 ἑνός = "an").
- A true vocative carries "O" (18:20 οὐρανέ = "O#0 heaven"); an articular
  nominative of address carries "O" on its article (18:20 οἱ ἅγιοι: οἱ =
  "O#1", as 15:3 ὁ Βασιλεύς), and the following articles of the list are `s`.
- "λέγων/λέγοντες" with only a colon in BSB is `s` (18:2, 18:19, as 15:3).
- μιᾷ ὥρᾳ: μιᾷ = "a single" (registered "a single" precedents, e.g.
  Matthew 5:18, Luke 16:17), "in" on the time noun ὥρᾳ (18:10, 18:17,
  18:19).
- Ἔπεσεν ἔπεσεν: "Fallen" + "fallen is" (18:2, as 14:8).

## Publisher rows corrected

Prepositions moved off lone articles onto the noun:
- 18:3 τοῦ (4) "of the" → "the#2", θυμοῦ = "of#0 + passion"; τῆς (6) "of"
  → `s`, πορνείας = "of#1 + immorality"; τῆς (16, 24) "of the" → "the",
  γῆς = "of + earth" (×2); τοῦ (29) "of" → `s`, στρήνους = "of#4 + luxury".
- 18:9 τῆς (8) "of the" → "the#1", γῆς = "of#0 + earth"; τῆς (20) "from" →
  "the#4", πυρώσεως = "from + fire that consumes".
- 18:10 τοῦ (6) "of" → `s`, βασανισμοῦ = "of#0 + torment"; ἡ (12) "to the"
  → "the#0", πόλις = "to + city#0".
- 18:11 τῆς "of the" → "the#1", γῆς = "of + earth".
- 18:15 τοῦ "of" → `s`, βασανισμοῦ = "of + torment".
- 18:16 ἡ (3) "to the" → "the", πόλις = "to + city".
- 18:17 τήν "from the" → "the", θάλασσαν = "from + sea".
- 18:18 τόν "of the" → "the#1" ("of" joins "at the sight of" on
  βλέποντες); τῆς "from" → "the#2", πυρώσεως = "from + fire that consumes".
- 18:19 ἡ (15) "to the" → "the#0", πόλις = "to + city".
- 18:23 τῆς (27) "of the" → "the#2", γῆς = "of#2 + earth".

Supplied words moved off Greek words (`t`):
- 18:6 ἀπέδωκεν "has done to others" → "has done", "to others" `t`;
  διπλώσατε "pay her back" → "pay + back", "her" `t`; διπλοῦν "a double
  portion" → "a double", "portion" `t` (supplied noun).
- 18:8 ἰσχυρός "mighty is the" → "mighty"; "is" `t`; "the" goes to ὁ (21).
- 18:11 ὅτι "because there is" → "because"; "there is" `t`.
- 18:14 καί "And they will say" → "And"; "they will say" `t` (BSB's speech
  frame; the Greek has no verb of saying).
- 18:15 τούτων "who sold these things" → "these things"; "who sold" `t`.
- 18:18 Τίς "What city was ever" → "What city" (feminine τίς rendered by
  its referent, as 11:11); "was ever" `t`. καπνόν "smoke rising" →
  "smoke", "rising" `t` (also 18:9).
- 18:20 κρίμα "His judgment" → "judgment"; "His" `t`.
- 18:21 ἔβαλεν "cast it" → "cast#0"; "it" `t`.

Person off participles: 18:10 ἑστηκότες "they will stand" → "will stand";
18:15 κλαίοντες "They will weep" → "will#1 weep"; 18:18 λέγοντες "they will
exclaim" → "will exclaim"; 18:19 κλαίοντες "as they weep" → "as + weep".
18:10 λέγοντες "and cry out" → "cry out", "and" `t` (no καί).

Negatives and connectives:
- 18:4 συνκοινωνήσητε "you will not share" → "you will + share in", μή (15)
  = "not"; ταῖς "in" → `s`.
- 18:7 οὐ "will never" + ἴδω "see" → οὐ μή = "never", ἴδω = "will + see".
- 18:14 εὑρήσουσιν "never to be seen" → "to be seen", οὐ μή = "never",
  οὐκέτι = "again", αὐτά `s`.
- 18:21 εὑρεθῇ "never to be seen" → "to be seen", οὐ μή = "never".
- 18:22 ἀκουσθῇ "will never ring out" → "will + ring out", οὐ μή =
  "never"; καί "Nor will" → καί + οὐ μή = "Nor", εὑρεθῇ = "will + be
  found"; καί "nor" → καί + οὐ μή = "nor".
- 18:23 φάνῃ "will never shine" and ἀκουσθῇ "will never call out" → οὐ μή =
  "never", verb = "will + shine" / "will + call out".
- 18:9 ἐπ’ "at" → `s` with αὐτήν (BSB leaves "over her" unrendered);
  ὅταν βλέπωσιν joined = "at the sight of" (βλέπωσιν had "the sight of",
  ὅταν was a TODO).
- 18:10, 18:17 ὅτι "For in" → "For"; "in" on ὥρᾳ. 18:19 μιᾷ "in a single"
  → "a single", "in" on ὥρᾳ.

Other:
- 18:2 ἰσχυρᾷ "a mighty" → "mighty" ("a" to φωνῇ); παντός (17) "for
  every" → "every", πνεύματος = "for#1 + spirit" ("for" renders the
  genitive, as δαιμονίων = "for demons"); μεμισημένου "detestable" → `s`
  (reading, below).
- 18:6 κατά "for what" → "for", ἔργα = "what + has done"; τῷ "her own" →
  `s`, ᾧ ἐκέρασεν = "her own" (decision below).
- 18:12 καί (9) "of" → `s`, βυσσίνου = "of#1 fine linen"; πᾶν (18) "of
  all kinds" → "all kinds of", ξύλον = "of#2 + wood#0", θύϊνον "of citron"
  → "citron".
- 18:14 σου "of your" → "your#0", ἐπιθυμίας = "of + desire"; τά (13)
  "your" → `s`, ἀπὸ σοῦ = "your#1" (decision below).
- 18:15 the article + participle οἱ πλουτήσαντες (a TODO) = "grew +
  wealth", with "and#0" and "their" `t`.
- 18:17 ὁ "passenger" → ὁ ἐπὶ τόπον πλέων joined = "passenger"; the second
  πᾶς `s` (BSB's one "Every" covers the three nouns); ἐργάζονται "make their
  living" → "make + living", "their" `t`.
- 18:18 τῇ (13) "this" → `s`; the first τῇ (11) = "this".
- 18:21 μέγαν "a great" → "great", μύλινον = "a#2 + millstone"; Οὕτως
  "With such" → "such", ὁρμήματι = "With + violence".
- 18:22 πάσης "of any" → "any#1", τέχνης = "of#2 + trade".

## Notable decisions

- 18:2 reading. The `partial` record has 27 N1904 words, 25 matched, and 32
  publisher words. That fits BSB's Greek having the extra clause about a
  beast (probably καὶ φυλακὴ παντὸς θηρίου ἀκαθάρτου before καὶ
  μεμισημένου): the two N1904 words left unpaired (ἀκαθάρτου 24, καί 25) are
  only ambiguous in the alignment, not missing. So: φυλακή (16) = "a#2
  haunt", παντός = "every#0"/"every#1", ἀκαθάρτου (19, 24) =
  "unclean#0"/"unclean#1", ὀρνέου = "bird"; the second φυλακή (21) `s` (BSB
  states "a haunt" once for the list); καί (20) `s` (commas). καὶ
  μεμισημένου (25 26) `s`: "BSB follows a reading with extra words here, in
  which καὶ μεμισημένου ("and hated") describes a beast rather than the
  bird." "and every detestable beast" `t`: "BSB follows a reading with extra
  words here." The word behind "detestable" is the same lexeme, but in BSB's
  text it describes the beast N1904 lacks, while N1904 has it describing the
  bird, so linking it would show the reader a "hated beast" N1904 does not
  have.
- 18:6 "in her own cup": BSB compresses "in the cup which she mixed" into
  "her own cup". The possessive idea comes from the relative clause, so ᾧ
  ἐκέρασεν = "her own" (noted) and τῷ is `s`. The publisher had τῷ = "her
  own", which makes an article carry "own".
- 18:14 "all your luxury and splendor have vanished": BSB turns "perished
  from you" (ἀπώλετο ἀπὸ σοῦ) into "your … have vanished". ἀπὸ σοῦ = "your#1"
  (noted); the article τά (13) is `s`. Leaving ἀπὸ σοῦ `s` while the
  article carried "your" would be a split pair.
- 18:22 "Nor will …" / "nor …": these two οὐ μή clauses have no "never" in
  BSB; the negative is in "Nor". καί + οὐ μή are joined = "Nor"/"nor"
  (noted); the verbs keep "will + be found" and "be heard". The other four
  οὐ μή clauses (18:21, 18:22 first, 18:23 ×2) are οὐ μή = "never", ἔτι =
  "again", verb = "will + …" (18:21 "to be seen", BSB has no "will" there).
- 18:12 "every article of ivory, precious wood, …": BSB merges the two πᾶν
  σκεῦος lists. The second καὶ πᾶν σκεῦος ἐκ (25-28) is one `s` group;
  ἐλεφάντινον keeps "of ivory". The accusative items (πᾶν ξύλον …) still
  take BSB's "of", placed on the head noun ξύλον.
- 18:9 κόψονται ἐπ’ αὐτήν: BSB "wail at the sight of …" does not render ἐπ’
  αὐτήν; the publisher's "at" belongs to ὅταν βλέπωσιν.
- 18:13 σωμάτων = "of#3 slaves" (noted "bodies").
- 18:4 ὁ λαός μου: ὁ `s` (address, no "O" in BSB); the second ἵνα μή (25 26)
  `s` ("BSB does not repeat so that … not; its not … or also covers this
  second ἵνα μή"), καί = "or".
- "Woe, woe to the great city" (18:10, 18:16, 18:19): ἡ = "the", πόλις =
  "to + city" (noted: the noun after οὐαί names the one the woe is for),
  following 8:13, where "to" sits on the accusative after οὐαί. The repeated
  attributive article is `s`. BSB has no "O" here.

## Doubts for the peer

- 18:2 μεμισημένου: `s` + "detestable" `t` (as the coordinator brief
  directs). The alternative is μεμισημένου = "detestable" with a note that
  N1904 applies it to the bird; I judged that misleading.
- 18:10/16/19 "to" on the nominative πόλις. 8:13 has an accusative; the
  14:11 peer note argued that a nominative does not carry "for". If the peer
  reads ἡ πόλις here as a vocative-type address, "to" could be `t` instead.
- 18:6 ᾧ ἐκέρασεν = "her own" and 18:14 ἀπὸ σοῦ = "your": both link a Greek
  phrase to BSB's possessive recasting rather than leaving it `s`.
- 18:15 "who sold" `t` and 18:9/18:18 "rising" `t`: supplied English verbs
  expanding a genitive. The publisher had them on τούτων / καπνόν.
- 18:17 ὁ ἐπὶ τόπον πλέων (4 tokens) joined = "passenger".
- 18:12 ξύλον = "of#2 + wood#0": "of" placed on the head noun of an
  accusative item (the publisher had it on πᾶν).

2026-12-08, December 2026 audit (BSB-1, README rule 7, words understood again): 18:18 "city" in "What city" now links to πόλει, understood with τίς; it was `t`.
