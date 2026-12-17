# Spot-check: SYNO-W (Russian Synodal), reviewer syno-1

- **Translation:** SYNO-W, ref `origin/codex/syno-w-ot-drafts`
- **Chapters checked:** Genesis 1, 31, 49; Exodus 8, 20; Leviticus 6, 14; Numbers 12, 16; Deuteronomy 12, 32 (11 chapters)
- **Verses checked:** 414 canonical rows, every verse read (this includes the duplicate rows Lev 14:30 and Num 12:9)
- **Problems found:** 17 in total. 15 are link or note problems and 2 come from the upstream canonical map (Lev 14, Num 12).
- **Problems per 100 verses:** 4.1 in total, or 3.6 for link and note problems alone. Most of them are minor.

## Problems

```
Book c:v | Hebrew | target | what is wrong | fix
Genesis 49:10 | שילה | Примиритель | Missed link. The Russian renders the Masoretic word itself as an interpretation ("Peacemaker", from שלה/שלום "be at rest"). It does not follow the registered Greek (τὰ ἀποκείμενα αὐτῷ) or the Samaritan reading, yet both sides are gaps and the note says only "remains open" | Link שילה = Примиритель with a note: "Written שילה, read שִׁילֹה; Russian interprets it as Примиритель" (README-ot rules 11/43)
Genesis 49:21 | אַיָּלָה שְׁלֻחָה … אִמְרֵי | теревинф рослый … ветви | Missed links. The Russian reads the same consonants another way: אֵלָה "terebinth", שְׁלֻחָה "spreading", אִמְרֵי as "tops/branches". These are not gaps without a counterpart | Link each word to its Russian with a note naming the reading (rule 43), and list the place as an unrecorded reading
Genesis 31:40 | הָיִיתִי | я | The note "without the narrative state I was" is inaccurate. "я" renders the first-person verb הָיִיתִי, but "я" is marked t as "adds explicit subject" | Link הָיִיתִי = я (or join הָיִיתִי + אֲכָלַנִי = я томился)
Deuteronomy 32:27 | אָגוּר | отложил это | The Russian free rendering occupies the slot of "I dreaded", but both sides are left as gaps whose notes describe each other | Link אָגוּר = отложил это with a note on the free rendering
Deuteronomy 32:10 | יְלֵל | печальной | Same pattern: "печальной" freely renders the "howling" waste. The TR note even says "in place of the image of howling" | Link יְלֵל = печальной with a note
Genesis 31:16 | ה֖וּא | есть | The pronoun is used as the copula ("есть наше"). It is a gap, and есть is t "supplies a copula". Elsewhere SYNO-W links the same construction (Deut 12:23 הוּא = есть, 29 verses in total) | Link הוּא = есть
Genesis 31:34 | בְּכַ֥ר | под | "под" renders the ב of בְּכַר (freely "under"). The t note says the Hebrew preposition "does not give that relation", which contradicts its own group note | Add под to the בְּכַר group
Genesis 31:37 | כֵּלַ֗י | у меня | "у меня" renders the first-person suffix of כֵּלַי ("my things") but is a t gap. Only "в доме моем" is a real plus | Link у меня with כֵּלַי, keep в доме моем as t
Exodus 8:3 | וּבַחֲדַ֥ר מִשְׁכָּבְךָ֖ | в спальню твою | "спальню" (bedchamber) renders both nouns of the construct, yet מִשְׁכָּבְךָ is linked only to "твою" | Join both words into one group = "и в спальню твою"
Numbers 12:3 | וְהָאִ֥ישׁ | же был человек | The copula "был" is grouped into the noun. In this translation supplied copulas are normally t (Gen 31:1, 2, 5, 38) | Make был t
Genesis 49:12 | עֵינַ֖יִם / שִׁנַּ֖יִם | очи его / зубы его | A supplied possessive is grouped with nouns that have no suffix. Elsewhere SYNO-W makes supplied possessives t (Exod 8:13 "их") | Make его t in both places
Genesis 31:44 | (none) | При сем Иаков сказал ему: вот, с нами нет никого; смотри, Бог свидетель между мною и тобою | A 17-word Septuagint plus whose note does not name the witness | The reason should say Swete/Greek 31:44 has this response
Genesis 31:46 | (none) | и пили; И сказал ему Лаван: холм сей свидетель … | Septuagint pluses (καὶ ἔπιον; Laban's early statement) whose notes do not name the witness | Name Swete/Greek
Genesis 31:9, 10, 12, 13, 22, 35, 48, 54 | (none) | весь; и овны … на коз и овец; явившийся тебе / и Я буду с тобою; Арамеянину; Лаван … во всем шатре; и памятник, который я поставил; и пили | The same pattern across the chapter: Greek pluses are explained as "Russian adds/repeats" without naming the witness. Gen 1, Exod 8/20 and Deut 32 name Swete consistently | Add the witness to these reasons (one consistency pass on Genesis 31)
Genesis 1:2, 1:20, 1:29 | עַל־פְּנֵי | над / по / на | פְּנֵי is a gap ("implicit in над"). The same compound preposition is grouped עַל־ … פְּנֵי = one preposition in 83 verses (Num 12:3, Gen 49:30, Lev 6:14, Lev 14:7, Deut 32:49) | Group עַל־ … פְּנֵי consistently (rule 18). Corpus-wide, 21 such gaps
Leviticus 14:30–56 | (all) | (all) | Upstream numbering bug. The canonical→native map sends canonical 14:30 to native 14:29, so 14:30 shows 14:29 again, and 14:31–56 each show the Russian of the previous verse. Native 14:30 is the Russian of Hebrew 14:30. The real merge is native 14:55 = Hebrew 14:55+56. Codex's anchored links are right by meaning, but readers see the Russian one verse off for 27 rows and a duplicate verse | Fix the map (identity 1–54; canonical 55 and 56 → native 55; 57 → 56), rebuild canonical SYNO-W, then recompile these rows (the link content carries over)
Numbers 12:9–16 | (all) | (all) | The same map bug. Canonical 12:9 → native 12:8 (duplicate) and 12:10–15 are shifted, although native 12:9–15 = Hebrew 12:9–15 and only Hebrew 12:16 = native 13:1 | Map canonical 1–15 → native 1–15 and 16 → native 13:1, then recompile
```

Judgment calls that I did not count:
- **Exod 8:24 (exod-8-24):** the Russian "и на всю землю Египетскую: погибала земля" renders the four MT words one for one. The difference from the Greek is only clause division, with no "и" before погибала. The gap follows the registry mechanically. Linking these words with a note would also be defensible.
- **Gen 49:26 הוֹרַי:** the Russian (and BSB) follow the Greek "ancient mountains". Codex handled it correctly as a witness gap, but the registry has no place for it, so it should be added.

## Why Leviticus 14 and Numbers 12 show many unlinked Hebrew words

There are two causes, and neither is a linking failure.

1. **The canonical→native map has an off-by-one bug.** SYNO-W's canonical text is projected from the native Synodal through `public/data/versification/SYNO-W.canonical-to-native.json`. This is the "Legacy OT conversion" in the validation report. In chapters where the canonical chapter has one verse more than the native one, the projection duplicates a verse in the middle of the chapter and shifts the second half. The right result is an identity mapping with the extra verse taken at the real merge point. Codex treated the duplicates as "installed" facts:
   - It made the duplicate row a full target gap.
   - It anchored the following rows (`sourceReference` + `sourceAnchors`) to the correct physical Hebrew verse.
   - It documented the pattern in `status.md`, but did not flag it as a data bug.

   I verified the same pattern (native verse N = Hebrew verse N at the duplicate point) in 7 chapters:
   - Leviticus 14:30
   - Numbers 12:9
   - Numbers 29:21
   - 1 Samuel 23:16
   - Song of Solomon 6:8
   - Isaiah 3:14
   - Jonah 1:10

   These chapters contain about 90 canonical rows that display the wrong Russian verse (7 duplicates + 83 shifted rows). Corpus-wide there are 23 `sourceAbsent` rows (9 are exact repeats of the previous row) and 209 shifted rows in 17 chapters. Some of the shifted rows are genuine versification differences (Daniel 3, Job 39, Proverbs 4, Hosea 13), but Joshua 5:15 and Ecclesiastes 4:16 are also end-of-chapter duplicates.

   | Chapter | Unlinked by stats.py | Unlinked by physical verse |
   |---|---|---|
   | Leviticus 14 | 46.3% | 6.4% (mostly bare את) |
   | Numbers 12 | 46.6% | 3.6% |
   | Corpus median | 3.9% | 3.8% |

   With anchors counted, none of the 14 chapters at the top of the stats.py list is an outlier. The new top of the list is Exodus 40 at 13%.

## Systematic patterns (corpus-wide, via `scripts/patterns.py` and `scripts/shift_scan.py` in my folder)

1. **The canonical map off-by-one** (above). It affects 7 verified chapters and about 90 rows of misnumbered Russian. This is the only high-impact pattern, and it is a text or projection bug, not a linking bug. Examples: Lev 14:30–56, Num 12:9–15, Jonah 1:10–16.
2. **Witness-place gaps where the Russian follows no registered witness: 32 verses.** The Hebrew is left unlinked with a place id, but the Russian renders the Masoretic word differently or interpretively. Some are legitimate omissions (Num 16:1 num-16-1b); others are missed links like Gen 49:10. Examples: Gen 49:10 gen-49-10, 1 Sam 13:1 1sam-13-1, 1 Kgs 12:2 1kgs-12-2. Each needs a quick look.
3. **Greek pluses explained without naming the witness.** There are 181 target gaps of 4 or more words whose reason names no witness. Many are genuine Russian expansions, but in my chapters most of the Genesis 31 ones are Septuagint pluses (31:10, 12, 13, 44, 46, 48). Attribution is consistent in Gen 1, Exod 8/20 and Deut 32, so this looks chapter- or author-dependent.
4. **Free renderings left as two cross-referencing gaps** (one Hebrew gap and one Russian gap whose notes describe each other): Gen 31:40, 49:21, Deut 32:10, 32:27. A heuristic search finds 213 verses with that note shape corpus-wide, so it is too noisy to count. The pattern is real but small.
5. **עַל/אֶל + פְּנֵי handling is inconsistent:** grouped 83 times, פְּנֵי linked separately 46 times, פְּנֵי left as a gap 21 times. Examples: Gen 1:2, 1:20, 1:29.

Variant places were handled correctly in all 11 chapters:
- gen-31-53a/b
- gen-49-4
- exod-8-3, exod-8-23
- exod-20-18
- lev-14-31
- num-16-1a/b, num-16-5
- deut-12-26
- deut-32-8, 13, 15, 19, 31, 35a/b, 43a–d, 44

Qere notes are present where they matter (Gen 49:11, Num 12:3, Num 16:11).

## Verdict

Codex's SYNO-W links in these 11 chapters are careful and accurate. Hebrew-side conventions (object marker, prefixes, suffixes, construct chains, folded infinitive absolutes), witness places and cross-verse anchoring are applied consistently. Real link errors are rare and minor, about 3.6 per 100 verses, and the largest are the missed links at Gen 49:10 and 49:21.

The link layer is good enough to publish as "reviewed" after spot fixes:
- the 15 items above;
- a quick pass over the 32 witness-gap places where the Russian follows no registered witness;
- a pass naming the witness in Genesis 31's Greek-plus notes.

It should not ship as is for the 7 chapters with the canonical-map bug. That is not a linking error, but readers see the Russian one verse off (and a verbatim duplicate verse) in about 90 rows. Fix the SYNO-W canonical→native map and recompile those rows first. Also fix `stats.py` to count `sourceAnchors`, because it currently flags these chapters for the wrong reason.

