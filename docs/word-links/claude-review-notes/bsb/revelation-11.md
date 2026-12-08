# BSB Revelation 11: author review (Claude)

Verses reviewed: all 19 (11:1-19). This chapter has no KEEP blocks. Final
check: `fromtext` → `{"versesOk": 19, "problems": 0}`. A `totext --all`
round trip of the result gives the same decision lines.

94 of the 410 publisher `g` rows changed, in 18 verses. Most of the changes
join units (numbers, article + participle, idioms) or move "of"/"to"/"a" off
lone articles. 11:14 keeps every publisher row, and only its TODO tokens are
resolved. I checked the unchanged rows too. No "of the", "to the" or
"during the" now sits on a lone article or on a number. No supplied copula,
verb, possessive or subject noun sits on a Greek word. No person word sits
on a participle. Every "a" goes with its noun.

## Readings

EVIDENCE shows a Greek difference from N1904 only in 11:2 and 11:18. In
11:10 and 11:19 it shows 0/0, so only the publisher's English rows differ,
and no reading is claimed there.
- 11:2 (1 extra publisher word, every N1904 word and every English word
  matched): no English word depends on it, so nothing is claimed. It is
  probably the καί inside the number (τεσσεράκοντα καὶ δύο). τεσσεράκοντα δύο
  is joined as "42".
- 11:18 (4 N1904 words unmatched, 4 extra): the unlinked English was "both",
  "small" and "great", so the difference is the small-and-great pair. It is
  probably the accusative τοὺς μικροὺς καὶ τοὺς μεγάλους. μικροῖς = "small"
  and μεγάλοις = "great" are linked with "BSB's Greek has another form of this
  word with the same meaning". Their articles are `s`, and "both" is `t`.
- 11:10: the unowned word was the second "will" ("and will celebrate"). It
  is joined to εὐφραίνονται, like "will gloat" on the present χαίρουσιν.
- 11:19: the three unowned words were "and" before rumblings, peals and an
  earthquake. Each is linked to its own καί.
No cross-verse links.

## Conventions followed

- Revelation 2:10, Luke 1:24 and Mark 5:25 for time: "for" goes on the time
  noun, and the number words are joined. 11:2 μῆνας = "for + months",
  τεσσεράκοντα δύο = "42". 11:3 ἡμέρας = "for + days", χιλίας διακοσίας
  ἑξήκοντα = "1,260". 11:9 ἡμέρας = "For + days", τρεῖς καὶ ἥμισυ = "three
  and a half". 11:6 τὰς ἡμέρας: τάς = "the", ἡμέρας = "during + days". 11:11
  τρεῖς … καὶ ἥμισυ = "three and a half" (non-contiguous Greek, one number).
  11:13 χιλιάδες ἑπτά = "Seven thousand". 11:16 εἴκοσι τέσσαρες =
  "twenty-four".
- Article + participle joined (rule 3): 11:1 τοὺς προσκυνοῦντας =
  "worshipers"; 11:4 αἱ … ἑστῶτες = "that stand"; 11:7 τὸ ἀναβαῖνον = "that
  comes up"; 11:10 οἱ κατοικοῦντες = "those who dwell" (as in 6:10); 11:11
  τοὺς θεωροῦντας = "those who saw"; 11:16 οἱ … καθήμενοι = "who sit"; 11:18
  τοῖς φοβουμένοις = "those who fear", τοὺς διαφθείροντας = "those who
  destroy".
- 1:4, 1:8, 4:8 for the titles in 11:17: ὁ ὤν = "the One who is", ὁ ἦν = "who
  was". The articles before Θεός and Παντοκράτωρ are `s`, because BSB's "O
  Lord God Almighty" has no "the". Κύριε = "O Lord" (vocative).
- 1:6, 4:9, 5:13 for εἰς τοὺς αἰῶνας = "forever" and τῶν αἰώνων = "and ever"
  (11:15).
- Trumpet formula (8:7): 11:15 ἐσάλπισεν = "sounded + trumpet", "his" `t`.
- Fractions (6:8, 8:7): 11:13 τό `s`, δέκατον = "a tenth"; τῆς = "the",
  πόλεως = "of + city".
- φωνῇ μεγάλῃ: 11:12 φωνῆς = "a + voice", μεγάλης = "loud". Also 11:12 τῇ
  νεφέλῃ: τῇ `s`, νεφέλῃ = "a cloud"; 11:13 σεισμός = "a + earthquake";
  11:19 χάλαζα = "a + hailstorm".
- μή + subjunctive prohibition: 11:2 μή = "not", μετρήσῃς = "Do + measure".
  οὐκ in 11:9 = "not", ἀφίουσιν = "will + permit". In 11:5 δεῖ = "must" (the
  modal on the finite verb).
- 2 Corinthians 11:20 for εἴ τις = "anyone who" (11:5, second clause).
  ὁσάκις ἐάν joined = "as often as" (11:6), like ἕως ἄν.
- A pronoun rendered by its referent stays linked with a note (Acts 4:3,
  Luke 22:24): 11:11 αὐτοῖς = "the two witnesses". A subject that BSB names
  where the Greek has only a verb ending is `t`: 11:7 "the two witnesses",
  11:12 "the witnesses".
- A verb understood again (5:8, 6:11): 11:18 ἦλθεν = "has come + has come"
  (it has two subjects, wrath and time); 11:1 μέτρησον = "measure + count"
  (it also governs the worshipers).

## Publisher rows corrected

Lone articles carrying a preposition, an "a" or a noun:
- 11:2 τοῖς "to the" → "the"; ἔθνεσιν = "to + nations".
- 11:4 τῆς "of the" → "the"; γῆς = "of + earth".
- 11:6 τάς "during the" → "the"; ἡμέρας = "during + days". τῆς "of" → `s`;
  προφητείας = "of + prophecy".
- 11:8 τῆς (7) "of" → "the"; πόλεως = "of + city"; the second τῆς "the" →
  `s` (repeated attributive article).
- 11:12 τῇ "a" → `s`; νεφέλῃ = "a cloud".
- 11:13 τό "a" → `s`; δέκατον = "a tenth". τῆς "of the" → "the"; πόλεως =
  "of + city". τῷ "to the" → "the"; Θεῷ = "to + God". τοῦ "of" → `s`;
  οὐρανοῦ = "of + heaven".
- 11:15 τοῦ (16) "of the" → "the"; κόσμου = "of + world". τοῦ (18) "the
  kingdom" → `s`, and "the kingdom" is `t` (see below). ἡμῶν "of our" →
  "our"; Κυρίου = "of + Lord". τοῦ (22) "of" → `s`; Χριστοῦ = "of + Christ".
- 11:19 τῆς "of" → `s`; διαθήκης = "of + covenant".

"a" moved to its noun: 11:12 μεγάλης "a loud" → "loud", φωνῆς = "a +
voice"; 11:13 μέγας "a great" → "great", σεισμός = "a + earthquake"; 11:19
μεγάλη "a great" → "great", χάλαζα = "a + hailstorm".

Supplied English taken off Greek words (`t`):
- 11:4 and 11:6 Οὗτοι/οὗτοι "These witnesses" → "These"; "witnesses" `t`.
  οὗτοι already means "these", and the noun is added to name the referent.
- 11:7 τελέσωσιν "the two witnesses have finished" → "have finished"; 11:12
  ἤκουσαν "the witnesses heard" → "heard". The subject nouns are `t`.
- 11:8 ἐπί "will lie in" → "in"; "will lie" `t` (no Greek verb).
- 11:15 ἐσάλπισεν "sounded his trumpet" → "sounded + trumpet"; "his" `t`.
- 11:1 τούς "count the number of" → joined with προσκυνοῦντας =
  "worshipers"; "count" goes to μέτρησον; "the number of" `t`. λέγων "and
  was told" → "was told"; "and" `t` (participle joined to the main verb).

Wrong or over-claiming content links:
- 11:8 ἐσταυρώθη "was also crucified" → "was + crucified"; "also" goes to
  the καί after ὅπου.
- 11:9 ἐκ "all" → `s`, "all" `t`. The partitive ἐκ ("some from the
  peoples") does not mean "all" (compare 6:10, where ἐκ is `s`).
- 11:10 γῆς "them" → `s` with ἐπὶ τῆς. "them" goes to τοὺς κατοικοῦντας,
  which it stands for.
- 11:18 καιρός "time has come" → "time"; "has come" is ἦλθεν understood
  again.
- Negatives split from verbs: 11:2 μή "Do not" → "not", with "Do" on the
  verb; 11:9 ἀφίουσιν "will not permit" → "will + permit", with οὐκ = "not".
- Joined units (rows merged, no meaning change): 11:2 ἔκβαλε ἔξωθεν
  "exclude"; 11:1 ἐν αὐτῷ "there"; 11:18 δοῦναι … μισθόν "to reward" (τόν
  `s`); and the numbers, titles and article + participle units above.

## Notable decisions

- 11:15: the second "the kingdom" ("has become the kingdom of our Lord") is
  `t`, not linked to βασιλεία. In the Greek, τοῦ Κυρίου ἡμῶν is a predicate
  genitive ("has become our Lord's"). BSB adds "the kingdom" again to spell it
  out. The repeat is the predicate of the same clause, not the same word in a
  parallel clause, so the same-role rule does not apply.
- 11:1: μέτρησον has three objects. BSB renders it "measure" for the temple
  and altar and "count" for the worshipers, so both English verbs link to it
  (as 5:8 ἔχοντες = "had + were holding"). "the number of" is English-only.
- 11:13: ὀνόματα ἀνθρώπων ("names of men", i.e. people) is `s`. "Seven
  thousand" is linked only to the number words.
- 11:15: ἐγένοντο ("there were") is `s`; λέγοντες keeps "called out".
- 11:6: the second ἔχουσιν, ἐπί ("over") and αὐτά ("them") are `s`. BSB says
  "and power to turn the waters into blood", with no second "have" and with
  the waters as the object of turn.
- 11:5: the resumptive αὐτόν (subject of ἀποκτανθῆναι) is `s`. 11:7: the first
  αὐτούς is `s`, and one "them" closes both verbs.
- 11:9: τὰ πτώματα αὐτῶν is rendered "them". πτώματα = "them" (note), with
  τά and αὐτῶν `s`.

## Doubts for the peer

- 11:15 "the kingdom" `t` versus a link to βασιλεία (understood again). I
  chose `t` because the role differs (predicate, not subject). If the
  coordinator reads the same-role rule more loosely, link "the kingdom" (the
  second one) to 15 and keep τοῦ (18) `s`.
- 11:4/11:6 "witnesses" `t` while 11:11 αὐτοῖς = "the two witnesses" stays
  linked. The difference: οὗτοι is fully rendered by "These", but αὐτοῖς has
  no other English word.
- 11:9 "all" `t` with ἐκ `s`. One could argue that "all" renders the
  partitive subject, but ἐκ does not mean "all", so I did not link it.
- 11:1 "count" on μέτρησον. The alternative is "count the number of" `t`.

2026-12-08, December 2026 audit (BSB-1, README rule 7, words understood again): 11:15 the second "kingdom" now links to βασιλεία, understood again with the predicate genitive; "the" stays `t`.
