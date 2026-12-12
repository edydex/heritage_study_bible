# SYNO-W Old Testament status

Branch `codex/syno-w-ot-drafts` begins at verified `origin/main` commit `0e8559ac19f70b6694facaeea9399205834ea8ce`. Genesis is the first complete independently reviewed book on the branch. The source repository's Git metadata was read-only, so the separate worktree uses a local shared clone as its control repository.

| Draft scope | Verses | Link groups | Hebrew gap words | Russian gap words |
|---|---:|---:|---:|---:|
| Genesis 1 | 31 | 407 | 23 | 66 |
| Genesis 2 | 25 | 306 | 18 | 16 |
| Genesis 3 | 24 | 325 | 13 | 6 |
| Genesis 4 | 26 | 305 | 26 | 24 |
| Genesis 5 | 32 | 299 | 45 | 7 |
| Genesis 6 | 22 | 282 | 18 | 38 |
| Genesis 7 | 24 | 302 | 17 | 52 |
| Genesis 8 | 22 | 287 | 16 | 29 |
| Genesis 9 | 29 | 324 | 23 | 25 |
| Genesis 10 | 32 | 249 | 35 | 11 |
| Genesis 11 | 32 | 337 | 42 | 56 |
| Genesis 12 | 20 | 249 | 10 | 30 |
| Genesis 13 | 18 | 221 | 12 | 15 |
| Genesis 14 | 24 | 307 | 18 | 20 |
| Genesis 15 | 21 | 233 | 19 | 17 |
| Genesis 16 | 16 | 205 | 8 | 12 |
| Genesis 17 | 27 | 323 | 22 | 26 |
| Genesis 18 | 33 | 396 | 27 | 64 |
| Genesis 19 | 38 | 508 | 38 | 56 |
| Genesis 20 | 18 | 258 | 15 | 32 |
| Genesis 21 | 34 | 382 | 29 | 33 |
| Genesis 22 | 24 | 318 | 43 | 9 |
| Genesis 23 | 20 | 243 | 19 | 13 |
| Genesis 24 | 67 | 859 | 44 | 94 |
| Genesis 25 | 34 | 368 | 28 | 29 |
| Genesis 26 | 35 | 437 | 14 | 31 |
| Genesis 27 | 46 | 578 | 24 | 22 |
| Genesis 28 | 22 | 295 | 10 | 11 |
| Genesis 29 | 35 | 430 | 30 | 43 |
| Genesis 30 | 43 | 514 | 30 | 53 |
| Genesis 31 | 55 | 709 | 53 | 120 |
| Genesis 32 | 32 | 393 | 19 | 40 |
| Genesis 33 | 20 | 228 | 16 | 15 |
| Genesis 34 | 31 | 383 | 18 | 39 |
| Genesis 35 | 29 | 344 | 11 | 33 |
| Genesis 36 | 43 | 466 | 19 | 17 |
| Genesis 37 | 36 | 439 | 28 | 19 |
| Genesis 38 | 30 | 383 | 14 | 21 |
| Genesis 39 | 23 | 310 | 11 | 14 |
| Genesis 40 | 23 | 282 | 25 | 9 |
| Genesis 41 | 57 | 707 | 36 | 36 |
| Genesis 42 | 38 | 479 | 28 | 5 |
| Genesis 43 | 34 | 448 | 18 | 25 |
| Genesis 44 | 34 | 417 | 18 | 35 |
| Genesis 45 | 28 | 362 | 21 | 20 |
| Genesis 46 | 34 | 384 | 11 | 10 |
| Genesis 47 | 31 | 453 | 31 | 18 |
| Genesis 48 | 22 | 319 | 14 | 15 |
| Genesis 49 | 33 | 340 | 14 | 21 |
| Genesis 50 | 26 | 338 | 24 | 17 |
| Total | 1,533 | 18,731 | 1,145 | 1,469 |

Genesis 1–50 account for 1,533 of the 1,533 installed Genesis verses. The installed canonical target contains 23,145 Old Testament verses in 929 chapters across 39 books. All 50 Genesis chapters have independent review notes and are registered in the reviewed draft build. The build reproduced identical bytes across two runs.

The preview produced identical bytes with chapters in either direction. Its SHA-256 is `276556ba1ba0bf7528313248142e85d27e0f50b9b74746d4f4c3b589ad2c5fa2`. The offset check compared 20,612 Hebrew offsets and the coverage of 29,301 Russian tokens against the installed texts. All 1,533 canonical Russian rows matched their native counterparts. A synthetic split exercised moved-word ownership and duplicate-anchor rejection.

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
- **Genesis 11:12–13.** The installed native and canonical Russian rows both place parts of the expanded Cainan genealogy in 11:12, where Swete places them in 11:13. The Russian retains the Hebrew numbers 35 at 11:12 and 403 at 11:13. The added words and the adjacent Арфаксад Каинан in 11:13 each have separate decisions in the chapter review. [Swete Genesis 11](https://github.com/OpenGreekAndLatin/First1KGreek/blob/ed91552c52530c8f5a3ddf2dd767e899372a804c/data/tlg0527/tlg001/tlg0527.tlg001.1st1K-grc1.xml#L1210-L1229)
- **Genesis 32:1, 32.** Physical Hebrew `Gen.32.2` and `Gen.32.33` are installed display rows 32:1 and 32:32 respectively. The Russian 32:1 has an extra host-of-God phrase requiring a witness comparison.
- **Psalms 9:0–1, 22:0–1 and 23:1.** Installed Hebrew 9:0 and 22:0 carry the superscriptions, while the canonical Russian first rows start with the bodies. The titles are separate rows at native SYNO-W Psalms 9:1 and 21:1. At Psalm 23:1 both canonical editions put the title and body in one row. Review the canonical/native target title projection before registering title links. Canonical Psalms 9 and 10 share native chapter 9. Canonical 114 and 115 share native chapter 113. Psalm 151 has no row in either installed canonical corpus or installed SYNO-W native Psalms.
