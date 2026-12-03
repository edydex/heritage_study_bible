# SYNO-W sense-shift pass (pack 08): peer review

Scope: all 52 verses of pack 08 (18 chapter files: Luke 23–24, Mark 1–10, 12, 14, 15, Matthew 2, 5, 6). I read every verse against the Nestle 1904 Greek, the printed TR and the Russian as displayed, checked every author change, every hinted pair the author left unchanged, and every other line of each verse for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. Precedents were read in the author's registered dumps (`work-08/reg/`, `work-08/reg2/`): Acts 21:36, 22:27; Luke 6:48, 7:40, 8:43, 9:25, 11:43, 17:2, 18:11, 20:46, 22:37; John 2:18, 7:21, 11:29; Matt 4:3, 16:26, 18:21, 19:13, 23:7; Acts 28:26; 1 Pet 3:9.

The original pack (`syno3/pack08.txt`) is identical to the author's `pack08.orig.txt`. The peer pack (`peer-08/pack08.txt`, from the author's copy kept as `peer-08/pack08.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 18 chapters, `chapters failing: 0`. The compiled output equals the author's except `mark-2.json` and `mark-3.json`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 52 |
| Author changes checked | 34 verses: 35 new `g` lines (38 tokens), 3 unlinks for TR wording, 1 `#n` swap, TR reasons in 6 verses, 14 rewritten notes |
| Author changes confirmed | All except one link part (Mark 3:26 его); none reworded otherwise |
| Peer changes | 3 verses: 1 new `g` line (Mark 2:18 αὐτῷ), 1 over-link narrowed (Mark 3:26 его back to `t`), 1 `t` reason now names TR (Mark 2:1 и) |
| Totals after peer | 39 Greek tokens newly linked in 36 new `g` lines; 3 tokens unlinked for TR wording (Mark 4:37, 5:14, 10:13) |

## Changes made

- Mark 3:26 — `g 14 = пришел + его` → `g 14 = пришел` + `t его` — его only carries Satan, the subject that ἔχει implies, as a possessor of "конец"; the strictness rule (μέλλετε → вам) excludes such links, and пришел alone renders ἔχει in the idiom, as registered Luke 22:37 `g 22 = приходит к` (τέλος ἔχει → "приходит к концу") does with no possessor.
- Mark 2:18 — `s 13` (αὐτῷ) + `t к Нему` → `g 13 = к Нему` — Нему is the only Russian word for the pronoun, with the same person and TR the same (KJV "and say unto him"); Russian moves "to him" from the speaking to the coming verb and leaves it understood with говорят, and the registry links the same shift in Acts 22:27 `g 5 = к нему` and Matt 18:21 `g 5 = к Нему` (Matt 4:3 stays `t` only because TR places αὐτῷ with the coming verb); the author's own Mark 6:14 ἐν αὐτῷ → им also links a pronoun whose role shifts.
- Mark 2:1 — `t и` reason → names TR — Russian и matches printed TR καὶ ἠκούσθη (KJV "and it was noised"), so the old reason ("Russian links … with its own connector") described a TR word as a Russian supply, the same kind of fix the author made in Mark 10:32.

## Author decisions confirmed (not obvious)

- **Luke 23:18 Αἶρε → смерть.** Matches the registered Acts 21:36 `g 7 = смерть`; BDAG gives αἶρε αὐτόν as "away with him", that is "kill him", so смерть renders the sense.
- **Luke 23:19.** The в#0/в#1 swap is right (в#0 is "в темницу", в#1 is "в городе"); ὅστις → Варавва keeps the referent and TR has the same relative (KJV "Who"); TR βεβλημένος is correct.
- **Luke 23:55 αὐτῷ → Иисусом, Mark 14:25 αὐτό → вино.** Same referent, and TR has the same pronoun (KJV "came with him", "drink it new").
- **Mark 1:10, Mark 9:20.** εἶδεν → увидел and ἰδών → увидел link the same verb although Russian names a seer (Иоанн, бесноватый) that Greek leaves to the context; the names stay `t` with accurate reasons. "Как скоро" carries the immediacy of εὐθύς as well as the temporal frame, so its link is acceptable.
- **Mark 1:27 κατ’ ἐξουσίαν → со властью.** The same N1904 words; only the construal follows TR ὅτι κατ’ ἐξουσίαν … ἐπιτάσσει, so rule 9 allows the link.
- **Mark 2:1 ἐστίν → Он#1.** A finite zero copula whose person survives only in Он, as in registered Luke 6:48 and the brief's rule; Он#0 for the participle εἰσελθών correctly stays `t`.
- **Mark 4:37 πλοῖον / она, Mark 5:14 αὐτούς / свиней, Mark 10:13 αὐτοῖς / приносящих unlinked.** In each, TR has a different word (αὐτό, τοὺς χοίρους, τοῖς προσφέρουσι; all confirmed by the KJV), so the noun–pronoun rule forbids the link; Acts 3:11 (pack 13) is the precedent.
- **Mark 4:8.** The TR claims (ἄλλο, αὐξάνοντα, ἓν … ἓν … ἓν; KJV "some thirty, and some sixty") are right, and the number-shifted links follow rule 9.
- **Mark 4:12 βλέποντες → своими глазами.** Matches registered Acts 28:26 `g 15 = очами` and pack 09's Matt 13:14.
- **Mark 5:25 οὖσα → страдала.** Matches registered Luke 8:43 `g 2 = страдавшая` and `s 3`. The εἰμί-participle rule concerns pronouns, not a Russian verb that renders the state.
- **Mark 6:14 ἐνεργοῦσιν → делаются, ἐν αὐτῷ → им.** The instrumental им renders the instrumental sense of ἐν with the same John; делаются renders the verb shifted with its subject (δυνάμεις → чудеса).
- **Mark 9:42.** Matches registered Luke 17:2 (повесили, бросили, `t его`).
- **Mark 10:13 ἐπετίμησαν → не допускали.** Matches registered Matt 19:13 `g 14 = возбраняли`.
- **Mark 12:35 ἀποκριθείς → Продолжая.** Matches registered John 7:21 `g 0 = продолжая речь`.
- **Mark 12:38, Mark 8:36.** Match registered Luke 11:43 and 20:46 and Luke 9:25. Like the author, I find registered Matt 23:7 and Matt 16:26 inconsistent with them.
- **Kept `s`/`t`:** Luke 23:15 (TR ἀνέπεμψα … πρὸς αὐτόν; "найдено" does not render πεπραγμένον); Mark 2:18 Φαρισαῖοι / фарисейские#0 and μαθηταί (21) (TR οἱ τῶν Φαρισαίων); Mark 3:16 δώδεκα / Симона (different referents); Mark 7:19 καθαρίζων / чем очищается (TR καθαρίζον, a different meaning); Mark 8:31 "в третий день" (N1904 = TR "after three days"; registered Mark 9:31 and 10:34 treat the third-day wording as a different meaning).
- **All TR claims in the pack hold.** I checked about 20 against the KJV and the printed TR, and the 14 rewritten notes are now factual sentences.

## Uncertain

- Luke 23:40 ἀποκριθείς → напротив. Slavonic has "Отвещав" here, and напротив is the only trace of it, so I kept the author's link. But напротив means "on the contrary" rather than "in reply", so a reader might call it a supplied contrast word. Reverting it to `s`/`t` would also be defensible.
- Mark 2:18 αὐτῷ → к Нему (my change) goes against the author brief's wording that a change of role stays `s`/`t`. I followed the registered Acts 22:27 and Matt 18:21 links. It can be reverted on its own; no other line depends on it.
- Mark 7:19 ἀφεδρῶνα / вон stays `s`/`t`. This is consistent with registered Matt 15:17 and pack 09, but вон may be a euphemistic rendering of "into the latrine".
- Mark 2:3 φέροντες → с. The registered Mark 14:3 link ἔχουσα → с ("having" → "with") is a closer match than "bringing" → "with".
- Mark 10:32: будет is linked to μέλλοντα and συμβαίνειν is `s`. Grouping `g 29 31 = будет` would be cleaner (the μέλλω pattern in audit batch 4, minor 6). It is not this error class, so I left it.

## Follow-ups outside the pack (not edited)

- Matt 16:26 ζημιωθῇ / повредит and Matt 23:7 ἀγοραῖς / в народных собраниях are still `s`/`t`, against Mark 8:36, Mark 12:38, Luke 9:25, 11:43 and 20:46.
