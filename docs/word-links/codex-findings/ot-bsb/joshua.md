# BSB Joshua: Codex spot-check

Sampled 32 of 186 verses in 8 chapters. Targeted scans covered all 186 verses for rule 44, rule 41, אֵת 854, and rules 45–50.
Reviewed repository snapshot 7f224f65.

## Findings

| Ref | Hebrew (token) | English | Problem | Rule | Suggested line |
|---|---|---|---|---|---|
| Joshua 1:8 | דְּרָכֶךָ (20), תַּשְׂכִּיל (22) | succeed in all you do | “In” belongs with “succeed” because דְּרָכֶךָ is an unprefixed direct object in the Hebrew. | 41 | `g 20 = all you do // BSB renders דְּרָכֶךָ, “your ways,” as “all you do.”`<br>`g 22 = succeed in` |
| Joshua 2:3 | כָּל־ (16), הָאָרֶץ (17) | the whole land | The article in “the whole” is linked to the noun instead of כָּל־. | 48 | `g 16 = the#2 whole`<br>`g 17 = land` |
| Joshua 2:13 | אֲשֶׁר (11), לָהֶם (12) | who belong to them | “Belong” is linked to the relative particle, although it expresses the possession conveyed by לָהֶם. | 1 | `g 11 = who`<br>`g 12 = belong to them // The possessive לָהֶם is rendered “belong to them.”` |
| Joshua 2:23 | הַמֹּצְאוֹת (15), אוֹתָם (16) | that had happened to them | The “to” of “happened to” is linked to the suffixed object marker, which contributes only “them.” | 41 | `g 15 = that had happened to`<br>`g 16 = them` |
| Joshua 2:24 | כָּל־ (8), הָאָרֶץ (9) | the entire land | The article in “the entire” is linked to the noun instead of כָּל־. | 48 | `g 8 = the#0 entire`<br>`g 9 = land#0` |
| Joshua 3:1 | בַּבֹּקֶר (2) | the next morning | “Next” is linked to בַּבֹּקֶר, which expresses “in the morning” without identifying it as the following morning. | 14 | `g 2 = the#0 + morning`<br>`t next = BSB supplies the timing relative to the previous episode.` |
| Joshua 3:13 | וְיַעַמְדוּ (19), אֶחָד (21) | stand up in a heap | “In” is attached to the numeral for “one,” although it introduces the English complement of “stand up.” | 41 | `g 19 = and + will#1 stand up + in#1`<br>`g 21 = a` |
| Joshua 3:17 | כָּל־ (17), הַגּוֹי (18) | the entire nation | The article in “the entire” is linked to the noun instead of כָּל־. | 48 | `g 17 = the#6 entire`<br>`g 18 = nation` |
| Joshua 4:1 | כָּל (3), הַגּוֹי (4) | the whole nation | The article in “the whole” belongs with the quantifier. | 48 | `g 3 = the#0 whole`<br>`g 4 = nation` |
| Joshua 5:6 | זָבַת (35), חָלָב (36) | flowing with milk | “With” belongs with “flowing” because חָלָב has no preposition. | 41 | `g 35 = flowing with`<br>`g 36 = milk` |
| Joshua 6:5 | בְּקֶרֶן (2), הַיּוֹבֵל (3) | blast of the ram’s horn | “Of” links the blast to the horn and renders the בְּ on בְּקֶרֶן. | 16 | `g 2 = of#0 + horn`<br>`g 3 = the#0 ram’s` |
| Joshua 6:9 | לִפְנֵי (2), הַכֹּהֲנִים (3) | ahead of the priests | Both words of “ahead of” render the preposition לִפְנֵי, as in verse 7. | 16, 19 | `g 2 = ahead of`<br>`g 3 = the#2 priests` |
| Joshua 6:13 | לִפְנֵי (6), אֲרוֹן (7) | ahead of the ark | Both words of “ahead of” render the preposition לִפְנֵי, as in verse 7. | 16, 19 | `g 6 = ahead of`<br>`g 7 = the#1 ark` |
| Joshua 7:17 | לַגְּבָרִים (12) | the family of | The two gap reasons omit the manuscript and Septuagint household reading recorded in the readings ledger. | 43 | `s 12 = לַגְּבָרִים (man by man) has no BSB counterpart at this point because the BSB follows the household reading attested in some Hebrew manuscripts and the Septuagint.`<br>`t the#5 family of = The BSB follows the household reading attested in some Hebrew manuscripts and the Septuagint.` |

## Remarks

- Joshua 1:14. “Must be armed for battle” can render חֲמֻשִׁים as an English passive, though the obligation to cross is expressed by the finite verb in Hebrew.
- Joshua 3:17. “Crossed over” can be read as a unit, though “over the dry ground” could also express the ב of בֶּחָרָבָה.
- Joshua 4:18: Joining אֶל to “touched” would make the Hebrew motion toward dry ground explicit, while the current split treats that direction as unexpressed.
- Joshua 5:6: “So” expresses the consequence made explicit in BSB’s sentence break, whereas the Hebrew relative אֲשֶׁר links the oath to the people.
- Josh 8:11: The preposition in “in front of Ai” can all link to נֶגֶד if “Ai” alone is treated as supplied, since the Hebrew city noun already has a link to the earlier English occurrence.

## Checked with no finding

- Joshua 1, verses 1, 11.
- Joshua 2, verses 1, 11, 21.
- Joshua 3, verses 4, 11, 16.
- Joshua 4, verses 11, 18, 21.
- Joshua 5, verses 1, 11.
- Joshua 6, verses 1, 7, 11, 21.
- Joshua 7, verses 1, 11, 21.
- Joshua 8, verses 1, 11, 16, 21, 31.
