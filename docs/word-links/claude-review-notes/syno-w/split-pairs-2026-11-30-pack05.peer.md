# SYNO-W split-pair pack 05 (John 6 – Acts 9): independent peer review (Claude)

Method: all 48 verses of the author's edited pack were read against the Nestle 1904 Greek and the Russian text as displayed. I compared each verse with the original pack. For every changed verse I checked each new `g` link, rewritten reason and claimed TR word. For the 11 unchanged verses I checked each `s`/`t` pair the author left, and I read every other line for meaning.
TR claims were checked from memory against the printed TR (Stephanus/Scrivener, KJV wording), because the repository has no TR text. The John 11:32 claim was also checked against `public/data/original-languages/greek-concordance.json` `metadataCorrections`.
The peer pack was compiled with `pack.py apply` (real `fromtext`, 18 chapters): `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 of 48 (37 changed by the author, 11 unchanged) |
| Author changes accepted | 37 of 37 verses, with no link reversed or moved |
| Author link count confirmed (recounted from the packs) | 38 new `g` lines, 42 Greek tokens newly linked, 35 `t` lines removed net (37 removed; John 11:50 and Acts 5:9 each keep a shorter `t` line) |
| Peer changes | 1 verse (John 8:48): 1 new `g` line, 1 Greek token newly linked, 1 `t` line removed |
| Pack totals after peer | 37 verses changed (John 8:48 already had the author's reason fix), 39 new `g` lines, 43 Greek tokens newly linked, 36 `t` lines removed net |

## Changes made

- John 8:48 — s ἔχεις(16) + t в Тебе → g 16 = в Тебе — a split pair missed by the author and the scanner: δαιμόνιον ἔχεις "you have a demon" is rendered "бес в Тебе", the same possessive-to-locative recast linked in Luke 20:24 (ἔχει → на нем) and Luke 12:19 (ἔχεις → у тебя).

## Author decisions confirmed that were not obvious

- John 11:32 — g 11 = Его#1 is right. `metadataCorrections` has the entry (John 11:32, token 11: ADV αὐτοῦ "there" → P-GSM αὐτός). In ἔπεσεν αὐτοῦ πρὸς τοὺς πόδας the genitive pronoun is fronted before the prepositional phrase and owns the feet, as in Matt 8:8 μου ὑπὸ τὴν στέγην. The printed TR has the same fronted αὐτοῦ (εἰς τοὺς πόδας), so the old `t Его#1` reason, which said only TR had the possessive, was also wrong. The new `t туда` reason is now right: ὅπου → где, and туда is the Russian correlative of где with no Greek counterpart.
- Acts 5:9 — Τί ὅτι: g 5 = что (already linked) + g 6 = это is accepted. Russian "что это …?" is "what is this, that …?", so это points to the ὅτι clause. This is the same treatment as γέγονεν → это in John 14:22 (earlier pass). A grouped `g 5 6 = что это` would also be acceptable.
- Acts 5:9 — ἐπί → в is accepted. It is the door-relation preposition, and Russian в follows from входят, as with ἀπό → в after покайся (Acts 8:22).
- Acts 5:9 — πόδες(15) `s` + входят `t` stay as they are. The Greek clause is "the buriers' feet [are] at the door". Russian promotes the buriers to subject and supplies a verb of motion for the verbless predicate. So входят renders the idiom and the zero copula, not the noun "feet", and the two reasons now agree.
- Acts 5:9 — t сказал: TR "Ὁ δὲ Πέτρος εἶπε πρὸς αὐτήν" is correct (KJV "Then Peter said unto her").
- John 9:41 — logical νῦν → как is accepted. νῦν δέ "but as it is" after the unreal condition is turned into a causal clause; δέ → но carries the contrast, so как is the only word left for νῦν. (TR adds ἡ οὖν ἁμαρτία; Russian то#1 is the correlative of как and correctly stays `t`.)
- Acts 2:24 — ὠδῖνας → узы is accepted. No witness reads a "bonds" word: N1904 and TR both have ὠδῖνας, and D changes only the genitive. So узы can only be Synodal's interpretive rendering of ὠδῖνας, in the same slot as the object of λύσας. The Hebrew note is accurate: LXX Ps 17:5 / 114:3 ὠδῖνες θανάτου translate חֶבְלֵי־מָוֶת, which can mean "cords" or "pangs" of death.
- Acts 7:53 — διαταγάς → служении is accepted on the same grounds: there is no variant, and the word is in the same slot.
- John 6:34 — οὖν → На это is accepted. οὖν is the only candidate. πρός is carried by the dative Ему, and there is no ἀποκρίνομαι to claim the phrase (compare Luke 17:37 and 20:39, where На это went to ἀποκριθείς). TR John 8:48 Ἀπεκρίθησαν οὖν → "На это … отвечали и сказали" confirms that Synodal renders οὖν as "на это" when a separate answering verb is present.
- TR reasons checked and correct: John 7:33 им (αὐτοῖς), 8:48 На это (οὖν), 9:9 а (ἄλλοι δὲ ὅτι), 11:50 нам (ἡμῖν), 18:16 который был (ὃς ἦν), 19:14 и (ὥρα δὲ ὡσεὶ ἕκτη), Acts 2:33 ныне (νῦν), 5:16 в (εἰς Ἱερουσαλήμ), 5:41 (τοῦ ὀνόματος αὐτοῦ), 8:22 Богу (Θεοῦ), 9:37 Ее (αὐτήν).
- Unchanged verses: all 11 are correct as they stand: John 6:66, 8:12, 12:17, 15:5; Acts 1:16, 5:16, 8:27, 8:30, 9:32, 9:37 and 9:39. In John 12:17, что follows the ὅτι variant (D and others; TR has ὅτε), so it does not render ὅτε, and the reason rightly does not name TR.

## Follow-ups outside the pack (not edited)

- **Should be aligned in a later sweep: "На это" for οὖν in John.** The pre-pack registered text has the exact John 6:34 pattern (εἶπον/λέγει οὖν → "На это сказали") with `s` οὖν + `t На это` in John 2:20, 6:30, 7:6 and 8:57. They should become `g` οὖν = На это. John 6:30 is in the same chapter, four verses before 6:34. In John 2:18 and 5:19, Ἀπεκρίθη(σαν) οὖν stands before a single Russian speech verb. Link οὖν → На это there too, keeping the answering verb `s`, or group ἀπεκρίθη + οὖν, but decide once for both verses. John 8:41 has `t На это` where N1904 has no οὖν but TR reads Εἶπον οὖν αὐτῷ (KJV "Then said they"). Its reason should name TR οὖν, as John 8:48 now does.
- Related "На это" rows: Luke 10:30 ὑπολαβών and Luke 11:45 Ἀποκριθείς are still `s`, with `t На это`. Luke 17:37 and 20:39 (the earlier pass) link ἀποκριθείς → На это.
- The same idiom δαιμόνιον ἔχει(ς) → "бес в …" is still `s`/`t` in John 7:20, 8:52, Luke 7:33 and Matt 11:18. They should follow John 8:48. John 8:49 "во Мне беса нет" is related and should be reviewed together with them.
- John 6:30 also has s ποιεῖς + t дашь. This is the main verb of the question rendered by a different verb, which the earlier pass linked in similar cases (Luke 22:9 θέλεις → велишь).

## Uncertain (accepted, but a reasonable reviewer could choose differently)

- John 13:29 — t у in "у Иуды был ящик" could be folded into εἶχεν (`g 6 = у + был`), as Luke 3:11 did in the earlier pass. I left it because it is not an `s`+`t` pair, and the data has 132 `t у` lines of this kind.
- John 8:12 — αὐτοῖς is linked to им (with сказал), while "к народу" (the addressee of говорил = ἐλάλησεν) is `t`. Linking αὐτοῖς → к народу is also defensible. The pronoun-to-pronoun link is not wrong, so I did not change it.
- Acts 7:2 — πρὶν ἤ: ἤ stays `s`. Grouping `g 21 22 = прежде` (rule 3, units such as ἕως ἄν) would also be acceptable.
- Acts 8:39 — the existing `t Дух Святый …` reason says the long reading is "represented by Alexandrinus". The critical apparatus usually cites a corrector of A (A^c) with 323, 945, 1739 and others. This was not part of this pass and was left as it is.
