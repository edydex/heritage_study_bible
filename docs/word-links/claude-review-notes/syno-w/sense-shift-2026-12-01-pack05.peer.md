# SYNO-W sense-shift pass (pack 05): peer review

Scope: all 53 verses of pack 05 (18 chapter files: Hebrews 11–12, James 1–3 and 5, John 1–14). I read every verse against the Nestle 1904 Greek, the printed TR and the Russian as displayed. I checked every author change, every hinted pair the author left unchanged (`hints.json`), and every other line for meaning. TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (read only) and the printed TR from memory. Precedents were read in the registered dumps (`syno2/work-12/regall/`): Mark 15:9, Acts 9:21, John 6:42, Luke 4:22, Matt 13:22, 1 Tim 4:16, 2 Cor 5:14, and the zero-copula rule of `split-pairs-2026-11-20.md` and its peer note.

The original `pack05.txt` is identical to the author's `pack05.orig.txt`. The peer pack (`peer-05/pack05.txt`, from the author's copy saved as `peer-05/pack05.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 18 chapters, `chapters failing: 0`. The compiled output equals the author's except `john-8.json` and `john-12.json`. Nothing was registered. No `KEEP` block is in the pack.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 (18 chapter files) |
| Author changes checked | 33 verses: 39 newly linked Greek tokens in 36 new `g` lines, 2 relinks (John 7:25, 9:8 οὗτος → это), 1 over-claim removed (John 1:26), 1 fold (John 11:44), 5 TR reasons rewritten, 3 `s` reasons narrowed |
| Author changes confirmed | All 39 new links and all other fixes; 1 link narrowed (John 8:6), 1 note reworded (John 12:11) |
| TR claims checked | 14, all correct (see below) |
| Peer changes | 2 verses: 1 over-claim removed (a supplied word unlinked, 1 `t` line added), 1 misleading note reworded |
| Totals after peer | 39 Greek tokens newly linked in 36 new `g` lines against the original pack; 35 `t` lines removed and 4 added (Heb 12:17 отца, John 7:25 Тот, John 9:8 тот, John 8:6 что-нибудь) |

## Changes made

- John 8:6 — `g 6 = найти что-нибудь` → `g 6 = найти` + `t что-нибудь` — что-нибудь is the object Russian supplies for найти and has no Greek referent (ἔχωσι takes only the infinitive κατηγορεῖν, rendered к обвинению), so linking it to ἔχωσι over-claimed; the author's own note marks the matching "(grounds)" as supplied.
- John 12:11 — `g 4` note "ὑπῆγον "were going away" (from the Jews)" → "is rendered from the other end of the movement" — τῶν Ἰουδαίων is the partitive "many of the Jews" (многие из Иудеев), so "going away from the Jews" misdescribed the Greek; the link itself is kept.

## Author decisions confirmed (not obvious)

- **Zero copulas linked to the subject pronoun (Jas 2:11 γέγονας → ты#1, John 7:22 ἐστίν → оно, John 8:44 ἐστίν → он#1).** These follow the established rule (2026-11-20 pass, Heb 5:13, Luke 14:31; Jas 4:11 εἶ → ты#1 is the same construction): the Russian copula is zero, Greek has no explicit subject, and the pronoun is the subject of exactly that clause. They are not the μέλλετε → вам case, which linked a lexical verb to its subject. Perfect γέγονας is copular here ("thou art become", KJV) and Russian keeps only the present state.
- **John 1:26, сказал moved from ἀπεκρίθη to λέγων.** сказал renders "saying" and в ответ renders "answered"; registered Mark 15:9 (ἀπεκρίθη αὐτοῖς λέγων → "сказал им в ответ") splits it the same way, and John 1:48 and 9:30 in this pack do too.
- **John 7:25 and 9:8, οὗτος → это with Тот/тот `t`.** In "не Тот ли это, Которого…" это is the subject and Тот the supplied head of the relative, as in registered Acts 9:21 (`g 8 = это`, `t тот ли`), John 6:42 and Luke 4:22.
- **John 8:28 ταῦτα → так.** The resumptive object of the καθώς clause is rendered by the correlative manner adverb, as registered 1 Tim 4:16 (τοῦτο → так) and 2 Cor 5:14 (τοῦτο → так); Slavonic has сия here and Synodal replaced it with так. John 5:30 так correctly stays `t` because the Greek has no resumptive.
- **John 7:36 ἐστιν → значат.** A τίς ἐστιν question about a saying asks for its meaning; registered Matt 13:22 (ἐστιν → означает) is the precedent.
- **Heb 12:17, μετανοίας → переменить мыслей and τόπον … εὗρεν → мог.** μετάνοια is literally "change of mind"; τόπον εὑρίσκειν means "find opportunity" (BDAG τόπος 4), so "could" renders its lexical meaning, not an implied modality. Only отца is a Russian addition.
- **Heb 12:13 τροχιὰς ποιεῖτε → ходите** (the light-verb phrase "make tracks" as one unit, ὀρθάς → прямо already linked) and **Jas 3:5 μεγάλα αὐχεῖ → много делает** (one unit; printed TR has the single verb μεγαλαυχεῖ).
- **Jas 3:12 ἁλυκόν → соленую.** The same word is moved from N1904's subject to an attribute of the water, as in printed TR; like 2 Cor 3:7 θανάτου → смертоносным.
- **Heb 11:16 называя Себя.** Себя is the analytic reflexive that turns active "calling" into the passive sense of ἐπικαλεῖσθαι, and it refers to the same God; it is not a supplied object (unlike что-нибудь in John 8:6).
- **Pronoun ↔ noun links (John 5:28 αὐτοῦ → Сына Божия, John 10:12 αὐτά → овец#1, John 12:30 ὑμᾶς → народа, John 6:5 οὗτοι → их, John 8:44 ὑμεῖς → Ваш, John 9:8 αὐτόν → он).** In each the referent is the same and TR has the same word (KJV "his voice", "catcheth them", "for your sakes", "these", "Ye are", "had seen him"); the 9:8 pronoun is the proleptic object that Russian moves into the ὅτι clause.
- **John 11:13 κοιμήσεως τοῦ ὕπνου → сне обыкновенном** as one phrase, since the doubled noun marks natural sleep against the euphemism of 11:11, and **John 11:44 погребальными пеленами** for κειρίαις ("graveclothes", KJV).
- **John 12:11 ὑπῆγον → приходили and John 7:21 ἀπεκρίθη → продолжая речь.** The reversed direction is the same case as Luke 8:23 κατέβη → поднялся; ἀποκρίνομαι also means "speak up, continue".
- **Left-unchanged verses.** I agree with all 20 (Heb 12:26 такое and Который are supplied around the quotation; John 4:35 поспели is a doublet of λευκαί; John 5:10 сегодня is not a pronoun; John 14:21 Сам is extra because явлюсь already contains the reflexive).
- **TR claims, all correct.** Heb 11:11 no στεῖρα, ἔτεκεν (KJV "was delivered of a child"); Heb 11:37 verb order ἐπρίσθησαν, ἐπειράσθησαν; Jas 3:5 μεγαλαυχεῖ, ὀλίγον; Jas 3:12 οὕτως οὐδεμία πηγή … καί (KJV); John 1:26 δέ (KJV "but"); John 4:42 ὁ Χριστός; John 4:51 οἱ δοῦλοι αὐτοῦ, καὶ ἀπήγγειλαν, σου (KJV); John 5:30 Πατρός; John 6:23 ἄλλα δέ (KJV "other boats"); John 8:28 αὐτοῖς, μου; John 9:8 τυφλός (KJV "blind"); John 10:12 ὁ μισθωτὸς δέ, τὰ πρόβατα after σκορπίζει (KJV); John 11:44 καὶ ἐξῆλθεν (KJV); John 14:10 αὐτός (KJV "he doeth").

## Uncertain

- John 6:15 нечаянно stays `t`; with взять it renders the sudden seizing of ἁρπάζειν, so a fold into `g 7` is arguable (the author lists it too), but the `t` reason is true.
- John 4:51 На дороге for καταβαίνοντος keeps "being on the way" but loses "going down"; I accept it as an adverbial rendering of the genitive absolute, like John 6:23 по благословении.
- John 12:26 `t Мой#1` says printed TR has no μου with ὁ πατήρ while the KJV says "my Father"; I believe the reason is right from memory of the printed TR, but the KJV cannot confirm it.
- The new multi-token groups (Heb 12:13, 12:17, Jas 3:5, John 11:13) have no `h` line; it is optional, and `h 16 = сне` in John 11:13 would keep ὕπνος as the head of сне.

## Follow-ups outside the pass (not edited)

- John 9:30 καί(18) `s` / а `t`: "а Он отверз" renders the adversative καί (KJV "and yet"), a connective split pair to add to the author's list.
- Registered Acts 9:21 (outside the pack) still has πορθήσας `s` / гнал `t`, the same sense-shift class.
