# UKRK Old Testament word-link conventions

The source is the installed UXLC-corrected OSHB Hebrew and Aramaic corpus
(`WLC-OSHB`), pinned to OSHB revision
`3d15126fb1ef74867fc1434be1942e837932691f`. The target is the installed
eBible.org Kulish/Pulyui corpus, identified as `UKRK` and displayed as
**UKRK-R**. Selected reader spelling changes replace single characters
in place and preserve the offsets. The review and published links store the
installed wording and numbering. Berean's local links supplied sense glosses.
Each Ukrainian correspondence is drafted directly against Hebrew and then
checked in a separate assistant review.

## Linking decisions

- Use one installed Hebrew or Aramaic word at a time, splitting at
  spaces and after maqqef. Preserve the whole word with its prefixes and
  suffixes. Mark an unexpressed object marker or relative particle as
  unlinked. An inflected Ukrainian word keeps the Hebrew relationship its
  form expresses, including when a genitive or possessive adjective
  expresses a construct chain. [Rules 1, 2, 4, 7, 10, 16, 50][ot]
- Link a Ukrainian connective to the Hebrew word that carries the relation
  in its own clause. A fresh clause connective, unsupported demonstrative,
  explicit possessor, separate object or copula gets its own target reason.
  An expressed Ukrainian subject corresponding to the person of a finite
  Hebrew verb goes on that verb. A subject that represents a separately
  written Hebrew pronoun goes on that pronoun. [Rules 6, 14, 15, 27–28, 33–36][ot]
- Ukrainian `не` normally goes with the Hebrew negative. A command or wish
  keeps the force of the Ukrainian mood with the matching verb or negative.
  Ukrainian particles used like an auxiliary belong with the corresponding
  verbal phrase. For example, Ruth 1:8 keeps `Нехай` with the jussive.
  [Rules 17, 25, 31, 51–52][ot]
- Prepositions representing Hebrew prefixes or separate source prepositions
  go on those words. Where Ukrainian needs a preposition or a case the
  Hebrew expresses by construction, place it with its relation. Motion or
  a governed complement can go with the predicate, while construct,
  instrument, manner, passive agent, source and result relations go with
  the noun or its inflection. [Rules 41, 54–55][ot]
- Join source words only where they jointly render the same target phrase.
  Keep explicit names including words belonging to a compound name. Leave
  additional identity information with a target note unless it is the
  rendering of a written source word. Place every component of a count or
  unit, retain one explicit occurrence of a Hebrew repeat the translation
  states once, and record any restatement in the same source group.
  [Rules 18, 20, 32, 39, 42, 44–49][ot]
- For qere and ketiv, retain the written anchor and name both forms when
  the Ukrainian represents the qere of that word. If a word was read only,
  account for its Ukrainian words with a target note. If a written word
  was omitted from the reading, document the source gap. [Rules 11, 38][ot]
- Review registered witness differences from the source and Ukrainian
  wording. A followed reading leaves the affected Hebrew anchors and
  Ukrainian words unlinked, with the place ID and witness. An addition
  verifies the unchanged Hebrew boundary and leaves only the additional
  Ukrainian words unlinked. A boundary in an adjacent verse must be its
  last or first printed word, as appropriate. Its verification leaves the
  displayed source rows unchanged. A genuine omission needs a reason on the
  omitted Hebrew and can have no separate Ukrainian span. Where witness
  identification is uncertain, record the uncertainty and leave disputed
  spans unlinked. For consonant-preserving
  vocalization differences without a registered variant, apply rule 43
  and identify the reading. [Rules 12, 22, 43][ot]

## Titles and reference boundaries

Review by installed Ukrainian verse number and record the exact displayed
Hebrew reference. The latter can differ from the original witness's
`sourceRefs`. Psalm 23:1 retains the title within the verse in both installed
corpora. In Jonah, UKRK 1:1–16 corresponds to Hebrew display 1:1–16. UKRK
chapter 2 begins with the fish verse, displayed as 1:17 in the Hebrew
corpus, and the following UKRK numbers are one higher than the Hebrew
display through 2:11. The verified reference map for later authoring is
[jonah-2.reference-map.json](jonah-2.reference-map.json). Check shifted
numbers by their text. Some Ukrainian psalms will need manual title and
verse-boundary decisions where an installed target row contains text from
multiple Hebrew rows. Confirm the reader can render row-0 and split anchors
before accepting such a chapter. In this pilot the data keeps Psalm 23:1
intact, but the reader moves the Ukrainian title to verse 0 and removes
18 UTF-16 units from verse 1. The reader must project the title and its
links separately and rebase the verse body before enabling UKRK OT links.

## Draft, review and build

The builder reads only installed sources and prints numbered Hebrew and
Ukrainian words with BSB glosses and registered witness notices. A review
editor file adds these decisions to each verse:

- `g 0 1 = 2 3 + 8` links the two Hebrew words to a contiguous Ukrainian
  phrase and a separate word. A short factual note can follow ` // `.
- `s 2 = reason` and `t 4 5 = reason` account for unlinked Hebrew and
  Ukrainian words. Every word is accounted for once. Punctuation-only
  tokens do not need links.
- `v ruth-1-14 = source-text` records a witness comparison. Other decisions
  are `follow-G`, `follow-Q`, `follow-S`, and `uncertain`. Where a
  followed witness has translated wording, the target reason names the
  record ID and records the witness in brackets, for example `[G]`. For
  an addition the preceding or following Hebrew boundary can still link
  to its own translation. For a record spanning multiple Hebrew verses,
  the editor lists it as a ranged candidate. Record its decision at the
  Ukrainian row containing the variant wording. A range decision must
  still be supported by the registered Hebrew anchors. A supplemental
  row can have a variant affecting words translated in its own verse.
  Mark the scenario only on the row containing the affected wording.

Run from the repository root:

```sh
python3 scripts/original-languages/build-ukrk-ot-links.py draft Ruth 1 > /tmp/ruth-1.txt
python3 scripts/original-languages/build-ukrk-ot-links.py compile /tmp/ruth-1.txt --output /tmp/ruth-1.json
python3 scripts/original-languages/build-ukrk-ot-links.py check /tmp/ruth-1.json
python3 scripts/original-languages/build-ukrk-ot-links.py build --output /tmp/ukrk-ot-word-links
```

`compile` uses chapter, word indices and source references against the
installed text. Provide an editor with a verse-by-verse reviewed choice.
Use `--reference-map` with `draft` for known shifts. Use an array when
an installed Ukrainian verse spans multiple Hebrew rows. For example,
in Esther 1 the map value `"1:8": ["1:8", "1:7"]` retains the primary Hebrew
row and adds an exact reference for the transferred wording. The editor
lists the source ranges separately. Every linked word keeps its actual
chapter, verse and local offset. If another Ukrainian row renders part of
the same Hebrew reference, mark those words as accounted for at their
other target row and link them only where they are rendered.

A psalm title stored in an installed Hebrew superscription can be
included as a supplemental reference such as `["3:1", "3:0"]`. The
review keeps the complete installed Ukrainian row. The reader still
needs to project its title and verse body and to admit the Hebrew verse-0
anchors before this mapping can be used in the displayed rows.

The peer works through
each verse from the author file and writes a separate note. A single
reviewer's file can compile and check but it stays outside the build
registry. The registry pins the final chapter and both review notes by
SHA-256 and records the separate reviewer identifiers. `build` checks all
registered chapters and only emits those chapters. It writes UTF-16
offsets for the JavaScript reader and marks unreviewed target references
as unavailable.

[ot]: ../../claude-review-notes/README-ot.md
