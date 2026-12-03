# SYNO-W pack 13 (audit fixes): independent peer review (Claude)

Scope: all 9 verses of pack 13 (9 chapter files), the real errors from the random audit of 2026-12-01 (`audit-2026-12-01.md`, `hints13.json`). I read each verse against the Nestle 1904 Greek, the printed TR and the Russian as displayed. I checked every author change, every candidate the author left unchanged, and every other line of each verse. TR words were checked against the KJV in `scripts/bible-sources/KJVPCE-source.json` (read only) and against the printed TR from memory. Precedents were read in the registered dumps (`work-12/regall/`) and in fresh `totext --all` dumps of the current registered `revelation-12`, `revelation-13`, `acts-16` and `mark-5` (`peer-13/reg/`).

The original pack (`pack13.txt`) is identical to the author's `pack13.orig.txt`. The peer pack (`peer-13/pack13.txt`, from the author's copy `peer-13/pack13.author.txt`) was compiled with `pack.py apply` (real `fromtext`): 9 chapters, `chapters failing: 0`. In every compiled chapter only the pack verse differs from the registered file. The compiled output matches the author's except `acts-16.json` and `mark-5.json`. Nothing was registered.

## Counts

| Measure | Result |
|---|---|
| Verses checked | 9 |
| Author changes checked | 9 verses: 1 link removed (1 Cor 7:17), 8 new `g` links, the Acts 3:11 fold of в#0, the Acts 3:11 `s 2` TR reason, the Luke 24:4 `s 1 8` reason |
| Author changes confirmed | All of them; none reversed or reworded |
| TR claims checked | 8, all correct (see below) |
| Peer changes | 2 verses (Acts 16:10, Mark 5:10): 2 new `g` links (article → demonstrative), 2 `t` lines removed, 1 article `s` line narrowed and 1 removed |
| Totals after peer | 10 Greek tokens newly linked in 10 new `g` lines, 1 token unlinked (1 Cor 7:17 καί), 11 `t` lines removed and 1 added (1 Cor 7:17 и) against the original pack |

## Changes made

- Acts 16:10 — `s 2 14` (τό in the article list) + `t сего` → `g 2 = сего // The anaphoric article of "the vision" of 16:9 is rendered by the demonstrative сего, as in Luke 10:32 and Rev 12:4.` and `s 14` alone — "После сего видения" points back to the vision of 16:9 exactly where τό stands, so the old reasons ("unexpressed", "No distinct actual Greek word is written for it") were false for this token (audit batch 1 minor 3).
- Mark 5:10 — `s 9` (τῆς) + `t той` → `g 9 = той // The anaphoric article of "the region" of the Gerasenes (5:1) is rendered by the demonstrative той, as in Luke 10:32.` — "из страны той" renders ἔξω τῆς χώρας, the same pattern as registered Luke 10:32 τόν → том (audit batch 3 minor 5).

Why I reversed the author on these two: the author kept them under an "article/demonstrative convention", but that convention is no longer the series' rule. The pack-12 peer linked Rev 12:4 сей, 13:3 эта, 13:4 сему and 13:17 это, and those links are now registered (checked in `peer-13/reg/revelation-12.txt`). Earlier packs linked Jas 2:14 ἡ → эта, Luke 10:32 τόν → том, 1 Cor 8:7, 2 Cor 7:11 and Acts 17:16 the same way. Both verses were in this pack, and the audit named both. If the caller wants pack 13 limited to the nine audit findings, these two edits can be reverted separately. No other line depends on them.

## Author decisions confirmed (not obvious)

- **1 Cor 7:17, unlinking καί(14) from и.** The и joins "каждый, как Бог ему определил" and "каждый, как Господь призвал", which have no conjunction in N1904 or in TR (KJV "as God hath distributed to every man, as the Lord hath called every one"). The καί before οὕτως διατάσσομαι has no Russian word, because "Так я повелеваю" starts a new sentence. Both new reasons are accurate.
- **2 Cor 3:7, θανάτου → смертоносным.** This is the only rendering of "of death". Synodal moves it from the ministry onto the letters. TR has the same word.
- **2 Tim 3:8, ἀδόκιμοι → невежды.** "невежды в вере" follows Slavonic "неискусни о вѣрѣ", and "в вере" was already linked to περὶ … πίστιν. KJV "reprobate concerning the faith" confirms that TR has the same word.
- **Acts 16:10, ἐζητήσαμεν → положили; `t мы` kept.** This is the clause's main verb (KJV "we endeavoured"), like μέλλω → хотел in Luke 10:1. Registered SYNO-W has about 132 `t мы` lines against about 70 verb groups that fold мы in, so keeping `t мы` is within convention.
- **Acts 2:17, ἐνυπνιασθήσονται → вразумляемы будут.** This is the only predicate of the clause, the same case as κατέβη → поднялся in Luke 8:23. The compiled phrase "вразумляемы будут" is unique, so it does not take the будут of будут#0 or будут#1. TR may read accusative ἐνύπνια (from memory). Russian "сновидениями" fits N1904's dative, and no reason makes a claim about it, so nothing needs changing.
- **Acts 3:11, κρατοῦντος → "не отходил от" with от inside the group.** от is the preposition the Russian verb governs, not one supplied for a Greek bare case. Registered SYNO-W folds such prepositions into the verb in the same way: удаляться от, избавившись от, отказался от. `s 2` αὐτοῦ correctly stays unlinked, because Russian "исцеленный хромой" follows a different TR wording, not the same pronoun (KJV "the lame man which was healed" = τοῦ ἰαθέντος χωλοῦ). That makes it unlike Matt 9:10, where TR has αὐτοῦ.
- **Acts 3:11, `g 20 = в#0 изумлении`.** This matches registered Acts 9:7 `g 7 = в оцепенении` and Mark 6:2 `g 12 = с изумлением`. `t как` and `t то` (the correlative frame of the genitive absolute) correctly stay.
- **Luke 24:4, ἰδού → вдруг.** This is the exact parallel of registered Acts 1:10 `g 10 = вдруг` (same καὶ ἰδοὺ ἄνδρες δύο), and of Luke 9:38 `g 1 = Вдруг`. The narrowed `s 1 8` reason is correct.
- **Mark 5:10, παρεκάλει → просили.** Only the number differs. TR is singular too (KJV "he besought"), so there is no textual reason for a non-link. This matches 1 Tim 2:15 пребудет and 2 Cor 3:16 обращаются.
- **Matt 9:10, αὐτοῦ → Иисус.** TR is the same as N1904 here. The KJV "as Jesus sat at meat" swaps the words just as Synodal does. τῷ Ἰησοῦ → Ним was already linked, and Matt 12:10 αὐτόν → Иисуса is the precedent.
- **TR claims, all correct.** 1 Cor 7:17 ὁ Θεός … ὁ Κύριος (KJV). 2 Cor 3:7 ἐν λίθοις (printed TR from memory; KJV "in stones" is consistent with it). Acts 16:10 ὁ Κύριος (KJV "the Lord"). Acts 3:11 τοῦ ἰαθέντος χωλοῦ (KJV). Luke 24:4 plural ἐσθήσεσιν (KJV "shining garments"). Mark 5:10 singular παρεκάλει (KJV "he besought"). Matt 9:10 αὐτοῦ, the same as N1904 (printed TR from memory). 2 Tim 3:8 ἀδόκιμοι (KJV "reprobate").
- **Unchanged lines in all 9 verses.** I read every other `g`, `s`, `t` and `h` line for meaning and found no wrong link, over-claim or contradictory reason.

## Uncertain

- Acts 16:10 αὐτούς / там stays `s`/`t`. Turning "them" into "there" changes a person into a place. A sense link is arguable (audit batch 1 minor 4), but I agree with the author's non-link.
- Mark 5:10 τῆς could be read as the ordinary article of a known setting rather than strictly anaphoric. "страны той" still points back to the country of 5:1, so I linked it.
- Matt 9:10 `t когда` and Acts 3:11 `t как` for a genitive absolute are consistent with Acts 2:6 and Matt 17:14. Rom 9:11 and Acts 24:2 group "когда" with the participle instead. SYNO-W is mixed on this, and I left it alone.

## Follow-ups outside the pack (not edited)

- Other article → demonstrative pairs named by the audits are still `s` + `t`: 2 Cor 12:19 τά / "все это", Acts 11:12 τοῦ / "того", John 5:13 τῷ / том, 1 John 1:2 τήν / сию, and the Revelation pairs that the pack-12 peer listed (1:3, 4:3, 5:2–5, 8:11, 14:3, 17:7).
- Rom 8:24 βλεπομένη / когда видит is still unlinked, because of Codex's test (`src/services/reviewedRomansHebrews.test.js`).
