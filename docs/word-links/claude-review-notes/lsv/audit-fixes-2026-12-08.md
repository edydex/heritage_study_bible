# LSV and BSB fixes from the December 2026 audit (Claude)

Source: the NT link audit and its verification (December 2026). The fixes
are in the reviewed LSV files (`reviewed-lsv/`, hashes renewed in
`lsv-review-status.json`) and the reviewed BSB files (registered with
`draft-review-from-links.py register`). Published files were rebuilt with
`build-lsv-links.py`; BSB output changed only in the 22 verses below. This is
assistant review; human verification is still pending.

## LSV-1: case preposition on a bare article

Rule: case relations stay with their nominal or infinitival heads
(`docs/ORIGINAL-LANGUAGES.md`). 950 groups had English "of/to/in/on/with ..."
on a lone article whose head is linked separately.

- 532 moved the preposition onto the head's group; the article keeps "the".
  In Acts 17:18 and Colossians 1:2 one article carries two repeated "the",
  and each repeated preposition went to its own head.
- 374 joined the article to its head: where the same verse already joins an
  article and its head, and wherever the head is a participle (rule 3).
- With an attributive adjective or participle (τοῦ Ἁγίου Πνεύματος, τοῦ
  φαινομένου ἀστέρος) the head is the noun.
- James 2:3 was fixed with the TR repeats below.

Kept (43), because the article is the only case marker:

- Indeclinable head (6): Luke 2:41 τοῦ πάσχα; Mark 16:14 τοῖς ἕνδεκα;
  Matthew 22:28 τῶν ἑπτά; Matthew 26:14 and 26:47 τῶν δώδεκα; Matthew 27:62
  Τῇ ἐπαύριον.
- Article with a prepositional phrase (25): 1 Corinthians 9:20; Acts 2:5,
  6:9 (twice), 12:1, 15:5, 15:23, 23:11, 24:22, 26:20; Hebrews 9:23; Luke
  6:4, 24:24; Matthew 12:4, 20:9, 25:34, 25:41, 26:51; Romans 2:8, 2:19,
  3:19, 4:12, 4:16 (twice), 8:1.
- Article with an adverb (2): Matthew 26:71 τοῖς ἐκεῖ; Philippians 3:13
  τοῖς ἔμπροσθεν.
- Article standing as the pronoun "to whom" (4): Romans 13:7.
- Article that is its own head, "the things" (1): 2 Corinthians 11:30.
- Head unpaired as a different LSV reading (5): Luke 2:38 (the LORD), Luke
  8:26, 8:37, Mark 5:1 (Gadarenes), Matthew 8:28 (Gergesenes).

## LSV-3: "do" on the negative

32 groups in 31 verses: the negative keeps "not" and the verb takes "do"
(as in 1 Corinthians 7:18). 1 John 2:15, 3:13, 4:1; 1 Peter 3:14, 4:12,
4:16; 1 Timothy 4:14, 5:16, 5:19, 6:2; 2 Thessalonians 2:3; Ephesians 4:26
(twice), 4:30, 5:7, 5:17, 5:18, 6:4; James 1:7, 1:16, 2:1, 3:1, 3:14, 4:11,
5:9, 5:12; Mark 10:9, 13:7, 13:11, 13:15, 13:16, 16:6.

## LSV-2: English repeats of a word printed only in the TR

190 candidate groups link one N1904 word to a repeated English rendering. No
TR text was consulted; the evidence is the KJV review (notes on the KJV
witness, in `reviewed-kjv/`) or this LSV review's own TR note.

Fixed (86 groups in 78 verses): the repeat is now `t` with a TR reason
(rule 9). Matthew 5:25, 8:32, 11:17, 12:22, 12:31, 14:3, 20:23, 20:34,
22:32, 25:17, 26:60, 27:2, 27:43, 27:58, 28:17; Mark 3:35, 10:16, 10:34,
10:37, 10:40, 11:8; Luke 2:45, 4:9, 7:32, 8:47, 10:33, 12:18, 12:38, 17:4,
17:33, 18:20, 19:2, 19:26, 22:54, 22:64, 23:11, 23:53; John 13:36, 14:7,
14:11, 18:28; Acts 1:4, 3:13, 4:18, 4:28, 5:40, 7:3, 7:14, 7:22, 7:32, 9:25,
9:37, 10:39, 11:26, 15:8, 23:28; Romans 15:31; 1 Corinthians 1:25; 2
Corinthians 10:7, 12:10; 1 Thessalonians 1:5, 3:2; Hebrews 8:11; James 2:3;
Revelation 1:9 (also the TR "in the" before kingdom), 2:2, 6:10, 6:15,
7:5-8, 9:18, 16:4, 18:6, 18:9, 20:3, 20:4. The evidence for 1 Thessalonians
3:2, James 2:3 and Revelation 6:10 is this review's own TR note; the rest is
in the KJV review.

Checked against the installed TR (Scrivener 1894, `greek-nt-tr.json`)
after it was added (20 places with no in-repository evidence at the time of
the audit):

- The TR prints the extra word in 4; the repeat is now `t` with a TR reason.
  Mark 12:33 the second "the" (καὶ τῶν θυσιῶν); Luke 2:44 the second
  "among" (καὶ ἐν τοῖς γνωστοῖς); Luke 15:9 the second "the" (τὰς
  γείτονας); 1 Peter 5:10 the second "you" (καταρτίσαι ὑμᾶς). In 1 Peter
  5:10 the bracketed "[you]" is also `t` as an LSV supply.
- The TR prints the same single word in the other 16, so the repeat stays
  linked as English: Matthew 14:9 διά "of"; Matthew 15:23 αὐτόν "to Him";
  Mark 8:35 ἕνεκεν "for ... sake"; Luke 19:48 αὐτοῦ "Him"; John 6:53 μή
  "not"; Acts 2:37 πρός "to"; Acts 15:38 αὐτῶν "them"; Acts 26:20 τοῖς "to
  those" and ἐν "in"; Philippians 3:19 ὧν "whose"; Colossians 1:2 τοῖς "the";
  2 Thessalonians 3:8 ἐν "in"; 1 Timothy 5:23 διά "of"; James 3:6 ἡμῶν
  "our"; Revelation 2:2 ὅτι "that"; Revelation 8:12 ἵνα "that".
- The same check found English in three of these verses that renders a
  different TR-only word: 1 Timothy 5:23 "your stomach" (TR στόμαχον σου),
  now "stomach" with "your" `t`; Acts 26:20 "to all the region" (TR εἰς
  πᾶσάν), now with "to" `t`. Matthew 14:9 "but" was already `t`; its reason
  now names the TR's δέ.

Unchanged as English (84): do-support ("Do ... do"), correlatives ("as many
... as"), bracketed LSV supplies, repeated auxiliaries, resumptive subjects,
and repeats that the KJV review also links to the one N1904 word or calls
English.

## BSB-1: words understood again (README rule 7)

The repeat now links to the word stated once: Hebrews 13:14 "city"; 1
Corinthians 3:2 "solid food", 8:5 "so-called"; 1 Peter 2:10 "once"; Acts
27:12 "Phoenix"; Hebrews 9:23 "sacrifices", 12:24 "blood"; John 17:10 "all";
Luke 4:6 "all", 4:41 "demons", 6:45 "treasure of ... heart", 17:33 "his
life"; Mark 11:8 "spread", 11:11 "went", 14:36 "will"; Matthew 26:39 "will";
Revelation 11:15 "kingdom", 18:18 "city"; Romans 3:8 "say", 3:29 "God"
(twice), 10:12 "Lord", 13:9 "commandments". The other candidates stay `t`
(names and subjects from verb endings, English supplies, different
readings). Hebrews 9, 12, 13 and 1 Peter 2 have no chapter notes, so their
registry hashes were renewed directly; the other chapters' author notes
have a dated line.
