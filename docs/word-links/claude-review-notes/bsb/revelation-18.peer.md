# BSB Revelation 18: independent peer review (Claude)

Checked: 24 of 24 verses (18:1-24). There are no KEEP verses in this chapter.
I read every line of every verse in `totext --all` against N1904, the BSB
wording, the publisher rows in the draft, each verse's EVIDENCE line and the
`partial` records in `public/data/original-languages/bsb-word-links/revelation.json`.
Final check: `fromtext` → `{"versesOk": 24, "problems": 0}`.

Changes: 2 verses (1 link change, 1 reading note reworded). The rest of the
author's work holds up and is consistent with the registered Revelation
chapters.

## Changes

- 18:18 τίς (9): "What city" → "What"; "city#0" → `t` ("English adds the
  noun city to name what τίς ("who") refers to."). BSB renders the
  interrogative with "What" and then adds the noun "city". This is the
  registered 11:4 pattern (οὗτοι = "These", added "witnesses" `t`), not
  11:11, where αὐτοῖς has no English pronoun and the referent replaces it. A
  supplied noun is `t` under the brief.
- 18:2 καὶ μεμισημένου (25 26), `s` reason reworded. Before: "BSB follows a
  reading with extra words here, in which καὶ μεμισημένου ("and hated")
  describes a beast rather than the bird." After: "BSB follows a reading
  with extra words here: in N1904 καὶ μεμισημένου ("and hated") describes the
  bird, while BSB's detestable describes a beast that N1904 does not have."
  The old wording stated, as fact, where these words stand in BSB's Greek
  text. That text is not in the repo. The new wording describes only N1904
  and BSB's English. The link decision is unchanged.

## Points checked in detail

- 18:2 reading. The `partial` record (27 N1904 words, 25 matched, 32
  publisher Greek words) and the draft's TODO list support the author's
  reading. BSB's text has an extra clause about a beast. N1904's ἀκαθάρτου
  (24) and καί (25) were left unmatched only because the alignment had two
  equal choices. Each link carries the same meaning and role as the BSB
  word it points to: φυλακή (16) = "a haunt", παντός (17, 22) = "every",
  ἀκαθάρτου (19, 24) = "unclean" for spirit and bird, ὀρνέου = "bird", and
  πνεύματος = "for + spirit", with "for" on the genitive noun as in
  δαιμονίων = "for demons". No word in "and every detestable beast" is
  linked to an N1904 word. "detestable" is not linked to μεμισημένου:
  in N1904, "hated" describes the bird, and BSB's "detestable" describes the
  beast. The publisher's own row had μεμισημένου = "detestable", but that
  row comes from BSB's Greek, where the word follows the beast. The second
  φυλακή (BSB states "a haunt" once) and καί (20) (commas) are correctly
  `s`. Neither the review file nor the author's notes name the publisher's
  Greek as fact. The likely extra words are named only as "probably".
- Readings elsewhere. 18:23 (1 N1904 word unmatched, 1 publisher word not in
  N1904; φαρμακίᾳ/"sorcery" were the draft TODOs) correctly gets "Same word,
  spelled differently in BSB's Greek text". In 18:13, 18:15 and 18:20 the
  `partial` records show every N1904 word matched and as many publisher
  Greek words as N1904 words. Only the English counts differ (24/27, 26/27,
  20/21 matched), so no reading is claimed there, and none is.
- 18:22 "Nor will …" / "nor …". καί + οὐ μή joined = "Nor"/"nor" is right:
  "nor" means "and … not", so leaving καί `s` would split "Nor". In every
  other οὐ μή clause (18:7, 18:14, 18:21, 18:22 first clause, 18:23 ×2),
  οὐ μή = "never" and ἔτι/οὐκέτι = "again". The verb keeps "will", or no
  "will" where BSB uses an infinitive. 18:14 εὑρήσουσιν, 18:21 εὑρεθῇ = "to
  be seen" (and 18:22 εὑρεθῇ = "be found") each have a note giving the Greek
  sense ("find"/"be found"). That is honest: in "never to be seen again" the
  English verb carries the same claim of being gone.
- 18:6. ἀπέδωκεν = "has done" with "to others" `t` (supplied object);
  διπλώσατε = "pay + back" with "her" `t` (supplied object); διπλοῦν =
  "a double" with "portion" `t` (supplied noun; the substantival adjective
  keeps its "a"). ᾧ ἐκέρασεν = "her own" with τῷ `s` is the better option.
  BSB turns "the cup which she mixed" into "her own cup". The possessive
  comes from the relative clause, not from the article, and the note says
  so.
- 18:14. ἀπὸ σοῦ = "your#1" with τά `s` follows the rule that an article
  is "your" only when no Greek σου covers the noun. "they will say" `t` is
  right: N1904 has no verb of saying.
- 18:9. ἐπ’ αὐτήν `s` is right: BSB has no "over her" here, and its final
  "her" is αὐτῆς (22). "at the sight of" renders ὅταν βλέπωσιν, joined (as
  βλέποντες = "at the sight of" in 18:18).
- μιᾷ ὥρᾳ (18:10, 18:17, 18:19). μιᾷ = "a single" and ὥρᾳ = "in + hour" in all
  three verses. "a single" on εἷς is the registered rendering of the numeral
  (Matthew 5:18, 5:36, 6:27, 23:15, 27:14; Luke 16:17; Galatians 5:14;
  Hebrews 12:16). The "a" belongs to "a single" = "one", not to a
  separate article of "hour". "in" renders the dative of time and goes on
  the noun, never on the numeral.
- 18:20. οὐρανέ = "O#0 heaven" (true vocative). οἱ (5) = "O#1" as 15:3 ὁ
  Βασιλεύς, and the later articles οἱ (8, 11) are `s`. ὑμῶν = "for you",
  "His" `t`, τό `s`. Correct.
- Rule checks across the chapter: no lone article carries "of/to/in the"
  or anything other than "the"/"this"/"O" (checked by script); no person
  word sits on a participle; every supplied copula ("is" 18:8, "there is"
  18:11, "was ever" 18:18) is `t`; "a/an" goes with its noun (18:2, 18:7,
  18:10, 18:15, 18:17, 18:21, 18:22, 18:23).

## Answers to the author's doubts

- 18:2 μεμισημένου `s` + "detestable" `t`: agreed (see above). Linking it
  would show "hated" describing a beast, which N1904 does not have.
- 18:10/16/19 "to" on nominative πόλις: keep, in all three verses. After οὐαί
  the noun names the one the woe falls on. In 8:13 and 12:12 that noun is
  accusative and in "woe to you" it is dative; here it is a nominative of
  address (18:10 continues with σου). BSB's "to" renders that one relation
  in every case. In 14:11 nothing in the nominative participle meant "for":
  the "for" came from recasting ἔχουσιν as "there is … for", so a verb
  stood behind it. Here no other Greek word stands behind "to". Making it
  `t` would claim that English adds something the Greek construction does
  not have.
- 18:6 ᾧ ἐκέρασεν = "her own", 18:14 ἀπὸ σοῦ = "your": agreed, both with
  notes (see above).
- 18:15 "who sold" `t`, 18:9/18:18 "rising" `t`: agreed; both are verbs
  English supplies to expand a genitive. For 18:15 I considered linking
  "who" to οἱ πλουτήσαντες, but BSB's one "who" introduces both clauses,
  and its first clause ("who sold") is supplied. The author's grouping is
  not wrong, so I left it.
- 18:17 ὁ ἐπὶ τόπον πλέων joined = "passenger": agreed. One English word
  renders the whole article + participle unit, ἐπὶ τόπον included.
- 18:12 ξύλον = "of#2 + wood#0": agreed. BSB's list-heading "of" goes on
  the head noun of the group, and πᾶν = "all kinds of" keeps its own "of".
  This matches the publisher's "of" on the first noun of each group in
  18:13.

## Still uncertain

- 18:10/16/19 "to": the alternative (`t`, "English supplies to; the Greek
  has a nominative of address") is defensible, but I kept the author's
  link for consistency with 8:13 and 12:12. If the coordinator decides
  otherwise, change all three verses together.
- 18:2 "for" on πνεύματος vs the publisher's "for every" on παντός: both
  are tenable (1 Corinthians 11:3 and Luke 20:45 put "of" on πᾶς). I kept
  the author's head-noun placement, which follows the Revelation rule
  "'of' goes on the genitive noun".
