# Review pack noted-02: note-only verses, Exodus 34 to Leviticus 17

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 02 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-02).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 10 records and 20 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Exodus 34:11** — Draft exod-34-11. G and S add Girgashites in different places, and Q preserves part of the name. The printed translations omit it, and CSB notes the plus.
- **Exodus 39:3** — Drop. The cited plural cutting verb makes the same craftsmen the explicit subject. The preceding plural and the passive English renderings already allow that reading of the Masoretic context.
- **Exodus 40:17** — Draft exod-40-17. The longer reading dates the tabernacle to the second year measured from the departure from Egypt. CSB notes it, and all six print the shorter date. The scroll loses the end of Egypt.
- **Leviticus 1:7** — Drop. The plural title describes Aaron’s sons instead of the singular title on Aaron. The same sons tend the fire in both witnesses, and the next verse already identifies them as priests.
- **Leviticus 1:8** — Drop. The connecting word before the head makes the list explicit. The text still names the same pieces, head, and suet, and a list is an ordinary rendering of the Masoretic construction.
- **Leviticus 1:9** — Drop. The additional subject supplies the naming copula. The classification of the offering remains the same, as NET’s note explains.
- **Leviticus 2:8** — Draft lev-2-8. The initial verb is third person in Q and Swete. All five translations and BSB keep the second-person instruction here. The separate change of voice and NET’s conjectural command later in the verse were considered outside this place.
- **Leviticus 2:11** — Draft lev-2-11. CSB and NET note a prohibition against presenting instead of burning. The printed translations all keep burning in the second clause. Swete’s digitization splits the Greek verb.
- **Leviticus 3:16** — Drop. The additional recipient is already expressed by the altar offering and the immediately following statement that the fat belongs to the Lord.
- **Leviticus 4:8** — Drop. The note replaces an awkward preposition with an object marker. All witnesses still identify the fat covering the entrails, and the ordinary English renderings express that relation.
- **Leviticus 4:29** — Drop. Swete uses a plural actor in the slaughter instruction. This is the same action with a general actor, which the singular, plural and passive English instructions can all convey.
- **Leviticus 5:2** — Drop. The conditional connector is explicit in the cited witnesses. In the Masoretic legal list the relative construction already introduces the same condition.
- **Leviticus 5:7** — Drop. The ESV note concerns the age of the pigeons. Both the Hebrew offspring expression and the Greek word for nestlings support young pigeons, with no change to the two kinds of birds specified.
- **Leviticus 6:27** — Drop. The alternative makes the washing instruction passive. The garment, required action and holy place remain the same, so this recast expresses the Masoretic command.
- **Leviticus 7:3** — Draft lev-7-3. CSB notes an added specification of all fat on the entrails. The six print the existing covering-fat clause. Check whether the extra anatomical description is materially distinct from that clause.
- **Leviticus 7:30** — Draft lev-7-30. The Swete instruction requires presenting fat and a liver lobe. The five and BSB retain the breast as the separate elevation offering. NET notes the fat-parts reading.
- **Leviticus 7:37** — Drop. The variant gives the grain offering a connecting conjunction. The same kinds of sacrifices follow, which all six render as one list.
- **Leviticus 8:13** — Drop. The singular sash applies distributively to the sons already named. All six print the natural English plural without adding a garment or changing who wears it.
- **Leviticus 8:31** — Draft lev-8-31. NIV and NRSVUE print the Greek instruction in which Moses received the command. CSB notes it, and the other printed versions have Moses give the command.
- **Leviticus 9:3** — Draft lev-9-3. Swete and Samaritan direct the message to the Israelite elders. The six print the broader audience, and CSB notes the alternative.
- **Leviticus 9:7** — Draft lev-9-7. Swete identifies Aaron’s household in the first atonement clause. The six print the people there, and CSB notes the household.
- **Leviticus 10:6** — Drop. The Samaritan text uses a different negative particle for the same prohibition. Both witnesses give the same instruction about mourning behavior.
- **Leviticus 12:8** — Drop. The ESV note gives the birds as young pigeons. The Hebrew offspring wording already allows that description, so the note does not establish another reading.
- **Leviticus 13:18** — Drop. The shorter expressions locate the boil in the same person’s flesh or skin. The repeated location in the Masoretic text changes no diagnostic condition.
- **Leviticus 14:6** — Drop. The added connector makes explicit the progression from the killed bird to the live bird. Both forms already contain the same instructions and materials.
- **Leviticus 14:30** — Drop. The cited repetition concerns the next verse, where omission is already recorded. This verse has the same affordability condition in the relevant witnesses.
- **Leviticus 14:41** — Drop. The change in the number of scrapers and the Greek omission of the repeated scraping description leave the same scraping and disposal instructions. NET still prints the repeated action and discusses a conjectural spelling for the second verb.
- **Leviticus 15:14** — Drop. The Greek makes the carrying of the two birds explicit. The Masoretic instructions already require taking them, coming to the entrance, and giving them to the priest.
- **Leviticus 16:1** — Draft lev-16-1. Swete names the specific act of presenting unauthorized fire. All six give the Masoretic description of approaching the Lord, and CSB notes the fuller action.
- **Leviticus 17:4** — Drop. NET notes only the Samaritan object suffix. English needs the same object from the Masoretic context. Swete and Samaritan have a separate longer clause about offering types, which none of the checked editions prints or notes here.

## Peer review (Claude)

11 records (the author's 10 and one from the dropped list; none added or removed otherwise) and 19 dropped verses. 5 author records unchanged, 5 changed. No preferred reading changes: all 11 are Masoretic. vmerge.py (run on a copy) reports no errors.

- exod-34-11: S text written with plain ש. Q text now והגרגשי (brackets removed, as the brief says; vmerge could not match the partial word והגרג), gloss "and the Girgashites", textNote says only והגרג is preserved. Note rewritten.
- exod-40-17: Q text now לצאתם ממצרים (final mem reconstructed, brackets removed; vmerge could not match ממצרי). Swete 40:15 checked: it is the dating verse.
- lev-7-3: confidence raised to verified and note rewritten: "all the fat on the entrails" is a second fat portion (as 3:3, 3:9, 3:14, 4:8), a real plus, so the author's doubt is settled.
- lev-7-30: span cut to the six words the Greek changes (יְבִיאֶנּוּ … תְּנוּפָה, 038p9–03dta); "the fat on the breast" (03KiT–03kBK) is the same in Swete 7:20. G text now starts at καὶ τὸν λοβὸν τοῦ ἥπατος; glosses and note rewritten.
- lev-9-7: NET moved from notMentionedBy to notedBy (LXX): its translator's note names the Greek "your house". Note adds that Mas1b preserves העם with the Hebrew.
- lev-17-4, from dropped: addition after the first לֹא הֱבִיאוֹ of the clause on burnt and peace offerings and slaughter outside. S has it, Swete 17:4 has it, and 4Q26 preserves part of it (או שלמים ליהוה לרצונכם ל־, ־עד לוא יביאנו); 11Q1 has the Hebrew. NET's translator's note gives the reading in full (the author's "none of the checked editions … notes here" missed it): 0 of 5, verified.
- Leviticus 14:30 (dropped): kept dropped, reason rewritten. **Flag for the merge**: NET's tc note here says the repeated "such as he can afford" at the start of 14:31 is probably dittography (cf. the LXX). The existing record lev-14-31 lists NET as leaving the words out with no note; with this note NET's shorter 14:31 is a noted omission (followedBy), which would make lev-14-31 3 of 5 (ESV, NRSVUE, NET), variant preferred. Not changed here: lev-14-31 is not in this pack.
- Dropped verses agreed: Exodus 39:3 (he/they cut, same person), Leviticus 1:7 ("the priest(s)": the same sons act either way), 1:8 and 7:37 and 14:6 (a conjunction), 1:9 (an added "it is"), 3:16 (a plus repeating "to the LORD"), 4:8 (עַל for אֶת, same sense), 4:29 (they/he slaughter, same person), 5:2 (כי for אשר, the same condition), 5:7 and 12:8 ("young pigeons" is the Hebrew בני יונה), 6:27 (a passive for "you shall wash", voice), 8:13 (sash/sashes, collective), 10:6 (לא for אל), 13:18 (בו / בעורו, no one prints a shorter text), 14:41 (he/they scrape, same person; the Greek's lack of "which they scraped" is a repetition printed by no one), 15:14 ("bring them" for "come", making explicit what "take … give them" implies; borderline).

No other changes.
