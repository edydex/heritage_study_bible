# Review of PR #128 (codex/bes-spanish): BES Spanish translation and Spanish–Greek word links

Reviewed at 59872395 (merge base with main d13b27c3). Read-only review: nothing was pushed, committed or commented. Scratch worktree removed afterward.

## Verdict

Fit to merge **after fixes**. The licence is clean, the code is careful, all tests and the build pass, and there are no conflicts. The spot-checked word links are very good. One data problem must be fixed first: about 4,400 explanations that readers see when they tap an unlinked word are raw review codes (for example "grammar", "article" or "implicit:Opening connective left unstated"). No other translation has this problem.

## 1. Licence

- audiobiblia.org copyright page: "Placed into the Public Domain 2026 AudioBiblia.org / Irma Flores". The same page gives the Spanish form "Liberado al dominio público". It names the work as *La Biblia en Español Sencillo – Segunda Edición (2026)*, translated and edited by Irma Flores.
- eBible details page (spabes): labeled "Public Domain", translation by AudioBiblia.org. The page was last updated 2026-12-07. Neither page sets conditions on commercial use, changes or attribution.
- The `copr.htm` inside the pinned USFM zip also says "Public Domain" and dates the source files 7 Dec 2026, which matches the PR.
- **Verdict:** a public-domain release imposes no conditions. Bundling the text in a public non-commercial website (or a commercial one), reformatting it, moving Psalm titles, stripping word tags and adding bracket marks are all allowed. **No credit is legally required.** Crediting Irma Flores / AudioBiblia.org and eBible.org, as the PR does in `src/data/translations.js:77` and the link-file provenance, is good courtesy. The publisher's page cites Revelation 22:18–19 about faithfulness. That is a request, not a licence condition.
- **The PR's claims match the sources.** `docs/BES.md` says the second edition was released into the public domain, links both pages and dates the import to December 7, 2026. The link files carry `license: "Public domain"` with `licenseUrl` set to the AudioBiblia copyright page. The docs also state honestly that the review was by two coding assistants, with no human Spanish editorial review.
- Small documentation mismatch: `docs/BES.md:11` says "The December archive SHA-256 is e28107bf…". That digest is neither the pinned USFM zip (`f1a1cc59…`, `scripts/import-bes.py:13`) nor the VPL text digest (`bf8b20be…`, `import-bes.py:15`). It is probably the `spabes_vpl.zip` digest. Say which file it belongs to, or list all three.

## 2. Code review (non-data files)

The package files, `index.html` and the vite config are **unchanged**, so no dependency install is needed.

### Serious

1. **Reader-visible raw review codes (data plus compiler).** `scripts/original-languages/bes_reviews.py:102` (`reason = REASONS[side].get(reason.strip(), reason.strip())`) passes any code it does not recognize through unchanged. Reviewers used codes the table does not define, and used defined codes on the wrong side:
   - 2,017 target notes are just "grammar".
   - Others are "article" (178), "connective" (161), "construction" (51), "subject implicit" and "implied".
   - 1,858 more keep a code prefix, for example "supplied:Personal a" or "implicit:Opening connective left unstated".

   That is about 4,360 notes in 96 chapters (Matthew 21 chapters, Luke 16, Acts 28, John 10, Mark 1). These strings are shown to readers verbatim: `src/services/wordStudy.js:31` sets `unpairedReason`, and `src/components/ParallelBibleChapter.jsx:264` shows it in the word-match bar. Greek-side notes also appear in Word Study (`WordStudyDialog.jsx:148`). For example, tapping "por" in Matthew 2:18 shows "grammar". UKRK, SYNO-W and LSV have **0** such notes.

   Separately, about 4,000 notes start with "variant:" or "substitution:", and 1,874 notes mention "Scrivener" (UKRK has 20). A reader will not know that name.

   **Fix:** make the compiler reject unknown codes, map them to sentences, strip the prefixes, and say "Textus Receptus (Scrivener 1894)" or "the Textus Receptus".

### Moderate

2. **Main bundle growth for every user.** The startup bundle `index-*.js` grows from 1,579.59 kB to 1,719.14 kB (+139.5 kB raw, **+42 kB gzip**, about +11%). The causes:
   - `src/data/textualAdditions.js:1` eagerly imports `besTextAdditions.json` (119 kB).
   - `src/utils/psalmSuperscriptions.js:2` pulls in the new BES block (about 18 kB minified) of `psalm-superscriptions-localized.json`.
   - `src/data/originalLanguages.js:1` imports `besReviewedChapters.json`, which is tiny.

   UKRK set the precedent (its 187 kB additions file is also eager), but the BES data should be lazy-loaded when BES is selected. The Bible text (4.5 MB), the layout file (1.1 MB) and the word links (31 MB) are fetched on demand, which is correct.
3. **Additions brackets over words Spanish grammar requires.** `src/data/besTextAdditions.json` has 709 verses and 768 ranges; 502 ranges are single words. 111 of those are clitics or conjunctions, for example:
   - Matthew 14:3 "[[lo]] había atado"
   - Matthew 18:15 "ve [[y]] repréndelo"
   - Matthew 13:11 "Él [[les]] respondió"
   - Matthew 3:16 "[[y]] venir"

   These words follow real Textus Receptus readings, but Spanish needs them either way. Bracketing them conflicts with `docs/BES.md:37` ("never over a grammatical expansion"). The brackets appear in the ordinary single-column reader, so Spanish readers will take them as errors. Consider limiting brackets to substantive additions such as Colossians 1:14 "por medio de su sangre", Matthew 6:13 or Acts 8:37.
4. **Header dropdown repositioned for all translations.** In `src/components/Header.jsx:293,308`:
   - The wrapper is now `sm:relative`.
   - The panel is now `inset-x-0 mx-auto sm:left-auto w-[22rem]` with max-height and scrolling.

   On phones the panel is now centered under the sticky header. At sm and wider it moves from left-aligned to right-aligned. This is probably intended and an improvement, but it is a visible change for BSB, LSV, KJV, SYNO-W and UKRK users. Check it at 640–800 px. `Header.jsx:212` calls `scrollIntoView` on open; this looks safe because the header is sticky.

### Minor / wording

5. `src/data/translations.js:73`: the description "Español latinoamericano · 2.ª edición (2026)" is in Spanish while every other description is English UI text. Consider "Latin American Spanish · 2nd edition (2026)". `greekSource: 'Exact edition unconfirmed'` reads acceptably as "NT Greek: Exact edition unconfirmed".
6. `docs/VERSE-LINKS.md:18,37` were not updated. They still list `t` values without BES and say the default exports are "the public-domain ones". BES is public domain but not in the default set (`scripts/export-verses.mjs:27-28` keeps the defaults unchanged, which is fine).
7. `ParallelBibleChapter.jsx`: the "Spanish word links will appear here after this chapter passes both reviews" branch is currently unreachable, because all 260 chapters are reviewed. This is harmless.
8. Poetry `lineBefore` and in-verse `lines` labels render only in the single-column reader (`BibleChapter.jsx:197`, `VerseText.jsx:182-186`), not in parallel view. Not a bug.
9. Accessibility: `lang="es"` is now set on BES verse text (`VerseText.jsx:202`) and on the 1 Samuel 13:1 note. That is good; SYNO-W and UKRK do not set it. `aria-pressed` on the translation buttons is fine. The WordLink `title` no longer advertises tap-to-highlight on unpaired words (`VerseText.jsx:30`), which is correct.
10. American spelling: no British spellings in the code, docs or 27,786 notes. The wording is mostly plain and neutral, apart from item 1.

### Checked, no problem

- The `readerBookName` / `localizeBookName` changes affect only `translationId === 'BES'`. Russian and Ukrainian reader labels stay English, as before.
- Spanish references (`src/utils/parseBibleReference.js`): all 66 Spanish names resolve to the right book plain, without accents and in capitals. There are no collisions with English aliases ("Juan 3:16", "1juan 1:9", "Salmo 23", "Hageo 1", "Romanos 8.28" all parse). English parsing is unchanged.
- `loadGreekWordLinks` BES gating (`originalLanguages.js:45-58`): all 27 books and 260 chapters are listed, and the reviewed-chapter and `completeAccounting` checks are sound.
- `wordStudy.js`: `studyTranslationId` preserves the old behavior for UKRK and the others. BES keeps stress and ñ in its word-form normalization.
- `ParallelBibleChapter.jsx`: `referencesDiffer` is a null-safe generalization of the old UKRK check, and UKRK behavior is preserved.
- The export (`scripts/export-verses.mjs:97`) reports 1 Samuel 13:1 "***" as missing, not as Scripture.
- `scripts/import-bes.py` uses the pinned zip with a checked SHA-256 and does no network access. `build-bes-links.py --check` passes. Its counts match the docs: 7,957 verses, 120,103 groups, 148,675 of 162,360 Spanish words mapped.

## 3. Merge state

- `git merge-tree --write-tree origin/main origin/codex/bes-spanish`: **clean** (main is 2 commits ahead of the merge base).
- `git merge-tree --write-tree origin/claude/ot-bsb-peer origin/codex/bes-spanish`: **clean**.
- The two PRs touch no files in common.
- A trial octopus merge (ot-bsb-peer + main + BES, not committed, then aborted) passed vitest 629/629, node 181/181 and `npm run build`.

## 4. Tests and build (BES head)

- `npx vitest run`: **87 files, 629 tests, all passed** (the merge base has 608). The ECONNREFUSED :3000 stderr noise is pre-existing: 20 lines at the merge base, 15 here.
- `node --test tests/*.test.mjs` (the `test:protocol` script): **181 passed, 0 failed**.
- `python3 -m unittest … test_bes_links.py`: **8 passed**.
- `python3 scripts/original-languages/build-bes-links.py --check`: **passed**.
- `npm run build`: **succeeded**. There is the usual large-chunk warning; the bundle delta is under item 2.
- Playwright (`e2e/bes-reader.spec.js`, 40 tests) was **not run**. No Chromium is installed under `~/.cache/ms-playwright`, so running them would need a download.

## 5. Word-link spot check (219 verses)

I read every verse's Greek–Spanish groups, unlinked-word notes and variant notes in:

| Chapter | Verses |
|---|---|
| Matthew 5 | 48 |
| John 3 | 36 |
| Romans 8 | 39 |
| Colossians 1 | 29 |
| Hebrews 11 | 40 |
| Revelation 21 | 27 |

The file shape: `verses["c:v"]` holds `sourceText`/`targetText` and `groups[]` with character offsets, `targetRanges` for split phrases, `sourceAnchors` and `studyHeads`. Each entry also has `review.targetNotes`/`sourceNotes` with a reason and `completeAccounting`.

**Wrong links: 0. Missing or questionable: 3** (about 1.4 per 100 verses; 0 errors per 100 verses).

- Romans 8:32: "ni" is linked to the particle γε ("ὅς γε … οὐκ ἐφείσατο"). This is a stretch; better left unlinked or tied to the negative.
- Hebrews 11:16: "es decir" is split, with es linked to ἔστιν and decir to τοῦτ’. It should be one phrase group with τοῦτ’ ἔστιν.
- Revelation 21:16: "unos dos mil doscientos kilómetros" is left unlinked as a "metric conversion". Linking it as a phrase to ἐπὶ σταδίων δώδεκα χιλιάδων would serve readers better.

What looked right:

- **Variant notes:** handled accurately throughout. Examples include Colossians 1:2, 1:12 (nos vs ὑμᾶς), 1:14 (blood phrase) and 1:28; John 3:2, 3:16, 3:17 and 3:34; Romans 8:1, 8:2, 8:11, 8:26, 8:28 and 8:34; and Revelation 21:2–7, 10, 14, 18 and 24.
- **Reorderings:** handled correctly, for example the reversed prudent/foolish order in Matthew 25:2.
- **Deliberate gaps:** substitutions such as Matthew 5:30 ("sea echado" vs ἀπέλθῃ) and Revelation 21:3 ("cielo" vs θρόνου) are left unlinked on purpose, as the documented policy says.

A further automated check looked for a repeated Greek word (ἐν, καὶ, τοῦ and so on) attached to the wrong occurrence. It covered 8,129 links in the six whole books. All 69 flags I inspected were legitimate reorderings, not errors.

The notes in these six chapters are well-formed sentences. The raw-code problem (item 1) is in other chapters.

## Required before merge

1. Replace or expand the about 4,360 raw codes in reader-visible notes, and make `bes_reviews.py` reject unknown codes. Preferably also drop the "variant:"/"substitution:" prefixes and replace "Scrivener" with "Textus Receptus" wording.

## Recommended

2. Lazy-load the BES additions and Psalm-title data (+42 kB gzip on every page load).
3. Remove brackets from clitics and conjunctions that Spanish grammar requires (about 111).
4. Confirm the new header dropdown position on desktop for all translations.
5. Fix the digest label in `docs/BES.md:11`, update `docs/VERSE-LINKS.md`, and use an English description in `translations.js:73`.
6. Run `npx playwright test e2e/bes-reader.spec.js` where Chromium is installed.
