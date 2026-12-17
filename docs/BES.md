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

The upstream word tags need independent review. In Genesis 1:2 the same Hebrew identifier H5921 is attached to many unrelated Spanish words. The importer strips the tags. Spanish word-form lookup preserves stress and ñ. Greek and Hebrew occurrences can show BES verse context.

### Old Testament links

Open BES beside Original languages in the Old Testament. All 929 chapters have two assistant reviews of the Spanish and Hebrew or Aramaic word matches. Tap to compare words or hold one to open Word Study. For example, in Genesis 2:5 the first Dios points to the end of Hebrew 2:4 and the second to Hebrew 2:5. In Psalm 23 the title and opening line have separate links. In Malachi 4:6, the two occurrences of padres refer to different words in Hebrew 3:24. Word Study shows verse context without highlights wherever a checked correspondence is unavailable.

See the [book and chapter list](word-links/codex-ot/bes/status.md) and [review procedure](word-links/codex-ot/bes/README.md). A recorded gap can reflect supplied wording, a difference between editions or an unresolved match.

### Reviewed New Testament links

Select BES beside Original languages (Nestle 1904) or a supported NT translation. Tap a paired word to see both sides, or hold it for its Greek lemma. A Spanish word without a match opens Spanish word-form lookup. For example, Colossians 1:13 (`/#/colossians/1/13?t=BES,ORIGINAL`) pairs **libró** with **ἐρύσατο**. The blood phrase in the next verse has no corresponding words in this Greek edition. In 3 John the last eleven Greek words are numbered 1:15 and the Spanish greeting is part of 1:14. Their links retain those two different references. The existing Romans and Colossians grammar pilot uses the actual linked Greek occurrence.

All 260 New Testament chapters (7,957 Spanish verses) passed two word-by-word checks. The reader accepts only [reviewed chapters](../src/data/besReviewedChapters.json). The 120,103 correspondences cover 148,675 of 162,360 Spanish word occurrences. Each remaining occurrence has a recorded reason, including grammatical expansions, repeated wording and differences between texts. The [index](../public/data/original-languages/bes-word-links/index.json) counts **Spanish** verses separately from review rows, which also include Greek-only verse numbers. The review is by two coding assistants. It has not had a Spanish-speaking human editorial review.

Fifteen Spanish verses have no matching text in Nestle 1904. They keep Spanish lookup without Greek links. These are Matthew 17:21, 18:11 and 23:14, Mark 7:16, 9:44, 9:46, 11:26 and 15:28, Luke 17:36 and 23:17, Acts 8:37, 15:34, 24:7 and 28:29, and Romans 16:24. Two more have no same-numbered Greek verse but do have matching text. Acts 19:41 links to Greek 19:40 and 2 Corinthians 13:14 to Greek 13:13.

The pinned USFM repeats thirteen words in 1 Thessalonians 1:8, from the second occurrence of “ustedes en Dios” through “no tenemos”. Preserve the publisher’s wording. The duplicate must not receive a second set of anchors.

### Rebuilding the links

Run `python3 scripts/original-languages/build-bes-links.py` from the repository, or add `--check` to verify the outputs without rewriting them. The build checks both complete chapter decisions against the pinned Spanish text, individual book files, Greek text, concordance and metadata corrections. The shared compiler checks phrase boundaries, moved words and ownership. The reader receives the peer-corrected decisions only.

The [registry](../scripts/original-languages/bes-review-status.json) identifies separate authors and peers. It pins SHA-256 digests for each role’s decisions and notes in `scripts/original-languages/reviewed-bes/{author,peer}/`. An accepted chapter requires both passes. Review changes in both languages before updating any digest. The explicit additions list permits double brackets only over verified unlinked wording, never over a grammatical expansion or a substitution merely because the wording differs.

Each decision line starts with a verse number and has one selector for each Spanish word, in order. A selector is a zero-based index into the whitespace-separated Greek words. Identical selectors form one group even when the words are apart. `=` repeats the preceding selector. Combine Greek words with `+` and optionally specify the study head with `/N`. For example, `3+4/4` links words 3 and 4 and opens word 4 in Word Study. An unlinked Spanish word takes `-`. Explain every unused source or target position after `|`, using the gap codes in [bes_reviews.py](../scripts/original-languages/bes_reviews.py) or a specific reason. For example, `s3=article; t4-8=variant: The blood phrase is absent in this Greek verse.`

To move a word across a boundary, prefix its selector with the actual Greek reference, e.g. `1:15@0`, and record its exact destination on the donor line, e.g. `s0-10=moved:1:14 The greeting ends Spanish verse 14.` Include a row for every Greek-only and Spanish-only number.

Run `python3 -m unittest discover -s scripts/original-languages -p 'test_bes_links.py'`, `npm test` and `npx playwright test e2e/bes-reader.spec.js` to check the import, review gates and reading paths.
