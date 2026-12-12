# Spanish reading edition (BES)

Heritage includes *La Biblia en Español Sencillo*, second edition (2026), translated and edited by Irma Flores for AudioBiblia.org. The publisher [released the second edition into the public domain](https://audiobiblia.org/spabes_ab/copyright.htm). [eBible](https://ebible.org/find/details.php?id=spabes) identifies its language as Latin American / Mexican Spanish. This import uses the text dated December 7, 2026. No recording is bundled.

Choose **BES** in the translation selector or **Spanish** in the parallel reader. The reader accepts the edition’s complete Spanish book names with or without accents, plus Salmo and Hageo. The canonical URL remains English, for example `/#/john/3/16?t=BES,BSB`. The export command accepts `--translations BES`. Existing reading and export defaults are unchanged.

## Source and reproduction

Run `python3 scripts/import-bes.py` from the repository. The pinned [USFM archive](https://ebible.org/Scriptures/spabes_usfm.zip) is in `scripts/bible-sources/spabes_usfm.zip`. The importer checks its SHA-256 and compares the sequence of verse references in every chapter with the installed KJV. All 66 books, 1,189 chapters and 31,102 numbered positions agree. That comparison checks numbering only.

The importer rebuilds the [verse-per-line export](https://ebible.org/Scriptures/spabes_vpl.zip) in memory and checks its digest before writing. To reproduce that digest, take `spabes_vpl.txt` as UTF-8 without any BOM, normalize line endings to LF and end with one newline. Retain Spanish accents, punctuation and capitalization. The December archive SHA-256 is `e28107bfe41db3bd970a03a20f3b6e9b5952a5ca67cdf92108e8e040362e12f4`. For a new edition, inspect both publisher files and their rights notices before changing either pin.

- All 116 Psalm titles come from the USFM title marker. The raw text keeps them at the start of verse 1. The reader moves the exact prefix to verse 0.
- The layout preserves 21,620 paragraph starts within chapters, poetry, all 22 acrostic headings in Psalm 119 and all 30 speaker labels in Song of Solomon. The verse-per-line file embeds two labels inside verses (1:4 and 8:5). The reader uses the USFM to display these as labels, keeping them outside the selectable and exported Scripture text.
- [1 Samuel 13:1](https://ebible.org/spabes/1SA13.htm) contains only `***` in both source files. Preserve the marker, explain the gap in the reader, and report a missing verse in structured exports. Never supply wording from a different translation.

## Word Study

The publisher does not identify a specific Greek edition in the supplied metadata. For example, BES includes Acts 8:37 and the longer reading in Colossians 1:14, but lacks the longer heavenly witnesses reading in 1 John 5:7–8. Do not infer a single Greek edition from those examples.

The upstream word tags need independent review. In Genesis 1:2 the same Hebrew identifier H5921 is attached to many unrelated Spanish words. The importer strips the tags. Spanish word-form lookup preserves stress and ñ. Greek and Hebrew occurrences can show BES verse context. No automatic phrase links, textual-difference annotations or translation-specific Greek edition are claimed.

Run `node --test tests/bes.test.mjs`, `npm test` and `npx playwright test e2e/bes-reader.spec.js` to check the import and reading paths.
