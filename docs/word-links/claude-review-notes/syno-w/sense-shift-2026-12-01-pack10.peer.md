# SYNO-W sense-shift pass (pack 10): peer review

Scope: all 34 verses of pack 10 (17 chapter files: Philemon 1, Philippians 3–4, Revelation 2–21, Romans 1–15). I read each verse against the Nestle 1904 Greek, the printed TR and the Russian as displayed. I checked every author change, every hinted pair in `hints.json` that the author left unchanged, and every other `g`, `s`, `t` and `h` line for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. Precedents were read in the registered dumps (`syno2/work-12/regall/`) and in the pack 03, 04 and 13 peer notes.

The original pack (`syno3/pack10.txt`) is identical to the author's `work-10/pack10.orig.txt`. The peer pack (`peer-10/pack10.txt`, from the author's copy `peer-10/pack10.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 17 chapters, `chapters failing: 0`. The compiled output matches the author's except `romans-9.json`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 34 |
| Author changes checked | 16 verses: 12 new `g` lines (16 Greek tokens newly linked) in 11 verses, 1 link moved (Phil 3:21), 1 over-claim removed (Rom 2:3 Неужели), 5 instruction-like notes rewritten (Rev 17:11 `g 20`, Rev 18:19 `g 1 3`, Rom 9:10 `h 9`, Rom 15:16 `h 24`, Rom 15:24 `h 0`) |
| Author changes confirmed | All new links and the Rom 2:3 and Phil 3:21 fixes; 1 rewritten `h` line corrected (Rom 9:10) |
| Hinted pairs left unchanged by the author | 23 verses and 10 leftover items in changed verses; all confirmed |
| TR claims checked | 14, all correct |
| Peer changes | 1 verse (Rom 9:10): 1 `h` head moved from a pronoun to the verb |

## Changes made

- Rom 9:10 — `h 9 = она // …ἔχουσα carries Rebecca as subject, which Russian writes as она.` → `h 9 = зачала // In the idiom κοίτην ἔχουσα "having conceived", the participle is the verbal head rendered by the finite зачала.` — она only carries the subject the participle implies (Rebecca is already linked as с Ревеккою), so making it the participle's study head is the pronoun-only link that the strictness rule and the participle rule (Phlm 1:9; pack 04 peer Heb 3:2, 5:8) exclude; the author's new note states exactly that reasoning, and the `g 8 9` group itself is unchanged.

## Author decisions confirmed (not obvious)

- **Phil 3:21, ἐνέργειαν → действует, δύνασθαι → силою.** "Силою, которою Он действует" swaps the parts of speech of "the working whereby he is able" (KJV): действ- renders ἐνεργ- and сила renders "being able", as in Eph 3:7 "по действию силы Его" (ἐνέργειαν … δυνάμεως); the old link of ἐνέργειαν to силою was positional only.
- **Rev 2:6, ἔχεις → в тебе.** Registered SYNO-W links "you have" to the bare possessor phrase in more than ten verses (John 4:11, Luke 12:19, Mark 4:40 у тебя / у вас), and "в тебе" is the same possession expressed as inherence; хорошо is an added evaluation (KJV "this thou hast"), so `t хорошо` is right.
- **Phlm 1:9, τοιοῦτος → не иной кто.** The correlative pronoun of ὡς (→ как) is rendered by the correlative "none other … than", with a shift from quality to identity; ὤν stays `s` and я stays `t`, as the registered verse and the participle rule require.
- **Rev 3:9, διδῶ → сделаю#0.** TR has the same verb (δίδωμι), and the KJV also renders it "I will make"; сделаю#0 is the only verb of the first clause.
- **Rev 18:19, χοῦν → пеплом.** It is the only rendering of the thrown substance, shifted to the Russian mourning idiom (KJV "dust"); this is a sense shift of the same object, not a different referent.
- **Rev 7:16, πέσῃ → будет палить.** It is the clause's only predicate, with the same subject (солнце) and object (их); KJV "light on" confirms that TR has the same verb.
- **Rev 3:4, ὀνόματα → человек and εἰσιν → они.** These match registered Acts 1:15 (`g @1:15 15 = человек`) and Rev 16:6 (`g 12 = они#1`); εἰσιν is a finite copula, so README rule 4 applies.
- **Phil 4:10, вам folded into the ἠκαιρεῖσθε group.** вам carries the verb's own second person as a dative experiencer, and the verse's other subject pronouns are folded too; this differs from Acts 5:4 (pack 03 peer), where ты was the owner σοί, not the person of μένον.
- **Phil 4:8, εἴ τις → что#6 только.** The generalizing "whatever" renders the indefinite "if (there is) any", and the compiled phrase takes the second только (occurrence 1).
- **Phil 3:8, ἀλλὰ μὲν οὖν γε → Да.** The emphatic cluster is one unit (KJV "Yea doubtless"), like registered μενοῦνγε → Напротив (Rom 10:18) and → А (Rom 9:20).
- **Rom 2:3, Неужели out of the λογίζῃ link.** Неужели only marks the rhetorical question; neither N1904 nor TR has a particle (KJV "And thinkest thou this").
- **Rom 9:10, ἑνός stays `s`.** "в одно время" reads "from one (man)" as one conception or time, the Slavonic interpretation (от единаго ложа, from memory); the referent changes from Isaac to a time, which the brief and the pack 13 peer (αὐτούς/там) keep unlinked.
- **Rev 3:10, μελλούσης stays `s` beside придет.** Registered SYNO-W is mixed here: John 11:51, John 12:33 and Acts 13:34 leave μέλλω `s` before a Russian future, and Matt 24:6 and John 18:32 join it; придет is already linked, so this is not a split pair.
- **TR claims, all correct.** Phil 3:6 no Θεοῦ (KJV "persecuting the church"); Phil 3:21 εἰς τὸ γενέσθαι αὐτό (KJV "that it may be fashioned"), ἑαυτῷ; Phil 4:8 no μου; Rev 2:17 φαγεῖν ἀπό (KJV "to eat of"), no "to hear"; Rev 7:14 no μου (KJV "Sir"); Rev 7:15 no νῦν; Rev 3:9 δίδωμι; Rom 2:3 no particle; Rom 9:7 no saying verb; Rom 9:10 "by one"; Rom 15:16 no Θεῷ after εὐπρόσδεκτος; Rom 15:24 ἐλεύσομαι πρὸς ὑμᾶς (KJV "I will come to you").
- **Note rewrites (Rev 17:11, Rev 18:19, Rom 15:16, Rom 15:24).** Each is now one factual sentence and is accurate.

## Uncertain

- Rom 9:10 ἑνός / одно#1: the numeral meaning "one" is the same and only what it counts changes, so `g 7 = одно#1` with a note would also be defensible; I kept the series' rule for changed referents.
- Rom 9:10 `h 9`: κοίτην (8) could serve as the head of зачала instead; I kept the token the original reviewer chose and only replaced the pronoun target.
- Rev 2:6: `g 2 = в тебе хорошо` (the whole recast predicate) is the alternative; the author's narrower link matches the у тебя precedents.
- Rev 3:10 μελλούσης could be joined to придет (`g 16 17`) under rule 3, as Matt 24:6 and John 18:32 do; I left it because both practices are registered.
- Participle groups that fold a supplied subject pronoun with a Russian finite verb (Rev 21:12 `Он + имеет#0`, Rom 15:20 `я старался`, Rom 9:10 `когда она зачала`) are pre-existing and match registered 1 Tim 1:13 and Col 2:13; unlike Phlm 1:9 or Heb 3:2, a verb renders the participle there, so I left them.
- Rom 2:1 `другого#0 + другого#1 + другого#2` (README rule 7) and Phil 3:8 `t все#1`, Rev 17:11 `t которого`, Rev 21:17 `t мера` (repeats kept `t`) handle understood-again words in two ways within one pack; neither is wrong.
- Phil 3:8 `t от` could be folded into the ἐζημιώθην group, as registered Heb 12:16 folds "отказался от", but here от stands apart from the verb.
- Several pre-existing notes (Rom 1:32, 2:1, 2:28, 3:8, 9:7, 9:10 `g 8 9`, Rev 17:11 `s 16`, Rev 14:17 `g 11`) still use declarative process wording ("is retained", "is invented"); they are not imperatives and not false, so they were left (audit batch 1 minor 10: harmless).
