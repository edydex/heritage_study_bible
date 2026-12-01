# BSB Revelation 12: independent peer review (Claude)

Checked: 18 of 18 verses (12:1-18; no KEEP verses in this chapter).

I read the author's final file line by line (`totext --all`), checked every
group against N1904 and BSB, and checked every reading claim against the
`partial` records in `public/data/original-languages/bsb-word-links/revelation.json`.
Final check: `fromtext` → `{"versesOk": 18, "problems": 0}`;
`check --target BSB` → 0 problems; a `totext --all` / `fromtext` round trip
reproduces the file byte for byte.

## Changes (2 verses, 3 rows)

- 12:12 ὀλίγον: "only a short" → "only + short"; καιρόν: "time" → "a + time".
  The "a" is the article of "time", not part of a quantifier like "a few".
  This follows the rule that "a/an" goes with its noun, as the author already
  did in this chapter for 12:1 σημεῖον, 12:3 δράκων and 12:10 φωνήν. "only"
  stays with ὀλίγον (ὀλίγοι = "only a few", Matthew 7:14, Luke 13:23).
- 12:1 καί (before ἡ σελήνη) = "with": the link is unchanged. I added the
  note "BSB turns the καί clause "and the moon under her feet" into a with
  phrase.", in line with Revelation 4:4 and 10:1, where καί = "with" also
  carries a note.

No other row changed.

## Points checked and confirmed

- **12:17/12:18 is a verse-division difference, not a reading.** For 12:17 the
  publisher's record has sourceWords 28, matchedSourceWords 28 and
  publisherGreekWords 35: every N1904 word of 12:17 is matched, and the
  publisher's Greek has exactly 7 more words. N1904's 12:18 (καὶ ἐστάθη ἐπὶ
  τὴν ἄμμον τῆς θαλάσσης) has exactly 7 words. BSB has no 12:18 (the
  publisher file lists 12:18 under `unavailable`), and its 12:17 ends "And
  the dragon stood on the shore of the sea." (targetWords 42, all matched).
  BSB's third-person "stood" fits N1904's ἐστάθη. The publisher's
  word-level links for that last sentence were dropped only because they
  point at Greek words outside N1904's 12:17.
  The encoding matches the registered precedents. 3 John 1:15 uses the same
  `x targetAbsent` with `m … > 1:14` and `g @1:15 …` rows in 1:14. Romans
  3:25-26 and Revelation 2:27-28 use the same `m … >` and `g @…` mechanics.
  In 12:18 all 7 tokens are linked, so no `s` row is left there.
  `t the#5 dragon` is correct: ἐστάθη gives only the person.
  ἄμμος = "shore" is an honest link. "The sand of the sea" is the beach, so
  BSB's "shore" renders ἄμμον, and the note gives the literal "sand".
- **12:8 reading.** The record gives sourceWords 11, matchedSourceWords 10 and
  publisherGreekWords 11: exactly one word differs. οὐκ and ἴσχυσαν are the
  only N1904 words left with no publisher group, which shows that the
  publisher's group for "the dragon was not strong enough" was dropped
  because of a differing verb. ἴσχυσαν = "was + strong enough" with the
  reading note is right (rule 9: same sense, different number). The note
  does not name BSB's Greek word. "the dragon" `t` is right. οὐκ = "not",
  οὐδέ = "and no", ἔτι = "longer", τόπος = "any place", εὑρέθη =
  "was + found": all confirmed.
- **12:12.** The record gives 29/29 matched and 30 publisher words: one extra
  word. The publisher's "O" has no surviving link, so its own pairing
  probably used that extra word. N1904's bare vocative οὐρανοί is rendered
  "O heavens" anyway, so linking "O heavens" to οὐρανοί (rule 8) with the
  extra-word note is honest. "But" `t` is right (asyndeton). οὐαί = "woe",
  τὴν = "the", γῆν = "to + earth" follows Revelation 8:13 ("to" goes with
  the accusative after οὐαί). διὰ τοῦτο = "Therefore" follows the joined
  διὰ τοῦτο convention (7:15).
- **12:15.** ὀπίσω τῆς γυναικός ("after the woman") is the only Greek behind
  "overtake the woman". BSB turns the direction of pursuit into a verb, so
  "overtake" renders ὀπίσω; it does not render nothing. Making ὀπίσω `s`
  would tell readers BSB dropped "after the woman", and BSB did not.
  ἵνα = "to" is right: the English "to" governs both "overtake" and "sweep",
  and only the ἵνα clause expresses purpose (compare 12:14 ἵνα πέτηται,
  "to fly"). The publisher's ἵνα = "and" was wrong, since "and" does not
  mean "so that". "and" `t` is right. Joining ποταμοφόρητον ποιήσῃ =
  "sweep + away in the torrent" is better than the publisher's split, which
  put "sweep" on ποιήσῃ ("make").
- **12:11.** I keep ἄχρι = "so as to" and "shy away from" `t`. ἄχρι θανάτου
  means "to the point of death". BSB's "not love their lives so as to …"
  keeps that degree ("to the extent of") in "so as to", while "shy away
  from" adds a verb the Greek does not have. Compare ἄχρι = "right down to"
  (Acts 11:5) and "even to" (Acts 22:4). οὐκ = "not" and ἠγάπησαν =
  "they did + love" are confirmed.
- **12:2.** ἐν γαστρὶ ἔχουσα = "was pregnant" (idiom) and "She" `t` are
  right: the participle has no person. This matches the convention that a
  supplied participle subject is `t` (5:6) and Acts 10:29. "She" opens the
  participle clause, even though BSB also lets it serve κράζει.
- **12:4.** ἵνα = "ready to" is kept. When BSB's "ready" expresses intent it
  is linked to the Greek word that carries that intent: μέλλων = "was
  ready" (Acts 20:7), προσέφερεν = "was ready to offer" (Hebrews 11:17). τό
  `s` with τρίτον = "a third", τῶν = "the" with ἀστέρων = "of + stars", and
  τοῦ = "the" with οὐρανοῦ = "from + sky" follow the conventions.
- **12:5 / 12:13.** ἔτεκεν = "she gave birth to" / "had given birth to"
  follows Matthew 1:25 and Luke 2:7. υἱόν = "a son" and ῥάβδῳ =
  "an + scepter" follow Revelation 2:27.
- **Numbers.** 12:6 χιλίας διακοσίας ἑξήκοντα = "1,260" (joined) and ἡμέρας =
  "for + days". 12:1 δώδεκα = "twelve" and ἀστέρων = "of + stars". 12:4
  "a third". All follow the conventions.
- Every lone article carries only "the" or "that" (12:9, BSB's
  demonstrative). Every supplied copula or auxiliary that renders no Greek
  word is `t` or belongs to a passive verb, and every remaining "a/an" goes
  with its noun. No note names the publisher's Greek or mentions Russian.

## Answers to the author's doubts

1. 12:15 ἵνα = "to" / ὀπίσω = "overtake": agreed. This is better than
   ὀπίσω = "to overtake" with ἵνα `s` (see above).
2. 12:11 ἄχρι = "so as to": agreed. "so as to" keeps ἄχρι's sense of degree,
   and "shy away from" is the supplied part.
3. 12:8 αὐτῶν = "for him and his angels": agreed. Mark 3:20 is registered
   precedent: αὐτούς ("they") is linked to "He and His disciples" with the
   note "spelled out as". BSB names the plural pronoun's own referents; it
   adds nothing to them. "the dragon" stays `t` because it stands for a
   verb ending, not a pronoun.
4. 12:4 ἵνα = "ready to": agreed (Acts 20:7, Hebrews 11:17 precedent).
5. 12:12 "O": agreed. "O" stays linked to the vocative οὐρανοί, and the note
   records the extra word.

## Still uncertain (kept as the author has them)

- 12:7 ἐπολέμησεν = "fought back": "back" could be read as an added adverb
  (`t`). I kept it, since "fight back" is a phrasal verb rendering the
  counter-attack in context. This is the publisher's own row, and rule 10
  allows changing it only if it is wrong.
- 12:6 ἵνα = "for" ("for her to be nourished") versus reading "for her" as
  BSB's rendering of ἔχει ("she has a place"). Both parses are possible, and
  the publisher's ἵνα = "for" is not wrong.

No convention in revelation-conventions.md looked wrong for this chapter.
