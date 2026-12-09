# BSB Psalms 90–106: Codex spot-check

Sampled 58 of 321 verses in 17 chapters. Targeted scans covered all 321 verses for rules 41 and 44, אֵת 854, rules 45–55, and the requested parallel passages and refrains.
Reviewed repository snapshot b6f4db05.

## Findings

| Ref | Hebrew (token) | English | Problem | Rule | Suggested line |
|---|---|---|---|---|---|
| Psalms 90:15 | כִּימוֹת (1), עִנִּיתָנוּ (2), שְׁנוֹת (3), רָאִינוּ (4) | for as many days as … for as many years as | The one כ prefix supplies the comparison across both lines; the English repeats it before the second unit, and rule 32 sends that repeat back to the first token. | 16, 32 | `g 1 = for#0 as many days + as#1 + for#1 as many + as#3 // BSB repeats the comparison from כִּימוֹת for the second line.`<br>`g 2 = You have afflicted us`<br>`g 3 = years`<br>`g 4 = we have seen` |
| Psalms 101:5 | גְּבַהּ (5), עֵינַיִם (6) | with haughty eyes | “With” introduces the noun in the Hebrew construct rendered “with haughty eyes”. | 4, 55 | `g 5 = the one + haughty`<br>`g 6 = with + eyes` |
| Psalms 101:6 | לָשֶׁבֶת (3) | that they may dwell | The infinitive supplies the purpose and action and the BSB supplies its subject pronoun. | 2, 14 | `g 3 = that + may dwell`<br>`t they = The BSB supplies a subject for the infinitive, which has no pronoun ending.` |
| Psalms 101:8 | לְהַכְרִית (5) | that I may cut off | The infinitive supplies the purpose and action and the BSB supplies its subject pronoun. | 2, 14 | `g 5 = that + may cut off`<br>`t I#1 = The BSB supplies a subject for the infinitive, which has no pronoun ending.` |
| Psalms 102:21 | לְסַפֵּר (0) | that they may proclaim | The infinitive renders the purpose “that … may proclaim”; its English subject is supplied, as in 119:4 and 119:148. | 14 | `g 0 = that + may proclaim` <br> `t they = BSB supplies the subject of the Hebrew infinitive.` |
| Psalms 103:14 | זָכוּר (4) | He is mindful | BSB renders the participle as the adjective “mindful,” which calls for a separate copula under rule 50. | 50 | `g 4 = He#1 + mindful` <br> `t is = BSB supplies the copula before its adjectival rendering.` |
| Psalms 104:17 | בְּרוֹשִׁים (5) | makes her home in the cypresses | The initial bet belongs to the cypress noun, which is bare; “in” goes with the supplied English predicate under the bare-locative convention. | 34, 55 | `g 5 = the#2 cypresses` <br> `t makes = BSB supplies a verb for the verbless clause.` <br> `t in = BSB supplies this locative preposition with “makes her home.”` |

## Remarks

- Psalm 91:6. “At noon” conveys time from the bare Hebrew noun and can stay with it, while rule 55’s reassignment example concerns a physical location.
- Psalm 99:1: The installed OSHB marks “enthroned” as absolute here and construct in Psalm 80:1, which supports keeping the locative “above” with the verb here.
- Psalm 104:4. BSB and the Septuagint arrange the nouns differently, as the BSB footnote explains; the actual English nouns still render their installed Hebrew words.

## Checked with no finding

- Psalms 90, verses 1, 8, 10, 11.
- Psalms 91, verses 1, 2, 11.
- Psalms 92, verses 1, 11, 15.
- Psalms 93, verses 1.
- Psalms 94, verses 1, 11, 21.
- Psalms 95, verses 1, 8, 10, 11.
- Psalms 96, verses 1, 11.
- Psalms 97, verses 1, 11.
- Psalms 98, verses 1.
- Psalms 99, verses 1.
- Psalms 100, verses 1, 3.
- Psalms 101, verses 1.
- Psalms 102, verses 1, 11, 23.
- Psalms 103, verses 1, 5, 11, 21.
- Psalms 104, verses 1, 4, 11, 21, 31.
- Psalms 105, verses 1, 11, 18, 21, 22, 28, 31, 41, 42, 45.
- Psalms 106, verses 1, 11, 21, 31, 41, 45.
