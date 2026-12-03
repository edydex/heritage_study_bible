# Hebrew variant layer: independent peer review of one pack

Another reviewer has turned each verse of `PACK_DIR/pack.md` into variant records in
`PACK_DIR/author.json`, following `BRIEFS/hv-author.md` (read it first: it defines what counts, the
record fields and the rules). Your job is to check every record and every dropped verse against
the pack data, independently. Use only the pack data and the repository files the brief names; do
not browse and do not use memory for any Hebrew, Greek or translation wording.

Check, for each record:

1. **Is it a real place?** A Q, G or S reading that differs in meaning from the MT, printed or
   footnoted by at least one of the six translations. Not spelling, not a name form, not a
   conjecture or Syriac/Vulgate-only reading, not a free Greek rendering of the same Hebrew.
2. **Span.** `wordIds` are consecutive in the pack's list and cover exactly the MT words the
   witness replaces or lacks; for additions, `afterWordId`/`beforeWordId` are right.
3. **Readings.** Q words are in the named scroll's transcription and are preserved (not only inside
   brackets); G words are copied exactly from the named Swete verse (brackets and ¶ removed) and say
   what the record says; S words are in the Samaritan text. Glosses are accurate and plain.
4. **Translations.** Each of ESV, NIV, NRSVUE, CSB, NET and BSB is in the right list, judged from
   its verse text, and `cites` is short and matches its footnote. No footnote is quoted beyond three
   words.
5. **preferred** follows the count of the five (3 or more print the variant → `variant`).
6. **Dropped verses**: agree, or turn them into records.
7. Also look for places the author missed in each verse.

Two rules settled after pack 01 (apply them to every record):

- **Idiom is not evidence.** Count a translation as printing the variant (`followedBy`) only when
  its wording follows the other witness and would not come from a natural English rendering of the
  MT. If ordinary English for the MT gives the same words (for example "Asher's food" for "from
  Asher, his food"), it counts as the MT (`notMentionedBy`, or `notedBy` if it has a footnote).
  When unsure, count it as the MT and say so in `note`. This can change `preferred`.
- **Names.** Keep a record when the witness has a different name: different consonants, not just
  vowel letters or a different transliteration (Iob/Jashub, Hadar/Hadad, Medanites/Midianites,
  Dodanim/Rodanim). Drop spellings of the same name (Puvah/Puah, Hushim/Hashum).

The pack headers' "printed by" lists are a script's guesses and are sometimes wrong; judge from the
verse texts and footnotes. The author's `remark` fields give its reasons; you may keep or drop them.

Write `PACK_DIR/peer.json` with the **corrected full set**: `{"records": [...], "dropped": [...]}`
(the same format; keep the author's records you agree with unchanged). Write `PACK_DIR/peer-notes.md`:
one line per change, with the reason, and a final line "No other changes." In your final message,
report how many records you changed, added or removed, and the most important corrections.

Also apply the rules added to the author brief after packs 02–04 ("More rules settled in packs
02–04"): letters, not idiom; no witness text, no record; names by full consonants; drops for
supplied words, word order and repetitions; G text only from Swete's main text.

Apply the pronoun rule at the end of hv-author.md (same person → MT for all; change of person →
followedBy for all who print it; voice recasts → MT).

Apply the omission rules at the end of hv-author.md (noted omission of a repeat → record; unnoted omission of content → followedBy; both readings printed → neither).
