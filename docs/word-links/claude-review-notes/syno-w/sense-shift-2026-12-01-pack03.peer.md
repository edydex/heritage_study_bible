# SYNO-W sense-shift pass (pack 03): peer review

Scope: all 53 verses of pack 03 (17 chapter files, Acts 4–20), read independently against the Nestle 1904 Greek, the printed TR and the Russian as given. I checked every author change, every hinted pair the author left unchanged, and every other line of each verse. My test for a link was strict: a Russian word is linked only when it renders the meaning of that Greek word (a shifted sense is fine). Standing in the same slot of a paraphrase is not enough, and neither is carrying a subject or modality that the Greek word implies. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` and the printed TR from memory. Precedents came from the registered SYNO-W dump (`work-03/reg/`: Luke 4:36, Luke 7:12, Luke 19:4, John 11:51, Acts 14:24, 2 Cor 5:17) and from the reviewed BSB rows for Acts 5, 7, 8, 11, 12, 17, 19 and 20 (`peer-03/ref/`).

The original `pack03.txt` is identical to the author's `pack03.orig.txt`. The peer pack (`peer-03/pack03.txt`, from the author's copy kept as `peer-03/pack03.author.txt`) was compiled with `pack.py apply`: 17 chapters, `chapters failing: 0`. Its compiled output matches the author's except `acts-5`, `acts-7`, `acts-17` and `acts-19`, and inside those only the five verses below differ. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Author changes checked | 30 verses: 33 new `g` lines (36 tokens), the 8:9 fold, the 16:13 TR reasons, and the narrowed `s`/`t` lines |
| Author changes confirmed | 25 verses unchanged by me (the content links and the four function-word links in 8:23, 12:8, 12:17 and 15:17) |
| Peer changes | 5 verses: 3 links reverted to `s` + `t` (5:35 μέλλετε, 17:21 ἕτερον, 19:14 τινος), 2 links narrowed (5:4 ты#0 left out, 7:26 из left out) |
| TR claims checked | About 20 (in reasons and in the author's notes), all correct; the author's 19:14 TR reading is correct, but it argues against the link (see below) |
| Totals after peer, against the original pack | 30 verses changed (26 with new links, 4 with reasons only: 5:35, 16:13, 17:21, 19:14); 33 Greek tokens newly linked in 30 new `g` lines; 30 `t` lines removed or narrowed |

## Changes made

- Acts 5:35 — `g 13 = вам` → `s 13` + `t вам` — "что вам … делать" has no word for "about to": вам is only the dative subject of the modal infinitive, so it carries the person of μέλλετε, not its meaning (registered Luke 19:4 keeps `t Ему` beside надлежало, and John 11:51 leaves μέλλω `s` before a Russian future).
- Acts 17:21 — `g 9 = охотнее` → `s 9` + `t охотнее` — охотнее means "more gladly" and turns "in nothing other than" into a statement of preference, so it stands where ἕτερον stood but does not render "other"; ἤ → как already carries the comparison (BSB's ἕτερον → "more" is different, because "nothing more than" keeps the exclusive sense).
- Acts 19:14 — `g 2 = какие-то` → `s 2` + `t какие-то`, both reasons naming TR — Russian "какие-то семь сынов" follows the printed TR ἦσαν δέ τινες υἱοὶ Σκευᾶ (Byzantine, Scrivener), where the indefinite is plural and on the sons, while N1904 τινος is singular and on Sceva; the referent differs, so under rule 9 and the pack-13 Acts 3:11 precedent this stays unlinked (the KJV "of one Sceva" is English idiom, from Tyndale's "certayne of the sonnes of one Sceva").
- Acts 5:4 — `g 1 = Чем ты владел` → `g 1 = Чем + владел` + `t ты#0` — владел renders μένον by the converse ("it remained yours" → "you owned"), but ты is only the owner put in subject position (σοί is already linked to твое), and the verse's other Russian subject pronouns (ты#1, Ты) are `t` as well.
- Acts 7:26 — `g 5 = из них` + `t некоторые` → `g 5 = них` + `t некоторые из` — них renders αὐτοῖς (the same people, as BSB links αὐτοῖς → "Israelites"), but из is the partitive governed by the added некоторые, not a rendering of the dative.

## Author decisions confirmed (not obvious)

- **Acts 5:17, οὖσα → принадлежавшие к.** The reviewed BSB row links οὖσα → "who belonged to" in the same verse. The identifying "being (the sect)" is rendered as membership, with к folded in as the verb's own preposition.
- **Acts 8:23, ὄντα → исполненного and εἰς → в.** "Being in the gall" becomes the converse "filled with the gall"; the single εἰς is rendered only before узах. TR has the same words (KJV "thou art in the gall").
- **Acts 11:29, τις → своему.** The reviewed BSB row links τις → "his" (each according to his ability). The pronoun keeps its referent and only moves from subject to possessor when εὐπορεῖτο becomes the noun достатку, so the link stands under the pronoun rule (same referent, TR the same).
- **Acts 12:15, οὕτως ἔχειν → свое.** Both are anaphoric to her claim: "insisted that it was so" becomes "held to her own". That is the same content, not a supplied object.
- **Acts 5:7, διάστημα → через, and Acts 11:23, προθέσει → искренним.** The reviewed BSB rows link the same nouns to "later" and "with all", so a noun rendered by a preposition or a qualifier is linked in this verse pair already.
- **Acts 5:3, ἐπλήρωσεν → вложить and Σατανᾶς → сатане; `t ты допустил`.** вложить is Satan's action on the heart, and сатане is the same name in the dative. "ты допустил" has no word in N1904 or TR (KJV "why hath Satan filled thine heart"). σε correctly stays `s`, because ты is the subject of the added verb.
- **Acts 9:11, ἰδού → теперь.** Synodal uses теперь for ἰδού again in 2 Cor 5:17, and registered Luke 7:12 links ἰδού → тут.
- **Main-verb sense shifts.** 4:10 поставлен, 5:5 and 5:11 объял, 5:24 значило, 8:33 совершился, 9:21 гнал, 9:27 пришел, 14:18 убедили, 15:17 возвестится + между, 18:14 умысел, 19:19 драхм and 20:3 возмущения are each the only rendering of their Greek word, in the same role. These match the Luke 8:23 and Acts 2:17 precedents, and TR has the same word in every one.
- **Acts 7:35 σὺν χειρί → чрез, 8:9 προϋπῆρχεν → Находился + перед тем, and 12:8, 12:17 καί → Потом.** These are correct. The TR claims are correct as well (ἐν χειρί; KJV "beforetime").
- **TR claims, all correct.** 5:5 ταῦτα, 5:24 ἱερεύς, 5:36 προσεκολλήθη, 5:39 δύνασθε and αὐτό, 7:26 ὑμεῖς, 7:31 πρὸς αὐτόν, 7:38 ἡμῖν, 12:13 τοῦ Πέτρου, 16:13 ἐνομίζετο and πόλεως, 19:33 προεβίβασαν, 19:37 ὑμῶν, 20:7 τῶν μαθητῶν, and 20:32 τῷ Θεῷ, ἀδελφοί and ὑμῖν.
- **Unchanged hinted pairs.** I agree with every non-link the author kept. 13:34 μέλλοντα stays `s` beside the Russian future, for the same reason as my 5:35 reversal, and 12:15 ἐστιν stays `s` beside the presentative это.

## Uncertain

- Acts 17:21: a reader who counts the comparative ending of охотнее as the Russian form of "other … than" could defend the author's link. I reverted it because the word's meaning ("more gladly") is not ἕτερον's meaning.
- Acts 5:17 οὖσα and 8:23 ὄντα link a copular participle to a content participle. The BSB precedent covers 5:17. 8:23 rests on the converse relation, and the link is defensible but not certain.
- Acts 5:3 keeps `t в` in "вложить в сердце", while 5:17 folds к into "принадлежавшие к". Both are within SYNO-W practice, and I left them as they are.

## Follow-ups outside the pack (not edited)

- Registered Luke 4:36 has `s 12` λόγος beside `t значит` ("что это значит" for Τίς ὁ λόγος οὗτος). It may be another sense-shift pair for a later pass.
- 2 Cor 5:17 ἰδού / теперь (pack 02) should match Acts 9:11.
