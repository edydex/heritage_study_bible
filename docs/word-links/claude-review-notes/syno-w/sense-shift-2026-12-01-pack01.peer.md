# SYNO-W sense-shift pass (pack 01): peer review

Scope: all 53 verses of pack 01 (28 chapter files, 1 Corinthians through 1 Timothy). I read every verse against the Nestle 1904 Greek, the printed TR and the Russian as given, and checked every author change, every hinted pair in `hints.json` (changed or left), and every other `g`, `s`, `t`, `h` and `m` line for meaning. There are no `@ c:v KEEP` blocks in this pack.
TR claims were checked against `scripts/bible-sources/KJVPCE-source.json` (KJV), the printed TR from memory, and for 1 Cor 5:13 also against the printed editions (Stephanus 1550 and Scrivener 1894 as shown on biblehub.com, and the registered LSV review of 1 Corinthians 5, which cites the CrossWire TR module). Precedents were searched in the registered dumps (`syno2/work-12/regall/`) and in the reviewed BSB and LSV files for 1 Cor 2:16.
The original pack (`syno3/pack01.txt`) is identical to the author's `pack01.orig.txt`. The peer pack (`peer-01/pack01.txt`, from the author's copy kept as `peer-01/pack01.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 28 chapters, `chapters failing: 0`. The compiled output matches the author's except `1-corinthians-4.json`, `1-corinthians-5.json` and `1-john-2.json`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 53 |
| Author changes checked | 30 verses: 41 newly linked tokens in 39 `g` lines, 32 `t` lines removed, 5 narrowed, 5 notes rewritten |
| Author changes confirmed | All except 2: one link narrowed (1 Cor 4:3), one link reverted (1 John 2:27 καθώς) |
| TR claims checked | about 20 in 17 verses, all correct; 1 new TR reason written (1 Cor 5:13) |
| Peer changes | 3 verses: 1 link reverted to `s`/`t` (1 John 2:27 καθώς), 1 supplied word taken out of a link (1 Cor 4:3 другие), 1 reason rewritten to name the TR word (1 Cor 5:13 Итак) |
| Totals after peer | 40 Greek tokens newly linked in 38 new `g` lines (35 content-word tokens in 33 lines, as the author had, and 5 function-word tokens in 5 lines); 31 `t` lines removed, 5 narrowed and 1 added (t другие) against the original pack |

## Changes made

- 1 Cor 4:3 — `g 11 12 = другие люди` → `g 11 12 = люди` + `t другие` — "human (court)" is rendered by люди; другие ("other") renders nothing in ὑπὸ ἀνθρωπίνης ἡμέρας and only sets these judges apart from вы, so it must not sit in the link.
- 1 Cor 5:13 — `t Итак` reason "Russian supplies an inferential opener" → "Russian follows printed TR καὶ ἐξαρεῖτε (KJV "Therefore put away"); N1904 has no conjunction before ἐξάρατε" — Stephanus 1550 and Scrivener 1894 both print καὶ ἐξαρεῖτε, so Итак is the TR conjunction, not a Russian supply (this settles the author's open doubt).
- 1 John 2:27 — `g 36 = то, чему` + `s 35` → `s 35 36` + `t то, чему` (both reasons restored in substance) — "то, чему оно научило вас, в том пребывайте" turns "as it taught you, abide in it" into an object relative; то is an antecedent resumed by в том and чему is the object of научило, so neither renders the meaning "as", and the same recast is left unlinked in registered 2 John 1:6.

## Author decisions confirmed (not obvious)

- **1 Cor 2:16, ὅς → чтобы and συμβιβάσει → мог судить.** The reviewed BSB of this verse links ὅς to "so as" with the note that the relative with a future expresses result; чтобы is the same move. мог expresses the potential sense of the future in the purpose clause and is grouped with the verb like пусть in 1 Cor 7:9 (`g 4 = пусть вступают в брак`).
- **1 Cor 4:3, ἀνθρωπίνης ἡμέρας joined.** "A human day" is an idiom for a human court, and люди renders that phrase as agents; ὑπό stays `s` like ὑφ’ in the first clause.
- **1 Cor 6:5, οὕτως → неужели.** οὕτως opens the indignant question ("Is it so, that", KJV), and неужели ("can it really be") is its only rendering.
- **1 Cor 8:10 ὄντος → как and 1 Tim 3:10 ὄντες → если.** These follow the registered circumstantial participles of εἰμί linked to хотя/когда (1 Cor 12:12, Gal 2:3, Rom 5:6).
- **1 Cor 12:23, ἔχει → покрываются (via `m` / `g @12:23 17`).** "Have greater decorum" is rendered "are covered more decorously": εὐσχημοσύνην became the adverb and покрываются is the clause's only predicate, the same pattern as ἐνυπνιασθήσονται → вразумляемы будут (Acts 2:17).
- **1 Cor 12:2, ἀπαγόμενοι → ходили; 1 Tim 3:16 ἐδικαιώθη / ὤφθη → оправдал Себя / показал Себя.** These are voice shifts of the same predicate; TR has the same words (KJV "carried away", "justified", "seen of angels").
- **1 Cor 16:9 ἐνεργής → широкая; 1 Tim 2:2 σεμνότητι → чистоте; 1 Tim 3:13 καλόν → высшую; 1 Cor 5:5 ὄλεθρον → измождение.** Each is the only rendering of the word, in the Slavonic-influenced sense (Slavonic пространна, чистоте, во измождение), like ἀδόκιμοι → невежды in pack 13.
- **1 Tim 1:18, καλήν → добрый and στρατείαν → воин.** The cognate object "the good warfare" is turned into "as a good soldier"; both words keep their meaning field (good; military service) and nothing else in the Greek could supply them.
- **1 John 2:27, `g 30 = оно#0` and 1 Pet 3:6 `g 9 = Вы` (zero copula linked to the written subject).** This is the series convention: the registered dumps have about 80 such links (for example 1 John 2:5 and 3:2 ἐσμεν → мы, Heb 5:13 ἐστίν → он, and for γίνομαι 1 Cor 4:13 ἐγενήθημεν → мы#1), and 1 Thess 5:5 in this pack already has `g 10 = мы`. I kept both, but see Uncertain.
- **1 John 2:27, ὑμεῖς → вы#0 and καί → Впрочем.** The hanging nominative ὑμεῖς has the same referent and case as the subject вы of "которое вы получили" (KJV likewise "which ye have received"), and Впрочем is the only connective for the opening καί (KJV "But").
- **1 John 5:11, ἐστίν → состоит в.** "This is the testimony, that" becomes "the testimony consists in this, that", the identifying copula rendered by an identifying verb, as registered Matt 13:22 ἐστιν → означает; в is the verb's governed preposition and том stays `t`.
- **1 John 5:20, ἐσμέν → да#1 будем and ἀληθινῷ → истинном.** да is the mood particle of the Russian form, grouped like пусть; "true" is rendered and moved onto Сыне when the two ἐν phrases merge (TR is the same, KJV "we are in him that is true").
- **1 Pet 4:5, ἑτοίμως → вскоре.** "Ready (to judge)" becomes "about to judge soon"; Имеющему is already the calque of ἔχοντι, so вскоре can only render ἑτοίμως.
- **TR claims, all correct:** 1 Cor 3:5 ἀλλ’ ἢ (KJV "but ministers"); 4:9 ὅτι ("that God"); 5:5 Κυρίου Ἰησοῦ ("the Lord Jesus"); 7:14 ἀνδρί ("by the husband"); 7:34 μεμέρισται ἡ γυνὴ καὶ ἡ παρθένος ("There is difference also between a wife and a virgin") and no "how to please the Lord"; 9:22 ὡς ἀσθενής ("as weak"); 10:11 πάντα ("all these things"); 10:20 τὰ ἔθνη ("the Gentiles") and καὶ οὐ ("and not"); 1 John 2:27 τὸ αὐτὸ χρῖσμα ("the same anointing"); 4:3 Χριστὸν ἐν σαρκὶ ἐληλυθότα; 5:6 no "and Spirit"; 5:20 no "light"; 1 Thess 1:8 ἀλλὰ καί ("but also"); 1 Tim 3:16 θεός ("God was manifest"); 1 Pet 5:12 ἑστήκατε ("wherein ye stand"); and the "neither Greek" additions 1 Cor 7:14 верующею/верующим and 1 Tim 1:18 мой.
- **Left-unchanged list.** I agree with every item, including 1 Pet 2:12 (KJV also adds "your" to the works, so ваши is a natural supply, not the moved ὑμῶν of conduct) and 1 Cor 13:8, 14:15 (делать adds meaning to the copula).

## Uncertain

- 1 John 2:27 `g 30 = оно#0` and 1 Pet 3:6 `g 9 = Вы` link a verb to the only word that carries its subject. The brief's strictness rule ("carry a subject … the Greek word implies") could be read to forbid this; I kept them only because about 80 registered links follow the same convention. If the caller reads the rule that way, both should revert to their original `s` + `t` reasons (which were true), and the decision should be made globally, not per pack.
- 1 Cor 12:23 ἔχει → покрываются is the weakest of the author's new content links: "covered" adds the idea of clothing, as "requires" did in Eph 6:1, which audit 2 left unlinked as defensible. I kept it because the Russian has no other predicate for the clause.
- 1 Cor 15:2 τίνι λόγῳ → как: преподанное could instead be read as the rendering of λόγῳ ("the word I preached"); the author's unit link is also defensible.
- 1 John 2:27 `g 40 41 = в#1 том` (unchanged): Russian том resumes "то, чему оно научило вас", while αὐτῷ may refer to Christ (KJV "in him"); it can also be the neuter anointing, so I left it.
- 1 Pet 5:12 `g 22` note calls στῆτε an aorist subjunctive form; the form is identical, but in context it is the aorist imperative ("stand in it"). Not false, so not edited.
- 1 Cor 11:18 μέρος τι: τι stays `s` although отчасти renders the whole phrase; `g 13 14 = отчасти` would be cleaner (rule 3), but the current line is not false.

## Follow-ups outside the pack (not edited)

- Zero copula → subject pronoun is mixed across SYNO-W (about 80 linked; John 9:17 and others unlinked); one global rule would settle 1 John 2:27, 1 Pet 3:6 and 1 Thess 5:5 together.
- καθώς recast as a relative is mixed: Eph 3:3 `g = о чем` is linked, 2 John 1:6 and Mark 15:8 are not; Eph 3:3 should be checked against the same strictness rule.
