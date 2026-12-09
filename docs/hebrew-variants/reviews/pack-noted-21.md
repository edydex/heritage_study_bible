# Review pack noted-21: note-only verses, Proverbs 16 to Proverbs 28

Verses where at least one of ESV, NIV, NRSVUE, CSB or NET footnotes a scroll, Septuagint or Samaritan reading but the survey found none printing it. Author draft by Codex (batch 21 on its branch `codex/hebrew-noted-drafts`); independent peer review by Claude from the same pack data and rules as packs 01–32. Records: `scripts/original-languages/hebrew-variants.json` (review.pack = noted-21).

## Author review (Codex)

Author draft for Claude’s independent review. 30 verses, 29 records and 6 dropped verses.

Witness sources are Swete in First1KGreek `ed91552c` (CC BY-SA 4.0), Martin Abegg’s ETCBC DSS 2.0.5 transcriptions (CC BY-NC 4.0), and the CACCHT Samaritan 7.5.0 transcription (CC BY-NC 4.0). Translation judgments use the five-version BibleGateway chapter pages and the installed BSB text and notes.

- **Proverbs 16:13** — Draft prov-16-13. Swete addresses a single king; NET identifies the singular witness and the other three singular editions print the same reading.
- **Proverbs 16:17** — Draft prov-16-17a, prov-16-17b. Swete adds instructional lines after the first Hebrew clause and a mouth-guarding line after the second; the Greek parallels the second clause in reverse order.
- **Proverbs 16:26** — Draft prov-16-26. Greek says the worker forces his own ruin in the causal clause; the six editions retain the Hebrew mouth or hunger sense.
- **Proverbs 17:6** — Draft prov-17-6. Greek 17:6a adds a separate saying contrasting the wealth of the faithful and faithless.
- **Proverbs 17:11** — Drop. The cited Greek strife term can render rebellion here; NET’s proposed alternative Hebrew words are conjectural.
- **Proverbs 18:1** — Draft prov-18-1. Greek has pretexts where Hebrew has desire; NET notes the proposal and retains the desire reading.
- **Proverbs 18:4** — Draft prov-18-4. Greek locates the words in a man’s heart rather than his mouth; the five and BSB leave the Hebrew mouth in place.
- **Proverbs 18:11** — Draft prov-18-11. NET notes the Greek fence interpretation; Swete has a corresponding overshadowing clause, and a specific Hebrew fence noun behind it is uncertain.
- **Proverbs 18:22** — Draft prov-18-22a, prov-18-22b. NET prints the Greek and other witnesses’ adjective for the wife; it also notes Greek 18:22a, a distinct saying absent from all six.
- **Proverbs 18:24** — Draft prov-18-24. CSB notes a reciprocal friendship reading in some Greek manuscripts; Swete has no main-text counterpart to the verse. NRSVUE and NET print different resolutions.
- **Proverbs 19:1** — Drop. The cited change from fool to rich comes from Syriac and Targum; NET cites Greek support for the Hebrew sense. Swete lacks this proverb at the corresponding point.
- **Proverbs 19:7** — Draft prov-19-7a, prov-19-7b. Swete 19:4 includes two additional sayings after the friendship line and a different ending to the words clause. The boundary between the plus and the last Hebrew line is tentative.
- **Proverbs 19:13** — Draft prov-19-13. Swete 19:10 replaces the quarrelsome wife and dripping clause with a statement about vows and a prostitute’s wages.
- **Proverbs 19:18** — Draft prov-19-18. Swete 19:15 changes the warning’s object to outrage; all six retain the warning about the child’s death or ruin.
- **Proverbs 19:29** — Draft prov-19-29. Swete 19:26 specifies lashes for mockers where Hebrew names judgments or penalties.
- **Proverbs 20:20** — Drop. The note compares the received ketiv and qere for deep darkness; Greek recasts the image with darkened eyes, and the six preserve the same darkness sense.
- **Proverbs 20:30** — Draft prov-20-30. Swete 20:24 makes blows come upon evildoers instead of cleansing evil. The stripes in the inner parts remain a parallel image.
- **Proverbs 21:4** — Draft prov-21-4. Swete’s lamp is printed by ESV, NRSVUE and CSB; NIV and NET keep the farming image. BSB’s generic guides leave the image uncertain.
- **Proverbs 21:14** — Draft prov-21-14. Swete’s second clause warns that withholding gifts provokes wrath; the six editions retain a concealed bribe averting it.
- **Proverbs 21:29** — Drop. The Greek discernment verb agrees with the existing Hebrew qere; the ketiv and qere are already represented in the base.
- **Proverbs 22:5** — Drop. Swete supports the Hebrew thorns; the proposal for two traps or pitfalls is conjectural, even though NIV prints a different image.
- **Proverbs 22:8** — Draft prov-22-8a, prov-22-8b. NET notes the Greek replacement of the anger-rod clause; NET and BSB note the attached saying about divine blessing and futile deeds.
- **Proverbs 22:10** — Draft prov-22-10. After the shared expulsion and departure of strife, Swete describes the mocker insulting everyone in council; Hebrew says contention and insult cease.
- **Proverbs 22:13** — Draft prov-22-13. The Greek sluggard claims murderers are in the squares; all six print the sluggard’s fear of being killed.
- **Proverbs 23:7** — Draft prov-23-7a, prov-23-7b. Swete’s hair points to distinct vocalization, followed in NRSVUE. Swete also changes the end to a direct warning against entertaining the host.
- **Proverbs 25:7** — Drop. The note cites Greek support for the existing phrase about what the eyes saw; the editions’ placement and sentence attachment do not establish the cited variant.
- **Proverbs 27:15** — Draft prov-27-15. Swete gives both halves a new result, driving a man out of his house. No edition prints that result; whether it reflects a distinct source or Greek expansion is uncertain.
- **Proverbs 27:16** — Draft prov-27-16. Greek makes the saying about the north wind and its favorable name; the six retain the Hebrew comparison to restraining wind and handling oil.
- **Proverbs 27:20** — Draft prov-27-20. Swete 27:20a adds two statements after the shared comparison, about a fixed gaze and an unrestrained tongue.
- **Proverbs 28:2** — Draft prov-28-2. Swete has disputes arising from ungodliness and a shrewd man quelling them; the six retain many rulers and the continuation of order or stability.

## Peer review (Claude)

26 records (the author's 29: 4 removed, 1 added, 7 changed, 18 kept; 14 of the kept lost only a trailing punctuation mark) and 9 dropped verses (the author's 6 plus 20:30, 21:14 and 27:16). One preferred reading changes: prov-16-13 goes from variant (4 of 5) to masoretic (0 of 5). prov-21-4 stays variant (3 of 5); the other 25 are masoretic (18:22a and 23:7 at 1 of 5, NET and NRSVUE alone; the rest 0 of 5). vmerge.py, run on a copy outside the pack, reports no errors.

**Rule applied** (pack 19): Greek Proverbs is free, so a Greek rendering of the same Hebrew in its own way is not a record. A 0-of-5 record stays only where a note presents a real other text: other letters or vowels, or a plus or minus. Where NET's note calls the Greek a translation, an etymologizing rendering or a guess at a rare word, the record is removed.

- **prov-16-13**: ESV, NRSVUE, CSB and BSB moved from followedBy to notMentionedBy, and NET to notedBy. Now 0 of 5, so **preferred changes from variant to masoretic**; note rewritten.
  - "A king" for the generic plural מְלָכִים agrees with the singular "he loves" of the next line. That is English for the MT: the same person in another number (pronoun rule; Hosea 10:5).
  - Three of the four print it with no note, so NET's note does not count (pack 09 rule).
  - **Uncertain**: Swete also has βασιλεῖ for מְלָכִים at 16:12, so the singular may be the Greek's own way, and the verse would then be dropped like 5:7 in pack 19. Kept because NET cites Hebrew manuscripts and versions for it.
- **prov-17-6**: the G text now starts at πιστοῦ, and a textNote is added. The digitization joins Swete's τοῦ to the line letter a ("aτοῦ"), so vmerge could not find the author's quotation (as prov-25-20c). Gloss adjusted.
- **prov-18-4 → prov-18-4a**: span narrowed from פִי־ אִישׁ to פִי־. "Man" (אִישׁ, ἀνδρός) is in both, so the G text is now ἐν καρδίᾳ, "in the heart of". Note rewritten.
- **prov-18-4b**: added. Swete's πηγὴ ζωῆς has "life" for חָכְמָה, "wisdom". NET's study note gives the Greek "life" and traces it to 10:11 (Swete 10:11 πηγὴ ζωῆς for מְקוֹר חַיִּים). All six print "wisdom": 0 of 5. It is the same kind of place as 18:4a (an assimilation to a parallel), which the author kept.
- **prov-18-24**: sigla "some LXX mss" → "some LXX manuscripts" (the layer's label). NET moved from neither to notedBy (some Greek mss, Syr, Tg). Its "There are companions who harm one another" is the MT: its own note reads אִישׁ as a form of "there is" and names the Greek manuscripts' יֵשׁ only as Toy's emendation. textNote and note rewritten. Swete has no Greek here: its 18:23 is the Hebrew 19:3 and its 19:1 the Hebrew 19:4, checked in heb-index.json and swete.json. NRSVUE stays neither. Still 0 of 5.
- **prov-20-30**: removed and dropped. NET quotes Swete 20:24 ("bruises and contusions meet evil men") beside the Latin and Toy's emendations, for a verb found only here, and names no Hebrew behind the Greek. It is a Greek guess at a rare word (the Ezekiel 21:15, 23:24 rule).
- **prov-21-4**: note rewritten to give the reason for the count. The Masoretic vowels cannot give "lamp" (נִר "tillage", NET). So ESV's, NRSVUE's and CSB's unnoted "lamp" follow the Greek by the letters rule (as Proverbs 6:24 and 13:11): 3 of 5, variant, unchanged.
- **prov-21-14**: removed and dropped. NET calls the Greek "he who spares gifts stirs up strong wrath" a moralizing translation, loosely related to the Hebrew. That makes it the Greek's own rendering of the same line, with no other Hebrew named (Proverbs 25:20d, pack 19).
- **prov-23-7b**: removed. NET quotes the whole Greek verse but infers another Hebrew only for the "hair" line and calls the rest a free rendering. The span was also wrong: it began at אֱכֹל וּשְׁתֵה, which Swete has (οὕτως ἐσθίει καὶ πίνει). The other record is renamed **prov-23-7** (was prov-23-7a), unchanged: NRSVUE 1 of 5.
- **prov-27-16**: removed and dropped. NET says the Greek took an "etymologizing approach" and translated the same words: "oil" as "name", "right hand" as "auspicious", "grasp" as "called", and "north" from צפן.
- **prov-27-20**: the G text now starts at Κυρίῳ, with a textNote. The digitization joins βδέλυγμα to the line letter a ("aβδέλυγμα"), as at 17:6. Gloss adjusted.
- **Trailing punctuation** removed from the G text, the layer's form, in 16-17a, 16-17b, 16-26, 18-11, 18-22b, 19-7a, 19-7b, 19-13, 22-8a, 22-8b, 22-10, 22-13, 27-15 and 28-2. These records have no other change.

**Checked, no change**:
- **Records**:
  - 16:17a and 16:17b: the pluses NET counts, three lines after 17a and one after 17b.
  - 16:26: NET says the Greek misread פִּיהוּ, so it is other letters.
  - 18:1: NET names the Hebrew behind the Greek (לְתֹאֲנָה).
  - 18:11: partly verified. Swete's ἐπισκιάζει fits NET's "fence" reading.
  - 18:22a: NET prints "good", 1 of 5. 18:22b is the plus at Swete 18:22a.
  - 19:7a and 19:7b: Swete 19:4. NET counts three Greek proverbs and gives Delitzsch's Hebrew.
  - 19:13: Swete 19:10. NET says the line is not based on the MT.
  - 19:18: Swete 19:15, "perhaps having read" חֵמוֹת.
  - 19:29: Swete 19:26. NET names שׁוֹטִים behind μάστιγες.
  - 22:8a: NET calls it "a variant reading". 22:8b is the plus that BSB and NET note.
  - 22:10: the Greek reads ישב, "sit", in וְיִשְׁבֹּת and "court" for דִּין, in place of 10b.
  - 22:13: NET says the Greek reads "murderers".
  - 27:15: the plus "drive out of the house", which NET notes.
  - 28:2: NET says the Greek probably comes from another Hebrew text.
- **Drops agreed**:
  - 17:11. **Uncertain**: NET suggests מְרִיבָה behind ἀντιλογίας, but its own note relates מְרִי to "be contentious", so "contention" can be the Greek's sense of the same word.
  - 19:1: Syriac and Targum only. Swete lacks the verse.
  - 20:20: Swete 20:10 κόραι reads the ketiv "pupil", which is the base text's written form. NET says both mean the same.
  - 21:29: the Greek agrees with the qere.
  - 22:5: a conjecture. Swete has τρίβολοι, "thorns".
  - 25:7: NET cites the Greek for the MT.

No other changes.
