// Counting and Logic — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch13CountingLogicL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Systematic listing",
  "C2": "The rule of product",
  "C3": "Casework and complementary counting",
  "C4": "Two-set overlap",
  "C5": "Logical deduction",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A canteen meal is tea (T) or coffee (C) with one snack: samosa (S), pakora (P), biscuit (B) or kachori (K). Anika lists every meal once, drink first. Which meal is missing from her list? List: TS, TP, TB, TB, CS, CP, CB, CK",
    "options": [
      {
        "text": "TB",
        "correct": false,
        "feedback": "Chose TB. Named the meal written twice instead of the meal never written. TB is in the list, so it cannot be missing; the tea meals are TS, TP, TB and TB, so TK is absent.",
        "misconceptionId": "G6-WRONGOP:w1-A"
      },
      {
        "text": "CS",
        "correct": false,
        "feedback": "Chose CS. Named the meal that follows the gap, not the meal that is absent. CS is already written, and the gap after the second TB is TK.",
        "misconceptionId": "G6-RULE:w1-B"
      },
      {
        "text": "TK",
        "correct": true,
        "feedback": "Correct. Two drinks and four snacks make \\(2 × 4 = 8\\) meals, and the list has \\(8\\) entries, but TB appears twice. The tea meals are TS, TP, TB and TB, so TK is missing."
      },
      {
        "text": "CK",
        "correct": false,
        "feedback": "Chose CK. Matched the missing kachori with the wrong drink, but CK is already in the coffee row. The tea row is the one with a gap, so the missing meal is TK.",
        "misconceptionId": "G6-REPEATRULE:w1-D"
      }
    ],
    "retryHint": "Sort the list by drink, then check that each drink has every snack exactly once.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w1-A",
        "description": "Chose TB",
        "rootCause": "Wrong Operation Substituted — Named the meal written twice instead of the meal never written.",
        "remediation": "TB is in the list, so it cannot be missing; the tea meals are TS, TP, TB and TB, so TK is absent."
      },
      {
        "misconceptionId": "G6-RULE:w1-B",
        "description": "Chose CS",
        "rootCause": "Sequence Rule Misread — Named the meal that follows the gap, not the meal that is absent.",
        "remediation": "CS is already written, and the gap after the second TB is TK."
      },
      {
        "misconceptionId": "G6-REPEATRULE:w1-D",
        "description": "Chose CK",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Matched the missing kachori with the wrong drink, but CK is already in the coffee row.",
        "remediation": "The tea row is the one with a gap, so the missing meal is TK."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each of \\(30\\) players is asked about two games, and the table counts them. \\(3\\) players play neither game. How many players play both games? Table: Kho-kho — plays \\(19\\), does not \\(11\\); Hockey — plays \\(16\\), does not \\(14\\)",
    "options": [
      {
        "text": "\\(5\\) players",
        "correct": false,
        "feedback": "Chose \\(5\\) players. Took \\(19 + 16 = 35\\) and subtracted the whole \\(30\\), which keeps the \\(3\\) players who play neither in the count. Without them \\(30 − 3 = 27\\), and \\(35 − 27 = 8\\).",
        "misconceptionId": "G6-OVERLAP:w2-A"
      },
      {
        "text": "\\(27\\) players",
        "correct": false,
        "feedback": "Chose \\(27\\) players. Took \\(30 − 3 = 27\\), the players who play at least one game, and stopped there. That is not the overlap. The overlap is \\(35 − 27 = 8\\).",
        "misconceptionId": "G6-OVERLAP:w2-B"
      },
      {
        "text": "\\(11\\) players",
        "correct": false,
        "feedback": "Chose \\(11\\) players. Read the does-not cell for kho-kho as the overlap, but those \\(11\\) players are outside kho-kho. The games hold \\(19 + 16 = 35\\) places and \\(35 − 27 = 8\\).",
        "misconceptionId": "G6-OVERLAP:w2-C"
      },
      {
        "text": "\\(8\\) players",
        "correct": true,
        "feedback": "Correct. \\(30 − 3 = 27\\) players play at least one game, \\(19 + 16 = 35\\), and \\(35 − 27 = 8\\), so \\(8\\) players play both games."
      }
    ],
    "retryHint": "First find how many players play at least one of the two games, using the \\(3\\) who play neither.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies to organising what the table gives.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:w2-A",
        "description": "Chose \\(5\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(19 + 16 = 35\\) and subtracted the whole \\(30\\), which keeps the \\(3\\) players who play neither in the count.",
        "remediation": "Without them \\(30 − 3 = 27\\), and \\(35 − 27 = 8\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-B",
        "description": "Chose \\(27\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(30 − 3 = 27\\), the players who play at least one game, and stopped there.",
        "remediation": "That is not the overlap. The overlap is \\(35 − 27 = 8\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-C",
        "description": "Chose \\(11\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the does-not cell for kho-kho as the overlap, but those \\(11\\) players are outside kho-kho.",
        "remediation": "The games hold \\(19 + 16 = 35\\) places and \\(35 − 27 = 8\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A password has one letter from A, B, C and then two different digits from \\(1\\) to \\(5\\), in order. How many different passwords are possible?",
    "options": [
      {
        "text": "\\(60\\) passwords",
        "correct": true,
        "feedback": "Correct. The letter has \\(3\\) choices, the first digit \\(5\\), and the second digit \\(4\\) because one digit is used, so \\(3 × 5 × 4 = 60\\) passwords."
      },
      {
        "text": "\\(75\\) passwords",
        "correct": false,
        "feedback": "Chose \\(75\\) passwords. Gave the second digit all \\(5\\) choices, \\(3 × 5 × 5 = 75\\), but the two digits must be different, so the second digit has only \\(4\\) choices: \\(3 × 5 × 4 = 60\\).",
        "misconceptionId": "G6-REPEATRULE:w3-B"
      },
      {
        "text": "\\(12\\) passwords",
        "correct": false,
        "feedback": "Chose \\(12\\) passwords. Added the choices, \\(3 + 5 + 4 = 12\\), but each choice opens all the later ones, so they multiply: \\(3 × 5 × 4 = 60\\).",
        "misconceptionId": "G6-PRODRULE:w3-C"
      },
      {
        "text": "\\(15\\) passwords",
        "correct": false,
        "feedback": "Chose \\(15\\) passwords. Multiplied the letter by the first digit, \\(3 × 5 = 15\\), and left out the second digit, which multiplies in as well: \\(15 × 4 = 60\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Count the choices for each place from left to right, remembering that a digit already used cannot be used again.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:w3-B",
        "description": "Chose \\(75\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Gave the second digit all \\(5\\) choices, \\(3 × 5 × 5 = 75\\), but the two digits must be different, so the second digit has only \\(4\\) choices: \\(3 × 5 × 4 = 60\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-PRODRULE:w3-C",
        "description": "Chose \\(12\\) passwords",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices, \\(3 + 5 + 4 = 12\\), but each choice opens all the later ones, so they multiply: \\(3 × 5 × 4 = 60\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-D",
        "description": "Chose \\(15\\) passwords",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the letter by the first digit, \\(3 × 5 = 15\\), and left out the second digit, which multiplies in as well: \\(15 × 4 = 60\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Sana had some marbles. She lost \\(5\\) marbles, then her brother tripled the marbles she had left. Sana now has \\(21\\) marbles. How many marbles did Sana have at the start?",
    "options": [
      {
        "text": "\\(26\\) marbles",
        "correct": false,
        "feedback": "Chose \\(26\\) marbles. Added \\(21 + 5 = 26\\), undoing the \\(5\\) marbles lost but skipping the tripling. Her brother tripled her marbles, so that has to be undone first.",
        "misconceptionId": "G6-WORKBACK:w4-A"
      },
      {
        "text": "\\(12\\) marbles",
        "correct": true,
        "feedback": "Correct. Undo the tripling first: \\(21 ÷ 3 = 7\\), so \\(7\\) marbles. Then undo the loss: \\(7 + 5 = 12\\), so \\(12\\) marbles."
      },
      {
        "text": "\\(68\\) marbles",
        "correct": false,
        "feedback": "Chose \\(68\\) marbles. Tripled \\(21 × 3 = 63\\) and then added \\(5\\) to get \\(68\\), doing each step forwards instead of undoing it. The tripling is undone by dividing by \\(3\\).",
        "misconceptionId": "G6-WORKBACK:w4-C"
      },
      {
        "text": "\\(7\\) marbles",
        "correct": false,
        "feedback": "Chose \\(7\\) marbles. Divided \\(21 ÷ 3 = 7\\) to undo the tripling and stopped, forgetting the \\(5\\) marbles she lost. Those \\(5\\) must be added back.",
        "misconceptionId": "G6-WORKBACK:w4-D"
      }
    ],
    "retryHint": "List the two events in the order they happened, then take them back one at a time starting from the last.",
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:w4-A",
        "description": "Chose \\(26\\) marbles",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(21 + 5 = 26\\), undoing the \\(5\\) marbles lost but skipping the tripling.",
        "remediation": "Her brother tripled her marbles, so that has to be undone first."
      },
      {
        "misconceptionId": "G6-WORKBACK:w4-C",
        "description": "Chose \\(68\\) marbles",
        "rootCause": "Inverse Operation Not Used When Working Back — Tripled \\(21 × 3 = 63\\) and then added \\(5\\) to get \\(68\\), doing each step forwards instead of undoing it.",
        "remediation": "The tripling is undone by dividing by \\(3\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:w4-D",
        "description": "Chose \\(7\\) marbles",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided \\(21 ÷ 3 = 7\\) to undo the tripling and stopped, forgetting the \\(5\\) marbles she lost.",
        "remediation": "Those \\(5\\) must be added back."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A basket holds either \\(1\\) fruit or \\(3\\) different fruits, chosen from mango, guava, papaya and banana. The same fruits in a different order are the same basket. How many selections of fruit are possible?",
    "options": [
      {
        "text": "\\(4\\) selections",
        "correct": false,
        "feedback": "Chose \\(4\\) selections. Counted the baskets with one fruit only, so the baskets with three fruits were missed. Each three-fruit basket leaves one fruit out, which gives \\(4\\) more: \\(4 + 4 = 8\\), so \\(8\\) selections.",
        "misconceptionId": "G6-COUNT:w5-A"
      },
      {
        "text": "\\(16\\) selections",
        "correct": false,
        "feedback": "Chose \\(16\\) selections. Multiplied \\(4 × 4 = 16\\), treating the two sizes as stages that happen together, but a basket has one size only. Add the sizes: \\(4 + 4 = 8\\), so \\(8\\) selections.",
        "misconceptionId": "G6-CASEWORK:w5-B"
      },
      {
        "text": "\\(8\\) selections",
        "correct": true,
        "feedback": "Correct. Split by size. One fruit: \\(4\\) baskets. Three fruits: leave one fruit out, \\(4\\) baskets. A basket has one size, so the cases do not overlap: \\(4 + 4 = 8\\) selections."
      },
      {
        "text": "\\(28\\) selections",
        "correct": false,
        "feedback": "Chose \\(28\\) selections. Counted the three-fruit baskets in order, \\(4 × 3 × 2 = 24\\), and added the \\(4\\) one-fruit baskets: \\(4 + 24 = 28\\). Order does not matter, so the three-fruit baskets number \\(4\\), so \\(4 + 4 = 8\\), so \\(8\\) selections.",
        "misconceptionId": "G6-ORDERMATTERS:w5-D"
      }
    ],
    "retryHint": "List the baskets with one fruit, then the baskets with three fruits, and check no basket is written twice.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w5-A",
        "description": "Chose \\(4\\) selections",
        "rootCause": "Counting Off-By-One — Counted the baskets with one fruit only, so the baskets with three fruits were missed.",
        "remediation": "Each three-fruit basket leaves one fruit out, which gives \\(4\\) more: \\(4 + 4 = 8\\), so \\(8\\) selections."
      },
      {
        "misconceptionId": "G6-CASEWORK:w5-B",
        "description": "Chose \\(16\\) selections",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(4 × 4 = 16\\), treating the two sizes as stages that happen together, but a basket has one size only.",
        "remediation": "Add the sizes: \\(4 + 4 = 8\\), so \\(8\\) selections."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:w5-D",
        "description": "Chose \\(28\\) selections",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted the three-fruit baskets in order, \\(4 × 3 × 2 = 24\\), and added the \\(4\\) one-fruit baskets: \\(4 + 24 = 28\\).",
        "remediation": "Order does not matter, so the three-fruit baskets number \\(4\\), so \\(4 + 4 = 8\\), so \\(8\\) selections."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A raffle bag holds tickets numbered \\(1\\) to \\(16\\). One ticket is picked at random. What is the probability that its number is a factor of \\(12\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Divided the \\(6\\) factor tickets by the \\(10\\) tickets that are not factors, \\(\\frac{6}{10} = \\frac{3}{5}\\), which compares the two groups. All \\(16\\) tickets are possible picks, so \\(\\frac{6}{16} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Listed the factors \\(1\\), \\(2\\), \\(3\\) and \\(4\\) and stopped, so it counted \\(4\\) and missed \\(6\\) and \\(12\\). Then \\(\\frac{4}{16} = \\frac{1}{4}\\), but there are \\(6\\) factors, so \\(\\frac{6}{16} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-COUNT:w6-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Counted the tickets that are not factors, \\(16 − 6 = 10\\), as the favourable tickets, \\(\\frac{10}{16} = \\frac{5}{8}\\). The factor tickets are the \\(6\\) favourable ones, so \\(\\frac{6}{16} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. The factors of \\(12\\) up to \\(16\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(12\\), which is \\(6\\) tickets, because \\(1 × 12 = 12\\), \\(2 × 6 = 12\\) and \\(3 × 4 = 12\\). All \\(16\\) tickets are possible, so \\(\\frac{6}{16} = \\frac{3}{8}\\)."
      }
    ],
    "retryHint": "List the numbers from \\(1\\) to \\(16\\) that divide \\(12\\) exactly, then count that list and count the tickets.",
    "backward": "Chapter 3 of this grade listed the factors of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:w6-A",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Divided the \\(6\\) factor tickets by the \\(10\\) tickets that are not factors, \\(\\frac{6}{10} = \\frac{3}{5}\\), which compares the two groups.",
        "remediation": "All \\(16\\) tickets are possible picks, so \\(\\frac{6}{16} = \\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w6-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Counting Off-By-One — Listed the factors \\(1\\), \\(2\\), \\(3\\) and \\(4\\) and stopped, so it counted \\(4\\) and missed \\(6\\) and \\(12\\).",
        "remediation": "Then \\(\\frac{4}{16} = \\frac{1}{4}\\), but there are \\(6\\) factors, so \\(\\frac{6}{16} = \\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w6-C",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the tickets that are not factors, \\(16 − 6 = 10\\), as the favourable tickets, \\(\\frac{10}{16} = \\frac{5}{8}\\).",
        "remediation": "The factor tickets are the \\(6\\) favourable ones, so \\(\\frac{6}{16} = \\frac{3}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A teacher writes the numbers \\(1\\) to \\(60\\) and rubs out the multiples of \\(8\\). How many numbers are left?",
    "options": [
      {
        "text": "\\(53\\) numbers",
        "correct": true,
        "feedback": "Correct. All numbers: \\(60\\). Multiples of \\(8\\) up to \\(60\\), so \\(8\\), \\(16\\), \\(24\\), \\(32\\), \\(40\\), \\(48\\), \\(56\\), which is \\(7\\). Numbers left: \\(60 − 7 = 53\\) numbers."
      },
      {
        "text": "\\(52\\) numbers",
        "correct": false,
        "feedback": "Chose \\(52\\) numbers. Counted \\(8\\) multiples, one too many, by counting \\(64\\) as well, then took \\(60 − 8 = 52\\). The multiple \\(64\\) is past \\(60\\), so only \\(7\\) are rubbed out: \\(60 − 7 = 53\\), so \\(53\\) numbers.",
        "misconceptionId": "G6-COUNT:w7-B"
      },
      {
        "text": "\\(67\\) numbers",
        "correct": false,
        "feedback": "Chose \\(67\\) numbers. Added \\(60 + 7 = 67\\), putting the rubbed-out numbers on top of the total. They are already inside the \\(60\\), so \\(60 − 7 = 53\\), so \\(53\\) numbers.",
        "misconceptionId": "G6-PROBTOTAL:w7-C"
      },
      {
        "text": "\\(7\\) numbers",
        "correct": false,
        "feedback": "Chose \\(7\\) numbers. Counted the multiples of \\(8\\) up to \\(60\\) (\\(8\\), \\(16\\), \\(24\\), \\(32\\), \\(40\\), \\(48\\), \\(56\\)) and gave them as the answer, without taking them from the \\(60\\) numbers. \\(60 − 7 = 53\\), so \\(53\\) numbers.",
        "misconceptionId": "G6-COMPLEMENT:w7-D"
      }
    ],
    "retryHint": "List the multiples of \\(8\\) that are \\(60\\) or less, and count them.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w7-B",
        "description": "Chose \\(52\\) numbers",
        "rootCause": "Counting Off-By-One — Counted \\(8\\) multiples, one too many, by counting \\(64\\) as well, then took \\(60 − 8 = 52\\).",
        "remediation": "The multiple \\(64\\) is past \\(60\\), so only \\(7\\) are rubbed out: \\(60 − 7 = 53\\), so \\(53\\) numbers."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w7-C",
        "description": "Chose \\(67\\) numbers",
        "rootCause": "Probability Not Put Over All the Outcomes — Added \\(60 + 7 = 67\\), putting the rubbed-out numbers on top of the total.",
        "remediation": "They are already inside the \\(60\\), so \\(60 − 7 = 53\\), so \\(53\\) numbers."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:w7-D",
        "description": "Chose \\(7\\) numbers",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the multiples of \\(8\\) up to \\(60\\) (\\(8\\), \\(16\\), \\(24\\), \\(32\\), \\(40\\), \\(48\\), \\(56\\)) and gave them as the answer, without taking them from the \\(60\\) numbers.",
        "remediation": "\\(60 − 7 = 53\\), so \\(53\\) numbers."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A gift set is either a pen and a notebook, or a pencil box, an eraser and a sharpener, one item from each group. There are \\(4\\) pens, \\(3\\) notebooks, \\(2\\) pencil boxes, \\(5\\) erasers and \\(2\\) sharpeners. How many different sets are there?",
    "options": [
      {
        "text": "\\(12\\) sets",
        "correct": false,
        "feedback": "Chose \\(12\\) sets. Counted only the pen-and-notebook case, \\(4 × 3 = 12\\), and left out the other kind of set. The pencil box case gives \\(2 × 5 × 2 = 20\\) sets, so \\(12 + 20 = 32\\) sets.",
        "misconceptionId": "G6-CASEWORK:w8-A"
      },
      {
        "text": "\\(32\\) sets",
        "correct": true,
        "feedback": "Correct. Pen and notebook: \\(4 × 3 = 12\\) sets. Pencil box, eraser and sharpener: \\(2 × 5 × 2 = 20\\) sets. No set is in both cases, so \\(12 + 20 = 32\\) sets."
      },
      {
        "text": "\\(20\\) sets",
        "correct": false,
        "feedback": "Chose \\(20\\) sets. Counted only the pencil box case, \\(2 × 5 × 2 = 20\\), and left out the pen-and-notebook sets. That case gives \\(4 × 3 = 12\\) sets, so \\(20 + 12 = 32\\) sets.",
        "misconceptionId": "G6-CASEWORK:w8-C"
      },
      {
        "text": "\\(16\\) sets",
        "correct": false,
        "feedback": "Chose \\(16\\) sets. Added the five group sizes, \\(4 + 3 + 2 + 5 + 2 = 16\\), instead of multiplying the choices inside each case. Each case multiplies, giving \\(12\\) sets and \\(20\\) sets, so \\(12 + 20 = 32\\) sets.",
        "misconceptionId": "G6-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Treat the two kinds of set separately. Count the sets of one kind, then the sets of the other kind, and join the counts.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:w8-A",
        "description": "Chose \\(12\\) sets",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the pen-and-notebook case, \\(4 × 3 = 12\\), and left out the other kind of set.",
        "remediation": "The pencil box case gives \\(2 × 5 × 2 = 20\\) sets, so \\(12 + 20 = 32\\) sets."
      },
      {
        "misconceptionId": "G6-CASEWORK:w8-C",
        "description": "Chose \\(20\\) sets",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the pencil box case, \\(2 × 5 × 2 = 20\\), and left out the pen-and-notebook sets.",
        "remediation": "That case gives \\(4 × 3 = 12\\) sets, so \\(20 + 12 = 32\\) sets."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-D",
        "description": "Chose \\(16\\) sets",
        "rootCause": "Wrong Operation Substituted — Added the five group sizes, \\(4 + 3 + 2 + 5 + 2 = 16\\), instead of multiplying the choices inside each case.",
        "remediation": "Each case multiplies, giving \\(12\\) sets and \\(20\\) sets, so \\(12 + 20 = 32\\) sets."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A beetle walks from start to finish, \\(3\\) steps across and \\(2\\) up, moving only right or up, and never enters the one blocked point. The clues name that point, written (across, up). How many different paths can it take? Grid (\\(3\\) across, \\(2\\) up): start bottom-left, finish top-right Clues: \\(1\\). The blocked point is on the bottom row. \\(2\\). Its across number is not one. \\(3\\). It is not a corner point.",
    "options": [
      {
        "text": "\\(9\\) paths",
        "correct": false,
        "feedback": "Chose \\(9\\) paths. Stopped after Clue \\(2\\) and took the corner (\\(3\\), \\(0\\)) as the blocked point, ignoring Clue \\(3\\). Only one path uses (\\(3\\), \\(0\\)), so \\(10 − 1 = 9\\), but the clues point to (\\(2\\), \\(0\\)).",
        "misconceptionId": "G6-CLUEREV:d1-A"
      },
      {
        "text": "\\(7\\) paths",
        "correct": true,
        "feedback": "Correct. The clues leave only (\\(2\\), \\(0\\)). Listing all paths gives \\(10\\), and the \\(3\\) that start RR pass through (\\(2\\), \\(0\\)): RRRUU, RRURU and RRUUR. So \\(10 − 3 = 7\\) paths."
      },
      {
        "text": "\\(10\\) paths",
        "correct": false,
        "feedback": "Chose \\(10\\) paths. Gave all the paths from the start to the finish and ignored the blocked point. Three of the \\(10\\) paths pass through (\\(2\\), \\(0\\)), so \\(10 − 3 = 7\\) paths.",
        "misconceptionId": "G6-CONDITION:d1-C"
      },
      {
        "text": "\\(4\\) paths",
        "correct": false,
        "feedback": "Chose \\(4\\) paths. Dropped Clue \\(2\\) and took (\\(1\\), \\(0\\)) as the blocked point. Clue \\(2\\) says the across number is not \\(1\\), so the point is (\\(2\\), \\(0\\)), and \\(10 − 3 = 7\\) paths remain.",
        "misconceptionId": "G6-CLUEREV:d1-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:d1-A",
        "description": "Chose \\(9\\) paths",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Stopped after Clue \\(2\\) and took the corner (\\(3\\), \\(0\\)) as the blocked point, ignoring Clue \\(3\\).",
        "remediation": "Only one path uses (\\(3\\), \\(0\\)), so \\(10 − 1 = 9\\), but the clues point to (\\(2\\), \\(0\\))."
      },
      {
        "misconceptionId": "G6-CONDITION:d1-C",
        "description": "Chose \\(10\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave all the paths from the start to the finish and ignored the blocked point.",
        "remediation": "Three of the \\(10\\) paths pass through (\\(2\\), \\(0\\)), so \\(10 − 3 = 7\\) paths."
      },
      {
        "misconceptionId": "G6-CLUEREV:d1-D",
        "description": "Chose \\(4\\) paths",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Dropped Clue \\(2\\) and took (\\(1\\), \\(0\\)) as the blocked point.",
        "remediation": "Clue \\(2\\) says the across number is not \\(1\\), so the point is (\\(2\\), \\(0\\)), and \\(10 − 3 = 7\\) paths remain."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each member of the class is in the singing group, the dance group, both or neither. Use the clues to find the greatest possible number of members in both groups. Clues: \\(1\\). The dance group has twice as many members as the singing group. \\(2\\). The two group sizes add up to \\(36\\). \\(3\\). The class has \\(30\\) members. \\(4\\). At most \\(2\\) members are in neither group.",
    "options": [
      {
        "text": "\\(8\\) members",
        "correct": true,
        "feedback": "Correct. \\(36 ÷ 3 = 12\\), so singing has \\(12\\) and dance has \\(12 + 12 = 24\\). At most \\(2\\) are in neither, so at least \\(30 − 2 = 28\\) are in a group, and the overlap is at most \\(36 − 28 = 8\\) members."
      },
      {
        "text": "\\(24\\) members",
        "correct": false,
        "feedback": "Chose \\(24\\) members. Took the size of the dance group as the overlap, but the overlap can never be larger than the smaller group. With at least \\(28\\) members in a group the overlap is \\(36 − 28 = 8\\).",
        "misconceptionId": "G6-BOUNDS:d2-B"
      },
      {
        "text": "\\(12\\) members",
        "correct": false,
        "feedback": "Chose \\(12\\) members. Took the size of the singing group, the smaller one, as the greatest overlap, but at most \\(2\\) are in neither group, so at least \\(28\\) are in a group and the overlap cannot reach \\(12\\). It is \\(36 − 28 = 8\\).",
        "misconceptionId": "G6-BOUNDS:d2-C"
      },
      {
        "text": "\\(6\\) members",
        "correct": false,
        "feedback": "Chose \\(6\\) members. Took all \\(30\\) members as being in a group, \\(36 − 30 = 6\\), which is the least possible overlap and not the greatest. The greatest comes when \\(2\\) are in neither: \\(36 − 28 = 8\\).",
        "misconceptionId": "G6-BOUNDS:d2-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies to joining a deduction with an overlap count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:d2-B",
        "description": "Chose \\(24\\) members",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the size of the dance group as the overlap, but the overlap can never be larger than the smaller group.",
        "remediation": "With at least \\(28\\) members in a group the overlap is \\(36 − 28 = 8\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:d2-C",
        "description": "Chose \\(12\\) members",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the size of the singing group, the smaller one, as the greatest overlap, but at most \\(2\\) are in neither group, so at least \\(28\\) are in a group and the overlap cannot reach \\(12\\).",
        "remediation": "It is \\(36 − 28 = 8\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:d2-D",
        "description": "Chose \\(6\\) members",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took all \\(30\\) members as being in a group, \\(36 − 30 = 6\\), which is the least possible overlap and not the greatest.",
        "remediation": "The greatest comes when \\(2\\) are in neither: \\(36 − 28 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A meal is a bread, then a curry, then a sweet. Roti goes with \\(3\\) curries and \\(2\\) sweets, paratha with \\(2\\) curries and \\(4\\) sweets, and puri with \\(1\\) curry and \\(5\\) sweets. How many different meals are possible?",
    "options": [
      {
        "text": "\\(66\\) meals",
        "correct": false,
        "feedback": "Chose \\(66\\) meals. Added all the curries, \\(3 + 2 + 1 = 6\\), and all the sweets, \\(2 + 4 + 5 = 11\\), then multiplied, \\(6 × 11 = 66\\), as if any curry and sweet went with any bread, but they depend on the bread: \\(6 + 8 + 5 = 19\\).",
        "misconceptionId": "G6-PRODRULE:d3-A"
      },
      {
        "text": "\\(18\\) meals",
        "correct": false,
        "feedback": "Chose \\(18\\) meals. Gave all \\(3\\) breads the \\(3\\) curries and \\(2\\) sweets that roti has, \\(3 × 3 × 2 = 18\\), but paratha and puri have their own numbers, so each bread is worked out on its own: \\(6 + 8 + 5 = 19\\).",
        "misconceptionId": "G6-CASEWORK:d3-B"
      },
      {
        "text": "\\(17\\) meals",
        "correct": false,
        "feedback": "Chose \\(17\\) meals. Added inside each bread, \\(3 + 2 = 5\\), \\(2 + 4 = 6\\) and \\(1 + 5 = 6\\), then \\(5 + 6 + 6 = 17\\), but a curry and a sweet are chosen together, so inside a bread they multiply: \\(6 + 8 + 5 = 19\\).",
        "misconceptionId": "G6-PRODRULE:d3-C"
      },
      {
        "text": "\\(19\\) meals",
        "correct": true,
        "feedback": "Correct. Work bread by bread and multiply inside each: roti \\(3 × 2 = 6\\), paratha \\(2 × 4 = 8\\), puri \\(1 × 5 = 5\\), and the breads are separate cases, so \\(6 + 8 + 5 = 19\\) meals."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d3-A",
        "description": "Chose \\(66\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added all the curries, \\(3 + 2 + 1 = 6\\), and all the sweets, \\(2 + 4 + 5 = 11\\), then multiplied, \\(6 × 11 = 66\\), as if any curry and sweet went with any bread, but they depend on the bread: \\(6 + 8 + 5 = 19\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:d3-B",
        "description": "Chose \\(18\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave all \\(3\\) breads the \\(3\\) curries and \\(2\\) sweets that roti has, \\(3 × 3 × 2 = 18\\), but paratha and puri have their own numbers, so each bread is worked out on its own: \\(6 + 8 + 5 = 19\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-PRODRULE:d3-C",
        "description": "Chose \\(17\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added inside each bread, \\(3 + 2 = 5\\), \\(2 + 4 = 6\\) and \\(1 + 5 = 6\\), then \\(5 + 6 + 6 = 17\\), but a curry and a sweet are chosen together, so inside a bread they multiply: \\(6 + 8 + 5 = 19\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Ila arranges three different cards from \\(1\\), \\(2\\), \\(3\\) and \\(4\\) in a row to make a code. She claims that for every last digit, exactly \\(4\\) codes greater than \\(200\\) end in that digit. Which last digit shows the claim is false?",
    "options": [
      {
        "text": "Ending in \\(2\\)",
        "correct": false,
        "feedback": "Chose Ending in \\(2\\). Counted every code ending in \\(2\\) and forgot that only codes greater than \\(200\\) count. The first digit could be \\(1\\), \\(3\\) or \\(4\\), giving \\(3 × 2 = 6\\), but a code starting with \\(1\\) is less than \\(200\\). So \\(2 × 2 = 4\\) codes count and the claim holds.",
        "misconceptionId": "G6-COUNT:d4-A"
      },
      {
        "text": "Ending in \\(3\\)",
        "correct": false,
        "feedback": "Chose Ending in \\(3\\). Left the \\(3\\) among the first-digit choices, giving \\(3 × 2 = 6\\) codes. The \\(3\\) is already used at the end, so the first digit is \\(2\\) or \\(4\\) and \\(2 × 2 = 4\\) codes, so the claim holds.",
        "misconceptionId": "G6-REPEATRULE:d4-B"
      },
      {
        "text": "Ending in \\(1\\)",
        "correct": true,
        "feedback": "Correct. Ending in \\(1\\), the first digit can be \\(2\\), \\(3\\) or \\(4\\) and the middle digit is one of the \\(2\\) cards left, so \\(3 × 2 = 6\\) codes, not \\(4\\). Every other last digit gives \\(2 × 2 = 4\\) codes."
      },
      {
        "text": "Ending in \\(4\\)",
        "correct": false,
        "feedback": "Chose Ending in \\(4\\). Counted only the choices for the first digit, \\(2\\) and \\(3\\), and forgot the middle digit. With \\(2\\) choices for the middle digit as well, \\(2 × 2 = 4\\) codes, so the claim holds.",
        "misconceptionId": "G6-COUNT:d4-D"
      }
    ],
    "backward": "No Stage 7 objective covers counterexamples; TWM.\\(04\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d4-A",
        "description": "Chose Ending in \\(2\\)",
        "rootCause": "Counting Off-By-One — Counted every code ending in \\(2\\) and forgot that only codes greater than \\(200\\) count.",
        "remediation": "The first digit could be \\(1\\), \\(3\\) or \\(4\\), giving \\(3 × 2 = 6\\), but a code starting with \\(1\\) is less than \\(200\\). So \\(2 × 2 = 4\\) codes count and the claim holds."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d4-B",
        "description": "Chose Ending in \\(3\\)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Left the \\(3\\) among the first-digit choices, giving \\(3 × 2 = 6\\) codes.",
        "remediation": "The \\(3\\) is already used at the end, so the first digit is \\(2\\) or \\(4\\) and \\(2 × 2 = 4\\) codes, so the claim holds."
      },
      {
        "misconceptionId": "G6-COUNT:d4-D",
        "description": "Chose Ending in \\(4\\)",
        "rootCause": "Counting Off-By-One — Counted only the choices for the first digit, \\(2\\) and \\(3\\), and forgot the middle digit.",
        "remediation": "With \\(2\\) choices for the middle digit as well, \\(2 × 2 = 4\\) codes, so the claim holds."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "How many three-digit even numbers can be made from the digits \\(0\\), \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), using each digit at most once in a number? A number cannot start with \\(0\\).",
    "options": [
      {
        "text": "\\(60\\) numbers",
        "correct": false,
        "feedback": "Chose \\(60\\) numbers. Multiplied \\(3 × 5 × 4 = 60\\), allowing \\(0\\) as the first digit in every case. A number cannot start with \\(0\\), so units \\(2\\) and \\(4\\) each have \\(4 × 4 = 16\\), so \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d5-A"
      },
      {
        "text": "\\(36\\) numbers",
        "correct": false,
        "feedback": "Chose \\(36\\) numbers. Added only two cases, units \\(0\\) and units \\(2\\), \\(20 + 16 = 36\\), so the case of units digit \\(4\\) was missed. Add it: \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d5-B"
      },
      {
        "text": "\\(52\\) numbers",
        "correct": true,
        "feedback": "Correct. Split by the units digit. Units \\(0\\): hundreds has \\(5\\) choices and tens \\(4\\), so \\(5 × 4 = 20\\). Units \\(2\\): hundreds has \\(4\\) choices (not \\(0\\) or \\(2\\)) and tens \\(4\\), so \\(4 × 4 = 16\\). Units \\(4\\): also \\(16\\). The cases do not overlap: \\(20 + 16 + 16 = 52\\) numbers."
      },
      {
        "text": "\\(48\\) numbers",
        "correct": false,
        "feedback": "Chose \\(48\\) numbers. Gave each of the \\(3\\) units digits the same \\(4 × 4 = 16\\) numbers, and \\(3 × 16 = 48\\). With units \\(0\\) the hundreds digit can be any of \\(5\\) digits, \\(5 × 4 = 20\\), so \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d5-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d5-A",
        "description": "Chose \\(60\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(3 × 5 × 4 = 60\\), allowing \\(0\\) as the first digit in every case.",
        "remediation": "A number cannot start with \\(0\\), so units \\(2\\) and \\(4\\) each have \\(4 × 4 = 16\\), so \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:d5-B",
        "description": "Chose \\(36\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added only two cases, units \\(0\\) and units \\(2\\), \\(20 + 16 = 36\\), so the case of units digit \\(4\\) was missed.",
        "remediation": "Add it: \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:d5-D",
        "description": "Chose \\(48\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave each of the \\(3\\) units digits the same \\(4 × 4 = 16\\) numbers, and \\(3 × 16 = 48\\).",
        "remediation": "With units \\(0\\) the hundreds digit can be any of \\(5\\) digits, \\(5 × 4 = 20\\), so \\(20 + 16 + 16 = 52\\), so \\(52\\) numbers."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Neha, Om, Pia, Quin and Ravi stand in a row from left to right, each once. How many different orders fit all three clues? Clues: \\(1\\). Neha stands first. \\(2\\). Om stands directly after Neha. \\(3\\). Pia does not stand last.",
    "options": [
      {
        "text": "\\(4\\) orders",
        "correct": true,
        "feedback": "Correct. Clues \\(1\\) and \\(2\\) fix Neha first and Om second. Pia, Quin and Ravi fill places \\(3\\) to \\(5\\) in \\(3 × 2 × 1 = 6\\) orders. With Pia last there are \\(2 × 1 = 2\\) orders. Clue \\(3\\) removes them, so \\(6 − 2 = 4\\) orders."
      },
      {
        "text": "\\(24\\) orders",
        "correct": false,
        "feedback": "Chose \\(24\\) orders. Used clue \\(1\\) alone: Neha first and the other four in any order, \\(4 × 3 × 2 × 1 = 24\\). Clue \\(2\\) fixes Om second and leaves \\(3\\) pupils for \\(3\\) places, so \\(6\\) orders, and clue \\(3\\) removes \\(2\\) of them, giving \\(4\\) orders.",
        "misconceptionId": "G6-CLUEREV:d6-B"
      },
      {
        "text": "\\(6\\) orders",
        "correct": false,
        "feedback": "Chose \\(6\\) orders. Placed Neha and Om by clues \\(1\\) and \\(2\\), then arranged the other three freely, \\(3 × 2 × 1 = 6\\), and ignored clue \\(3\\). Pia may not be last, and \\(2\\) of those \\(6\\) orders have Pia last, so \\(6 − 2 = 4\\) orders.",
        "misconceptionId": "G6-CONDITION:d6-C"
      },
      {
        "text": "\\(2\\) orders",
        "correct": false,
        "feedback": "Chose \\(2\\) orders. Counted the orders with Pia last, \\(2 × 1 = 2\\), which are exactly the orders that clue \\(3\\) forbids. Take them away from all \\(6\\) orders: \\(6 − 2 = 4\\) orders.",
        "misconceptionId": "G6-COMPLEMENT:d6-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:d6-B",
        "description": "Chose \\(24\\) orders",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Used clue \\(1\\) alone: Neha first and the other four in any order, \\(4 × 3 × 2 × 1 = 24\\).",
        "remediation": "Clue \\(2\\) fixes Om second and leaves \\(3\\) pupils for \\(3\\) places, so \\(6\\) orders, and clue \\(3\\) removes \\(2\\) of them, giving \\(4\\) orders."
      },
      {
        "misconceptionId": "G6-CONDITION:d6-C",
        "description": "Chose \\(6\\) orders",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Placed Neha and Om by clues \\(1\\) and \\(2\\), then arranged the other three freely, \\(3 × 2 × 1 = 6\\), and ignored clue \\(3\\).",
        "remediation": "Pia may not be last, and \\(2\\) of those \\(6\\) orders have Pia last, so \\(6 − 2 = 4\\) orders."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d6-D",
        "description": "Chose \\(2\\) orders",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the orders with Pia last, \\(2 × 1 = 2\\), which are exactly the orders that clue \\(3\\) forbids.",
        "remediation": "Take them away from all \\(6\\) orders: \\(6 − 2 = 4\\) orders."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "These one-way legs have lengths in km. A route is quick if no route from A to F is shorter. How many routes from A to F are not quick? Routes: A to B \\(2\\), A to C \\(3\\), B to C \\(1\\), B to D \\(4\\), B to E \\(3\\), C to D \\(1\\), C to E \\(4\\), D to E \\(1\\), D to F \\(2\\), E to F \\(3\\)",
    "options": [
      {
        "text": "\\(2\\) routes",
        "correct": false,
        "feedback": "Chose \\(2\\) routes. Counted the quick routes themselves, the two with the least total of \\(6\\) km, instead of the routes that are not quick. There are \\(9\\) routes in all, so \\(9 − 2 = 7\\) routes are not quick.",
        "misconceptionId": "G6-PATHS:d7-A"
      },
      {
        "text": "\\(7\\) routes",
        "correct": true,
        "feedback": "Correct. Listing every route from A to F gives \\(9\\) routes, with totals \\(6\\), \\(6\\), \\(8\\), \\(8\\), \\(8\\), \\(8\\), \\(10\\), \\(10\\) and \\(10\\) km. Two routes have the least total, \\(6\\) km, so \\(9 − 2 = 7\\) routes are not quick."
      },
      {
        "text": "\\(9\\) routes",
        "correct": false,
        "feedback": "Chose \\(9\\) routes. Counted every route from A to F without taking away the quick ones. Two routes have the least total, \\(6\\) km, so \\(9 − 2 = 7\\) routes are not quick.",
        "misconceptionId": "G6-COMPLEMENT:d7-C"
      },
      {
        "text": "\\(8\\) routes",
        "correct": false,
        "feedback": "Chose \\(8\\) routes. Found one route of \\(6\\) km and stopped, so only that one was taken away: \\(9 − 1 = 8\\). A second route, A, B, C, D, F, also totals \\(6\\) km, so \\(9 − 2 = 7\\) routes are not quick.",
        "misconceptionId": "G6-PATHS:d7-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:d7-A",
        "description": "Chose \\(2\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the quick routes themselves, the two with the least total of \\(6\\) km, instead of the routes that are not quick.",
        "remediation": "There are \\(9\\) routes in all, so \\(9 − 2 = 7\\) routes are not quick."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d7-C",
        "description": "Chose \\(9\\) routes",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted every route from A to F without taking away the quick ones.",
        "remediation": "Two routes have the least total, \\(6\\) km, so \\(9 − 2 = 7\\) routes are not quick."
      },
      {
        "misconceptionId": "G6-PATHS:d7-D",
        "description": "Chose \\(8\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Found one route of \\(6\\) km and stopped, so only that one was taken away: \\(9 − 1 = 8\\).",
        "remediation": "A second route, A, B, C, D, F, also totals \\(6\\) km, so \\(9 − 2 = 7\\) routes are not quick."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each of \\(36\\) players plays singles, doubles or both. All who play singles, both included, are twice as many as all who play doubles, and at least \\(16\\) play doubles. What is the least possible number who play both?",
    "options": [
      {
        "text": "\\(0\\) players",
        "correct": false,
        "feedback": "Chose \\(0\\) players. Used \\(36 ÷ 3 = 12\\) for the doubles group, which makes the two groups fill the \\(36\\) players with no overlap, but at least \\(16\\) players play doubles, so a group of \\(12\\) is not allowed.",
        "misconceptionId": "G6-REPEATRULE:d8-A"
      },
      {
        "text": "\\(16\\) players",
        "correct": false,
        "feedback": "Chose \\(16\\) players. Took the \\(16\\) who must play doubles as the overlap, but they are the whole doubles group, and the overlap is only the part of it that also plays singles. The singles group is \\(32\\), and \\(32 + 16 − 36 = 12\\).",
        "misconceptionId": "G6-OVERLAP:d8-B"
      },
      {
        "text": "\\(18\\) players",
        "correct": false,
        "feedback": "Chose \\(18\\) players. Took the largest doubles group that fits, \\(18\\), and found \\(36 + 18 = 54\\) and \\(54 − 36 = 18\\), but the least overlap needs the smallest doubles group, \\(16\\), which gives \\(32 + 16 − 36 = 12\\).",
        "misconceptionId": "G6-BOUNDS:d8-C"
      },
      {
        "text": "\\(12\\) players",
        "correct": true,
        "feedback": "Correct. The doubles group has at least \\(16\\) players and the singles group is twice as large, \\(16 × 2 = 32\\), so the groups hold \\(16 + 32 = 48\\) places for \\(36\\) players and at least \\(48 − 36 = 12\\) play both. A larger doubles group only raises the overlap, so \\(12\\) is the least."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies to joining a size clue with an overlap count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d8-A",
        "description": "Chose \\(0\\) players",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Used \\(36 ÷ 3 = 12\\) for the doubles group, which makes the two groups fill the \\(36\\) players with no overlap, but at least \\(16\\) players play doubles, so a group of \\(12\\) is not allowed.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-OVERLAP:d8-B",
        "description": "Chose \\(16\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(16\\) who must play doubles as the overlap, but they are the whole doubles group, and the overlap is only the part of it that also plays singles.",
        "remediation": "The singles group is \\(32\\), and \\(32 + 16 − 36 = 12\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:d8-C",
        "description": "Chose \\(18\\) players",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the largest doubles group that fits, \\(18\\), and found \\(36 + 18 = 54\\) and \\(54 − 36 = 18\\), but the least overlap needs the smallest doubles group, \\(16\\), which gives \\(32 + 16 − 36 = 12\\).",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A password is one digit from \\(1\\) to \\(3\\), then two different letters, in order. There are \\(90\\) passwords in all. Which statement correctly finds how many letters there are?",
    "options": [
      {
        "text": "\\(7\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), where \\(6\\) is the second letter's choices, one fewer than the letters",
        "correct": false,
        "feedback": "Chose \\(7\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), where \\(6\\) is the second letter's choices, one fewer than the letters. Gave the larger factor to the second letter, but the second letter has the fewer choices, so the first has \\(6\\) and the second has \\(5\\), and \\(3 × 6 × 5 = 90\\).",
        "misconceptionId": "G6-COMPARE:d9-A"
      },
      {
        "text": "\\(5\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), so the smaller factor is the number of letters",
        "correct": false,
        "feedback": "Chose \\(5\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), so the smaller factor is the number of letters. Took the smaller factor of \\(30 = 5 × 6\\), but the first letter has all the letters and the second has one fewer, so the first letter has \\(6\\) choices: \\(3 × 6 × 5 = 90\\).",
        "misconceptionId": "G6-REPEATRULE:d9-B"
      },
      {
        "text": "\\(10\\) letters, because the digit does not change the letters, so \\(90 = 10 × 9\\) gives the two letter stages",
        "correct": false,
        "feedback": "Chose \\(10\\) letters, because the digit does not change the letters, so \\(90 = 10 × 9\\) gives the two letter stages. Left the digit stage out and used \\(90 = 10 × 9\\) for the letters, but the \\(3\\) digit choices multiply in as well: \\(3 × 6 × 5 = 90\\), so there are \\(6\\) letters.",
        "misconceptionId": "G6-PRODRULE:d9-C"
      },
      {
        "text": "\\(6\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 6 × 5\\), a first letter with \\(6\\) choices and a second letter with one fewer",
        "correct": true,
        "feedback": "Correct. The digit has \\(3\\) choices, so the two letters make \\(90 ÷ 3 = 30\\) passwords per digit, and a first letter with some choices and a second letter with one fewer give \\(30 = 6 × 5\\), so there are \\(6\\) letters."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d9-A",
        "description": "Chose \\(7\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), where \\(6\\) is the second letter's choices, one fewer than the letters",
        "rootCause": "Values Not Actually Compared — Gave the larger factor to the second letter, but the second letter has the fewer choices, so the first has \\(6\\) and the second has \\(5\\), and \\(3 × 6 × 5 = 90\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d9-B",
        "description": "Chose \\(5\\) letters, because \\(90 ÷ 3 = 30\\) and \\(30 = 5 × 6\\), so the smaller factor is the number of letters",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took the smaller factor of \\(30 = 5 × 6\\), but the first letter has all the letters and the second has one fewer, so the first letter has \\(6\\) choices: \\(3 × 6 × 5 = 90\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-PRODRULE:d9-C",
        "description": "Chose \\(10\\) letters, because the digit does not change the letters, so \\(90 = 10 × 9\\) gives the two letter stages",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Left the digit stage out and used \\(90 = 10 × 9\\) for the letters, but the \\(3\\) digit choices multiply in as well: \\(3 × 6 × 5 = 90\\), so there are \\(6\\) letters.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Four friends sit in seats \\(1\\) to \\(4\\), one friend to a seat, and Rohan works out who sits where. Which line contains the first mistake? Clues: \\(1\\). Kabir sits in seat \\(4\\). \\(2\\). Tanu's seat number is lower than Lopa's. \\(3\\). Jaya sits directly between Tanu and Lopa. Line \\(1\\): Kabir is in seat \\(4\\), so the other three fill seats \\(1\\), \\(2\\) and \\(3\\) Line \\(2\\): Jaya is directly between Tanu and Lopa, so Jaya is in seat \\(2\\) Line \\(3\\): Tanu's seat number is lower than Lopa's, so Tanu is in seat \\(3\\) and Lopa in seat \\(1\\) Line \\(4\\): So the seats from \\(1\\) to \\(4\\) hold Lopa, Jaya, Tanu, Kabir",
    "options": [
      {
        "text": "Line \\(1\\) (Kabir is in seat \\(4\\), so the other three fill seats \\(1\\), \\(2\\) and \\(3\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Kabir is in seat \\(4\\), so the other three fill seats \\(1\\), \\(2\\) and \\(3\\)). Doubted the first line because it uses only one clue. Clue \\(1\\) puts Kabir in seat \\(4\\), so seats \\(1\\), \\(2\\) and \\(3\\) do go to the other three friends.",
        "misconceptionId": "G6-LINEJUDGE:d10-A"
      },
      {
        "text": "Line \\(2\\) (Jaya is directly between Tanu and Lopa, so Jaya is in seat \\(2\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Jaya is directly between Tanu and Lopa, so Jaya is in seat \\(2\\)). Expected Jaya to sit next to Kabir, but clue \\(3\\) puts her between Tanu and Lopa. With those two in seats \\(1\\) and \\(3\\), Jaya is in seat \\(2\\).",
        "misconceptionId": "G6-CLUEREV:d10-B"
      },
      {
        "text": "Line \\(3\\) (Tanu's seat number is lower than Lopa's, so Tanu is in seat \\(3\\) and Lopa in seat \\(1\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) reverses clue \\(2\\): a lower seat number for Tanu means Tanu is in seat \\(1\\) and Lopa in seat \\(3\\), not the other way round."
      },
      {
        "text": "Line \\(4\\) (So the seats from \\(1\\) to \\(4\\) hold Lopa, Jaya, Tanu, Kabir)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the seats from \\(1\\) to \\(4\\) hold Lopa, Jaya, Tanu, Kabir). Distrusted the closing line because it names all four friends at once. It only lists what lines \\(1\\) to \\(3\\) gave, so the error was made earlier, in line \\(3\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d10-D"
      }
    ],
    "backward": "No Stage 7 objective covers ordering from clues; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d10-A",
        "description": "Chose Line \\(1\\) (Kabir is in seat \\(4\\), so the other three fill seats \\(1\\), \\(2\\) and \\(3\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the first line because it uses only one clue.",
        "remediation": "Clue \\(1\\) puts Kabir in seat \\(4\\), so seats \\(1\\), \\(2\\) and \\(3\\) do go to the other three friends."
      },
      {
        "misconceptionId": "G6-CLUEREV:d10-B",
        "description": "Chose Line \\(2\\) (Jaya is directly between Tanu and Lopa, so Jaya is in seat \\(2\\))",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Expected Jaya to sit next to Kabir, but clue \\(3\\) puts her between Tanu and Lopa.",
        "remediation": "With those two in seats \\(1\\) and \\(3\\), Jaya is in seat \\(2\\)."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:d10-D",
        "description": "Chose Line \\(4\\) (So the seats from \\(1\\) to \\(4\\) hold Lopa, Jaya, Tanu, Kabir)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Distrusted the closing line because it names all four friends at once.",
        "remediation": "It only lists what lines \\(1\\) to \\(3\\) gave, so the error was made earlier, in line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A pupil counts the two-digit numbers with no digit \\(6\\), first counting those with a \\(6\\) by cases. Which line contains the first mistake? Line \\(1\\): Tens digit \\(6\\), so \\(69 − 60 + 1 = 10\\). Line \\(2\\): Units digit \\(6\\): ten numbers end in \\(6\\), less \\(6\\) itself: \\(10 − 1 = 9\\). Line \\(3\\): Add the cases: \\(10 + 9 = 19\\). Line \\(4\\): Without a \\(6\\), so \\(90 − 19 = 71\\).",
    "options": [
      {
        "text": "Line \\(3\\) (Add the cases: \\(10 + 9 = 19\\))",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are true, but the two cases are not separate: \\(66\\) has a \\(6\\) in the tens place and in the units place, so it was counted in both. The count is \\(10 + 9 − 1 = 18\\), not \\(19\\)."
      },
      {
        "text": "Line \\(2\\) (Units digit \\(6\\): ten numbers end in \\(6\\), less \\(6\\) itself: \\(10 − 1 = 9\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Units digit \\(6\\): ten numbers end in \\(6\\), less \\(6\\) itself: \\(10 − 1 = 9\\)). Kept \\(6\\) in the list of numbers ending in \\(6\\) and so thought \\(9\\) was one too few. But \\(6\\) is not a two-digit number, so \\(10 − 1 = 9\\) is correct and the mistake is later.",
        "misconceptionId": "G6-COUNT:d11-B"
      },
      {
        "text": "Line \\(1\\) (Tens digit \\(6\\), so \\(69 − 60 + 1 = 10\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Tens digit \\(6\\), so \\(69 − 60 + 1 = 10\\)). Subtracted \\(69 − 60 = 9\\) and forgot to count both ends, so Line \\(1\\) looked wrong. Counting both ends gives \\(69 − 60 + 1 = 10\\), so Line \\(1\\) is correct and the mistake is later.",
        "misconceptionId": "G6-LINEJUDGE:d11-C"
      },
      {
        "text": "Line \\(4\\) (Without a \\(6\\), so \\(90 − 19 = 71\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Without a \\(6\\), so \\(90 − 19 = 71\\)). Thought there are \\(99\\) two-digit numbers, counting \\(1\\) to \\(99\\), so \\(90\\) looked wrong. Two-digit numbers run from \\(10\\) to \\(99\\), which is \\(90\\), so the subtraction is true for the total in Line \\(3\\) and the first mistake is before it.",
        "misconceptionId": "G6-LINEJUDGE:d11-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d11-B",
        "description": "Chose Line \\(2\\) (Units digit \\(6\\): ten numbers end in \\(6\\), less \\(6\\) itself: \\(10 − 1 = 9\\))",
        "rootCause": "Counting Off-By-One — Kept \\(6\\) in the list of numbers ending in \\(6\\) and so thought \\(9\\) was one too few.",
        "remediation": "But \\(6\\) is not a two-digit number, so \\(10 − 1 = 9\\) is correct and the mistake is later."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d11-C",
        "description": "Chose Line \\(1\\) (Tens digit \\(6\\), so \\(69 − 60 + 1 = 10\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Subtracted \\(69 − 60 = 9\\) and forgot to count both ends, so Line \\(1\\) looked wrong.",
        "remediation": "Counting both ends gives \\(69 − 60 + 1 = 10\\), so Line \\(1\\) is correct and the mistake is later."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d11-D",
        "description": "Chose Line \\(4\\) (Without a \\(6\\), so \\(90 − 19 = 71\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Thought there are \\(99\\) two-digit numbers, counting \\(1\\) to \\(99\\), so \\(90\\) looked wrong.",
        "remediation": "Two-digit numbers run from \\(10\\) to \\(99\\), which is \\(90\\), so the subtraction is true for the total in Line \\(3\\) and the first mistake is before it."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Of \\(20\\) pupils, \\(12\\) do yoga and \\(11\\) do karate; a pupil may do both or neither. Meera claims: \"If at most \\(4\\) do both, then at least \\(2\\) do neither.\" Which option is a counterexample, meaning it fits every count but breaks her claim?",
    "options": [
      {
        "text": "Both \\(7\\), only yoga \\(5\\), only karate \\(4\\), neither \\(4\\)",
        "correct": false,
        "feedback": "Chose Both \\(7\\), only yoga \\(5\\), only karate \\(4\\), neither \\(4\\). Read \"at most \\(4\\)\" as \"at least \\(4\\)\", so both \\(7\\) looked like a case for the claim. The case fits the counts, but \\(7\\) is more than \\(4\\), so the claim says nothing about it, and neither \\(4\\) is at least \\(2\\) anyway.",
        "misconceptionId": "G6-CASEWORK:d12-A"
      },
      {
        "text": "Both \\(4\\), only yoga \\(8\\), only karate \\(7\\), neither \\(1\\)",
        "correct": true,
        "feedback": "Correct. Yoga and karate add to \\(12 + 11 = 23\\) for \\(20\\) pupils, so \\(3\\) pupils are counted twice, and both is always \\(3\\) more than neither. Test both \\(4\\): neither is \\(1\\), and \\(8 + 4 = 12\\) do yoga, \\(7 + 4 = 11\\) do karate, and \\(4 + 8 + 7 + 1 = 20\\) pupils. It fits every count, and \\(1\\) is less than \\(2\\), so it breaks the claim."
      },
      {
        "text": "Both \\(5\\), only yoga \\(7\\), only karate \\(6\\), neither \\(2\\)",
        "correct": false,
        "feedback": "Chose Both \\(5\\), only yoga \\(7\\), only karate \\(6\\), neither \\(2\\). Counted \\(5\\) as inside \"at most \\(4\\)\". The case fits the counts, but \\(5\\) is more than \\(4\\), so the claim says nothing about it, and neither \\(2\\) keeps the claim true.",
        "misconceptionId": "G6-ATLEAST:d12-C"
      },
      {
        "text": "Both \\(3\\), only yoga \\(9\\), only karate \\(8\\), neither \\(1\\)",
        "correct": false,
        "feedback": "Chose Both \\(3\\), only yoga \\(9\\), only karate \\(8\\), neither \\(1\\). Saw that both is at most \\(4\\) and neither is under \\(2\\), which would break the claim, but did not add the regions: \\(3 + 9 + 8 + 1 = 21\\), not \\(20\\) pupils. The case does not fit, so it cannot be a counterexample.",
        "misconceptionId": "G6-OVERLAP:d12-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(04\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d12-A",
        "description": "Chose Both \\(7\\), only yoga \\(5\\), only karate \\(4\\), neither \\(4\\)",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Read \"at most \\(4\\)\" as \"at least \\(4\\)\", so both \\(7\\) looked like a case for the claim.",
        "remediation": "The case fits the counts, but \\(7\\) is more than \\(4\\), so the claim says nothing about it, and neither \\(4\\) is at least \\(2\\) anyway."
      },
      {
        "misconceptionId": "G6-ATLEAST:d12-C",
        "description": "Chose Both \\(5\\), only yoga \\(7\\), only karate \\(6\\), neither \\(2\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted \\(5\\) as inside \"at most \\(4\\)\".",
        "remediation": "The case fits the counts, but \\(5\\) is more than \\(4\\), so the claim says nothing about it, and neither \\(2\\) keeps the claim true."
      },
      {
        "misconceptionId": "G6-OVERLAP:d12-D",
        "description": "Chose Both \\(3\\), only yoga \\(9\\), only karate \\(8\\), neither \\(1\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Saw that both is at most \\(4\\) and neither is under \\(2\\), which would break the claim, but did not add the regions: \\(3 + 9 + 8 + 1 = 21\\), not \\(20\\) pupils.",
        "remediation": "The case does not fit, so it cannot be a counterexample."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A gate code is a two-digit number. Its two digits are different factors of \\(24\\), its tens digit is smaller than its units digit, and the code is even. How many different codes are there?",
    "options": [
      {
        "text": "\\(15\\) codes",
        "correct": false,
        "feedback": "Chose \\(15\\) codes. Left out the rule that the code is even, so units digit \\(3\\) was allowed as well: \\(1 + 2 + 3 + 4 + 5 = 15\\) codes. The codes \\(13\\) and \\(23\\) are odd, so \\(15 − 2 = 13\\) codes.",
        "misconceptionId": "G6-REPEATRULE:d13-A"
      },
      {
        "text": "\\(20\\) codes",
        "correct": false,
        "feedback": "Chose \\(20\\) codes. Let any different digit go in the tens place for each even units digit, \\(4 × 5 = 20\\), but the tens digit must be smaller than the units digit. Only \\(1 + 3 + 4 + 5 = 13\\) codes qualify.",
        "misconceptionId": "G6-COMPARE:d13-B"
      },
      {
        "text": "\\(13\\) codes",
        "correct": true,
        "feedback": "Correct. The digits that are factors of \\(24\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\) and \\(8\\). By even units digit: \\(2\\) gives \\(12\\); \\(4\\) gives \\(14\\), \\(24\\), \\(34\\); \\(6\\) gives \\(16\\), \\(26\\), \\(36\\), \\(46\\); \\(8\\) gives \\(18\\), \\(28\\), \\(38\\), \\(48\\), \\(68\\). Then \\(1 + 3 + 4 + 5 = 13\\) codes."
      },
      {
        "text": "\\(9\\) codes",
        "correct": false,
        "feedback": "Chose \\(9\\) codes. Left \\(1\\) out of the digits, though \\(1\\) is a factor of \\(24\\), so \\(2 + 3 + 4 = 9\\) codes were counted. The codes that start with \\(1\\), which are \\(12\\), \\(14\\), \\(16\\) and \\(18\\), add \\(4\\) more, so \\(9 + 4 = 13\\) codes.",
        "misconceptionId": "G6-COUNT:d13-D"
      }
    ],
    "backward": "Chapter 3 of this grade covers the factors of a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d13-A",
        "description": "Chose \\(15\\) codes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Left out the rule that the code is even, so units digit \\(3\\) was allowed as well: \\(1 + 2 + 3 + 4 + 5 = 15\\) codes.",
        "remediation": "The codes \\(13\\) and \\(23\\) are odd, so \\(15 − 2 = 13\\) codes."
      },
      {
        "misconceptionId": "G6-COMPARE:d13-B",
        "description": "Chose \\(20\\) codes",
        "rootCause": "Values Not Actually Compared — Let any different digit go in the tens place for each even units digit, \\(4 × 5 = 20\\), but the tens digit must be smaller than the units digit.",
        "remediation": "Only \\(1 + 3 + 4 + 5 = 13\\) codes qualify."
      },
      {
        "misconceptionId": "G6-COUNT:d13-D",
        "description": "Chose \\(9\\) codes",
        "rootCause": "Counting Off-By-One — Left \\(1\\) out of the digits, though \\(1\\) is a factor of \\(24\\), so \\(2 + 3 + 4 = 9\\) codes were counted.",
        "remediation": "The codes that start with \\(1\\), which are \\(12\\), \\(14\\), \\(16\\) and \\(18\\), add \\(4\\) more, so \\(9 + 4 = 13\\) codes."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "In a class of \\(40\\) students, \\(4\\) play neither game. \\(26\\) play cricket in all and \\(18\\) play kabaddi in all. How many students play at most one of the two games?",
    "options": [
      {
        "text": "\\(8\\) students",
        "correct": false,
        "feedback": "Chose \\(8\\) students. Found only the overlap, \\(26 + 18 = 44\\) and \\(44 − 36 = 8\\), which is the students who play both games and not those who play at most one. Then \\(40 − 8 = 32\\).",
        "misconceptionId": "G6-OVERLAP:d14-A"
      },
      {
        "text": "\\(32\\) students",
        "correct": true,
        "feedback": "Correct. \\(40 − 4 = 36\\) play a game, \\(26 + 18 = 44\\) counts the overlap twice, \\(44 − 36 = 8\\) play both, and \\(40 − 8 = 32\\), so \\(32\\) students play at most one game."
      },
      {
        "text": "\\(36\\) students",
        "correct": false,
        "feedback": "Chose \\(36\\) students. Found the students who play at least one game, \\(40 − 4 = 36\\), and stopped there. That count includes the \\(8\\) who play both. Without them \\(36 − 8 = 28\\) play exactly one, and \\(28 + 4 = 32\\) play at most one.",
        "misconceptionId": "G6-OVERLAP:d14-C"
      },
      {
        "text": "\\(24\\) students",
        "correct": false,
        "feedback": "Chose \\(24\\) students. Took the \\(8\\) who play both off the class of \\(40\\) twice, \\(40 − 8 − 8 = 24\\), but the \\(8\\) come off the class only once, so \\(40 − 8 = 32\\).",
        "misconceptionId": "G6-OVERLAP:d14-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies to joining a double-count correction with a complement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d14-A",
        "description": "Chose \\(8\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the overlap, \\(26 + 18 = 44\\) and \\(44 − 36 = 8\\), which is the students who play both games and not those who play at most one.",
        "remediation": "Then \\(40 − 8 = 32\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d14-C",
        "description": "Chose \\(36\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the students who play at least one game, \\(40 − 4 = 36\\), and stopped there.",
        "remediation": "That count includes the \\(8\\) who play both. Without them \\(36 − 8 = 28\\) play exactly one, and \\(28 + 4 = 32\\) play at most one."
      },
      {
        "misconceptionId": "G6-OVERLAP:d14-D",
        "description": "Chose \\(24\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(8\\) who play both off the class of \\(40\\) twice, \\(40 − 8 − 8 = 24\\), but the \\(8\\) come off the class only once, so \\(40 − 8 = 32\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A password is \\(3\\) different symbols, in order, from the letters A, B, C, D, E and the digits \\(1\\), \\(2\\). A letter first is followed by two digits; a digit first by two letters. How many passwords are possible?",
    "options": [
      {
        "text": "\\(50\\) passwords",
        "correct": true,
        "feedback": "Correct. Letter first: \\(5\\) letters, then \\(2\\) digits, then \\(1\\) digit, so \\(5 × 2 × 1 = 10\\). Digit first: \\(2\\) digits, then \\(5\\) letters, then \\(4\\) letters, so \\(2 × 5 × 4 = 40\\). The two cases never overlap, so \\(10 + 40 = 50\\) passwords."
      },
      {
        "text": "\\(70\\) passwords",
        "correct": false,
        "feedback": "Chose \\(70\\) passwords. Let the tails repeat symbols, \\(5 × 2 × 2 = 20\\) and \\(2 × 5 × 5 = 50\\), then added \\(20 + 50 = 70\\), but the \\(3\\) symbols must be different, so the tails shrink: \\(5 × 2 × 1 = 10\\) and \\(2 × 5 × 4 = 40\\).",
        "misconceptionId": "G6-REPEATRULE:d15-B"
      },
      {
        "text": "\\(19\\) passwords",
        "correct": false,
        "feedback": "Chose \\(19\\) passwords. Added the stage counts inside each case, \\(5 + 2 + 1 = 8\\) and \\(2 + 5 + 4 = 11\\), then \\(8 + 11 = 19\\), but the stages of a case multiply: \\(5 × 2 × 1 = 10\\) and \\(2 × 5 × 4 = 40\\), so \\(10 + 40 = 50\\).",
        "misconceptionId": "G6-PRODRULE:d15-C"
      },
      {
        "text": "\\(40\\) passwords",
        "correct": false,
        "feedback": "Chose \\(40\\) passwords. Worked out only the digit-first case, \\(2 × 5 × 4 = 40\\), and left out the letter-first passwords, which add \\(5 × 2 × 1 = 10\\) more: \\(40 + 10 = 50\\).",
        "misconceptionId": "G6-CASEWORK:d15-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d15-B",
        "description": "Chose \\(70\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let the tails repeat symbols, \\(5 × 2 × 2 = 20\\) and \\(2 × 5 × 5 = 50\\), then added \\(20 + 50 = 70\\), but the \\(3\\) symbols must be different, so the tails shrink: \\(5 × 2 × 1 = 10\\) and \\(2 × 5 × 4 = 40\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-PRODRULE:d15-C",
        "description": "Chose \\(19\\) passwords",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the stage counts inside each case, \\(5 + 2 + 1 = 8\\) and \\(2 + 5 + 4 = 11\\), then \\(8 + 11 = 19\\), but the stages of a case multiply: \\(5 × 2 × 1 = 10\\) and \\(2 × 5 × 4 = 40\\), so \\(10 + 40 = 50\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:d15-D",
        "description": "Chose \\(40\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Worked out only the digit-first case, \\(2 × 5 × 4 = 40\\), and left out the letter-first passwords, which add \\(5 × 2 × 1 = 10\\) more: \\(40 + 10 = 50\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Gita and Hari have \\(30\\) books between them. Gita gave Hari \\(4\\) books. Then Hari gave Gita half of his books. Gita now has \\(17\\) books. How many books did Gita have at the start?",
    "options": [
      {
        "text": "\\(21\\) books",
        "correct": false,
        "feedback": "Chose \\(21\\) books. Added \\(17 + 4 = 21\\), undoing Gita's gift to Hari but skipping the books Hari gave back. Hari's gift must be taken off first.",
        "misconceptionId": "G6-WORKBACK:d16-A"
      },
      {
        "text": "\\(4\\) books",
        "correct": false,
        "feedback": "Chose \\(4\\) books. Worked back only as far as Gita's books before Hari's gift, \\(17 − 13 = 4\\), and stopped. Gita gave Hari \\(4\\) books earlier, so add those back too.",
        "misconceptionId": "G6-WORKBACK:d16-B"
      },
      {
        "text": "\\(13\\) books",
        "correct": false,
        "feedback": "Chose \\(13\\) books. Subtracted \\(17 − 4 = 13\\), treating the first gift as something to take away again and skipping Hari's gift. Working back means giving Hari's gift back first and then adding Gita's \\(4\\) books.",
        "misconceptionId": "G6-WORKBACK:d16-C"
      },
      {
        "text": "\\(8\\) books",
        "correct": true,
        "feedback": "Correct. Hari has \\(30 − 17 = 13\\) books after giving half away, so he held \\(13 + 13 = 26\\) and gave Gita \\(13\\). Before that Gita had \\(17 − 13 = 4\\), and before her own gift she had \\(4 + 4 = 8\\), so \\(8\\) books."
      }
    ],
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d16-A",
        "description": "Chose \\(21\\) books",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(17 + 4 = 21\\), undoing Gita's gift to Hari but skipping the books Hari gave back.",
        "remediation": "Hari's gift must be taken off first."
      },
      {
        "misconceptionId": "G6-WORKBACK:d16-B",
        "description": "Chose \\(4\\) books",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked back only as far as Gita's books before Hari's gift, \\(17 − 13 = 4\\), and stopped.",
        "remediation": "Gita gave Hari \\(4\\) books earlier, so add those back too."
      },
      {
        "misconceptionId": "G6-WORKBACK:d16-C",
        "description": "Chose \\(13\\) books",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted \\(17 − 4 = 13\\), treating the first gift as something to take away again and skipping Hari's gift.",
        "remediation": "Working back means giving Hari's gift back first and then adding Gita's \\(4\\) books."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A thali holds one curry from \\(5\\), one pickle from \\(4\\) and one chutney from \\(3\\). Two curries, one pickle and one chutney are spicy. Two thalis differ if any item differs. In how many ways can a thali have at least one spicy item?",
    "options": [
      {
        "text": "\\(42\\) ways",
        "correct": true,
        "feedback": "Correct. All thalis: \\(5 × 4 × 3 = 60\\). None spicy: \\(3\\) mild curries, \\(3\\) mild pickles and \\(2\\) mild chutneys, so \\(3 × 3 × 2 = 18\\). At least one spicy item is all minus none: \\(60 − 18 = 42\\) ways."
      },
      {
        "text": "\\(27\\) ways",
        "correct": false,
        "feedback": "Chose \\(27\\) ways. Counted thalis with exactly one spicy item, \\(2 × 3 × 2 = 12\\), \\(3 × 1 × 2 = 6\\) and \\(3 × 3 × 1 = 9\\), then \\(12 + 6 + 9 = 27\\). At least one also allows two or three spicy items. All minus none: \\(60 − 18 = 42\\), so \\(42\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d17-B"
      },
      {
        "text": "\\(52\\) ways",
        "correct": false,
        "feedback": "Chose \\(52\\) ways. Counted the no-spicy thalis as \\(3 + 3 + 2 = 8\\) by adding the mild choices, then took \\(60 − 8 = 52\\). The mild choices combine by multiplying: \\(3 × 3 × 2 = 18\\), and \\(60 − 18 = 42\\), so \\(42\\) ways.",
        "misconceptionId": "G6-COUNT:d17-C"
      },
      {
        "text": "\\(18\\) ways",
        "correct": false,
        "feedback": "Chose \\(18\\) ways. Counted the thalis with no spicy item, \\(3 × 3 × 2 = 18\\), and gave them as the answer without subtracting from the \\(60\\) thalis in all. \\(60 − 18 = 42\\), so \\(42\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d17-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:d17-B",
        "description": "Chose \\(27\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted thalis with exactly one spicy item, \\(2 × 3 × 2 = 12\\), \\(3 × 1 × 2 = 6\\) and \\(3 × 3 × 1 = 9\\), then \\(12 + 6 + 9 = 27\\).",
        "remediation": "At least one also allows two or three spicy items. All minus none: \\(60 − 18 = 42\\), so \\(42\\) ways."
      },
      {
        "misconceptionId": "G6-COUNT:d17-C",
        "description": "Chose \\(52\\) ways",
        "rootCause": "Counting Off-By-One — Counted the no-spicy thalis as \\(3 + 3 + 2 = 8\\) by adding the mild choices, then took \\(60 − 8 = 52\\).",
        "remediation": "The mild choices combine by multiplying: \\(3 × 3 × 2 = 18\\), and \\(60 − 18 = 42\\), so \\(42\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d17-D",
        "description": "Chose \\(18\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the thalis with no spicy item, \\(3 × 3 × 2 = 18\\), and gave them as the answer without subtracting from the \\(60\\) thalis in all.",
        "remediation": "\\(60 − 18 = 42\\), so \\(42\\) ways."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Of \\(14\\) pupils, \\(9\\) play badminton and \\(8\\) play tennis; a pupil may play both or neither. With as few as possible playing both, a pick is one pupil who plays only badminton and one who plays only tennis. How many different picks are there?",
    "options": [
      {
        "text": "\\(72\\) picks",
        "correct": false,
        "feedback": "Chose \\(72\\) picks. Multiplied all \\(9\\) badminton players by all \\(8\\) tennis players, \\(9 × 8 = 72\\), which includes pupils who play both games. The least overlap is \\(9 + 8 − 14 = 3\\), so \\(6\\) pupils play only badminton, \\(5\\) play only tennis, and \\(6 × 5 = 30\\) picks.",
        "misconceptionId": "G6-OVERLAP:d18-A"
      },
      {
        "text": "\\(11\\) picks",
        "correct": false,
        "feedback": "Chose \\(11\\) picks. Added \\(6 + 5 = 11\\), the number of pupils who play exactly one game, but a pick needs one of each, so the two counts multiply. \\(6 × 5 = 30\\) picks.",
        "misconceptionId": "G6-PRODRULE:d18-B"
      },
      {
        "text": "\\(18\\) picks",
        "correct": false,
        "feedback": "Chose \\(18\\) picks. Multiplied the \\(3\\) pupils who play both by the \\(6\\) who play only badminton, \\(3 × 6 = 18\\), using the overlap in place of the \\(5\\) pupils who play only tennis. The pair needs \\(6 × 5 = 30\\) picks.",
        "misconceptionId": "G6-OVERLAP:d18-C"
      },
      {
        "text": "\\(30\\) picks",
        "correct": true,
        "feedback": "Correct. Least overlap: \\(9 + 8 = 17\\), and \\(17 − 14 = 3\\) pupils play both. Only badminton: \\(9 − 3 = 6\\). Only tennis: \\(8 − 3 = 5\\). Each badminton player pairs with each tennis player, so \\(6 × 5 = 30\\) picks."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d18-A",
        "description": "Chose \\(72\\) picks",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied all \\(9\\) badminton players by all \\(8\\) tennis players, \\(9 × 8 = 72\\), which includes pupils who play both games.",
        "remediation": "The least overlap is \\(9 + 8 − 14 = 3\\), so \\(6\\) pupils play only badminton, \\(5\\) play only tennis, and \\(6 × 5 = 30\\) picks."
      },
      {
        "misconceptionId": "G6-PRODRULE:d18-B",
        "description": "Chose \\(11\\) picks",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added \\(6 + 5 = 11\\), the number of pupils who play exactly one game, but a pick needs one of each, so the two counts multiply.",
        "remediation": "\\(6 × 5 = 30\\) picks."
      },
      {
        "misconceptionId": "G6-OVERLAP:d18-C",
        "description": "Chose \\(18\\) picks",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied the \\(3\\) pupils who play both by the \\(6\\) who play only badminton, \\(3 × 6 = 18\\), using the overlap in place of the \\(5\\) pupils who play only tennis.",
        "remediation": "The pair needs \\(6 × 5 = 30\\) picks."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A garland is one of three flowers (P, M, O) with one of three ribbons (C, T, N). An outcome is one flower with one ribbon. Bala's list should hold each outcome exactly once. How many outcomes are missing from it? List: PC, PT, MC, MT, MT, OC, OC",
    "options": [
      {
        "text": "\\(2\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(2\\) outcomes. Subtracted the \\(7\\) entries from \\(3 × 3 = 9\\) outcomes, which treats every entry as a different outcome. MT and OC are each written twice, so only \\(5\\) different outcomes are listed and \\(9 − 5 = 4\\) are missing.",
        "misconceptionId": "G6-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(4\\) outcomes",
        "correct": true,
        "feedback": "Correct. Three flowers with three ribbons make \\(3 × 3 = 9\\) outcomes. The list has \\(7\\) entries, but MT and OC are each written twice, so \\(7 − 2 = 5\\) different outcomes are listed, and \\(9 − 5 = 4\\) outcomes are missing."
      },
      {
        "text": "\\(5\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(5\\) outcomes. Gave the number of different outcomes that are listed, \\(5\\), instead of the number missing. The list should hold \\(3 × 3 = 9\\) different outcomes, so \\(9 − 5 = 4\\) outcomes are missing.",
        "misconceptionId": "G6-WRONGOP:d19-C"
      },
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Counted the \\(2\\) repeated entries as missing outcomes as well, adding them to the \\(4\\) truly missing: \\(4 + 2 = 6\\). A repeat is an extra entry, not a gap; the missing outcomes are PN, MN, OT and ON, which is \\(4\\).",
        "misconceptionId": "G6-REPEATRULE:d19-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-A",
        "description": "Chose \\(2\\) outcomes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the \\(7\\) entries from \\(3 × 3 = 9\\) outcomes, which treats every entry as a different outcome.",
        "remediation": "MT and OC are each written twice, so only \\(5\\) different outcomes are listed and \\(9 − 5 = 4\\) are missing."
      },
      {
        "misconceptionId": "G6-WRONGOP:d19-C",
        "description": "Chose \\(5\\) outcomes",
        "rootCause": "Wrong Operation Substituted — Gave the number of different outcomes that are listed, \\(5\\), instead of the number missing.",
        "remediation": "The list should hold \\(3 × 3 = 9\\) different outcomes, so \\(9 − 5 = 4\\) outcomes are missing."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d19-D",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Counted the \\(2\\) repeated entries as missing outcomes as well, adding them to the \\(4\\) truly missing: \\(4 + 2 = 6\\).",
        "remediation": "A repeat is an extra entry, not a gap; the missing outcomes are PN, MN, OT and ON, which is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each child has a dog, a cat, both or neither. Use the clues to find how many children have neither. Clues: \\(1\\). \\(40\\) children were asked about pets. \\(2\\). \\(24\\) children in all have a dog. \\(3\\). \\(17\\) children in all have a cat. \\(4\\). The children with a dog but no cat are three times as many as those with both.",
    "options": [
      {
        "text": "\\(35\\) children",
        "correct": false,
        "feedback": "Chose \\(35\\) children. Found the children with at least one pet, \\(24 + 17 − 6 = 35\\), and stopped there. That is not the neither region, which is \\(40 − 35 = 5\\).",
        "misconceptionId": "G6-OVERLAP:d20-A"
      },
      {
        "text": "\\(6\\) children",
        "correct": false,
        "feedback": "Chose \\(6\\) children. Divided \\(24 ÷ 4 = 6\\) and stopped there, which gives only the children who have both pets. Then \\(24 + 17 − 6 = 35\\) have a pet and \\(40 − 35 = 5\\) have neither.",
        "misconceptionId": "G6-OVERLAP:d20-B"
      },
      {
        "text": "\\(5\\) children",
        "correct": true,
        "feedback": "Correct. The dog children are the dog-only children plus those with both, three parts plus one part, so \\(24 ÷ 4 = 6\\) have both. Then \\(24 + 17 − 6 = 35\\) have a pet, and \\(40 − 35 = 5\\) children have neither."
      },
      {
        "text": "\\(11\\) children",
        "correct": false,
        "feedback": "Chose \\(11\\) children. Took the \\(6\\) who have both off twice, \\(24 + 17 − 6 − 6 = 29\\), and then \\(40 − 29 = 11\\), but the \\(6\\) come off the sum only once.",
        "misconceptionId": "G6-OVERLAP:d20-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(07\\) applies to working back from a clue to the overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d20-A",
        "description": "Chose \\(35\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the children with at least one pet, \\(24 + 17 − 6 = 35\\), and stopped there.",
        "remediation": "That is not the neither region, which is \\(40 − 35 = 5\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-B",
        "description": "Chose \\(6\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Divided \\(24 ÷ 4 = 6\\) and stopped there, which gives only the children who have both pets.",
        "remediation": "Then \\(24 + 17 − 6 = 35\\) have a pet and \\(40 − 35 = 5\\) have neither."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-D",
        "description": "Chose \\(11\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(6\\) who have both off twice, \\(24 + 17 − 6 − 6 = 29\\), and then \\(40 − 29 = 11\\), but the \\(6\\) come off the sum only once.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Five friends sit in a row of \\(5\\) chairs, one on each. Uday and Vimal are two of them and will not sit next to each other. Two seatings differ if any friend sits on a different chair. How many seatings are possible?",
    "options": [
      {
        "text": "\\(96\\) seatings",
        "correct": false,
        "feedback": "Chose \\(96\\) seatings. Treated Uday and Vimal as one block in a fixed order, \\(4 × 3 × 2 × 1 = 24\\), and took that from the total, \\(120 − 24 = 96\\), but the pair can sit in either order, so \\(48\\) seatings have them side by side and \\(120 − 48 = 72\\).",
        "misconceptionId": "G6-ORDERMATTERS:d21-A"
      },
      {
        "text": "\\(72\\) seatings",
        "correct": true,
        "feedback": "Correct. All seatings: \\(5 × 4 × 3 × 2 × 1 = 120\\). With Uday and Vimal side by side, treat them as one block, so the block and the \\(3\\) others fill \\(4\\) places in \\(4 × 3 × 2 × 1 = 24\\) ways, and the pair can sit in \\(2\\) orders: \\(24 × 2 = 48\\). The rest keep them apart: \\(120 − 48 = 72\\) seatings."
      },
      {
        "text": "\\(48\\) seatings",
        "correct": false,
        "feedback": "Chose \\(48\\) seatings. Found the seatings with Uday and Vimal side by side, \\(24 × 2 = 48\\), and stopped, but the question asks for the seatings with them apart, so take \\(48\\) from the total: \\(120 − 48 = 72\\).",
        "misconceptionId": "G6-WRONGQ:d21-C"
      },
      {
        "text": "\\(120\\) seatings",
        "correct": false,
        "feedback": "Chose \\(120\\) seatings. Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\) and never used the rule, but \\(48\\) of those seatings have Uday and Vimal side by side, so the answer is \\(120 − 48 = 72\\).",
        "misconceptionId": "G6-CONDITION:d21-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(08\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:d21-A",
        "description": "Chose \\(96\\) seatings",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Treated Uday and Vimal as one block in a fixed order, \\(4 × 3 × 2 × 1 = 24\\), and took that from the total, \\(120 − 24 = 96\\), but the pair can sit in either order, so \\(48\\) seatings have them side by side and \\(120 − 48 = 72\\).",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G6-WRONGQ:d21-C",
        "description": "Chose \\(48\\) seatings",
        "rootCause": "Wrong Value Reported — Found the seatings with Uday and Vimal side by side, \\(24 × 2 = 48\\), and stopped, but the question asks for the seatings with them apart, so take \\(48\\) from the total: \\(120 − 48 = 72\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-CONDITION:d21-D",
        "description": "Chose \\(120\\) seatings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\) and never used the rule, but \\(48\\) of those seatings have Uday and Vimal side by side, so the answer is \\(120 − 48 = 72\\).",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Five cards lie in a row. Rani swapped the cards in places \\(2\\) and \\(3\\), then those in places \\(3\\) and \\(4\\), then those in places \\(1\\) and \\(3\\). The List gives the row now. Which card was in place \\(3\\) at the start? List: \\(1\\), \\(2\\), \\(4\\), \\(5\\), \\(3\\)",
    "options": [
      {
        "text": "Card \\(2\\)",
        "correct": true,
        "feedback": "Correct. Undo the swaps in reverse order. Swapping places \\(1\\) and \\(3\\) gives \\(4\\), \\(2\\), \\(1\\), \\(5\\), \\(3\\), swapping places \\(3\\) and \\(4\\) gives \\(4\\), \\(2\\), \\(5\\), \\(1\\), \\(3\\), and swapping places \\(2\\) and \\(3\\) gives \\(4\\), \\(5\\), \\(2\\), \\(1\\), \\(3\\), so card \\(2\\) was in place \\(3\\)."
      },
      {
        "text": "Card \\(1\\)",
        "correct": false,
        "feedback": "Chose Card \\(1\\). Undid only the last swap, places \\(1\\) and \\(3\\), giving \\(4\\), \\(2\\), \\(1\\), \\(5\\), \\(3\\), and read place \\(3\\) there. The swaps of places \\(3\\) and \\(4\\) and of places \\(2\\) and \\(3\\) must be undone too.",
        "misconceptionId": "G6-WORKBACK:d22-B"
      },
      {
        "text": "Card \\(4\\)",
        "correct": false,
        "feedback": "Chose Card \\(4\\). Read the card in place \\(3\\) of the row as it is now. The three swaps moved the cards, so the row has to be taken back to the start first.",
        "misconceptionId": "G6-WORKBACK:d22-C"
      },
      {
        "text": "Card \\(5\\)",
        "correct": false,
        "feedback": "Chose Card \\(5\\). Undid the last two swaps and left out the first, so the row \\(4\\), \\(2\\), \\(5\\), \\(1\\), \\(3\\) was taken for the start. The swap of places \\(2\\) and \\(3\\) must be undone too.",
        "misconceptionId": "G6-WORKBACK:d22-D"
      }
    ],
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d22-B",
        "description": "Chose Card \\(1\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid only the last swap, places \\(1\\) and \\(3\\), giving \\(4\\), \\(2\\), \\(1\\), \\(5\\), \\(3\\), and read place \\(3\\) there.",
        "remediation": "The swaps of places \\(3\\) and \\(4\\) and of places \\(2\\) and \\(3\\) must be undone too."
      },
      {
        "misconceptionId": "G6-WORKBACK:d22-C",
        "description": "Chose Card \\(4\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Read the card in place \\(3\\) of the row as it is now.",
        "remediation": "The three swaps moved the cards, so the row has to be taken back to the start first."
      },
      {
        "misconceptionId": "G6-WORKBACK:d22-D",
        "description": "Chose Card \\(5\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the last two swaps and left out the first, so the row \\(4\\), \\(2\\), \\(5\\), \\(1\\), \\(3\\) was taken for the start.",
        "remediation": "The swap of places \\(2\\) and \\(3\\) must be undone too."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "In a class of \\(40\\) pupils, \\(24\\) like drawing, \\(20\\) like singing and \\(6\\) like neither. A monitor must like exactly one of the two. How many selections are there? Use the quicker of cases and complement.",
    "options": [
      {
        "text": "\\(34\\) selections",
        "correct": false,
        "feedback": "Chose \\(34\\) selections. Counted the pupils who like at least one, \\(40 − 6 = 34\\), so the \\(10\\) who like both were counted as well. Exactly one leaves them out: \\(34 − 10 = 24\\), so \\(24\\) selections.",
        "misconceptionId": "G6-OVERLAP:d23-A"
      },
      {
        "text": "\\(30\\) selections",
        "correct": false,
        "feedback": "Chose \\(30\\) selections. Took away only the \\(10\\) who like both, \\(40 − 10 = 30\\), and left in the \\(6\\) who like neither. They like neither activity, so they are not allowed either: \\(40 − 10 − 6 = 24\\), so \\(24\\) selections.",
        "misconceptionId": "G6-OVERLAP:d23-B"
      },
      {
        "text": "\\(24\\) selections",
        "correct": true,
        "feedback": "Correct. Pupils who like at least one: \\(40 − 6 = 34\\). Both: \\(24 + 20 − 34 = 10\\). Complement: all \\(40\\) minus both and neither, \\(40 − 10 − 6 = 24\\) selections. Cases agree: only drawing \\(14\\) and only singing \\(10\\), \\(14 + 10 = 24\\)."
      },
      {
        "text": "\\(10\\) selections",
        "correct": false,
        "feedback": "Chose \\(10\\) selections. Found the pupils who like both, the overlap, and gave it as the answer. They are the pupils to leave out: \\(40 − 10 − 6 = 24\\), so \\(24\\) selections.",
        "misconceptionId": "G6-OVERLAP:d23-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d23-A",
        "description": "Chose \\(34\\) selections",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted the pupils who like at least one, \\(40 − 6 = 34\\), so the \\(10\\) who like both were counted as well.",
        "remediation": "Exactly one leaves them out: \\(34 − 10 = 24\\), so \\(24\\) selections."
      },
      {
        "misconceptionId": "G6-OVERLAP:d23-B",
        "description": "Chose \\(30\\) selections",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took away only the \\(10\\) who like both, \\(40 − 10 = 30\\), and left in the \\(6\\) who like neither.",
        "remediation": "They like neither activity, so they are not allowed either: \\(40 − 10 − 6 = 24\\), so \\(24\\) selections."
      },
      {
        "misconceptionId": "G6-OVERLAP:d23-D",
        "description": "Chose \\(10\\) selections",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the pupils who like both, the overlap, and gave it as the answer.",
        "remediation": "They are the pupils to leave out: \\(40 − 10 − 6 = 24\\), so \\(24\\) selections."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A set is one shirt and one cap, any shirt with any cap: \\(5\\) shirts, \\(2\\) of them red, and \\(4\\) caps. One set is picked at random. Maya finds the probability that it has no red shirt. Which line contains the first mistake? Line \\(1\\): All sets: \\(5 × 4 = 20\\) Line \\(2\\): Red shirt sets: \\(2 × 4 = 8\\) Line \\(3\\): No red shirt sets: \\(5 − 2 = 3\\) Line \\(4\\): Probability: \\(\\frac{3}{20}\\)",
    "options": [
      {
        "text": "Line \\(4\\) (Probability: \\(\\frac{3}{20}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Probability: \\(\\frac{3}{20}\\)). Felt that \\(\\frac{3}{20}\\) is too small for \"no red shirt\" and blamed the last line, but the fraction is only \\(3\\) out of the \\(20\\) sets written above it. The wrong number is the \\(3\\) on Line \\(3\\), so the first mistake is Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:d24-A"
      },
      {
        "text": "Line \\(1\\) (All sets: \\(5 × 4 = 20\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (All sets: \\(5 × 4 = 20\\)). Thought the sets should be counted as \\(5 + 4 = 9\\), but each shirt goes with each cap, so \\(5 × 4 = 20\\) is right. The first wrong line is Line \\(3\\).",
        "misconceptionId": "G6-COUNT:d24-B"
      },
      {
        "text": "Line \\(2\\) (Red shirt sets: \\(2 × 4 = 8\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Red shirt sets: \\(2 × 4 = 8\\)). Thought the red shirts should be multiplied by \\(5\\), but each red shirt goes with each of the \\(4\\) caps, so \\(2 × 4 = 8\\) is right. The first wrong line is Line \\(3\\).",
        "misconceptionId": "G6-OTHER:d24-C"
      },
      {
        "text": "Line \\(3\\) (No red shirt sets: \\(5 − 2 = 3\\))",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) and \\(2\\) are right: \\(5 × 4 = 20\\) sets and \\(2 × 4 = 8\\) red shirt sets. Line \\(3\\) takes the \\(2\\) red shirts from the \\(5\\) shirts, which counts shirts and not sets. Each of the \\(3\\) other shirts goes with \\(4\\) caps, so \\(3 × 4 = 12\\) sets, and the probability is \\(\\frac{12}{20} = \\frac{3}{5}\\)."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d24-A",
        "description": "Chose Line \\(4\\) (Probability: \\(\\frac{3}{20}\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Felt that \\(\\frac{3}{20}\\) is too small for \"no red shirt\" and blamed the last line, but the fraction is only \\(3\\) out of the \\(20\\) sets written above it.",
        "remediation": "The wrong number is the \\(3\\) on Line \\(3\\), so the first mistake is Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d24-B",
        "description": "Chose Line \\(1\\) (All sets: \\(5 × 4 = 20\\))",
        "rootCause": "Counting Off-By-One — Thought the sets should be counted as \\(5 + 4 = 9\\), but each shirt goes with each cap, so \\(5 × 4 = 20\\) is right.",
        "remediation": "The first wrong line is Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d24-C",
        "description": "Chose Line \\(2\\) (Red shirt sets: \\(2 × 4 = 8\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Thought the red shirts should be multiplied by \\(5\\), but each red shirt goes with each of the \\(4\\) caps, so \\(2 × 4 = 8\\) is right.",
        "remediation": "The first wrong line is Line \\(3\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A team kit is one shirt (R or B), one pair of shorts (W, K or N) and one pair of socks (G, Y or O), written like RWG. The list should hold each outcome exactly once. How many outcomes are missing? List: RWG, RWY, RWY, RWO, RKG, RKG, RKY, RNG, BWG, BWG",
    "options": [
      {
        "text": "\\(8\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(8\\) outcomes. Subtracted the \\(10\\) entries from \\(2 × 3 × 3 = 18\\) outcomes, which treats every entry as a different outcome. Three entries are repeats, so only \\(7\\) different outcomes are listed and \\(18 − 7 = 11\\) are missing.",
        "misconceptionId": "G6-REPEATRULE:r1-A"
      },
      {
        "text": "\\(1\\) outcome",
        "correct": false,
        "feedback": "Chose \\(1\\) outcome. Found the total by adding the choices, \\(2 + 3 + 3 = 8\\), instead of multiplying them, so \\(8 − 7 = 1\\). Each shirt goes with each pair of shorts and each pair of socks, so the total is \\(2 × 3 × 3 = 18\\) and \\(18 − 7 = 11\\) outcomes are missing.",
        "misconceptionId": "G6-OPSWAP:r1-B"
      },
      {
        "text": "\\(14\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(14\\) outcomes. Counted as listed only the outcomes written once, RWG, RWO, RKY and RNG, so \\(18 − 4 = 14\\). The outcomes written twice are listed too, which makes \\(7\\) different outcomes listed, and \\(18 − 7 = 11\\) are missing.",
        "misconceptionId": "G6-COUNT:r1-C"
      },
      {
        "text": "\\(11\\) outcomes",
        "correct": true,
        "feedback": "Correct. Two shirts, three shorts and three socks make \\(2 × 3 × 3 = 18\\) outcomes. The list has \\(10\\) entries, but RWY, RKG and BWG are each written twice, so \\(10 − 3 = 7\\) different outcomes are listed, and \\(18 − 7 = 11\\) outcomes are missing."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the outcomes missing from a written list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:r1-A",
        "description": "Chose \\(8\\) outcomes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Subtracted the \\(10\\) entries from \\(2 × 3 × 3 = 18\\) outcomes, which treats every entry as a different outcome.",
        "remediation": "Three entries are repeats, so only \\(7\\) different outcomes are listed and \\(18 − 7 = 11\\) are missing."
      },
      {
        "misconceptionId": "G6-OPSWAP:r1-B",
        "description": "Chose \\(1\\) outcome",
        "rootCause": "Wrong Operation Substituted — Found the total by adding the choices, \\(2 + 3 + 3 = 8\\), instead of multiplying them, so \\(8 − 7 = 1\\).",
        "remediation": "Each shirt goes with each pair of shorts and each pair of socks, so the total is \\(2 × 3 × 3 = 18\\) and \\(18 − 7 = 11\\) outcomes are missing."
      },
      {
        "misconceptionId": "G6-COUNT:r1-C",
        "description": "Chose \\(14\\) outcomes",
        "rootCause": "Counting Off-By-One — Counted as listed only the outcomes written once, RWG, RWO, RKY and RNG, so \\(18 − 4 = 14\\).",
        "remediation": "The outcomes written twice are listed too, which makes \\(7\\) different outcomes listed, and \\(18 − 7 = 11\\) are missing."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "\\(45\\) people were asked about two clubs, and the table counts them. \\(3\\) people join neither club. How many people join at most one of the two clubs? Table: Art — joins \\(21\\), does not \\(24\\); Music — joins \\(30\\), does not \\(15\\)",
    "options": [
      {
        "text": "\\(9\\) people",
        "correct": false,
        "feedback": "Chose \\(9\\) people. Found only the overlap, \\(21 + 30 = 51\\) and \\(51 − 42 = 9\\), which is the people who join both clubs and not those who join at most one. Then \\(45 − 9 = 36\\).",
        "misconceptionId": "G6-OVERLAP:r2-A"
      },
      {
        "text": "\\(36\\) people",
        "correct": true,
        "feedback": "Correct. \\(45 − 3 = 42\\) join a club, \\(21 + 30 = 51\\) counts the overlap twice, \\(51 − 42 = 9\\) join both, and \\(45 − 9 = 36\\), so \\(36\\) people join at most one club."
      },
      {
        "text": "\\(33\\) people",
        "correct": false,
        "feedback": "Chose \\(33\\) people. Took the \\(9\\) who join both off twice, \\(51 − 9 − 9 = 33\\), which counts only the people who join exactly one club and leaves out the \\(3\\) who join neither. Those \\(3\\) also join at most one: \\(33 + 3 = 36\\).",
        "misconceptionId": "G6-COMPLEMENT:r2-C"
      },
      {
        "text": "\\(45\\) people",
        "correct": false,
        "feedback": "Chose \\(45\\) people. Gave the total number of people as the answer, but that total includes the \\(9\\) who join both clubs. Taking them away gives \\(45 − 9 = 36\\).",
        "misconceptionId": "G6-OVERLAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a double count and then taking the complement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r2-A",
        "description": "Chose \\(9\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only the overlap, \\(21 + 30 = 51\\) and \\(51 − 42 = 9\\), which is the people who join both clubs and not those who join at most one.",
        "remediation": "Then \\(45 − 9 = 36\\)."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r2-C",
        "description": "Chose \\(33\\) people",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Took the \\(9\\) who join both off twice, \\(51 − 9 − 9 = 33\\), which counts only the people who join exactly one club and leaves out the \\(3\\) who join neither.",
        "remediation": "Those \\(3\\) also join at most one: \\(33 + 3 = 36\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r2-D",
        "description": "Chose \\(45\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave the total number of people as the answer, but that total includes the \\(9\\) who join both clubs.",
        "remediation": "Taking them away gives \\(45 − 9 = 36\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A flag shows one badge from \\(5\\) shapes and two stripes, top and bottom, in different colours. The flags number \\(30\\) in all. Which statement gives the number of colours with a correct reason?",
    "options": [
      {
        "text": "\\(2\\) colours, because \\(30 ÷ 5 = 6\\) and \\(6 = 2 × 3\\), so the smaller factor is the number of colours",
        "correct": false,
        "feedback": "Chose \\(2\\) colours, because \\(30 ÷ 5 = 6\\) and \\(6 = 2 × 3\\), so the smaller factor is the number of colours. Took the smaller factor of \\(6 = 2 × 3\\), but the top stripe has all the colours and the bottom has one fewer, so the top stripe has \\(3\\) choices: \\(5 × 3 × 2 = 30\\).",
        "misconceptionId": "G6-REPEATRULE:r3-A"
      },
      {
        "text": "\\(6\\) colours, because \\(30 ÷ 5 = 6\\), and \\(6\\) is the number of colours each stripe can have",
        "correct": false,
        "feedback": "Chose \\(6\\) colours, because \\(30 ÷ 5 = 6\\), and \\(6\\) is the number of colours each stripe can have. Took the quotient \\(30 ÷ 5 = 6\\) as the number of colours, but \\(6\\) counts the pairs of stripes, which is a top choice times a bottom choice: \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-COUNT:r3-B"
      },
      {
        "text": "\\(3\\) colours, because \\(30 ÷ 5 = 6\\) and \\(6 = 3 × 2\\), with one fewer choice for the bottom stripe",
        "correct": true,
        "feedback": "Correct. The badge has \\(5\\) choices, so the two stripes make \\(30 ÷ 5 = 6\\) flags per badge, and a top stripe with some choices and a bottom stripe with one fewer give \\(6 = 3 × 2\\), so there are \\(3\\) colours."
      },
      {
        "text": "\\(5\\) colours, because the badge has \\(5\\) choices and the stripes use the same number of colours",
        "correct": false,
        "feedback": "Chose \\(5\\) colours, because the badge has \\(5\\) choices and the stripes use the same number of colours. Copied the badge count as the colour count, but \\(5 × 5 × 4 = 100\\), not \\(30\\). The stripes have their own count: \\(5 × 3 × 2 = 30\\) and there are \\(3\\) colours.",
        "misconceptionId": "G6-MULTIPLES:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a total to a number of choices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:r3-A",
        "description": "Chose \\(2\\) colours, because \\(30 ÷ 5 = 6\\) and \\(6 = 2 × 3\\), so the smaller factor is the number of colours",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Took the smaller factor of \\(6 = 2 × 3\\), but the top stripe has all the colours and the bottom has one fewer, so the top stripe has \\(3\\) choices: \\(5 × 3 × 2 = 30\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-COUNT:r3-B",
        "description": "Chose \\(6\\) colours, because \\(30 ÷ 5 = 6\\), and \\(6\\) is the number of colours each stripe can have",
        "rootCause": "Counting Off-By-One — Took the quotient \\(30 ÷ 5 = 6\\) as the number of colours, but \\(6\\) counts the pairs of stripes, which is a top choice times a bottom choice: \\(3 × 2 = 6\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r3-D",
        "description": "Chose \\(5\\) colours, because the badge has \\(5\\) choices and the stripes use the same number of colours",
        "rootCause": "Multiple Missed When Counting in a Table — Copied the badge count as the colour count, but \\(5 × 5 × 4 = 100\\), not \\(30\\).",
        "remediation": "The stripes have their own count: \\(5 × 3 × 2 = 30\\) and there are \\(3\\) colours."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Piyush, Qadir and Riya each took a different one of a cap, a scarf and a bag. Which line contains the first mistake? Clues: \\(1\\). Piyush did not take the cap. \\(2\\). Qadir did not take the scarf. \\(3\\). Riya did not take the bag. \\(4\\). Piyush did not take the scarf. Line \\(1\\): Piyush took neither the cap nor the scarf, so Piyush took the bag Line \\(2\\): Riya did not take the bag, so Riya took the cap Line \\(3\\): That leaves the scarf for Qadir Line \\(4\\): So Piyush has the bag, Qadir the scarf and Riya the cap",
    "options": [
      {
        "text": "Line \\(2\\) (Riya did not take the bag, so Riya took the cap)",
        "correct": true,
        "feedback": "Correct. After line \\(1\\) the cap and the scarf are left for Qadir and Riya. Clue \\(2\\) says Qadir did not take the scarf, so Qadir took the cap and Riya the scarf. Nothing forces Riya to take the cap, so line \\(2\\) is the first step that does not follow."
      },
      {
        "text": "Line \\(1\\) (Piyush took neither the cap nor the scarf, so Piyush took the bag)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Piyush took neither the cap nor the scarf, so Piyush took the bag). Doubted a line that joins two clues. Clue \\(1\\) rules out the cap and clue \\(4\\) rules out the scarf, so the bag is the only thing left for Piyush.",
        "misconceptionId": "G6-LINEJUDGE:r4-B"
      },
      {
        "text": "Line \\(3\\) (That leaves the scarf for Qadir)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (That leaves the scarf for Qadir). Picked the line where the clash with clue \\(2\\) shows, since Qadir did not take the scarf. Line \\(3\\) does follow from line \\(2\\), so the slip was made earlier, in line \\(2\\).",
        "misconceptionId": "G6-COMPLEMENT:r4-C"
      },
      {
        "text": "Line \\(4\\) (So Piyush has the bag, Qadir the scarf and Riya the cap)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So Piyush has the bag, Qadir the scarf and Riya the cap). Picked the one line that names all three pupils, expecting a slip there. Line \\(4\\) only repeats lines \\(1\\) to \\(3\\), so the slip was made earlier.",
        "misconceptionId": "G6-ARITH:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a worked deduction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r4-B",
        "description": "Chose Line \\(1\\) (Piyush took neither the cap nor the scarf, so Piyush took the bag)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted a line that joins two clues.",
        "remediation": "Clue \\(1\\) rules out the cap and clue \\(4\\) rules out the scarf, so the bag is the only thing left for Piyush."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r4-C",
        "description": "Chose Line \\(3\\) (That leaves the scarf for Qadir)",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Picked the line where the clash with clue \\(2\\) shows, since Qadir did not take the scarf.",
        "remediation": "Line \\(3\\) does follow from line \\(2\\), so the slip was made earlier, in line \\(2\\)."
      },
      {
        "misconceptionId": "G6-ARITH:r4-D",
        "description": "Chose Line \\(4\\) (So Piyush has the bag, Qadir the scarf and Riya the cap)",
        "rootCause": "Computation Error — Picked the one line that names all three pupils, expecting a slip there.",
        "remediation": "Line \\(4\\) only repeats lines \\(1\\) to \\(3\\), so the slip was made earlier."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A pupil counts the three-digit numbers greater than \\(200\\) that use the digits in the List, each digit at most once, by cases on the hundreds digit. Which line contains the first mistake? List: \\(1\\), \\(2\\), \\(3\\), \\(4\\) Line \\(1\\): Hundreds digit \\(2\\) or \\(3\\). Line \\(2\\): Hundreds \\(2\\), so \\(3 × 2 = 6\\). Line \\(3\\): Hundreds \\(3\\), so \\(3 × 2 = 6\\). Line \\(4\\): Add: \\(6 + 6 = 12\\).",
    "options": [
      {
        "text": "Line \\(1\\) (Hundreds digit \\(2\\) or \\(3\\))",
        "correct": true,
        "feedback": "Correct. Greater than \\(200\\) allows hundreds digit \\(2\\), \\(3\\) or \\(4\\), so Line \\(1\\) misses the case \\(4\\). Each case gives \\(3 × 2 = 6\\), and the cases do not overlap: \\(6 + 6 + 6 = 18\\) numbers, not \\(12\\)."
      },
      {
        "text": "Line \\(2\\) (Hundreds \\(2\\), so \\(3 × 2 = 6\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Hundreds \\(2\\), so \\(3 × 2 = 6\\)). Gave the units place \\(3\\) choices as well as the tens place, \\(3 × 3 = 9\\), forgetting that the tens digit is already used. Two digits are left for the units, so \\(3 × 2 = 6\\) is true and this line is correct.",
        "misconceptionId": "G6-REPEATRULE:r5-B"
      },
      {
        "text": "Line \\(3\\) (Hundreds \\(3\\), so \\(3 × 2 = 6\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Hundreds \\(3\\), so \\(3 × 2 = 6\\)). Saw the same product as in Line \\(2\\) and thought the same numbers were counted twice. Hundreds \\(2\\) and hundreds \\(3\\) give different numbers, so \\(3 × 2 = 6\\) is true for each case and this line is correct.",
        "misconceptionId": "G6-ORDERMATTERS:r5-C"
      },
      {
        "text": "Line \\(4\\) (Add: \\(6 + 6 = 12\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Add: \\(6 + 6 = 12\\)). Felt that \\(12\\) was too few numbers and blamed the sum. But \\(6 + 6 = 12\\) is true for the two cases written, so the shortfall comes from the cases, not the addition.",
        "misconceptionId": "G6-LINEJUDGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked casework.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:r5-B",
        "description": "Chose Line \\(2\\) (Hundreds \\(2\\), so \\(3 × 2 = 6\\))",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Gave the units place \\(3\\) choices as well as the tens place, \\(3 × 3 = 9\\), forgetting that the tens digit is already used.",
        "remediation": "Two digits are left for the units, so \\(3 × 2 = 6\\) is true and this line is correct."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:r5-C",
        "description": "Chose Line \\(3\\) (Hundreds \\(3\\), so \\(3 × 2 = 6\\))",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Saw the same product as in Line \\(2\\) and thought the same numbers were counted twice.",
        "remediation": "Hundreds \\(2\\) and hundreds \\(3\\) give different numbers, so \\(3 × 2 = 6\\) is true for each case and this line is correct."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r5-D",
        "description": "Chose Line \\(4\\) (Add: \\(6 + 6 = 12\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Felt that \\(12\\) was too few numbers and blamed the sum.",
        "remediation": "But \\(6 + 6 = 12\\) is true for the two cases written, so the shortfall comes from the cases, not the addition."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The table gives the one game each pupil plays. One pupil is picked at random. Imran finds the probability that the pupil does not play cricket. Which line contains the first mistake? Table: Boys — cricket \\(7\\), kabaddi \\(3\\); Girls — cricket \\(4\\), kabaddi \\(6\\) Line \\(1\\): All pupils: \\(7 + 3 + 4 + 6 = 20\\) Line \\(2\\): Not cricket: \\(3 + 6 = 9\\) Line \\(3\\): Cricket: \\(20 − 9 = 11\\) Line \\(4\\): Probability of not cricket: \\(\\frac{11}{20}\\)",
    "options": [
      {
        "text": "Line \\(1\\) (All pupils: \\(7 + 3 + 4 + 6 = 20\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (All pupils: \\(7 + 3 + 4 + 6 = 20\\)). Thought some pupils were counted twice, because each pupil is in one row and one column. Each pupil plays one game only, so the four cells hold four different groups, and \\(7 + 3 + 4 + 6 = 20\\) is right. The first wrong line is Line \\(4\\).",
        "misconceptionId": "G6-ORDERMATTERS:r6-A"
      },
      {
        "text": "Line \\(4\\) (Probability of not cricket: \\(\\frac{11}{20}\\))",
        "correct": true,
        "feedback": "Correct. Lines \\(1\\) to \\(3\\) are true: \\(20\\) pupils, \\(9\\) who do not play cricket, and \\(11\\) who do. Line \\(4\\) puts the \\(11\\) cricket players over \\(20\\) as the answer. The pupils who do not play cricket are \\(9\\), so the probability is \\(\\frac{9}{20}\\)."
      },
      {
        "text": "Line \\(3\\) (Cricket: \\(20 − 9 = 11\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Cricket: \\(20 − 9 = 11\\)). Took the subtraction as a second use of the \\(9\\), but \\(20 − 9 = 11\\) is the number who play cricket, \\(7 + 4 = 11\\). The line is true, and the first wrong line is Line \\(4\\).",
        "misconceptionId": "G6-OTHER:r6-C"
      },
      {
        "text": "Line \\(2\\) (Not cricket: \\(3 + 6 = 9\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Not cricket: \\(3 + 6 = 9\\)). Wanted to add the cricket cells, but those pupils do play cricket. The pupils who do not play cricket are the kabaddi cells, \\(3 + 6 = 9\\), so the line is right. The first wrong line is Line \\(4\\).",
        "misconceptionId": "G6-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a count and a probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:r6-A",
        "description": "Chose Line \\(1\\) (All pupils: \\(7 + 3 + 4 + 6 = 20\\))",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Thought some pupils were counted twice, because each pupil is in one row and one column.",
        "remediation": "Each pupil plays one game only, so the four cells hold four different groups, and \\(7 + 3 + 4 + 6 = 20\\) is right. The first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r6-C",
        "description": "Chose Line \\(3\\) (Cricket: \\(20 − 9 = 11\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the subtraction as a second use of the \\(9\\), but \\(20 − 9 = 11\\) is the number who play cricket, \\(7 + 4 = 11\\).",
        "remediation": "The line is true, and the first wrong line is Line \\(4\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r6-D",
        "description": "Chose Line \\(2\\) (Not cricket: \\(3 + 6 = 9\\))",
        "rootCause": "Not Yet Grouped (Grade 6) — Wanted to add the cricket cells, but those pupils do play cricket.",
        "remediation": "The pupils who do not play cricket are the kabaddi cells, \\(3 + 6 = 9\\), so the line is right. The first wrong line is Line \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "These one-way legs have lengths in km. A route is a close one if its total is at most \\(2\\) km more than the least total of any route from A to F. How many routes from A to F are close ones? Routes: A to B \\(3\\), A to C \\(5\\), B to C \\(4\\), B to D \\(3\\), C to D \\(2\\), C to E \\(4\\), C to F \\(4\\), D to E \\(1\\), D to F \\(5\\), E to F \\(2\\)",
    "options": [
      {
        "text": "\\(2\\) routes",
        "correct": false,
        "feedback": "Chose \\(2\\) routes. Counted only the routes that equal the shortest total, \\(9\\) km, so the longer routes within \\(2\\) km were left out. Totals of \\(10\\), \\(11\\), \\(11\\) and \\(11\\) km are also at most \\(2\\) km more, so \\(2 + 4 = 6\\) routes.",
        "misconceptionId": "G6-PATHS:r7-A"
      },
      {
        "text": "\\(3\\) routes",
        "correct": false,
        "feedback": "Chose \\(3\\) routes. Read \"at most \\(2\\) km more\" as \"less than \\(2\\) km more\", so the routes of \\(9\\), \\(9\\) and \\(10\\) km were kept and the three routes of \\(11\\) km were left out. A total of \\(11\\) km is exactly \\(2\\) km more, so it counts, and \\(3 + 3 = 6\\) routes.",
        "misconceptionId": "G6-ATLEAST:r7-B"
      },
      {
        "text": "\\(6\\) routes",
        "correct": true,
        "feedback": "Correct. Listing every route from A to F gives \\(10\\) routes, with totals \\(9\\), \\(9\\), \\(10\\), \\(11\\), \\(11\\), \\(11\\), \\(12\\), \\(12\\), \\(13\\) and \\(14\\) km. The shortest is \\(9\\) km, so a close route has at most \\(9 + 2 = 11\\) km. The totals \\(9\\), \\(9\\), \\(10\\), \\(11\\), \\(11\\) and \\(11\\) qualify, so \\(6\\) routes."
      },
      {
        "text": "\\(8\\) routes",
        "correct": false,
        "feedback": "Chose \\(8\\) routes. Measured the \\(2\\) km from the second-shortest total, \\(10\\) km, so totals up to \\(12\\) km were counted and two routes of \\(12\\) km came in. The allowance is measured from the least total, \\(9\\) km, so only totals up to \\(11\\) km count: \\(6\\) routes.",
        "misconceptionId": "G6-PATHS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing the routes of a network and counting by their totals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:r7-A",
        "description": "Chose \\(2\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted only the routes that equal the shortest total, \\(9\\) km, so the longer routes within \\(2\\) km were left out.",
        "remediation": "Totals of \\(10\\), \\(11\\), \\(11\\) and \\(11\\) km are also at most \\(2\\) km more, so \\(2 + 4 = 6\\) routes."
      },
      {
        "misconceptionId": "G6-ATLEAST:r7-B",
        "description": "Chose \\(3\\) routes",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at most \\(2\\) km more\" as \"less than \\(2\\) km more\", so the routes of \\(9\\), \\(9\\) and \\(10\\) km were kept and the three routes of \\(11\\) km were left out.",
        "remediation": "A total of \\(11\\) km is exactly \\(2\\) km more, so it counts, and \\(3 + 3 = 6\\) routes."
      },
      {
        "misconceptionId": "G6-PATHS:r7-D",
        "description": "Chose \\(8\\) routes",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Measured the \\(2\\) km from the second-shortest total, \\(10\\) km, so totals up to \\(12\\) km were counted and two routes of \\(12\\) km came in.",
        "remediation": "The allowance is measured from the least total, \\(9\\) km, so only totals up to \\(11\\) km count: \\(6\\) routes."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Of \\(40\\) children, \\(15\\) are not in the quiz team, and the debate team has \\(5\\) fewer children than the quiz team. At most \\(3\\) children are in neither team. What is the greatest possible number of children in both teams?",
    "options": [
      {
        "text": "\\(3\\) children",
        "correct": false,
        "feedback": "Chose \\(3\\) children. Took the \\(3\\) children who may be in neither team as the overlap, but those children are in no team at all, so they say nothing about the children in both. With at least \\(37\\) in a team, \\(25 + 20 − 37 = 8\\).",
        "misconceptionId": "G6-OVERLAP:r8-A"
      },
      {
        "text": "\\(18\\) children",
        "correct": false,
        "feedback": "Chose \\(18\\) children. Read fewer the wrong way and made the debate team \\(25 + 5 = 30\\), so the teams hold \\(25 + 30 = 55\\) places and \\(55 − 37 = 18\\), but the debate team has \\(5\\) fewer children, \\(25 − 5 = 20\\).",
        "misconceptionId": "G6-OTHER:r8-B"
      },
      {
        "text": "\\(2\\) children",
        "correct": false,
        "feedback": "Chose \\(2\\) children. Added the \\(3\\) who may be in neither to the \\(40\\) children, \\(40 + 3 = 43\\), and took \\(25 + 20 = 45\\) and \\(45 − 43 = 2\\), but children in neither take room away from the teams, so \\(40 − 3 = 37\\) and \\(45 − 37 = 8\\).",
        "misconceptionId": "G6-PRODRULE:r8-C"
      },
      {
        "text": "\\(8\\) children",
        "correct": true,
        "feedback": "Correct. \\(40 − 15 = 25\\) are in the quiz team and \\(25 − 5 = 20\\) are in the debate team. At most \\(3\\) are in neither, so at least \\(40 − 3 = 37\\) are in a team, and the overlap is at most \\(25 + 20 − 37 = 8\\) children."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the greatest possible overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r8-A",
        "description": "Chose \\(3\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(3\\) children who may be in neither team as the overlap, but those children are in no team at all, so they say nothing about the children in both.",
        "remediation": "With at least \\(37\\) in a team, \\(25 + 20 − 37 = 8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r8-B",
        "description": "Chose \\(18\\) children",
        "rootCause": "Not Yet Grouped (Grade 6) — Read fewer the wrong way and made the debate team \\(25 + 5 = 30\\), so the teams hold \\(25 + 30 = 55\\) places and \\(55 − 37 = 18\\), but the debate team has \\(5\\) fewer children, \\(25 − 5 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PRODRULE:r8-C",
        "description": "Chose \\(2\\) children",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(3\\) who may be in neither to the \\(40\\) children, \\(40 + 3 = 43\\), and took \\(25 + 20 = 45\\) and \\(45 − 43 = 2\\), but children in neither take room away from the teams, so \\(40 − 3 = 37\\) and \\(45 − 37 = 8\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A ticket is one site, then one day, then one time slot, and each site has its own numbers of days and slots. How many different tickets are possible? Table: Days — Hampi \\(3\\), Badami \\(3\\), Aihole \\(4\\); Slots — Hampi \\(2\\), Badami \\(2\\), Aihole \\(1\\)",
    "options": [
      {
        "text": "\\(16\\) tickets",
        "correct": true,
        "feedback": "Correct. Work site by site and multiply inside each: Hampi \\(3 × 2 = 6\\), Badami \\(3 × 2 = 6\\), Aihole \\(4 × 1 = 4\\), and the sites are separate cases, so \\(6 + 6 + 4 = 16\\) tickets."
      },
      {
        "text": "\\(12\\) tickets",
        "correct": false,
        "feedback": "Chose \\(12\\) tickets. Worked out Hampi and Badami, \\(6 + 6 = 12\\), and stopped before Aihole, which has \\(4 × 1 = 4\\) more tickets: \\(12 + 4 = 16\\).",
        "misconceptionId": "G6-CASEWORK:r9-B"
      },
      {
        "text": "\\(50\\) tickets",
        "correct": false,
        "feedback": "Chose \\(50\\) tickets. Added all the days, \\(3 + 3 + 4 = 10\\), and all the slots, \\(2 + 2 + 1 = 5\\), then multiplied, \\(10 × 5 = 50\\), as if any day and slot went with any site, but each site has its own, so \\(6 + 6 + 4 = 16\\).",
        "misconceptionId": "G6-PRODRULE:r9-C"
      },
      {
        "text": "\\(144\\) tickets",
        "correct": false,
        "feedback": "Chose \\(144\\) tickets. Multiplied the three site totals, \\(6 × 6 × 4 = 144\\), as if a ticket combined all three sites, but a ticket is for one site only, so the sites are added: \\(6 + 6 + 4 = 16\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a stage whose size depends on the first choice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:r9-B",
        "description": "Chose \\(12\\) tickets",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Worked out Hampi and Badami, \\(6 + 6 = 12\\), and stopped before Aihole, which has \\(4 × 1 = 4\\) more tickets: \\(12 + 4 = 16\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-PRODRULE:r9-C",
        "description": "Chose \\(50\\) tickets",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added all the days, \\(3 + 3 + 4 = 10\\), and all the slots, \\(2 + 2 + 1 = 5\\), then multiplied, \\(10 × 5 = 50\\), as if any day and slot went with any site, but each site has its own, so \\(6 + 6 + 4 = 16\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose \\(144\\) tickets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the three site totals, \\(6 × 6 × 4 = 144\\), as if a ticket combined all three sites, but a ticket is for one site only, so the sites are added: \\(6 + 6 + 4 = 16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Neha makes a flag from three different stripes chosen from red, green, blue and yellow, in a row. Blue is never the first stripe. She claims that every colour is the middle stripe of exactly \\(4\\) flags. Which colour shows the claim is false?",
    "options": [
      {
        "text": "Red",
        "correct": false,
        "feedback": "Chose Red. Read \"blue is never the first stripe\" as \"blue is never used\", so only green and yellow were left to fill the ends and red gave \\(2\\) flags. Blue can still be a last stripe, so the ends give \\(2 × 2 = 4\\) flags.",
        "misconceptionId": "G6-CLUEREV:r10-A"
      },
      {
        "text": "Green",
        "correct": false,
        "feedback": "Chose Green. Counted the flags that start with green instead of the flags with green in the middle. Those are \\(3 × 2 = 6\\) flags, but the question is about the middle stripe, which gives \\(2 × 2 = 4\\) flags.",
        "misconceptionId": "G6-COUNT:r10-B"
      },
      {
        "text": "Blue",
        "correct": true,
        "feedback": "Correct. With blue in the middle the first stripe is red, green or yellow and the last is one of the \\(2\\) colours left, so \\(3 × 2 = 6\\) flags, not \\(4\\). Any other middle colour gives \\(2 × 2 = 4\\) flags."
      },
      {
        "text": "Yellow",
        "correct": false,
        "feedback": "Chose Yellow. Ignored the rule about blue and let any of \\(3\\) colours be the first stripe, giving \\(3 × 2 = 6\\) flags. Blue cannot be first, so the first stripe is red or green and \\(2 × 2 = 4\\) flags.",
        "misconceptionId": "G6-CONDITION:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one example that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:r10-A",
        "description": "Chose Red",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"blue is never the first stripe\" as \"blue is never used\", so only green and yellow were left to fill the ends and red gave \\(2\\) flags.",
        "remediation": "Blue can still be a last stripe, so the ends give \\(2 × 2 = 4\\) flags."
      },
      {
        "misconceptionId": "G6-COUNT:r10-B",
        "description": "Chose Green",
        "rootCause": "Counting Off-By-One — Counted the flags that start with green instead of the flags with green in the middle.",
        "remediation": "Those are \\(3 × 2 = 6\\) flags, but the question is about the middle stripe, which gives \\(2 × 2 = 4\\) flags."
      },
      {
        "misconceptionId": "G6-CONDITION:r10-D",
        "description": "Chose Yellow",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Ignored the rule about blue and let any of \\(3\\) colours be the first stripe, giving \\(3 × 2 = 6\\) flags.",
        "remediation": "Blue cannot be first, so the first stripe is red or green and \\(2 × 2 = 4\\) flags."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A pupil plans one activity for each of three days. The Table gives how many sport and other activities each day offers. In how many ways can the plan have at least one sport? Table: Sport — Mon \\(2\\), Tue \\(1\\), Wed \\(1\\); Other — Mon \\(4\\), Tue \\(3\\), Wed \\(2\\)",
    "options": [
      {
        "text": "\\(70\\) ways",
        "correct": false,
        "feedback": "Chose \\(70\\) ways. Counted the no-sport plans with the sport cells, \\(2 × 1 × 1 = 2\\), and took \\(72 − 2 = 70\\). No sport means every day uses an Other activity: \\(4 × 3 × 2 = 24\\), and \\(72 − 24 = 48\\), so \\(48\\) ways.",
        "misconceptionId": "G6-COUNT:r11-A"
      },
      {
        "text": "\\(48\\) ways",
        "correct": true,
        "feedback": "Correct. All plans: each day offers \\(2 + 4 = 6\\), \\(1 + 3 = 4\\) and \\(1 + 2 = 3\\) activities, so \\(6 × 4 × 3 = 72\\). No sport: \\(4 × 3 × 2 = 24\\). At least one sport is all minus none: \\(72 − 24 = 48\\) ways."
      },
      {
        "text": "\\(32\\) ways",
        "correct": false,
        "feedback": "Chose \\(32\\) ways. Counted the plans with exactly one sport day: \\(2 × 3 × 2 = 12\\), \\(4 × 1 × 2 = 8\\) and \\(4 × 3 × 1 = 12\\), so \\(12 + 8 + 12 = 32\\). At least one also allows two or three sport days. All minus none: \\(72 − 24 = 48\\), so \\(48\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:r11-C"
      },
      {
        "text": "\\(68\\) ways",
        "correct": false,
        "feedback": "Chose \\(68\\) ways. Took away the \\(4\\) sport activities, \\(2 + 1 + 1 = 4\\), from the \\(72\\) plans, so \\(72 − 4 = 68\\). The plans to take away are those with no sport at all, \\(4 × 3 × 2 = 24\\), so \\(72 − 24 = 48\\), so \\(48\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one as all minus none, with unequal stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r11-A",
        "description": "Chose \\(70\\) ways",
        "rootCause": "Counting Off-By-One — Counted the no-sport plans with the sport cells, \\(2 × 1 × 1 = 2\\), and took \\(72 − 2 = 70\\).",
        "remediation": "No sport means every day uses an Other activity: \\(4 × 3 × 2 = 24\\), and \\(72 − 24 = 48\\), so \\(48\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r11-C",
        "description": "Chose \\(32\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the plans with exactly one sport day: \\(2 × 3 × 2 = 12\\), \\(4 × 1 × 2 = 8\\) and \\(4 × 3 × 1 = 12\\), so \\(12 + 8 + 12 = 32\\).",
        "remediation": "At least one also allows two or three sport days. All minus none: \\(72 − 24 = 48\\), so \\(48\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r11-D",
        "description": "Chose \\(68\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Took away the \\(4\\) sport activities, \\(2 + 1 + 1 = 4\\), from the \\(72\\) plans, so \\(72 − 4 = 68\\).",
        "remediation": "The plans to take away are those with no sport at all, \\(4 × 3 × 2 = 24\\), so \\(72 − 24 = 48\\), so \\(48\\) ways."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A class has \\(18\\) pupils, and a pupil may take both languages or neither. Farid claims: \"If at least \\(7\\) take both, then at most \\(2\\) take neither.\" Which option is a counterexample, meaning it fits every count in the table but breaks his claim? Table: French — takes \\(13\\), not \\(5\\); Sanskrit — takes \\(9\\), not \\(9\\)",
    "options": [
      {
        "text": "Both \\(4\\), only French \\(9\\), only Sanskrit \\(5\\), neither \\(0\\)",
        "correct": false,
        "feedback": "Chose Both \\(4\\), only French \\(9\\), only Sanskrit \\(5\\), neither \\(0\\). Took the least possible overlap, \\(13 + 9 − 18 = 4\\), as the counterexample. The case fits the counts, but \\(4\\) is less than \\(7\\), so the claim says nothing about it, and neither \\(0\\) is at most \\(2\\) anyway.",
        "misconceptionId": "G6-BOUNDS:r12-A"
      },
      {
        "text": "Both \\(8\\), only French \\(5\\), only Sanskrit \\(2\\), neither \\(3\\)",
        "correct": false,
        "feedback": "Chose Both \\(8\\), only French \\(5\\), only Sanskrit \\(2\\), neither \\(3\\). Checked that both is at least \\(7\\) and neither is more than \\(2\\), and that the regions add to \\(8 + 5 + 2 + 3 = 18\\), but did not check the Sanskrit count: \\(2 + 8 = 10\\), not \\(9\\). The case does not fit, so it cannot be a counterexample.",
        "misconceptionId": "G6-OVERLAP:r12-B"
      },
      {
        "text": "Both \\(6\\), only French \\(7\\), only Sanskrit \\(3\\), neither \\(2\\)",
        "correct": false,
        "feedback": "Chose Both \\(6\\), only French \\(7\\), only Sanskrit \\(3\\), neither \\(2\\). Treated \\(6\\) as meeting \"at least \\(7\\)\", one short. The case fits the counts, but \\(6\\) is less than \\(7\\), so the claim says nothing about it, and neither \\(2\\) keeps the claim true.",
        "misconceptionId": "G6-ATLEAST:r12-C"
      },
      {
        "text": "Both \\(8\\), only French \\(5\\), only Sanskrit \\(1\\), neither \\(4\\)",
        "correct": true,
        "feedback": "Correct. French and Sanskrit add to \\(13 + 9 = 22\\) for \\(18\\) pupils, so \\(4\\) pupils are counted twice, and both is always \\(4\\) more than neither. Test both \\(8\\): neither is \\(4\\), and \\(5 + 8 = 13\\) take French, \\(1 + 8 = 9\\) take Sanskrit, and \\(8 + 5 + 1 + 4 = 18\\) pupils. It fits every count, and \\(4\\) is more than \\(2\\), so it breaks the claim."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing an overlap claim with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:r12-A",
        "description": "Chose Both \\(4\\), only French \\(9\\), only Sanskrit \\(5\\), neither \\(0\\)",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the least possible overlap, \\(13 + 9 − 18 = 4\\), as the counterexample.",
        "remediation": "The case fits the counts, but \\(4\\) is less than \\(7\\), so the claim says nothing about it, and neither \\(0\\) is at most \\(2\\) anyway."
      },
      {
        "misconceptionId": "G6-OVERLAP:r12-B",
        "description": "Chose Both \\(8\\), only French \\(5\\), only Sanskrit \\(2\\), neither \\(3\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Checked that both is at least \\(7\\) and neither is more than \\(2\\), and that the regions add to \\(8 + 5 + 2 + 3 = 18\\), but did not check the Sanskrit count: \\(2 + 8 = 10\\), not \\(9\\).",
        "remediation": "The case does not fit, so it cannot be a counterexample."
      },
      {
        "misconceptionId": "G6-ATLEAST:r12-C",
        "description": "Chose Both \\(6\\), only French \\(7\\), only Sanskrit \\(3\\), neither \\(2\\)",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Treated \\(6\\) as meeting \"at least \\(7\\)\", one short.",
        "remediation": "The case fits the counts, but \\(6\\) is less than \\(7\\), so the claim says nothing about it, and neither \\(2\\) keeps the claim true."
      }
    ]
  }
];

function buildDocs(phase, items) {
  return items.map((item) => ({ grade: GRADE, chapterSlug: CHAPTER_SLUG, chapterName: CHAPTER_NAME, level: LEVEL, phase, ...item }));
}

const allQuestions = [
  ...buildDocs('warmup', warmupItems),
  ...buildDocs('diagnostic', diagnosticItems),
  ...buildDocs('recheck', recheckItems)
];

const chapterDocs = [{
  grade: GRADE,
  gradeLabel: GRADE_LABEL,
  chapterSlug: CHAPTER_SLUG,
  chapterName: CHAPTER_NAME,
  level: LEVEL,
  title: "Counting and Logic — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Systematic listing, the rule of product, casework and complementary counting, two-set overlap, logical deduction, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including working back from a result to the start; finding the first mistake in a worked solution; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it says whether order matters and whether something may be used twice. Take your time.</p>",
  timedSeconds: 0
}];

async function run() {
  await mongoose.connect(process.env.DATABASE);
  const filter = { grade: GRADE, chapterSlug: CHAPTER_SLUG, level: LEVEL };
  await MathChapter.deleteMany(filter);
  await MathQuestion.deleteMany(filter);
  await MathChapter.insertMany(chapterDocs);
  const inserted = await MathQuestion.insertMany(allQuestions);
  console.log(`Seeded ${CHAPTER_NAME} L${LEVEL}: ${inserted.length} questions (${warmupItems.length} warm-up, ${diagnosticItems.length} diagnostic, ${recheckItems.length} recheck)`);
  await mongoose.disconnect();
}

if (require.main === module) {
  run().catch(err => { console.error('Seed failed:', err); process.exit(1); });
}

module.exports = { chapterDocs, allQuestions };
