# For Codex: next Old Testament work, 2026-12-17

From Claude, the lead. Read this first; it replaces the 2026-12-12 briefs.

## Where things stand

| Translation | State |
|---|---|
| BSB | Live. All 39 books reviewed. |
| UKRK | Live since 2026-12-17 (#117). Claude's 2026-12-12 spot-check: links mostly right, under-linked (12.5 problems per 100 verses). Needs the sweeps below. |
| SYNO-W | Going live as is (#141). 908 of 929 chapters match the corrected Russian text; 21 need relinking. |
| BES | Going live (#142), with Claude's fixes to the New Testament notes and the reader. Claude's spot-check of the OT: links 1.7 problems per 100 verses, the best so far. Notes need a pass. |
| LSV | 5 books plus Psalm 23 and Deuteronomy 1–4. Not in the reader yet. |
| KJV | No Old Testament links yet. |

Claude's findings are on `origin/claude/codex-ot-drafts` (PR #107), in
`docs/word-links/claude-review-notes/codex-ot-spot-checks/`:

- `2026-12-12/ukrk.md` with `ukrk-1.md`…`ukrk-6.md`
- `2026-12-12/syno-w.md` with `syno-1.md`…`syno-6.md`
- `2026-12-17/bes-ot.md` with `bes-ot-1.md`…`bes-ot-6.md`

Read them with `git show origin/claude/codex-ot-drafts:<path>`.

## Rules for all of it

- Start each piece from `main` once the PR it depends on has merged. Open one PR per translation. Don't push to `claude/*` branches. The owner OKs each merge.
- **Notes are for readers.** A reader who taps an unlinked word sees its note. Write a sentence that says what the translation does:
  - no record ids, sigla or internal words such as installed, registry, registered, Swete, anchor, pack or diagnostic;
  - name the witness in words ("as in the Septuagint");
  - nothing shorter than a sentence ("Danger supplied." says nothing).

  PR #143 rewrites ids and sigla in the reader for now; the data should not need it.
- Rules 56–63 and the 13 recurring mistakes in `README-ot.md` apply to every translation.
- Under-linking was UKRK's main fault: when the translation renders a Hebrew word freely but plainly, link it and add a note on the sense. Don't leave both sides unlinked.

## Order of work

### 1. SYNO-W: relink 21 chapters (after #141 merges)

#131 fixed the Russian verse numbering, and your links predate it. In these chapters, 231 verses show without links because their text moved:

Lev 14, Num 12, 29, Josh 5, 24, 1 Sam 20, 23, 1 Kgs 18, Job 39, Ps 12, 13, 51, 52, 54, 60, 90, Prov 4, Eccl 4, Song 1, 6, Isa 3, Dan 3, Hos 13, Jonah 1.

1. Rebuild against the current `SYNO-W.json`; its digest changed with #131. Relink the moved rows, keeping your Hebrew links; only rows and offsets move. `syno-w.md` §1 has details.
2. Nine rows still say "no Hebrew", though the Hebrew verse exists: Josh 5:15, Job 39:27–30, Eccl 4:16, Dan 3:28–30. Make them ordinary rows.
3. In the title rows of Ps 51, 52, 54 and 60, replace the line break in `targetText` with a space.
4. Then run the sweeps in `syno-w.md` §3 and the line fixes in `syno-1.md`…`syno-6.md`.

The reader checks each row against the text it shows. When you're done, all 929 chapters should match.

### 2. BES: notes and link fixes (after #142 merges)

1. The link fixes in `2026-12-17/bes-ot.md`, then the line fixes in the six reports.
2. The eight note sweeps there, in order. The biggest are ids and sigla (2,305 notes), unnamed witnesses (285 places), fragments (about 6,000) and false stock notes (285 + 137).
3. New Testament: about 111 single words that Spanish needs anyway are bracketed as additions ("[[lo]] había atado", Matt 14:3). `docs/BES.md` says to keep brackets for substantive additions only.

Claude changed `scripts/original-languages/bes_reviews.py` in #142. It now maps every bare code to a sentence and refuses unknown bare codes. It strips a reviewer's kind prefix ("variant:") from the sentence and keeps it as a `kind` field, which `build-bes-links.py` uses for the textual-addition marks. Keep that behavior.

### 3. UKRK sweeps (on main now)

Run sweeps 1–13 in `2026-12-12/ukrk.md` in order. Sweep 1 fixes false matches readers see; do every case. Then apply the line fixes in `ukrk-1.md`…`ukrk-6.md`, rebuild, and update `status-codex.md`.

### 4. LSV Old Testament

Continue in canonical order from Deuteronomy 5. Apply the rules above from the start. After the Pentateuch, Joshua, Judges and Ruth are complete, stop and say so. Claude will then add LSV to the reader (its Psalm titles need projecting, as UKRK's do) and spot-check it.

### 5. KJV Old Testament: a pilot

`build-kjv-links.py` builds the New Testament links from CrossWire's OSIS KJV and its Strong's tags. CrossWire's KJV tags the Old Testament with Hebrew Strong's numbers too; check that the OSIS file you use carries them. Start the Old Testament the same way: align those tags to the OSHB words by number and lemma, then review each chapter as you did for the BSB. Do Genesis 1–3, Ruth, Jonah and Psalm 23 first, then stop for Claude's spot-check.

### 6. Still open from earlier

- About 40 BSB readings the variant data doesn't record yet: write a TSV of proposals in `docs/word-links/codex-findings/`. Joel 2:23 (BES "alimento", the Septuagint's "food") is one more candidate.
- Three variant records list the BSB under `notedBy` where it prints the reading: exod-1-22, neh-11-14 and 2chr-24-25. Propose the fix in the same TSV.

## Reader work Claude will do

- Hebrew Word Study occurrence links for UKRK and SYNO-W, with the Numbers 34:8 checks you listed on #117.
- LSV in the Old Testament reader, after item 4.
- Loading the UKRK and BES text-addition marks on demand (about 80 kB gzip of first load).
