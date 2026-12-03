# SYNO-W split-pair pack 02 (Matthew 28 – Luke 1): independent peer review (Claude)

Scope: all 49 verses of `pack02.txt`, compared line by line between the original pack and the author's edited pack (`work-02/pack02.txt`), and read against the Nestle 1904 Greek and the Russian text as displayed.
Every author change (37 verses), every candidate the author left unchanged (12 verses plus 2 in-verse hint pairs) and every other line was checked for meaning.
TR claims were checked against the KJV source in the repository (`scripts/bible-sources/KJVPCE-source.json`) and from memory of Stephanus/Scrivener; the repository has no Greek TR text.
Precedent was checked against the registered SYNO-W files (`scripts/original-languages/reviewed-syno-w/`) and the reviewed BSB/LSV/UKRK files.
The peer pack was rebuilt and compiled with the real `fromtext` compiler: `chapters failing: 0`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 49 (37 changed by the author, 12 unchanged) |
| Author counts recounted | Confirmed: 37 verses changed, 46 new `g` lines, 47 Greek tokens newly linked, net 39 `t` lines removed |
| Author links reversed or moved | 0 |
| Peer changes | 1 verse, 1 link widened (Mark 4:22) |
| Greek tokens newly linked by the peer | 1 (Mark 4:22 φανερόν) |

## Changes made

- Mark 4:22 — `g 15 = наружу` + `s 16` (φανερόν "Russian gives a directional adverb") → `g 15 16 = наружу // The idiom εἰς φανερόν "into the open" is rendered by the single adverb наружу.` — наружу renders the whole idiom, not just εἰς (rule 3); registered Luke 8:17 links εἰς φανερὸν ἔλθῃ as one unit.

## Author decisions confirmed that were not obvious

- Mark 9:12 `g 18 = надлежит` (ἵνα): accepted. It is not an over-claim in the README sense: надлежит renders no other Greek word. The mapping is structural: ἵνα heads the clause and governs both subjunctives; надлежит heads the Russian clause and governs both infinitives (пострадать и быть уничижену). No Greek text has δεῖ here (Slavonic "да … пострадает"). `g 11 = как` (πῶς) and `g 13 = о` + `t Нем` are also right.
- Mark 14:72: TR lacks εὐθύς. Confirmed: KJV "And the second time the cock crew", with no "immediately" (KJV regularly renders Mark's εὐθύς as "straightway" or "immediately"). So Тогда renders the καί, not εὐθύς. `g 26 = начал` (ἐπιβαλών) is accepted: "set to, begin" is a recognised sense of ἐπιβάλλω. TR has the same participle, and the Slavonic "начат" interprets the same word. D and Θ ἤρξατο κλαίειν is an early gloss of it. `g 2 = во` (ἐκ δευτέρου) is idiomatic.
- Mark 15:36 (s/t kept) vs Mark 13:34 (καί → moved и#0): consistent, and both TR claims hold.
  - Mark 15:36: TR reads δραμὼν δὲ εἷς καὶ γεμίσας σπόγγον ὄξους περιθείς τε καλάμῳ (Stephanus/Scrivener/RP). TR therefore has both the καί, which Synodal leaves as asyndeton ("побежал, наполнил"), and τε exactly where и stands. The Slavonic "вознез же на трость" agrees. Linking N1904 καί to и would credit it with a word the source text renders differently.
  - Mark 13:34: no TR word stands at и#0. KJV "who left his house, and gave … and to every man his work" confirms TR καὶ ἑκάστῳ for t и#1 only. So и#0 is the participle-series conjunction moved when δούς became finite "дал", as in Matt 8:9.
- Sentence-opening "Тогда" ← narrative καί/δέ (12 verses: Mark 6:39, 8:6, 10:35, 11:33, 14:48, 14:50, 14:60, 14:63, 14:72, 15:7, 15:15; Luke 1:38): consistent with the registry. Registered SYNO-W already links verse-initial Тогда to δέ in 20 verses and to καί in 6 (Mark 1:26, Luke 24:25, Luke 22:61 …). None of the 12 has τότε in TR. KJV renders Mark 14:63 δέ as "Then". In Mark 15:7, the δέ introduces background, and the note glosses Тогда as "at that time".
- Mark 5:7 `g 7 = до`: same idiom and same link as Mark 1:24, Luke 8:28 and Matt 8:29.
- Links outside the hints, all accepted:
  - Mark 4:15 εἰσιν → означает, as in Matt 13:22.
  - Mark 6:11 δέξηται → примет: same verb. TR ὅσοι ἂν μὴ δέξωνται is confirmed by KJV "whosoever shall not receive".
  - Mark 6:39 ἀνακλιθῆναι → рассадить: README rule 9 cites this verse. KJV "make all sit down" reflects TR's active verb.
  - Mark 9:41 ἐστε → вы: zero copula, no ὑμεῖς.
  - Mark 15:15 ἵνα → на: registered John 19:16 has ἵνα σταυρωθῇ = на распятие; 1 Cor 9:25 links ἵνα → для.
- Mark 1:34 reading note: correct. TR ends ὅτι ᾔδεισαν αὐτόν (KJV "because they knew him"). Χριστὸν εἶναι is a well-attested addition (B L W Θ and others; ℵ² C read τὸν Χριστὸν αὐτὸν εἶναι), and the Slavonic reads "Христа суща". `g 19 = Он#1` (αὐτόν, the subject of the clause in that reading) and `g 17 = что#0` (ὅτι read as "that", as in Luke 4:41) are right.
- Mark 1:23 `g 8 = одержимый` (ἐν): consistent with registered ἔχων → одержимый (Luke 8:27, Mark 9:17, Acts 8:7). The registry links the Greek word that carries the possession relation.
- Mark 10:45 left unchanged: matches registered Matt 20:28 (ἀντί s, для t).
- The other TR claims in the touched verses all agree with KJV:
  - Mark 1:23: no εὐθύς.
  - Mark 4:15: ἐν ταῖς καρδίαις αὐτῶν.
  - Mark 4:19: τούτου.
  - Mark 6:33: αὐτόν (singular).
  - Mark 9:12, 11:33 and 13:2: ἀποκριθείς.
  - Mark 9:41: μου.
  - Mark 10:30: no "fathers".
  - Mark 15:7: συστασιαστῶν.

## Still uncertain (accepted; a reasonable reviewer could choose otherwise)

- Mark 9:12 ἵνα → надлежит. BSB and LSV put the modal with the verb ("must suffer" / "He may suffer" = πάθῃ, with ἵνα = "that"). The alternative here would be `g 20 = надлежит + пострадать`, `s 18`. I kept the author's link because надлежит also governs быть уничижену.
- Mark 13:34 καί → и#0 is a structural, not positional, match: the Russian и joins ἀπόδημος/ἀφείς, while the Greek καί joins ἀφείς/δούς.
- Mark 1:23 ἐν → одержимый and Mark 6:11 ὑποκάτω → от are prepositional links with a sense shift. Each Russian word takes the slot of the Greek word.

## Observations not edited (no split pair; the existing reasons are not wrong)

- Mark 7:28 `t но`: Synodal "но и" probably follows Byzantine/TR καὶ γάρ, which it also renders "но и" in Matt 15:27 (KJV "yet the dogs"). The reason could say so, but I am not certain enough of the TR wording to name it.
- Mark 8:20 `t А`: probably TR Ὅτε δέ (KJV "And when the seven"). Same caution.
- Mark 15:36 `g 2 = один` (τις) and Mark 15:14 `g 11 = еще сильнее` (περισσῶς) follow TR εἷς / περισσοτέρως. Both are near-synonyms, so the links stand (rule 9) without notes.
- The author's out-of-pack follow-ups stand: Mark 5:2 ἐν/одержимый; Mark 4:16, 4:18, 4:20 `t означает`.
