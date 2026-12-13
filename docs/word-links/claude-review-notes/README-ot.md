# Old Testament review rules (BSB)

The Old Testament BSB links in `public/data/original-languages/bsb-ot-word-links/`
are drafts from Berean's translation tables, built by
`scripts/original-languages/build-bsb-ot-links.py`. No author or peer review has
been done yet. These rules guide the coming reviews. The rules in
[README.md](README.md) still apply: link meaning, not position (rule 1); don't
over-claim (2); English-only words get `t` (7); names link despite spelling (8);
notes are one factual sentence (11). Below, "the table" means Berean's rows.

## Workflow

`scripts/original-languages/ot-review.py` (no table download needed):

```sh
# 1. Author: write the chapter as review text (the draft, or the reviewed file if there is one).
python3 -I scripts/original-languages/ot-review.py totext Jonah 1 /tmp/jonah-1.txt
# 2. Edit every verse: confirm or correct each "// draft" link and "draft:" reason.
# 3. Turn it back into reviewed-bsb-ot/jonah-1.json; repeat until it reports 0 problems.
python3 -I scripts/original-languages/ot-review.py fromtext /tmp/jonah-1.txt
# 4. Peer: start again from the reviewed file, check every verse, correct, fromtext again.
python3 -I scripts/original-languages/ot-review.py totext Jonah 1 /tmp/jonah-1.peer.txt
# 5. Write both notes (bsb-ot/jonah-1.md, bsb-ot/jonah-1.peer.md), then register.
#    This refuses draft lines, records the hashes and re-applies every registered review.
python3 -I scripts/original-languages/ot-review.py check Jonah 1 --strict
python3 -I scripts/original-languages/ot-review.py register Jonah 1 \
    --author docs/word-links/claude-review-notes/bsb-ot/jonah-1.md \
    --peer docs/word-links/claude-review-notes/bsb-ot/jonah-1.peer.md
```

Exodus–Daniel (2026-12) had Codex as author: its drafts in
`docs/word-links/codex-drafts/ot-bsb/` were converted with `fromtext`, its
notes copied as the author notes, and Claude wrote the independent peer
notes. Every chapter is registered; a peer note's "Lead consistency sweep"
section records later lead changes.

The text format is the New Testament one, with Hebrew words: `HE:` the
Hebrew verse, `TOK:` its numbered words (split at spaces and after maqqef),
`EN:` the BSB verse with repeated words numbered (`the#1`). Decision lines are
`g <words> = <phrase> + <phrase> // note`, `s <words> = reason` and
`t <phrase> = reason`. Every Hebrew word and every English word is accounted
for exactly once. Links taken from the table end in `// draft` (`+folded`,
`+connective` name the builder's repairs), and reasons taken from it start
with `draft:`. Remove the marker once a line is reviewed, and give a reason
in your own words. A registered chapter replaces the draft for that chapter;
its groups are marked `explicit-assistant-verse-review`, and the reader says
the chapter is reviewed. Withdrawing a registered review needs a full rebuild
from the table.

## The unit

1. **A whole OSHB word is the unit**, as installed: words split at spaces and
   after maqqef, so דְּבַר־יְהוָה is two words. Prefixes (ו, ב, כ, ל, מ, the
   article ה) and pronoun suffixes stay with their word, and the word links to
   the English that renders all of it: לְמִינוֹ → "according to its kind",
   וַיַּהַרְגֵהוּ → "and killed him", בְּרֵאשִׁית → "In the beginning". Morphemes are
   not split.
2. **A subject built into the verb stays with the verb** ("He put" for
   וַיִּתֵּן). An explicit pronoun (הוּא, אֲנִי, אַתָּה) links on its own.

## Keeping the table

3. **The table's rows are kept unless plainly wrong.** A different English
   style is not an error. Change a row only when it links the wrong Hebrew word
   or claims English that renders another word.
4. **Construct chains keep "of" on the second noun**, as the table does:
   דְּבַר־ → "the word", יְהוָה → "of the LORD" (Jonah 1:1); וְרוּחַ → "And the
   Spirit", אֱלֹהִים → "of God" (Genesis 1:2).
5. **The divine name** יְהוָה is "the LORD", "LORD" or "O LORD". A preposition or
   construct "of" that the table puts with it stays with it ("of the LORD", "to
   the LORD"). After אֲדֹנָי it is "GOD" ("Lord GOD": Isaiah 1:24). In הַלְלוּ־יָהּ
   the table folds יָהּ into "Hallelujah" (Psalm 104:35); link it into that group
   (rule 8).

## Connectives and folded words

6. **An opening And, Then, So, Now or But belongs to the ו word that carries
   it.** This is usually the waw-consecutive verb: וַיְהִי → "Now … came" (Jonah
   1:1), וַיֹּאמֶר → "Then … said" (Genesis 1:29). The table puts the connective on
   the English subject ("Then God"). The builder moves each connective to the
   nearest ו word before it in the same clause (rule 15), with nothing between
   them in the English, and marks the groups it changed `+connective`. Every
   case, moved or skipped, is in [ot-bsb-connectives.tsv](ot-bsb-connectives.tsv).
   Reviewers settle the skipped cases by rule 15. A connective the Hebrew does
   not carry (asyndeton, a supplied "and" in a list) gets `t`.
7. **The object marker את.** An untranslated את gets `s` ("The object marker
   has no English counterpart."). A suffixed את keeps its pronoun (אֹתָם →
   "them", אֹתוֹ → "him"). וְאֵת keeps "and". If את carries a clause word with no
   ו of its own (Genesis 1:21 אֶת־ → "So"), the clause word goes to the ו word
   (rule 6).
8. **Folded words.** The table marks a word whose sense sits in a
   neighbouring phrase with ". . ." or "vvv". Link it into that phrase's group
   when the carrier is clear. Examples:
   - numbers: עֶשְׂרִים אֶלֶף → "20,000";
   - a negative with its verb: לֹא הֵמִיתוּ → "They had not killed";
   - repeated words: בֵּין … וּבֵין → "from" (Genesis 1:4; a review now
     follows rule 46), and an infinitive absolute with its finite verb;
   - names in two words: בֵּית־חוֹרֹן → "Beth-horon".

   The builder linked the plain cases (marked `+folded`). Decide the rest; if
   the carrier is unclear, use `s`. Genesis 3:20 וַיִּקְרָא + שֵׁם → "named" is
   such a case: the carrier is two words away.
9. **Rows marked "-"** are untranslated. Don't link them; use `s` with a short
   reason. They are mostly את (9,178 rows) and אֲשֶׁר (2,130 rows).

## Texts and witnesses

10. **Aramaic** follows the same rules. Aramaic words keep their own OSHB lemmas,
    and Word Study shows them as Aramaic. The Aramaic passages are Daniel
    2:4b–7:28, Ezra 4:8–6:18 and 7:12–26, Jeremiah 10:11 and two words of
    Genesis 31:47. In mixed verses (Daniel 2:4) each word keeps its own language.
11. **Qere.** The installed text prints the written form (ketiv) and lists the
    qere separately. A written form may link to the BSB rendering of its qere,
    with a note naming both, for example: "Written הוצא; read הַיְצֵא, which BSB
    renders." Where a word is read but not written, the English gets `t`. Where
    a word is written but not read (Ruth 3:12 אם), the Hebrew gets `s`.
12. **Variant places.** Where the BSB prints another witness's reading
    (`followedBy` includes BSB in `hebrew-variants.json`, whichever reading is
    preferred), the Masoretic words stay unlinked:
    - the Hebrew gets `s` naming the place id;
    - the English gets `t` naming the witness ("BSB follows the Septuagint here");
    - for an addition, the anchor word and a neighbour whose phrase carries the
      bracketed addition stay unlinked too;
    - never invent a link.

    The manifest lists the 293 places.
13. **Psalm titles** are not linked while the installed BSB verse 1 has no title.

## Decisions from the Jonah and Ruth pilot (2026-12-08)

The pilot reviews found the table's own placement habits wrong often enough
that these are settled for every chapter. "Plainly wrong" (rule 3) includes
English that renders another word's prefix, suffix or ו.

14. **Supplied English is `t`, as in the New Testament (README rule 7).**
    - A copula the Hebrew lacks ("is", "are", "it is", "that is").
    - A name or subject the Hebrew gives only by a verb ending: "replied Jonah"
      (Jonah 1:9) and "Naomi heard" where the Hebrew has only the verb. A name the
      Hebrew prints links to it.
    - Words the table itself brackets ([to Him], [His]).
    - A connective with no ו or conjunction behind it (Ruth 1:16 "or").
15. **Every English rendering of a ו belongs to the ו word of its own clause.**
    This is not only an opening And/Then/So/Now/But: also "however",
    "nevertheless", "furthermore", "when", "at this", "after", "one day",
    "meanwhile", "so that", and a clause-initial "and" on a subject ("and she").
    Pair each with the ו word of the same clause. If the clause has no ו word,
    the English is `t`.
16. **A prefix's or suffix's English stays with the word that carries it,** even
    where the table puts it on the next word in English order:
    - prefixes: ב "in/when/as", כ "as/like", ל "to/for", מ "from/than", and the
      article ה "the";
    - pronoun suffixes: "her" in "her two sons" goes with the suffixed noun (Ruth
      1:3), not with the number; "his/their/my" likewise.
    This differs from rule 4. Construct "of" is not a prefix, and it stays on the
    second noun.
17. **A wish's "May" belongs to the wish (jussive) verb**, not to "the LORD" or
    the subject (Ruth 1:8, 1:9, 2:12).
18. **Words that work as one unit are joined into one group** (README rule 3):
    - אֶל־אֲשֶׁר "wherever" (Ruth 1:16), עַד אֲשֶׁר "until";
    - two-word names, such as בֵּית לֶחֶם "Bethlehem". A preposition prefix in front
      of them ("from Bethlehem") stays on the word that carries the prefix.
19. **Untranslated or empty rows ("-" and "[]") whose English the table put on a
    neighbour** are linked by meaning (Ruth 1:4 לָהֶם "their", 2:21 לִי "my").
    Consistency of meaning wins over the table's row code. The same construction
    is linked the same way within a book (Jonah 1:9 and 1:12 וַיֹּאמֶר אֲלֵיהֶם).
20. **Folded words: a clear carrier is the adjacent word.**
    - If the folded word has English of its own inside its neighbour's phrase
      ("secretly", "tonight", "today"), split that English out to it.
    - Otherwise join it to the neighbour's group.
    - A carrier further away (Genesis 3:20 וַיִּקְרָא + שֵׁם → "named") may be
      joined only when no other word could carry it; otherwise use `s`.
21. **Where the installed BSB wording differs from the table, link by meaning**
    (Jonah 1:15 "At this, they picked up"; Ruth 1:13, 1:19, 3:15).
22. **Variant places: also check the neighbouring words** for English that
    renders the variant reading (Ruth 4:4 "But if you"). It gets `t` with the
    witness.
23. **Qere read but not written, with no English in the BSB** (Ruth 3:5, 3:17
    אֵלַי): there is nothing to mark. Say so in the chapter note.
24. **Bracketed English that renders a printed Hebrew word or suffix stays
    linked by meaning** (Ruth 3:16 "[Boaz]" for הָאִישׁ, Jonah 3:10 "[He]" for
    הָאֱלֹהִים). Rule 14's bracket bullet covers only brackets with no Hebrew
    behind them.
25. **Commands.** A negative command's "Let no …" or "do not" stays on אַל or לֹא
    (Jonah 3:7). A positive "let us" or "let him" goes on the verb (Jonah 1:14).
26. **The "is" of an English progressive** ("is winnowing", Ruth 3:2) is part of
    the participle's rendering, not a supplied copula.
27. **A supplied object** that the Hebrew has neither as a word nor as a suffix
    ("told her", Ruth 3:15; "redeem you", Ruth 3:13) is English-only (`t`), as
    in the New Testament (README rule 7). The pilot chapters still link a few of
    these; a later sweep fixes them.

## Decisions from the first wave (2026-12-08)

Settled after the first reviews of Nahum, Zephaniah, Habakkuk and Joel, so
every reviewer handles these the same way.

28. **A supplied possessive is `t`.** An English "my/your/his/her/their" with
    no pronoun suffix behind it in the Hebrew is English-only ("Your eyes",
    Habakkuk 1:13, where עֵינַיִם has no suffix; "her strength", Nahum 3:9,
    where עָצְמָה has no mappiq). A suffix rendered as a possessive stays with
    its word (rule 16).
29. **Participles.** A subject pronoun the English puts before a participle
    ("He rebukes") stays with the participle when the Hebrew prints no pronoun
    of its own (as rule 2). The "am/is/are" of a progressive or passive goes
    with the participle (rule 26), even where the table brackets it; a
    bracketed pronoun with no Hebrew is `t` (Habakkuk 1:5 "[I am]" before
    פֹּעֵל: "I" `t`, "am" with the participle). Before an adjective or a noun
    the copula is `t` (rule 14: "are red", "is severe").
30. **הִנְנִי and similar.** "Behold" and "I" go on הִנְנִי (its suffix). "am"
    goes with a following participle ("Behold, I am raising up", Habakkuk 1:6)
    and is `t` where none follows ("Behold, I am against you", Nahum 2:13).
31. **Auxiliaries with a negative.** "will/does/has/would" go to the verb they
    belong to; the negative keeps "not/no" (as the New Testament's do-support).
    The table's "Will not", "Has not" on הֲלוֹא stay, because the question word
    carries them.
32. **Words the BSB states again.** A word the Hebrew states once and the BSB
    repeats in a parallel line ("Why", Habakkuk 1:3 and 1:13; "though", 3:17)
    links back to that word (README rule 7, words understood again), not to
    the next noun.
33. **A subject pronoun before an adjective or noun.** In a clause with no
    verb, an English subject pronoun with no Hebrew pronoun behind it is
    supplied, like the copula after it: `t` ("they are allied", Nahum 1:12;
    "She is emptied", Nahum 2:10; "He is mighty", Zephaniah 3:17). Before a
    participle, rule 29 applies.
34. **Supplied verbs and nouns are `t`**, like copulas and objects (rules 14,
    27): "it amounted" in "it amounted to little" (Haggai 1:9, for לִמְעָט),
    "it called for" (Malachi 2:5, for the noun מוֹרָא), and "day" in a date
    where the Hebrew has no יוֹם (Haggai 2:1).
35. **הוּא, הִיא, הֵמָּה in a clause with no verb.** Where the BSB renders the
    pronoun only as "is/are", it links to that copula (Malachi 1:7, 1:12;
    Zephaniah 2:12; Lamentations 1:18). Where the BSB renders it as a pronoun
    ("he is", Malachi 2:7), it keeps the pronoun and the copula is `t`.

## Decisions from the second wave (2026-12-08)

36. **A noun the BSB writes for a Hebrew pronoun or suffix.** A common noun
    that names the referent renders the pronoun: it links to the pronoun, or to
    the word that carries the suffix, with a note ("in the city" for בְּתוֹכָהּ
    "in her midst", Amos 3:9; "the craftsmen" for אֵלֶּה, Zechariah 1:21), bracketed
    or not (rule 24). A proper name is `t`, as in the New Testament (README
    rule 7): "Moab" for the suffix of מִקִּרְבָּהּ (Amos 2:3), "God's" for a
    suffix (Lamentations 3:1). The reverse, a printed noun the BSB renders as a
    pronoun or a name, stays linked (Ruth 3:16 "[Boaz]" for הָאִישׁ). A
    possessive in such a noun with no suffix behind it is still `t` (rule
    28): "My people" for עֲלֵיהֶם, Zechariah 9:8, links "people" only.
37. **A copula in a question with הֲלוֹא and no verb** is `t` (rule 14), and
    הֲלוֹא keeps "not" ("Is it not", Micah 1:5; "Are you not", Amos 9:7). Rule
    31's "Will not", "Has not" on הֲלוֹא apply only where the clause has a
    verb.
38. **The BSB follows the written form.** Where the BSB renders the ketiv
    against the qere, the written form links to that rendering, with a note
    naming both (Ecclesiastes 4:8 עיניו, Zechariah 11:2 הבצור), the converse
    of rule 11.
39. **A place name in its English form.** Where the BSB's name for a place
    includes a common noun the Hebrew name lacks ("Mount Carmel" for
    הַכַּרְמֶל, Song of Solomon 7:5), the whole English name links to the
    Hebrew name (README rule 8). A noun the BSB supplies outside a name stays
    `t` (rule 34).
40. **A noun object with the verb.** Where the noun is part of the English for
    the verb's own meaning (קִטֵּר "burn incense", יָלַד "bear children"), it
    stays with the verb. Where the BSB supplies the object from the context
    ("hire allies", Hosea 8:10; "stoke the fire", 7:4), it is `t` (rule 27).
41. **A preposition that belongs to the English verb** ("brings joy to",
    "listen to", "lie in wait for"), with no ב, ל, כ, מ or preposition word
    behind it, goes with the verb, not with the noun after it. Where a prefix
    or a preposition word carries it, it stays on that word (rule 1). Chapters
    registered before this rule may still have the table's placement.
42. **A word the Hebrew repeats and the BSB states once** (each item of a list,
    the second of two parallel words): the first Hebrew occurrence takes the
    English and the repeats are `s` (Zechariah 12:12–14 לְבָד; Ecclesiastes
    3:14). Joining the repeats across other words into one group is not
    allowed (rule 20). The reverse, an English word stated again, is rule 32.
    A doubled word side by side that forms one expression is a construction,
    not a repeat: it is joined (rule 18): אִישׁ־אֶחָד אִישׁ־אֶחָד "each"
    (Joshua 3:12), מִזֶּה וּמִזֶּה "on both sides" (Joshua 8:33).
43. **The BSB reads the same consonants another way**, with no variant place
    recorded: other vowels or another word division (Micah 6:10 הַאִשׁ read as
    "Can I forget"; Proverbs 30:1
    לְאִיתִיאֵל read as "I am weary, O God"). The word links to the BSB's
    rendering, with a note naming the reading it follows, as rules 11 and 38
    do for qere and ketiv. Where the BSB follows different consonants or
    another witness (Hosea 10:12 "the fruit", from the Septuagint), the Hebrew
    is `s` and the English `t`, naming the witness. Each such place is listed
    in `ot-bsb-unrecorded-readings.tsv` for the variant layer.

## Decisions from the fourth wave (Genesis, 2026-12-08)

44. **A name the BSB prints for a Hebrew pronoun written as its own word**,
    an independent pronoun (הוּא, הִיא) or a suffixed object marker (אֹתוֹ,
    אֹתָהּ), links to that word with a note, as in the New Testament (README
    rule 7): "Rahab" for הִיא (Joshua 2:6), "Ehud" for הוּא (Judges 3:24). A
    name for a suffix on a noun, verb or preposition stays `t` (rule 36), and
    so does a name the BSB takes from a verb ending (rule 14).
45. **Ages and counts with a repeated unit** ("930 years" for תְּשַׁע מֵאוֹת
    שָׁנָה וּשְׁלֹשִׁים שָׁנָה): the number words join into one group across the
    units, since nothing else carries them (rules 8, 20); the first unit word
    takes "years", and the repeated unit words are `s` (rule 42). "old" and
    "the age of" with no Hebrew behind them are `t`.
46. **בֵּין … וּבֵין** ("from", "between … and"): the first בֵּין takes the
    English, and וּבֵין is `s` unless the BSB gives it English of its own, such
    as "and" (rule 42). This replaces the builder's join in rule 8's example.
47. **"Named" for קָרָא with שֵׁם.** Where the BSB renders "call the name" by
    one English verb ("named", "was called"), the verb קָרָא takes it (rule 2).
    A שֵׁם with no English of its own joins the verb's group when it stands
    right after the verb (Genesis 19:22, 26:20); with other words between, it
    is `s` with a note that its sense is in "named" (Genesis 3:20, 22:14,
    41:51). A suffix the BSB renders ("named him") keeps its pronoun, and
    where the BSB prints "name" or "named" for a verbless שֵׁם clause ("one was
    named Peleg", Genesis 10:25), שֵׁם takes it.
48. **"the whole" (or "the entire") for כָּל before a noun with the article**
    (כָּל־הָאָרֶץ "the whole earth", Genesis 11:1) stays on כָּל: the English article belongs to
    "whole", and the noun's ה has no English of its own (rule 16 does not
    move it).
49. **A distant folded word (rule 20) after rule 47.** Join a word to a
    carrier further away only where the English renders the two together and
    neither alone: וַיִּשָּׂא … קֹלוֹ "aloud" (Genesis 27:38), מַיִם across הָיָה
    in "floodwaters" (7:6). Where the verb's English already renders it and
    the far word only adds what English leaves unsaid, the far word is `s`
    with a note: שֵׁם with "named" (rule 47), a cognate noun (פָּרֶץ with
    "broken out", 38:29), מֵעָלֶיהָ with "removed" (38:14).
    The body part in "lifted up his eyes" and "put out his hand" is such a
    word: "looked up" and "reached out" are the verb's English, so עֵינָיו and
    יָדוֹ further away are `s` (Genesis 13:10, 19:10, 22:4).
50. **A participle the BSB renders as a noun or an adjective** ("is ruler",
    Genesis 45:26; "is ill", 48:1) is linked like that noun or adjective, and
    the copula before it is `t` (rules 14, 29), as in Proverbs.

## Decisions from the Psalms reviews (2026-12-09)

51. **A negative wish or command** with אַל, לֹא, בַּל or פֶּן ("Let me never be put
    to shame", "May they not …", "do not let"): the "Let/May" goes with the
    negative, as rule 25 says, and so does "not" or "never" (rule 49 where
    "never" joins לְעוֹלָם). The subject pronoun goes with the verb (rule 2).
    A positive wish keeps "May/let" on the verb (rule 17). The builder's wish
    repair moved "Let/May" onto the verb in negative wishes too; reviews move
    it back.
52. **"Blessed be" / "Cursed be"**: the "be" goes with the passive participle
    בָּרוּךְ or אָרוּר (rule 29), as in Genesis 9:25–26 and Psalm 28:6. It is
    not a supplied copula.
53. **"His loving devotion endures forever"** (כִּי לְעוֹלָם חַסְדּוֹ, Psalms
    106:1, 107:1, 118, 136): חַסְדּוֹ is "His loving devotion", לְעוֹלָם
    "forever", and the supplied "endures" is `t` (rule 34). כִּי takes "for"
    where the BSB prints it and is otherwise `s`. In "for He is good",
    טוֹב is "good" and "He is" is `t` (rule 33). Link the formula the same
    way every time it comes.
54. **A "with" or "by" that makes a bare Hebrew noun into an instrument or
    manner phrase** ("with valor", Psalms 60:12, 118:15; "with a lie",
    119:78) stays on that noun. Rule 41 moves only a preposition that the
    English verb itself takes ("clothe with", "delight in", "listen to").
    Chapters reviewed before this rule may still put an instrumental "with"
    on the verb.

## Decisions from Codex's spot-check (2026-12-09)

55. **Where an English preposition with no Hebrew preposition behind it
    goes** (rules 4, 41, 54 together):
    - **With the verb:** a motion verb's destination ("came to Bethlehem"); a
      locative "in/on/at" before a bare noun ("dwell in Meshech", "roll in the
      dust"); a preposition the English verb needs for a Hebrew direct object
      ("listen to", "have compassion on", "punish … for", "fill/clothe/anoint
      with").
    - **On the noun:**
      - a construct relation ("dressed in sackcloth", "who had come to the
        gate", rule 4);
      - an instrument or manner phrase ("with valor", rule 54);
      - a passive agent "by X", where X is the Hebrew subject the BSB
        recasts;
      - a source "from" built on a bare noun ("restore … from captivity");
      - a result phrase ("smashed to pieces").
    Chapters registered before this rule may still differ.
56. **"must", "may", "shall" or "can" in a prohibition** ("you must not eat",
    "no one may enter", "it may not be sold") goes with the verb, and the
    negative keeps "not", "no" or "never" (rule 31; Genesis 2:17, 3:3, 9:4).
    A purpose clause with פֶּן ("so that you do not forget") does the same
    with "do". Only "do not" in a command (rule 25) and the "Let/May" that
    opens a wish or a jussive command (rule 51) stay on the negative.
57. **An adjacent word the English verb absorbs** joins that verb's group
    (rule 20): בְּקוֹל with "obey", אַחֲרֵי with "follow", עֵינַיִם with "look",
    מְאֹד with "terrified", יָמִים with "live long", בָּאֵשׁ with "burn up".
    `s` with a note is only for a carrier further away (rule 49). A verb
    whose English includes the direction absorbs its אֶל ("Tell", "Approach",
    "reach"); an addressee the BSB simply leaves out after "said" or
    "replied" (וַיֹּאמֶר אֵלָיו "he said") is not absorbed and stays `s`.
58. **Set phrases with a number or with בְּנֵי.** "The two" or "the three"
    before a counted noun goes on the number, as "the whole" goes on כָּל
    (rule 48). בְּנֵי joins יִשְׂרָאֵל (and other peoples' names) when the BSB
    writes "Israel", "the Israelites" or "of Israel" without "sons".
59. **Construct names are split** (rule 4): אֹהֶל מוֹעֵד is "the Tent" + "of
    Meeting", הַר סִינַי "Mount" + "Sinai", מִדְבַּר סִינַי "the Wilderness" +
    "of Sinai", as in the registered Exodus and Joshua chapters. Join the
    words only where the BSB prints one word for both.
60. **The directional ending ־ָה** (אַרְצָה, הָרָמָתָה, נֹבֶה) is Hebrew for
    "to/toward", so its English stays on that word, like any suffix (rules 1,
    16): "to Ramah" on הָרָמָתָה. Rule 55 is only for English prepositions with
    no Hebrew behind them.
61. **The regnal formula** ("Jotham son of Uzziah became king of Judah",
    מָלַךְ … מֶלֶךְ יְהוּדָה): "became" goes on מָלַךְ, "king" on the noun
    מֶלֶךְ and "of Judah" on יְהוּדָה, so each word keeps its own English.
    Where no מֶלֶךְ follows, "became king" or "reigned" goes on מָלַךְ alone.
62. **One English word that fuses a negative** ("cannot", "won't", "didn't",
    "haven't") goes on the Hebrew negative, and the verb takes the rest of the
    English ("cannot be rebuilt": "cannot" on לֹא, "be rebuilt" on the verb;
    Amos 5:21, Ecclesiastes 3:11). A negative and its verb are not joined into
    one group just to keep such a word whole. A word that is negative in
    itself ("unable", "refused", "powerless", "nothing") is different: when
    the verb or noun has no English left, it stays joined with the negative
    (Genesis 13:6, 45:3).
63. **A vocative "O"** ("O LORD", "O Jacob", "O heavens") goes with the
    vocative word, as README rule 8 says and as every registered chapter
    links it (606 times). It is never `t`. A supplied "you" before a
    vocative noun ("you islands") goes with it too.
