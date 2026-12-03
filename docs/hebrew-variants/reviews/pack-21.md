# Review pack 21: Isaiah 27 to Jeremiah 9 (32 verses)

Same method as pack 01. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = 21).

## Author review

31 records from 27 verses; 5 verses dropped (Isaiah 27:8, 30:8, 32:1, 32:12; Jeremiah 2:16). "MT" = Masoretic text; "five" = ESV, NIV, NRSVUE, CSB, NET. The variant is preferred (3 or more of the five) in 14 records: Isaiah 34:13, 36:5, 37:27a, 37:27b, 48:10, 49:12, 49:17, 54:9, 64:7, 66:18, 66:19a; Jeremiah 3:1a, 3:8, 9:6. 26 records are verified, 5 partly verified (Isaiah 37:27a, 66:18; Jeremiah 3:8, 8:18, 9:3). vmerge.py reported no errors. Ids use `isa-` and `jer-`; `hebrewRef` is set for Isaiah 64:7 and Jeremiah 9:3, 9:6, 9:10.

**Revision (rebuilt pack).** This is the second author pass. The first pack had no Swete Isaiah and lacked NRSVUE's "Q ms" notes (old pack kept as `pack-v1.md`). Changes:
- Swete's Greek text was added to the Isaiah G readings at 34:13, 42:24, 52:5b, 64:7, 65:7, 66:2, 66:19a and 66:19b; these are now verified. The 66:2 span was widened to "and all these came to be" to match the Greek.
- Two Isaiah G readings stay null: 37:27a (Swete has no "scorched") and 66:18 ("know" is only in Sinaiticus, per Swete's apparatus). Their sigla are "some LXX manuscripts".
- Isaiah 57:11 is now a record, because Swete reads the other vocalization (παρορῶ "I overlook"). Isaiah 30:8 stays dropped: Swete has "forever", not "witness".
- NRSVUE's "Q ms" cites were added at 37:27a, 37:27b and 49:12; it already printed the scroll reading in all three. The rebuilt pack has no NRSVUE scroll note at 37:20, 37:25 or 52:5a, so NRSVUE stays in notMentionedBy there.
- The counts did not change: no record moved between variant and Masoretic.

**Swete here.** Swete's Isaiah follows the English verse numbers in every verse here. Isaiah 64:7 is Swete 64:7 (Hebrew 64:6), and each verse was checked against its neighbours. Apparatus scraps were used at 37:27 (in the 37:36 entry: nothing on "scorched") and 66:18 (in the same entry: Sinaiticus + επισταμαι). Greek Isaiah is free in many verses here (27:8, 33:1, 36:5, 37:25, 48:10, 49:12 "Persians"). A different Greek wording was recorded only where a translation prints or notes it. Swete's Jeremiah also follows the English numbers here (9:3, 9:6 and 9:10 are Swete 9:3, 9:6 and 9:10, Hebrew 9:2, 9:5 and 9:9). Swete has no separate Jeremiah 2:37 (its 2:36 holds it). Jeremiah 3:1a is noted at the verse, so it is a verse record, not the edition label. Digitization slips are copied as printed (52:5 Δἰ).

**Scrolls** used: 1QIsaᵃ at 33:1, 34:13, 36:5, 37:20, 37:25, 37:27 (twice), 48:10, 48:11, 49:12, 49:17, 52:5, 54:9. Scrolls with the MT wording, a third wording, or the words only in reconstruction are named in each record's note (1QIsaᵇ, 4QIsaᵇ ᶜ ᵈ ᶠ ᵍ, 4QJerᵃ ᶜ). Jeremiah 3:8 has a null Q reading: BSB cites the scrolls, but the dataset has no scroll for that verse.

**Rules applied.**
- Wording the five print alike is counted alike: 33:1, 34:13, 48:10, 54:9, 8:18.
- A change of person counts as following, with or without a note: 36:5, 42:24, 48:11, 65:7, 3:8, 9:10. A referent made explicit counts as the MT: 48:11 "my name", which Swete also has.
- Unnoted shorter wording is English style: Jeremiah 3:1a.
- Letters rule for unnoted wording the MT cannot give:
  - CSB at 37:20;
  - ESV and NET at 37:27a;
  - NET at 37:27b, 52:5a and 64:7;
  - ESV at 3:8 and 3:23;
  - CSB at 9:3.

- **Isaiah 27:8**: dropped. NIV's "See Septuagint" is about the meaning of an obscure word (בְּסַאסְּאָה). Swete's μαχόμενος "fighting" is the Greek's sense for it, in a free line; 1QIsaᵃ has the MT's letters.
- **Isaiah 30:8**: dropped (Deuteronomy 28:22 rule; checked again with Swete). "As a witness" (לְעֵד) for "forever" (לָעַד) is the same letters with other vowels. 1QIsaᵃ and 4QIsaᶜ have לעד, and Swete has καὶ ἕως εἰς τὸν αἰῶνα with no "witness"; ESV cites "Greek versions" (not the Septuagint). **One of the least certain**: ESV, NIV, NRSVUE and NET print "witness", so as a record it would be 4 of 5, variant preferred.
- **Isaiah 32:1**: dropped. The note is about the lamed of וּלְשָׂרִים; Swete's καὶ ἄρχοντες and all five ("princes will rule") mean the same.
- **Isaiah 32:12**: dropped. All five print the command "Beat your breasts" (NET "Mourn"), English for the participle after 32:11's commands. Swete's κόπτεσθε renders it the same way, and only NRSVUE notes it (wording all five print alike, as Psalm 23:6 in pack 17). 1QIsaᵃ has סופדים. **Uncertain**: if the participle is taken as third person ("they lament"), all five follow the Greek, 5 of 5.
- **Isaiah 33:1**: record (1QIsaᵃ ככלותך "when you finish" for the rare כַּנְּלֹתְךָ). All five and BSB print "finish/stop". NET says it follows the scroll, but its wording equals the others', so it is notedBy: 0 of 5. Swete paraphrases. **Uncertain**: counting NET as following gives 1 of 5; dropping it is also possible.
- **Isaiah 34:13**: record (1QIsaᵃ חצר and Swete αὐλὴ "court" for חָצִיר "grass"). All five print "abode/home/live", and CSB and NET say the MT means "grass", so the unnoted ESV, NIV and NRSVUE count by the letters rule: 5 of 5, **variant preferred**. Now verified (the Greek is read). **One of the least certain**: NET mentions a second sense of חָצִיר, "settlement"; if "abode" can come from the MT, it is 0 of 5.
- **Isaiah 36:5**: record (1QIsaᵃ אמרתה "you said" for "I said"). All five print the second person (a change of person): 5 of 5, **variant preferred**. Swete has no verb of saying.
- **Isaiah 37:20**: record, an addition (1QIsaᵃ אלוהים "God"). NIV (note) and CSB (no note) print it: 2 of 5. Swete has "you are God alone" with no "LORD" (in textNote). There is no NRSVUE scroll note in the rebuilt pack.
- **Isaiah 37:25**: record, an addition (1QIsaᵃ זרים "foreign"). NIV and CSB print it, NET notes it: 2 of 5. Swete's line differs and has no "foreign". No NRSVUE scroll note.
- **Isaiah 37:27**: two records.
  - (a) 1QIsaᵃ הנשדפ "scorched" for וּשְׁדֵמָה "and a terraced field". All five print scorched/blighted/blasted (NRSVUE now with "Q ms"): 5 of 5, **variant preferred**. G null with sigla "some LXX manuscripts": Swete has "dry grass … field grass", and its apparatus has nothing on "scorched". Partly verified.
  - (b) 1QIsaᵃ קדימ "east wind" for קָמָה "standing grain". NRSVUE ("Q ms"), CSB and NET print it; ESV, NIV and BSB keep "before it is grown": 3 of 5, **variant preferred**.
- **Isaiah 42:24**: record (Swete ἡμάρτοσαν "they sinned" for "we sinned"). NRSVUE only: 1 of 5. 1QIsaᵃ has the MT.
- **Isaiah 48:10**: record (1QIsaᵃ בחנתיכה "I have tested you" for "I have chosen you"). All five print tested/tried/purified (CSB and NET with notes): 5 of 5, **variant preferred**. Swete's ἐξειλάμην "I took you out" is neither wording. **Uncertain**: if בָּחַר can itself mean "test" here (an Aramaic sense), the unnoted ESV, NIV and NRSVUE are the MT and the count falls.
- **Isaiah 48:11**: record (1QIsaᵃ איחל "(how) should I be profaned"; 4QIsaᶜ and 4QIsaᵈ too). NIV, CSB and BSB print the first person: 2 of 5. Swete's τὸ ἐμὸν ὄνομα βεβηλοῦται ("my name is profaned") is the explicit referent, as in ESV, NRSVUE and NET, so it counts as the MT and no G reading was added.
- **Isaiah 49:12**: record (1QIsaᵃ סוניים "Syenites" for "Sinim"). ESV, NIV and NRSVUE (now "Q ms") print Syene/Aswan; CSB and NET note it: 3 of 5, **variant preferred**. Swete's "land of the Persians" is a third reading that no one cites. **One of the least certain**: under the strict names rule (vav/yod only = spelling) it would be dropped; kept because it names a different place.
- **Isaiah 49:17**: record (1QIsaᵃ בוניך "your builders" for "your sons", the same consonants). ESV, NRSVUE and CSB print it: 3 of 5, **variant preferred**. Swete's "you will soon be built" also reads "build" (in textNote; no one cites it).
- **Isaiah 52:5**: two records.
  - (a) 1QIsaᵃ והוללו "and they mock" for "wail": NIV (note) and NET ("taunt", no note) print it: 2 of 5. Swete has ὀλολύζετε "wail" with the MT. No NRSVUE scroll note.
  - (b) Swete Δἰ ὑμᾶς … ἐν τοῖς ἔθνεσιν, "because of you … among the nations" (Romans 2:24), noted only by BSB: 0 of 5. Now verified.
- **Isaiah 54:9**: record ("like the days of" for "for the waters of", the same letters as one word). 1QIsaᵃ writes כימ as one word (yod uncertain, a damaged trace after it). All five print "days": 5 of 5, **variant preferred**. Swete has "water" with the MT, as CSB says.
- **Isaiah 57:11**: record (new; was dropped). Swete's καὶ ἐγώ σε ἰδὼν παρορῶ, "I overlook", reads וּמַעְלִם "hiding (my eyes)" for וּמֵעֹלָם "from of old". NRSVUE prints "closed my eyes" and CSB notes the Greek: 1 of 5. 1QIsaᵃ and 4QIsaᵈ have ומעולם with the MT. **Uncertain**: the Greek line is free, and παρορῶ is taken as its reading of these letters, as NRSVUE takes it.
- **Isaiah 64:7**: record (Swete καὶ παρέδωκας ἡμᾶς "and you delivered us" for "made us melt"). NIV, NRSVUE and NET (no note) print it; ESV and CSB note it: 3 of 5, **variant preferred**. Now verified. 1QIsaᵃ has a third form, ותמגדנו.
- **Isaiah 65:7**: record (Swete "their sins and their fathers'" for "your … your", one span over both suffixes). NRSVUE prints, CSB notes: 1 of 5. 1QIsaᵃ has the MT.
- **Isaiah 66:2**: record (Swete καί ἐστιν ἐμὰ πάντα ταῦτα "and all these are mine" for "and all these came to be"). NRSVUE only: 1 of 5.
- **Isaiah 66:18**: record, an addition ("know"). ESV, NRSVUE and CSB print it (BSB "knowing"); NIV supplies "because of" and NET "I hate" (neither): 3 of 5, **variant preferred**. Swete's main text has no verb, and only Sinaiticus adds ἐπίσταμαι (apparatus), so G is null with sigla "some LXX manuscripts". Partly verified.
  - Not recorded: NRSVUE's second note ("I am coming" for "it is"). Swete has ἔρχομαι, but NIV, CSB, NET and BSB print "I am coming" with no note. The Hebrew's own "And I" with the participle gives it, as BSB's literal note shows, so it counts as the MT. **Uncertain**: if it counts as a change of person, a record at 4 of 5.
- **Isaiah 66:19**: two records, both now verified. (a) Swete Φοὺδ, Put for Pul (a different consonant): NIV, NRSVUE and CSB print it: 3 of 5, **variant preferred**. (b) Swete Μόσοχ, Meshech for "who draw the bow": NRSVUE only, 1 of 5. 1QIsaᵃ and 1QIsaᵇ have the MT in both.
- **Jeremiah 2:16**: dropped. Memphis is the Greek name of Noph, the same city, which all five print with no note.
- **Jeremiah 3:1**: two records. (a) Omission of "saying" (Swete begins Ἐὰν): ESV, NRSVUE and CSB with notes: 3 of 5, **variant preferred**; NIV, NET and BSB also lack it, with no note (English style). (b) Swete "that woman" for "that land": CSB notes, 0 of 5.
- **Jeremiah 3:8**: record ("she saw" for "I saw", a change of person). ESV (no note), NRSVUE and NET print it: 3 of 5, **variant preferred**. Swete has καὶ εἶδον (the MT), so G is null ("some LXX manuscripts"); Q is null (BSB cites the scrolls, none in the dataset). Partly verified.
- **Jeremiah 3:23**: record (Swete οἱ βουνοὶ, "the hills" as subject, for "from the hills"). NRSVUE (note) and ESV (same words, no note): 2 of 5. **Uncertain**: ESV might be English for the MT; then 1 of 5.
- **Jeremiah 7:31**: record (Swete's singular τὸν βωμὸν for "high places"). NRSVUE only: 1 of 5. 4QJerᵃ has במות with the MT.
- **Jeremiah 8:18**: record (Swete ἀνίατα "incurable" for מַבְלִיגִיתִי). NET and BSB print it: 1 of 5. ESV's "My joy is gone" with "Compare Septuagint" is counted as the MT, the wording NRSVUE and CSB print with no note. **Uncertain**: ESV's handling; partly verified.
- **Jeremiah 9:3**: record (Swete "falsehood and not faithfulness has prevailed"). ESV (note) and CSB (no note) print it: 2 of 5. **Uncertain**: CSB is counted by the letters rule; partly verified.
- **Jeremiah 9:6**: record (Swete "oppression upon oppression, and deceit upon deceit", the same letters divided differently). ESV, NRSVUE ("Cn", comparing the Greek) and NET print it; CSB notes it: 3 of 5, **variant preferred**.
- **Jeremiah 9:10**: record (Swete λάβετε, "take up" as a plural command, for "I will take up"). NRSVUE prints, NET notes: 1 of 5. 4QJerᵃ has אשא with the MT.

## Peer review

31 records (the author's 31: 2 changed in their counts, 3 narrowed in span; none added or removed) and 5 dropped verses (the author's 5, one reason corrected). The variant is now preferred in 12 records (was 14): Isaiah 36:5, 37:27a, 37:27b, 49:12, 49:17, 54:9, 64:7, 66:18, 66:19a; Jeremiah 3:1a, 3:8, 9:6. peer.json parses and vmerge.py reports no errors. I read every verse in pack.md, and checked Swete's apparatus for 30:8 (in the 30:11 entry), 37:27 (in 37:36) and 66:18, and the 1QIsaᵃ tokens at 34:13 and 54:9, before reading author-notes.md.

## Changes

- **isa-34-13**: ESV, NIV, NRSVUE and BSB moved from followedBy to notMentionedBy, CSB and NET to notedBy. The count is now 0 of 5 (was 5 of 5), so the reading is now **masoretic**. "Abode" can come from חָצִיר: NET's own note cites HALOT's second חָצִיר, "settlement". Three of the five, and BSB, print "abode/home" with no note, though NIV, NRSVUE and BSB footnote the scroll's words wherever they print them at 37:20, 37:25, 37:27, 49:12 and 52:5. Wording printed alike counts alike (pack 07/09 rule, 2 Samuel 22:36), as the author did at 33:1. The record stays because 1QIsaᵃ חצר and Swete's αὐλὴ read the other word, חָצֵר "court", which CSB and NET note. Glosses and note rewritten.
- **isa-48-10**: the same change. The count is now 0 of 5 (was 5 of 5), **masoretic**, and the record is now partly verified. ESV, NIV and NRSVUE print "tried/tested" with no note, and so does BSB; NIV, NRSVUE and BSB footnote the scroll's words wherever they print them at 37:20, 37:25, 37:27, 49:12 and 52:5. So "tested" is counted as a sense of בָּחַר, and CSB and NET (whose notes say the MT means "chosen") go to notedBy. The pack has no lexicon for that sense, so this rests on "when unsure, count it as the MT". If בָּחַר cannot mean "test", all five follow the scroll (5 of 5).
- **isa-66-2**: span narrowed from וַיִּהְיוּ כָל־אֵלֶּה to וַיִּהְיוּ, and the G text from καί ἐστιν ἐμὰ πάντα ταῦτα to καί ἐστιν ἐμὰ. Swete's πάντα ταῦτα renders the same כָל־אֵלֶּה (1 Kings 8:37 rule). Counts unchanged (1 of 5).
- **jer-3-1b**: span narrowed from הָאָרֶץ הַהִיא to הָאָרֶץ, and the G text from ἡ γυνὴ ἐκείνη to ἡ γυνὴ. ἐκείνη renders הַהִיא, and CSB's note names only "woman". Counts unchanged (0 of 5).
- **jer-9-3**: span narrowed from four words to וְלֹא לֶאֱמוּנָה גָּבְרוּ, and the G text to καὶ οὐ πίστις ἐνίσχυσεν. ψεῦδος renders the same שֶׁקֶר, and ESV's note names only "and not for truth they have grown strong". Counts unchanged (2 of 5).
- **Isaiah 30:8 (dropped)**: reason corrected. 4QIsaᶜ has לעד only in reconstruction (the author's reason said it has the word). Swete's apparatus for 30:8 has no "witness" either. The verse stays dropped.

## Checked, no change

- **Variant-preferred records**: each rests on wording the MT cannot give.
  - 36:5: second person; a change of person under the pronoun rule.
  - 37:27a: "scorched/blighted" cannot come from "terraced field". ESV and NET have no note and count with the three translations that note it.
  - 37:27b: "east wind" cannot come from "standing grain".
  - 49:17: "builders" needs other vowels, which the scroll's vav writes. NRSVUE's unnoted copy counts with ESV and CSB.
  - 54:9: "like the days of" needs the two words joined. ETCBC tokenizes 1QIsaᵃ's word as כ + ימ#, one word.
  - 64:7: "delivered/handed over" cannot come from "melt".
  - 66:18: "know", which ESV, NRSVUE and CSB say the Hebrew lacks. G is null because only Sinaiticus has it, in the apparatus.
  - 66:19a: Put has a different consonant (tet for lamed).
  - Jeremiah 3:1a: under the omission rule (Leviticus 14:31), noted omissions follow and unnoted ones are English style.
  - Jeremiah 3:8: a change of person.
  - Jeremiah 9:6: a redivision that Swete reads. ESV has no note and counts with NRSVUE and NET.
- **49:12**: kept as a different place, 3 of 5. Syene/Aswan is a known town in Egypt, while Sinim is an unknown land (NET's note). The names rule drops weak-letter spellings of one name (1 Chronicles 1:40, Ezra 2:25). But Genesis 37:36 (Medanites/Midianites) keeps a yod difference that names a different people.
- **30:8**: no witness text in the data reads "witness" (see the change above).
- **32:12**: drop agreed. "Beat your breasts" is the unnoted English of ESV, NIV and CSB for the participle after 32:11's commands. Swete's κόπτεσθε renders it the same way, and only NRSVUE notes it.
- **33:1**: kept at 0 of 5. The scroll's ככלותך is another word (kaph for nun), but "finish" is the sense all five give the rare Masoretic form. NET is in notedBy.
- **57:11**: new record agreed, 1 of 5. Swete's παρορῶ "I overlook" reads "from of old" as "hiding (my eyes)". NRSVUE's "closed my eyes" follows it and CSB notes it. 1QIsaᵃ and 4QIsaᵈ (ומעולם) have the MT.
- **66:18, "I am coming"**: not recorded, agreed. It comes from the Hebrew's own "And I", not from a change of person.
  - BSB's note gives "Literally And I … am coming".
  - NIV, CSB and NET print the first person with no note.
  - NRSVUE's note names the Vulgate and Targum along with the Greek, so the versions are reading the same Hebrew.
- **Jeremiah 3:23**: 2 of 5 kept. "The hills are a delusion" needs the hills as subject without "from" (Swete οἱ βουνοὶ). ESV prints NRSVUE's words with no note. The reading is masoretic either way.
- **Jeremiah 8:18**: 1 of 5 kept. ESV's "My joy is gone" is the unnoted wording of NRSVUE and CSB, so ESV is notedBy for its "Compare Septuagint". NET and BSB print Swete's "incurable".
- **Jeremiah 9:3**: 2 of 5 kept, with the span change above. CSB is counted by the letters rule.
- **Others agreed**: 37:20, 37:25, 42:24, 48:11, 52:5a, 52:5b, 65:7, 66:19b, Jeremiah 3:1b, 7:31, 9:10, and the drops of 27:8, 32:1 and Jeremiah 2:16. No missed places found.

No other changes.
