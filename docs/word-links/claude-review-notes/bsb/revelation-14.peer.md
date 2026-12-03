# BSB Revelation 14: independent peer review (Claude)

Checked: 20 of 20 verses (14:1-20). This chapter has no KEEP blocks.
Final check: `fromtext` → `{"versesOk": 20, "problems": 0}`. A `totext --all`
roundtrip of the final file matches the peer text line for line.

I started from the author's final file and exported every verse with
`totext --all`. I checked every `g`, `s` and `t` line against the Greek, the
BSB English and the publisher record. I checked the choices against the
registered Revelation 1-11 files, the shared Revelation choices, and the
registered precedents named below. No lone article carries "of", "to",
"in" or "from", and none carries a copula. Every "a"/"an" and every "the"
without a Greek article goes with its noun. No person word sits on a
participle. Every supplied copula, object, possessive and "that" is `t`. A
JSON comparison with the author's file shows that only 14:4 and 14:11
differ. Every other verse is identical.

## Changes

- 14:4 οἵ (2): "the#0 ones who" → "who", with "the#0 ones" `t` ("English
  supplies a head for the relative clause; the Greek has only the relative
  οἵ ("who")."). οἵ is a relative pronoun with no antecedent, not an
  article with a participle. The registered precedent for the same
  construction (οὗτός ἐστιν + headless relative, Matthew 11:10 and Luke
  7:27 "This is the one about whom") makes "the one" `t`. John 13:23 does
  the same. The brief also makes a supplied head noun or pronoun `t`.
  Revelation 7:14 and Jude 19 ("These are the ones who") link "the ones"
  only because the Greek has an article there (οἱ ἐρχόμενοι, οἱ
  ἀποδιορίζοντες).
- 14:11 ἔχουσιν (12): "there is" → "there is + for#0" (note: "ἔχουσιν
  ("they have") is rendered there is … for, so its subject becomes those
  who worship."). οἱ προσκυνοῦντες (17 18): "for#0 those who worship" →
  "those who worship". The participle is nominative, the subject of
  ἔχουσιν, so nothing in it means "for". The "for" comes from recasting
  "they have rest" as "there is rest for". This is the registered John
  12:48 pattern: ἔχει = "There is + for", with ὁ ἀθετῶν = "the one who
  rejects" and no "for". In 8:13 "to#0 those who dwell" is different,
  because the accusative after οὐαί stands behind that "to". The reason for
  "for#1" `t` was reworded so that it no longer points to "the first group":
  "English repeats for to join the conditional εἴ τις clause to there is no
  rest; no Greek word stands behind it."

## Readings

- 14:3: the `partial` record has 33 N1904 words, all 33 matched, and 34
  publisher Greek words. The English is identical (36/36/36). There is one
  extra publisher word, and every N1904 word and every English word is
  matched. BSB's "they sang a new song" needs no extra word, so nothing is
  claimed, and nothing should be.
- 14:13: 33 N1904 words, 32 matched, 34 publisher words. The English is
  identical (41/41/41). The publisher's own groups leave out only ἀπάρτι
  among the content words, and only "from this moment on" among the
  English words. So the one unmatched N1904 word is ἀπάρτι, and the two
  extra publisher words carry the same expression in another form. The
  meaning is the same, so ἀπάρτι = "from#1 this moment on" with "Same
  expression, spelled differently in BSB's Greek text" is correct.
- 14:18-20 and every other verse: no `partial` record, so the publisher's
  Greek equals N1904. No reading is claimed there.
- No note in the review file states the publisher's Greek wording.

## Answers to the author's doubts and the open points

- 14:18 τῷ ἔχοντι = "to the angel with", "angel#1" inside the unit:
  **kept**. The article with the participle is the substantival head ("the
  one having"). BSB names that head "the angel", so "the angel" renders the
  article rather than adding a noun beside a word it already renders. The
  registered precedent for article + participle units that BSB renders
  with a noun links that noun in every case I found: John 5:10 "to the man
  who had been healed", John 5:13, Luke 14:12 "to the man who had
  invited", and John 9:8 and Acts 3:10 "the man who used to sit". It is
  also the 11:11 rule (a referent
  that replaces the Greek word is linked). The 11:4 rule (`t`) covers a
  noun added beside a demonstrative that "These" already renders, which is
  not the case here. This is also why 14:4 differs: there the Greek has a
  relative pronoun, not an article.
- 14:11 "for#0": **changed**, see above. ἔχουσιν = "there is", ἀνάπαυσιν
  = "rest" and οὐκ = "no" are right. BSB gives "rest" its own noun here, so
  the 4:8 join ("they + stop") does not apply.
- 14:8/14:9 ἄλλος `s`, "a" on ἄγγελος: **kept**. "second" and "third" do
  not mean "another", so joining ἄλλος to the ordinal would link a Greek
  content word to an English word that does not mean it. 14:8 ἥ = "who"
  and πεπότικεν = "has made + drink" are right. πεπότικεν means "has given
  to drink", and the relative does not carry the verb.
- 14:20 "rose" `t`: **kept**. ἄχρι means "up to". "as high as" renders that
  in its vertical sense. "rose" is a verb BSB supplies for the height after
  it made ἐξῆλθεν a relative clause ("that flowed"), the same as the
  supplied "looked" and "sounded" in the shared choices. "rose" also does
  not mean ἐξῆλθεν ("came out"), so it cannot be a second rendering of
  that verb. "that" `t` (added relative) is right. χιλίων ἑξακοσίων =
  "1,600" joined follows the number rule. ἀπό = "for a distance of" is
  BDAG's sense of ἀπό with a measure, and is treated like ἐνώπιον = "in the
  presence of". σταδίων = "stadia" stays separate.
- 14:17 ἐξῆλθεν = "came" + ἐκ = "out of", against 14:15 "came out" + "of":
  **kept**. Both divisions are honest, and harmonising them would be
  style.
- 14:18 Καί = "Still": **kept**. "Still another angel" opens the sentence
  where 14:15 and 14:17 have "Then". The additive sense ("and yet
  another") belongs to καί, not to ἄλλος, which keeps "another".
- 14:14 "was One" `t`, with ὅμοιον = "like", υἱόν = "the#1 Son" and
  ἀνθρώπου = "of Man": as registered 1:13. 14:7 "And he" `t` with λέγων =
  "said": right, because a participle has no person and there is no καί.
  14:17 καί = "too", αὐτός = "he", "and" `t`: right. The "and" joins the
  participle clause, and καί there means "also".
- 14:15 Πέμψον = "Swing": as registered Mark 4:29 (ἀποστέλλει τὸ δρέπανον
  = "he swings the sickle"). 14:19 ἄμπελον = "grapes" (noted) is a
  contextual rendering of the object of ἐτρύγησεν ("harvested the vine"),
  like ἔβαλεν = "swung" and ἐξηράνθη = "is ripe". So it is linked, not
  `s` + `t`.

## Still uncertain

- 14:11 "for#1": `t` is safe. One could also treat it as ἔχουσιν
  understood again, because the εἴ τις clause implies "he has no rest".
  BSB's "for" is only the marker, though, and the Greek construction
  changes. So I left it `t`.
- 14:4 ἀπαρχή = "as firstfruits" (publisher row): "as" marks the
  predicative apposition of the noun. I kept it, like other appositive
  renderings.
