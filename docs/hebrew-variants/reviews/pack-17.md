# Review pack 17: Psalms 10 to 69 (31 verses)

Same method as pack 01. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = 17).

## Author review

31 records from 28 verses; 3 verses dropped (23:6, 35:16, 69:23). "MT" = Masoretic text; "five" = ESV, NIV, NRSVUE, CSB, NET. The variant is preferred (3 or more of the five) in 10 records: 18:13, 18:42, 19:4, 24:6, 28:8, 36:1, 38:19, 44:4, 48:14, 68:28. Ids use the prefix `ps-`; `hebrewRef` is set wherever the Hebrew verse number differs. vmerge.py (run on a copy) reported no errors.

**Swete here** is Codex Vaticanus in the Greek numbering (Hebrew 10:5 = Swete 9:26; from Psalm 11 on, one psalm lower, with titles counted as verse 1). The mapped verse was checked against its neighbours in every case and was right; each record names the Swete verse. Apparatus scraps are pasted into 23:7, 24:22, 36:28, 40:3 and 48:12; 48:12 carries the Sinaiticus/Alexandrinus plus used at 48:14. Digitization slips copied as printed: 67:29 ἔυτειλαι (for ἔντειλαι), 68:24 υῶτον (for νῶτον). **Scrolls**: Q readings only at 38:19 and 69:10 (4QPsᵃ, 4Q83, preserved). Elsewhere the scrolls have the Masoretic letters (5/6Ḥev 1b at 10:5, 18:42, 23:6, 31:10; 4Q85 at 18:13; 4Q83 at 35:16) or only reconstruction (11Q7 at 19:4, 4Q83 at 36:1 and 53:5, 4Q85 and 4Q98d at 42:4, 1Q12 at 44:4); this is said in notes. **Rules applied**: wording the five print alike is counted alike; a person or pronoun change with the same referent is recorded only when the five split (Exodus 23:25), and an unnoted one is counted as English (1 Chronicles 16:38); a Greek sense for a rare word is not a different text; vocalization differences are recorded only where Swete (or its apparatus) reads them; null G text with "some LXX manuscripts" where Swete is complete and lacks the reading.

- **10:5**: record (G ἀνταναιρεῖται "are taken away" for מָרוֹם "on high", the same letters with other vowels). NIV only: 1 of 5. NET's "He has no regard for your commands" counted as a free rendering of the MT.
- **18:13**: record, omission of "hailstones and coals of fire" (Swete 17:14 lacks them). NIV, NRSVUE (notes), CSB (no note on it) and NET (tc, "accidentally added") print the shorter line: 4 of 5, **variant preferred**. 4Q85 preserves ...ל and אש with the MT. Not recorded: CSB's "from heaven" (LXX ἐξ οὐρανοῦ) for "in the heavens", which NIV and BSB print with no note; a preposition that does not change the sense. **Uncertain**: if that counts, a second record at 0–1 of 5.
- **18:42**: record (G λεανῶ αὐτούς "I will grind them", a dalet for the resh of אֲרִיקֵם). NIV, CSB (notes) and NET ("beat them underfoot", by its tc note naming only 2 Samuel 22:43): 3 of 5, **variant preferred**; partly verified. 5/6Ḥev 1b preserves אריקם (MT). **Uncertain**: NET decides the count.
- **18:43**: record ("peoples" for "people"). NRSVUE only, citing Gk Tg; Swete 17:44 has singular λαοῦ, so G "some LXX manuscripts", text null; partly verified. Kept because the letters differ.
- **19:4**: record (G ὁ φθόγγος αὐτῶν "their sound" = "their voice" for "their line"). All five print voice/message (ESV with no note in the pack): 5 of 5, **variant preferred**.
- **20:9**: record on יַעֲנֵנוּ (G imperative "and answer us" for "may he answer us"). NRSVUE only; NIV and BSB "Answer us" with no note counted as English for the third-person wish. All five take "the king" as object of "save" (the Greek's division, same words and vowels): not recorded. 1 of 5; partly verified. **Uncertain**: could be dropped as a person change with one referent, or 2 of 5 with NIV.
- **23:6**: dropped. All five and BSB print "dwell", only CSB with a note ("MT reads will return to"); וְשַׁבְתִּי has the letters and vowels of ישב with the yod unwritten (the 1 Samuel 15:5 rule), and Swete's "my dwelling" has that sense; 5/6Ḥev 1b has ושבתי. **One of the least certain**: if "dwell" is the Greek's other vocalization (as 2 Samuel 22:3), it is 5 of 5, variant preferred.
- **24:6**: record (G "the face of the God of Jacob" for "your face, O Jacob", over two words). ESV, NRSVUE, CSB print the Greek; NIV and BSB "your face, (O) God of Jacob" (Syriac, two Hebrew mss) counted with them (the face is God's in both): 4 of 5, **variant preferred** (3 without NIV). NET keeps the MT.
- **25:21**: record, addition of G Κύριε "O Lord". NIV prints, BSB notes: 1 of 5. Kept because four of the five do without it (1 Samuel 8:8). Sinaiticus omits it (apparatus).
- **28:8**: record (G "of his people", לעמו for לָמוֹ). All five print "his people", NIV and NRSVUE with no note: 5 of 5, **variant preferred**.
- **31:10**: record (G ἐν πτωχίᾳ "in poverty/affliction" for "my iniquity"). NRSVUE (note) and NIV ("affliction", no note; letters rule): 2 of 5; CSB notes. 5/6Ḥev 1b has the MT letters.
- **34:5**: two records. (a) the verbs read as commands (other vowels; Swete imperatives): NRSVUE and NET print, CSB notes: 2 of 5. (b) "your faces" for "their faces": NRSVUE and NET: 2 of 5. Split because CSB's note covers only the verbs. **Uncertain** in form: could be one four-word record.
- **35:16**: dropped. NIV's "maliciously mocked" takes the Greek's sense ("sneered at me with sneering") for the obscure לַעֲגֵי מָעוֹג; NRSVUE's line is a conjecture (Cn); 4Q83 preserves מעוג (MT). **Uncertain**: as a record, NIV only.
- **36:1**: record (G ἐν ἑαυτῷ "within himself" = "his heart" for "my heart", over בְּקֶרֶב לִבִּי). ESV (note, "compare" Septuagint), NRSVUE ("their hearts") and NET ("to the core") with no note: 3 of 5, **variant preferred**; partly verified. **One of the least certain**: two of the three counted by wording alone; with ESV only it is 1 of 5.
- **37:20**: record (Q pesher "like the burning of an oven" for "like the glory of the pastures"). NET only. 4Q171 is not in the dataset, so Q text null (siglum 4QpPsᵃ (4Q171); NET says 4QpPs37); Swete has the MT sense. Partly verified; kept because the letters differ.
- **37:28**: record over לְעוֹלָם נִשְׁמָרוּ. NIV prints "Wrongdoers will be completely destroyed" ("See Septuagint"). Swete keeps the MT line and adds ἄμωμοι ἐκδικηθήσονται "the blameless will be avenged", so G "some LXX manuscripts", text null: 1 of 5; partly verified. **Uncertain** in form: could instead be an addition of the Greek's extra line with NIV as neither (0 of 5).
- **37:35**: record (G "like the cedars of Lebanon" for "like a luxuriant native tree"). NRSVUE only ("Gk; meaning of Heb uncertain"). Its "towering" (Greek sense of the rare מִתְעָרֶה) not recorded. **Uncertain**: if this is a Greek guess at rare words (1 Kings 6:4), drop.
- **37:36**: record (G "and I passed by" for "and he passed away"). NRSVUE, CSB: 2 of 5. NET's "one passes by" counted as an impersonal rendering of the MT.
- **38:19**: record (4QPsᵃ חנם "without cause" for חַיִּים "vigorous"; preserved). NIV (note), NRSVUE and NET (same sense, no note; letters rule): 3 of 5, **variant preferred**. Swete has ζῶσιν (MT).
- **41:2**: record (G active "may he bless him" for the passive "he will be blessed"). BSB prints, NET's tc notes; 0 of 5. The pack header ("printed by NET") was wrong: NET follows the written Hebrew. **Uncertain**: if the active is only the translator's voice (1 Samuel 1:18a), drop; kept because the Greek adds an object.
- **42:4**: two records. (a) G "in the place of the tent" (סך as "shelter", other vowels) for "with the throng": NIV prints, NET notes: 1 of 5. (b) G θαυμαστῆς "wonderful" (אדיר) for אֶדַּדֵּם: NIV ("the Mighty One") and NET ("great throng", by its note) print: 2 of 5. Both partly verified. **Uncertain**: rare words; the Greek may be guessing, in which case drop both.
- **44:4**: record (G "and my God, who commands", the same letters divided אלהי מצוה, for "O God; command"). NIV, NRSVUE, CSB with notes: 3 of 5, **variant preferred**; NET notes; BSB "O God, who ordains" counted neither.
- **48:14**: record ("forever", עלמות read as one word, for "over death"). ESV, CSB (notes) and NRSVUE (no note) print it: 3 of 5, **variant preferred**. Swete's main text lacks the clause; its apparatus (in the 48:12 entry) gives ℵ A R T adding αυτος ποιμανει ημας εις τους αιωνας, so G "some LXX manuscripts", text null; partly verified. NET has no wording for the phrase (counted with the MT). **One of the least certain**: it rests on Swete's apparatus; without it, the Deuteronomy 28:22 rule (no witness text, no record) would drop it.
- **50:11**: record (G "birds of the heaven" for "birds of the mountains"). NRSVUE only.
- **53:5**: two records. (a) G ἀνθρωπαρέσκων "men-pleasers" (חנף?) for "him who encamps against you": NRSVUE's "the ungodly" (Cn, compare Gk) counted as following (as 2 Samuel 15:20): 1 of 5; partly verified. (b) G "they were put to shame" for "you put them to shame": NRSVUE only.
- **68:23**: record (G βαφῇ "may be dipped" for "shatter"). NRSVUE ("bathe", note) and BSB ("dipped", no note); CSB notes "dip" but prints "wade", as NIV does: 1 of 5.
- **68:28**: record (G "Command, O God" for "your God has commanded": other vowels and no "your"). ESV, NIV (notes) and NRSVUE (same words, no note): 3 of 5, **variant preferred**. CSB and NET keep the MT.
- **68:35**: record (G "his" holy places for "your" sanctuaries). ESV and NRSVUE print with notes: 2 of 5. Same referent, kept because the five split (Exodus 23:25).
- **69:10**: record (4QPsᵃ ואך "and I struck", preserved, and G "and I bowed down" for "and I wept"). NRSVUE prints "humbled my soul" (Gk Syr); ESV's "wept and humbled" keeps the MT verb and supplies the other, counted as MT: 1 of 5; partly verified (sense of ואך).
- **69:23**: dropped. NIV ("their backs be bent forever", no note) and BSB (LXX; Romans 11:10) print the Greek's sense for the rare הַמְעַד and for "loins"; no witness has other letters. **One of the least certain**: as a record, NIV only (1 of 5).
- **69:26**: record (G προσέθηκαν "they added" for "they recount"). NRSVUE only ("attack still more"). The Greek's "my wounds" is noted by no one.

## Peer review

29 records (31 from the author: 2 removed, 1 reshaped, 1 replaced, 3 others changed) and 5 dropped verses (the author's 23:6, 35:16 and 69:23, plus 10:5 and 37:35). The variant is still preferred in the same 10 records: 18:13, 18:42, 19:4, 24:6, 28:8, 36:1, 38:19, 44:4, 48:14, 68:28. peer.json parses and vmerge.py reports no errors. I read every verse in pack.md before the author's notes. I also read Swete's apparatus scraps in swete.json for the entries 17:11, 17:36, 18:10, 23:7, 24:22, 33:16, 34:18, 36:28, 37:12, 40:3, 41:10, 43:14, 48:12, 53:8, 67:19, 68:6 and 68:33 (Greek numbering). The pronoun rule settled after pack 16, added to the author brief during this review, is applied throughout.

## Changes

- **ps-10-5 (Psalms 10:5), removed and dropped**: the Greek ἀνταναιρεῖται, "are taken away", is the Greek's sense for מָרוֹם, "on high" (the root also means "lift off, remove"). It shows no other letters or vowels. No vowels for the letters מרום give a passive "is removed", and 5/6Ḥev 1b has the Masoretic letters. NIV's "rejected by him" ("See Septuagint") is NIV's inference from that Greek sense (1 Chronicles 29:4, 1 Samuel 1:18a). NET's unnoted "He has no regard for your commands" gets nearly the same sense from the Hebrew. It was masoretic (1 of 5), so no preferred reading changes.
- **ps-37-35 (Psalms 37:35), removed and dropped**: the Greek "like the cedars of Lebanon" is the Greek's own picture for obscure words: "Lebanon" has no letters in רַעֲנָן. NRSVUE is the only one that prints it. Its note sets the Greek against no Hebrew wording and only calls the Hebrew's meaning uncertain, so no translation prints or notes it as a different text. This is 1 Kings 6:4 (NRSVUE, Greek, Hebrew uncertain) and 2 Chronicles 3:10. It was masoretic (1 of 5).
- **ps-37-28 (Psalms 37:28), reshaped**:
  - Was: a two-word substitution with null G ("some LXX manuscripts", glossed with NIV's line).
  - Now: an addition after נִשְׁמָרוּ (19QJA) of Swete's main-text line ἄμωμοι ἐκδικηθήσονται, "the blameless will be avenged".
  - Why: at the place NIV replaces, Swete has the Hebrew line (εἰς τὸν αἰῶνα φυλαχθήσονται), and nothing in the data has NIV's wording. So the null-G substitution claimed a Greek reading that is not there (2 Samuel 13:34b in pack 08). The Greek's own text here is the added line, which NIV's "See Septuagint" points to.
  - Count: NIV prints neither the Hebrew line nor the Greek's, so it moves from followedBy to neither. 0 of 5, masoretic (it was 1 of 5). Partly verified, because NIV's note does not quote the Greek.
- **ps-41-2 (Psalms 41:2), replaced**:
  - Removed: the author's record on the passive יאשר (G μακαρίσαι αὐτὸν, "may he bless him"; BSB followed, NET noted; 0 of 5). Under the pronoun rule, a passive turned active with the subject from the context is a voice recast and counts as the Hebrew. So BSB's "He will bless him" counts as the Hebrew, and the Greek's active is the same recast. Only NET's tc note is left, which does not make it a different text (1 Samuel 1:18a).
  - New record, a place the author missed: תִּתְּנֵהוּ, "do not give him" (19evR), is said to the LORD. Swete has μὴ παραδοῖ αὐτὸν, "may he not hand him over", in the third person like the verse's other verbs. NIV ("he does not give them over") and BSB print the third person with no note. That is a change of person, so both are followedBy under the pronoun rule. 1 of 5, masoretic, verified. The textNote and note say why the voice is not recorded.
- **ps-20-9 (Psalms 20:9)**:
  - NIV ("Answer us when we call!") and BSB ("Answer us"), both with no note, move from notMentionedBy to followedBy. A command to the LORD in place of the Hebrew's third-person "may he answer us" is a change of person, which the pronoun rule counts with or without a note.
  - Now 2 of 5 (NIV, NRSVUE), still masoretic. Confidence is now verified, and the note was rewritten.
  - The one-word span (יַעֲנֵנוּ) is kept. ESV, CSB and NET also take "the king" as the object of "save" with no note, so that division is not recorded.
- **ps-18-13 (Psalms 18:13)**: preferred.witnesses was an empty list, so the merged record would name no witness. It is now G LXX, as in the other variant-preferred omissions with null G text (2sam-6-4, 2sam-17-28b, 1chr-15-18a, neh-9-22). The count does not change.
- **ps-36-1 (Psalms 36:1)**: NRSVUE's remark and the record's note now say what the count rests on. NRSVUE's "their hearts" for "my heart" is a change of person (pronoun rule). NET's "to the core" has no pronoun, counts by its wording, and is the third (2 of 5 without it). The count is unchanged: 3 of 5, variant, partly verified.
- **Psalms 35:16 (dropped), reason corrected**: the "uncertain" clause said that as a record it would be NIV only (1 of 5). As a record, NRSVUE's Cn ("compare Gk") would count if the Greek were taken to read other letters (Joshua 19:29). NET's unnoted "they taunted me relentlessly" could then be a third, so up to 3 of 5. The reason now says so, and the drop stands.

## Checked, no change

- **23:6 drop agreed**:
  - The written letters and vowels of וְשַׁבְתִּי are those of ישב's perfect with its first letter not written, as וַיָּרֶב was read from ארב at 1 Samuel 15:5 (removed in pack 06).
  - ESV, NIV, NRSVUE and NET print "dwell" with no note, although they note Greek readings elsewhere in this pack. So CSB's note marks no different meaning (2 Samuel 3:18, pack 09 rule).
  - Swete's τὸ κατοικεῖν με is an infinitive with the same sense, and 5/6Ḥev 1b has ושבתי.
  - Counting "dwell" as the Greek's other vowels (Ezra 8:17) would make it 5 of 5, variant. I did not, because four of the five, with no note, read it as the Hebrew.
- **48:14 kept as the author has it** (G text null, "some LXX manuscripts", 3 of 5, variant):
  - Swete's main text (B) lacks the clause. The scrap in the 48:12 entry gives Sinaiticus, A, R and T adding "he will shepherd us forever". It is quoted only in textNote, as at Ezra 8:10 (pack 15).
  - "Forever" is the same letters, עלמות, read as one word. The scrap is Greek in the data that reads it, so the Deuteronomy 28:22 rule is met.
  - ESV and CSB name the Septuagint. NRSVUE's unnoted "forever" cannot come from "over death", and two of the three that print it have notes (pack 09).
- **18:42 kept** (3 of 5, variant, partly verified):
  - NIV and CSB print it with notes.
  - NET's "beat them underfoot" (its tc note names only 2 Samuel 22:43) is wording that "I emptied them out" cannot give. It has the same sense as NIV's and CSB's "trample", so it is counted alike (pack 09).
  - 5/6Ḥev 1b has the Masoretic אריקם.
- **69:23 drop agreed**:
  - σύνκαμψον "bend" and νῶτον "back" are the Greek's senses for the same two words. No witness in the data has other letters, and no vowels make הַמְעַד "bend".
  - NIV (no note) and BSB (note) print the Greek as Romans 11:10 quotes it, and a New Testament quotation is not a witness (1 Chronicles 29:4).
- **35:16 drop agreed**:
  - The Greek's "sneered at me with sneering" is its sense for the obscure לַעֲגֵי מָעוֹג, and 4Q83 preserves מעוג.
  - NRSVUE marks its own line as a conjecture rather than a Greek reading, as at 1 Samuel 15:32 (pack 06). Joshua 19:29 does not apply, because no Greek letters show at the place.
- **42:4a and 42:4b kept** (1 of 5 and 2 of 5):
  - Unlike 37:35, NET's tc note treats "shelter" (other vowels for סך) and "majestic" (אדיר, a resh for the dalet) as readings of the text that the LXX may support.
  - θαυμαστῆς is an adjective and cannot be a sense of the verb אֶדַּדֵּם.
  - NIV prints both.
- **34:5a and 34:5b kept as two records**: CSB's note covers only the verbs and NRSVUE's only "their", so the notes separate the places (1 Kings 2:5 in pack 09). Both are changes of person, and the counts are unchanged (2 of 5 each).
- **Other variant-preferred records**: each count rests on wording the Hebrew cannot give.
  - 18:13, 4 of 5: NIV and NRSVUE have notes, NET a tc note. CSB's unnoted loss of a whole line is not English style.
  - 19:4, 5 of 5: "voice" cannot come from קַוָּם.
  - 24:6, 4 of 5: 3 without NIV.
  - 28:8, 5 of 5: "his people" needs the ayin of לעמו.
  - 38:19, 3 of 5: NIV has a note. NRSVUE's and NET's "without cause" cannot come from חַיִּים. 4Q83 preserves נם.
  - 44:4, 3 of 5: all three have notes.
  - 68:28, 3 of 5: ESV and NIV have notes. NRSVUE's command is a change of person.
- **Other records checked, no change**: 18:43, 25:21, 31:10, 37:20, 37:36, 50:11, 53:5a, 53:5b, 68:23, 68:35, 69:10 and 69:26.
  - At 68:35 ("your" to "his") and 37:36 ("he" to "I") the pronoun rule gives the authors' counts.
  - NET's "one passes by" at 37:36 stays in the third person and counts as the MT.
- **Not recorded**:
  - CSB's "from heaven" at 18:13: a preposition with the same sense, which NIV and BSB print with no note.
  - Places noted by no one: Swete's "my wounds" at 69:26, "your king" at 20:9, "the beauty of the field" at 50:11, and the lack of "and keep him alive" at 41:2.

No other changes.

## Sweep for the rules settled after this pack

- ps-18-13: CSB moved from followedBy to notMentionedBy. It prints the shorter line with no note on this omission (its only note is on "from heaven"), and an unnoted omission of a repetition ("hailstones and coals of fire", repeated from verse 12) counts as English style (omission rules, as 2 Samuel 17:28b and Nehemiah 9:22). Now 3 of 5 (was 4), variant as before; note rewritten.
- ps-38-19: NRSVUE stays in followedBy and now cites "Q ms" (new-notes rule: its note "Q ms: MT my living foes" is only in the second crawl). Still 3 of 5, variant; note rewritten.
- ps-69-10: ESV moved from notMentionedBy to neither. Its "wept and humbled my soul" prints the Hebrew verb together with NRSVUE's noted "humbled my soul with fasting", and no note in the pack gives "humbled" for the Hebrew (both readings printed → neither, Jeremiah 41:9; wording printed alike is counted alike). Now 1 of 5 with 1 neither (was 1 of 5), still masoretic; note rewritten, still partly verified.
- ps-37-20: **removed and dropped** (commentary-scroll rule; no witness text, no record). 4Q171 (4QpPsᵃ) is now in the data, and frag f1+3_4iii line 5 preserves ו אוהבי יהוה כ יקר כורים: the resh of the Masoretic כיקר, not the dalet of NET's quoted כיקוד, and כורים (the Masoretic כרים with a vav), with commentary about flocks. So the null Q reading cannot be given text, and no Q, G or S text in the data reads NET's "like the burning of an oven". It was masoretic (NET only, 1 of 5), so no preferred reading changes. The scroll's "those who love" for "enemies" is noted by no one.
No other changes.
