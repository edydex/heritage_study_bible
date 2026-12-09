# Review pack noted-06: note-only verses, Deuteronomy 17 to Joshua 8

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 06 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-06).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 21 records and 11 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Deuteronomy 17:8** — Draft deut-17-8. NET cites an added naming formula in several Greek recensions. That formula would identify the legal destination by a new purpose. Swete’s main text does not contain it.
- **Deuteronomy 17:20** — Drop. Samaritan supplies a throne in the kingship expression. The Hebrew already describes the duration of the same king’s reign.
- **Deuteronomy 18:5** — Draft deut-18-5. Swete and Samaritan explicitly put the act of standing before God. The six print the standing and ministry without this locative phrase.
- **Deuteronomy 18:15** — Drop. The shorter witnesses identify the prophet as coming from the addressees’ own kin. The additional Masoretic phrase emphasizes the same group.
- **Deuteronomy 20:17** — Draft deut-20-17. Samaritan includes the Girgashites within its reordered list. NET cites an addition at the end of a Greek list, which Swete’s main text does not show.
- **Deuteronomy 21:20** — Draft deut-21-20. Swete and Samaritan direct the parents’ testimony to the town’s men. All six specify the elders.
- **Deuteronomy 21:21** — Draft deut-21-21. Swete has the remaining people as the audience who will hear and fear. All six retain all Israel.
- **Deuteronomy 26:3** — Draft deut-26-3. Swete makes God the God of the worshipper speaking. The six keep the priest as the second-person addressee of the possessive.
- **Deuteronomy 27:4** — Draft deut-27-4. Samaritan names Gerizim as the location for erecting the stones. All six and Swete name Ebal. The location in 4Q33 is reconstructed.
- **Deuteronomy 28:20** — Draft deut-28-20. NET cites Greek witnesses with a third-person reference to God. NIV and BSB print that person and footnote the Hebrew first person. Swete itself keeps the first person.
- **Deuteronomy 28:23** — Drop. Swete uses singular heaven with a dative second-person relation. The Hebrew uses a second-person possessive. Both describe the same sky over the same addressee.
- **Deuteronomy 28:36** — Draft deut-28-36. Swete lists appointed rulers in the plural where all six name one king.
- **Deuteronomy 28:56** — Drop. The cited Greek intensifier heightens tenderness already emphasized by the paired Masoretic descriptions. Swete’s main text has no separate intensifier in this clause.
- **Deuteronomy 29:6** — Draft deut-29-6. NET cites a third-person Greek reading. Swete and the six have the divine speaker declaring his identity in the first person.
- **Deuteronomy 31:14** — Draft deut-31-14a, deut-31-14b. The Greek specifies the tent entrance both in the instruction and when it is carried out. NET notes the entrance wording. The six describe the tent generally.
- **Deuteronomy 32:3** — Drop. Samaritan marks the name with a preposition. The Hebrew call formula can already invoke or proclaim that name, so the form alone does not establish a different act.
- **Deuteronomy 32:4** — Drop. Swete names God in place of the rock image. It also renders the rock image as deity in verses 15, 18, 30 and 31, supporting a consistent interpretive rendering in this poem.
- **Deuteronomy 32:5** — Drop. Samaritan changes the verb from singular to plural. The Masoretic collective can already be rendered with a plural subject, as the translations do.
- **Deuteronomy 32:9** — Drop. The cited name Israel gives the same identity as Jacob or the people named in the Masoretic couplet. The witnesses rearrange or repeat that identification without adding a different group.
- **Deuteronomy 32:36** — Drop. Judging and vindicating are both available senses of the Masoretic verb. Swete’s choice does not establish a different underlying reading.
- **Deuteronomy 32:38** — Drop. The witnesses use plural gods as the agents of protection. The Hebrew can already carry those same gods forward from the preceding clause and describe their protection collectively.
- **Deuteronomy 33:23** — Draft deut-33-23. Swete and Samaritan predict Naphtali’s possession. NIV and BSB print that third-person statement, while the other four address Naphtali directly.
- **Deuteronomy 34:6** — Draft deut-34-6. Swete and the preserved plural ending in 4Q39 allow human buriers, where the six read a singular actor identified from context as the LORD. NET also cites Samaritan, but the pinned Samaritan manuscript is singular.
- **Joshua 2:15** — Draft josh-2-15a, josh-2-15b. Swete omits the rope and the separate explanation about Rahab’s house in the wall. NET notes both. All six retain both details.
- **Joshua 5:14** — Draft josh-5-14. Swete has an addressee pronoun where the Hebrew has a negative reply. NET follows the alternate reading in its reply introduction. The other five keep the negative.
- **Joshua 6:20** — Draft josh-6-20. Swete omits the initial shout and retains the one after the horns. NET prints the shorter sequence and identifies the omission in its note.
- **Joshua 6:26** — Drop. The Greek demonstrative already identifies Jericho, the city under discussion. The omitted name only makes the same reference explicit. The NET note does not cite Swete’s separate narrative addition after the curse.
- **Joshua 7:25** — Draft josh-7-25. Swete stops after Achan’s stoning. NET notes the shorter text but keeps the two actions against the others, as do the other five.
- **Joshua 7:26** — Draft josh-7-26. Swete omits the statement that the stone heap still stands. It keeps the separate statement that the place name survives. All six retain both time references.
- **Joshua 8:24** — Draft josh-8-24. Swete omits the explicit means of killing those outside the city. NET notes this omission and keeps the sword along with the other five.

## Peer review (Claude)

21 records (the author's 21: 4 changed, 17 unchanged; none added or removed) and 11 dropped verses (all agreed). No preferred reading changes: all 21 are Masoretic (deut-28-20 and deut-33-23 NIV only, josh-5-14 and josh-6-20 NET only, 1 of 5; the rest 0 of 5). vmerge.py, run on a copy outside the pack, reports no errors.

- **deut-34-6**: Q text "קברו" → "ויקברו" (the whole word with the brackets removed, as the brief says; vmerge could not find the partial word); dataset transcription corrected to [וי]קברו. BSB moved from notMentionedBy to notedBy ("SP and some LXX manuscripts they buried him"). Note rewritten: MS CBL 751 has the singular ויקבר, and Mas1c preserves ויקבר with the MT. Confidence raised to verified: every recorded reading is in the data.
- **deut-27-4**: span widened to בְּהַר עֵיבָל and S text "גריזים" → "בהרגריזים": MS CBL 751 writes "on Mount Gerizim" as one word, so "גריזים" is not a word of the Samaritan text (vmerge error). Glosses and note rewritten; Swete has Γαιβάλ with the MT.
- **deut-21-20**: span cut to זִקְנֵי alone; the preposition אֶל is the same in the Samaritan (as num-22-13 in noted-05). S text "אל אנשי" → "אנשי"; the Greek dative τοῖς ἀνδράσιν stays (it carries the "to"). Note rewritten.
- **deut-29-6**: note adds that 4Q39 preserves כי אני with the MT and Swete has ἐγώ.

Checked, no change: deut-17-8 (Swete's ἐκεῖ renders בּוֹ; the name formula is not in Swete, text null), 18-5 (ἔναντι κυρίου τοῦ θεοῦ / לפני יהוה אלהיך after לַעֲמֹד; the Greek and Samaritan "and to bless" is noted by no one), 20-17 (Swete's list has six names; the Samaritan Girgashites follow the Hittites in its own order), 21-21 (καὶ οἱ ἐπίλοιποι for "and all Israel"), 26-3 (a change of person printed by no one; 4Q38a has only אלוה[, the suffix reconstructed), 28-20 (NIV and BSB "him" are a change of person, followedBy by the pronoun rule; Swete has με, text null), 28-36 (τοὺς ἄρχοντάς σου, plural rulers), 31-14a and b (παρὰ τὰς θύρας in both places), 33-23 (NIV and BSB "he will", a change of person; CSB notes it), josh-2-15a and b (Swete ends at τῆς θυρίδος), 5-14 (NET prints the לו reading), 6-20 (NET prints the shorter text with a note), 7-25, 7-26 (the first "to this day" is about the heap, a different fact from the name, so not a mere repetition), 8-24 (Swete keeps εἰς τέλος for עַד תֻּמָּם and lacks the sword clause).

Drops agreed: Deuteronomy 17:20 (the Samaritan "throne of" makes explicit what "over his kingdom" means), 18:15 (the Greek and Samaritan lack מִקִּרְבְּךָ, a repetition beside "from your brothers"; NET prints it, as Numbers 1:22 in noted-03), 28:23 ("heaven will be to you" is the Greek's way of saying "your heavens"), 28:56 (Swete has no σφόδρα; "very" repeats the verse's superlative), 32:3 (קרא בשם can also mean "proclaim the name"; all six print "proclaim"), 32:4 (θεός for "Rock", the Greek's rendering throughout the song), 32:5 (the Samaritan plural verb has the same people as subject; same person, as Exodus 39:3 and Leviticus 4:29), 32:9 ("Israel" repeats "Jacob" and "his people"), 32:36 (κρινεῖ is a sense of יָדִין; NET prints "judge" for the Hebrew), 32:38 (the Samaritan and Greek "let them be" have the same gods, the "rock" of v. 37, as subject; ESV, NIV, NRSVUE, NET and BSB print "them" as English for the singular, CSB prints "it" and notes "them"; a change of number in the same person), Joshua 6:26 (Swete lacks "Jericho", which names the city "this city" already means).

No other changes.
