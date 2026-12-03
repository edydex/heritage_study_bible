# SYNO-W consistency sweep, pack 11: independent peer review (Claude)

Scope: all 36 verses of pack 11 (26 chapter files), read against the Nestle 1904 Greek and the Russian text as displayed. Every author change, every candidate left unchanged and every other line of each verse was checked. The original pack (`pack11.txt`) was confirmed identical to the current registered blocks. Precedents were read in fresh `totext --all` dumps of all 260 registered SYNO-W files (`peer-11/reg/`); for the 26 pack chapters these are byte-identical to the author's `work-11/reg/`. TR words were checked against the KJV wording in `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory, and named only where certain.

The peer pack (`peer-11/pack11.txt`) was compiled with `pack.py apply` (real `fromtext`): 26 chapters, `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 36 (35 changed by the author, 1 unchanged) |
| Author link count confirmed | 30 Greek tokens newly linked, 2 unlinked (Acts 25:8 Παύλου, 1 Cor 7:15 Θεός), recounted from the packs |
| Links reversed or moved by the peer | 0 |
| Lines changed by the peer | 1 line in 1 verse (a note now names the TR word) |
| Compiled output | identical to the author's except `john-9.json` (that one note) |

## Changes made

- John 9:12 — `g 0 = Тогда // Narrative καί is rendered "then".` → `// Narrative καί is rendered "then"; printed TR reads εἶπον οὖν here, a connective with the same function.` — The KJV has "Then said they unto him", and Synodal Тогда follows TR οὖν. The link stays, because N1904 καί fills the same slot with the same function (README rule 9; Luke 15:12 δέ → И with TR καί; pack 01 Matt 20:10). The author wrote "no TR word is claimed", but this reading is certain.

## Author decisions confirmed (not obvious)

- **John 2:18 and 5:19: οὖν → На это, answering verb `s`.** In registered John, На это stands for οὖν with a speech verb in 2:20, 6:30, 6:34, 7:6 and 8:57, and for TR οὖν in 8:41. TR 8:48 has the same Greek as these verses (Ἀπεκρίθησαν οὖν … καὶ εἶπον) and renders it "На это … отвечали и сказали", so На это belongs to οὖν there. When Synodal does render ἀπεκρίθη itself, it usually writes "в ответ" or "отвечал" (6:26, 6:29, 9:20, 9:25, 12:34). На это renders the answering verb only where Greek has no οὖν (7:52; 12:30, where на это and сказал are grouped). Grouping ἀπεκρίθη + οὖν would also be defensible, but the author's choice fits John's usage and is applied the same way in both verses.
- **Acts 25:8: g Παύλου = Он → `s`/`t` naming TR αὐτοῦ.** This is right. TR ἀπολογουμένου αὐτοῦ is certain (KJV "While he answered for himself"), and Он renders that pronoun. Registered SYNO-W treats the mirror case the same way: in Acts 3:11, N1904 has αὐτοῦ and TR/Russian have "исцеленный хромой", and the pair is `s`/`t`. 1 Tim 3:16 (ὅς vs TR Θεός) is also `s`/`t`. The author's John 4:1 citation fits less well, because there the name Ἰησοῦς → Он is linked; only the title Κύριος/Иисус, which has a variant, stays `s`/`t`. The pack 06 peer called the old link "acceptable". The unlinking is stricter but consistent with the registered convention.
- **1 Cor 7:15: g Θεός = Господь → `s`/`t`.** This is right. No κύριος reading is known in 7:15. The Slavonic has Богъ, and the Synodal wording echoes TR 7:17 "κέκληκεν ὁ Κύριος", which is registered as `s`/`t` with the same reasoning. This matches Eph 1:15, 5:10 and 5:17, as pack 08 recommended.
- **Mark 4:18: only the second copula (9) → означает.** The Russian object "слышащих слово" is the predicate of οὗτοί εἰσιν οἱ … ἀκούσαντες, the Matt 13:22 shape. The first clause, ἄλλοι εἰσίν οἱ … σπειρόμενοι, gives only the subject "Посеянное". Linking both copulas to one word would over-claim.
- **Matt 13:33: `t не` kept after ἕως οὗ.** Every Matthew ἕως verse in the registered data keeps the expletive не as `t` (2:13, 5:18, 5:26, 10:11, 12:20, 17:9, 18:30, 18:34, 23:39, 24:39). Luke 13:21, 24:49 and Acts 23:12/14/21 are the minority that group it. ἐνέκρυψεν → положила matches Luke 13:21 ἔκρυψεν → положила.
- **TR words named:**
  - John 8:41: οὖν, KJV "Then said they".
  - Matt 20:26: οὐχ οὕτως δὲ ἔσται, KJV "But it shall not be so". Mark 10:43, where N1904 has δέ, links Но.
  - Mark 7:28: καὶ γάρ, KJV "yet the dogs", as in Matt 15:27, where Synodal renders καὶ γάρ "но и".
  - Mark 8:20: Ὅτε δέ, KJV "And when", against "When" in 8:19.

  All four readings are certain, and each Russian word has nothing to link in N1904.
- **Matt 20:26–28 and 23:11 folds:** да#0/да#1 + будет, да будет and Ему служили are now grouped exactly as in Mark 10:43–45. In 23:11 both texts have ἔσται, so the note's "future rendered as jussive" is right. The notes in 20:26 and 20:27 correctly say that TR has ἔστω.
- **"Has a demon" links:** John 7:20 (в#1 Тебе), 8:52 (в Тебе), Luke 7:33 and Matt 11:18 (в нем) use the John 8:48 wording. John 8:49 ἔχω → во is a structural link, because Ἐγώ already owns Мне. It has the same shape as Luke 3:11 (article → кого, ἔχων → у) and Mark 4:40 (οὐκ → нет, ἔχετε → у вас). John 8:57 ἔχεις → Тебе follows the same pattern.
- **2 Cor 11:8–9:** καί before a participle can carry concessive force, and хотя stands exactly in its slot before "терпел недостаток" (= ὑστερηθείς). The cross-verse `g @11:9 4` and the `m` list in 11:9 (now including 4) are consistent.
- **2 Cor 9:5:** the rewritten note is one factual sentence. Its TR claim (προκατηγγελμένην, KJV "whereof ye had notice before") is correct.
- **Luke 10:30** (unchanged): ὑπολαβών → На это was already linked, as in Luke 17:37 and 20:39.
- **Other new links**, each checked:
  - John 6:30 ποιεῖς → дашь
  - Luke 9:20 εἶπεν → спросил and λέγετε εἶναι → почитаете (as Mark 8:29, Luke 9:18, Matt 16:13/15)
  - Matt 16:17 εἶ → ты (zero copula, no σύ) and ὁ(21) → Сущий (as Matt 5:12 τούς → бывших)
  - Matt 26:36 ἕως οὗ → пока (as Matt 18:34)
  - Mark 4:16 and 4:20 εἰσιν → означает
  - Mark 5:2 ἐν → одержимый (as Mark 1:23)
  - Тогда for narrative καί/δέ in Luke 2:25, 8:25 and Matt 16:17

## Uncertain (accepted as written)

- Matt 16:17 — `g 1 = Тогда` for δέ. The printed TR very probably reads Καὶ ἀποκριθεὶς ὁ Ἰησοῦς (KJV "And Jesus answered"), but "And" could also render δέ, so I did not name it. The link stands either way, because the connective function is the same.
- John 2:18 and 5:19 — `g 0 1 = На это` (answering verb and οὖν together) is a defensible alternative. John 9:20, the same Greek, gives ἀπεκρίθησαν its own "в ответ".
- John 8:49 `g 5 = во` and Luke 3:11-type links put a bare preposition on a verb of having. They are structural rather than lexical; `s`/`t` would also be defensible.
- Matt 26:36 — the note glosses ἕως οὗ as "until", but here it means "while" (пока Я пойду помолюсь). The link is right; the gloss is loose.

## Follow-ups outside the pack (not edited)

- I agree with the author's list (Matt 13:20/23 означает; Mark 3:30 and 5:15 "has a demon"; Luke 13:2 на это; Matt 15:27 γάρ/но; 1 John 2:13 τόν/Сущего; the split expletive не after ἕως).
- John 7:20: the Russian "сказал в ответ" may reflect TR ἀπεκρίθη … καὶ εἶπε (KJV "answered and said"). The current `g 0 = сказал в ответ` is still a correct rendering of N1904 ἀπεκρίθη, so I left it.
- Mark 8:29 (registered) links ἐπηρώτα → говорит. Russian follows TR λέγει (KJV "And he saith unto them"), so that link may need a TR note or `s`/`t`.
