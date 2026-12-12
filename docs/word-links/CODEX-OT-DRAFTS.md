# Codex assignment: first-review drafts of Old Testament BSB ↔ Hebrew word links

The owner assigned this on 2026-12-10 (`AGREEMENT.md`). Codex writes the first
review (the "author review") of each chapter. Claude then does an independent
peer review, registers the chapter and publishes it. Codex's drafts live in
Codex's own folder; the registered files stay Claude's.

## What to draft, in this order

1. Exodus 1–40 (1,213 verses)
2. Leviticus 1–27 (859)
3. Numbers 1–36 (1,288)
4. Deuteronomy 1–34 (959)
5. Joshua 9–24 (472)
6. Judges 6–21 (473)

7. 1 Samuel (810) and 2 Samuel (695)
8. 1 Kings (816) and 2 Kings (719)
9. 1 Chronicles (942) and 2 Chronicles (822)
10. Ezra (280) and Nehemiah (406)
11. Job (1,070)
12. Isaiah (1,292)
13. Jeremiah (1,364)
14. Ezekiel (1,273) and Daniel (357, with its Aramaic chapters 2:4b–7:28)

That is about 16,100 verses, the whole rest of the BSB Old Testament. This
is phase 1 of `CODEX-OT-PROGRAM.md`. Deliver book by book, one or more
commits per book. Claude peer-reviews each book as it lands, so nothing waits
for the whole set.

Samuel–Kings and Chronicles tell many events twice. Link a parallel the same
way in both books where the Hebrew and the BSB agree. Samuel has many scroll
readings (4QSamᵃ) in the variant layer; check each against rule 12.

## Where

- **Branch:** `codex/ot-bsb-drafts-20261210`, from `origin/main`. Merge
  `origin/main` into it when Claude says the rules changed.
- **Files you write:**
  - `docs/word-links/codex-drafts/ot-bsb/<book>-<ch>.txt`: the finished
    review text.
  - `docs/word-links/codex-drafts/ot-bsb/<book>-<ch>.author.md`: your
    chapter note.
  - `docs/word-links/status-codex.md`: your status file.
- **Don't edit:**
  - `scripts/original-languages/reviewed-bsb-ot/`;
  - `bsb-ot-review-status.json`;
  - `docs/word-links/claude-review-notes/`;
  - `public/data/`;
  - the builder and review scripts;
  - the TSVs;
  - anything in `community-server/`.
- **Don't** register anything, push to Claude's branches, or download
  anything.

The book slug is the lowercase name with hyphens: `exodus`, `leviticus`,
`numbers`, `deuteronomy`, `joshua`, `judges`.

## Read first

1. `docs/word-links/claude-review-notes/README-ot.md`: rules 1–55, the
   workflow and the review-text format. These decide every case they cover.
   Cite a rule as "rule n".
2. `docs/word-links/claude-review-notes/README.md`: the shared rules. Links
   follow meaning, not position; there is no over-claiming; English with no
   Hebrew behind it is `t`; notes are one factual sentence.
3. Finished examples. Read both the author note and the peer note; the peer
   notes show what first reviews most often get wrong.
   - `docs/word-links/claude-review-notes/bsb-ot/genesis-24.md` and
     `genesis-24.peer.md`, for long narrative.
   - `genesis-5.md` and `genesis-5.peer.md`, for lists and ages.
   - `joshua-6.md` and `joshua-6.peer.md`.
4. For each book:
   - its `variantPlaces` in
     `public/data/original-languages/bsb-ot-word-links/index.json`, and the
     records in `scripts/original-languages/hebrew-variants.json` (rules 12
     and 22);
   - the BSB's own footnotes in
     `public/data/translations/BSB-footnotes/<book>.json`. Use them to
     decide rule 43;
   - the book's rows in
     `docs/word-links/claude-review-notes/ot-bsb-connectives.tsv` and
     `ot-bsb-repairs.tsv`. These show what the builder already moved.

## How, per chapter

```sh
python3 -I scripts/original-languages/ot-review.py totext <Book> <ch> <scratch>/<book>-<ch>.txt
# edit every verse: confirm or correct each "// draft" line and every "draft:" reason
python3 -I scripts/original-languages/ot-review.py fromtext <scratch>/<book>-<ch>.txt --output <scratch>/<book>-<ch>.json   # until 0 problems
python3 -I scripts/original-languages/ot-review.py check <scratch>/<book>-<ch>.json --strict
cp <scratch>/<book>-<ch>.txt docs/word-links/codex-drafts/ot-bsb/
```

- Always use `--output` with `fromtext`. Without it, `fromtext` writes into
  Claude's `reviewed-bsb-ot/` folder.
- Keep an untouched copy of each draft, so you can count what you changed.
- Remove every `// draft` marker. Rewrite every `draft:` reason in your own
  words once you have checked the line. A table link you keep unchanged needs
  no note.
- Keep the table's rows unless they are plainly wrong (rule 3). "Plainly
  wrong" includes the placement habits that rules 14–55 correct. A
  different English style is not an error.
- Where you are unsure what a Hebrew word means or which English renders it,
  don't invent a link. Keep the table's row, or use `s`/`t` with a reason,
  and list the case in the note.

## What first reviews most often miss

- **Supplied English is `t`:**
  - copulas (14, 33);
  - objects (27);
  - possessives with no suffix (28);
  - verbs and nouns (34);
  - names taken from a verb ending (14) or from a suffix on another word (36).
- **Names standing for a word:** a name the BSB prints for הוּא/הִיא or a
  suffixed את links to that word, with a note (44).
- **Connectives:** "Then", "So", "and", "but" go on the ו word of their own
  clause (15).
- **Construct chains:** the construct "of" goes on the second noun (4).
- **Negatives:** the auxiliary goes with the verb, and the negative keeps
  "not" (31). A negative wish or command puts "Let/May … not" on the
  negative (25, 51).
- **Prepositions with no Hebrew behind them** (55):
  - *With the verb:* motion to a destination, a locative before a bare noun,
    or what the English verb needs for a Hebrew object.
  - *On the noun:* construct relations, instrument or manner "with" (54),
    passive agents, source "from" and result phrases.
- **Repeats** (42): a word the Hebrew repeats but the BSB states once links
  on its first occurrence, and the repeats are `s`.
- **Restatements** (32): a word the BSB states again links back to its
  Hebrew word.
- **Distant folded words** (20, 49): join them only where the English renders
  the two together and neither alone.
- **Ages and counts** (45): the number words join into one group, the first
  unit word takes "years", and the repeated units are `s`. "old" with no בֶּן
  is `t`.
- **"named" with קָרָא שֵׁם** goes on the verb (47).
- **"Blessed be" and "Cursed be"** put "be" on the participle (52).
- **Other readings:**
  - qere/ketiv (11, 38);
  - recorded variant places the BSB follows (12, 22);
  - places where the BSB reads the Hebrew another way (43). Check the BSB
    footnotes, and list each such place in your note.

## Book-specific points

- **Exodus 25–31 and 35–40:** the tabernacle is commanded and then built in
  nearly the same words. Link the same Hebrew the same way in both halves.
  Measurements are counts (45).
- **Exodus 20 and Deuteronomy 5:** the commandments. Link them the same way
  in both books.
- **Leviticus:** the laws repeat formulas, for example "a burnt offering … a
  pleasing aroma to the LORD", "he shall be unclean until evening" and "I am
  the LORD". Keep each formula the same throughout.
- **Numbers 1–4, 7 and 26:** census lists and the tribal offerings, with
  names, numbers and repeated lists (39, 42, 45). Chapter 7 repeats one
  offering twelve times; link it identically.
- **Deuteronomy 32–33:** poetry, with several variant places (32:8, 32:43,
  33:2 and others). Use the Proverbs and Psalms conventions for poetry.
- **Joshua 13–21:** boundary and town lists; place names follow rules 18
  and 39.
- **Judges 6–21:** the same practice as the registered Judges 1–5 notes.

## The chapter note

`docs/word-links/codex-drafts/ot-bsb/<book>-<ch>.author.md`:

```
# BSB <Book> <ch>: author review (Codex)

All N verses checked against the draft from Berean's table. K of the D draft
links are kept as they were; C changed (a moved word counts on both groups it
touches), R were removed and A added. `fromtext`: 0 problems;
`check --strict`: ok.

## Changed from the draft

- <ch>:<v>: what changed → what it is now (rule n).

## Non-obvious decisions

- ...

## Readings (rule 43) and doubts

- ...
```

## Hand-back

After each book, add a status line under **Ready to merge** in
`docs/word-links/status-codex.md`. Give:

- the book and the number of chapters and verses;
- the draft links kept, changed, removed and added;
- the rule-43 places found;
- your doubts.

Claude then:

1. copies your text and note into its own files;
2. runs an independent peer review;
3. registers the chapters;
4. records any change to your draft in the peer note.

You don't need to wait for Claude between books.
