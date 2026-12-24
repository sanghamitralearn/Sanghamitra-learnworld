# Grade 4 JSON, final set 2026-12-23, v2: MANIFEST

**This zip, `grade4-json-final-2026-12-23-v2.zip`, supersedes `grade4-json-final-2026-12-23.zip` (the 4-chapter partial zip).** The older zip is kept on disk, unchanged. This one holds all 12 chapters, 48 files, 2040 items.

Built by `python3 tk.py json g4chNN <bank> <out>` from the banks in `bank/chNN/` of the working folder (shared tree /root/w/v41/tk14, not modified), PYTHONHASHSEED=0. The JSON content of every file is byte-identical to the earlier verified builds; only the Ch1-4 file names changed (see the name map). Folder and file scheme for all 12 chapters: `chNN/g4chNN-level-N.json`.

Ch6 is the cheap-fixed copy (`/root/w/fix/ch06`) the user approved. It differs from the delivered Ch6 (`work/g4ch06/out-v3`) in one feedback line (L3 R4 option B); the other 169 items are byte-identical. The delivered Ch6 files were not touched.

## Inclusion rule used for v2

Every finding of every check was classified: (a) known and already present in the rated or delivered build, (b) a checker false positive, (c) a real new defect. No chapter has a class (c) finding, so all 12 are in. Class (a) and (b) findings are listed below so nothing is hidden. The one place where a finding reflects a genuine, known quality weakness (Ch4 twins and spread) is marked as such.

## Summary

| Ch | Build | Pictures | Items L1-L4 | Maths spans | verify_json | KaTeX | Rating | In zip |
|---|---|---|---|---|---|---|---|---|
| 1 | delivered/final, older drawer pictures | 24 | 170 (44/44/44/38) | 2885 | 0 failures | 0 errors | 7.0 | yes |
| 2 | delivered/final, older drawer pictures | 23 | 170 (44/44/44/38) | 3317 | 0 failures | 0 errors | 6.87 | yes |
| 3 | delivered/final, older drawer pictures | 7 | 170 (44/44/44/38) | 3616 | 0 failures | 0 errors | 6.8 | yes |
| 4 | word-only | 0 | 170 (44/44/44/38) | 4471 | 0 failures | 0 errors | 7.2 | yes |
| 5 | figure (38 pictures) | 38 | 170 (44/44/44/38) | 4747 | 0 failures | 0 errors | 7.6 | yes |
| 6 | word-only, cheap-fixed copy /root/w/fix/ch06 | 0 | 170 (44/44/44/38) | 4300 | 0 failures | 0 errors | 7.17 | yes |
| 7 | figure (30 pictures) | 30 | 170 (44/44/44/38) | 4432 | 0 failures | 0 errors | 6.9 | yes |
| 8 | figure (28 clocks) | 28 | 170 (44/44/44/38) | 5256 | 0 failures | 0 errors | 7.77 | yes |
| 9 | figure (24 pictures) | 24 | 170 (44/44/44/38) | 2183 | 0 failures | 0 errors | 7.45 | yes |
| 10 | figure (73 pictures) | 73 | 170 (44/44/44/38) | 3392 | 0 failures | 0 errors | 7.5 | yes |
| 11 | figure (69 pictures) | 69 | 170 (44/44/44/38) | 2917 | 0 failures | 0 errors | 7.25 | yes |
| 12 | word-only (no figure build exists) | 0 | 170 (44/44/44/38) | 3890 | 0 failures | 0 errors | 7.42 | yes |

verify_json was re-run on the renamed files (bank directory given as the second argument, JSON_SLUG forced to g4chNN through a temporary shim outside the tree): 12 of 12 chapters, 0 failures, same counts as before.

## Name map (Ch1-4 only; Ch5-12 names were already `g4chNN-level-N.json`)

| Old name | New name |
|---|---|
| ch01/g4ch01-numbers-place-value-level-1.json | ch01/g4ch01-level-1.json |
| ch01/g4ch01-numbers-place-value-level-2.json | ch01/g4ch01-level-2.json |
| ch01/g4ch01-numbers-place-value-level-3.json | ch01/g4ch01-level-3.json |
| ch01/g4ch01-numbers-place-value-level-4.json | ch01/g4ch01-level-4.json |
| ch02/g4ch02-addition-subtraction-level-1.json | ch02/g4ch02-level-1.json |
| ch02/g4ch02-addition-subtraction-level-2.json | ch02/g4ch02-level-2.json |
| ch02/g4ch02-addition-subtraction-level-3.json | ch02/g4ch02-level-3.json |
| ch02/g4ch02-addition-subtraction-level-4.json | ch02/g4ch02-level-4.json |
| ch03/g4ch03-multiplication-division-level-1.json | ch03/g4ch03-level-1.json |
| ch03/g4ch03-multiplication-division-level-2.json | ch03/g4ch03-level-2.json |
| ch03/g4ch03-multiplication-division-level-3.json | ch03/g4ch03-level-3.json |
| ch03/g4ch03-multiplication-division-level-4.json | ch03/g4ch03-level-4.json |
| ch04/g4ch04-factors-multiples-patterns-level-1.json | ch04/g4ch04-level-1.json |
| ch04/g4ch04-factors-multiples-patterns-level-2.json | ch04/g4ch04-level-2.json |
| ch04/g4ch04-factors-multiples-patterns-level-3.json | ch04/g4ch04-level-3.json |
| ch04/g4ch04-factors-multiples-patterns-level-4.json | ch04/g4ch04-level-4.json |

No JSON field embeds the old slug (searched all 16 Ch1-4 files for the four slugs: no match), so the rename needed no content change. Top-level keys in all 48 files: clusterNames, diagnosticQuestions, diagrams, gateReviewHTML, recheckBankOriginal, warmupQuestions. verify_json builds the file name from the pack's JSON_SLUG, so it only reads the renamed Ch1-4 files if the slug is overridden; the shared packs were not edited.

## Rating notes

| Ch | Rating | Source of rating | Is the packaged bank the rated bank? |
|---|---|---|---|
| 1 | 7.0 | mean of 3 reviews (rv3 ch1a 6.5, ch1b 7.5, ch1c 7.0) | identical (bank byte-identical to the reviewed files) |
| 2 | 6.87 | mean of 3 reviews (rv4 ch2a 7.2, ch2b 6.4, ch2c 7.0) | identical |
| 3 | 6.8 | mean of 2 reviews (rv3 ch3a 6.8, ch3b 6.8) | identical |
| 4 | 7.2 | mean of 2 reviews (rv ch4a 7.0, ch4b 7.4) | identical |
| 5 | 7.6 | rated at 41 pictures, then fixed to 38 | differs: 3 pictures removed after rating, not re-rated |
| 6 | 7.17 | delivered v3 (out-v3) rating | differs from delivered v3 in L3 item R4 option B feedback only; not re-rated |
| 7 | 6.9 | fixed 30-picture build, accepted | fix-round build, accepted as rated |
| 8 | 7.77 | mean of reviews A 8.3, B 7.5, C 7.5 | differs from review A bank by 10 lines (3 feedback wording lines, 2 stems "What new time"); not re-rated |
| 9 | 7.45 | earlier manifest value; review folders F/G/H hold 7.3, 7.8, 7.7 (mean 7.6), not reconciled here | differs from review F bank by 4 lines (one correct feedback, one stem); not re-rated |
| 10 | 7.5 | reviews E 7.5, F 7.5 | differs from review E bank (feedback bridges added, several stems and feedbacks reworded); not re-rated |
| 11 | 7.25 | reviews A 7.3, B 7.2 | differs from review A bank by ~40 lines (museum graph became market graph, one pictogram retitled to favourite fruit, some options reworded); not re-rated |
| 12 | 7.42 | reviews A 7.5, B 7.3 (as rounded in the earlier manifest) | differs from review A bank by 18 lines (two "cannot be right" stems reworded to "too big to be sensible" with matching feedback, one retry hint number); not re-rated |

Ch1-4: the packaged banks are the Dec 22 `final` banks. They are byte-identical to the banks the last review round saw (Ch1 and Ch3: `/root/w/rv3`; Ch2: `/root/w/rv4`; Ch4: `/root/w/rv`). `/root/w/fix/ch01-03` are the earlier round-2 builds (reviewed in `/root/w/rv2`), not the rated ones, so they were not used. Ch5-12: the project status docs were not readable from this session (no Projects tool), so "rated bank" for these is taken from the review folders in `work/g4chNN/review/`; where the packaged bank differs from them it is listed above. Those later edits were not re-rated.

## Check notes (all chapters, one table)

Class: (a) known or already present in the rated or delivered build, (b) checker false positive, (c) real new defect. Checks not listed for a chapter passed or do not exist. Every check below was re-run with the chapter's own environment (`PYTHONPATH=core:packs/g4chNN:json`, as `tk.py` sets it) and reproduced the earlier logs exactly.

| Ch | Check | Finding | Class | Evidence |
|---|---|---|---|---|
| 1, 2, 5, 7 | all | none | n/a | eqcheck, textlint 0; gates/routeaudit pass or do not exist for Ch1-2 |
| 3 | eqcheck | 1 false equation, L3 D6 stem "35 × 4 = 138" (evaluates to 140) | (a), deliberate | The stem is a claim under test: "Two friends disagree over 35 × 4 = 138. Which working settles it without repeating that multiplication?" Key C (138 ÷ 4, which does not give 35) is the correct test and every option is consistent. The same finding appears on the rated bank (rv3), on rv2, on `fix/ch03` and on `trial`. eqcheck exempts claims under test only through a fixed phrase list (MISTAKE in core/eqcheck.py, e.g. "settles whether", "check ... whether"); this stem says "settles it", which is not in the list. |
| 3 | textlint | none | n/a | 0 problems |
| 4 | gates G5 spread | no near distractor on L1 R3, L1 R5, L2 R9, L4 R7 | (a), quality weakness | Identical on the rated bank (rv ch4a/b), `trial` and `fixed`. Keys are right. The original pre-rewrite Ch4 bank (`/root/w/tk14/work/ch04/out`) passes all gates, so the Dec 21 rebuild is where these arose, before the ratings. |
| 4 | gates G6 twins in one level | 9 D/R pairs, similarity 0.95-1.00: L3 D16~R10, D18~R12, D20~R8, D22~R4, D23~R11; L4 D4~R2, D9~R6, D10~R7, D15~R10 | (a), quality weakness | Re-checks are parameter-swapped copies of their diagnostic item (e.g. L3 D16 "5; 12; ?; ?; 33" and R10 "5; 13; ?; ?; 37"). Both reviewers named this as the main weakness ("L3 and L4 re-checks are mostly number-swap clones"; "R items are mostly the D item re-skinned"), and the 7.2 rating includes it. A fix means rewriting those R items in a new surface form. |
| 4 | gates G9 duplicate claim | L4 D15 and R10 both state "follow one another in the twentyfives count" | (a) | Same cause as G6 (D15~R10 are the pair at 1.00); same on rated bank. |
| 4 | routeaudit | no script exists for Ch4 | n/a | the earlier "can't open file" log line is a missing script, not a finding |
| 6 | routeaudit value mismatch | 6: L3 D3A, D3B, D3C, D21D, R9B, R9D | (b), also (a) | The audit extracts numbers from the "Chose ..." label with `-?\d+`, so the hyphen in "nearer-to-7", "more-than-5", "above-7", "nearer-to-5", "rounds-to-2", "between-2-and-3" is read as a minus sign ("-7", "-5", "-2", "-3"), which no option contains. The labels are correct paraphrases of the options (e.g. D3A option "7 kilograms, because 7.5 kg is closer to 7 kg ..."). Identical 6 hits on the delivered v3 bank. |
| 8 | textlint sentence starts in lower case | 27 | (b) | Every one follows "a.m." or "p.m." inside a sentence ("1:05 p.m. comes after ...", "4:07 p.m. plus 2 hours ..."); the rule treats "p.m. " as a full stop. Checked mechanically: all hits are a lower-case word directly after a.m./p.m. The same 27 occur on the rated review bank. |
| 8 | textlint repeated word | L3 D9 "hour hour" | (b), (a) | Feedback A reads "A 24-hour hour is changed by taking away 12", which is correct if slightly clumsy. Same on rated bank. |
| 8 | textlint two options answer "no" | L3 D9 B, C, D | (b) | Stem: "Is Ali right, and what is the correct time?" It asks for the time as well as the verdict, so only D (8:40 p.m.) is correct. The rule's exemption list does not contain "what is the correct time". |
| 8 | textlint feedback names "Q" | L4 R5 | (b) | The stem names "Stall Q"; rule 9 accepts a letter only after a fixed noun list (Sequence, Runner, Jar, Tank, Plan, Pattern) and "Stall" is not in it. |
| 9 | textlint options C and D same answer | L3 D3 ("It is a square") and L3 R3 ("It is a rectangle") | (b) | The stem asks "Which sentence about the shape is true?", so the whole sentence is judged. In D3 option C continues "neighbouring sides are parallel and opposite sides are perpendicular" (false); D is the only true sentence. R3 D says "4 pairs of parallel sides" (false). The rule compares only the text before the first comma. Same on rated bank. |
| 10 | textlint letter named in feedback, not in stem | 8 hits: L1 W5 (H, Z), L3 W8 (A), L4 D5 (H), L3 D14 (Z), L3 R8 (H, T) | (b) | L1 W5: stem lists "S, N, Z and H" but the rule skips a capital followed by a lower-case word ("H on", "Z and"). L3 W8: "the dot A on ... / A is 3 steps". L4 D5: "H and T". L3 D14: Z is in option B; L3 R8: T and H are in options B and C. The rule reads only the stem, not the options. |
| 10 | textlint letter in feedback only | L2 R8: "as the letter H does" | (a), minor | H is not in the stem or options of that item. It is a true, familiar example in feedback D, not a person or sequence name. Same on rated bank. Cosmetic. |
| 11 | textlint repeated word | L3 D21 "kho kho" | (b) | Name of the game ("four kho kho matches"). |
| 12 | textlint sentence starts in lower case | L3 D17 and L3 R11 ". plus" | (b) | "9:40 a.m. plus that is 1:17 p.m." and "4:25 p.m. plus that is 6:14 p.m."; same a.m./p.m. cause as Ch8. |
| 5, 7-12 | gates, routeaudit, eqcheck | warnings only (G4 form-mix, G5 spread, G8, G16, G18, G19, paraphrase notes) | n/a | non-blocking by the scripts' own rules; see logs |

All checks are re-runnable: textlint `PYTHONPATH=tk14/core:tk14/packs/g4chNN:tk14/json python3 tk14/core/textlint.py bank/chNN`.

## Per-chapter files

### Ch1

Source bank: `bank/ch01/` (delivered/final, older drawer pictures). Rating 7.0.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch01/g4ch01-level-1.json | 44 | 8 | `26135c46f9281e636b93ac472fa364e62c15f2431d7c70e3877ff4634365fdad` |
| ch01/g4ch01-level-2.json | 44 | 4 | `d6b3632c5026afa64a8c53c6d80296ed1c72a55eab3e2f1341d5cf7bb48deec6` |
| ch01/g4ch01-level-3.json | 44 | 6 | `aea771d19ff7220933a05fbe987d00140cf4fb9d5eb737cc5fe0a484213fef55` |
| ch01/g4ch01-level-4.json | 38 | 6 | `a59a45991901c3d686dc86fe9743154e0e3c876dbdfea75c9618bbdab38b69c4` |

### Ch2

Source bank: `bank/ch02/` (delivered/final, older drawer pictures). Rating 6.87.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch02/g4ch02-level-1.json | 44 | 6 | `307a3b397379c85421ab82b006c0e52533bc78caf4ef585c0c03f8a5b6bf3215` |
| ch02/g4ch02-level-2.json | 44 | 8 | `acd2cb99c352896070916bbfca7d4b4a4cc94b8493131ca263eb70b1819b7d7f` |
| ch02/g4ch02-level-3.json | 44 | 4 | `2ee5188d405ac4d27257fe62f2319eb68e0b87cae227d4ca4781ee26cd48cf34` |
| ch02/g4ch02-level-4.json | 38 | 5 | `4d571814433ef2cd80a342f65724d774e350aff1cb7650e58eaaec6702e65650` |

### Ch3

Source bank: `bank/ch03/` (delivered/final, older drawer pictures). Rating 6.8.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch03/g4ch03-level-1.json | 44 | 7 | `09ecc494fcb94c4f2e8a6ae621115c220c5cb3a69cbef6471f97b3e634f4f561` |
| ch03/g4ch03-level-2.json | 44 | 0 | `d6285889767a189818adaff84f826754614e9ef09a78a7babc0d1826df5a2673` |
| ch03/g4ch03-level-3.json | 44 | 0 | `24aa4a4fc0cae19a26887fb0eadb6b503b26330893a06c2eeeda38f4b1714eb3` |
| ch03/g4ch03-level-4.json | 38 | 0 | `4d739ac3ea1a43700be277871cfc8b6e49d9778e9186add9907259060b54e18f` |

### Ch4

Source bank: `bank/ch04/` (word-only). Rating 7.2.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch04/g4ch04-level-1.json | 44 | 0 | `5073e28001b426f2f51a3092e6aff085af4fe06424b261e864dfed6dc29f10d3` |
| ch04/g4ch04-level-2.json | 44 | 0 | `c7cf374265ba6c733ae8426f25cdc08031d199095805f5c2b9d179790922f89e` |
| ch04/g4ch04-level-3.json | 44 | 0 | `ef73bf134f3d627d123d6f47aca55c3095e5d762594b007b0641b8b516e44df2` |
| ch04/g4ch04-level-4.json | 38 | 0 | `72034748b29f27669209d64fbdae8435cc30a23b2013edfffe5e724bc65a12c8` |

### Ch5

Source bank: `bank/ch05/` (figure (38 pictures)). Rating 7.6.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch05/g4ch05-level-1.json | 44 | 18 | `9162814715589d577cd3a4a3e48a23b386e8363b76fed199990f347bae355afb` |
| ch05/g4ch05-level-2.json | 44 | 11 | `8d4c1c6b2dcf2aa5e90e72ded4c0cf89f71f96032f94ba15f4698fe91fa4fd87` |
| ch05/g4ch05-level-3.json | 44 | 1 | `e42b4c7ee08d63c16c002a75f545dd8c061edf6f58ce840d84232476f47047f7` |
| ch05/g4ch05-level-4.json | 38 | 8 | `9cb26ce9aa79f52738797a18e6f4a47fb8367f2b094d8d6882101a29adb927ad` |

### Ch6

Source bank: `bank/ch06/` (word-only, cheap-fixed copy /root/w/fix/ch06). Rating 7.17.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch06/g4ch06-level-1.json | 44 | 0 | `bfe6893f40aea3df7855167c1703c4c05282056193b18327613b62222ba49809` |
| ch06/g4ch06-level-2.json | 44 | 0 | `074451f890ea2a54d87fc443a3a9fa3955f081ec72e6b06da9097490ae5285b8` |
| ch06/g4ch06-level-3.json | 44 | 0 | `a72e95b7559379f52712fc6a2cab1e8fd68a9db53f139ed402f16bf35b06a369` |
| ch06/g4ch06-level-4.json | 38 | 0 | `2c6861fe6011115e81c6b688ca04cbf12bc733ae2cd72eafb99688dedd58fa90` |

### Ch7

Source bank: `bank/ch07/` (figure (30 pictures)). Rating 6.9.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch07/g4ch07-level-1.json | 44 | 13 | `1d534c2373bd0421912a0764b94e93b23e54ab131653676174af507475a1f151` |
| ch07/g4ch07-level-2.json | 44 | 11 | `f2c7cb474cb3c52074f230b4a5acf044c76534b7486f40b4ca991eee6a2d2823` |
| ch07/g4ch07-level-3.json | 44 | 6 | `687a68f2538577762df52591514431b6e1f7f3158e3c0bff0c5f74a0c16cd82c` |
| ch07/g4ch07-level-4.json | 38 | 0 | `efc29b385ba397a0f398a2195a02b2ee980e6a647ace72cdbff44cc9e6610ef7` |

### Ch8

Source bank: `bank/ch08/` (figure (28 clocks)). Rating 7.77.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch08/g4ch08-level-1.json | 44 | 11 | `01be3ab8212178684fdcf3d7c5a3d8d6d7d8b284d8b1992fefe50d611cb6f506` |
| ch08/g4ch08-level-2.json | 44 | 9 | `bdf3dcfc5284010b9402b4c2221cb36281327de68efab67afbe98083d6f2a8f4` |
| ch08/g4ch08-level-3.json | 44 | 6 | `e7d5281393db609aad5c716f8305a9278b1dd4c86d6e746f11c902b186cc6538` |
| ch08/g4ch08-level-4.json | 38 | 2 | `cff73db8d790463d92405de11efc327511ff823c24deee4026c373a92d043f38` |

### Ch9

Source bank: `bank/ch09/` (figure (24 pictures)). Rating 7.45.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch09/g4ch09-level-1.json | 44 | 10 | `0e0c5b2065aceb28a69dc81a2aebbf9fdf75f01ad202b468c20ef0118f214ac5` |
| ch09/g4ch09-level-2.json | 44 | 5 | `cd4d368ed995a6d4f7c989e3be7892d6e759cdb9a194ecfffd4ae6e751f82db1` |
| ch09/g4ch09-level-3.json | 44 | 3 | `7bbe3af22b5931dbb7ce9dcf451e766256c40fccd582cb4afc0f666027bb600b` |
| ch09/g4ch09-level-4.json | 38 | 6 | `ee622fe3bdcacfc1d40a6b4b0adb8471349dbd36923fd4a2b875bf0873100746` |

### Ch10

Source bank: `bank/ch10/` (figure (73 pictures)). Rating 7.5.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch10/g4ch10-level-1.json | 44 | 25 | `9bbeb930360e588c44b995c46310ba736a1e4a69f26d981511b8b2461b25a1c4` |
| ch10/g4ch10-level-2.json | 44 | 19 | `4afb826e1146f2344522e6418db2746f03c27c10b222123071fabf251a247b6c` |
| ch10/g4ch10-level-3.json | 44 | 16 | `875bdd5d6c8778539473d495ae9a97650dcb9d407ee80548121e88edd21e2f9b` |
| ch10/g4ch10-level-4.json | 38 | 13 | `5441a49939fe8c2a41eee8bc29f8ec991f35a5942ed7e38575f3b2b2958344c2` |

### Ch11

Source bank: `bank/ch11/` (figure (69 pictures)). Rating 7.25.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch11/g4ch11-level-1.json | 44 | 18 | `909615425f68cf30a1157810597caf179d1b925eee51e4cbe47d8345681f61b8` |
| ch11/g4ch11-level-2.json | 44 | 21 | `40c9adab5be092517ee853daea20ee53b066bf90235b1a48c4a3f5169d40f498` |
| ch11/g4ch11-level-3.json | 44 | 19 | `e34895e50792842daf9a31a047bbea46e7207ca3acf3c5f961351e81da82124f` |
| ch11/g4ch11-level-4.json | 38 | 11 | `071f66b0c630c0068fe86a5e8561f3f2e6660030535749f199dfe17a500d1b2b` |

### Ch12

Source bank: `bank/ch12/` (word-only (no figure build exists)). Rating 7.42.

| File | Items | Diagrams | sha256 |
|---|---|---|---|
| ch12/g4ch12-level-1.json | 44 | 0 | `d60c8a21714bb12f94faf6bac4defb2d30b9ce0f755cc27e112d5d15848f7f6b` |
| ch12/g4ch12-level-2.json | 44 | 0 | `6c071c3884c5854cbf26cf6e48cc8a70b85fb3a2d07935cc7cd62550a88c2680` |
| ch12/g4ch12-level-3.json | 44 | 0 | `1d3104f929d4f89aceb27a5f6ed286011a447aef07693354544420f0e5e896c8` |
| ch12/g4ch12-level-4.json | 38 | 0 | `d6d82d66061011aa1c51eb09c16184acf670ef995806d996a23d72c64264d148` |

## Known limits

- Figure chapters (5, 7, 8, 9, 10, 11): the accessibility text twin is not a JSON field; the figure's sentence is the item's diagram spec line.
- Ch1-3 contain 24, 23 and 7 pictures from the older Grade 4 drawer. Ch4, Ch6, Ch12 have none; Ch12 has no figure build.
- Ch1-3 numerals are grouped Indian style in the JSON; the text banks hold plain digits.
- Ch5 (41 to 38 pictures), Ch6 (one feedback line) and the post-review edits listed under Rating notes for Ch8-12 were not re-rated.
- The project status docs were not readable in this session, so their statements were not used; evidence is from the work folders, review folders and check runs.
