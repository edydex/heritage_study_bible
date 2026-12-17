# La Biblia en Español Sencillo · Old Testament links

BES is Irma Flores’s 2026 Spanish edition. Its [pinned archive and transcription](../../../BES.md) include 23,145 numbered Old Testament verses. The source column uses the installed WLC-OSHB Hebrew and Aramaic text with UXLC corrections. Neither text is changed here.

## Review and release

A coding assistant reads the indexed words of each verse and records the first pass in `scripts/original-languages/reviewed-bes-ot/author`. A second assistant checks each word and phrase, corrects the decisions and records the final chapter in the parent folder. Both leave notes in this directory. This is an assistant review. Human Spanish editorial review is still welcome.

The registry pins both passes and their notes and requires different reviewers. The builder validates the two sets of anchors before preparing the reader files. The reader checks the allowed chapters, verse counts, review digests and actual verse text. A missing or pending chapter retains the Bible text and word lookup. The book list and open decisions are in [status.md](status.md).

## Conventions

- Follow the [Hebrew review rules](../../claude-review-notes/README-ot.md). Use the actual position of a word, including repeats. The reviewed BSB glosses are hints. Do not use the Spanish publisher’s Strong’s tags as authority. In Genesis 1:2, for example, H5921 occurs in the tags of several unrelated Spanish words.
- Split at spaces and after Hebrew maqqef. Retain prefixes, suffixes and a verb’s implicit subject with their source word. An independent pronoun has its own position. An untranslated direct object marker has no link. A conjunction on that marker may carry an explicit Spanish y.
- Spanish articles normally accompany the noun. Keep a possessive with the word bearing the suffix. Give a personal a to its object. A verb-governed preposition and an auxiliary travel with the verb. A supplied copula in a nominal clause has no source. Do not force a match just because the two texts have similar lengths.
- Attach clitics to their actual source. In Ruth 1:20 the second call fuses the imperative and the indirect object in llámenme. Keep distinct words separate when both texts express them separately. A repeated negative in Spanish may share one Hebrew negative. Distinguish an omitted expression from a genuinely different reading.
- Keep actual Hebrew anchors when the verse numbers differ. Six Hebrew words in Genesis 2:4 belong to the start of Spanish 2:5. Only the opening verb in the displayed Hebrew Jonah 2:2 moves to the end of Spanish 2:1. A split needs reciprocal ownership records. The full book check accounts for every physical Hebrew word exactly once, including omissions.
- Use the written offsets for qere and explain the reading. Check each registered witness against BES independently. A match with another witness records agreement, without assuming the translator used a particular manuscript. Leave different wordings unlinked. In Genesis 4:8 the first campo is in a supplied invitation relative to the displayed Hebrew. The second has its own source.
- The Spanish Psalm title is embedded in the installed first verse. Keep its groups independent. If the Hebrew title occupies a separate row, include that source at verse 0. The reader moves the exact Spanish prefix and its links to the displayed title row. Preserve the 1 Samuel 13:1 marker and never create words for it.

## Working on a chapter

Run from the checkout root.

```sh
python3 scripts/original-languages/build-bes-ot-links.py draft Ruth 1
python3 scripts/original-languages/build-bes-ot-links.py compile /tmp/ruth-1.txt --output /tmp/ruth-1.json
python3 scripts/original-languages/build-bes-ot-links.py check /tmp/ruth-1.json
python3 scripts/original-languages/build-bes-ot-links.py build --output /tmp/bes-build/bes-ot-word-links
python3 scripts/original-languages/build-bes-ot-links.py verify
python3 -B -m unittest discover -s scripts/original-languages -p 'test_bes_ot_links.py'
```

Use `g 2 = 3 4 + 7` to pair Hebrew token 2 with Spanish tokens 3–4 and 7. Indices are zero-based. Use `s` and `t` for source and target gaps with reasons, `m` for moved source words and `v` for registered variants. Pass a JSON file to `--reference-map` for combined sources, for example `{"2:5":["2:5","2:4"]}`. The second set of Hebrew indices begins after the first set. See the two complete reviews and notes for each accepted chapter.

For a record with several witnesses, check the specific reading. In 2 Samuel 12:14 one reported Greek reading omits the word for enemies, while a scroll substitutes another word. The omission needs a source gap only. The substitution also needs the Spanish wording.

When BES puts an addition or substitution on an adjacent verse, record its Hebrew decision on the original row with an explicit Spanish destination, for example `v 1sam-9-26 = follow-G @ 9:25`. For substitutions, name the record in the unpaired Hebrew words. For additions, keep the existing Hebrew boundary, as in 1 Samuel 14:23–24. Include both the record id and `[G]` on the exact unpaired Spanish words. The same rule handles the month at 1 Samuel 10:27–11:1. A single chapter can be drafted alone. A build requires both sides of a cross-chapter reading in each review pass.

Build into an empty staging directory. Inspect the generated books and index before copying them into `public/data/original-languages/bes-ot-word-links/`. The sibling `besOtReviewedChapters.json` goes in `src/data/`. Run `verify` after copying. It compares rebuilt files byte for byte and rejects leftover books.

## Optional private suggestions

`python3 scripts/original-languages/suggest-bes-ot-links.py --output /tmp/bes-ot-hints` writes worksheets for all 39 books to a new directory outside the checkout. A lexical model estimates associations from repeated occurrences in the two installed editions. Its position preference can confuse repeated words and cannot resolve shifted verse boundaries. It proposes individual token pairs, omits weak candidates and supplies no review judgments. Worksheet rows include empty lists. The builder and reader never consume this format. Check every proposal against the original words and account independently for all remaining positions.
