# SYNO-W split-pair pack 03 (Luke 2–11): independent peer review (Claude)

Scope: all 48 verses of pack 03 were read against the Nestle 1904 Greek and the Russian text as displayed. For each verse I compared the original pack with the author's edited pack. I checked every new `g` link and note, every rewritten `s`/`t` reason, every candidate the author left as `s`/`t`, and every other line for meaning. TR claims were checked against the KJV text in `scripts/bible-sources/KJVPCE-source.json`, which follows the TR, and from memory. Cited precedents were checked in the current SYNO-W chapter texts (`syno2/allfull`).

The peer copy (`peer-03/pack03.txt`) is identical to the author's pack. It was compiled with the real compiler: `chapters failing: 0` (luke-2 … luke-11, 0 problems). Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 48 of 48 (40 changed by the author, 8 unchanged) |
| Author changes checked | 40 verses; 60 new `g` groups (62 Greek tokens newly linked); 57 `t` lines removed or narrowed; 3 TR reasons (recounted from the two packs, matching the author's notes) |
| Candidates left unchanged, checked | 20 of 20 (4 TR/textual, 16 that do not render the Greek word) |
| Links reversed or moved by the peer | 0 |
| Lines changed by the peer | 0 |

## Changes made

None. I found no wrong link, no over-claim, no false TR claim and no contradictory reason. No `h` group has two heads on the same token.

## Author decisions confirmed that were not obvious

- Luke 4:34: `g 3 = до` and `g 13 = Ты#1` match registered Mark 1:24 (`g 3 = до`, `g 13 = Ты#1`) and Luke 8:28 (`g 13 = до`). Greek has no σύ, and Russian has a zero copula. `t Ты#0` (with ἦλθες) is a correct `t` line. Mark 1:24 instead folds it into the verb (`g 7 = Ты#0 пришел`); either is acceptable under rule 4, so it was not restyled.
- Luke 2:27: `g 2 = по` with `s 4` Πνεύματι / `t вдохновению` is exactly the registered Matt 22:43 pattern (`g 5 = по`, `s 6`, `t вдохновению`). `g 17 = чтобы` matches registered Acts 13:47 (`g 11 = чтобы`). περὶ αὐτοῦ → над Ним is the same relation. κατά has no Russian counterpart, so it rightly stays `s`.
- Luke 2:33 and 2:43, αὐτοῦ → Его: the TR claims are certain (KJV "Joseph and his mother" in both verses). In 2:43, αὐτοῦ stands at the same place in both texts and only its head noun differs, as in Rev 2:9. In 2:33 TR moves αὐτοῦ from πατήρ to μήτηρ. But N1904's single αὐτοῦ in ὁ πατὴρ αὐτοῦ καὶ ἡ μήτηρ also covers the mother ("his father and mother"), so Его does render it, and the note states the difference. Иосиф stays `t` (TR), and πατήρ / γονεῖς stays `s`.
- The "and" rule. I applied one test: Greek καί/δέ links to a Russian и only when both join the same units. Where the Greek connective starts a new sentence (or verse) and the Russian и only joins a participle that Russian turned into a verb, they do not render each other:
  - Left unlinked, correctly: Luke 4:39 δέ, 5:13 καί, 8:37 δέ, 8:39 καί and 9:6 δέ all start a sentence. In 8:49 ὅτι introduces speech. In 11:8, καί is part of concessive εἰ καί.
  - Linked, correctly: Luke 10:30 καί(18) and и#1 both join the robbers' actions inside one relative clause. This is the same pattern as the existing link in 10:32 (`g 8 = и#1`: ἐλθὼν καὶ ἰδών → "подошел, посмотрел и прошел мимо").
  - Luke 10:40 δέ(8) → и is also right: both join περιεσπᾶτο/заботилась and εἶπεν/сказала.
  - Luke 9:18 καί(13) stays `s`: Russian moves "the disciples were with him" into the когда-clause, so its и joins different clauses.
- Sense-shifted verbs: 7:12 ἦν → шло, 8:29 συνηρπάκει → мучил, 9:57 πορευομένων → были, 10:40 περιεσπᾶτο → заботилась, 11:8 χρῄζει → просит.
  - No textual difference: TR has the same verb in each verse (KJV "was with her", "had caught him", "as they went", "cumbered", "needeth").
  - Each Russian verb is the only predicate in the Greek verb's slot.
  - Linking them with a note follows the earlier pass: Luke 8:23 κατέβη → поднялся, Rom 9:11 μένῃ → происходило, Luke 22:9 θέλεις → велишь, Heb 7:11 ἦν → достигалось.
- Luke 8:29 πολλοῖς χρόνοις → долгое время is a standard sense of the dative phrase ("for a long time", besides "often"). τοῦ → сего follows the anaphoric-article precedent (Jas 2:14).
- Luke 8:4 τῶν → жители follows Acts 23:15 (`g 18 = дело` for the substantivizing τά). κατὰ πόλιν → "из всех городов" renders the distributive phrase.
- Luke 6:42 ἐν → из#0/из#2: the speck is "in" the eye, and Russian says it is taken "out of" it. N1904 and TR read the same here. Leaving из `t` would wrongly suggest that Russian added the word.
- Luke 9:18 λέγουσιν εἶναι → почитает with `t за` is exactly registered Mark 8:27 (`g 26 29 = почитают`, `t за`). The other precedents cited are also as stated:
  - Mark 5:14 and 6:36: ἀγρούς → деревнях / деревни.
  - Luke 20:46: ἀγοραῖς → народных собраниях.
  - Matt 9:3: καὶ ἰδού → При сем.
  - Acts 16:36: ἐν → с in "с миром".
  - Luke 11:15 and 11:19: силою stays `t`.
- TR claims, all confirmed by KJV:
  - Luke 5:1 τοῦ ἀκούειν ("to hear"); 6:9 τί ("one thing"); 6:33 γάρ in the last clause ("for sinners also"); 6:42 ἤ ("Either").
  - Luke 9:7 ὑπ’ αὐτοῦ ("done by him"); 9:43 ὁ Ἰησοῦς ("which Jesus did"); 9:57 Ἐγένετο … Κύριε; 10:32 γενόμενος ("when he was at the place").
  - Luke 8:37 Gadarenes; 8:48 Θάρσει; 8:49 αὐτῷ.

## Still uncertain (accepted, but another reviewer could reasonably choose otherwise)

- Luke 2:33 `g 4 = Его`: `s`/`t` (the original's choice) would also be defensible, because Russian copies TR's placement of αὐτοῦ.
- Luke 2:27 (and registered Matt 22:43) Πνεύματι / вдохновению: you could also read вдохновению as an interpretive rendering of Πνεύματι. If that is ever changed, both verses should change together.
- Luke 11:41 `g 5 6 = тогда`: the link really rests on καί after an imperative ("and then"); ἰδού has no counterpart of its own. Grouping the pair as a unit follows Matt 9:3.
- Luke 8:29 συνηρπάκει → мучил and 11:8 χρῄζει → просит are the loosest of the verb links. Each note states the shift.

## Out-of-pack follow-ups (not edited)

- Luke 9:20 has two split pairs: εἶπεν(0) `s` + `t спросил`, and λέγετε εἶναι(7 8) `s` + `t почитаете`. The author noted only the second. Mark 8:27 and now Luke 9:18 link the "say … to be" construction.
- Mark 5:7 still has καί(7) `s` + `t до` in "что Тебе до меня". It is now the only one of the five occurrences left unlinked (Matt 8:29, Mark 1:24, Luke 4:34, Luke 8:28 are linked).
