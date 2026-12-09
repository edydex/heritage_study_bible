# Review pack noted-16: note-only verses, Esther 6 to Job 24

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 16 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-16).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 24 records and 8 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Esther 6:8** — Draft esth-6-8. Swete omits the horse’s head ornament. NET notes this. All six describe the royal decoration.
- **Esther 6:13** — Draft esth-6-13. Swete calls the people who speak to Haman his friends. NET notes this. All six use wise men or advisers in their main text.
- **Esther 8:5** — Draft esth-8-5. Swete omits Haman’s patronymic and clan title. NET flags the missing clan title. All six retain both details.
- **Esther 9:16** — Draft esth-9-16. Swete gives 15,000. CSB and NET note three figures across Greek traditions. All six print 75,000.
- **Esther 9:28** — Draft esth-9-28. CSB notes Swete’s condensed instruction to keep Purim in perpetuity. The Greek leaves out the list of observing communities. All six retain that list.
- **Esther 9:29** — Draft esth-9-29. NET notes that Swete and the Peshitta lack the ordinal. All six identify the letter as the second.
- **Job 2:1** — Drop. NET notes that other Greek forms lack the repeated purpose statement. Swete and all six retain it, and Satan is still said to arrive with the others in the shorter description.
- **Job 2:4** — Drop. Swete uses a verb of payment in the same exchange. Giving all one’s belongings for one’s life allows that rendering directly from the Hebrew.
- **Job 3:2** — Drop. Swete reduces the speech formula to a participle. The preceding sentence names Job both in Swete and in Hebrew, and the six convey the same transition to his speech.
- **Job 4:16** — Draft job-4-16a, job-4-16b. NET notes Swete’s switch to the speaker rising and the absence of a visible form. All six have the apparition stop and place a form before the speaker.
- **Job 4:21** — Draft job-4-21. NET notes the alternate image of someone blowing on people and leaving them withered. Swete confirms the image. The six use interpretations of what was taken away.
- **Job 5:22** — Draft job-5-22. NET notes the Greek’s portrayal of people as the objects of laughter. All six keep destruction and hunger. The first Greek noun differs from the form NET appears to translate.
- **Job 8:16** — Draft job-8-16. Swete has a shoot coming out of decay. NET notes the Greek wording and identifies it as an internal Greek change. All six retain the garden.
- **Job 9:22** — Draft job-9-22. Swete lacks the opening assertion of sameness. NET notes the omission. All six retain the statement as the premise for what follows.
- **Job 9:23** — Draft job-9-23. NET describes the Greek as a paraphrase. Swete explicitly names bad people in the death clause, while all six describe sudden death brought by an unnamed disaster or scourge.
- **Job 11:2** — Draft job-11-2. NET notes a different vocalization reflected in Swete, which makes the talkative person hear an answer. All six keep the wording about the words being answered.
- **Job 12:15** — Draft job-12-15. NET notes Swete’s explicit claim that God dries the land. All six either describe the waters drying up or give the natural result of drought.
- **Job 14:12** — Drop. NET cites the Greek revisers for the heavens wearing out, which gives the same endpoint as the Hebrew in the six editions. The note’s proposed image of the heavens being torn is a scholarly reconstruction rather than a quotation of Swete’s wording.
- **Job 14:14** — Draft job-14-14. Swete punctuates the verb for living as a statement. NET notes that interpretation and gives another possible construction. All six print a question.
- **Job 19:7** — Draft job-19-7. NET flags the opening Greek action of laughing at reproach. All six give a protest against violence.
- **Job 21:2** — Draft job-21-2. Swete makes the consolation clause negative. NET notes this, and the six retain the positive request.
- **Job 21:29** — Drop. Swete and the Hebrew appeal to the same travelers and refer to their signs or testimony. NET’s note gives an imperative where Hebrew uses a rhetorical question, and both invite the same inquiry.
- **Job 22:18** — Draft job-22-18. Swete puts distance between wicked counsel and a third person. NET notes this, while all six retain distance from the speaker.
- **Job 22:20** — Draft job-22-20. Swete gives the adversaries’ substance or standing. NET notes a possessions reading. All six identify the opponents themselves in the first clause.
- **Job 22:23** — Draft job-22-23. Swete calls for self-humbling in the condition. NET notes this. All six instead promise restoration or rebuilding.
- **Job 22:24** — Drop. The cited change to a promise of esteem or restored wealth comes from Theodotion and Syriac. Swete’s future form can give the instruction to place something, and its separate rock wording is outside the note.
- **Job 22:30** — Draft job-22-30a, job-22-30b. NET discusses an innocent person as an alternate interpretation and notes second-person rescue in Theodotion. Swete has both differences. The six keep a guilty person as the one rescued.
- **Job 23:9** — Drop. The Greek uses its ordinary verb for doing in the phrase about the left. The turning in NET’s gloss can be inferred from the directional context. NRSVUE attributes its separate shift to the first person in the next clause to Syriac and Vulgate.
- **Job 24:1** — Draft job-24-1. Swete asks why the times escaped God’s knowledge. NET notes the distinction, and all six ask why God does not set or keep the times for judgment.
- **Job 24:5** — Drop. NET notes that several versions introduce the comparison explicitly. All six can supply the comparison with wild donkeys from the Hebrew. The proposals about evening or lack of food have no matching witness in the note.

## Peer review (Claude)

21 records (the author's 24: 13 unchanged, 8 changed, 3 removed; none added) and 10 dropped verses (the author's 8, plus Job 9:23 and 12:15). No preferred reading changes: all 21 are Masoretic at 0 of 5. vmerge.py, run on a copy outside the pack, reports no errors.

- **job-22-30a** (Greek ἀθῷον "innocent" for "not innocent"): removed. The only NET note in the pack at 22:30 is the Theodotion note on the verb. The author's NET entry cites "Alternate Hebrew reading", which names no witness, and its own note says NET proposes a Hebrew change "without citing the Greek". A note that names no witness counts as notMentionedBy (gen-47-31), so no translation prints or notes the Greek here. The verse stays as job-22-30.
- **job-22-30b → job-22-30**: id without the letter, now the verse's only record (Swete's καὶ διασώθητι, a change to the second person; NET cites Theodotion). Otherwise unchanged.
- **job-9-23**: removed; the verse is dropped. NET's note calls the Greek ("the worthless" die suddenly, "the righteous" are mocked) a paraphrase. That is the Greek's own way with the same Hebrew, not another text, and no one prints it. **Uncertain**: if φαῦλοι is taken to rest on other letters, it would be a record at 0 of 5.
- **job-12-15**: removed; the verse is dropped. NET calls the Greek's "he will dry the land" a clarification. The land is named in the next line, and God's withholding the waters is what the Hebrew "they dry up" already implies (supplied words, Judges 16:2). NIV's "drought" and CSB's "everything dries up" render the Hebrew.
- **esth-9-28**: span cut from 20 words to the 7 of וִימֵי הַפּוּרִים הָאֵלֶּה לֹא יַעַבְרוּ מִתּוֹךְ הַיְּהוּדִים. The author said the Greek leaves out the generations, families, provinces and cities, but Swete has them at the end of its 9:27 (κατὰ γενεὰν καὶ γενεὰν καὶ πόλιν καὶ πατριάν καὶ χώραν); Swete's verse division differs. Swete 9:28's "shall be kept for all time", with no "from among the Jews", stands for "shall not pass away from among the Jews". Glosses, textNote and note rewritten. Confidence lowered to partly verified: it may be the Greek's positive rendering of the negative clause. Still CSB notedBy, 0 of 5.
- **job-4-16b**: span changed from תְּמוּנָה לְנֶגֶד עֵינָי to מַרְאֵהוּ תְּמוּנָה (18KTJ 18twL). The G text was cut from ἴδον, καὶ οὐκ ἦν μορφὴ πρὸ ὀφθαλμῶν μου. to ἴδον, καὶ οὐκ ἦν μορφὴ, without the final full stop. πρὸ ὀφθαλμῶν μου is the Hebrew לְנֶגֶד עֵינָי; the Greek's "I looked, and there was no form" stands for "its appearance; a form". Glosses and note rewritten.
- **job-11-2**: span cut from הֲרֹב דְּבָרִים לֹא יֵעָנֶה to הֲרֹב דְּבָרִים, and the G text to Ὁ τὰ πολλὰ λέγων. NET's note is only about the vocalization רַב/רֹב, and καὶ ἀντακούσεται renders the question "shall not be answered?". NET cites abbreviated to "LXX, Tg, Symm, Vg". Glosses and note rewritten.
- **job-14-14**: final full stop removed from the G text (ζήσεται.). The note now gives the grounds for "partly verified" and says 4Q101 has הֲיִחְיֶה only in reconstruction.
- **esth-9-16**: the Lucianic reading's sigla "Lucianic Greek" → "some LXX manuscripts" (the layer's one label for Greek outside Swete). Its textNote names the Lucianic recension.
- **job-8-16**: note rewritten to give NET's inner-Greek explanation plainly and to add that 4Q100 has ועל גנתו with damaged letters, as the MT.
- **job-5-22**: note rewritten to give the doubt. NET says the Greek "renders" the two words, and the digitized ἀοίκων may be ἀδίκων. Kept as a record, partly verified (as num-1-53, job-5-5). **Uncertain**: by the reasoning used at 9:23, this one could also be dropped.
- **Dropped reasons rewritten** (decisions unchanged):
  - Job 2:1: Swete has the repeated purpose clause, and a lacking repetition is recorded only when someone prints the shorter text.
  - Job 3:2: Swete's "saying" joins 3:1 and 3:2; "He said" is English style.
  - Job 14:12: NET credits "wear out" to Aquila, Symmachus, Theodotion, the Syriac and the Vulgate, not the Septuagint.
  - Job 23:9: Swete's ἀριστερὰ ποιήσαντος αὐτοῦ is "when he works", as the Hebrew. NET's "he turns" is not in it, and the author's remark about an NRSVUE note is not in the pack.

Checked, no change:
- **Records**:
  - esth-6-8, esth-6-13 (οἱ φίλοι for "his wise men", other letters per NET).
  - esth-8-5: "son of Hammedatha, the Agagite" are names and are kept, unlike the title "the queen" dropped at Esther 2:22 in batch 15.
  - esth-9-29, job-4-16a (a change of person nobody prints), job-4-21 (NET: not connected to the Hebrew), job-9-22, job-19-7, job-21-2.
  - job-22-18 (a change of person, 0 of 5), job-22-20, job-22-23, job-24-1.
- **Drops agreed**:
  - Job 2:4: ἐκτίσει, the Greek's verb for "give".
  - Job 21:29: an imperative for a rhetorical question, the same sense.
  - Job 22:24: Theodotion and the Syriac, not the Septuagint; Swete's θήσῃ is the same verb.
  - Job 24:5: "like" is supplied for the comparison by all but ESV, which prints "Behold, like"; NET's second note is a conjecture.

No other changes.
