# Spot-check ukrk-2 · UKRK (Kulish/Pulyui) OT word links

- Translation: UKRK, ref `origin/codex/ukrk-ot-pilot-20261210`
- Chapters checked (every verse read): Joshua 10, 24; Judges 5, 16; Ruth 3; 1 Samuel 20, 24; 2 Samuel 18, 22; 1 Kings 4, 18
- Verses checked: 386
- Problems found: 19 (15 clear, 4 low-confidence)
- Problems per 100 verses: 4.9 (clear only: 3.9)
- Clean chapters (no problem found): Joshua 24, Ruth 3, 1 Kings 4

## Problems

Book c:v | Hebrew | target | what is wrong | fix

Clear:

1. Josh 10:11 | גְּדֹלוֹת | страшенний | "great (stones)" is rendered by "страшенний (град)"; left unlinked, but the same word is linked to גְדוֹלָה at 10:20 | link גְּדֹלוֹת = страшенний
2. Josh 10:28 | אוֹתָם | і на місто | Rule 36: a common noun naming a pronoun's referent links to the pronoun. The Hebrew note itself says Ukrainian "names the city here" (many MSS/LXX read אֹתָהּ) | link "на місто" to אוֹתָם with a note
3. Judg 5:13 | יְרַד, יְרַד־ | підхилив, підхилив | Same consonants read as רדה "rule/subdue" (as KJV "made … have dominion"). README and rule 43 say link it and name the reading. Left unlinked as "pointed verbs describe coming down" | link each יְרַד to its "підхилив" with a rule-43 note
4. Judg 16:31 | אָבִיהוּ | його (уся родина його) | "його" is the suffix of אָבִיהוּ (the house of his father, rendered "his family"). The note's claim that Ukrainian "makes Samson the explicit possessor" ignores the suffix | link אָבִיהוּ = його, or בֵּית … אָבִיהוּ = родина … його
5. 1 Sam 20:2 | לו־ (ketiv, qere לֹא) | не | "не чинить" renders the qere לֹא־יַעֲשֶׂה. The note is false ("written form … has no separate equivalent"). Every other ketiv לו/לא in UKRK is linked to its qere rendering (1 Sam 2:16, 2 Kgs 8:10, Ps 100:3 …) | link לו־ = не with a qere note, and עשה = чинить
6. 1 Sam 20:14–15 | 1sam-20-14 | (А коли б я вмер) | The same place ID has decision `uncertain` at 20:14 and `follow-G` at 20:15. The 20:14 note says the place is realized at 20:15 | keep only the 20:15 decision
7. 1 Sam 20:19 | תֵּרֵד מְאֹד | Аж до третього дня питати муть про твоє місце | Kulish follows LXX καὶ ἐπισκέψῃ ("you will be missed", = תִּפָּקֵד) in place of MT "go down". Both sides are unlinked, but the notes are generic and do not name the witness | name [G] in both notes and list it as an unrecorded reading
8. 1 Sam 20:41 | עַד־ | же | Wrong link: "же" is a discourse particle, and עַד "until (David exceeded)" is not rendered | עַד־ s (or join it to הִגְדִּיל = більше), "же" t
9. 1 Sam 24:16 (Heb 24:15) | וְיִשְׁפְּטֵנִי | і спасе мене | "Vindicate me from your hand" means deliver. מִיָּדֶךָ is already linked to "від руки твоєї", which only works with this verb | link it as a free rendering
10. 2 Sam 18:2 | הַמֶּלֶךְ | Давид | Rule 36: a printed noun rendered as a name stays linked (Ruth 3:16 [Boaz] for הָאִישׁ). Both are left unlinked | link it with a note
11. 2 Sam 18:12 | שֹׁקֵל | секлів вилїчено | The group swallows the supplied unit "секлів". The same unit is a supplied `t` at 18:11 | שֹׁקֵל = вилїчено; "секлів" t
12. 2 Sam 22:16 | אַפּוֹ | гнївного | אַף = anger, so "від духу гнївного" renders רוּחַ אַפּוֹ. The note "without the anatomical image" is wrong. UKRK Ps 18:15 links אַפֶּךָ = "гнїва твого" | link אַפּוֹ = гнївного
13. 2 Sam 22:42 | יִשְׁעוּ | І кричать вони | MT says "they looked". "Кричать" follows Ps 18:42 יְשַׁוְּעוּ and LXX βοήσονται, so the link treats another reading as MT | unlink both with a witness note (G or Ps 18) and list it as an unrecorded reading
14. 1 Kgs 18:19 | הָאֲשֵׁרָה | дубровних | "Grove" is the traditional rendering of אֲשֵׁרָה itself (LXX ἄλσος, KJV "groves"), not a different reading. The same equivalent is linked elsewhere (2 Kgs 13:6 дуброва). See the pattern below | link it with a note
15. 1 Kgs 18:28 | בַּחֲרָבוֹת | ножиками | חֶרֶב covers "knife" (KJV "knives"), and UKRK links חֶרֶב = ніж at Josh 5:2 and Ezek 5:1. The parallel "списиками" is linked here | link it

Low-confidence:

16. Judg 16:2 | לֵאמֹר | Як переказано ж | "переказано" ("it was told") is the verb MT lacks. It is supplied, as LXX ἀπηγγέλη, and is not "saying" | "Як переказано ж" t (naming G), לֵאמֹר s
17. 2 Sam 22:28 | וְעֵינֶיךָ | очі | The eyes noun is translated, with the possessor changed as in Ps 18:28 and LXX. Both are left unlinked | link "очі" with a note on the possessor
18. Josh 10:41 | וַיַּכֵּם | всїх (, що жили) | "всїх" is the object, which is the -ם suffix (rule 36) | add "всїх" to the verb's group
19. 1 Sam 20:21 | חַי־ | так певно, як живе | The oath frame "так певно, як" is t at 20:3 and at 1 Kgs 18:10 and 18:15, but is linked here | link חַי = живе only

## Systematic patterns

- Asherah renderings are linked inconsistently. Across all UKRK files, 37 occurrences of אֲשֵׁרָה/אֲשֵׁרִים/אֲשֵׁרוֹת have a Kulish equivalent (дуброва, гай, Астарта, ідол, дерево). 18 are linked and 19 are left unlinked as "Hebrew names Asherah", although the same Ukrainian equivalents are linked elsewhere. Examples:
  - 1 Kgs 16:33 "засадив Ахаб дуброву" is unlinked, but 2 Kgs 13:6 "дуброва" is linked.
  - 2 Kgs 21:7 "боввана Астарти" is unlinked, but 2 Chr 33:19 "образи Астарти" is linked.
  - 2 Kgs 23:14 "дуброви" is unlinked, but 2 Chr 34:3 "і дубров" is linked.
  - Other unlinked places: Exod 34:13, Judg 3:7, 1 Kgs 15:13, 1 Kgs 18:19, 2 Kgs 18:4, 21:3, 23:4, 23:6, 23:7, 23:15, 2 Chr 15:16, 17:6, 19:3, 24:18, Isa 17:8, 27:9.

  Fix: link all of them, with a note where Kulish says Astarte.
- Conflicting variant decisions for one place ID: 2 places in all of UKRK (1sam-20-14 at 20:14/20:15, and 2chr-10-14 at 2 Chr 10:13/10:14).
- Checked and not systematic:
  - Unlinked אַף forms where Ukrainian has гнів: only 2 Sam 22:16.
  - Ketiv לו/לא not linked to the qere rendering: only 1 Sam 20:2 among 21 places.
  - Unaccounted target words in published files: 0 of 23,127 verses.

## 2 Samuel 22: is 38% unlinked Ukrainian justified?

Yes. Kulish's 2 Samuel 22 is a free verse paraphrase, not a translation of the same density as his Psalter:

- Almost every verse adds doublets, extra images and whole clauses. Examples: 22:7 "і дійшов до ушей його крик мій й плач, й квиленнє-благаннє"; 22:23 the right/left elaboration; 22:27–28; 22:42 roughly triples the Hebrew; 22:45–46 add "боввохвальники", "чужа віра".
- UKRK Psalm 18, the same song in Kulish's Psalter, is only 5% unlinked Ukrainian (2 Sam 22: 38%), and 4% unlinked Hebrew (2 Sam 22: 25%).
- I read all 51 verses. The unlinked Ukrainian words are real additions, and the unlinked Hebrew words are real omissions or recastings, each with a specific reason.
- Only two Ukrainian words in the chapter should clearly gain a link: гнївного at 22:16 and очі at 22:28. One link should be removed (22:42).
- The remaining unlinked Hebrew includes some recast verbs that could be linked as free phrases, e.g. 22:6 סַבֻּנִי ~ "на мене кує" and 22:30 אָרוּץ ~ "звойовую". Leaving them unlinked with an exact reason is a defensible choice, not an error.
- Variant handling in the chapter (22:3, 12, 13, 25, 29, 33, 36, 44) is careful and matches the README.

## Other checks that passed

- Numbering and transfers are linked to the right Hebrew words:
  - 1 Sam 24 shifted rows (Ukrainian 24:1 = Hebrew 23:29 …)
  - 1 Sam 20:43 (anchored on 20:42)
  - 2 Sam 22:1/2, 17/18 and 44/45/46
  - The Judg 16:13–14 LXX addition boundary
  - 1 Kgs 4:21–34 (the installed Hebrew uses the same numbering)
- Object markers, construct chains, negatives, qere/ketiv (apart from 20:2) and `follow-G` places are handled consistently with the README.

## Verdict

These chapters are good enough to publish as "reviewed" after the spot fixes above. Links are accurate and the variant notes are well researched. The errors are mostly under-linking where Kulish's rendering is free but still plainly a translation (knives, groves, anger, "subdued", a name for a title), plus a few rule slips:

- a qere at 1 Sam 20:2
- a rule-43 vocalization at Judg 5:13
- one conflicting variant decision
- two LXX/Ps 18 followings that the notes do not name

No chapter needs a full second pass. Before publishing, the Asherah inconsistency should get a targeted sweep (19 places, mostly in Kings and Chronicles), and the two conflicting variant decisions should be resolved.
