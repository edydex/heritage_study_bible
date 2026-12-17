# SYNO-W Old Testament word-link drafts

The target is the installed canonical SYNO-W text. The compiler verifies that its monolith and book shards agree. Use the installed native text, canonical-to-native map and Hebrew `sourceRefs` to investigate numbering and title differences. Link offsets use the exact installed canonical display row and UTF-16 units. Hebrew physical rows retain their own references, including superscriptions. Canonical and native coordinates must be identified explicitly in review notes.

The source is the installed UXLC-corrected OSHB Hebrew and Aramaic corpus. The compiler checks each Hebrew shard against the installed index. It checks the variant registry and physical anchors against the SHA-256 snapshot embedded in the compiler, from base commit `0e8559ac19f70b6694facaeea9399205834ea8ce`. Record proposed variant additions and unanswered witness questions in [status.md](status.md).

The review editor and compiler follow the Ukrainian example at `c8daca5c9d56de7371e5092a8119112a9d2bb637`. One Hebrew token includes its maqqef when present and retains attached morphology. Numbered Russian words include their combining marks. Link each meaning group and give each unmatched token a reason. Keep full Hebrew and Russian wording in the resource. Use BSB glosses for sense hints and verify the result against the Russian. Name written and read forms where a qere bears on the correspondence.

- `g 0 1 = 2 3 + 8` links two Hebrew words to one Russian phrase and a separate target word.
- `s 2 = reason` and `t 4 5 = reason` explain gaps.
- `v <record-id> = source-text` records a comparison against the pinned registry. Use the relevant witness decision when SYNO-W follows that reading.
- `m 2 = 1:7` defers accounting for a physical Hebrew word to the target row that owns the exact link or explicit gap. The book check rejects duplicate source ownership and unverified moves.
- When a target row combines Hebrew pieces, `@ 1:6 <- 1:6,1:7` exposes both physical source rows, and compiled links carry exact source anchors for the additional row.
- A Psalms `chapter:0` target can be a detached native title. The title plan checks both installed maps and the preceding native rows. The resource records each native row and its own UTF-16 offsets. When a title has two native rows, use `+` between ranges on different rows. A title inline in a canonical body row uses that body row’s exact offsets.

Run these commands from the worktree root.

```sh
python3 -I scripts/original-languages/build-syno-w-ot-links.py draft Genesis 1
python3 -I scripts/original-languages/build-syno-w-ot-links.py compile review.txt \
  --output scripts/original-languages/reviewed-syno-w-ot/genesis-1.json
python3 -I scripts/original-languages/build-syno-w-ot-links.py check \
  scripts/original-languages/reviewed-syno-w-ot/genesis-*.json
python3 -I scripts/original-languages/build-syno-w-ot-links.py preview \
  scripts/original-languages/reviewed-syno-w-ot/genesis-*.json \
  --output /tmp/syno-w-ot-preview
python3 -I scripts/original-languages/build-syno-w-ot-links.py register-book Genesis \
  --reviewers /tmp/syno-genesis-reviewers.json
python3 -I scripts/original-languages/build-syno-w-ot-links.py build \
  --output public/data/original-languages/syno-w-ot-word-links
```

Keep an author note and a separate independent review note for each chapter. The registered build requires a distinct reviewer and exact hashes of the review resource and both notes. Supply a JSON object keyed by chapter number, with distinct `authorReviewer` and `peerReviewer` strings for each chapter. Each peer note includes the SHA-256 of the final chapter resource. The build output belongs in `public/data/original-languages/syno-w-ot-word-links/`. Preview output carries `draft-preview` status and allows deterministic checks during authoring. Commit and push after the whole book completes review and verification.
