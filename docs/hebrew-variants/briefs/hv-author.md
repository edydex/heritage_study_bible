# Hebrew variant layer: author review of one pack

You are writing records for the Heritage Study Bible's Hebrew variant layer: places where a
modern translation prints, or footnotes, a reading from another ancient witness instead of the
Masoretic text (MT) of the Leningrad Codex. The witnesses are:

- **Q**: Dead Sea Scrolls (Hebrew manuscripts from Qumran and the Judean Desert);
- **G**: Septuagint (Old Greek), always recorded in Greek, never retroverted into Hebrew;
- **S**: Samaritan Pentateuch (Hebrew; Genesis–Deuteronomy only).

Your pack is `PACK_DIR/pack.md` (read all of it). Each verse section gives you everything you
may use: the BSB text with its footnotes, the five translations' verse text and witness footnotes
(ESV, NIV, NRSVUE, CSB, NET), the Hebrew words with OSHB word ids, Swete's Greek with neighbouring
verses, the Dead Sea Scroll transcriptions (Abegg) and, in the Pentateuch, the Samaritan text with
Florentin & Tal's differences. **Use only this data.** Do not use memory for any Hebrew, Greek or
translation wording, and do not browse.

Read `REPO/docs/hebrew-variants/PROPOSAL.md` (data format) and look at two finished records in
`REPO/scripts/original-languages/hebrew-variants-pilot.json` (ids `gen-4-8` and `isa-53-11`) before
you start. Write nothing in the repository.

## What counts

A record is a **place** (one contiguous span of Hebrew words, or an insertion point) where a Q, G
or S reading **differs in meaning** from the MT, and at least one of ESV, NIV, NRSVUE, CSB, NET or
BSB prints it or footnotes it. One verse may have several places; make one record per place.

Drop the verse (or the footnote) when the note is about:
- spelling only, or a different spelling of the same name;
- a conjecture (NRSVUE "Cn") or a reading only from Syriac, Vulgate, Targum or Hebrew manuscripts,
  with no Q, G or S reading behind it;
- the Greek translating the same Hebrew in its own way (an interpretation, not a different text).
  A different vocalization of the same consonants that changes the meaning **does** count (say so
  in `note`), as does a plus or minus in the witness;
- verse numbering, a cross-reference, or a New Testament quotation with no reading of its own.

Two rules settled in earlier packs:

- **Idiom is not evidence.** Count a translation as printing the variant only when its wording
  follows the other witness and would not come from a natural English rendering of the MT. If
  ordinary English for the MT gives the same words (Genesis 49:20 "Asher's food"), it counts as the
  MT. When unsure, count it as the MT and say so in `note`.
- **Names.** Keep a record when the witness has a different name: different consonants, not just
  vowel letters or a different transliteration (Iob/Jashub, Medanites/Midianites). Drop spellings of
  the same name (Puvah/Puah, Hushim/Hashum).

The pack headers' "printed by" lists are a script's guesses and are sometimes wrong. Records from
earlier packs are in `REPO/scripts/original-languages/hebrew-variants.json` (records with a
`review` field) if you want to see finished examples.

## Record fields (one JSON object per place)

```
{
  "id": "gen-4-8",                       // book-ch-v, add a/b for several places in a verse
  "ref": "Genesis 4:8",                  // the pack's English reference
  "hebrewRef": "Gen.4.8",                // only when the Hebrew numbering differs (pack header)
  "kind": "substitution | addition | omission",
  "wordIds": ["…"],                      // substitution/omission: contiguous ids from the pack list
  "afterWordId": "…",                    // addition only: the word the addition follows
  "beforeWordId": "…",                   // addition opening a verse: its first word
  "masoretic": {"gloss": "English gloss of the MT words"},   // the merge script fills the Hebrew
  "readings": [ { "witness": "Q|G|S", "sigla": "…", "text": "…", "gloss": "…",
                  "swete": "Genesis 4:8",        // G only: the Swete verse you copied from
                  "scroll": "4Q2",               // Q only: the scroll id exactly as in the pack
                  "lacks": true,                 // omission only: the witness lacks the words
                  "textNote": "…" } ],
  "followedBy":     [ {"translation": "NIV", "cites": "Sam, LXX, Syr, Vg"} ],
  "notedBy":        [ {"translation": "ESV", "cites": "Samaritan, Septuagint"} ],
  "neither":        [ {"translation": "…", "cites": "what it prints, in a few words"} ],
  "notMentionedBy": [ {"translation": "…"} ],
  "preferred": {"reading": "variant|masoretic", "witnesses": [{"witness": "G", "sigla": "LXX"}],
                "count": {"variantInText": 4, "masoreticInText": 1, "neither": 0, "of": 5,
                          "variantTranslations": ["NIV", "NRSVUE", "CSB", "NET"]}},
  "confidence": "verified | partly verified",
  "note": "one sentence"
}
```

Rules for each part:

- **wordIds** must be consecutive ids copied from the pack's Hebrew list. For an addition give
  `afterWordId` (and `beforeWordId` when the added words open the verse); `wordIds` is `[]`.
- **Q text**: copy the words from the scroll transcription with the brackets and damage marks
  removed (`[ושבעים]` → `ושבעים`). Give `scroll` exactly as the pack shows it. If the words you need
  are only inside brackets (reconstructed), the scroll does not witness the reading: do not add a Q
  reading from it, and mention it in `textNote` of another reading or in `note`. If a translation
  cites the scrolls but the pack has nothing preserved, add a Q reading with `"text": null` and say
  why in `textNote`. `sigla` is the conventional name if you know it with certainty, otherwise the
  scroll id (the merge step checks it).
- **G text**: copy the exact Greek words from the Swete verse you name in `swete`, without Swete's
  square brackets or ¶ signs. Swete prints mostly Codex Vaticanus (B), with Alexandrinus (A) where B
  is lacking; if Swete has the MT sense but a translation cites "some LXX manuscripts" or another
  Greek text, set `"text": null` and explain in `textNote`.
- **S text**: copy from the Samaritan text in the pack. If Florentin & Tal differ on these words,
  say so in `textNote`.
- **Translations**: for each of ESV, NIV, NRSVUE, CSB, NET decide from its **verse text** (not only
  the footnote) whether it prints the variant (`followedBy`), prints the MT and footnotes the variant
  (`notedBy`), prints something that is neither (`neither`), or prints the MT with no footnote
  (`notMentionedBy`). The script's classification of each footnote is a hint and can be wrong;
  NET's "tc" notes need reading. A translation may print a variant with no footnote: compare the
  verse texts. Add **BSB** the same way from its text and notes. `cites` gives the witnesses the
  footnote names, abbreviated as printed; never copy more than three words of any footnote.
- **preferred**: count only the five (not BSB). `variant` when 3 or more of the five print it;
  otherwise `masoretic` (omit `witnesses`).
- **confidence**: `verified` when every reading's wording was found in the pack data and every
  translation's handling is clear; otherwise `partly verified`, with the reason in `note`.

## Output

Write `PACK_DIR/author.json`: `{"records": [...], "dropped": [{"ref": "…", "reason": "…"}]}`, with
every pack verse either producing at least one record or appearing in `dropped`. Then write
`PACK_DIR/author-notes.md`: one line per verse with what you decided and anything uncertain. Keep
English plain. Report in your final message: counts of records, dropped verses, and the places you
were least sure of.

## More rules settled in packs 02–04 (apply them; the peer will)

- **Letters, not idiom.** A translation whose wording is built on a witness's letters counts as
  following that witness even with no note (Genesis 49:10 "he to whom it belongs", Joshua 19:29
  "Mahalab"). Wording that ordinary English, the context, an ellipsis or a pronoun's referent could
  give counts as the MT (Exodus 1:22, 3:19; Genesis 41:56).
- **No witness text, no record.** A different vocalization with no Q, G or S text in the data that
  actually reads it is dropped (Deuteronomy 28:22 "drought").
- **Names.** A different full consonant (nun, pe, dalet/resh) makes a different name: record it
  (Numbers 26:23 Puite/Punite, 26:39 Shupham). Differences only in vowel letters or weak letters
  (aleph, he, vav, yod) are spellings: drop them.
- **Drop** supplied or explicit words the Hebrew implies (Exodus 23:2, Judges 16:2), word-order
  changes with the same items (Judges 18:17), and pluses that repeat what the verse says.
- **Swete's apparatus.** Some Swete entries contain pasted apparatus scraps ("word ] reading Α").
  A G `text` comes only from Swete's main text; a reading found only in the apparatus has `text`
  null, with the scrap quoted in `textNote`.
- **Swete numbering** can run ahead or behind (Joshua 9:14 is Swete 9:20); check neighbouring
  verses and name the Swete verse you used.

## Pronoun rule (settled after pack 16; applies to every pack)

- **Same person** (number or referent made explicit: a collective "their" read as "his", "they"
  for a collective singular, a supplied subject): English can give it from the MT, so every
  translation printing it counts as the MT (`notedBy` if it has a footnote, `notMentionedBy` if not).
- **Change of person** (1st ↔ 2nd ↔ 3rd: "me" → "him", "them" → "us", "he" → "you"): the MT cannot
  give it, so it is the letters rule: every translation printing the other person counts as
  `followedBy`, with or without a note.
- **Voice recasts** (a passive turned active with a subject from the context) count as the MT.

## Omissions (settled in packs 20–25)

- A witness that **lacks a repeated clause** is recorded as an omission (`kind: omission`, `lacks:
  true`) when a translation prints the shorter text **with a note** (Isaiah 8:9b, Ezekiel 40:8).
  A translation that leaves out only a repetition **without a note** counts as English style (the MT).
- A translation that leaves out **content** (a name, a place, a measure, a clause that adds meaning)
  without a note, where a witness lacks the same words, counts as **following** the witness
  (Jeremiah 48:32b, Ezekiel 41:1).
- A translation that prints **both** the MT words and the witness's words counts as `neither`
  (Jeremiah 41:9).

## Commentary and quotation scrolls (1QpHab and others)

Some scrolls quote Scripture inside other works: the pesharim (1QpHab on Habakkuk; 4Q161–165 on
Isaiah; 4Q166–167 on Hosea; 4Q169 on Nahum; 4Q171 and 4Q173 on Psalms; 1Q14–16 on Micah, Zephaniah
and Psalms), the Florilegium (4Q174), the Testimonia (4Q175), 4Q176–177, the Genesis commentaries
(4Q252–254) and 11QMelchizedek (11Q13). They sit in the dataset's non-biblical part, labelled by
column/fragment and line, not by verse. Their lines are in
`HEBVAR/dss-nonbib-lines.txt`
("SCROLL frag F line L: words"); search it when a note cites one of them, or when packs show lines.
A Q reading from one gives `"scroll"` (e.g. "1QpHab", "4Q169") and `"scrollLines": ["F:L", ...]`
(the frag and line labels exactly as in that file, e.g. `["8:3"]` or `["f3_4iii:12"]`); copy the
words as for any scroll; only preserved letters count. A word preserved only in the commentary (not in
the quotation) may witness the reading when the commentary plainly repeats the quoted word; say so in
`textNote`.
