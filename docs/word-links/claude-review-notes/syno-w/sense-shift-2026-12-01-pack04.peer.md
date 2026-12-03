# SYNO-W sense-shift pass (pack 04): peer review

Scope: all 54 verses of pack 04 (26 chapter files: Acts 21–28, Colossians, Ephesians, Galatians, Hebrews 3–10). I read each verse against the Nestle 1904 Greek, the printed TR and the Russian as given. I checked every author change, every hinted pair the author left unchanged, and every other line of each verse. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and against the printed TR from memory. Precedents were read in the registered dumps (`syno2/work-12/regall/`).

The original pack (`syno3/pack04.txt`) is identical to the author's `pack04.orig.txt`. The peer pack (`peer-04/pack04.txt`, from the author's copy kept as `peer-04/pack04.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 26 chapters, `chapters failing: 0`. The compiled output matches the author's except `galatians-4.json`, `hebrews-3.json` and `hebrews-5.json`. Nothing was registered. There were no `KEEP` blocks in the pack.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 54 |
| Author changes checked | 28 verses: 22 new `g` links (24 Greek tokens), 3 TR reasons rewritten, 2 `h` repairs, 2 false reasons corrected, 1 `t` fold |
| Author changes confirmed | 25 verses unchanged by the peer |
| Peer changes | 3 verses (Gal 4:8, Heb 3:2, Heb 5:8): 2 links reverted to `s` + `t`, 1 link narrowed, 2 `t` lines restored, 3 `s` lines restored |
| Totals after peer, against the original pack | 26 verses changed; 21 Greek tokens newly linked in 20 new `g` lines; 21 `t` lines removed and 1 added (Acts 23:27 его); 1 token unlinked from a group (Acts 26:2 ὑπό) |
| TR claims checked | 11 named claims, all correct (Acts 21:13 ἀπεκρίθη δέ, 21:22 δεῖ πλῆθος συνελθεῖν, 21:36 κρᾶζον, 23:6 Φαρισαίου, 23:27 ἐξειλόμην αὐτόν, 24:21 ὑφ’ ὑμῶν, 28:25 ἡμῶν, 28:26 λέγον, Eph 5:17 συνιέντες, Eph 5:19 ἐν τῇ καρδίᾳ, Heb 8:4 ἱερέων) |

## Changes made

- Gal 4:8 — `g 7 10 = которые` → `g 7 = которые` + `s 10` (original reason restored) — the article τοῖς that makes the participle a substantive is rendered by the relative, as registered 1 Thess 2:15 and 2 Cor 12:21 link the article of a participle to которые, but которые does not render the meaning "being" of οὖσιν, which has a zero copula (as ὤν stays `s` beside ὁ → Кто in John 8:47).
- Heb 3:2 — `g 1 = Который` → `s 1` + `t Который` (original reasons restored) — Который only carries the subject (Jesus) that the participle implies, and with a zero copula nothing renders ὄντα "being"; the brief's strictness rule excludes such links, and registered SYNO-W keeps a participle of εἰμί `s` beside a `t` pronoun (Phlm 1:9 ὤν / я) and leaves который `t` in a verbless relative clause (2 Cor 8:22).
- Heb 5:8 — `g 1 = Он` → `s 1` + `t Он` (original reasons restored) — Он is the supplied subject of the verbless хотя clause, not a rendering of ὤν, and the concessive force already has its link (καίπερ → Хотя).

Why only participles: the zero-copula rule links a finite ἐστιν/ἐσμέν to the Russian pronoun because the person ending is part of the verb (rule 4). That rule is registered (Heb 5:13 `g 10 = он`) and is kept in this pack (Heb 8:6 он, Eph 2:10 мы, Acts 23:27 он). A participle has no person ending, so the Russian pronoun is only the subject it implies. The same pack keeps `t они` for the participle ἀνασταυροῦντας in Heb 6:6.

## Author decisions confirmed (not obvious)

- **Acts 21:3, ἦν → надлежало.** In the futuristic periphrasis "was to unload" (KJV "was to unlade"), the finite auxiliary is rendered by the finite past modal, and сложить already renders the participle. The original `s` reason itself said the Russian "replaces the copula frame by a necessity frame". Registered SYNO-W links μέλλω → надлежало in Luke 9:31 and 19:4 the same way.
- **Acts 21:13, τότε `s` and Но `t` as TR δέ.** Byzantine/TR ἀπεκρίθη δὲ ὁ Παῦλος (Slavonic Отвѣща же). KJV "Then" cannot show the word, but it does not contradict it. хочу stays `t`, because it is a second, different readiness verb and not a repeat of готов.
- **Acts 21:36, Αἶρε → смерть.** "Away with him" is a cry for his death, and the same verb in 22:22 is already linked to истреби.
- **Acts 23:27.** Both changes are confirmed: μέλλοντα → готовы были, and его unlinked from ἄνδρα to `t` for TR αὐτόν (KJV "rescued him"), as rule 9 says never to link a TR-only word.
- **Acts 26:2, μέλλων → могу.** Registered SYNO-W links μέλλω to shifted modals (хотел, надлежало, имел in Heb 11:8, имели in John 7:39). The ὑπό repair is correct, because Иудеи is the subject of the active verb.
- **Acts 27:21, `h 3 = как`.** The pre-existing group links как with the genitive-absolute participle, which matches the когда groupings elsewhere (Acts 28:25 in this pack). The heads now point to two different tokens.
- **Col 2:19, ἐπιχορηγούμενον → будучи соединяемо.** Synodal reads ἐπιχορηγ- as "joining" again in Eph 4:16 (ἐπιχορηγίας → скрепляющих, already linked).
- **Eph 2:10, περιπατήσωμεν → нам исполнять.** исполнять renders the verb ("walk in works" = "carry them out"), and нам is its subject, which rule 4 allows in the link. This is unlike a link of the subject alone.
- **Eph 2:20, ὄντος → имея.** "Christ being the cornerstone" → "having Christ as the cornerstone" is a converse predicate of the same predication, not a supplied word. Registered SYNO-W links ὄντ- to such frames (Acts 18:12 во время, 1 Cor 12:12 хотя, Acts 21:8 одного).
- **Gal 2:10, αὐτὸ τοῦτο → в точности with `h 8`.** This is a unit idiom (Phil 1:6 precedent), whose emphasis is what the adverb renders.
- **Heb 9:5, ἔστιν → нужно.** The impersonal modal predicate shifts from "possible" to "needed" in the same slot (KJV "we cannot").
- **Heb 9:8, ἔτι → доколе.** The old `s` reason itself said Russian "conveys that duration" with the clause, and μήπω already has еще не.
- **Heb 10:28, наказывается folded.** "наказывается смертью" is one paraphrase of the finite "dies" (put to death), like "был при смерти" for ἤμελλεν ἀποθνήσκειν in John 4:47.
- **Heb 10:39, ἐσμέν → стоим.** This follows rule 7: the copula, stated once in Greek, is explicit only in the second Russian clause, and copulas are linked to shifted verbs elsewhere (оставался, пребывали).
- **Eph 5:10 and 5:17, title swaps.** These stay `s`/`t`, as in registered Col 1:10, 1 Thess 4:1 and Eph 1:15.
- **Rewritten reasons.** All rewritten reasons are true: Acts 24:21 (слово is the accusative object of нашли in 24:20), Col 4:6 (ὑμᾶς is the subject of ἀποκρίνεσθαι) and Heb 8:9 (взял has no person ending).
- **Unchanged lines in all 54 verses.** I found no other wrong link, over-claim or false reason.

## Uncertain

- Gal 4:8 could also go back to the original (`s 7`, `t которые`), if the series wants a Russian relative before a supplied head noun (богам) to stay unlinked. I kept the article link because the registered article → relative pattern does not depend on the head noun.
- Heb 3:2 is the closest call. Registered 1 Tim 1:13 and Col 2:13 fold который into the participle's link (который + был, которые были), so a zero-copula version could be argued by extension. I reverted it because the Russian has no word for "being" here.
- Acts 26:2 могу (ability for "being about to") and Heb 9:5 нужно (necessity for "possible") are the loosest sense shifts kept. Both are the only Russian word in the slot of the Greek modal predicate.
- Acts 21:13 хочу: rule 7 could be stretched to link it with готов as a shifted repeat of ἑτοίμως ἔχω. I left it `t`, because it is a different verb.
- Acts 25:4 μέλλειν stays `s` beside g 15 = отправится. John 18:32 would group μέλλω with the Russian future, but John 11:51 keeps it `s`, and no `t` word is involved here.
