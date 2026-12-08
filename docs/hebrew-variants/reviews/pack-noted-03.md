# Review pack noted-03: note-only verses, Leviticus 17 to Numbers 3

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 03 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-03).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 11 records and 19 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Leviticus 17:8** — Draft lev-17-8. Swete addresses the audience directly as the group among whom foreigners live. The six print the third-person form.
- **Leviticus 17:10** — Draft lev-17-10. Swete again addresses the hearers directly. The six use the third person in the residence clause.
- **Leviticus 17:13** — Draft lev-17-13. NIV prints the second person, which both witnesses read. NET notes the change. Samaritan’s separate house-versus-members wording identifies the same Israelites.
- **Leviticus 18:9** — Drop. The Greek and Samaritan singular refers to the same prohibited relationship with a sister. The Masoretic plural distributes the prohibition over the two ways she can be related.
- **Leviticus 18:12** — Drop. Swete adds an explicit reason marker before the kinship explanation. The Masoretic juxtaposition already gives the same reason for the prohibition.
- **Leviticus 18:28** — Drop. The Greek plural and Hebrew collective singular refer to the same prior inhabitants. English can pluralize this group without adopting another reading.
- **Leviticus 19:15** — Drop. The Samaritan singular aligns the opening address with the singular verbs that follow. Both forms address the same audience, and English you can express either.
- **Leviticus 19:27** — Drop. Swete and Samaritan use plural addressees for the beard restriction. The Hebrew singular distributes the rule over the same audience.
- **Leviticus 20:23** — Drop. Samaritan specifies the prior inhabitants in the plural. The Hebrew collective singular identifies the same nations, which English can naturally pluralize.
- **Leviticus 20:24** — Drop. Swete adds an explicit quantifier to the peoples from whom Israel is set apart. The generic Hebrew plural already supplies the scope.
- **Leviticus 20:25** — Drop. The witness forms express the same unclean classification as the Masoretic purpose expression. The difference is a verbal or nominal formulation of the same rule.
- **Leviticus 20:27** — Draft lev-20-27. NIV prints the second-person command found in Swete and Samaritan. The alternate relative connector introduces the same circumstance and is dropped.
- **Leviticus 21:1** — Drop. The note concerns singular or plural marking on the people of the priest. Both refer to the same group, and the six use a collective English expression.
- **Leviticus 21:6** — Drop. The Samaritan adjective and the Masoretic noun both make the priests holy. The number and part-of-speech difference does not alter the requirement.
- **Leviticus 21:11** — Drop. The law applies to each dead body whether the noun is collective plural or singular. Both English renderings express that same scope.
- **Leviticus 21:14** — Drop. The cited singular and plural refer to the priest’s own people. The English number follows the same collective reference.
- **Leviticus 21:15** — Drop. The cited change is number of the same people. All six print the same collective sense available from the Masoretic wording.
- **Leviticus 23:17** — Drop. The witnesses make the units explicit. The Hebrew count of two already requires individual portions of bread, so the English loaves express the Masoretic sense.
- **Leviticus 23:18** — Draft lev-23-18. Swete and Samaritan specify that both rams must be unblemished. The six explicitly qualify the lambs and leave the rams unqualified at this point.
- **Leviticus 24:3** — Draft lev-24-3. Swete and Samaritan add Aaron’s sons to the people charged with tending the lamps. The six name Aaron alone.
- **Leviticus 25:49** — Drop. Swete makes the condition of acquiring means explicit with a conditional particle. All six can express that same condition from the sequence of the Masoretic clauses.
- **Numbers 1:2** — Drop. Samaritan omits the quantifier on the assembly. The rest of the same census instruction still covers every eligible male, so no difference in scope is established.
- **Numbers 1:14** — Draft num-1-14. Swete’s name corresponds to Reuel. Deuel remains in all six texts.
- **Numbers 1:18** — Drop. The Greek specifies the year of the census, which the opening date in Numbers 1:1 already fixes. The digitized Greek has only one second ordinal in the dated phrase, so the apparent added specification needs no independent place here.
- **Numbers 1:22** — Drop. The Greek lacks the separate description of these men as registered. The surrounding census wording supplies that information, and the English condensation has no note supporting a distinct omission.
- **Numbers 1:24** — Drop. The footnote identifies the relocation of the same tribal entries. Swete Numbers 1:36 contains the Gad census that corresponds to this verse, so the cited difference is order.
- **Numbers 1:53** — Draft num-1-53. Swete describes an offense among Israel where the six describe anger directed against the congregation.
- **Numbers 1:54** — Draft num-1-54. Swete adds Aaron as a recipient of the commands. All six name Moses alone.
- **Numbers 3:4** — Draft num-3-4. Samaritan omits the first statement that the brothers died in the divine presence. It retains both the death and the separate description of their offering made in that presence.
- **Numbers 3:9** — Draft num-3-9. Swete and Samaritan make the Levites a gift to the divine speaker. The six print the gift to Aaron, and NIV, CSB, and BSB note the first-person reading.

## Peer review (Claude)

11 records (the author's 11; none added or removed) and 19 dropped verses (none turned into records). 8 author records unchanged, 3 changed. No preferred reading changes: all 11 are Masoretic. vmerge.py (run on a copy) reports no errors.

- lev-17-13: note rewritten to give the count and why NIV's "among you" follows (change of person), and to say what is not recorded: the Samaritan "house of Israel" for "sons of Israel" (NET's first note), the same people.
- lev-20-27: note rewritten: NIV's "You are to stone them" is a change of person (followedBy, no note needed); the passives of ESV, NRSVUE, CSB and BSB are voice recasts of the Hebrew. Not recorded: S אשר for כִּי (NET's first note), the same case.
- num-1-53: confidence lowered to partly verified, note rewritten. Swete's ἁμάρτημα "sin" for קֶצֶף "wrath" has no Hebrew word behind it in the data, and NET's note suggests a deliberate change by the translator; if it is the translator's own reading of the same Hebrew, the record should be dropped (the "Greek in its own way" rule). Kept, as job-5-5 and ps-42-4b were kept with the same doubt.
- Dropped reasons rewritten (decisions unchanged): Leviticus 18:28 and 20:23 (collective "nation" for the same peoples; NIV, CSB and NET's "nations" comes from the context, 1 Kings 12:31; 11Q1 and the Samaritan have the singular at 18:28), 21:1, 21:14, 21:15 ("his people" is how all six, NET included by its own note, render the Hebrew plural; 4Q26a also has בעמו at 21:1), Numbers 1:18 (Swete's "of the year" repeats the date of 1:1), 1:22 (Swete lacks פְּקֻדָיו, a repetition; NET discusses it but prints the word; BSB's shorter text has no note, English style), 1:24 (order: Swete's Gad entry is 1:36, checked).
- Dropped verses agreed as they stand: Leviticus 18:9 (her/their, same person), 18:12 (an added "for"), 19:15 and 19:27 (singular/plural "you", same addressees), 20:24 (an added "all"), 20:25 (noun or infinitive, the same "as unclean"), 21:6 ("holy" or "holiness": "they shall be holy" either way), 21:11 (person/persons with "any"), 23:17 (the "loaves" that "two" implies; NET says so), 25:49 (the "if" the Hebrew implies), Numbers 1:2 (the Samaritan lacks "all", same census).
- Checked and left: the 8 other records (lev-17-8, lev-17-10, lev-23-18, lev-24-3, num-1-14, num-1-54, num-3-4, num-3-9). num-1-14's reference to Reuel at 2:14 agrees with the repository record num-2-14.

No other changes.
