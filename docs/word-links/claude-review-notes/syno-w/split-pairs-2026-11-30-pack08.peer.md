# SYNO-W split-pair pack 08 (2 Corinthians 8 – Ephesians 3): independent peer review (Claude)

Scope: I read all 48 verses of pack 08 (13 chapter files) against the Nestle 1904 Greek and the Russian text as displayed. I started from the original pack (`../pack08.txt`) and the author's edited pack (`../work-08/pack08.txt`), and checked every author change, every candidate the author left unchanged, and every other line for meaning. Where a choice was a matter of convention, I counted how the registered SYNO-W chapters (`../allfull/`) handle the same construction.
TR claims were checked from memory (Stephanus/Scrivener, the Slavonic, the KJV wording) and against the original data-backed reasons. The repository has no TR text. Russian wording was checked in `scripts/bible-sources/russyn_vpl.txt`.
Compile: `pack.py apply` on `peer-08/pack08.txt` rebuilt all 13 touched chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 (39 changed by the author, 9 left unchanged) |
| Author changes accepted | 37 of 39 changed verses in full; in the other 2 verses (Gal 2:2, Eph 1:15), 1 link each was reversed and the rest stands |
| Unchanged verses accepted | All 9 (2 Cor 8:12, 8:13, 9:2, 11:7; Gal 2:20, 3:17, 5:13, 6:6; Eph 3:6) |
| Lines changed by the peer | 2 `g` lines reverted to `s` + `t` (4 lines). Gal 2:2 gets the original reasons back word for word; Eph 1:15 gets the original reasons with the Col 1:4 parallel added. |
| Pack total after the peer | 49 new `g` lines (author 51 − 2); 50 previously unlinked Greek tokens now linked (author 52 − 2); 39 verses still differ from the original (Gal 2:2 keeps δέ → и#1; Eph 1:15 now differs only in its two reasons) |

## Changes made

- Gal 2:2 — `g 6 = там` → `s 6` + `t там` (original reasons restored) — Here the Russian word does not render the Greek one. αὐτοῖς "to them" names people, the recipients of the presentation; там names a place, the location. Every role-change link in this pass keeps the same referent (2 Cor 12:16 ὑμᾶς → с вас; 1 Pet 3:7 ὑμῶν → вам; Jas 4:11). Acts 13:1 οὖσαν → тамошней is a "being (there)" participle, not a pronoun, so it does not support this link.
- Eph 1:15 — `g 10 = Христа` → `s 10` + `t Христа` (reasons now cite Col 1:4) — No reading with Χριστῷ is known here. N1904 and the printed TR both have Κυρίῳ, and the Slavonic has "о Господе Иисусе". The Synodal verse copies Col 1:4 almost word for word ("во Христа Иисуса и о любви ко всем святым" in both, checked in `russyn_vpl.txt`; Col 1:4 Greek ἐν Χριστῷ Ἰησοῦ). So Христа is a harmonization to the parallel, not a rendering of "Lord". Registered SYNO-W leaves the same kind of title swap without a variant as `s`/`t` in this book (Eph 5:10 and 5:17, Κύριος ↔ Бог). The 1 Cor 7:15 precedent (Θεός → Господь, linked) has no parallel-text explanation, and its peer marked it uncertain. It is not enough to link a different title.

## Author decisions confirmed that were not obvious

- **2 Cor 10:9 ὡς ἄν → что.** Accepted, but on a better precedent than the one cited. The author cites Luke 4:41, which concerns ὅτι, not ὡς. The real support is 10:2 in the same chapter (λογιζομένους ἡμᾶς ὡς … περιπατοῦντας → "помышляющих о нас, что мы поступаем", ὡς → что registered) and Luke 16:1 (ὡς διασκορπίζων → что расточает). In each, ὡς with a participle or infinitive presents the alleged content, and Russian turns it into a что-clause. Only the "as if" hedge is lost.
- **2 Cor 9:12 πολλῶν → многих, διά → во.** Synodal takes πολλῶν as "many people", the construal of the Vulgate ("per multos in gratiarum actione"). This is a reading of the same Greek, as in Luke 24:12.
- **Gal 4:9 γνωσθέντες → получив познание, ὑπό → от, Θεοῦ → Бога#1.** This is not an over-claim. One participle is rendered by two Russian words that both carry it: получив for the participle and познание for the knowing root. Synodal follows the old causative reading of the passive ("made to know by God"), so it interprets the same word rather than following another text. Θεοῦ → Бога#1 is beyond doubt in any case. πῶς → для чего ("how can you" = "why do you") is accepted.
- **Eph 1:18 πεφωτισμένους → просветил.** This is a true voice conversion of the same event: "the eyes having been enlightened" by God becomes "God enlightened the eyes", with the subject God carried over from 1:17. It is the Rom 6:17 type. и#0 correctly stays `t`. ἐν τοῖς ἁγίοις → для святых is accepted as a preposition shift (see Uncertain).
- **2 Cor 8:14 ἵνα → а.** Accepted on the Luke 20:14 precedent (ἵνα → и): it is the clause connective, purpose recast as coordination. после correctly stays `t` (see Uncertain).
- **Shifted prepositions:** 2 Cor 8:2 εἰς → в, 8:6 and 8:23 εἰς → у, 8:18 ἐν → за, 9:4 ἐν → с, 9:13 εἰς → с/со, 10:11 δι’ → в, 11:3 εἰς → во, 11:12 ἐν → в (том `t` as the correlate), 11:17 κατά → в#0, 12:12 ἐν → перед, 13:4 ἐξ → в#0 and εἰς → в#2, Gal 2:6 ἀπό → в, Eph 1:19 εἰς → в. In each, the Russian preposition does the Greek preposition's job, with no variant, consistent with Gal 4:11, Gal 5:10, Luke 16:8, 2 Tim 2:9 and 1 Thess 4:14.
- **Sense-shift verbs and nouns, same slot and role, no variant:** 2 Cor 8:2 ἁπλότης → радушия, 8:4 χάριν → дар, 11:8 ἐσύλησα → причинял издержки, 11:12 ἐκκόψω → не дать, 12:12 κατειργάσθη → оказались ("were shown"), 12:16 ὑμᾶς ἔλαβον → брал с вас, Gal 5:12 ἀποκόψονται → удалены были (KJV likewise "were even cut off"), Gal 4:18 ζηλοῦσθαι → ревновать (KJV "zealously affected"), Gal 6:11 πηλίκοις → как много (KJV also reads "how large a letter"), Gal 6:12 εὐπροσωπῆσαι → хвалиться, Gal 6:14 γένοιτο → желаю, and Eph 1:12 εἶναι (εἰς) → послужить (к). All are accepted, on the Titus 1:12 and Jas 4:11 type.
- **Connectives:** all the connective links are accepted. These are 8:22 δέ → и#0 (parallel 8:18 δέ → также), 9:5 καί → а, 11:5 γάρ → Но, 13:7 δέ → хотя бы, Gal 2:2 δέ → и#1, Gal 2:6 γάρ → И#1, 2:21 γάρ → а, 5:5 γάρ → а, the articular-infinitive τό → чтобы (10:2), and μή → чтобы + не (Gal 6:1).
- **Zero copula 2 Cor 10:11 ἐσμεν → мы:** the Greek has no explicit pronoun, and мы is the subject of exactly that clause.
- **Kept unchanged:**
  - **2 Cor 11:7:** the opening Ἤ before a ли-question is `s` in registered SYNO-W (1 Cor 6:2, 10:22, 14:36; Matt 7:9). Only Rom 9:21 links ἤ → ли.
  - **2 Cor 13:4 καὶ γάρ → "и мы также":** I considered linking γάρ → и#1 and καί → также. I kept the author's version, because in SYNO-W a single Russian и after καὶ γάρ is linked to καί with γάρ left `s` (1 Cor 11:9, 14:8; 2 Cor 5:2; Luke 6:33; Matt 15:27).
  - **The other unchanged verses:** they correctly separate case prepositions and complementizers from the Greek word nearby. These are 8:4 в (служении), 9:2 перед (Μακεδόσιν), 9:13 видя (not διά), Gal 2:20 в (Сына), 5:13 к угождению, 6:6 с, 11:5 and 12:16 что, and Eph 1:15 о.
- **TR words named (all certain):**

  | Verse | TR reading |
  |---|---|
  | 8:4 | δέξασθαι ἡμᾶς (KJV "that we would receive the gift") |
  | 8:12 | τις |
  | 8:13 | μὲν … δέ |
  | 9:4 | τῆς καυχήσεως ("confident boasting") |
  | 11:3 | οὕτω, and no καὶ τῆς ἁγνότητος |
  | 13:4 | εἰ ("though") |
  | Gal 3:17 | εἰς Χριστόν |
  | Gal 4:15 | τίς οὖν ἦν, and ἄν |
  | Eph 1:18 | διανοίας, καί |
  | Eph 3:6 | αὐτοῦ |

  Gal 4:15 needs one remark: the KJV's "Where is then" is a loose rendering, while the Byzantine/TR text and the Slavonic ("Кое убо бяше") have τίς … ἦν, and the original data-backed `s 0` reason already says so.

## Still uncertain (left as is)

- 2 Cor 8:14 `g 11 = а`: purpose ἵνα becomes a time-contrast coordination ("а после"), and the purpose sense is moved to ὅπως/чтобы. This is linked only on the Luke 20:14 precedent; `s`/`t` would also be defensible.
- Eph 1:18 `g 25 = для`: ἐν τοῖς ἁγίοις, "(God's inheritance) in the saints", becomes "for the saints", which shifts the relation from locus to beneficiary. It fits this pass's liberal preposition links (2 Cor 8:18 ἐν → за).
- Gal 6:11: γράμμασιν stays `s`. A grouped `g 1 3 = как много` ("with what large letters" = "how much") would also be acceptable.
- Gal 4:9: a reviewer who reads "получив познание от Бога" as a different proposition from "being known by God" could restore `s 6 7 8`. I would at least keep Θεοῦ → Бога#1.
- Consistency: the registered 1 Cor 7:15 `g 22 = Господь` (Θεός) is now the outlier among the title swaps without a variant (Eph 1:15, 5:10 and 5:17 are `s`/`t`).

## Follow-ups outside the pack (not edited)

- 2 Cor 11:9 `s 4` (καί "and being in want") pairs with `t хотя` in the 11:8 block ("хотя терпел недостаток"). Linking it would need `g @11:9 4 = хотя` in 11:8 and dropping `s 4` in 11:9, which is outside the pack.
- 2 Cor 9:5 `g 13` note ends with a stray instruction-like sentence ("Note the same formerly announced contribution without importing the other lemma."). The link is right, and only the note wording could be trimmed.
