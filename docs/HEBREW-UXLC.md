# Hebrew base text: UXLC corrections on OSHB words

The Old Testament original text keeps the Open Scriptures Hebrew Bible (OSHB)
words, ids, lemmas and morphology from the pinned commit
`3d15126fb1ef74867fc1434be1942e837932691f` (WLC 4.20). Each word's written text
is corrected from the **Unicode/XML Leningrad Codex (UXLC) 2.6**, build 27.7
(tanach.us, 19 Oct 2026). UXLC continues the WLC transcription of the same
manuscript, the Leningrad Codex (1008/1009), and corrects it against images of
the manuscript. License and citation: `scripts/original-languages/UXLC-LICENSE.md`.

## What changed

| Change | Words |
|---|---|
| Accents (cantillation, meteg) | 4,535 |
| Vowel points | 364 |
| Maqqef added or removed | 62 |
| Vowels and maqqef | 16 |
| Consonants | 5 |
| **Total corrected words** | **4,982** of 305,507 |

The five consonant corrections: 2 Samuel 13:37 (written form עמיחור → עמיחוד),
2 Samuel 14:7 (וּנְמִתֵהוּ → וּנְמִיתֵהוּ), 2 Chronicles 27:4 (בִּירָנִיּוֹת →
בִּירָינִיּוֹת), Ezekiel 16:36 (בְּ → כְּ) and Amos 7:2 (לֶאֱכוֹל → לֶאֱכֹל).

**Generator fix.** The generator read only the text before a nested element in
a word, so the 11 words with large, small or suspended letters were truncated
(for example Judges 18:30 showed מְ for מְנַשֶּׁה, and Leviticus 11:42 showed גָּח for
גָּחוֹן). Words and qere readings now include their nested letters.

## Kept as OSHB has them

- Encoding conventions: combining grapheme joiner and zero-width joiner
  placement (951 + 87 words in UXLC), and no space before paseq.
- Punctuation that UXLC moves from a written word to its qere.
- 34 verses with two accent systems (the Decalogue in Exodus 20 and
  Deuteronomy 5): OSHB keeps one system and lists the other as alternatives.
- 19 verses whose word division differs (for example the one-word הַלְלוּיָהּ in
  UXLC against OSHB's two lemmatized words).
- Qere (read-aloud) readings are unchanged. Their 88 differences, including
  three qere/ketiv pairs UXLC added (Joshua 10:24, 1 Samuel 17:17, Daniel 5:10),
  are listed in the corrections file under `qereDifferences` for review.

## Data and reproduction

- `scripts/original-languages/hebrew-uxlc-corrections.json`: every correction
  (OSHB word id, reference, kind, OSHB text, UXLC text), the kept verses, the
  qere differences, the policy, and sha256 hashes of every source file.
- `scripts/buildHebrewUxlcCorrections.py` builds it from an unmodified pinned
  OSHB clone and the UXLC `Books` folder from `Tanach.xml.zip`.
- `scripts/generateHebrewOriginal.py` applies it by word id, checking each OSHB
  text before replacing it, and records the UXLC source in
  `public/data/original-languages/hebrew/index.json` and
  `hebrew-concordance.json` (`textCorrections`).

```bash
python3 scripts/buildHebrewUxlcCorrections.py --oshb /path/to/morphhb --uxlc /path/to/UXLC/Books
python3 scripts/generateHebrewOriginal.py --oshb /path/to/morphhb
```

The data keeps the source id `WLC-OSHB` and the OSHB revision, because the
reader uses them as keys. The reader's visible labels still say WLC; they must
change before this data is deployed (see Claude's status file).
