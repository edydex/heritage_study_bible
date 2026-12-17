# SYNO-W Old Testament status

Branch `codex/syno-w-ot-drafts` begins at verified `origin/main` commit `0e8559ac19f70b6694facaeea9399205834ea8ce`. The separate worktree uses a local shared clone for Git metadata because the source repository metadata is read-only in the work environment.

| Book | Installed body verses | Authored | Independently reviewed | Link groups | Hebrew gap tokens | Russian gap tokens |
|---|---:|---:|---:|---:|---:|---:|
| Genesis | 1,533 | 1,533 | 1,533 | 18,731 | 1,145 | 1,469 |
| Exodus | 1,213 | 1,213 | 1,213 | 15,128 | 779 | 1,253 |
| Leviticus | 859 | 859 | 859 | 10,804 | 621 | 737 |
| Numbers | 1,288 | 1,288 | 1,288 | 14,905 | 662 | 909 |
| Deuteronomy | 959 | 959 | 959 | 13,209 | 659 | 1,172 |
| Joshua | 658 | 658 | 658 | 9,270 | 467 | 1,120 |
| Judges | 618 | 618 | 618 | 8,966 | 524 | 697 |
| Ruth | 85 | 85 | 85 | 1,195 | 60 | 85 |
| 1 Samuel | 810 | 810 | 810 | 12,014 | 678 | 1,109 |
| 2 Samuel | 695 | 695 | 695 | 9,878 | 638 | 918 |
| 1 Kings | 816 | 816 | 816 | 11,946 | 729 | 756 |
| 2 Kings | 719 | 719 | 719 | 11,210 | 570 | 396 |
| 1 Chronicles | 942 | 942 | 942 | 9,791 | 351 | 518 |
| 2 Chronicles | 822 | 822 | 822 | 12,331 | 528 | 636 |
| Ezra | 280 | 280 | 280 | 3,503 | 58 | 144 |
| Nehemiah | 406 | 406 | 406 | 4,973 | 190 | 298 |
| Esther | 167 | 167 | 167 | 2,816 | 115 | 167 |
| Job | 1,070 | 1,070 | 1,070 | 7,885 | 283 | 917 |
| Psalms | 2,461 | 2,461 | 2,461 | 18,806 | 542 | 1,352 |
| Proverbs | 915 | 915 | 915 | 6,650 | 112 | 758 |
| Ecclesiastes | 222 | 222 | 222 | 2,764 | 152 | 271 |
| Song of Solomon | 117 | 117 | 117 | 1,197 | 47 | 97 |
| Isaiah | 1,292 | 1,292 | 1,292 | 16,153 | 508 | 1,095 |
| Jeremiah | 1,364 | 1,364 | 1,364 | 20,482 | 1,013 | 1,141 |
| Lamentations | 154 | 154 | 154 | 1,472 | 45 | 153 |
| Ezekiel | 1,273 | 1,273 | 1,273 | 17,642 | 780 | 1,400 |
| Daniel | 357 | 357 | 357 | 5,447 | 214 | 544 |
| Hosea | 197 | 197 | 197 | 2,272 | 82 | 196 |
| Joel | 73 | 73 | 73 | 915 | 22 | 41 |
| Amos | 146 | 146 | 146 | 1,935 | 58 | 131 |
| Obadiah | 21 | 21 | 21 | 275 | 14 | 38 |
| Jonah | 48 | 48 | 48 | 638 | 30 | 56 |
| Micah | 105 | 105 | 105 | 1,342 | 40 | 128 |
| Nahum | 47 | 47 | 47 | 535 | 10 | 47 |
| Habakkuk | 56 | 56 | 56 | 623 | 34 | 78 |
| Zephaniah | 53 | 53 | 53 | 721 | 36 | 53 |
| Haggai | 38 | 38 | 38 | 568 | 30 | 33 |
| Zechariah | 211 | 211 | 211 | 2,924 | 166 | 221 |
| Malachi | 55 | 55 | 55 | 824 | 45 | 87 |
| Installed OT total | 23,145 | | | | | |

All 39 Old Testament books have registered drafts and independent review receipts for every chapter. Coverage includes 23,145 installed body verses and 63 detached native Psalm titles.

Genesis has 47 decisions against the pinned registry. Russian follows installed Hebrew in 31, attested Greek in 12 and attested Samaritan in two. Two decisions remain uncertain at Genesis 11:13 (`gen-11-13c`) and 49:10 (`gen-49-10`). Gaps are counted per token. A token can have a documented gap in a fully reviewed verse.

During the independent pass, reviewers adjusted idiom groups, connective placement, repeated age units, implied copulas, qere notes and witness gaps. The Genesis 29 review separates supplied finite copulas at 29:2, 16, 17 and 31. The Genesis 40 review places the request particle at 40:14. The Genesis 45 review accounts for the two distinct time expressions at 45:26. Corrected Swete citations against the pinned XML blob `d8af91b234d30c5352d09c75dfb63bf60b7dd7a8`. No external SYNO-W OT pilot correction was visible in the review files at this checkpoint.

Two clean Genesis builds were byte-identical. SHA-256 `d2a66352a339aaa1fb146ae207633106d664007d206ba7b9bb7dc340ab06f258` identifies the generated book. An independent JavaScript check verified 20,612 Hebrew source offsets and 29,301 Russian token spans and compared each canonical row with the native edition.

Exodus preserves Hebrew physical shifts in chapters 7–8 and records the split between Russian 14:31 and Hebrew 15:1. The introduction to the song uses 11 exact Hebrew anchors in Russian 14:31. The corresponding Hebrew row records those same 11 moves, and Russian 15:1 begins with the song. All 1,213 canonical Russian rows resolve to identical native Russian wording. Independent offset checks covered 23,713 Russian tokens.

Two Exodus builds were byte-identical and preserved the Genesis book bytes. SHA-256 `2be23ed584f676b09e189b19037e58d4fd99d4aaff7a03a1c69118f212c55237` identifies the generated Exodus book. The independent JavaScript check covered 16,713 Hebrew offsets and 23,713 Russian tokens across all 1,213 canonical/native Russian rows. In Exodus 14:31, the Russian includes the opening of the Song of Moses. The resource anchors that opening to Hebrew 15:1 and retains the nine words of the song’s first line at Russian 15:1.

Exodus has 27 pinned decisions, with the Perizzite placement at Exodus 13:5 (`exod-13-5a`) still uncertain. The [Exodus witness notes](exodus-variants.md) document that question and exact parallel references, including the installed illumination spelling discrepancy at Exodus 35:14 and 39:37.

Two Leviticus builds were byte-identical and preserved the Genesis and Exodus book bytes. SHA-256 `85277f522ea2932e929ec837dd74d9ae0254e25dc395059abefa2a96c5970281` identifies the generated Leviticus book. The independent JavaScript check covered every canonical/native projection, 11,950 Hebrew offsets, and 17,120 Russian tokens. The additional canonical Russian row at Leviticus 14:30 repeats 14:29 verbatim. The duplicate has an explicit target gap. Hebrew 14:55–56 both link into canonical Russian 14:56.

Leviticus has 23 pinned variant decisions. Two are uncertain at 7:30 (`lev-7-30`) and 20:27 (`lev-20-27`). The [Leviticus witness notes](leviticus-variants.md) give their exact reasons and describe the installed ninth-day reading at 23:27.

Two Numbers builds reproduced the same files and preserved the three preceding books. SHA-256 `2575e9e80fdfbd3d3d9c6f8d6c7aba2be8bd67cee3c3e13180974c611b9d8d67` identifies the Numbers resource. A separate offset check covered 1,288 verses, 16,413 Hebrew offsets, and 22,958 Russian tokens. Canonical Numbers 12:9 and 29:21 duplicate the preceding Russian row. Both duplicates have target-only gaps. Numbers 12:16 and 29:40 preserve both native source rows. Eight Hebrew words from Numbers 8:16 link to their Russian rendering in 8:15. The [Numbers witness notes](numbers-variants.md) record the reference boundaries.

The Numbers follow-up records the repeated Russian adjective in 5:27 as a target gap and limits the Hebrew effect phrase to ко вреду ее. The ownership check found a double-counted Hebrew object marker at 21:14–15. The source gap now belongs to 21:14 alone and is referenced from 21:15. At 25:15 separate Hebrew and Russian gaps distinguish the common Hebrew kinship noun and the Greek-supported Russian name Оммофа. Three registered readings remain uncertain at 14:10, 16:1 and 32:17. The chapter files and witness notes record the exact words.

The Psalm title inventory contains 63 detached target titles using 67 installed native rows. Four titles occupy two native rows. At Psalm 90 the Russian title is native 89:1 and the Hebrew title is part of physical Ps.90.1. At Psalm 142 the title is inside canonical Russian 142:1, paired with separate Hebrew 142:0 and the opening body. The compiler’s native title projection was verified against both installed reference maps and the exact title spans in Psalms 51 and 90. The semantic reviews verified each projected title.

Two Deuteronomy builds produced identical files and preserved the preceding four books. SHA-256 `257238f4357cd96150ff5027ffea47cca1e5cb4ad1c5acc3cf0efae93858d507` identifies the Deuteronomy resource. A separate offset check covered 959 verses, 14294 Hebrew offsets, 21540 Russian tokens. All canonical Russian references match their native Russian coordinates. Hebrew physical numbering moves across the boundaries at Deuteronomy 12:32, 22:30 and 29:1. Exact qere and textual witness decisions are in the chapter reviews.

Two Joshua builds produced identical files and preserved the preceding five books. SHA-256 `a2fd4271e461b68cec8ead9b12ce99991430c2e4d0a817c2310d86d3ec0e1a0f` identifies the Joshua resource. A separate offset check covered 658 verses, 10051 Hebrew offsets, 14221 Russian tokens. The native Russian maps identify the shifted rows in Joshua 5–6 and 24 and the duplicate at canonical 5:15. Moved Hebrew clauses retain their physical offsets at the precise Russian destinations.

Two Judges builds produced identical files and preserved the preceding six books. SHA-256 `82f3a60e3fd1612529dbba9924657b70268b543f3700be0aeaa4275e1d23cd41` identifies the Judges resource. A separate offset check covered 618 verses, 9885 Hebrew offsets, 13761 Russian tokens. Judges 10:11–12, 17:10–11 and 19:3–4 retain the precise physical offsets when the Russian places a clause in a neighboring row. The chapter 20 review distinguishes the physical refusal verb from the added qere word for sons.

Two Ruth builds produced identical files and preserved the preceding seven books. SHA-256 `cd3a58feffd18e008f76e4ef33e9dd4805b1846ed66169d840c5b0c116bf50e3` identifies the Ruth resource. A separate offset check covered 85 verses, 1294 Hebrew offsets, 1922 Russian tokens. Native Russian coordinates and wording agree throughout the book. The chapter receipts record the installed qere notes and the precise Russian wording of the registered witnesses.

Two 1 Samuel builds produced identical files and preserved the preceding eight books. SHA-256 `e4f8078a4f9b2afed95d1a637cb9a5bf66279359f258435c697ce3533691f4a5` identifies the 1 Samuel resource. A separate offset check covered 810 verses, 13264 Hebrew offsets, 19174 Russian tokens. Native Russian coordinates and wording include merged rows at 20:22 and 23:29, and the duplicate at 23:16. The [1 Samuel witness notes](1-samuel-variants.md) document those mappings and the manuscript evidence.

Two 2 Samuel builds produced identical files and preserved the preceding nine books. SHA-256 `dd98820bc972b61e2b5214ebee182ed36187a7df553d52f10545d0362ed8b282` identifies the 2 Samuel resource. A separate offset check covered 695 verses, 11039 Hebrew offsets, 15500 Russian tokens. Native Russian coordinates and wording agree throughout. The [2 Samuel witness notes](2-samuel-variants.md) document the Hebrew clauses that move between rows and the manuscript evidence.

Two 1 Kings builds produced identical files and preserved the preceding ten books. SHA-256 `34a09028b0de590813ea26f12e07208f0ae2809a23c7f983bd3a614cc512eaa9` identifies the 1 Kings resource. A separate offset check covered 816 verses, 13140 Hebrew offsets, 18121 Russian tokens. Native Russian coordinates and wording match the native projections, including the repeat from 18:34 at 18:33. The [1 Kings witness notes](1-kings-variants.md) document the physical Hebrew numbering, cross-verse links and manuscript evidence.

Two 2 Kings builds produced identical files and preserved the preceding eleven books. SHA-256 `07cc420405cfa5bf8a813ffc0ce65c50e4692d562b8859a77bf4ce881b1369cc` identifies the 2 Kings resource. A separate offset check covered 719 verses, 12281 Hebrew offsets, 16819 Russian tokens. Native Russian coordinates and wording match throughout. The [2 Kings witness notes](2-kings-variants.md) document the physical Hebrew numbering and manuscript evidence.

Two 1 Chronicles builds produced identical files and preserved the preceding twelve books. SHA-256 `178c162538ca2c3d320cde5151a2a8f45315ac07519680f51cdf41b8f367d97a` identifies the 1 Chronicles resource. A separate offset check covered 942 verses, 10747 Hebrew offsets, 14362 Russian tokens. Native Russian coordinates and wording match throughout. The [1 Chronicles witness notes](1-chronicles-variants.md) document the physical Hebrew coordinates and manuscript evidence.

Two 2 Chronicles builds produced identical files and preserved the preceding thirteen books. SHA-256 `55ba324dc065e9641f03200affe53bf71b6e5bb0d987e40a46d8bd78974724ec` identifies the 2 Chronicles resource. A separate offset check covered 822 verses, 13316 Hebrew offsets, 19153 Russian tokens. Native Russian coordinates and wording match throughout. The [2 Chronicles witness notes](2-chronicles-variants.md) document the physical Hebrew coordinates and manuscript evidence.

Two Ezra builds produced identical files and preserved the preceding fourteen books. SHA-256 `b7bb0177313f75300c28244ac85962e4f72931ef981e998a4b89903af3ec5039` identifies the Ezra resource. A separate offset check covered 280 verses, 3754 Hebrew and Aramaic offsets, 5229 Russian tokens. Native Russian coordinates and wording match throughout. The [Ezra witness notes](ezra-variants.md) record the Aramaic sections and edition-specific variants.

Two Nehemiah builds produced identical files and preserved the preceding fifteen books. SHA-256 `ebf63fb77db2bf52c121965a76d6b79a3085a2d99303d2f6f74f351347a5b130` identifies the Nehemiah resource. A separate offset check covered 406 verses, 5312 Hebrew offsets, 7579 Russian tokens. Native Russian coordinates and wording match throughout. The [Nehemiah witness notes](nehemiah-variants.md) record the source-absent verse, the Hebrew numbering and the chapter boundary.

Two Esther builds produced identical files and preserved the preceding sixteen books. SHA-256 `c3f3c9f3420abedc4ed19d0a50ea0b15c6139b5e0f678ecb2400f72b91debc01` identifies the Esther resource. A separate offset check covered 167 verses, 3045 Hebrew offsets, 4349 Russian tokens. Native Russian coordinates and wording match throughout. The [Esther witness notes](esther-variants.md) record the four verse boundaries and Greek-supported differences.

Two Job builds produced identical files and preserved the preceding seventeen books. SHA-256 `5116c6ee6abf060767b4f716c34c3b86c4941cd37b8d93b844e1c31ab7e92d9d` identifies the Job resource. A separate offset check covered 1070 verses, 8343 Hebrew offsets, 13494 Russian tokens. Both Russian reference maps and physical Hebrew ownership were checked. The supplied wording matches its installed rows. The [Job witness notes](job-variants.md) record the native Russian boundaries, the four repeated canonical rows and Greek-supported differences.

Two Psalms builds produced identical files and preserved the preceding eighteen books. SHA-256 `973b91050308fd5808a618f7e9c96762427acaaeb69e6a8469bb8c9145f2dc1c` identifies the Psalms resource. A separate offset check covered 2461 body verses, 63 detached titles, 19588 Hebrew offsets, 30367 Russian tokens and 54 movement records. Both Russian reference maps and physical Hebrew ownership were checked. The supplied wording matches its installed rows. The [Psalms witness notes](psalms-variants.md) record the native titles, repeated canonical wording and Greek-supported differences.

Two Proverbs builds produced identical files and preserved the preceding 19 books. SHA-256 `c4b5cbde9e48890d82f509ebc25f37fc912ece71746b1b263221c4de75066239` identifies the Proverbs resource. A separate offset check covered 915 verses, 6915 Hebrew offsets, 10670 Russian tokens and 7 movement records. Both Russian reference maps and physical source ownership were verified. The canonical joins and Greek-only rows in Proverbs 4 and 13 passed their individual ownership checks. The [Proverbs witness notes](proverbs-variants.md) give the exact references.

Two Ecclesiastes builds produced identical files and preserved the preceding 20 books. SHA-256 `e30246dad18aa88fb79092b8429ad55214ae986f60074d77e7e548f07caefdf1` identifies the Ecclesiastes resource. A separate offset check covered 222 verses, 2987 Hebrew offsets, 4180 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. Canonical 4:9 joins two rows, 4:16 is an exact duplicate, and the physical Hebrew first verse of chapter 5 belongs to Ecclesiastes 4:17. The [Ecclesiastes witness notes](ecclesiastes-variants.md) give the exact references.

Two Song of Solomon builds produced identical files and preserved the preceding 21 books. SHA-256 `dcb1fd59dc3e7cd77e5a51365e5ad540e1ceac0f5ebbf5f31da3f4b74909f37d` identifies the Song of Solomon resource. A separate offset check covered 117 verses, 1251 Hebrew offsets, 1948 Russian tokens and 11 movement records. Both Russian reference maps and physical source ownership were verified. The title, the duplicated Russian rows and the Hebrew hair clause at 6:5–6 retain exact physical offsets. The [Song of Solomon witness notes](song-of-solomon-variants.md) give the exact references.

Two Isaiah builds produced identical files and preserved the preceding 22 books. SHA-256 `c855d705de9f3c81454d1604591a369deb3a8002a65044f5851535311eee9084` identifies the Isaiah resource. A separate offset check covered 1292 verses, 16932 Hebrew offsets, 25782 Russian tokens and 85 movement records. Both Russian reference maps and physical source ownership were verified. The exact split and repeated verse boundaries are documented alongside the manuscript decisions. The [Isaiah witness notes](isaiah-variants.md) give the exact references.

Two Jeremiah builds produced identical files and preserved the preceding 23 books. SHA-256 `a007d27dd94df3d14eb5ae5f423e17ee30490e9372735bc2f2cac35d5dd12648` identifies the Jeremiah resource. A separate offset check covered 1364 verses, 21836 Hebrew offsets, 30433 Russian tokens and 57 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the shifted physical chapter boundary, the Aramaic verse, and three reciprocal word transfers. The [Jeremiah witness notes](jeremiah-variants.md) give the exact references.

Two Lamentations builds produced identical files and preserved the preceding 24 books. SHA-256 `1740c00e6b8b005f66fb2996b8cb862804ac2f9a94b3cda8b8e2b83bf4806266` identifies the Lamentations resource. A separate offset check covered 154 verses, 1542 Hebrew offsets, 2363 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the Greek preface and the exact disputed readings. The [Lamentations witness notes](lamentations-variants.md) give the exact references.

Two Ezekiel builds produced identical files and preserved the preceding 25 books. SHA-256 `fac9cd5a990df45a0c46f811fffda4807ebde64e5ef50d5bcd029564e28c6e49` identifies the Ezekiel resource. A separate offset check covered 1273 verses, 18730 Hebrew offsets, 28389 Russian tokens and 52 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the changed physical boundary and three reciprocal transfers. The [Ezekiel witness notes](ezekiel-variants.md) give the exact references.

Two Daniel builds produced identical files and preserved the preceding 26 books. SHA-256 `32da2d6a3513c78f74a9a7d45dedabaf7fcce3adfd8486ceeb61a1799816f3e0` identifies the Daniel resource. A separate offset check covered 357 verses, 5919 Hebrew offsets, 8556 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the Hebrew and Aramaic boundary, the three joined rows and the three repeated Russian rows. The [Daniel witness notes](daniel-variants.md) give the exact references.

Two Hosea builds produced identical files and preserved the preceding 27 books. SHA-256 `a4a9a67c686f662f782c1effa257d8383d91f0ee17a552aa0d4f12924cdd744c` identifies the Hosea resource. A separate offset check covered 197 verses, 2381 Hebrew offsets, 3764 Russian tokens and 37 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the repeated Russian text, the chapter boundary shift and the reciprocal moves. The [Hosea witness notes](hosea-variants.md) give the exact references.

Two Joel builds produced identical files and preserved the preceding 28 books. SHA-256 `2723f8f92ee75cd0e20714da12590f2a9fbd64d0e88d46a62c41407945ea2750` identifies the Joel resource. A separate offset check covered 73 verses, 957 Hebrew offsets, 1392 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the physical Hebrew chapter boundaries and the Greek-supported expansions. The [Joel witness notes](joel-variants.md) give the exact references.

Two Amos builds produced identical files and preserved the preceding 29 books. SHA-256 `38c887483b9f5e6138eeaf66bdb967a6f7ab3c168c502b3f098fa9dc4551579e` identifies the Amos resource. A separate offset check covered 146 verses, 2042 Hebrew offsets, 2971 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the distinct positions of Damascus and the individual readings at 5:26. The [Amos witness notes](amos-variants.md) give the exact references.

Two Obadiah builds produced identical files and preserved the preceding 30 books. SHA-256 `e8258a31f6b0e2f1a0ba43b8379d908e78aa815d2c49feb7dae8a870c95dc422` identifies the Obadiah resource. A separate offset check covered 21 verses, 291 Hebrew offsets, 467 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the registered decisions and exact accounting at the disputed phrases. The [Obadiah witness notes](obadiah-variants.md) give the exact references.

Two Jonah builds produced identical files and preserved the preceding 31 books. SHA-256 `6ad153584b44d8c990ef574e07b4e7e7057bf6a1aaa6120518414b25afb912e8` identifies the Jonah resource. A separate offset check covered 48 verses, 688 Hebrew offsets, 998 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the repeated canonical row and the physical and native numbering shifts. The [Jonah witness notes](jonah-variants.md) give the exact references.

Two Micah builds produced identical files and preserved the preceding 32 books. SHA-256 `5e324ee33131c5be3115fc1e7e2bae242db72830cbf19ca347b24f5f903df5a5` identifies the Micah resource. A separate offset check covered 105 verses, 1396 Hebrew offsets, 2179 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the changed physical chapter boundary and the registered witness decisions. The [Micah witness notes](micah-variants.md) give the exact references.

Two Nahum builds produced identical files and preserved the preceding 33 books. SHA-256 `815459d1c1f675df8ea179f3139d17470bb496538d1e007ebcda8ee6d7d7adff` identifies the Nahum resource. A separate offset check covered 47 verses, 558 Hebrew offsets, 866 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the registered witness decisions. The [Nahum witness notes](nahum-variants.md) give the exact references.

Two Habakkuk builds produced identical files and preserved the preceding 34 books. SHA-256 `2e7e6d7b9f8517c3aa2c7c64f2c127750ca8f5b3e296063490f95db136df7d07` identifies the Habakkuk resource. A separate offset check covered 56 verses, 671 Hebrew offsets, 1055 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the individual decisions where the Russian and the cited witnesses differ. The [Habakkuk witness notes](habakkuk-variants.md) give the exact references.

Two Zephaniah builds produced identical files and preserved the preceding 35 books. SHA-256 `f972796fe63e923a2b216828f4bd3dcc722daf652674b04b1fe6c90648860669` identifies the Zephaniah resource. A separate offset check covered 53 verses, 767 Hebrew offsets, 1087 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the exact anchor and gap choices at the disputed readings. The [Zephaniah witness notes](zephaniah-variants.md) give the exact references.

Two Haggai builds produced identical files and preserved the preceding 36 books. SHA-256 `56b6f3b3ace561f6fd8f20a435456ea6f07091901bb04ca772f44c38cf7ba28c` identifies the Haggai resource. A separate offset check covered 38 verses, 600 Hebrew offsets, 792 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the Mur88 witness and the registered Hebrew and Greek differences. The [Haggai witness notes](haggai-variants.md) give the exact references.

Two Zechariah builds produced identical files and preserved the preceding 37 books. SHA-256 `8d7d36ae25fd7cc1736e2b2b6a2b4ab6b5f18f57ac8b7c9f73213e8b088e3bc6` identifies the Zechariah resource. A separate offset check covered 211 verses, 3128 Hebrew offsets, 4465 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the physical chapter boundary and separately trace the Hebrew, Greek and Syriac readings. The [Zechariah witness notes](zechariah-variants.md) give the exact references.

Two Malachi builds produced identical files and preserved the preceding 38 books. SHA-256 `3f6e7456dd3d33e95fd874b0c77553adecf9367ba841d38c5a1f33b3e84cea28` identifies the Malachi resource. A separate offset check covered 55 verses, 876 Hebrew offsets, 1308 Russian tokens and 0 movement records. Both Russian reference maps and physical source ownership were verified. The notes document the physical chapter boundary and the exact Hebrew and Russian numbering. The [Malachi witness notes](malachi-variants.md) give the exact references.

The Old Testament inventory found nonidentical Russian canonical-to-native references in 14 books. Psalms has 2,414 such references and 63 separate Hebrew superscription rows. Nehemiah 7:68 is the sole Russian canonical body row without a matching Hebrew display number. Its horse and mule list is absent from the installed Hebrew rows, while Hebrew physical `Neh.7.68` is the camel and donkey list displayed as 7:69. Verify the witness and the Hebrew boundary before drafting the Russian-only row.

## Parallel follow-up

Independent checks verified every Hebrew and Aramaic token and every Russian token against the installed text, including the offset boundaries and movement records. Two rebuilds produced identical files.

- **Alignment corrections.** Ruth 3:5 and 3:17 now record the separate qere behind each Russian мне as a target gap. At 3:12 the written-only אם has its own gap reason. At 1 Samuel 25:22 the possessive phrase and supplied name are separated. At 1 Kings 18:33 the supplied object его is separate. Isaiah 10:6 combines the make verb and trampling noun. Daniel 3:25 combines the two Aramaic speech verbs and accounts for the Russian transition.
- **Reading notes.** Job 2:9, Psalms 90:7, Jeremiah 2:27 and 2:33, Ezekiel 16:13, 16:18 and 16:22, Joel 3:1, Micah 1:10 and Zechariah 4:2 now record the relevant word senses and written or read forms on the link groups.
- **Review records.** Cleaned reviewer labels that accidentally included receipt prose in 1 and 2 Chronicles. The chapter resources and receipts for both books retain their existing hashes.

### Open reading decisions

The pinned registry was used for 1,547 decisions. The 103 uncertain decisions retain their exact registry IDs and draft reasons.

| Book | Registry IDs |
| --- | --- |
| Genesis | `gen-11-13c`, `gen-49-10` |
| Exodus | `exod-13-5a` |
| Leviticus | `lev-7-30`, `lev-20-27` |
| Numbers | `num-14-10`, `num-16-1b`, `num-32-17` |
| Deuteronomy | `deut-33-23`, `deut-34-6` |
| Joshua | `josh-15-18` |
| Judges | `judg-2-3`, `judg-8-16`, `judg-9-29`, `judg-10-12` |
| Ruth | `ruth-1-21` |
| 1 Samuel | `1sam-1-25b`, `1sam-1-28`, `1sam-2-10a`, `1sam-3-13`, `1sam-5-8`, `1sam-13-1`, `1sam-13-20`, `1sam-14-16`, `1sam-15-12a`, `1sam-20-14`, `1sam-21-2`, `1sam-21-4`, `1sam-30-23` |
| 2 Samuel | `2sam-3-12`, `2sam-4-6`, `2sam-17-3`, `2sam-17-25a`, `2sam-17-28a`, `2sam-20-15`, `2sam-22-3`, `2sam-22-12`, `2sam-22-33b`, `2sam-23-8` |
| 1 Kings | `1kgs-6-16`, `1kgs-12-2`, `1kgs-18-29` |
| 2 Kings | `2kgs-1-11` |
| 1 Chronicles | `1chr-1-41`, `1chr-21-12`, `1chr-27-24` |
| 2 Chronicles | `2chr-32-22`, `2chr-33-8`, `2chr-35-22` |
| Job | `job-8-17`, `job-22-9`, `job-23-2`, `job-27-19`, `job-28-4`, `job-30-15`, `job-30-18`, `job-38-10`, `job-41-13` |
| Psalms | `ps-18-42`, `ps-24-6`, `ps-66-12`, `ps-107-29` |
| Proverbs | `prov-2-18`, `prov-3-35`, `prov-12-12`, `prov-18-24`, `prov-19-18`, `prov-21-4`, `prov-30-31` |
| Song of Solomon | `song-7-9` |
| Isaiah | `isa-7-14`, `isa-14-4`, `isa-28-16`, `isa-33-1`, `isa-34-13`, `isa-40-6`, `isa-49-24`, `isa-52-5a`, `isa-53-9`, `isa-64-7` |
| Jeremiah | `jer-11-15b`, `jer-14-3`, `jer-48-5`, `jer-48-32a`, `jer-50-11` |
| Lamentations | `lam-1-7b`, `lam-3-17` |
| Ezekiel | `ezek-22-4`, `ezek-41-17`, `ezek-42-16b`, `ezek-42-17b`, `ezek-44-7`, `ezek-44-26`, `ezek-45-5`, `ezek-47-13` |
| Daniel | `dan-8-23`, `dan-9-27`, `dan-10-17`, `dan-11-6b` |
| Amos | `amos-5-26d` |
| Micah | `mic-6-9b` |
| Zephaniah | `zeph-3-17` |
| Malachi | `mal-2-3b` |

## Exact references for parallel threads

- **Genesis 1:6–7.** SYNO-W repeats the confirmation and names God once in 1:7. Hebrew places the confirmation at 1:7. Swete places it at 1:6 and names God twice in 1:7. UKRK's split anchoring decision therefore needs a separate Russian decision.
- **Genesis 1:26, 28.** Compare the standalone зверями category with witnesses beyond the pinned Swete main text, which lacks it at both places. At 1:28, Swete does support the additional livestock and all-the-earth categories. These notes are outside the pinned variant registry.
- **Genesis 2:2.** The Russian agrees with the installed seventh day for the completion phrase. The registered Samaritan and Swete variant reads sixth. At 2:18 the Russian first-person plural agrees with Swete, while installed Hebrew has a singular verb. This person difference and the explicit two in Genesis 2:24 are candidates for the variant thread.
- **Genesis 4:8.** The installed SYNO-W and Hebrew rows both proceed from Cain addressing Abel directly to the field scene. The pinned record `gen-4-8` covers the alternate speech. The draft records source-text. Genesis 4:15 also has a source-text decision for the Russian за то. At 4:24 the relation between the Russian multiplicative wording and Hebrew seventy and seven is recorded in the link note.
- **Genesis 6:3, 19–20.** Russian uses a passive of disregarding at 6:3, while Swete has a verb of remaining. Swete supports the extra categories and repeated phrases at 6:19–20.
- **Genesis 7:3, 8, 11, 14–17, 22.** Swete supports the added classification at 7:3. For 7:8 compare the main text and the apparatus reading for E. The Russian date on 7:11 agrees with installed Hebrew. At 7:14 and 7:22, the draft marks the Russian as source-text for `gen-7-14` and `gen-7-22`. Swete has explicit sexes at 7:15 and forty nights at 7:17.
- **Genesis 8:4, 7–8, 17.** At 8:4 Russian has seventeenth, with the Hebrew and against Swete’s twenty-seventh. At 8:7 Swete shares the purpose of releasing the raven but reports no return, whereas the Russian retains the out-and-back language. At 8:17 the qere note links выведи to the written הוצא and records הַיְצֵ֣א as the read form.
- **Genesis 9:2, 10, 13–16.** The separate livestock category at 9:2 is attributed to D and E in the Swete apparatus. Russian retains the final animal phrase at `gen-9-10`. The eternal covenant at 9:13 and the added covenant party at 9:16 need witness follow-up. Swete supports the explicit rainbow possessive in 9:14 and 9:16.
- **Genesis 10:2, 4, 22–24.** Elishah at 10:2 agrees with the Swete main text. Cainan at 10:22 appears in its apparatus for E. The draft records source-text at `gen-10-4` and `gen-10-23`, and follow-G at `gen-10-24`. The last case retains Shelah’s anchor after an explicit target-only generation.
- **Genesis 11:12–13.** Russian keeps 35 and 403 but inserts Cainan and redistributes parts of the added genealogy. Swete’s main text has 135 and 430 at the corresponding points. The draft uses follow-G for gen-11-12b, source-text for 11-12a and 11-13a/b, and uncertain for 11-13c. The exact Russian order and age spans are in the chapter resource.
- **Genesis 13:3 and 14:2, 8.** The links anchor written אהלה and צביים. Each note records the separate qere printed in the corresponding installed Hebrew row.
- **Genesis 15:6, 13, 21.** Swete has a passive reckoning verb at 15:6, with Russian retaining the active construction and an explicit divine subject. Swete also supports the object of enslavement in 15:13 and the Hivites at 15:21.
- **Genesis 17:14, 19.** Swete supports the explicit eighth day in 17:14. The Russian covenant explanation in 17:19 has no match in the installed Hebrew or the Swete main text.
- **Genesis 18:16–17, 23–25.** Swete supports Gomorrah and the added servant title, while sharing Hebrew's looking action in 18:16. Swete and Russian give the comparison of the righteous and wicked twice, where the installed Hebrew gives it at 18:25 only.
- **Genesis 19:9, 17, 37–38.** The direction of the imperative is unresolved in SYNO-W 19:9 compared with the installed Hebrew and Swete. SYNO-W explicitly preserves the singular speaker in 19:17. Swete corroborates explicit name explanations in 19:37–38.
- **Genesis 20:14, 16.** Russian duplicates the monetary amount at 20:14, where Swete likewise prints a payment item. The sole installed Hebrew amount is anchored to the Russian at 20:16.
- **Genesis 31:47.** Иегар-Сагадуфа corresponds to the two written Aramaic words יְגַ֖ר שָׂהֲדוּתָ֑א inside a Hebrew row. The separately written Hebrew name גַּלְעֵֽד׃ corresponds to Галаадом.
- **Genesis 27:38; 29:32–33.** Swete D and E preserve an expanded close parallel to the Russian clause как Исаак молчал at 27:38. At 29:32, E has the clause behind и дал мне сына. Russian второго at 29:33 has no match in the installed Hebrew or the checked Greek evidence.
- **Genesis 32:1, 32.** Physical Hebrew `Gen.32.2` and `Gen.32.33` are installed display rows 32:1 and 32:32 respectively. The Russian 32:1 has an extra host-of-God phrase attested in Swete. The second mention has its own installed Hebrew anchor at 32:2.
- **Genesis 30:11, 32:29.** The written and read forms before Gad have the sense of fortune. Russian прибавилось remains unresolved. At 32:29, Russian оно чудно is absent from the installed Hebrew and Swete’s main text. Judges 13:18 offers a verbal parallel.
- **Genesis 35:16, 21–22.** Russian repeats the tent and tower clause, where the only installed Hebrew occurrence is 35:21 and Swete has the earlier placement. The Reuben incident and the count of Jacob’s sons share one installed verse at 35:22.
- **Genesis 43:16, 28 and 44:32.** Swete corroborates the additional description of Benjamin in 43:16, the blessing in 43:28 and the presentation clause in 44:32. The precise Russian spans are recorded as target gaps against the pinned Hebrew.
- **Genesis 46:27, 47:21 and 49:10.** Russian combines the Hebrew two for Joseph’s sons with the Greek total of seventy-five at 46:27. Russian enslavement at 47:21 has both Samaritan and Greek support. The record uses the Samaritan witness because the Russian lacks the extra Greek reflexive. Russian Примиритель at 49:10 has no exact match to the installed written/read form or the registered Greek and Samaritan comparisons.
- **Genesis 49:21, 26 and 50:19.** The exact witness for part of the Russian tree image at 49:21 remains open. Swete supports the ancient mountains at 49:26. The Russian fear phrasing at 50:19 has an Onkelos parallel. The Hebrew question about whether Joseph is in God’s place has its own gap.
- **Psalms 9:0–1, 22:0–1 and 23:1.** Installed Hebrew 9:0 and 22:0 carry the superscriptions, while the canonical Russian first rows start with the bodies. The titles are separate rows at native SYNO-W Psalms 9:1 and 21:1. At Psalm 23:1 both canonical editions put the title and body in one row. Review the canonical/native target title projection before registering title links. Canonical Psalms 9 and 10 share native chapter 9. Canonical 114 and 115 share native chapter 113. Psalm 151 has no row in either installed canonical corpus or installed SYNO-W native Psalms.
- **Deuteronomy 10:22.** Installed Russian gives seventy-five, while installed Hebrew and Swete’s Vaticanus main text give seventy. Alexandrinus and F add five in [Swete’s apparatus](https://openlxx.org/review/deuteronomy/10/22/). Proposed registry addition. The existing resource accounts for the five as a documented target gap.
