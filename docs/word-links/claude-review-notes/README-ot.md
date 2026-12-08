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
   the English subject ("Then God"), so the builder moves it where the verse
   has exactly one such opening and one ו word with no conjunction in its
   English. It also checks that nothing separates them in the English (no
   punctuation and no other conjunction). Groups it changed are marked
   `+connective`. Every case, moved or skipped, is in
   [ot-bsb-connectives.tsv](ot-bsb-connectives.tsv). In skipped verses, pair
   each opening with the ו word of its own clause. A connective the Hebrew does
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
   - repeated words: בֵּין … וּבֵין → "from" (Genesis 1:4), and an infinitive
     absolute with its finite verb;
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
