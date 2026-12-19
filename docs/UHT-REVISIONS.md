# UHT revisions

The Ukrainian Heritage Translation (UHT) is UKRK with numbered revisions
applied in order. UKRK stays exactly as published.

```sh
node scripts/uht/build-uht.mjs                # rebuild UHT after a change
node scripts/uht/build-uht.mjs --check        # fail if UHT is stale
node scripts/word-study/build-renderings.mjs UHT   # Word Study counts for UHT
```

## What the build makes

`scripts/uht/build-uht.mjs` applies `scripts/uht/revisions.mjs` to
`public/data/translations/UKRK.json` and writes
`public/data/translations/UHT.json`:

- `books`: UHT's text, in UKRK's verse numbers.
- `alignment`: for each verse whose length changed, how it lines up with
  UKRK (`src/utils/textAlignment.js`). Unchanged stretches correspond
  character for character; each changed region is
  `[uhtStart, uhtEnd, ukrkStart, ukrkEnd]`. A same-length change, like
  revision 1's ї → і, adds no region.
- `displayAlignment`: the same for the Psalm rows the reader shows (a title
  printed in verse 1 becomes row 0, and verse 1 loses it).
- `textAdditions`, `disputedPassageMarks`, `psalmTitles`: UKRK's [[ ]] marks
  and Psalm titles, moved onto UHT's words.
- `revisions`: how many words and verses each revision changed. The same
  counts go to `src/data/uhtRevisionCounts.json` for the revision history.

## What is carried over from UKRK

- **Word links.** UHT uses UKRK's reviewed New and Old Testament links,
  moved onto its text when they load (`uhtWordLinks` in
  `src/services/uhtText.js`). A link whose words a revision removed is
  dropped. Words a revision adds have no link until UHT gets its own.
- **Verse numbers and layout.** UHT keeps UKRK's verse numbers, so it uses
  UKRK's paragraph and poetry layout. A revision that renumbers verses needs
  the alignment extended across verses first (`regionsOf` rejects text that
  moves).
- **Saved highlights and notes.** UKRK and UHT share them, stored in UKRK's
  offsets, which never change. A selection made in UHT is converted when it
  is saved; one made only of words UHT added keeps UHT's offsets
  (`uhtOffsets`) and is found again by its text.
- **Word Study.** UHT's occurrences and counts come from its own text with
  the moved links.

## Adding a revision

1. Add it to `scripts/uht/revisions.mjs` with the next number. `edits(text,
   ref)` returns `[start, end, replacement]` edits for one verse (or a Psalm
   title, with `ref` null). `replacementEdits(text, pattern, replace)` in
   `src/utils/textAlignment.js` makes edits from a pattern.
2. Describe it for readers in `src/data/uhtRevisions.js` (title, text, date,
   an example). Its counts come from the build.
3. Rebuild UHT and its Word Study counts (commands above), then run the
   tests. `src/services/uhtText.test.js` runs a length-changing test revision
   through links, Psalm titles, marks and highlights.

Keep each edit inside the words it changes. An edit that adds letters at the
edge of a word takes in that word's neighboring letter, so the word's links
and highlights still cover it.
