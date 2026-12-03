# Hebrew variant layer: sweep of earlier packs for rules settled later

Packs 01–19 were reviewed before several rules were settled. Your job is to bring the records of
the packs you are given into line with those rules, and with footnotes the first crawl missed,
**without re-litigating anything else**. Change a record only when a rule below, or a footnote now
visible, requires it. Use only the pack data and the repository files named here; do not browse and
do not use memory for any Hebrew, Greek or translation wording.

Read first: `BRIEFS/hv-author.md` (all of it: what counts, the record format, and every rule section
at the end), then `REPO/docs/hebrew-variants/PROPOSAL.md`, section "Review packs" (one bullet per
pack, and the rule bullets).

For each pack `NN` you are given, `PACK_DIR = HEBVAR/packs/NN` has:
- `peer.json`: the current records and dropped verses (author form; the merge step fills Hebrew and
  checks texts). **You edit this file in place** (a backup is in `peer-pre-sweep.json`).
- `pack.md`: what the original reviewers saw. `pack-v2.md`: the same verses rebuilt from the second
  crawl, which kept **every** footnote and complete verse texts. Compare the two: notes only in
  pack-v2.md (for example NRSVUE's lower-case "Q ms" notes, or notes that name Theodotion) were not
  seen by the reviewers.
- `author-notes.md`, `peer-notes.md`: the reasons given. The review files in
  `REPO/docs/hebrew-variants/reviews/` for packs 20–29 show the latest decisions.

## Rules to apply (with the pack where each was settled)

1. **Pronoun rule (after pack 16).** Same person made explicit (number, referent, a supplied subject)
   → every translation printing it counts as the MT (`notedBy` if it has a note, else
   `notMentionedBy`). Change of person (1st ↔ 2nd ↔ 3rd) → every translation printing the other
   person is `followedBy`, with or without a note. Voice recasts with no change of meaning → MT; a
   passive that removes a stated subject is a different reading (Jeremiah 38:23, pack 23).
2. **Omission rules (packs 20–25).** A witness lacking a repeated clause, printed shorter with a note
   → record it (`kind: omission`). Unnoted omission of a repetition → English style (MT). Unnoted
   omission of content (a name, place, measure, meaningful clause) → `followedBy`.
3. **Both readings printed → `neither`** (Jeremiah 41:9, Daniel 9:27).
4. **Wording printed alike is counted alike (pack 09 rule, used through pack 29).** If translations
   print the same wording, some with a witness note and some without: when the MT (its letters, a
   sense the pack data shows for the MT word, or ordinary English) can give that wording, all count
   as the MT (noted ones in `notedBy`); when the MT cannot give it, all count as `followedBy`. A
   sense of the MT word counts only if the pack data shows it (a note or lexicon citation): Isaiah
   34:13 and 48:10 (pack 21) vs Hosea 13:10 (pack 27). One noted against one unnoted is not enough to
   decide; then judge the unnoted one by its own wording.
5. **New notes.** Where pack-v2.md shows a witness note the reviewers did not see, update the
   translation's list (`notedBy`, or `followedBy` if its text prints the reading) and `cites`.
   A note about a different place in the same verse does not belong to this record. A note that
   reveals a real place with no record may become a new record (next free id letter).
6. **Commentary scrolls.** A Q reading with null text whose words are preserved in a commentary or
   quotation scroll (see the section in hv-author.md and `HEBVAR/dss-nonbib-lines.txt`) gets real
   text with `scrollLines`. Known case: `ps-37-20` (4Q171, 4QpPsᵃ).

Recompute `preferred` from the five (3 or more `followedBy` → `variant`, with `witnesses`; otherwise
`masoretic`) and keep `confidence` and `note` truthful after any change. Keep ids stable.

## Output for each pack

- `PACK_DIR/peer.json`: the corrected full set (unchanged records byte-for-byte as they were).
- `PACK_DIR/sweep-notes.md`: a title line, a blank line, then one line per changed record ("- id:
  what changed and which rule"), and a final line "No other changes." (or only that line).
- Run `python3 -I HEBVAR/tools/vmerge.py PACK_DIR` and fix anything it reports until it prints no
  errors; leave its merged.json in place. Write nothing in REPO and run no git commands.

In your final message, list per pack the records changed and every change of `preferred`.
