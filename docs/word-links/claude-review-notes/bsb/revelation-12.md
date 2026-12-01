# BSB Revelation 12: author review (Claude)

Verses reviewed: all 18 N1904 verses (12:1-18). No KEEP blocks in this
chapter. Final check: `fromtext` → `{"versesOk": 18, "problems": 0}`; the
`check` command and a `totext --all` round trip agree.

65 of the 362 publisher `g` rows changed, in 16 verses. 12:16 keeps every
publisher row and only gains rows for its TODO words; 12:18 had no publisher
rows. I checked the unchanged rows too. No "of the"/"to the"/"from" now sits
on a lone article, no supplied copula sits on a Greek word, and every English
"a/an" goes with its noun.

Readings: EVIDENCE shows a word difference from N1904 only in 12:8 (1/1),
12:12 (0/1) and 12:17 (0/7). 12:4, 12:15 and 12:16 show 0/0, so they get no
reading note.
- 12:8 ἴσχυσαν: linked to "was + strong enough" with "BSB's Greek text
  differs in this word and its English makes the dragon alone the subject;
  the sense 'be strong enough' is the same." BSB's Greek probably has the
  singular ἴσχυσεν (NA28); N1904 has the plural. "the dragon" is `t`.
- 12:12: one extra publisher word, probably the article οἱ before οὐρανοί,
  which the publisher pairs with "O". "O heavens" is linked to the vocative
  οὐρανοί (rule 8) with a note that BSB's Greek has one extra word in the
  verse.
- 12:17: the 7 extra publisher words are N1904's 12:18 (verse division, not
  a reading; see below).

## 12:17 / 12:18: verse division

N1904 prints καὶ ἐστάθη ἐπὶ τὴν ἄμμον τῆς θαλάσσης as 12:18; BSB prints "And
the dragon stood on the shore of the sea." as the last sentence of 12:17 and
has no 12:18. Encoded as 3 John 1:14-15 (the registered `targetAbsent` +
moved-words precedent), Romans 3:25-26 and Revelation 2:27-28:
- 12:18: `x targetAbsent` and `m 0 1 2 3 4 5 6 > 12:17` ("N1904 prints this
  sentence as 12:18; BSB prints it at the end of 12:17."). All 7 tokens are
  rendered, so no `s` remains in 12:18.
- 12:17: `g @12:18 0 = And#1` (note "N1904 prints this sentence as 12:18; BSB
  ends 12:17 with it."), `@12:18 1 = stood`, `2 = on`, `3 = the#6`,
  `4 = shore` (note: ἄμμος "sand"), `5 = the#7`, `6 = of#3 + sea`.
  `t the#5 dragon`: English names the subject; ἐστάθη gives only the person.
The tool accepted this on the first try; no variant was needed.

## Publisher rows corrected

Lone articles carrying a preposition (article = "the" or `s`, preposition on
the noun):
- 12:4 τῶν "of the" → "the#0", ἀστέρων = "of + stars"; τοῦ "from" →
  "the#1", οὐρανοῦ = "from + sky".
- 12:9 τήν "of the" → "the#3", οἰκουμένην = "of + world".
- 12:11 τοῦ "of the" → "the#1", Ἀρνίου = "of + Lamb"; τῆς "of" → `s`,
  μαρτυρίας = "of + testimony".
- 12:13 τόν "to the" → "the#3"; "to" goes on ἔτεκεν ("had given birth to"),
  as Matthew 1:25 and Luke 2:7.
- 12:14 τοῦ "of a" → `s`, ἀετοῦ = "of a + eagle"; τοῦ "of the" → "the#2",
  ὄφεως = "of + serpent".
- 12:17 τοῦ "of" → `s`, σπέρματος = "of + children".
- 12:10 possessives carrying "of": ἡμῶν "of our" (×2) and αὐτοῦ "of His" →
  "our"/"His"; Θεοῦ, ἀδελφῶν, Χριστοῦ take "of".

"a/an" moved to its noun: 12:1 σημεῖον "a + sign" (off μέγα); 12:3 δράκων
"a + dragon" (off μέγας); 12:5 ῥάβδῳ "an + scepter" (off σιδηρᾷ, as 2:27);
12:10 φωνήν "a + voice" (off μεγάλην).

Numbers and fractions:
- 12:1 "of" off δώδεκα onto ἀστέρων ("of + stars"; δώδεκα = "twelve").
- 12:4 τὸ τρίτον: τό "a" → `s`; τρίτον = "a third" (6:8, 8:7-12).
- 12:6 χιλίας διακοσίας ἑξήκοντα joined = "1,260"; "for" moves to ἡμέρας
  ("for + days", accusative of time as Revelation 2:10, Acts 7:36).

Joined units (rule 3 / settled conventions):
- Article + participle: 12:4 τῆς μελλούσης "who was about"; 12:9 ὁ
  καλούμενος "called", ὁ πλανῶν "the deceiver"; 12:10 ὁ κατηγορῶν "he who
  accuses"; 12:12 οἱ … σκηνοῦντες "you who dwell"; 12:17 τῶν τηρούντων "who
  keep".
- 12:7 τοῦ πολεμῆσαι joined = "fought" (articular infinitive).
- 12:12 διὰ τοῦτο joined = "Therefore" (7:15).
- 12:2 ἐν γαστρὶ ἔχουσα joined = "was pregnant".

Other corrections:
- 12:2 "She" off ἔχουσα → `t` (a participle has no person).
- 12:5 "to" off υἱόν onto ἔτεκεν ("she gave birth to"), as Matthew 1:25,
  Luke 2:7.
- 12:8 τόπος "was any place" → "any place"; εὑρέθη "found" → "was + found"
  (a noun must not carry the passive auxiliary). οὐδέ "and no longer" →
  "and no"; ἔτι (TODO) = "longer".
- 12:11 ἠγάπησαν "they did not love" → "they did + love", οὐκ = "not".
  ἄχρι "so as to shy away from" → "so as to"; "shy away from" `t`.
- 12:12 οὐαί "But woe to" → "woe"; "But" `t` (asyndeton); "to" on γῆν.
- 12:15 ἵνα "and" was wrong ("and" does not mean "so that"): ἵνα = "to"
  (purpose, as ἵνα πέτηται "to fly" in 12:14), ὀπίσω "to overtake" →
  "overtake", "and" `t`. ποταμοφόρητον ποιήσῃ joined = "sweep + away in the
  torrent" (ποιήσῃ alone means "make", not "sweep").

## Notable decisions (no publisher row changed)

- 12:3 καὶ ἰδού `s` ("BSB leaves καὶ ἰδού untranslated"): BSB has no "saw" or
  "behold" here, unlike the εἶδον … ἰδού formula.
- 12:9 ὁ ὄφις ὁ ἀρχαῖος: first ὁ = "that" kept (BSB's demonstrative); the
  repeated attributive articles (ὁ μέγας, ὁ ἀρχαῖος) `s`; Ὁ before Σατανᾶς
  `s`. ἐβλήθησαν `s` (left to be understood from "He was hurled").
- 12:10 Ἄρτι = "Now", ἐγένετο = "have come", each "and"/"the" on its own
  word. κατήγωρ: EVIDENCE shows no difference, so no spelling note.
- 12:15 αὐτοῦ (TODO) = "of": BSB names the serpent as owner ("the mouth of
  the serpent").
- 12:16 ὁ δράκων … αὐτοῦ joined = "dragon’s" (like 6:8 "Its rider’s"); the
  repeated subject ἡ γῆ `s`; καί before κατέπιεν `s` (rendered as purpose
  "to swallow up").
- 12:6 ἔχει `s`: BSB recasts "she has a place prepared by God" as "God had
  prepared a place for her"; "had" is the tense of ἡτοιμασμένον, not ἔχει.
  ἀπό `s` for the same reason; both ἐκεῖ `s`.
- 12:12 ὀλίγον "only a short" kept, following ὀλίγοι = "only a few"
  (Matthew 7:14, Luke 13:23).

## Doubts for the peer

- 12:15: is ἵνα = "to" / ὀπίσω = "overtake" better than keeping the
  publisher's ὀπίσω = "to overtake" with ἵνα `s`? I chose the former because
  English "to" carries the purpose of both verbs.
- 12:11: ἄχρι = "so as to" may be judged too loose; the alternative is ἄχρι
  `s` with "so as to shy away from" all `t`.
- 12:8: αὐτῶν = "for him and his angels" kept with a note. A stricter reading
  would make "and his angels" `t`.
- 12:4: ἵνα = "ready to" kept with a note; "ready" could instead be `t`.
- 12:12: whether "O" should rather be `t` as BSB's rendering of the extra
  word; I linked it to the vocative because N1904's οὐρανοί alone is rendered
  "O heavens".

No convention in revelation-conventions.md looked wrong for this chapter.
