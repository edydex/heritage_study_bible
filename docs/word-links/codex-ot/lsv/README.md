# Literal Standard Version Old Testament word links

This draft pairs the installed Literal Standard Version (LSV) with the installed
UXLC-corrected OSHB Hebrew and Aramaic corpus, `WLC-OSHB` at revision
`3d15126fb1ef74867fc1434be1942e837932691f`. The LSV text is © 2020 Covenant
Press, licensed under CC BY-SA 4.0. The resource records the source and
translation hashes. The installed LSV wording and numbering determine the
target text and verse keys.

## Review conventions

- Use the registered BSB review as a starting point when its source words
  match the installed Hebrew text. Check each of those words against the
  specific LSV occurrence. Re-read any moved clause, split phrase, repeated
  word or gap against Hebrew directly.
- Keep Hebrew and Aramaic words intact. Split at spaces and after maqqef.
  Keep translated prefixes, suffixes and verbal subjects with their word,
  including where LSV changes the English order. Link `YHWH` to its actual
  printed source occurrence. A bare direct-object marker has no English
  anchor. A conjunction on that marker can have one.
- Link the English function words that realize a source construction, including
  an English auxiliary at the matching verb or a preposition on a construct
  or possessed noun. Give supplied words and omitted Hebrew wording a reason
  when they have no counterpart. Brackets remain exactly where the LSV
  prints them. A word inside brackets is still reviewed for correspondence.
- In a bare duration such as “for seven days”, keep “for” on the count
  and “days” on the unit. Preserve a separate word or prefix when it
  expresses the preposition itself. Distinguish the causal “for” in
  Leviticus 8:33. An inverted hyphenated count such as “forty-nine” in
  Leviticus 25:8 stays together. Keep individually expressed hundreds
  and thousands separate as in Numbers 1:46.
- For a possessive phrase such as “a father’s house” in Numbers 3:24,
  keep “a father’s” together and give “house” its own anchor. The same
  applies to “the king’s” in Numbers 21:22.
- Where each written Hebrew component of a name has its own printed
  counterpart, anchor them separately even across a hyphen. For example,
  in Kadesh-Barnea each part has its own link. Keep the two pieces of
  Ba‘al on one Hebrew word. A single target word for a multiword name
  still requires a joint link. Component links preserve the name’s
  spelling and do not assign a separate lexical meaning to each part.
- Link a repeated form to the specific occurrence. Where the LSV renders a
  Hebrew idiom as one phrase, group the words that jointly convey that phrase.
  Keep adjacent words with independent meanings in their own groups.
- Keep the written offset for a word whose qere the LSV follows and document
  the reason. Record judgments about registered variants by place. When the
  LSV follows a different witness, leave the affected source and target words
  unlinked and name the record ID and witness in the notes. For an addition
  preserve the actual Hebrew boundary, including a verified edge in an
  adjacent verse if the record uses one. Keep uncertain readings explicit.
- Use actual Hebrew displayed references. The physical numbered references
  in `sourceRefs` can differ. For example, installed Jonah 1:17 retains the
  Hebrew fish verse whose physical reference is `Jonah.2.1`.

See the [Old Testament review rules](../../claude-review-notes/README-ot.md)
for the Hebrew-side conventions used here.

## Authoring and peer review

The draft command prints numbered words, physical Hebrew references and
registered variant hints. The BSB phrases shown come from registered BSB
reviews. Author decisions use `g <source indices> = <target indices>` and
`+` between separate target ranges. Use `s <indices> = reason` for a source
gap and `t <indices> = reason` for a target gap. Every word is accounted for
exactly once. The variant choices are `source-text`, `follow-G`, `follow-Q`,
`follow-S` and `uncertain`. Where a followed reading has a target span,
name its record and witness, for example `[G]`, in the target reason.

```sh
python3 scripts/original-languages/build-lsv-ot-links.py draft Ruth 1
python3 scripts/original-languages/build-lsv-ot-links.py compile /tmp/lsv-ruth-1.txt --output /tmp/lsv-ruth-1.json
python3 scripts/original-languages/build-lsv-ot-links.py check /tmp/lsv-ruth-1.json
python3 scripts/original-languages/build-lsv-ot-links.py build --output /tmp/lsv-ot-word-links
```

Supply `--reference-map` to `draft` when the target has moved a whole or
partial source verse. A list selects multiple actual Hebrew rows. For a
split across two translated rows, attach each Hebrew word only to the row
where the LSV renders it. Use `m <indices> = <chapter>:<verse>` for the
other words in a shared Hebrew row. The book check verifies the precise
source position at the named destination, including a documented omission.
For example, LSV Genesis 8:16 and 8:17 divide Hebrew 8:17. Its first fifteen
words belong to 8:16 and the remaining six to 8:17. A locally installed Hebrew superscription can
be a supplemental source at chapter:0.

A separate reviewer reads every verse and checks each word link from the
author's first pass. The registry stores the accepted peer result and
both review notes by SHA-256, with separate reviewer IDs. `build` accepts
only registered chapters and emits exact UTF-16 offsets for the reader.
The resource identifies the unreviewed references even when adjacent
chapters are available.

## Psalm title display

The raw installed LSV keeps the David attribution in Psalm 23:1, as does
the Hebrew source. The reader extracts the attribution to row 0 and
removes it from the displayed body. This draft records the exact raw
offsets. Supporting LSV links in the reader requires a title/body offset
projection and, for chapters with separately installed Hebrew
superscriptions, support for Hebrew verse 0.
