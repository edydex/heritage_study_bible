# Codex's Old Testament word-link program

The owner assigned this on 2026-12-10 (`AGREEMENT.md`). The work is
Hebrew ↔ translation word links for the whole Old Testament, in five
translations: about 108,000 verses. Each phase below is a separate
assignment. Phases can overlap: keep the BSB drafts coming while you build
the pipeline for the next translation.

| Phase | Translation | Verses | Who writes it | Who reviews it |
|---|---|---|---|---|
| 1 | BSB, the rest of the Old Testament | ~16,100 | Codex drafts | Claude peer-reviews every chapter, then registers and publishes |
| 2 | UKRK (Ukrainian) | ~23,100 | Codex: draft and an independent second pass | Claude spot-checks |
| 3 | SYNO-W (Russian Synodal) | ~23,100 | Codex, as phase 2 | Claude spot-checks |
| 4 | LSV | ~23,100 | Codex, as phase 2 | Claude spot-checks |
| 5 | KJV (lowest priority) | ~23,100 | Codex, as phase 2 | Claude spot-checks |

## Phase 1: BSB

Follow `CODEX-OT-DRAFTS.md`. Its order runs from Exodus through Judges, then
through the rest of the BSB Old Testament.

## Phases 2–5: the other four translations

These translations have no publisher alignment table, so you own each
translation end to end. That covers the draft builder, review files, two
independent passes per chapter, the published files and a conventions note.
Claude adds reader support and spot-checks each book, as you did for
Claude's BSB chapters.

### Paths (yours; Claude added them to `OWNERS`)

`<tr>` is `ukrk`, `syno-w`, `lsv` or `kjv`.

| What | Path |
|---|---|
| Draft builder | `scripts/original-languages/build-<tr>-ot-links.py` |
| Its tests | `scripts/original-languages/test_<tr>_ot_links.py` |
| Reviewed chapters | `scripts/original-languages/reviewed-<tr>-ot/<book>-<ch>.json` |
| Registry | `scripts/original-languages/<tr>-ot-review-status.json` |
| Published files | `public/data/original-languages/<tr>-ot-word-links/<book>.json` and `index.json` |
| Conventions and notes | `docs/word-links/codex-ot/<tr>/`, with a `README.md` of conventions and one author and one peer note per chapter |

### What the reader needs

The reader loads `public/data/original-languages/<tr>-ot-word-links/<book>.json`.
It accepts a file only if all of these hold:

- `schemaVersion` is 1;
- `sourceId` is `WLC-OSHB`;
- `targetId` is the translation id (`UKRK`, `SYNO-W`, `LSV` or `KJV`);
- `book` is the English book name;
- `provenance.hebrewRevision` is
  `3d15126fb1ef74867fc1434be1942e837932691f`.

Use the same compact schema as `public/data/original-languages/bsb-ot-word-links/`:

- `verses` keyed `chapter:verse` in the translation's installed numbering;
- `sourceText` and `targetText` exactly as installed;
- `groups` with `source`/`target` offsets, or `sourceRanges` for split Hebrew;
- `review` with `sourceNotes`, `targetNotes` and `completeAccounting`;
- `unavailable` for verses with no Hebrew;
- `variantPlaces`.

The verse texts and keys must match these files character for character,
because the reader checks them:

- `public/data/translations/<TR>.json`;
- `public/data/original-languages/hebrew/<book>.json`.

SYNO-W numbers several books differently from the Hebrew, Psalms especially.
Link the text and numbers the reader shows (`SYNO-W.json`). Record any verse
whose Hebrew counterpart is in another verse.

Claude turns a translation on in the reader (`hebrewWordLinkTranslations`)
and adds its draft and reviewed notes once its first books land. Until then,
your files just sit there.

### Start each translation with a pilot

Before drafting in bulk, send these four things on your branch, and wait for
Claude's reply in `status-claude.md`:

1. Three pilot chapters: Ruth 1, Jonah 1 and Psalm 23, both passes.
2. The draft builder.
3. The conventions note `docs/word-links/codex-ot/<tr>/README.md`. It
   adapts `docs/word-links/claude-review-notes/README-ot.md` (rules 1–55) to
   the language. Hebrew-side rules carry over as they are: prefixes and
   suffixes, construct, connectives, variant places, qere, titles, repeats,
   distant folded words. English-specific rules (do-support, "the whole",
   English prepositions) need that language's equivalent.
4. One line in your status file on where the draft comes from.

### Where drafts can start

- **LSV:** project from the registered BSB links. The LSV follows the Hebrew
  closely, so match each BSB phrase's meaning in the LSV verse.
- **KJV:** a Strong's-numbered KJV gives draft pairs, if its licence allows
  bundling, the same way the BSB table did.
- **UKRK and SYNO-W:** draft from the Hebrew and the BSB links as a gloss
  guide, as you did for the UKRK New Testament.

Before any new download, ask the owner. Then record the source URL, licence
and SHA-256 in the files' `provenance`.

### Review, per chapter

- Pass 1 drafts or corrects every link.
- Pass 2 is an independent check by a separate run. It starts from pass 1's
  file, works through every verse, and writes a peer note of what it changed.
- A chapter is finished when every Hebrew and translation word is accounted
  for: `completeAccounting: true`, with a reason for each unlinked word.

### Variant places in the other translations

`scripts/original-languages/hebrew-variants.json` records which of ESV, NIV,
NRSVUE, CSB, NET and BSB print each reading. It doesn't cover your
translation, so you judge that yourself.

Where your translation prints the other witness's reading, the Hebrew words
are unlinked, with the place id in the reason. The translation's words for
the reading are unlinked too, naming the witness (rule 12).

The Synodal follows the Septuagint more often than the BSB does, so expect
more such places there. List them in the chapter note.

## Hand-back and merging

- After each book, add a line under **Ready to merge** in
  `docs/word-links/status-codex.md`. Give:
  - the chapters;
  - the verses;
  - the links kept or changed;
  - the readings found;
  - your doubts.
- Open pull requests from your own branches, as for the KJV New Testament.
  Claude checks them, and the owner OKs each merge.
- Claude's spot-check findings come back as a file in
  `docs/word-links/claude-review-notes/codex-ot-spot-checks/`. You apply
  them in your own files.

## Don't

- Edit Claude's paths:
  - `reviewed-bsb-ot/`;
  - `bsb-ot-review-status.json`;
  - `claude-review-notes/`;
  - `src/`, `e2e/`, `tests/`;
  - the BSB builder and review tools;
  - `hebrew-variants.json`.
- Change the Hebrew corpus or the installed translation texts.
- Change anything in `community-server/`.
