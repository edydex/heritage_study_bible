# SYNO-W sense-shift pass (pack 02): peer review

Scope: all 52 verses (25 chapter files) of pack 02, checked from scratch against Nestle 1904, the printed TR and the Russian as given. Every author change, every hinted pair the author left unchanged (`hints.json`) and every other `g`, `s`, `t` and `h` line was read for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` and the printed TR. Precedents were read in the registered dumps (`syno2/work-12/regall/`), in a `totext --all` dump of reviewed KJV 2 Peter 1 and of reviewed BSB 2 Corinthians 12 (`peer-02/ref/`), and in `split-pairs-2026-11-20.md` and its peer note (zero copula → pronoun rule).
The peer pack (`peer-02/pack02.txt`, from the author's `work-02/pack02.txt`, kept as `peer-02/pack02.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 25 chapters, `chapters failing: 0`. The compiled output equals the author's except `2-corinthians-13.json`, `2-peter-1.json`, `2-timothy-2.json` and `acts-1.json`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 52 |
| Author changes checked | 33 verses: 40 new `g` lines (45 Greek tokens), 4 new `h` lines, 4 rewritten `h` notes or TR reasons plus 3 consequential rewordings, 1 rule-7 repeat (2 Tim 3:14 что) |
| Author changes confirmed | 30 of the 33 verses left exactly as the author made them; 2 author links reversed (2 Pet 1:14, 2 Pet 1:20; the 1:20 `h 9` rewrite is kept) and 1 narrowed (Acts 1:18) |
| TR claims checked | About 38, every TR claim in the pack (the author's and the older reasons), all correct |
| Peer changes | 5 verses: 2 links removed, 1 link narrowed, 1 new link (2 Tim 2:14 ἐπ’), 1 `t` word folded into its phrase (2 Cor 13:1 раз) |
| Totals after peer, against the original pack | 44 Greek tokens newly linked in 39 new `g` lines; no token unlinked; `t` lines 167 → 134; `s` lines 146 → 112 |

## Changes made

- 2 Pet 1:14 — `g 3 = должен` → `s 3` + `t должен` — должен adds a modal "must" that ἐστιν "is" does not have; Russian recasts the clause (ἀπόθεσις → оставить, ταχινή → скоро), and registered SYNO-W leaves such added modals `t` (2 Cor 3:8 должно beside ἔσται, Rom 6:5 должны beside ἐσόμεθα).
- 2 Pet 1:20 — `g 10 = нельзя` → `s 10` + `t нельзя` — нельзя "it is impossible" adds possibility, which γίνεται "comes about" does not express, and the negative οὐ is already in никакого; it stands only where the verb stood in the recast clause.
- Acts 1:18 — `g 13 = чрево его` → `g 13 = чрево` + `t его#0` — чрево renders μέσος "in the middle", but его names Judas, who in Greek is only the subject of ἐλάκησεν, so linking it to the adjective over-claims.
- 2 Cor 13:1 — `g 0 = В третий` + `t раз` → `g 0 = В третий + раз` — раз belongs to the phrase that renders adverbial Τρίτον, exactly as registered 2 Cor 12:14 (`g 1 = в третий раз`, same Τρίτον τοῦτο), John 21:14, 21:17 and Luke 23:22 link it.
- 2 Tim 2:14 — `s 8` + `t к#0` → `g 8 = к#0` — ἐπ’ οὐδὲν χρήσιμον "to no use" keeps its preposition as к (пользе), parallel to ἐπὶ καταστροφῇ → к#1 in the same verse (KJV "to no profit, but to the subverting"); the old `t` reason itself named the Greek preposition.

The last two are outside the strict sense-shift class (a `t` noun folded into its phrase, and a preposition pair). They are independent of every other line and can be reverted separately if the pack is to stay limited to content-word pairs.

## Author decisions confirmed (not obvious)

- **Zero copula → pronoun (1 Tim 6:2 они#0 and они#1, 2 Cor 3:3 вы#1, 2 Cor 12:11 я).** This is the rule accepted in `split-pairs-2026-11-20.peer.md` (1 John 3:19, Heb 5:13, Luke 14:31 and others): the Russian copula is zero, the Greek clause has no subject pronoun, and the Russian pronoun is the subject of exactly that clause. It differs from μέλλετε → вам because Russian has no verb at all there. 1 Tim 6:2 они#1 is the edge case: the Greek clause has a noun-phrase subject (οἱ … ἀντιλαμβανόμενοι), but Russian turned it into a third predicate, so the pronoun is again the only carrier of the copula's person.
- **1 Tim 4:3 ἀπέχεσθαι → употреблять.** Russian resolves the zeugma by putting "to consume" under запрещающих, so "forbidding to consume" renders "(commanding) to abstain"; the antonym is the only rendering of the verb and the note says so (KJV "commanding to abstain").
- **1 Tim 5:17 ἀξιούσθωσαν → должно оказывать.** Unlike 2 Pet 1:14, the modal here carries the imperative mood of the Greek verb, and оказывать (честь) carries its lexical content, as registered 1 Tim 6:2 links δουλευέτωσαν → должны + служить.
- **2 Cor 7:15 ἐστιν → расположено.** "Is (in affection) toward you" → "is disposed toward you" lexicalizes the directional sense of εἰμί εἰς, like registered ἐστιν → находится and → принадлежит; it adds no modality, unlike должен and нельзя above.
- **2 Cor 3:3 σαρκίναις → плотяных; καρδίαις/сердца stays split.** σαρκίναις is the same form in both texts and can agree with πλαξίν in N1904 too, so the link is safe; сердца follows the TR genitive καρδίας (KJV "fleshy tables of the heart"), and both reasons say so.
- **2 Cor 11:6 ἐν πᾶσιν → совершенно; известны stays split.** "Во всем совершенно" renders the doubled ἐν παντὶ … ἐν πᾶσιν; известны follows TR φανερωθέντες (KJV "made manifest … in all things"), which differs in meaning from the N1904 active, not only in form.
- **2 Cor 12:2 τοιοῦτον → который.** Same referent and same role (the one caught up); BSB links τὸν τοιοῦτον → "who" in this verse.
- **2 Cor 12:8 удалил его, 2 Tim 3:14 тебе вверено, 2 Cor 3:3 вы#0 показываете собою.** Each pronoun is the Greek verb's own built-in subject recast by a voice change, so rule 4 lets it stay with the verb; this is why Acts 1:18 его#0 (a possessor, not the adjective's own person) was split instead.
- **Acts 1:21 εἰσῆλθεν → пребывал, ἐξῆλθεν → обращался.** The coordinated idiom is rendered by a coordinated pair with the same subject; the notes state the idiom, so the one-to-one mapping is acceptable.
- **2 Cor 5:17 ἰδού → теперь, Acts 3:17 καὶ νῦν → Впрочем, 2 Cor 5:2 ἐν τούτῳ → Оттого.** Registered precedents confirmed: Luke 7:12 тут and Luke 11:41 тогда for ἰδού; Acts 22:16 and 7:34 Итак for καὶ νῦν; Acts 24:16 Посему for ἐν τούτῳ.
- **Unchanged verses.** Apart from 2 Cor 13:1 and 2 Tim 2:14, every non-link the author kept in the 19 verses the author did not change holds: supplied head nouns (дело, люди, брат, приношений), frames (во время, когда, Если, то вы), added words (теперь in Acts 2:15, всякую, некоторыми, уже), and supplied names (2 Cor 12:9 Господь, since TR also has only εἴρηκε).

## Uncertain

- 1 Tim 4:3 употреблять is a link to an antonym; a stricter reading could keep it `t`.
- Acts 2:31 προϊδών → прежде renders only the προ- of the participle ("seeing" is lost); I kept it because прежде is its only trace and the note is accurate.
- 2 Cor 1:8 оставить (in "оставить в неведении" for ἀγνοεῖν) and 2 Pet 3:4 стали (in "стали умирать" for ἐκοιμήθησαν) stay `t`; registered SYNO-W is mixed on folding such parts of an idiomatic Russian predicate, so I left them.
- 2 John 1:6 `g 1 = в том`: the в could go with состоит (the verb governs it); the grouping is not wrong.

## Follow-ups outside the pack (not edited)

- 2 Cor 2:7 μή πως / дабы … не: `t дабы` + `s 8` πως could become `g 7 8 = дабы + не` as in 1 Cor 9:27 (function-word pair).
- 2 Cor 12:2 τόν(22) could join τοιοῦτον in `g 22 23 = который`, as BSB does (article line, out of scope).
