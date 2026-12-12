# SYNO-W Old Testament status

Branch `codex/syno-w-ot-drafts` begins at verified `origin/main` commit `0e8559ac19f70b6694facaeea9399205834ea8ce`. The separate worktree uses a local shared clone for Git metadata because the source repository metadata is read-only in the work environment.

| Book | Installed body verses | Authored | Independently reviewed | Link groups | Hebrew gap tokens | Russian gap tokens |
|---|---:|---:|---:|---:|---:|---:|
| Genesis | 1,533 | 1,533 | 1,533 | 18,731 | 1,145 | 1,469 |
| Exodus | 1,213 | 1,213 | 1,213 | 15,128 | 779 | 1,253 |
| Leviticus | 859 | 859 | 859 | 10,804 | 624 | 770 |
| Exodus | 1,213 | 1,213 | 1,213 | 15,128 | 779 | 1,253 |
| Leviticus | 859 | 859 | 859 | 10,804 | 624 | 770 |
| Leviticus | 859 | 418 | 138 | 5,215 | 230 | 314 |
| Installed OT total | 23,145 | | | | | |

Genesis and Exodus are complete registered drafts with independent review receipts for every chapter. Leviticus drafting and independent review are in progress.

Genesis has 47 decisions against the pinned registry. Russian follows installed Hebrew in 31, attested Greek in 12 and attested Samaritan in two. Two decisions remain uncertain at Genesis 11:13 (`gen-11-13c`) and 49:10 (`gen-49-10`). Gaps are counted per token. A token can have a documented gap in a fully reviewed verse.

During the independent pass, reviewers adjusted idiom groups, connective placement, repeated age units, implied copulas, qere notes and witness gaps. The Genesis 29 review separates supplied finite copulas at 29:2, 16, 17 and 31. The Genesis 40 review places the request particle at 40:14. The Genesis 45 review accounts for the two distinct time expressions at 45:26. Corrected Swete citations against the pinned XML blob `d8af91b234d30c5352d09c75dfb63bf60b7dd7a8`. No external SYNO-W OT pilot correction was visible in the review files at this checkpoint.

Two clean Genesis builds were byte-identical. SHA-256 `d2a66352a339aaa1fb146ae207633106d664007d206ba7b9bb7dc340ab06f258` identifies the generated book. An independent JavaScript check verified 20,612 Hebrew source offsets and 29,301 Russian token spans and compared each canonical row with the native edition.

Exodus preserves Hebrew physical shifts in chapters 7–8 and records the split between Russian 14:31 and Hebrew 15:1. The introduction to the song uses 11 exact Hebrew anchors in Russian 14:31. The corresponding Hebrew row records those same 11 moves, and Russian 15:1 begins with the song. All 1,213 canonical Russian rows resolve to identical native Russian wording. Independent offset checks covered 23,713 Russian tokens.

Two Exodus builds were byte-identical and preserved the Genesis book bytes. SHA-256 `2be23ed584f676b09e189b19037e58d4fd99d4aaff7a03a1c69118f212c55237` identifies the generated Exodus book. The independent JavaScript check covered 16,713 Hebrew offsets and 23,713 Russian tokens across all 1,213 canonical/native Russian rows. In Exodus 14:31, the Russian includes the opening of the Song of Moses. The resource anchors that opening to Hebrew 15:1 and retains the nine words of the song’s first line at Russian 15:1.

Exodus has 27 pinned decisions, with the Perizzite placement at Exodus 13:5 (`exod-13-5a`) still uncertain. The [Exodus witness notes](exodus-variants.md) document that question and exact parallel references, including the installed illumination spelling discrepancy at Exodus 35:14 and 39:37.

Two Leviticus builds were byte-identical and preserved the Genesis and Exodus book bytes. SHA-256 `a96703795e600cf5a246aea2b7ce4a3ee152c8224a253f79398ee9c40a2e5427` identifies the generated Leviticus book. The independent JavaScript check covered every canonical/native projection, 11,950 Hebrew offsets, and 17,120 Russian tokens. The additional canonical Russian row at Leviticus 14:30 repeats 14:29 verbatim. The duplicate has an explicit target gap. Hebrew 14:55–56 both link into canonical Russian 14:56.

Leviticus has 23 pinned variant decisions. Two are uncertain at 7:30 (`lev-7-30`) and 20:27 (`lev-20-27`). The [Leviticus witness notes](leviticus-variants.md) give their exact reasons and describe the installed ninth-day reading at 23:27.

The Old Testament inventory found nonidentical Russian canonical-to-native references in 14 books. Psalms has 2,414 such references and 63 separate Hebrew superscription rows. Nehemiah 7:68 is the sole Russian canonical body row without a matching Hebrew display number. Its horse and mule list is absent from the installed Hebrew rows, while Hebrew physical `Neh.7.68` is the camel and donkey list displayed as 7:69. Verify the witness and the Hebrew boundary before drafting the Russian-only row.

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
