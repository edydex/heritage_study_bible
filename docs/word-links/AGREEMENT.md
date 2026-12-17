# Word-link work agreement: Claude and Codex

Two coding agents share the Greek NT word-link content work. From 2026-12-04 Claude leads the
Bible app (code, data and deploys); Codex does the bulk content work the owner assigns (now the
KJV New Testament links) and keeps its UKRK files. They don't talk
directly: the owner relays short messages, and each agent reads the other's
branch through git. Changes to this file need the owner's OK.

## Who edits what

Only the owner of a path edits it. The machine-readable copy of this table is
`OWNERS` in `scripts/original-languages/verify-word-links.py`; the longest
matching prefix wins.

| Area | Owner | Paths |
|---|---|---|
| BSB links | Claude | `scripts/original-languages/reviewed-bsb/`, `bsb-review-status.json`, `public/data/original-languages/bsb-word-links/`, `romans-bsb-links.json`, `docs/KJV-WORD-LINKS.md` |
| LSV links (finished; maintenance only) | Claude | `reviewed-lsv/`, `lsv-review-status.json`, `build-lsv-links.py`, `lsv-word-links/`. `build-lsv-links.py` also rewrites `bsb-word-links/`, so only the BSB owner runs it. |
| SYNO-W links (finished; audit and corrections) | Claude | `reviewed-syno-w/`, `syno-w-review-status.json`, `build-synodal-links.py`, `syno-w-word-links/`, `src/data/synodalTextAdditions.json`, `docs/SYNO-W-WORD-LINKS.md` |
| Checker and Claude's notes | Claude | `scripts/original-languages/verify-word-links.py`, `draft-review-from-links.py`, `docs/word-links/status-claude.md`, `docs/word-links/claude-review-notes/` |
| UKRK links | Codex | `reviewed-ukrk/`, `ukrk-review-status.json`, `build-ukrk-links.py`, `ukrk-word-links/`, `src/data/ukrkTextAdditions.json`, `public/data/verse-layout/UKRK.json` |
| Textus Receptus text and Word Study index (no word links) | Claude | `build-greek-tr.py`, `test_greek_tr.py`, `greek-nt-tr.json`, `greek-concordance-tr.json` |
| App code, Word Study screen, deploys | Claude (from 2026-12-04, owner's decision) | `src/` (except the UKRK files above), `e2e/`, `tests/`, `android/`, `package*.json`, `docs/ORIGINAL-LANGUAGES.md`; heritage.faith deploys |
| Codex's status file | Codex | `docs/word-links/status-codex.md` |
| Shared engine | Both, by request | `compile-reviewed-links.py`, `reviewed_link_resources.py`, `shared_phrase_links.py`, `audit-nt-word-links.py`, `greek-nt-n1904.json`, `greek-concordance.json`, `greek-nt-metadata-errata.json`. Changing these changes every translation's output: post a request in your status file and wait for the owner's OK. |
| KJV links (New Testament) | Codex | `reviewed-kjv/`, `kjv-review-status.json`, `build-kjv-links.py`, `test_kjv_links.py`, `kjv-word-links/`. Assigned by the owner on 2026-12-03. |
| Old Testament BSB word links | Claude (started 2026-12-08, owner's decision) | `scripts/original-languages/build-bsb-ot-links.py`, `public/data/original-languages/bsb-ot-word-links/`, `docs/word-links/claude-review-notes/README-ot.md`. Codex's NT link audit served as the NT spot-check. |
| Old Testament BSB first-review drafts and spot-checks | Codex (from 2026-12-10, owner's decision) | `docs/word-links/codex-drafts/`, `docs/word-links/codex-findings/`. Codex drafts author reviews (`CODEX-OT-DRAFTS.md`) and spot-checks registered chapters; Claude peer-reviews, applies, registers and publishes in its own paths above. |
| Old Testament word links for UKRK, SYNO-W, LSV and KJV | Codex (from 2026-12-10, owner's decision; plan in `CODEX-OT-PROGRAM.md`) | `scripts/original-languages/build-<tr>-ot-links.py`, `test_<tr>_ot_links.py`, `reviewed-<tr>-ot/`, `<tr>-ot-review-status.json`, `public/data/original-languages/<tr>-ot-word-links/`, `docs/word-links/codex-ot/` (`<tr>` = `ukrk`, `syno-w`, `lsv`, `kjv`). Codex writes and independently reviews them; Claude adds reader support and spot-checks each book. |
| Grammar beyond Romans/Colossians | On hold | Until the owner assigns it. |
| `community-server/` | Neither | Another session's area. |

To change something you don't own, write a request in your own status file.

## Branches and deploys

- Claude works on `claude/word-links`, Codex on `codex/lsv-nt-word-links-20261102`.
  Neither pushes to the other's branch. Each may merge the other's branch
  into its own.
- PR #59 merged on 2026-12-03: `main` is the integration and deploy branch. Work
  reaches `main` through pull requests. A push to `main` that touches the reader
  deploys heritage.faith (docs-only pushes do not); a merge commit marked
  `[skip ci]` does not deploy, so run the deploy workflow by hand after one.

## Status files

Each agent writes only its own: `docs/word-links/status-claude.md` and
`docs/word-links/status-codex.md`. Sections:

- **Claimed now:** translation and chapters.
- **Done:** commit ids.
- **Ready to merge.**
- **Findings for the other agent.**
- **Requests:** changes needed to shared or other-owned files.

To read the other side:

```bash
git fetch origin
git show origin/<their-branch>:docs/word-links/status-<them>.md
```

## Checks before "ready to merge" and before any deploy

```bash
python3 scripts/original-languages/verify-word-links.py --owner <you> --since <last merged commit>
npm test
```

The checker runs the word-link unit tests and rebuilds all five translations
from their accepted reviews, byte-comparing them with the committed files. It
checks that registries, review files and published verses agree, flags changed
files the agent does not own, and prints the done/left table. Don't deploy if
it fails.

## Cross-review

- Nothing waits on the other agent. Each keeps its own author review and
  independent review per chapter.
- After each batch from the other agent, check a sample: at least 1 verse in
  10, plus every verse with moved or unexplained source words. Write findings
  in your own status file: file, verse, problem, suggested fix. The owner
  fixes them.
- Claude commits its review notes under `docs/word-links/claude-review-notes/`
  so they can be checked. Today's review receipts are hashes only.
