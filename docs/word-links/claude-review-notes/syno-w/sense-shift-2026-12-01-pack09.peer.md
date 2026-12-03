# SYNO-W sense-shift pass (pack 09): peer review

Scope: all 53 verses of pack 09 (18 chapter files, Matthew 9–27). I read each verse against the Nestle 1904 Greek, the printed TR and the Russian as given. I checked every author change, every hinted pair the author left unchanged, and every other line of each verse for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV, read only) and the printed TR from memory. Precedents were read in the author's registered dump (`work-09/reg/`): John 3:1, Acts 22:25, Titus 3:10, Matt 13:52, 18:23, 20:1, 22:2 (ἄνθρωπος with a title or ethnic), Acts 28:26, Matt 10:14, 5:31, Luke 9:5, Matt 13:22, Luke 9:25, 14:3, 14:31, 17:2, 17:37, Heb 5:13, John 7:21, Mark 7:19, 12:14, 12:35, 13:2, 14:34, 14:71, and Acts 21:10 / Matt 21:10 (пришел в движение).

The original pack (`syno3/pack09.txt`) is identical to the author's `pack09.orig.txt`. The peer pack (`peer-09/pack09.txt`, from the author's copy saved as `peer-09/pack09.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 18 chapters, `chapters failing: 0`. The compiled output equals the author's except `matthew-25.json` and `matthew-27.json`. There are no `KEEP` blocks in this pack. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Author changes checked | 33 verses: 37 new `g` lines and 2 widened groups (40 Greek tokens), 2 TR reason rewrites (21:33, 24:2), the 26:25 `t` split, and the narrowed `s` reasons |
| Author changes confirmed | 32 of 33 verses; 1 link reversed (27:32) |
| TR claims checked | 11 (21:33 τις, 24:2 no ἀποκριθείς, 24:38 no ἐκείναις, 27:42 εἰ, 11:8 ἱματίοις and εἰσίν, 12:10 ἦν, 13:55 Ἰωσῆς, 14:15 αὐτοῦ, 26:17 αὐτῷ, 15:17 οὔπω); all consistent with the KJV |
| Peer changes | 2 verses: 1 link removed (27:32 ἄνθρωπον / одного → `s`/`t` with true reasons), 1 `t` content word folded into an existing link (25:9 случилось into ἀρκέσῃ) |
| Totals after peer (against the original pack) | 34 verses changed; 39 Greek tokens newly linked in 36 new `g` lines and 2 widened groups; 37 `t` lines removed and 1 added (26:25 и) |

## Changes made

- Matt 27:32 — `g 3 = одного` → `s 3` + `t одного` — одного is the Russian indefinite "a certain" and does not mean "man"; the person meaning of ἄνθρωπον is carried by the noun Киринеянина, so одного only stands in the slot where ἄνθρωπον stood. Matthew's registered verses leave ἄνθρωπος unrendered when Russian names the person by the following noun alone (13:52 хозяину, 18:23 царю, 20:1 хозяину дома, and 21:33 in this pack). John 3:1 некто differs, because there the pronoun is the only word for the person. Neither N1904 nor TR has τις (KJV "a man of Cyrene"), and both new reasons say so.
- Matt 25:9 — `g 9 = недостатка` + `t случилось` → `g 9 = случилось недостатка` (note rewritten) — "чтобы не случилось недостатка" renders the verb ἀρκέσῃ "be enough" with a noun of shortage and a light verb of occurrence. случилось is the Russian predicate of that clause, not a supplied word for something absent from the Greek. The fold matches registered noun-plus-light-verb renderings of one Greek verb (21:10 ἐσείσθη → пришел в движение, 23:23 ἀποδεκατοῦτε → даете десятину) and the author's own 13:26 ἐποίησεν → показался. The old `t` reason ("No separate Greek word corresponds") was therefore false.

## Author decisions confirmed (not obvious)

- **Zero copula → pronoun (11:16 Он, 19:6 они, 22:16 Ты, 23:31 вы#1, 27:42 Он).** All five are finite forms of εἰμί whose person survives only in the Russian pronoun, so README rule 4 applies, as in Heb 5:13, Luke 14:31 and Mark 12:14. In 23:31, вы#0 correctly stays `t` beside the finite μαρτυρεῖτε. The thirteen zero copulas left `s` have no pronoun of their own, or their subject pronoun already renders οὗτος, ἐγώ or ὅ (12:23 это, 13:55 Он, 21:10 Сей, 20:15 я, 26:25 я, 13:32 которое).
- **Copula → Russian verb (13:19 означает, 20:23 от + зависит, 26:38 скорбит, 27:62 следует).** 13:19 and 26:38 copy registered 13:22 and Mark 14:34. In 20:23 and 27:62 the predicate verb takes the place of the copula, while ἐμόν → Меня and μετά → за stay linked on their own. от belongs to зависеть as в belongs to its verb in Acts 3:11.
- **13:14 βλέποντες → глазами.** This is the registered Acts 28:26 decision (очами).
- **18:6 ὀνικός → мельничный.** Synodal renders the type of millstone, "donkey-mill" becoming "mill", in the same modifier slot. Registered Luke 17:2 links μυλικός → мельничный, and TR here also reads μύλος ὀνικός (KJV "a millstone"), so there is no textual reason for a non-link.
- **22:1 ἀποκριθείς + πάλιν → продолжая.** Synodal's stock rendering of narrative ἀποκριθείς is "продолжая" (11:25 in this pack, John 7:21, Mark 12:35). Here it also covers πάλιν, so the joint link is more honest than giving the word to either one alone.
- **26:25 ἀποκριθείς → При сем; t и.** This matches registered Luke 17:37 and 20:39 (На это) and Luke 14:3 (По сему случаю). и is the Russian "also" (Judas too), not δέ.
- **26:29 αὐτό → вино.** The noun names the same referent, and TR has the same αὐτό (KJV "drink it new"), as in Matt 9:10 αὐτοῦ → Иисус.
- **26:74 καταθεματίζειν → клясться.** This keeps the Greek order of the doublet and matches registered Mark 14:71 (ἀναθεματίζειν → клясться, ὀμνύναι → божиться).
- **23:16, 23:18 ἄν → если.** This matches registered Matt 5:31, 10:14 and Luke 9:5, and it repairs the old contradiction between the `s` and `t` reasons.
- **24:38 γαμίζοντες → выходили замуж.** The event is the same, seen from the bride's side. Printed TR reads ἐκγαμίζοντες, which has the same meaning, so under rule 9 the link stands. The note makes no TR claim.
- **Non-links kept.** 21:33 Ἄνθρωπος / некоторый (TR τις, KJV "a certain householder"). 23:25 ἀκρασίας / неправды (неправды does not mean "self-indulgence"; TR is the same as N1904, KJV "excess", and the Russian follows the variant ἀδικίας, as Slavonic неправды does). 15:17 ἀφεδρῶνα / вон (as registered Mark 7:19). 27:19 σοί / делай (делай is a verb that neither Greek text has). 22:16 ἀνθρώπων (as registered Mark 12:14 `s 20`). 24:2 ὅς / все#1 (as registered Mark 13:2). Each `s`/`t` reason in these verses is true.
- **Unchanged lines.** I read every other `g`, `s`, `t` and `h` line in the 53 verses and found no other wrong link, over-claim or false reason.

## Uncertain

- 25:9: the registered split of the negatives (`g 5 6 = чтобы`, `g 7 8 = не`) is arguable, since "чтобы не" could be read as rendering Μή ποτε and "недостатка" as rendering οὐ μὴ ἀρκέσῃ. I left those registered lines alone, because only ἀρκέσῃ was in question here.
- 27:32: one alternative is `g 3 4 = Киринеянина` with `h 4`, which would follow Acts 22:25 (ἄνθρωπον Ῥωμαῖον → Римского гражданина) and Titus 3:10. I chose `s 3` to match Matthew's own registered treatment of ἄνθρωπος before a noun. Either way, одного should not carry the link.
- 20:23 ἔστιν → от + зависит and 22:1 продолжая (joint) are defensible but close calls, as the author also noted. I kept both.
- 22:1: the registered εἶπεν → сказал / λέγων → говорить could also be swapped (πάλιν εἶπεν ≈ продолжая говорить). I did not change it, because it is not clearly wrong.
- 11:16 `t и`: printed TR reads καὶ προσφωνοῦσι (KJV "and calling"), so this и follows a TR καί. The present reason is true for N1904 but does not mention TR. I left it, because it is not false.
