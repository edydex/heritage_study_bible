# Review pack noted-01: note-only verses, Genesis 5 to Exodus 33

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 01 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-01).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 26 records and 10 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Genesis 5:22** — Drop. Swete presents walking with God as pleasing God. The ESV note names that interpretation. It does not address Swete’s separate difference in the number of years.
- **Genesis 5:24** — Drop. The note concerns the Greek expression for Enoch’s absence. Its sense follows the Hebrew statement that Enoch was no longer present.
- **Genesis 7:22** — Drop. Swete reduces the two closely related breath words to one. NET explicitly leaves open stylistic compression, and the rendering does not establish an additional or missing event or participant.
- **Genesis 10:24** — Draft gen-10-24. Swete inserts Cainan into the genealogy. The five keep the direct Arpachshad–Shelah relationship.
- **Genesis 11:12** — Draft gen-11-12a, gen-11-12b. Separate the age from the name. BSB’s note at 11:13 explicitly gives the Greek age. CSB and the two cross-verse notes identify Cainan.
- **Genesis 11:13** — Draft gen-11-13a, gen-11-13b, gen-11-13c. Swete changes the son and the elapsed years and adds the death notice and Cainan’s genealogy. CSB’s note at 11:12 covers the three places.
- **Genesis 15:1** — Draft gen-15-1. Samaritan has an overt first-person verb. NET’s agentive rendering of the reward remains possible from the Masoretic wording, as its note explains.
- **Genesis 21:16** — Draft gen-21-16. Swete assigns the weeping to the child. All five and BSB print the mother’s action.
- **Genesis 24:36** — Draft gen-24-36. The old age is Abraham’s in the witnesses and Sarah’s in the printed translations.
- **Genesis 25:8** — Drop. Greek and Samaritan explicitly supply the days that the old-age statement already implies. English years and a full life can render the Masoretic expression.
- **Genesis 25:18** — Drop. The CSB note compares a singular with the plural descendants in the first settlement clause. The forms identify the same collective in context.
- **Genesis 29:3** — Draft gen-29-3. CSB notes a reading with both flocks and shepherds present at the gathering. Swete has the flocks alone, and the base Samaritan text has shepherds in their place. The combined reading needs a manuscript check.
- **Genesis 31:53** — Draft gen-31-53. Swete omits the reference to their father’s God. NRSVUE also omits it and notes the longer Hebrew. CSB retains and notes it.
- **Genesis 36:16** — Draft gen-36-16. The Samaritan list omits the chief Korah. The five and BSB preserve the named chief.
- **Genesis 41:16** — Draft gen-41-16. Swete and Samaritan attach the exclusion to God. The five render Joseph disavowing his own ability. A damaged scroll preserves too little to confirm the negative here.
- **Genesis 44:4** — Draft gen-44-4. Swete adds the accusation about the cup. NRSVUE prints it. ESV and BSB footnote it.
- **Genesis 46:27** — Draft gen-46-27a, gen-46-27b. Swete gives nine in Joseph’s family and seventy-five in Jacob’s household. NIV and BSB note both, and CSB notes the household total.
- **Genesis 47:31** — Draft gen-47-31. NIV prints the staff reading. CSB notes it without naming a witness. ESV, NET and BSB also note it.
- **Exodus 1:16** — Drop. NET’s note compares spellings of the same feminine verb for living. The instruction about a daughter is the same.
- **Exodus 3:6** — Draft exod-3-6. The Samaritan word is plural. The five use the singular as in MT and Swete. Both forms introduce the same list of patriarchs, so the significance of the number change merits peer review.
- **Exodus 4:31** — Draft exod-4-31. NET notes Swete’s rejoicing in place of the hearing in MT. The printed versions all use hearing.
- **Exodus 13:5** — Draft exod-13-5a, exod-13-5b. Separate Perizzites and Girgashites so Swete is credited only for the name it has. Q places Girgashites after Jebusites. The printed translations keep the shorter list.
- **Exodus 17:11** — Draft exod-17-11a, exod-17-11b. Both repeated actions differ in the number of hands. NIV, NET and BSB use the plural in both clauses, including BSB’s plural pronoun for the lowering.
- **Exodus 18:6** — Draft exod-18-6. Swete and Samaritan change Jethro’s first-person address into a third-person announcement. ESV notes the introductory change. The English text in all six retains first person.
- **Exodus 21:17** — Drop. The equivalent cursing law is Swete 21:16. Its verb describes harmful speech directed at the parents, which is also a possible sense of the Hebrew.
- **Exodus 22:5** — Draft exod-22-5. The Greek and Samaritan clause distinguishes two reimbursement rules based on the extent of grazing. The five and BSB print the one unconditional rule. The scroll preserves too little for a full clause quotation.
- **Exodus 22:8** — Drop. Swete explicitly states the oath in the legal proceeding. MT already gives the sworn-denial formula and the five render that context as a determination of liability.
- **Exodus 29:9** — Drop. The earlier naming of Aaron and his sons specifies a pronoun whose referent is already established. The same names appear again in the ordination instruction in Swete and MT.
- **Exodus 31:6** — Drop. The note gives the Greek Eliab spelling of the named craftsman. The difference in the name is confined to the weak letter he under the name rule. The same individual is identified by father and tribe.
- **Exodus 33:2** — Draft exod-33-2. Both witnesses add Girgashites. Swete and Samaritan put the name at different points. All six printed versions leave it out.

## Peer review (Claude)

29 records (the author's 26, one added, two from the dropped list; none removed) and 8 dropped verses. 11 author records unchanged, 15 changed. No preferred reading changes: all 29 are Masoretic. vmerge.py (run on a copy) reports no errors.

- gen-11-12a, exod-13-5b, exod-22-5, exod-33-2: S text written with plain ש (no shin/sin dot), as in the layer; vmerge could not match the dotted letters.
- gen-21-16: NET moved from notMentionedBy to notedBy (LXX): its translator's note names the Greek "he" reading (NET tn notes that name the Greek count as notes: Joshua 16:2, Ezekiel 5:15). Note rewritten.
- gen-29-3: changed from an addition with only a null Greek reading to a substitution on הָעֲדָרִים, with the S reading הרעים "the shepherds" (MS CBL 751 has shepherds in place of the flocks; CSB cites "Sam" first) and the G reading kept as null "some LXX manuscripts" (Swete has the flocks only). Still CSB only, 0 of 5, partly verified.
- gen-31-53b (was gen-31-53): id changed for the added record; note adds that the Samaritan has "the God of Abraham" here.
- gen-31-53a, added: S ישפט / G κρινεῖ, a singular verb for the plural יִשְׁפְּטוּ. NET's note names Smr and the LXX and says the singular makes the oath monotheistic. CSB and NET print the plural "gods"; the English "judge" of ESV, NIV, NRSVUE and BSB cannot show number and counts as the MT: 0 of 5, partly verified.
- gen-46-27a, gen-46-27b: NET moved to notedBy (LXX): its tn and sn notes give the Greek "nine sons" and "seventy-five".
- gen-47-31: CSB moved from notedBy (cites "Or") to notMentionedBy: the pack shows no CSB footnote here, and a note that names no witness has nothing for `cites`. Still 1 of 5 (NIV).
- exod-3-6: S textNote added: Florentin & Tal write אבותיך on this very word (spelling only).
- exod-13-5a, exod-13-5b: CSB cites restored to what its note names ("DSS, Sam, LXX, Syr"). 13-5b's note now says CSB credits the LXX but Swete has no Girgashites; notes mention 4Q144 (Perizzites) and 4Q128, 4Q37 (Girgashites after Jebusites).
- exod-17-11a, exod-17-11b: NIV, NET and BSB moved from followedBy to notMentionedBy. Their unnoted "hands" can come from the context (17:12 has Moses' hands in the plural), so it counts as the MT (idiom rule; pack 14's collective plural). Now 0 of 5 (was 2), still Masoretic.
- exod-18-6: span cut to the one replaced word אֲנִי (02EKG); חתנך יתרו בא is the same in S and G. Texts now S הנה, G Ἴδου; Q reading added from 4Q22 frg 18 (הנה preserved; 4Q14 has אני with the MT, in the textNote). NET moved to notedBy (LXX): its study note describes the Greek "behold". Note rewritten.
- gen-7-22, from dropped: omission of רוּחַ; Swete πνοὴν ζωῆς lacks it. NET prints the shorter phrase with a tc note, so it follows (omission rules: a noted shorter text, as Numbers 31:6); ESV, NIV, NRSVUE and BSB also print "breath of life" with no note (English style), CSB keeps both words: 1 of 5, partly verified (NET's note allows a translator's merge).
- exod-29-9, from dropped: omission of "Aaron and his sons" after "gird them". Swete's καὶ ζώσεις αὐτοὺς ταῖς ζώναις has no names, so the sashes go on the sons of 29:8, a different referent, not the same one made explicit. NIV ("Septuagint on them") and NET (tc) note it; all six print the names: 0 of 5, verified. The Samaritan has the names.
- Dropped verses agreed: Genesis 5:22, 5:24 (Greek renderings of the same Hebrew), 25:8 ("days" makes explicit what שָׂבֵעַ implies; "full of years" is English for the MT), 25:18 (same referent in either number), Exodus 1:16 (spelling), 21:17 (Greek sense of the same verb), 22:8 (the oath is the versions' reading of the Hebrew oath formula; Targum and Vulgate share it), 31:6 (Oholiab/Eliab differ only by the weak letter he).

No other changes.
