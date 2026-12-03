# Review pack 20: Proverbs 31 to Isaiah 23 (30 verses)

Same method as pack 01. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = 20).

## Author review

31 records from 25 verses; 5 verses dropped. "MT" = Masoretic text; "five" = ESV, NIV, NRSVUE, CSB, NET. The variant is preferred (3 or more of the five) in 13 records:
- Ecclesiastes 2:25, 8:10b, 9:2b;
- Song of Solomon 7:9;
- Isaiah 10:12, 15:9a, 15:9b, 16:4, 19:9, 19:18, 22:16a, 22:16b, 23:2.

vmerge.py reported no errors. Ids use `prov-`, `eccl-`, `song-` and `isa-`. `hebrewRef` is set for Song of Solomon 7:9 (Song.7.10) and Isaiah 9:7 (Isa.9.6).

**Revision (rebuilt pack.md: Swete's Isaiah added, NRSVUE "Q ms" notes added).**
- **New records:**
  - Isaiah 3:12, 16:4: Swete reads the other vowels, so the Deuteronomy 28:22 drops no longer apply.
  - 8:9b: the new NRSVUE note; 1QIsaᵃ lacks the repeated clause.
  - 23:10b: Swete's πλοῖα stands behind NRSVUE's conjecture.
- **Greek text added from Swete:** 3:12, 5:17, 8:9a, 9:7, 10:12, 11:15, 16:4, 18:7 (ἐκ only), 19:18 (ἀσεδέκ), 22:16a–b, 23:10a.
- **Swete has the MT here,** so the G reading keeps null text with Swete quoted: 15:9 (Δειμῶν), 23:2.
- **Omission:** 19:7 quotes Swete for the G omission.
- **NRSVUE cites added:** 3:24, 15:9, 19:18, 23:2.
- **Counts:** none changed by the new notes. NRSVUE was already counted as printing those readings, and 18:7's note was already in the pack.
- **Drop reasons:** 13:3, 19:13, 19:17 and 22:3 now quote Swete. The drops stand, because Swete renders the same Hebrew.

**Swete here.** Proverbs 31:10–31 is at Swete 29:28–49 (31:21 = Swete 29:39, 31:22 = Swete 29:40; checked against the neighbours). Song of Solomon and Isaiah follow the English numbering (Song 7:9 = Hebrew 7:10; Isaiah 9:7 = Hebrew 9:6), and each record names its Swete verse.

Ecclesiastes has no Swete text (First1KGreek has none). Its G readings have null text, and those records are "partly verified".

Digitization slips noted:
- 18:7: λαοῦτεθλιμμένου, so only ἐκ is quoted;
- 23:2: τὴυ θάλασσαυ;
- 3:12: κιλαμῶνται;
- 10:12: a § sign;
- 19:12 and 22:3: apparatus pasted in. In 22:3 the main text resumes at οἱ ἰσχύοντες.

**Scrolls** used:
- 1QIsaᵃ (1Qisaa): Isaiah 3:24, 8:9b (lacks), 8:11, 15:9, 18:7, 19:9, 19:18, 23:2, 23:10a;
- 4Q56: 19:18.

All of these are preserved. Scrolls with the MT letters are named in the notes. 4Q107 at Song 3:1 lacks the Greek plus, and 4Q106 at Song 3:11 has a third wording.

**Rules applied.**
- Pronoun rule: a change of person counts as followedBy for every translation printing it (Ecclesiastes 2:25; Isaiah 10:12, 16:4, 22:16a–b).
- A word English can supply from the context counts as the MT for all, noted or not (Isaiah 18:7, as Psalm 107:29).
- Names: different consonants make a record (Dibon/Dimon). The Greek name of the same city does not (Memphis/Noph).
- Supplied words the Hebrew implies are dropped (Isaiah 13:3).
- A Greek sense for a rare word, or the Greek's usual rendering of a Hebrew word, is not a different text (Ecclesiastes 2:25 "drink"; Isaiah 19:17, 22:3).
- Other vowels count only where Swete reads them (Proverbs 31:21; Isaiah 3:12, 16:4).
- NRSVUE "Cn, compare Gk" is kept where a Greek reading stands behind it (Isaiah 23:10b, as Psalm 105:28).

- **Proverbs 31:21**: record (G δισσὰς "double" for שָׁנִים "scarlet": same letters, other vowels, read by Swete). CSB prints "doubly clothed"; NET and BSB ("Or") note it: 1 of 5. The Greek word is in Swete 29:40 (Hebrew 31:22), where the Greek joins it to the next verse's cloaks.
- **Ecclesiastes 2:25**: record ("apart from him" for "apart from me"). Change of person, all five print it: 5 of 5, **variant preferred**. G text null. Not recorded: CSB's note that the Greek reads "drink" for חוּשׁ (NET: the Greek's guess at a rare word).
- **Ecclesiastes 8:10**: two records.
  - (a) G "brought to the tombs" for "buried, and they came", given only in NET's tc note: 0 of 5. NRSVUE and NET print the conjecture "approaching", counted as neither. **Uncertain**: kept because "brought" (מובאים) differs in letters. "Tombs" alone is a vocalization, and the Greek is not in the data. Could be dropped.
  - (b) "praised/boasted" (וישתבחו) for "forgotten": 5 of 5, **variant preferred**.
  - G null for both.
- **Ecclesiastes 9:2**: two records.
  - (a) NRSVUE "vanity" (הבל) for the first word "everything" (הכל), citing "Syr, compare Gk": 1 of 5. **Uncertain**: the Syriac is the main witness and the Greek could not be read. Drop it if the Greek does not have it.
  - (b) "and the bad" after "the good": 5 of 5, **variant preferred**. NET quotes the Greek words.
- **Ecclesiastes 10:1**: **dropped**. NRSVUE's note is about the uncertain meaning of the Hebrew. The Greek takes the two verbs as one idea, which all five do.
- **Song of Solomon 3:1**: record (Greek plus "I called him, but he did not answer me", Swete 3:1). NRSVUE prints it; CSB and NET note it: 1 of 5. 4Q107 ends the verse without it.
- **Song of Solomon 3:11**: record, omission of "daughters of Zion" (Swete lacks it). NRSVUE only: 1 of 5. 4Q106 has "daughters of Jerusalem" (a third wording, noted by no one).
- **Song of Solomon 7:9** (Heb 7:10): record (G "my lips and teeth" for "the lips of sleepers"). ESV, NIV, NRSVUE and CSB print it; NET notes it: 4 of 5, **variant preferred**.
- **Song of Solomon 8:2**: record (G "and into the chamber of the one who conceived me" in place of "she will teach me"). NRSVUE prints it; CSB and NET note it: 1 of 5. Not recorded:
  - NET's note on "spiced wine" (same sense);
  - NET's note on "my pomegranates" (a plural of the same letters). Swete's ῥοῶν σου has "your", which no one prints.
- **Isaiah 3:12**: record (G καὶ οἱ ἀπαιτοῦντες "creditors" for "women": same letters, other vowels, read by Swete). NRSVUE and NET print it: 2 of 5. Was dropped in the first version.
- **Isaiah 3:24**: record (1QIsaᵃ adds בשת "shame" at the end). NRSVUE prints it (now with its "Q ms" note), CSB notes it, BSB prints it: 1 of 5. Swete has no words for the last line.
- **Isaiah 5:17**: record (G ἄρνες "lambs" for "strangers": כרים for גרים). NIV and NRSVUE print it; CSB and BSB note it: 2 of 5. 1QIsaᵃ and 4Q56 have the MT.
- **Isaiah 8:9**: two records.
  - (a) G γνῶτε "know, take notice" (דעו for רעו): NRSVUE only, 1 of 5. Three scrolls have the MT.
  - (b) New: 1QIsaᵃ has "gird yourselves and be shattered" once, where the MT repeats it. Only NRSVUE prints it once (its "Q mss" note): 1 of 5. Swete has two clauses, as the MT.
- **Isaiah 8:11**: record (1QIsaᵃ יסירנו "turn aside" for "instruct"). CSB prints it; NET notes it: 1 of 5. Abegg reads the suffix -נו; NET writes the form with -ני. Swete's ἀπειθοῦσιν "they disobey" is a third wording that no one notes.
- **Isaiah 9:7** (Heb 9:6): record (G μεγάλη "great is (his rule)" for "of the increase of"). NRSVUE and NET print it: 2 of 5. **Uncertain**: CSB's unnoted "The dominion will be vast, and its prosperity will never end" has the Greek's two clauses. I counted it as the MT because "vast" can render "increase". Counted with them, it is 3 of 5, variant preferred.
- **Isaiah 10:12**: record (G ἐπάξει "he will bring" for "I will punish"). NRSVUE prints it with a note, ESV and NET with none (a change of person); CSB notes it. NIV, CSB and BSB keep "I" after "he will say": 3 of 5, **variant preferred**. The majority rests on the pronoun rule.
- **Isaiah 11:15**: record (G καὶ ἐρημώσει "lay waste, dry up", והחריב, for "devote to destruction"). NRSVUE prints it with a note and NIV with none; BSB has it as an "Or" note: 2 of 5.
- **Isaiah 13:3**: **dropped**. All five supply "to execute my anger". Swete's πληρῶσαι τὸν θυμόν μου makes explicit what "for my anger" implies.
- **Isaiah 15:9**: two records, one for each Dimon (four words apart): 1QIsaᵃ דיבון "Dibon".
  - ESV, NRSVUE (now with "Q ms Vg" notes) and CSB print it; NET and BSB note it; NIV keeps Dimon: 3 of 5 each, **variant preferred**.
  - 1Q8 has דימון at the first place.
  - Swete has Δειμῶν, as the MT, so CSB's "some LXX mss" is a null G reading. Both records are partly verified for that reason only.
- **Isaiah 16:4**: record (G οἱ φυγάδες Μωάβ "the fugitives of Moab" for "my outcasts; Moab": same letters, other vowels and verse division, read by Swete). ESV prints it with a note, NIV, NRSVUE and NET with none; CSB and BSB keep "my": 4 of 5, **variant preferred**. Was dropped in the first version.
- **Isaiah 18:7**: record (1QIsaᵃ מעמ and Swete ἐκ "from a people" for "a people"). ESV, NIV and BSB print "from" with no note, which the next line's "and from a people" gives. So NRSVUE's and CSB's identical noted wording counts as the MT too: 0 of 5. **One of the least certain**: counted as following, it is 4 of 5, variant preferred.
- **Isaiah 19:7**: record, omission. Swete has one phrase, κύκλῳ τοῦ ποταμοῦ "around the river", and NRSVUE prints one "beside the Nile": 1 of 5. The scrolls have both phrases.
- **Isaiah 19:9**: record (1QIsaᵃ חורו "grow pale" for "white cloth"). CSB and NET print it with notes, NRSVUE and BSB with none: 3 of 5, **variant preferred**. 4Q56 agrees (last letter uncertain); 1Q8 has the MT letters (last letter uncertain). Swete has the MT noun (βύσσον).
- **Isaiah 19:13**: **dropped**. "Memphis" (Swete Μέμφεως) is the Greek name of Noph, printed by all five with no note; the scrolls have נף.
- **Isaiah 19:17**: **dropped**. NRSVUE's note gives the Greek sense (φόβηθρον) of the rare word "terror". 4Q56's "the waving of the hand" is noted by no one.
- **Isaiah 19:18**: record ("City of the Sun", החרס, in 1QIsaᵃ and 4Q56). NIV, NRSVUE (now with a note), CSB and NET print it; ESV notes it: 4 of 5, **variant preferred**. Swete's ἀσεδέκ ("of righteousness", CSB's note) is a third reading.
- **Isaiah 22:3**: **dropped**. Swete's πόρρω πεφεύγασιν "fled far" is the usual Greek for מֵרָחוֹק. ESV, CSB and NET print "fled far away" with no note; only NRSVUE credits it to the versions.
- **Isaiah 22:16**: two records (three unchanged words between); Swete is in the second person throughout.
  - (a) "his tomb": NRSVUE "a tomb" (Gk Vg) and ESV the same with no note; NIV, CSB and BSB print "your": 4 of 5, **variant preferred**. **Uncertain**: ESV's "a tomb" may be its own smoothing. Without ESV and NRSVUE, it is 2 of 5.
  - (b) "for himself" → "for yourself" (σεαυτῷ): ESV, NIV, NRSVUE and CSB: 4 of 5, **variant preferred**.
  - NET keeps the third person in both.
- **Isaiah 23:2**: record (1QIsaᵃ "your messengers crossed the sea" for "crossing the sea, they filled you"). CSB and NRSVUE (now "Q ms") print it with notes; NET's unnoted "whose agents" is counted with them: 3 of 5, **variant preferred**. **Uncertain**: NET keeps "who travel over the sea" too; without NET, it is 2 of 5. BSB also names the LXX, but Swete has "crossing the sea" with no "messengers" and nothing for "filled you" (null G text).
- **Isaiah 23:10**: two records.
  - (a) 1QIsaᵃ עבדי and Swete ἐργάζου "till" for "cross over": NIV prints it; CSB and NET note it: 1 of 5.
  - (b) New: NRSVUE's "O ships of Tarshish" for "like the Nile, daughter", marked "Cn, compare Gk". Swete has πλοῖα "ships" there: 1 of 5, partly verified. **Uncertain**: NRSVUE calls it a conjecture, and the Greek clause is free. Drop it if the Greek is taken as a free rendering.
  - Not recorded: "harbor" (an emendation).

## Peer review

30 records (the author's 31: 1 removed, 1 renamed, 1 changed in its counts, 1 changed in note and confidence) and the author's 5 dropped verses. The variant is now preferred in 14 records (was 13): Ecclesiastes 2:25, 8:10b, 9:2 (was 9:2b); Song of Solomon 7:9; Isaiah 9:7 (new), 10:12, 15:9a, 15:9b, 16:4, 19:9, 19:18, 22:16a, 22:16b, 23:2. peer.json parses and vmerge.py reports no errors. I read every verse in the rebuilt pack.md before the author's notes, and checked Swete Proverbs 29:39–40 in swete.json (Swete's Proverbs 31:21–22) and that swete.json has no Ecclesiastes.

**Rules applied.** The pronoun rule (change of person → followedBy for every translation that prints it), the letters rule, the pack 09 rule (an unnoted copy counts as following when most of those printing it have notes; a note does not count where most print the same words with none), and, for Ecclesiastes, which has no Greek in the data: a null-text G reading is kept only where a translation names the Greek (or the Hebrew it reflects) as reading the other text.

## Changes

- **isa-9-7 (Isaiah 9:7)**: CSB moved from notMentionedBy to followedBy. Now 3 of 5 (was 2), so **preferred changes from masoretic to variant** (G, LXX); note rewritten, still partly verified. CSB's unnoted "The dominion will be vast, and its prosperity will never end" is NET's noted "His dominion will be vast…" and NRSVUE's noted "Great will be his authority…": a predicate "vast/great" for the dominion and "no end" for the peace only. The Masoretic "to the increase of the government and of peace there is no end" (ESV, NIV, BSB) puts both under "no end" and cannot give a separate "will be vast". Two noted against one unnoted copy is the pack 09 rule, as CSB at 2 Chronicles 32:22.
- **eccl-9-2a (Ecclesiastes 9:2), removed**: NRSVUE's "(is) vanity" (הבל for הכל) is credited by its own note to the Syriac, with the Greek only compared ("Syr Compare Gk"); no other translation names a witness, and the Greek is not in the data. So no Q, G or S text stands behind it, as Proverbs 28:18 (NIV "see" the Septuagint) and Ezra 10:6 (NET "Cf." the LXX). It was masoretic (1 of 5).
- **eccl-9-2 (Ecclesiastes 9:2), renamed from eccl-9-2b**: the verse's only record now; counts unchanged (5 of 5, variant). Its note now says why NRSVUE's "vanity" is not recorded (as prov-21-6 in pack 19).
- **isa-22-16a (Isaiah 22:16)**: counts unchanged (4 of 5, variant); confidence raised to verified and the note rewritten. ESV's unnoted "you who cut out a tomb" puts the hewing in the second person where the Hebrew has "his tomb", so the pronoun rule counts it with NIV, CSB and BSB ("your tomb") and NRSVUE ("a tomb", Gk Vg), as "his" → "your" at Psalm 145:12. The author's "without ESV and NRSVUE, 2 of 5" no longer applies: NRSVUE has a note crediting the Greek, and without ESV it is still 3 of 5.

## Checked, no change (the points asked to be settled)

- **Isaiah 18:7** (0 of 5): consistent. "From a people" is printed by ESV, NIV and BSB with no note and by NRSVUE and CSB with notes. The next line's "and from a people" lets English supply the preposition (an ellipsis, the letters rule), and most of those printing it have no note, so the noted copies count as notedBy (the pack 09 rule, as NIV at 2 Samuel 22:36 and Psalm 107:29). The variant cannot be reached by any rule in use: even the 2 Chronicles 6:26 split gives 2 of 5.
- **Isaiah 23:2** (3 of 5): NET's "whose agents" comes only from the scroll's letters (מלאכיך; the Masoretic מלאוך is "they filled you"), and NRSVUE and CSB print "your messengers/agents" with notes, so NET counts (letters rule and pack 09 rule).
- **Isaiah 10:12** (3 of 5): ESV's and NET's unnoted "he will punish" for "I will punish" is a change of person outside any quotation, so followedBy (pronoun rule, as Proverbs 9:11). NIV, CSB and BSB keep "I" inside a supplied "he will say".
- **Isaiah 16:4** (4 of 5): Swete's οἱ φυγάδες Μωάβ reads the other vowels, so the Deuteronomy 28:22 drop does not apply. "The outcasts of Moab" (ESV with a note; NIV, NRSVUE, NET without) needs the construct and loses the Masoretic "my" (also a change of person), so the Masoretic vowels cannot give it. CSB and BSB keep "my refugees/fugitives".
- **Isaiah 3:12** (2 of 5): Swete's καὶ οἱ ἀπαιτοῦντες reads נֹשִׁים "creditors". NRSVUE (Gk) and NET (an emendation "with support from the LXX") print it. 1QIsaᵃ has ונשים, the same letters.
- **Isaiah 23:10b** (1 of 5): kept. The Greek has πλοῖα "ships" where the Hebrew has "like the Nile, daughter (of Tarshish)", and NRSVUE's "O ships of Tarshish" rests on that word. That is how NRSVUE's "Cn, compare Gk" counts as followedBy at Joshua 19:29, Psalm 53:5a and Proverbs 7:22. It is unlike 2 Samuel 13:16 and Psalm 35:16, where the Greek did not have NRSVUE's wording. Partly verified as the author has it.
- **Isaiah 8:9b** (1 of 5): kept. 1QIsaᵃ (all preserved) has "gird yourselves and be shattered" once, and NRSVUE prints it once with a note. A witness lacking a repeated clause is recorded as an omission when a translation follows it with a note (Leviticus 14:31, 2 Kings 18:17, 2 Samuel 6:4). The "pluses that repeat" drop rule covers a witness's added repetition, not this.
- **Ecclesiastes 8:10a** (0 of 5): kept. NET's tc note gives the Hebrew the LXX reflects, מוּבָאִים "brought" for וָבָאוּ "and they came": other letters, not only the vowels of "tombs". This follows Proverbs 18:19, kept because NET's note names the other Hebrew. NRSVUE's and NET's "approaching" is the conjecture קרבים, so "neither" is right.
- **Variant-preferred records**: each rests on wording the Masoretic text cannot give:
  - Ecclesiastes 2:25: "him" for "me", a change of person.
  - Ecclesiastes 8:10b: the bet of וישתבחו for the kaf of "forgotten".
  - Ecclesiastes 9:2: the plus "and the bad", a new item, not a repetition.
  - Song of Solomon 7:9: ושני "and teeth" for ישנים.
  - Isaiah 9:7: as above.
  - Isaiah 10:12: a change of person.
  - Isaiah 15:9a–b: a bet for the mem in the name (ESV, NRSVUE and CSB all with notes).
  - Isaiah 16:4: other vowels read by Swete.
  - Isaiah 19:9: the verb חורו for the noun "white cloth".
  - Isaiah 19:18: a het for the he.
  - Isaiah 22:16a–b: changes of person.
  - Isaiah 23:2: מלאכיך.
- **Drops agreed** (Ecclesiastes 10:1, Isaiah 13:3, 19:13, 19:17, 22:3).
  - 22:3: ESV, CSB and NET print "fled far away" with no note, so NRSVUE's note marks no difference (the pack 09 rule, as Psalm 23:6).
  - 19:13: "Memphis" is the place's Greek name, printed by all five with no note.
- **Other records**:
  - Proverbs 31:21 has the right Swete verse (29:40) for δισσὰς.
  - Ecclesiastes 2:25's Greek "drink" is a Greek guess at a rare word (NET) and is rightly not recorded.
  - Spans, scroll words, Swete words and the six translations were checked for every record against the pack.
- **No missed places found.** Greek and scroll differences that no translation prints or notes are left out, as the author did. Examples: 4Q106's "daughters of Jerusalem" at Song 3:11; Swete's "your" pomegranates at Song 8:2; 4Q56's "the waving of the hand" at Isaiah 19:17; Swete's "harshly bound" at 22:3.

No other changes.
