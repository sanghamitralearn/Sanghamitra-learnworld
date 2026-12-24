// Counting — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-counting-combinatorics-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch19CountingL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-19-counting";
const CHAPTER_NAME = "Counting";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Rule of product",
  "C2": "Arrangements",
  "C3": "Selections",
  "C4": "Casework and complement",
  "C5": "Inclusion-exclusion and pigeonhole",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "From a village, \\(3\\) roads run to a lake. From the lake, \\(2\\) roads run on to a fort. How many routes lead from the village to the fort?",
    "options": [
      {
        "text": "\\(9\\) routes",
        "correct": false,
        "feedback": "Chose \\(9\\) routes. Used the \\(3\\) first roads at both stages, \\(3 × 3 = 9\\), so the \\(2\\) roads to the fort were never counted. The second stage is \\(2\\) roads, so \\(3 × 2 = 6\\).",
        "misconceptionId": "G8-OVERLAP:w1-A"
      },
      {
        "text": "\\(5\\) routes",
        "correct": false,
        "feedback": "Chose \\(5\\) routes. Added \\(3 + 2\\), which is \\(5\\), instead of following every first road with every second road. Each first road has \\(2\\) continuations, so \\(3 × 2 = 6\\).",
        "misconceptionId": "G8-WRONGOP:w1-B"
      },
      {
        "text": "\\(6\\) routes",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) roads to the lake can be followed by either of the \\(2\\) roads to the fort, so \\(3 × 2 = 6\\)."
      },
      {
        "text": "\\(2\\) routes",
        "correct": false,
        "feedback": "Chose \\(2\\) routes. Counted only the \\(2\\) roads to the fort and ignored the choice of first road. Each of the \\(3\\) first roads leads to both, so \\(3 × 2 = 6\\).",
        "misconceptionId": "G8-CONDITION:w1-D"
      }
    ],
    "retryHint": "Follow the first road, then list each road that can come next; repeat for each of the other first roads.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w1-A",
        "description": "Chose \\(9\\) routes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Used the \\(3\\) first roads at both stages, \\(3 × 3 = 9\\), so the \\(2\\) roads to the fort were never counted.",
        "remediation": "The second stage is \\(2\\) roads, so \\(3 × 2 = 6\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w1-B",
        "description": "Chose \\(5\\) routes",
        "rootCause": "Wrong Operation Substituted — Added \\(3 + 2\\), which is \\(5\\), instead of following every first road with every second road.",
        "remediation": "Each first road has \\(2\\) continuations, so \\(3 × 2 = 6\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:w1-D",
        "description": "Chose \\(2\\) routes",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted only the \\(2\\) roads to the fort and ignored the choice of first road.",
        "remediation": "Each of the \\(3\\) first roads leads to both, so \\(3 × 2 = 6\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A weekend plan has one outdoor game from \\(4\\) choices and one indoor game from \\(6\\) choices. How many plans are possible?",
    "options": [
      {
        "text": "\\(10\\) plans",
        "correct": false,
        "feedback": "Chose \\(10\\) plans. Added the two numbers, \\(4 + 6\\), which is \\(10\\), so the outdoor and indoor games were counted separately. Each outdoor game goes with every indoor game, so \\(4 × 6 = 24\\).",
        "misconceptionId": "G8-CASEWORK:w2-A"
      },
      {
        "text": "\\(24\\) plans",
        "correct": true,
        "feedback": "Correct. There are \\(4\\) outdoor games and \\(6\\) indoor games, and each outdoor game can be joined to every indoor game, so \\(4 × 6 = 24\\)."
      },
      {
        "text": "\\(16\\) plans",
        "correct": false,
        "feedback": "Chose \\(16\\) plans. Multiplied the outdoor games by themselves, \\(4 × 4 = 16\\), and never used the \\(6\\) indoor games. The indoor game has \\(6\\) choices, so \\(4 × 6 = 24\\).",
        "misconceptionId": "G8-OTHER:w2-C"
      },
      {
        "text": "\\(36\\) plans",
        "correct": false,
        "feedback": "Chose \\(36\\) plans. Multiplied the indoor games by themselves, \\(6 × 6 = 36\\), and gave the outdoor game \\(6\\) choices instead of \\(4\\). There are \\(4\\) outdoor games, so \\(4 × 6 = 24\\).",
        "misconceptionId": "G8-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Count the outdoor games on their own and the indoor games on their own, then think about how one of each is put together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:w2-A",
        "description": "Chose \\(10\\) plans",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the two numbers, \\(4 + 6\\), which is \\(10\\), so the outdoor and indoor games were counted separately.",
        "remediation": "Each outdoor game goes with every indoor game, so \\(4 × 6 = 24\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w2-C",
        "description": "Chose \\(16\\) plans",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied the outdoor games by themselves, \\(4 × 4 = 16\\), and never used the \\(6\\) indoor games.",
        "remediation": "The indoor game has \\(6\\) choices, so \\(4 × 6 = 24\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w2-D",
        "description": "Chose \\(36\\) plans",
        "rootCause": "Wrong Operation Substituted — Multiplied the indoor games by themselves, \\(6 × 6 = 36\\), and gave the outdoor game \\(6\\) choices instead of \\(4\\).",
        "remediation": "There are \\(4\\) outdoor games, so \\(4 × 6 = 24\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "\\(3\\) different flags hang one above another on a pole. How many different sequences from top to bottom are there?",
    "options": [
      {
        "text": "\\(6\\) sequences",
        "correct": true,
        "feedback": "Correct. The top place has \\(3\\) flags to choose from, the next place has \\(2\\) and the last place has \\(1\\), so \\(3 × 2 × 1 = 6\\), which gives \\(6\\) sequences."
      },
      {
        "text": "\\(9\\) sequences",
        "correct": false,
        "feedback": "Chose \\(9\\) sequences. Multiplied \\(3 × 3 = 9\\), as if all \\(3\\) flags were free for every place, but a flag that is already hung cannot hang again. Each place has one fewer flag to choose from.",
        "misconceptionId": "G8-REPEATRULE:w3-B"
      },
      {
        "text": "\\(3\\) sequences",
        "correct": false,
        "feedback": "Chose \\(3\\) sequences. Gave the number of flags, which is only the number of choices for the top place. Every later place adds a factor, so \\(3 × 2 × 1 = 6\\).",
        "misconceptionId": "G8-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(12\\) sequences",
        "correct": false,
        "feedback": "Chose \\(12\\) sequences. Multiplied \\(3 × 2 × 2 = 12\\), using \\(2\\) choices again for the last place, but only \\(1\\) flag is left there. The product is \\(3 × 2 × 1 = 6\\).",
        "misconceptionId": "G8-WORKBACK:w3-D"
      }
    ],
    "retryHint": "Fill the top place first, then the next place, and each time count how many flags are still free.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:w3-B",
        "description": "Chose \\(9\\) sequences",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(3 × 3 = 9\\), as if all \\(3\\) flags were free for every place, but a flag that is already hung cannot hang again.",
        "remediation": "Each place has one fewer flag to choose from."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-C",
        "description": "Chose \\(3\\) sequences",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the number of flags, which is only the number of choices for the top place.",
        "remediation": "Every later place adds a factor, so \\(3 × 2 × 1 = 6\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:w3-D",
        "description": "Chose \\(12\\) sequences",
        "rootCause": "Inverse Operation Not Used When Working Back — Multiplied \\(3 × 2 × 2 = 12\\), using \\(2\\) choices again for the last place, but only \\(1\\) flag is left there.",
        "remediation": "The product is \\(3 × 2 × 1 = 6\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Each pupil in a class drinks tea, milk, tea and milk, or no drink at all. How many pupils drink tea, whether or not they also drink milk? Venn: only tea \\(6\\), both \\(5\\), only milk \\(7\\), neither \\(2\\)",
    "options": [
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Read only the 'only tea' cell, \\(6\\), and left out the \\(5\\) pupils who drink milk as well; those pupils drink tea too, so \\(6 + 5 = 11\\) pupils.",
        "misconceptionId": "G8-OVERLAP:w4-A"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Added every cell except 'neither', \\(6 + 5 + 7 = 18\\), which also counts the \\(7\\) who drink only milk; they are outside the tea circle, so the tea circle holds \\(6 + 5 = 11\\) pupils.",
        "misconceptionId": "G8-OVERLAP:w4-B"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Added the two 'only' cells, \\(6 + 7 = 13\\), which counts the milk-only pupils and leaves out the \\(5\\) who drink both; the tea circle holds \\(6 + 5 = 11\\) pupils.",
        "misconceptionId": "G8-OVERLAP:w4-C"
      },
      {
        "text": "\\(11\\) pupils",
        "correct": true,
        "feedback": "Correct. The tea circle holds the 'only tea' cell and the cell shared with milk, so \\(6 + 5 = 11\\) pupils."
      }
    ],
    "retryHint": "Find the cells of the Venn that lie inside the tea circle and read their numbers.",
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to count a whole circle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:w4-A",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read only the 'only tea' cell, \\(6\\), and left out the \\(5\\) pupils who drink milk as well; those pupils drink tea too, so \\(6 + 5 = 11\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-B",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added every cell except 'neither', \\(6 + 5 + 7 = 18\\), which also counts the \\(7\\) who drink only milk; they are outside the tea circle, so the tea circle holds \\(6 + 5 = 11\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:w4-C",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two 'only' cells, \\(6 + 7 = 13\\), which counts the milk-only pupils and leaves out the \\(5\\) who drink both; the tea circle holds \\(6 + 5 = 11\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Four cards A, B, C and D are in a bag. Two are taken out together. How many different pairs can be taken out?",
    "options": [
      {
        "text": "\\(12\\) pairs",
        "correct": false,
        "feedback": "Chose \\(12\\) pairs. Multiplied \\(4 × 3 = 12\\), which counts AB and BA as two different pairs when the two cards come out together. Each pair is counted twice there, so \\(12 ÷ 2 = 6\\).",
        "misconceptionId": "G8-PAIRS:w5-A"
      },
      {
        "text": "\\(6\\) pairs",
        "correct": true,
        "feedback": "Correct. Listing gives AB, AC, AD, BC, BD, CD, which is \\(6\\) pairs."
      },
      {
        "text": "\\(8\\) pairs",
        "correct": false,
        "feedback": "Chose \\(8\\) pairs. Multiplied \\(4 × 2 = 8\\), the number of cards by the number taken, which does not count pairs. Each card pairs with \\(3\\) others, and the list AB, AC, AD, BC, BD, CD gives \\(6\\) pairs.",
        "misconceptionId": "G8-PAIRS:w5-C"
      },
      {
        "text": "\\(16\\) pairs",
        "correct": false,
        "feedback": "Chose \\(16\\) pairs. Multiplied \\(4 × 4 = 16\\), letting a card pair with itself and with each card in both orders. A card cannot pair with itself, so the list AB, AC, AD, BC, BD, CD is \\(6\\) pairs.",
        "misconceptionId": "G8-ORDERMATTERS:w5-D"
      }
    ],
    "retryHint": "Write the pairs in a list, first every pair that holds A, then the new pairs that hold B, and so on, never writing a pair twice.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:w5-A",
        "description": "Chose \\(12\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied \\(4 × 3 = 12\\), which counts AB and BA as two different pairs when the two cards come out together.",
        "remediation": "Each pair is counted twice there, so \\(12 ÷ 2 = 6\\)."
      },
      {
        "misconceptionId": "G8-PAIRS:w5-C",
        "description": "Chose \\(8\\) pairs",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied \\(4 × 2 = 8\\), the number of cards by the number taken, which does not count pairs.",
        "remediation": "Each card pairs with \\(3\\) others, and the list AB, AC, AD, BC, BD, CD gives \\(6\\) pairs."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:w5-D",
        "description": "Chose \\(16\\) pairs",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(4 × 4 = 16\\), letting a card pair with itself and with each card in both orders.",
        "remediation": "A card cannot pair with itself, so the list AB, AC, AD, BC, BD, CD is \\(6\\) pairs."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "How many \\(3\\)-letter words can be made from the letters A, B, C, D and E if no letter is used twice?",
    "options": [
      {
        "text": "\\(10\\) words",
        "correct": false,
        "feedback": "Chose \\(10\\) words. Counted selections, \\(5C3\\) = \\(10\\), but the order of the letters changes the word, so each choice of letters gives several words. The count is \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G8-COUNT:w6-A"
      },
      {
        "text": "\\(125\\) words",
        "correct": false,
        "feedback": "Chose \\(125\\) words. Let a letter repeat in every place, \\(5 × 5 × 5 = 125\\), but no letter is used twice, so the choices drop to \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G8-REPEATRULE:w6-B"
      },
      {
        "text": "\\(60\\) words",
        "correct": true,
        "feedback": "Correct. There are \\(5\\) choices for the first letter, \\(4\\) for the second and \\(3\\) for the third: \\(5 × 4 × 3 = 60\\), so \\(60\\) words."
      },
      {
        "text": "\\(15\\) words",
        "correct": false,
        "feedback": "Chose \\(15\\) words. Multiplied the \\(5\\) letters by the \\(3\\) places, \\(5 × 3 = 15\\), instead of multiplying the choices place by place. The count is \\(5 × 4 × 3 = 60\\).",
        "misconceptionId": "G8-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Count the choices for the first place, then for the second place, then for the third place.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w6-A",
        "description": "Chose \\(10\\) words",
        "rootCause": "Counting Off-By-One — Counted selections, \\(5C3\\) = \\(10\\), but the order of the letters changes the word, so each choice of letters gives several words.",
        "remediation": "The count is \\(5 × 4 × 3 = 60\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w6-B",
        "description": "Chose \\(125\\) words",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Let a letter repeat in every place, \\(5 × 5 × 5 = 125\\), but no letter is used twice, so the choices drop to \\(5 × 4 × 3 = 60\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-OPSWAP:w6-D",
        "description": "Chose \\(15\\) words",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(5\\) letters by the \\(3\\) places, \\(5 × 3 = 15\\), instead of multiplying the choices place by place.",
        "remediation": "The count is \\(5 × 4 × 3 = 60\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A \\(2\\)-digit number is made from the digits \\(0\\), \\(1\\), \\(2\\) and \\(3\\), and a digit may repeat. How many of these numbers start with \\(3\\)?",
    "options": [
      {
        "text": "\\(12\\) numbers",
        "correct": false,
        "feedback": "Chose \\(12\\) numbers. Counted every \\(2\\)-digit number that can be made, \\(3 × 4 = 12\\), instead of only those that start with \\(3\\). The ones that start with \\(3\\) are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), so \\(4\\).",
        "misconceptionId": "G8-COUNT:w7-A"
      },
      {
        "text": "\\(16\\) numbers",
        "correct": false,
        "feedback": "Chose \\(16\\) numbers. Counted \\(4 × 4 = 16\\) pairs of digits, which lets a number start with \\(0\\). Only the numbers starting with \\(3\\) count, and they are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), so \\(4\\).",
        "misconceptionId": "G8-COUNT:w7-B"
      },
      {
        "text": "\\(3\\) numbers",
        "correct": false,
        "feedback": "Chose \\(3\\) numbers. Left out \\(33\\) because the digit \\(3\\) repeats, so the list stopped at \\(32\\). A digit may repeat, so the numbers are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), giving \\(4\\).",
        "misconceptionId": "G8-REPEATRULE:w7-C"
      },
      {
        "text": "\\(4\\) numbers",
        "correct": true,
        "feedback": "Correct. The numbers are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), so \\(4\\) numbers."
      }
    ],
    "retryHint": "Write the number \\(3\\) first, then write each digit that can come after it, and count what you have written.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:w7-A",
        "description": "Chose \\(12\\) numbers",
        "rootCause": "Counting Off-By-One — Counted every \\(2\\)-digit number that can be made, \\(3 × 4 = 12\\), instead of only those that start with \\(3\\).",
        "remediation": "The ones that start with \\(3\\) are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), so \\(4\\)."
      },
      {
        "misconceptionId": "G8-COUNT:w7-B",
        "description": "Chose \\(16\\) numbers",
        "rootCause": "Counting Off-By-One — Counted \\(4 × 4 = 16\\) pairs of digits, which lets a number start with \\(0\\).",
        "remediation": "Only the numbers starting with \\(3\\) count, and they are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), so \\(4\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w7-C",
        "description": "Chose \\(3\\) numbers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Left out \\(33\\) because the digit \\(3\\) repeats, so the list stopped at \\(32\\).",
        "remediation": "A digit may repeat, so the numbers are \\(30\\), \\(31\\), \\(32\\) and \\(33\\), giving \\(4\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A password is \\(2\\) digits, each from \\(1\\) to \\(5\\), and a digit may repeat. How many passwords have no digit \\(5\\)?",
    "options": [
      {
        "text": "\\(16\\) passwords",
        "correct": true,
        "feedback": "Correct. Without the digit \\(5\\) each place can be \\(1\\), \\(2\\), \\(3\\) or \\(4\\), so \\(4 × 4 = 16\\)."
      },
      {
        "text": "\\(25\\) passwords",
        "correct": false,
        "feedback": "Chose \\(25\\) passwords. Multiplied \\(5 × 5 = 25\\), which counts every password, including those with a \\(5\\). With no \\(5\\) each place has \\(4\\) digits, so \\(4 × 4 = 16\\).",
        "misconceptionId": "G8-OTHER:w8-B"
      },
      {
        "text": "\\(8\\) passwords",
        "correct": false,
        "feedback": "Chose \\(8\\) passwords. Added the choices, \\(4 + 4\\), which is \\(8\\), instead of combining the two places. Each place has \\(4\\) digits to pick from, so \\(4 × 4 = 16\\).",
        "misconceptionId": "G8-PRODRULE:w8-C"
      },
      {
        "text": "\\(20\\) passwords",
        "correct": false,
        "feedback": "Chose \\(20\\) passwords. Multiplied \\(5 × 4 = 20\\), which keeps the digit \\(5\\) allowed in the first place. Both places avoid \\(5\\), so \\(4 × 4 = 16\\).",
        "misconceptionId": "G8-REPEATRULE:w8-D"
      }
    ],
    "retryHint": "Decide how many digits each place may use once the digit \\(5\\) is banned, then put the two places together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w8-B",
        "description": "Chose \\(25\\) passwords",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(5 × 5 = 25\\), which counts every password, including those with a \\(5\\).",
        "remediation": "With no \\(5\\) each place has \\(4\\) digits, so \\(4 × 4 = 16\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:w8-C",
        "description": "Chose \\(8\\) passwords",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices, \\(4 + 4\\), which is \\(8\\), instead of combining the two places.",
        "remediation": "Each place has \\(4\\) digits to pick from, so \\(4 × 4 = 16\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:w8-D",
        "description": "Chose \\(20\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(5 × 4 = 20\\), which keeps the digit \\(5\\) allowed in the first place.",
        "remediation": "Both places avoid \\(5\\), so \\(4 × 4 = 16\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A pattern is one shape and one colour. There are \\(6\\) shapes and \\(4\\) colours. How many different patterns can be made?",
    "options": [
      {
        "text": "\\(36\\) patterns",
        "correct": false,
        "feedback": "Chose \\(36\\) patterns. Multiplied \\(6 × 6 = 36\\) by using the \\(6\\) shapes at both stages. The second stage is the \\(4\\) colours, so \\(6 × 4 = 24\\).",
        "misconceptionId": "G8-OVERLAP:d1-A"
      },
      {
        "text": "\\(24\\) patterns",
        "correct": true,
        "feedback": "Correct. Each of the \\(6\\) shapes goes with each of the \\(4\\) colours, so \\(6 × 4 = 24\\)."
      },
      {
        "text": "\\(6\\) patterns",
        "correct": false,
        "feedback": "Chose \\(6\\) patterns. Counted only the \\(6\\) shapes and left out the colour choice. Each shape can take \\(4\\) colours, so \\(6 × 4 = 24\\).",
        "misconceptionId": "G8-COUNT:d1-C"
      },
      {
        "text": "\\(10\\) patterns",
        "correct": false,
        "feedback": "Chose \\(10\\) patterns. Added \\(6 + 4\\), which is \\(10\\), instead of multiplying, so each shape was not paired with each colour. Each of the \\(6\\) shapes goes with \\(4\\) colours, so \\(6 × 4 = 24\\).",
        "misconceptionId": "G8-OPSWAP:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d1-A",
        "description": "Chose \\(36\\) patterns",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(6 × 6 = 36\\) by using the \\(6\\) shapes at both stages.",
        "remediation": "The second stage is the \\(4\\) colours, so \\(6 × 4 = 24\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d1-C",
        "description": "Chose \\(6\\) patterns",
        "rootCause": "Counting Off-By-One — Counted only the \\(6\\) shapes and left out the colour choice.",
        "remediation": "Each shape can take \\(4\\) colours, so \\(6 × 4 = 24\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d1-D",
        "description": "Chose \\(10\\) patterns",
        "rootCause": "Wrong Operation Substituted — Added \\(6 + 4\\), which is \\(10\\), instead of multiplying, so each shape was not paired with each colour.",
        "remediation": "Each of the \\(6\\) shapes goes with \\(4\\) colours, so \\(6 × 4 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A password is A then a digit from \\(1\\) to \\(7\\), or B then a digit from \\(1\\) to \\(5\\). How many passwords are there?",
    "options": [
      {
        "text": "\\(35\\) passwords",
        "correct": false,
        "feedback": "Chose \\(35\\) passwords. Multiplied the two case sizes, \\(7 × 5 = 35\\), but a password belongs to only one case. The cases are added, so \\(7 + 5\\), which is \\(12\\).",
        "misconceptionId": "G8-CASEWORK:d2-A"
      },
      {
        "text": "\\(7\\) passwords",
        "correct": false,
        "feedback": "Chose \\(7\\) passwords. Counted only the passwords that start with A and left out the B case. The B case adds \\(5\\) more, so \\(7 + 5\\), which is \\(12\\).",
        "misconceptionId": "G8-CASEWORK:d2-B"
      },
      {
        "text": "\\(14\\) passwords",
        "correct": false,
        "feedback": "Chose \\(14\\) passwords. Doubled the A case, \\(7 × 2 = 14\\), as if both letters had \\(7\\) digits. The B case has only \\(5\\) digits, so \\(7 + 5\\), which is \\(12\\).",
        "misconceptionId": "G8-CASEWORK:d2-C"
      },
      {
        "text": "\\(12\\) passwords",
        "correct": true,
        "feedback": "Correct. The A passwords number \\(7\\) and the B passwords number \\(5\\), and no password is in both cases, so \\(7 + 5\\), which is \\(12\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CASEWORK:d2-A",
        "description": "Chose \\(35\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the two case sizes, \\(7 × 5 = 35\\), but a password belongs to only one case.",
        "remediation": "The cases are added, so \\(7 + 5\\), which is \\(12\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d2-B",
        "description": "Chose \\(7\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the passwords that start with A and left out the B case.",
        "remediation": "The B case adds \\(5\\) more, so \\(7 + 5\\), which is \\(12\\)."
      },
      {
        "misconceptionId": "G8-CASEWORK:d2-C",
        "description": "Chose \\(14\\) passwords",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Doubled the A case, \\(7 × 2 = 14\\), as if both letters had \\(7\\) digits.",
        "remediation": "The B case has only \\(5\\) digits, so \\(7 + 5\\), which is \\(12\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "A shelf holds \\(4\\) different books in a row. How many arrangements are there?",
    "options": [
      {
        "text": "\\(16\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(16\\) arrangements. Multiplied \\(4 × 4 = 16\\), as if every place could use all \\(4\\) books, but a book that is already placed cannot be used again. Each place has one fewer choice, so \\(4 × 3 × 2 × 1 = 24\\).",
        "misconceptionId": "G8-REPEATRULE:d3-A"
      },
      {
        "text": "\\(10\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(10\\) arrangements. Added \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to get \\(10\\) instead of multiplying, but the choices for the places multiply. The right working is \\(4 × 3 × 2 × 1 = 24\\).",
        "misconceptionId": "G8-OPSWAP:d3-B"
      },
      {
        "text": "\\(24\\) arrangements",
        "correct": true,
        "feedback": "Correct. The first place has \\(4\\) books to choose from, then \\(3\\), then \\(2\\), then \\(1\\), so \\(4 × 3 × 2 × 1 = 24\\), which is \\(4\\)!, and gives \\(24\\) arrangements."
      },
      {
        "text": "\\(12\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(12\\) arrangements. Multiplied only \\(4 × 3 = 12\\) and stopped after two places, but all \\(4\\) places must be filled. The right working is \\(12 × 2 × 1 = 24\\).",
        "misconceptionId": "G8-INCOMPLETE:d3-D"
      }
    ],
    "backward": "Grade \\(6\\) Chapter 3 covers a product of consecutive whole numbers; counting arrangements with \\(n\\)! is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:d3-A",
        "description": "Chose \\(16\\) arrangements",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4 = 16\\), as if every place could use all \\(4\\) books, but a book that is already placed cannot be used again.",
        "remediation": "Each place has one fewer choice, so \\(4 × 3 × 2 × 1 = 24\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d3-B",
        "description": "Chose \\(10\\) arrangements",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to get \\(10\\) instead of multiplying, but the choices for the places multiply.",
        "remediation": "The right working is \\(4 × 3 × 2 × 1 = 24\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d3-D",
        "description": "Chose \\(12\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only \\(4 × 3 = 12\\) and stopped after two places, but all \\(4\\) places must be filled.",
        "remediation": "The right working is \\(12 × 2 × 1 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Each of \\(40\\) pupils plays chess, draughts, both or neither. How many pupils play both? Venn: only chess \\(14\\), both ☐, only draughts \\(9\\), neither \\(5\\)",
    "options": [
      {
        "text": "\\(12\\) pupils",
        "correct": true,
        "feedback": "Correct. The three known cells hold \\(14 + 9 + 5 = 28\\) pupils, so the overlap is \\(40 − 28 = 12\\) pupils."
      },
      {
        "text": "\\(23\\) pupils",
        "correct": false,
        "feedback": "Chose \\(23\\) pupils. Added the two 'only' cells, \\(14 + 9 = 23\\), and gave that sum as the overlap; the overlap is what is left of the \\(40\\) after every other cell, so it is \\(40 − 28 = 12\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-B"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": false,
        "feedback": "Chose \\(17\\) pupils. Subtracted only the two 'only' cells from the total, \\(40 − 14 − 9 = 17\\), and left the \\(5\\) 'neither' pupils in the count; they are outside the overlap as well, so \\(17 − 5 = 12\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-C"
      },
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Added the three known cells, \\(14 + 9 + 5 = 28\\), and stopped; those pupils are outside the overlap, so the overlap is \\(40 − 28 = 12\\) pupils.",
        "misconceptionId": "G8-OVERLAP:d4-D"
      }
    ],
    "backward": "Stage 9 Chapter 12, reading a Venn display; extended here beyond Stage 9 to find a missing region by counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d4-B",
        "description": "Chose \\(23\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two 'only' cells, \\(14 + 9 = 23\\), and gave that sum as the overlap; the overlap is what is left of the \\(40\\) after every other cell, so it is \\(40 − 28 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-C",
        "description": "Chose \\(17\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted only the two 'only' cells from the total, \\(40 − 14 − 9 = 17\\), and left the \\(5\\) 'neither' pupils in the count; they are outside the overlap as well, so \\(17 − 5 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d4-D",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the three known cells, \\(14 + 9 + 5 = 28\\), and stopped; those pupils are outside the overlap, so the overlap is \\(40 − 28 = 12\\) pupils.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "What is \\(7C5\\), the number of ways to choose \\(5\\) objects from \\(7\\) when the order does not matter?",
    "options": [
      {
        "text": "\\(2\\,520\\) selections",
        "correct": false,
        "feedback": "Chose \\(2\\,520\\) selections. Multiplied \\(7 × 6 × 5 × 4 × 3 = 2\\,520\\), which counts every order of the \\(5\\) objects as a different selection. That is \\(7P5\\), and the order does not matter here, so \\(7C5\\) is far smaller.",
        "misconceptionId": "G8-ORDERMATTERS:d5-A"
      },
      {
        "text": "\\(504\\) selections",
        "correct": false,
        "feedback": "Chose \\(504\\) selections. Divided \\(2\\,520 ÷ 5 = 504\\), dividing by \\(r\\) only. The \\(5\\) chosen objects can be put in order in \\(5\\)! = \\(120\\) ways, so \\(2\\,520 ÷ 120 = 21\\).",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(35\\) selections",
        "correct": false,
        "feedback": "Chose \\(35\\) selections. Multiplied \\(7 × 5 = 35\\), using the two numbers in the symbol without dividing out any orders. The count needs the \\(5\\) chosen objects' orders removed, and \\(7C5\\) equals \\(7C2\\) = \\(21\\).",
        "misconceptionId": "G8-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(21\\) selections",
        "correct": true,
        "feedback": "Correct. Choosing \\(5\\) to take is the same as choosing \\(2\\) to leave, so \\(7C5\\) equals \\(7C2\\), and \\(7 × 6 = 42\\), then \\(42 ÷ 2 = 21\\)."
      }
    ],
    "backward": "Stage 7 multiplication of integers gives the product; the selection count is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d5-A",
        "description": "Chose \\(2\\,520\\) selections",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(7 × 6 × 5 × 4 × 3 = 2\\,520\\), which counts every order of the \\(5\\) objects as a different selection.",
        "remediation": "That is \\(7P5\\), and the order does not matter here, so \\(7C5\\) is far smaller."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose \\(504\\) selections",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(2\\,520 ÷ 5 = 504\\), dividing by \\(r\\) only.",
        "remediation": "The \\(5\\) chosen objects can be put in order in \\(5\\)! = \\(120\\) ways, so \\(2\\,520 ÷ 120 = 21\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-C",
        "description": "Chose \\(35\\) selections",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7 × 5 = 35\\), using the two numbers in the symbol without dividing out any orders.",
        "remediation": "The count needs the \\(5\\) chosen objects' orders removed, and \\(7C5\\) equals \\(7C2\\) = \\(21\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The letters P, Q, R and S are each used once to make a \\(4\\)-letter word. How many words do NOT start with P?",
    "options": [
      {
        "text": "\\(24\\) words",
        "correct": false,
        "feedback": "Chose \\(24\\) words. Counted all the words, \\(4 × 3 × 2 × 1 = 24\\), and did not remove the words that start with P. Of these, \\(3 × 2 × 1 = 6\\) start with P, so \\(24\\) minus \\(6\\) is \\(18\\).",
        "misconceptionId": "G8-COUNT:d6-A"
      },
      {
        "text": "\\(18\\) words",
        "correct": true,
        "feedback": "Correct. All the words: \\(4 × 3 × 2 × 1 = 24\\). Words that start with P: \\(3 × 2 × 1 = 6\\). Words that do not start with P: \\(24\\) minus \\(6\\) is \\(18\\), so \\(18\\) words."
      },
      {
        "text": "\\(6\\) words",
        "correct": false,
        "feedback": "Chose \\(6\\) words. Counted the words that start with P, \\(3 × 2 × 1 = 6\\), which is the opposite of what is asked. Take them away from all \\(24\\) words: \\(24\\) minus \\(6\\) is \\(18\\).",
        "misconceptionId": "G8-COUNT:d6-C"
      },
      {
        "text": "\\(30\\) words",
        "correct": false,
        "feedback": "Chose \\(30\\) words. Added the words that start with P to the total, \\(24\\) plus \\(6\\) is \\(30\\), instead of taking them away. The right step is \\(24\\) minus \\(6\\) is \\(18\\).",
        "misconceptionId": "G8-PROBTOTAL:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d6-A",
        "description": "Chose \\(24\\) words",
        "rootCause": "Counting Off-By-One — Counted all the words, \\(4 × 3 × 2 × 1 = 24\\), and did not remove the words that start with P.",
        "remediation": "Of these, \\(3 × 2 × 1 = 6\\) start with P, so \\(24\\) minus \\(6\\) is \\(18\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d6-C",
        "description": "Chose \\(6\\) words",
        "rootCause": "Counting Off-By-One — Counted the words that start with P, \\(3 × 2 × 1 = 6\\), which is the opposite of what is asked.",
        "remediation": "Take them away from all \\(24\\) words: \\(24\\) minus \\(6\\) is \\(18\\)."
      },
      {
        "misconceptionId": "G8-PROBTOTAL:d6-D",
        "description": "Chose \\(30\\) words",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the words that start with P to the total, \\(24\\) plus \\(6\\) is \\(30\\), instead of taking them away.",
        "remediation": "The right step is \\(24\\) minus \\(6\\) is \\(18\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "Using the digits \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\), with a digit allowed to repeat, how many \\(3\\)-digit numbers can be made? The first digit is not \\(0\\).",
    "options": [
      {
        "text": "\\(100\\) numbers",
        "correct": true,
        "feedback": "Correct. The first digit has \\(4\\) choices (\\(1\\), \\(2\\), \\(3\\) or \\(4\\)), and each of the other two digits has \\(5\\), so \\(4 × 5 × 5 = 100\\)."
      },
      {
        "text": "\\(20\\) numbers",
        "correct": false,
        "feedback": "Chose \\(20\\) numbers. Multiplied only the first two stages, \\(4 × 5 = 20\\), and forgot the third digit. All three places count, so \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(125\\) numbers",
        "correct": false,
        "feedback": "Chose \\(125\\) numbers. Gave the first digit all \\(5\\) choices, \\(5 × 5 × 5 = 125\\), which lets the number start with \\(0\\). The first digit has only \\(4\\) choices, so \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G8-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(14\\) numbers",
        "correct": false,
        "feedback": "Chose \\(14\\) numbers. Added \\(4 + 5 + 5\\), which is \\(14\\), instead of multiplying the three stages. The stages multiply, so \\(4 × 5 × 5 = 100\\).",
        "misconceptionId": "G8-OPSWAP:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d7-B",
        "description": "Chose \\(20\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first two stages, \\(4 × 5 = 20\\), and forgot the third digit.",
        "remediation": "All three places count, so \\(4 × 5 × 5 = 100\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d7-C",
        "description": "Chose \\(125\\) numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the first digit all \\(5\\) choices, \\(5 × 5 × 5 = 125\\), which lets the number start with \\(0\\).",
        "remediation": "The first digit has only \\(4\\) choices, so \\(4 × 5 × 5 = 100\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d7-D",
        "description": "Chose \\(14\\) numbers",
        "rootCause": "Wrong Operation Substituted — Added \\(4 + 5 + 5\\), which is \\(14\\), instead of multiplying the three stages.",
        "remediation": "The stages multiply, so \\(4 × 5 × 5 = 100\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A flag design has a left stripe and a right stripe, each red, blue, green or white, repeats allowed. How many designs have at least one red stripe?",
    "options": [
      {
        "text": "\\(8\\) designs",
        "correct": false,
        "feedback": "Chose \\(8\\) designs. Added the designs with a red first stripe, \\(4\\), to the designs with a red second stripe, \\(4\\), so \\(4 + 4\\), which is \\(8\\), and the red-red design is counted twice. All minus none avoids this: \\(16 − 9\\), which is \\(7\\).",
        "misconceptionId": "G8-ORDERMATTERS:d8-A"
      },
      {
        "text": "\\(9\\) designs",
        "correct": false,
        "feedback": "Chose \\(9\\) designs. Found the designs with no red stripe, \\(3 × 3 = 9\\), and stopped there. Those are the designs to remove from all \\(16\\), so \\(16 − 9\\), which is \\(7\\).",
        "misconceptionId": "G8-COMPLEMENT:d8-B"
      },
      {
        "text": "\\(7\\) designs",
        "correct": true,
        "feedback": "Correct. All designs number \\(4 × 4 = 16\\) and the designs with no red stripe number \\(3 × 3 = 9\\), so at least one red stripe gives \\(16 − 9\\), which is \\(7\\)."
      },
      {
        "text": "\\(15\\) designs",
        "correct": false,
        "feedback": "Chose \\(15\\) designs. Subtracted \\(1\\) from all \\(16\\) designs, \\(16 − 1\\), which is \\(15\\), as if only one design had no red stripe. In fact \\(3 × 3 = 9\\) designs have none, so \\(16 − 9\\), which is \\(7\\).",
        "misconceptionId": "G8-COMPLEMENT:d8-D"
      }
    ],
    "backward": "Stage 9 Chapter 12 covers 'not' as an outcome; counting the not-case is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d8-A",
        "description": "Chose \\(8\\) designs",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the designs with a red first stripe, \\(4\\), to the designs with a red second stripe, \\(4\\), so \\(4 + 4\\), which is \\(8\\), and the red-red design is counted twice.",
        "remediation": "All minus none avoids this: \\(16 − 9\\), which is \\(7\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d8-B",
        "description": "Chose \\(9\\) designs",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Found the designs with no red stripe, \\(3 × 3 = 9\\), and stopped there.",
        "remediation": "Those are the designs to remove from all \\(16\\), so \\(16 − 9\\), which is \\(7\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d8-D",
        "description": "Chose \\(15\\) designs",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Subtracted \\(1\\) from all \\(16\\) designs, \\(16 − 1\\), which is \\(15\\), as if only one design had no red stripe.",
        "remediation": "In fact \\(3 × 3 = 9\\) designs have none, so \\(16 − 9\\), which is \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "Two of \\(5\\) different cards are laid in a row, and the order matters. How many sequences are there? This is \\(5P2\\).",
    "options": [
      {
        "text": "\\(10\\) sequences",
        "correct": false,
        "feedback": "Chose \\(10\\) sequences. Multiplied \\(5 × 2 = 10\\), the number of cards times the number of places, but after the first card is laid only \\(4\\) cards are left for the second place. The right working is \\(5 × 4 = 20\\).",
        "misconceptionId": "G8-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(25\\) sequences",
        "correct": false,
        "feedback": "Chose \\(25\\) sequences. Multiplied \\(5 × 5 = 25\\), as if the first card went back before the second was chosen, but a card already laid cannot be used again. The right working is \\(5 × 4 = 20\\).",
        "misconceptionId": "G8-REPEATRULE:d9-B"
      },
      {
        "text": "\\(20\\) sequences",
        "correct": true,
        "feedback": "Correct. The first place has \\(5\\) cards to choose from and the second place has \\(4\\), so \\(5 × 4 = 20\\), which is \\(5P2\\), and gives \\(20\\) sequences."
      },
      {
        "text": "\\(60\\) sequences",
        "correct": false,
        "feedback": "Chose \\(60\\) sequences. Multiplied three terms, \\(5 × 4 × 3 = 60\\), but only \\(2\\) places are filled, so the product stops after two terms. The right working is \\(5 × 4 = 20\\).",
        "misconceptionId": "G8-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Grade \\(6\\) Chapter 3 covers a product of consecutive whole numbers; nPr as a count of ordered choices is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d9-A",
        "description": "Chose \\(10\\) sequences",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 2 = 10\\), the number of cards times the number of places, but after the first card is laid only \\(4\\) cards are left for the second place.",
        "remediation": "The right working is \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d9-B",
        "description": "Chose \\(25\\) sequences",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(5 × 5 = 25\\), as if the first card went back before the second was chosen, but a card already laid cannot be used again.",
        "remediation": "The right working is \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d9-D",
        "description": "Chose \\(60\\) sequences",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied three terms, \\(5 × 4 × 3 = 60\\), but only \\(2\\) places are filled, so the product stops after two terms.",
        "remediation": "The right working is \\(5 × 4 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "\\(23\\) cards are put into \\(4\\) envelopes. Some envelope must hold at least how many cards?",
    "options": [
      {
        "text": "\\(5\\) cards",
        "correct": false,
        "feedback": "Chose \\(5\\) cards. Divided \\(23\\) by \\(4\\) and rounded down, since \\(4 × 5 + 3 = 23\\); the \\(3\\) cards left over must go into some envelope, so one envelope holds at least \\(5 + 1 = 6\\) cards.",
        "misconceptionId": "G8-ATLEAST:d10-A"
      },
      {
        "text": "\\(3\\) cards",
        "correct": false,
        "feedback": "Chose \\(3\\) cards. Took the remainder \\(3\\) as the share; every envelope already holds \\(5\\) cards in the even sharing, so some envelope must hold \\(5 + 1 = 6\\) cards.",
        "misconceptionId": "G8-PARITY:d10-B"
      },
      {
        "text": "\\(8\\) cards",
        "correct": false,
        "feedback": "Chose \\(8\\) cards. Added the quotient and the remainder, \\(5 + 3 = 8\\), as if all \\(3\\) left-over cards went into one envelope; they can go into \\(3\\) different envelopes, so only \\(5 + 1 = 6\\) is forced.",
        "misconceptionId": "G8-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(6\\) cards",
        "correct": true,
        "feedback": "Correct. Sharing as evenly as possible gives \\(4 × 5 + 3 = 23\\), so every envelope can hold \\(5\\) cards, but the \\(3\\) cards left over must go somewhere, and some envelope holds \\(5 + 1 = 6\\) cards."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ATLEAST:d10-A",
        "description": "Chose \\(5\\) cards",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Divided \\(23\\) by \\(4\\) and rounded down, since \\(4 × 5 + 3 = 23\\); the \\(3\\) cards left over must go into some envelope, so one envelope holds at least \\(5 + 1 = 6\\) cards.",
        "remediation": "At least n means n or more; at most n means n or fewer; exactly n means n only. Fewer of one kind leaves more of the other."
      },
      {
        "misconceptionId": "G8-PARITY:d10-B",
        "description": "Chose \\(3\\) cards",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took the remainder \\(3\\) as the share; every envelope already holds \\(5\\) cards in the even sharing, so some envelope must hold \\(5 + 1 = 6\\) cards.",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d10-C",
        "description": "Chose \\(8\\) cards",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the quotient and the remainder, \\(5 + 3 = 8\\), as if all \\(3\\) left-over cards went into one envelope; they can go into \\(3\\) different envelopes, so only \\(5 + 1 = 6\\) is forced.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Five people each shake hands once with every other person. How many handshakes are there in all?",
    "options": [
      {
        "text": "\\(20\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(20\\) handshakes. Multiplied \\(5 × 4 = 20\\), counting each handshake once from each of its two people. A handshake between two people is one handshake, so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G8-COUNT:d11-A"
      },
      {
        "text": "\\(10\\) handshakes",
        "correct": true,
        "feedback": "Correct. Each of the \\(5\\) people shakes \\(4\\) hands, \\(5 × 4 = 20\\), and every handshake is counted twice, so \\(20 ÷ 2 = 10\\)."
      },
      {
        "text": "\\(25\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(25\\) handshakes. Multiplied \\(5 × 5 = 25\\), letting each person shake their own hand as well. Each person shakes \\(4\\) hands, and \\(5 × 4 = 20\\) counts every handshake twice, so \\(20 ÷ 2 = 10\\).",
        "misconceptionId": "G8-DOUBLE:d11-C"
      },
      {
        "text": "\\(15\\) handshakes",
        "correct": false,
        "feedback": "Chose \\(15\\) handshakes. Added \\(5\\), \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to reach \\(15\\), which gives the first person \\(5\\) handshakes when there are only \\(4\\) other people. The run starts at \\(4\\), so adding \\(4\\), \\(3\\), \\(2\\) and \\(1\\) gives \\(10\\).",
        "misconceptionId": "G8-INCOMPLETE:d11-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d11-A",
        "description": "Chose \\(20\\) handshakes",
        "rootCause": "Counting Off-By-One — Multiplied \\(5 × 4 = 20\\), counting each handshake once from each of its two people.",
        "remediation": "A handshake between two people is one handshake, so \\(20 ÷ 2 = 10\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d11-C",
        "description": "Chose \\(25\\) handshakes",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(5 × 5 = 25\\), letting each person shake their own hand as well.",
        "remediation": "Each person shakes \\(4\\) hands, and \\(5 × 4 = 20\\) counts every handshake twice, so \\(20 ÷ 2 = 10\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-D",
        "description": "Chose \\(15\\) handshakes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(5\\), \\(4\\), \\(3\\), \\(2\\) and \\(1\\) to reach \\(15\\), which gives the first person \\(5\\) handshakes when there are only \\(4\\) other people.",
        "remediation": "The run starts at \\(4\\), so adding \\(4\\), \\(3\\), \\(2\\) and \\(1\\) gives \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A panel of \\(3\\) is chosen from \\(4\\) men and \\(3\\) women. It must have at least \\(2\\) women. How many panels are possible?",
    "options": [
      {
        "text": "\\(13\\) panels",
        "correct": true,
        "feedback": "Correct. Exactly \\(2\\) women: \\(3C2\\) = \\(3\\) ways and \\(4C1\\) = \\(4\\) ways, so \\(3 × 4 = 12\\) panels. All \\(3\\) women: \\(3C3\\) = \\(1\\) panel. The cases are separate, so add them: \\(12\\) plus \\(1\\) is \\(13\\), so \\(13\\) panels."
      },
      {
        "text": "\\(15\\) panels",
        "correct": false,
        "feedback": "Chose \\(15\\) panels. Chose \\(2\\) women in \\(3C2\\) = \\(3\\) ways and then any of the other \\(5\\) people, \\(3 × 5 = 15\\), which counts the panel of \\(3\\) women three times. Separate cases give \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-COUNT:d12-B"
      },
      {
        "text": "\\(8\\) panels",
        "correct": false,
        "feedback": "Chose \\(8\\) panels. Added the choices inside the cases instead of multiplying them, \\(3\\) plus \\(4\\) plus \\(1\\) is \\(8\\). Choices made together multiply: \\(3 × 4 = 12\\), and then \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-OPSWAP:d12-C"
      },
      {
        "text": "\\(12\\) panels",
        "correct": false,
        "feedback": "Chose \\(12\\) panels. Counted only the panels with exactly \\(2\\) women, \\(3C2\\) = \\(3\\) and \\(4C1\\) = \\(4\\), so \\(3 × 4 = 12\\), and left out the panel of \\(3\\) women. Add that case: \\(12\\) plus \\(1\\) is \\(13\\).",
        "misconceptionId": "G8-ATLEAST:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d12-B",
        "description": "Chose \\(15\\) panels",
        "rootCause": "Counting Off-By-One — Chose \\(2\\) women in \\(3C2\\) = \\(3\\) ways and then any of the other \\(5\\) people, \\(3 × 5 = 15\\), which counts the panel of \\(3\\) women three times.",
        "remediation": "Separate cases give \\(12\\) plus \\(1\\) is \\(13\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:d12-C",
        "description": "Chose \\(8\\) panels",
        "rootCause": "Wrong Operation Substituted — Added the choices inside the cases instead of multiplying them, \\(3\\) plus \\(4\\) plus \\(1\\) is \\(8\\).",
        "remediation": "Choices made together multiply: \\(3 × 4 = 12\\), and then \\(12\\) plus \\(1\\) is \\(13\\)."
      },
      {
        "misconceptionId": "G8-ATLEAST:d12-D",
        "description": "Chose \\(12\\) panels",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Counted only the panels with exactly \\(2\\) women, \\(3C2\\) = \\(3\\) and \\(4C1\\) = \\(4\\), so \\(3 × 4 = 12\\), and left out the panel of \\(3\\) women.",
        "remediation": "Add that case: \\(12\\) plus \\(1\\) is \\(13\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A snack is one of \\(3\\) fruits (letters) with one of \\(5\\) drinks (numbers). The list should show every snack. How many combinations are missing from it? List: A1, A2, A3, A4, A5, B1, B3, B4, C1, C2, C5",
    "options": [
      {
        "text": "\\(3\\) combinations",
        "correct": false,
        "feedback": "Chose \\(3\\) combinations. Counted the list as \\(12\\) entries by counting one entry twice, so \\(15 − 12\\), which is \\(3\\). The list has \\(11\\) entries, so \\(4\\) are missing \\((15 − 11)\\).",
        "misconceptionId": "G8-COUNT:d13-A"
      },
      {
        "text": "\\(15\\) combinations",
        "correct": false,
        "feedback": "Chose \\(15\\) combinations. Gave the total, \\(3 × 5 = 15\\), as the answer and did not take away the \\(11\\) entries already in the list. The missing count is \\(15 − 11\\), which is \\(4\\).",
        "misconceptionId": "G8-COMPLEMENT:d13-B"
      },
      {
        "text": "\\(11\\) combinations",
        "correct": false,
        "feedback": "Chose \\(11\\) combinations. Counted the entries in the list, \\(11\\), and gave that as the count of missing ones. The list has \\(11\\) of the \\(15\\) snacks, so \\(4\\) are missing \\((15 − 11)\\).",
        "misconceptionId": "G8-COUNT:d13-C"
      },
      {
        "text": "\\(4\\) combinations",
        "correct": true,
        "feedback": "Correct. There are \\(3 × 5 = 15\\) snacks, and the list has \\(11\\) entries, so \\(15 − 11\\), which is \\(4\\). The missing ones are B2, B5, C3 and C4."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d13-A",
        "description": "Chose \\(3\\) combinations",
        "rootCause": "Counting Off-By-One — Counted the list as \\(12\\) entries by counting one entry twice, so \\(15 − 12\\), which is \\(3\\).",
        "remediation": "The list has \\(11\\) entries, so \\(4\\) are missing \\((15 − 11)\\)."
      },
      {
        "misconceptionId": "G8-COMPLEMENT:d13-B",
        "description": "Chose \\(15\\) combinations",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Gave the total, \\(3 × 5 = 15\\), as the answer and did not take away the \\(11\\) entries already in the list.",
        "remediation": "The missing count is \\(15 − 11\\), which is \\(4\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d13-C",
        "description": "Chose \\(11\\) combinations",
        "rootCause": "Counting Off-By-One — Counted the entries in the list, \\(11\\), and gave that as the count of missing ones.",
        "remediation": "The list has \\(11\\) of the \\(15\\) snacks, so \\(4\\) are missing \\((15 − 11)\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A schedule gives each of \\(3\\) days one of \\(6\\) activities, and an activity may repeat. How many schedules do NOT use the same activity on all \\(3\\) days?",
    "options": [
      {
        "text": "\\(6\\) schedules",
        "correct": false,
        "feedback": "Chose \\(6\\) schedules. Counted the schedules that use one activity on all three days, which is the opposite of what is asked. Those \\(6\\) are removed from the total, so \\(216 − 6\\), which is \\(210\\).",
        "misconceptionId": "G8-COUNT:d14-A"
      },
      {
        "text": "\\(210\\) schedules",
        "correct": true,
        "feedback": "Correct. All schedules number \\(6 × 6 × 6 = 216\\) and the schedules with the same activity every day number \\(6\\), so \\(216 − 6\\), which is \\(210\\)."
      },
      {
        "text": "\\(216\\) schedules",
        "correct": false,
        "feedback": "Chose \\(216\\) schedules. Multiplied \\(6 × 6 × 6 = 216\\) for all schedules and removed nothing. The \\(6\\) schedules with one activity on every day must be taken away, so \\(216 − 6\\), which is \\(210\\).",
        "misconceptionId": "G8-OTHER:d14-C"
      },
      {
        "text": "\\(120\\) schedules",
        "correct": false,
        "feedback": "Chose \\(120\\) schedules. Multiplied \\(6 × 5 × 4 = 120\\), which counts only schedules whose three activities are all different. A schedule with just two days alike also qualifies, so \\(216 − 6\\), which is \\(210\\).",
        "misconceptionId": "G8-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Stage 9 Chapter 12 covers 'not' as an outcome; counting the not-case is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:d14-A",
        "description": "Chose \\(6\\) schedules",
        "rootCause": "Counting Off-By-One — Counted the schedules that use one activity on all three days, which is the opposite of what is asked.",
        "remediation": "Those \\(6\\) are removed from the total, so \\(216 − 6\\), which is \\(210\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d14-C",
        "description": "Chose \\(216\\) schedules",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(6 × 6 × 6 = 216\\) for all schedules and removed nothing.",
        "remediation": "The \\(6\\) schedules with one activity on every day must be taken away, so \\(216 − 6\\), which is \\(210\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d14-D",
        "description": "Chose \\(120\\) schedules",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6 × 5 × 4 = 120\\), which counts only schedules whose three activities are all different.",
        "remediation": "A schedule with just two days alike also qualifies, so \\(216 − 6\\), which is \\(210\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(7\\) different flags hang in a row. The red flag must be first and the blue flag must be last. How many line-ups are there?",
    "options": [
      {
        "text": "\\(120\\) line-ups",
        "correct": true,
        "feedback": "Correct. The red and blue flags are fixed, so \\(5\\) flags are arranged freely: \\(5 × 4 × 3 × 2 × 1 = 120\\), which gives \\(120\\) line-ups."
      },
      {
        "text": "\\(240\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(240\\) line-ups. Multiplied \\(5\\)! = \\(120\\) by \\(2\\), as if the red and blue flags could swap ends, but red is first and blue is last, so there is only one way to place them. The right count is \\(120\\).",
        "misconceptionId": "G8-SWAP:d15-B"
      },
      {
        "text": "\\(720\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(720\\) line-ups. Fixed only the red flag and arranged the other \\(6\\) flags, which gives \\(6\\)! = \\(720\\), but the blue flag is fixed too, so only \\(5\\) flags are free.",
        "misconceptionId": "G8-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(5\\,038\\) line-ups",
        "correct": false,
        "feedback": "Chose \\(5\\,038\\) line-ups. Took all \\(7\\)! = \\(5\\,040\\) line-ups and subtracted \\(2\\) for the two fixed flags, which gives \\(5\\,038\\), but fixing flags does not subtract \\(2\\). It removes both flags from the arranging, leaving \\(5\\) flags to arrange.",
        "misconceptionId": "G8-OVERLAP:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d15-B",
        "description": "Chose \\(240\\) line-ups",
        "rootCause": "Values Swapped (Order Confused) — Multiplied \\(5\\)! = \\(120\\) by \\(2\\), as if the red and blue flags could swap ends, but red is first and blue is last, so there is only one way to place them.",
        "remediation": "The right count is \\(120\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d15-C",
        "description": "Chose \\(720\\) line-ups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Fixed only the red flag and arranged the other \\(6\\) flags, which gives \\(6\\)! = \\(720\\), but the blue flag is fixed too, so only \\(5\\) flags are free.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-OVERLAP:d15-D",
        "description": "Chose \\(5\\,038\\) line-ups",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took all \\(7\\)! = \\(5\\,040\\) line-ups and subtracted \\(2\\) for the two fixed flags, which gives \\(5\\,038\\), but fixing flags does not subtract \\(2\\).",
        "remediation": "It removes both flags from the arranging, leaving \\(5\\) flags to arrange."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "How many whole numbers from \\(1\\) to \\(36\\) are multiples of \\(4\\), of \\(6\\), or of both?",
    "options": [
      {
        "text": "\\(15\\) multiples",
        "correct": false,
        "feedback": "Chose \\(15\\) multiples. Added the multiples of \\(4\\) and of \\(6\\), \\(9 + 6 = 15\\), and counted the multiples of both twice; there are \\(3\\) of them, since \\(12 × 3 = 36\\), so \\(15 − 3 = 12\\) multiples.",
        "misconceptionId": "G8-OVERLAP:d16-A"
      },
      {
        "text": "\\(14\\) multiples",
        "correct": false,
        "feedback": "Chose \\(14\\) multiples. Multiplied \\(4 × 6 = 24\\) to find the numbers that are multiples of both and took the single multiple of \\(24\\) as the overlap, \\(9 + 6 − 1 = 14\\); the numbers divisible by both are the multiples of \\(12\\), which number \\(3\\), so \\(9 + 6 − 3 = 12\\).",
        "misconceptionId": "G8-OVERLAP:d16-B"
      },
      {
        "text": "\\(12\\) multiples",
        "correct": true,
        "feedback": "Correct. Multiples of \\(4\\): \\(4 × 9 = 36\\), so \\(9\\). Multiples of \\(6\\): \\(6 × 6 = 36\\), so \\(6\\). Multiples of both are the multiples of \\(12\\): \\(12 × 3 = 36\\), so \\(3\\). They are in both lists, so \\(9 + 6 − 3 = 12\\) multiples."
      },
      {
        "text": "\\(9\\) multiples",
        "correct": false,
        "feedback": "Chose \\(9\\) multiples. Subtracted the overlap twice, \\(9 + 6 − 3 − 3 = 9\\), after removing it once already; the multiples of both are taken away only once, so \\(9 + 6 − 3 = 12\\) multiples.",
        "misconceptionId": "G8-OVERLAP:d16-D"
      }
    ],
    "backward": "Chapter N1, multiples and divisibility; extended here beyond Stage 9 to count multiples of two numbers without counting one twice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OVERLAP:d16-A",
        "description": "Chose \\(15\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the multiples of \\(4\\) and of \\(6\\), \\(9 + 6 = 15\\), and counted the multiples of both twice; there are \\(3\\) of them, since \\(12 × 3 = 36\\), so \\(15 − 3 = 12\\) multiples.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d16-B",
        "description": "Chose \\(14\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(4 × 6 = 24\\) to find the numbers that are multiples of both and took the single multiple of \\(24\\) as the overlap, \\(9 + 6 − 1 = 14\\); the numbers divisible by both are the multiples of \\(12\\), which number \\(3\\), so \\(9 + 6 − 3 = 12\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G8-OVERLAP:d16-D",
        "description": "Chose \\(9\\) multiples",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Subtracted the overlap twice, \\(9 + 6 − 3 − 3 = 9\\), after removing it once already; the multiples of both are taken away only once, so \\(9 + 6 − 3 = 12\\) multiples.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Row \\(6\\) of Pascal's triangle is \\(1\\), \\(6\\), \\(15\\), \\(20\\), \\(15\\), \\(6\\), \\(1\\) and starts with choosing \\(0\\) objects. In how many ways can \\(3\\) of \\(6\\) objects be chosen?",
    "options": [
      {
        "text": "\\(120\\) selections",
        "correct": false,
        "feedback": "Chose \\(120\\) selections. Multiplied \\(6 × 5 × 4 = 120\\) and ignored the row, which counts every order of the \\(3\\) objects. The row already lists selections where order does not matter, so the entry is read off instead.",
        "misconceptionId": "G8-CONDITION:d17-A"
      },
      {
        "text": "\\(15\\) selections",
        "correct": false,
        "feedback": "Chose \\(15\\) selections. Counted along the row one place too few, landing on the entry for choosing \\(2\\). The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\) and \\(3\\) are \\(1\\), \\(6\\), \\(15\\) and \\(20\\).",
        "misconceptionId": "G8-COUNT:d17-B"
      },
      {
        "text": "\\(9\\) selections",
        "correct": false,
        "feedback": "Chose \\(9\\) selections. Added \\(6 + 3\\) gives \\(9\\), which uses the two numbers in the question and never reads the row. The row gives the answer directly, and choosing \\(3\\) is its fourth entry.",
        "misconceptionId": "G8-OTHER:d17-C"
      },
      {
        "text": "\\(20\\) selections",
        "correct": true,
        "feedback": "Correct. The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\) and \\(3\\) are \\(1\\), \\(6\\), \\(15\\) and \\(20\\), and \\(3\\) of \\(6\\) can be chosen in \\(20\\) ways."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:d17-A",
        "description": "Chose \\(120\\) selections",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(6 × 5 × 4 = 120\\) and ignored the row, which counts every order of the \\(3\\) objects.",
        "remediation": "The row already lists selections where order does not matter, so the entry is read off instead."
      },
      {
        "misconceptionId": "G8-COUNT:d17-B",
        "description": "Chose \\(15\\) selections",
        "rootCause": "Counting Off-By-One — Counted along the row one place too few, landing on the entry for choosing \\(2\\).",
        "remediation": "The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\) and \\(3\\) are \\(1\\), \\(6\\), \\(15\\) and \\(20\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d17-C",
        "description": "Chose \\(9\\) selections",
        "rootCause": "Not Yet Grouped (Grade 8) — Added \\(6 + 3\\) gives \\(9\\), which uses the two numbers in the question and never reads the row.",
        "remediation": "The row gives the answer directly, and choosing \\(3\\) is its fourth entry."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Using the digits \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\) with no digit repeated, how many \\(3\\)-digit numbers are even?",
    "options": [
      {
        "text": "\\(12\\) integers",
        "correct": false,
        "feedback": "Chose \\(12\\) integers. Counted the first two places, \\(4 × 3 = 12\\), and forgot to multiply by the \\(2\\) choices for the last digit. The count is \\(2 × 4 × 3 = 24\\).",
        "misconceptionId": "G8-PRODRULE:d18-A"
      },
      {
        "text": "\\(60\\) integers",
        "correct": false,
        "feedback": "Chose \\(60\\) integers. Counted every \\(3\\)-digit number, \\(5 × 4 × 3 = 60\\), and ignored the even condition. Only numbers ending in \\(2\\) or \\(4\\) are even.",
        "misconceptionId": "G8-CONDITION:d18-B"
      },
      {
        "text": "\\(24\\) integers",
        "correct": true,
        "feedback": "Correct. An even number ends in \\(2\\) or \\(4\\), so the last digit has \\(2\\) choices. The other two places use the \\(4\\) remaining digits: \\(4 × 3 = 12\\). Then \\(2 × 12 = 24\\), so \\(24\\) integers."
      },
      {
        "text": "\\(40\\) integers",
        "correct": false,
        "feedback": "Chose \\(40\\) integers. Filled the first two places before the last, \\(5 × 4 = 20\\), and then took \\(2\\) choices for the last digit, \\(20 × 2 = 40\\). But the last digit may already be used, so there are fewer than \\(20\\) ways. Fix the last digit first: \\(2 × 4 × 3 = 24\\).",
        "misconceptionId": "G8-OTHER:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRODRULE:d18-A",
        "description": "Chose \\(12\\) integers",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Counted the first two places, \\(4 × 3 = 12\\), and forgot to multiply by the \\(2\\) choices for the last digit.",
        "remediation": "The count is \\(2 × 4 × 3 = 24\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d18-B",
        "description": "Chose \\(60\\) integers",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every \\(3\\)-digit number, \\(5 × 4 × 3 = 60\\), and ignored the even condition.",
        "remediation": "Only numbers ending in \\(2\\) or \\(4\\) are even."
      },
      {
        "misconceptionId": "G8-OTHER:d18-D",
        "description": "Chose \\(40\\) integers",
        "rootCause": "Not Yet Grouped (Grade 8) — Filled the first two places before the last, \\(5 × 4 = 20\\), and then took \\(2\\) choices for the last digit, \\(20 × 2 = 40\\).",
        "remediation": "But the last digit may already be used, so there are fewer than \\(20\\) ways. Fix the last digit first: \\(2 × 4 × 3 = 24\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A meal is one sandwich, one fruit, one drink and one snack. There are \\(3\\) sandwiches, \\(4\\) fruits, \\(2\\) drinks and \\(5\\) snacks. How many different meals are possible?",
    "options": [
      {
        "text": "\\(14\\) meals",
        "correct": false,
        "feedback": "Chose \\(14\\) meals. Added \\(3 + 4 + 2 + 5\\), which is \\(14\\), instead of multiplying the four stages. The stages multiply, so \\(3 × 4 × 2 × 5 = 120\\).",
        "misconceptionId": "G8-OPSWAP:d19-A"
      },
      {
        "text": "\\(120\\) meals",
        "correct": true,
        "feedback": "Correct. The four stages multiply: \\(3 × 4 = 12\\), then \\(12 × 2 = 24\\), then \\(24 × 5 = 120\\)."
      },
      {
        "text": "\\(240\\) meals",
        "correct": false,
        "feedback": "Chose \\(240\\) meals. Multiplied \\(3 × 4 × 2 × 2 × 5 = 240\\), which counts the drinks as a stage twice. Each stage is used once, so \\(3 × 4 × 2 × 5 = 120\\).",
        "misconceptionId": "G8-OVERLAP:d19-C"
      },
      {
        "text": "\\(60\\) meals",
        "correct": false,
        "feedback": "Chose \\(60\\) meals. Multiplied \\(3 × 4 × 5 = 60\\) and left out the drink stage. All four stages count, so \\(3 × 4 × 2 × 5 = 120\\).",
        "misconceptionId": "G8-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:d19-A",
        "description": "Chose \\(14\\) meals",
        "rootCause": "Wrong Operation Substituted — Added \\(3 + 4 + 2 + 5\\), which is \\(14\\), instead of multiplying the four stages.",
        "remediation": "The stages multiply, so \\(3 × 4 × 2 × 5 = 120\\)."
      },
      {
        "misconceptionId": "G8-OVERLAP:d19-C",
        "description": "Chose \\(240\\) meals",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Multiplied \\(3 × 4 × 2 × 2 × 5 = 240\\), which counts the drinks as a stage twice.",
        "remediation": "Each stage is used once, so \\(3 × 4 × 2 × 5 = 120\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d19-D",
        "description": "Chose \\(60\\) meals",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 4 × 5 = 60\\) and left out the drink stage.",
        "remediation": "All four stages count, so \\(3 × 4 × 2 × 5 = 120\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A lunch plan is a soup and a sandwich, or a salad alone. There are \\(3\\) soups, \\(4\\) sandwiches and \\(5\\) salads. How many plans are there?",
    "options": [
      {
        "text": "\\(17\\) plans",
        "correct": true,
        "feedback": "Correct. Soup and sandwich plans number \\(3 × 4 = 12\\), salad plans number \\(5\\), and no plan is in both kinds, so \\(12 + 5\\), which is \\(17\\)."
      },
      {
        "text": "\\(35\\) plans",
        "correct": false,
        "feedback": "Chose \\(35\\) plans. Swapped the two operations: added \\(3 + 4\\), which is \\(7\\), for the soup and sandwich, then multiplied \\(7 × 5 = 35\\) with the salads. A soup and a sandwich are chosen together, \\(3 × 4 = 12\\), and the salads are a separate kind, so \\(12 + 5\\), which is \\(17\\).",
        "misconceptionId": "G8-SWAP:d20-B"
      },
      {
        "text": "\\(12\\) plans",
        "correct": false,
        "feedback": "Chose \\(12\\) plans. Multiplied \\(3 × 4 = 12\\) for the soup and sandwich plans and left out the salad plans. The salads add \\(5\\) more, so \\(12 + 5\\), which is \\(17\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(60\\) plans",
        "correct": false,
        "feedback": "Chose \\(60\\) plans. Multiplied all three numbers, \\(3 × 4 × 5 = 60\\), as though every plan used a soup, a sandwich and a salad. The two kinds of plan are separate, with \\(3 × 4 = 12\\) and \\(5\\), so \\(12 + 5\\), which is \\(17\\).",
        "misconceptionId": "G8-OTHER:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SWAP:d20-B",
        "description": "Chose \\(35\\) plans",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two operations: added \\(3 + 4\\), which is \\(7\\), for the soup and sandwich, then multiplied \\(7 × 5 = 35\\) with the salads.",
        "remediation": "A soup and a sandwich are chosen together, \\(3 × 4 = 12\\), and the salads are a separate kind, so \\(12 + 5\\), which is \\(17\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d20-C",
        "description": "Chose \\(12\\) plans",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3 × 4 = 12\\) for the soup and sandwich plans and left out the salad plans.",
        "remediation": "The salads add \\(5\\) more, so \\(12 + 5\\), which is \\(17\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d20-D",
        "description": "Chose \\(60\\) plans",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied all three numbers, \\(3 × 4 × 5 = 60\\), as though every plan used a soup, a sandwich and a salad.",
        "remediation": "The two kinds of plan are separate, with \\(3 × 4 = 12\\) and \\(5\\), so \\(12 + 5\\), which is \\(17\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(4\\) friends sit in a row, and two of them, Ana and Raj, must sit next to each other. How many seatings are there?",
    "options": [
      {
        "text": "\\(6\\) seatings",
        "correct": false,
        "feedback": "Chose \\(6\\) seatings. Glued Ana and Raj into one block and arranged \\(3\\) objects, \\(3 × 2 × 1 = 6\\), but forgot that the two inside the block can swap places. The count must be multiplied by \\(2\\).",
        "misconceptionId": "G8-ORDERMATTERS:d21-A"
      },
      {
        "text": "\\(24\\) seatings",
        "correct": false,
        "feedback": "Chose \\(24\\) seatings. Arranged all \\(4\\) friends freely, \\(4 × 3 × 2 × 1 = 24\\), and ignored the rule that Ana and Raj must sit next to each other.",
        "misconceptionId": "G8-CONDITION:d21-B"
      },
      {
        "text": "\\(12\\) seatings",
        "correct": true,
        "feedback": "Correct. Glue Ana and Raj into one block. The block and the \\(2\\) other friends make \\(3\\) objects, which can be arranged in \\(3 × 2 × 1 = 6\\) ways. Inside the block Ana and Raj can swap in \\(2\\) ways, so \\(6 × 2 = 12\\), which gives \\(12\\) seatings."
      },
      {
        "text": "\\(48\\) seatings",
        "correct": false,
        "feedback": "Chose \\(48\\) seatings. Arranged all \\(4\\) friends as separate objects, \\(4 × 3 × 2 × 1 = 24\\), and then doubled it for the swap. But the pair is one block, so only \\(3\\) objects are arranged: \\(3 × 2 × 1 = 6\\), and \\(6 × 2 = 12\\).",
        "misconceptionId": "G8-SWAP:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDERMATTERS:d21-A",
        "description": "Chose \\(6\\) seatings",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Glued Ana and Raj into one block and arranged \\(3\\) objects, \\(3 × 2 × 1 = 6\\), but forgot that the two inside the block can swap places.",
        "remediation": "The count must be multiplied by \\(2\\)."
      },
      {
        "misconceptionId": "G8-CONDITION:d21-B",
        "description": "Chose \\(24\\) seatings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Arranged all \\(4\\) friends freely, \\(4 × 3 × 2 × 1 = 24\\), and ignored the rule that Ana and Raj must sit next to each other.",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G8-SWAP:d21-D",
        "description": "Chose \\(48\\) seatings",
        "rootCause": "Values Swapped (Order Confused) — Arranged all \\(4\\) friends as separate objects, \\(4 × 3 × 2 × 1 = 24\\), and then doubled it for the swap.",
        "remediation": "But the pair is one block, so only \\(3\\) objects are arranged: \\(3 × 2 × 1 = 6\\), and \\(6 × 2 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "A drawer holds many socks in \\(5\\) colours. How many socks must be taken out without looking, at the fewest, to be sure that \\(2\\) are the same colour?",
    "options": [
      {
        "text": "\\(5\\) socks",
        "correct": false,
        "feedback": "Chose \\(5\\) socks. Took one sock of each colour, \\(5\\) socks, and stopped; those \\(5\\) socks can all be different colours, so one more sock is needed and \\(5 + 1 = 6\\) socks.",
        "misconceptionId": "G8-OTHER:d22-A"
      },
      {
        "text": "\\(7\\) socks",
        "correct": false,
        "feedback": "Chose \\(7\\) socks. Added the number of colours to the number of socks wanted, \\(5 + 2 = 7\\), which does not describe the worst case; after \\(5\\) different socks the next sock must repeat a colour, so \\(5 + 1 = 6\\) socks.",
        "misconceptionId": "G8-REPEATRULE:d22-B"
      },
      {
        "text": "\\(10\\) socks",
        "correct": false,
        "feedback": "Chose \\(10\\) socks. Multiplied the colours by the number wanted, \\(5 × 2 = 10\\), as if \\(2\\) of each colour were needed; only the worst case of \\(1\\) sock of each colour has to be passed, so \\(5 + 1 = 6\\) socks.",
        "misconceptionId": "G8-CASEWORK:d22-C"
      },
      {
        "text": "\\(6\\) socks",
        "correct": true,
        "feedback": "Correct. The worst case takes one sock of each of the \\(5\\) colours, all different, and the next sock must match one of them, so \\(5 + 1 = 6\\) socks."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d22-A",
        "description": "Chose \\(5\\) socks",
        "rootCause": "Not Yet Grouped (Grade 8) — Took one sock of each colour, \\(5\\) socks, and stopped; those \\(5\\) socks can all be different colours, so one more sock is needed and \\(5 + 1 = 6\\) socks.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-REPEATRULE:d22-B",
        "description": "Chose \\(7\\) socks",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Added the number of colours to the number of socks wanted, \\(5 + 2 = 7\\), which does not describe the worst case; after \\(5\\) different socks the next sock must repeat a colour, so \\(5 + 1 = 6\\) socks.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-CASEWORK:d22-C",
        "description": "Chose \\(10\\) socks",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied the colours by the number wanted, \\(5 × 2 = 10\\), as if \\(2\\) of each colour were needed; only the worst case of \\(1\\) sock of each colour has to be passed, so \\(5 + 1 = 6\\) socks.",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A committee of \\(2\\) is chosen from \\(6\\) people, and the order does not matter. How many different committees are there?",
    "options": [
      {
        "text": "\\(15\\) committees",
        "correct": true,
        "feedback": "Correct. There are \\(6 × 5 = 30\\) ordered picks, and each committee is counted \\(2 × 1 = 2\\) times, so \\(30 ÷ 2 = 15\\)."
      },
      {
        "text": "\\(12\\) committees",
        "correct": false,
        "feedback": "Chose \\(12\\) committees. Multiplied \\(6 × 2 = 12\\), the number of people by the size of the committee, which does not count pairs. The first person has \\(6\\) choices and the second \\(5\\), so \\(6 × 5 = 30\\) ordered picks, and \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G8-PAIRS:d23-B"
      },
      {
        "text": "\\(30\\) committees",
        "correct": false,
        "feedback": "Chose \\(30\\) committees. Multiplied \\(6 × 5 = 30\\), which counts two people in either order as two different committees. The order does not matter, so each committee is counted twice and \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G8-ORDERMATTERS:d23-C"
      },
      {
        "text": "\\(36\\) committees",
        "correct": false,
        "feedback": "Chose \\(36\\) committees. Multiplied \\(6 × 6 = 36\\), letting a person be picked twice. The second person must be someone else, so \\(6 × 5 = 30\\) ordered picks and \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G8-DOUBLE:d23-D"
      }
    ],
    "backward": "Stage 7 multiplication of integers gives the product; the selection count is extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d23-B",
        "description": "Chose \\(12\\) committees",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied \\(6 × 2 = 12\\), the number of people by the size of the committee, which does not count pairs.",
        "remediation": "The first person has \\(6\\) choices and the second \\(5\\), so \\(6 × 5 = 30\\) ordered picks, and \\(30 ÷ 2 = 15\\)."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:d23-C",
        "description": "Chose \\(30\\) committees",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Multiplied \\(6 × 5 = 30\\), which counts two people in either order as two different committees.",
        "remediation": "The order does not matter, so each committee is counted twice and \\(30 ÷ 2 = 15\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d23-D",
        "description": "Chose \\(36\\) committees",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(6 × 6 = 36\\), letting a person be picked twice.",
        "remediation": "The second person must be someone else, so \\(6 × 5 = 30\\) ordered picks and \\(30 ÷ 2 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "One object is fixed first in a row, and the other objects can be arranged in \\(24\\) ways. How many objects are in the row altogether?",
    "options": [
      {
        "text": "\\(4\\) objects",
        "correct": false,
        "feedback": "Chose \\(4\\) objects. Solved \\(4 × 3 × 2 × 1 = 24\\) for the objects that move and left out the fixed object. Add it: \\(4\\) plus \\(1\\) is \\(5\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-A"
      },
      {
        "text": "\\(5\\) objects",
        "correct": true,
        "feedback": "Correct. The objects that move can be arranged in \\(4\\)! = \\(24\\) ways, since \\(4 × 3 × 2 × 1 = 24\\), so \\(4\\) objects move. With the fixed object, \\(4\\) plus \\(1\\) is \\(5\\), so \\(5\\) objects."
      },
      {
        "text": "\\(24\\) objects",
        "correct": false,
        "feedback": "Chose \\(24\\) objects. Took the number of arrangements as the number of objects. \\(24\\) is the count, and \\(4 × 3 × 2 × 1 = 24\\) shows that \\(4\\) objects are arranged.",
        "misconceptionId": "G8-OTHER:d24-C"
      },
      {
        "text": "\\(120\\) objects",
        "correct": false,
        "feedback": "Chose \\(120\\) objects. Found the \\(5\\) objects and then multiplied them out, \\(5 × 4 × 3 × 2 × 1 = 120\\), which gives an arrangement count and not the number of objects. The question asks for the \\(5\\) objects.",
        "misconceptionId": "G8-WRONGQ:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers counting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d24-A",
        "description": "Chose \\(4\\) objects",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Solved \\(4 × 3 × 2 × 1 = 24\\) for the objects that move and left out the fixed object.",
        "remediation": "Add it: \\(4\\) plus \\(1\\) is \\(5\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d24-C",
        "description": "Chose \\(24\\) objects",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the number of arrangements as the number of objects.",
        "remediation": "\\(24\\) is the count, and \\(4 × 3 × 2 × 1 = 24\\) shows that \\(4\\) objects are arranged."
      },
      {
        "misconceptionId": "G8-WRONGQ:d24-D",
        "description": "Chose \\(120\\) objects",
        "rootCause": "Wrong Value Reported — Found the \\(5\\) objects and then multiplied them out, \\(5 × 4 × 3 × 2 × 1 = 120\\), which gives an arrangement count and not the number of objects.",
        "remediation": "The question asks for the \\(5\\) objects."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A bike gets one frame, saddle, bell and basket. There are \\(2\\) frames, \\(3\\) saddles, \\(4\\) bells and \\(6\\) baskets. How many different bikes are possible?",
    "options": [
      {
        "text": "\\(30\\) combinations",
        "correct": false,
        "feedback": "Chose \\(30\\) combinations. Multiplied the first three stages, \\(2 × 3 × 4 = 24\\), and then added the \\(6\\) baskets instead of multiplying. The last stage multiplies too, so \\(24 × 6 = 144\\).",
        "misconceptionId": "G8-OPSWAP:r1-A"
      },
      {
        "text": "\\(288\\) combinations",
        "correct": false,
        "feedback": "Chose \\(288\\) combinations. Counted the frames as a stage twice, \\(2 × 2 × 3 × 4 × 6 = 288\\). Each stage is used once, so \\(2 × 3 × 4 × 6 = 144\\).",
        "misconceptionId": "G8-COUNT:r1-B"
      },
      {
        "text": "\\(50\\) combinations",
        "correct": false,
        "feedback": "Chose \\(50\\) combinations. Added the stages in pairs and multiplied the sums, \\(5 × 10 = 50\\), so each frame was never paired with each bell. Every stage multiplies, so \\(2 × 3 × 4 × 6 = 144\\).",
        "misconceptionId": "G8-PRODRULE:r1-C"
      },
      {
        "text": "\\(144\\) combinations",
        "correct": true,
        "feedback": "Correct. The four stages multiply: \\(2 × 3 = 6\\), then \\(6 × 4 = 24\\), then \\(24 × 6 = 144\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting a four-stage choice by multiplying every stage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:r1-A",
        "description": "Chose \\(30\\) combinations",
        "rootCause": "Wrong Operation Substituted — Multiplied the first three stages, \\(2 × 3 × 4 = 24\\), and then added the \\(6\\) baskets instead of multiplying.",
        "remediation": "The last stage multiplies too, so \\(24 × 6 = 144\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r1-B",
        "description": "Chose \\(288\\) combinations",
        "rootCause": "Counting Off-By-One — Counted the frames as a stage twice, \\(2 × 2 × 3 × 4 × 6 = 288\\).",
        "remediation": "Each stage is used once, so \\(2 × 3 × 4 × 6 = 144\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:r1-C",
        "description": "Chose \\(50\\) combinations",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the stages in pairs and multiplied the sums, \\(5 × 10 = 50\\), so each frame was never paired with each bell.",
        "remediation": "Every stage multiplies, so \\(2 × 3 × 4 × 6 = 144\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A design is two letters from A to D, different and in order (AB, BA differ), or a digit \\(1\\) to \\(9\\) then A, B or C. Count the designs.",
    "options": [
      {
        "text": "\\(43\\) designs",
        "correct": false,
        "feedback": "Chose \\(43\\) designs. Multiplied \\(4 × 4 = 16\\) for the letter pairs, allowing a repeated letter, and added \\(27\\), so \\(16 + 27\\), which is \\(43\\). The letters must differ, so \\(4 × 3 = 12\\) and \\(12 + 27\\), which is \\(39\\).",
        "misconceptionId": "G8-REPEATRULE:r2-A"
      },
      {
        "text": "\\(39\\) designs",
        "correct": true,
        "feedback": "Correct. Two different letters give \\(4 × 3 = 12\\) designs, a digit then a letter give \\(9 × 3 = 27\\) designs, and no design is in both kinds, so \\(12 + 27\\), which is \\(39\\)."
      },
      {
        "text": "\\(21\\) designs",
        "correct": false,
        "feedback": "Chose \\(21\\) designs. Added \\(4 × 3 = 12\\) and the \\(9\\) digits alone, so \\(12 + 9\\), which is \\(21\\), stopping the second kind before its letter. That kind needs a letter as well, so \\(9 × 3 = 27\\) and \\(12 + 27\\), which is \\(39\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(27\\) designs",
        "correct": false,
        "feedback": "Chose \\(27\\) designs. Found the digit then letter designs, \\(9 × 3 = 27\\), and left out the pairs of letters. The pairs add \\(12\\) more, so \\(12 + 27\\), which is \\(39\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the counts of separate kinds, each found as a product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r2-A",
        "description": "Chose \\(43\\) designs",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4 = 16\\) for the letter pairs, allowing a repeated letter, and added \\(27\\), so \\(16 + 27\\), which is \\(43\\).",
        "remediation": "The letters must differ, so \\(4 × 3 = 12\\) and \\(12 + 27\\), which is \\(39\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-C",
        "description": "Chose \\(21\\) designs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(4 × 3 = 12\\) and the \\(9\\) digits alone, so \\(12 + 9\\), which is \\(21\\), stopping the second kind before its letter.",
        "remediation": "That kind needs a letter as well, so \\(9 × 3 = 27\\) and \\(12 + 27\\), which is \\(39\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-D",
        "description": "Chose \\(27\\) designs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the digit then letter designs, \\(9 × 3 = 27\\), and left out the pairs of letters.",
        "remediation": "The pairs add \\(12\\) more, so \\(12 + 27\\), which is \\(39\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "\\(5\\) friends stand in a row for a photo, and Mia and Leo insist on standing side by side. How many photos are possible?",
    "options": [
      {
        "text": "\\(48\\) photos",
        "correct": true,
        "feedback": "Correct. Glue Mia and Leo into one block, so the block and the \\(3\\) other friends make \\(4\\) objects, arranged in \\(4 × 3 × 2 × 1 = 24\\) ways. The pair can swap inside the block in \\(2\\) ways, so \\(24 × 2 = 48\\), which gives \\(48\\) photos."
      },
      {
        "text": "\\(26\\) photos",
        "correct": false,
        "feedback": "Chose \\(26\\) photos. Added \\(24\\) and \\(2\\) to get \\(26\\), joining the block arrangements and the inside orders by addition, but they are two stages of one count, so they must be multiplied. The right working is \\(24 × 2 = 48\\).",
        "misconceptionId": "G8-OTHER:r3-B"
      },
      {
        "text": "\\(60\\) photos",
        "correct": false,
        "feedback": "Chose \\(60\\) photos. Divided \\(5\\)! = \\(120\\) by \\(2\\) to get \\(60\\), treating Mia and Leo as identical, but they are different people, so swapping them gives a new photo.",
        "misconceptionId": "G8-REPEATRULE:r3-C"
      },
      {
        "text": "\\(240\\) photos",
        "correct": false,
        "feedback": "Chose \\(240\\) photos. Multiplied \\(5\\)! = \\(120\\) by \\(2\\), using the size of the block, but the block must be arranged with the \\(3\\) other friends as \\(4\\) objects. The right working is \\(24 × 2 = 48\\).",
        "misconceptionId": "G8-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for seating friends with two kept together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r3-B",
        "description": "Chose \\(26\\) photos",
        "rootCause": "Not Yet Grouped (Grade 8) — Added \\(24\\) and \\(2\\) to get \\(26\\), joining the block arrangements and the inside orders by addition, but they are two stages of one count, so they must be multiplied.",
        "remediation": "The right working is \\(24 × 2 = 48\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r3-C",
        "description": "Chose \\(60\\) photos",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Divided \\(5\\)! = \\(120\\) by \\(2\\) to get \\(60\\), treating Mia and Leo as identical, but they are different people, so swapping them gives a new photo.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G8-OTHER:r3-D",
        "description": "Chose \\(240\\) photos",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(5\\)! = \\(120\\) by \\(2\\), using the size of the block, but the block must be arranged with the \\(3\\) other friends as \\(4\\) objects.",
        "remediation": "The right working is \\(24 × 2 = 48\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Each card shows one suit from the List. What is the smallest number of cards that must be turned over to be sure that \\(2\\) show the same suit? List: hearts, clubs, spades, diamonds",
    "options": [
      {
        "text": "\\(7\\) cards",
        "correct": false,
        "feedback": "Chose \\(7\\) cards. Added the \\(4\\) suits, the \\(2\\) cards wanted and \\(1\\) more, \\(4 + 2 + 1 = 7\\), counting the wanted cards on top of a worst case that already holds them; the worst case is \\(1\\) card of each suit, so \\(4 + 1 = 5\\) cards.",
        "misconceptionId": "G8-PRODRULE:r4-A"
      },
      {
        "text": "\\(3\\) cards",
        "correct": false,
        "feedback": "Chose \\(3\\) cards. Added \\(1\\) to the \\(2\\) cards wanted, \\(2 + 1 = 3\\), without using the \\(4\\) suits in the List; \\(3\\) cards can all show different suits, so more are needed and \\(4 + 1 = 5\\).",
        "misconceptionId": "G8-INCOMPLETE:r4-B"
      },
      {
        "text": "\\(5\\) cards",
        "correct": true,
        "feedback": "Correct. The worst case shows one card of each of the \\(4\\) suits, all different, and the next card must repeat a suit, so \\(4 + 1 = 5\\) cards."
      },
      {
        "text": "\\(2\\) cards",
        "correct": false,
        "feedback": "Chose \\(2\\) cards. Gave the number of matching cards wanted as the answer; \\(2\\) cards can show \\(2\\) different suits, and the worst case has all \\(4\\) suits before a repeat, so \\(4 + 1 = 5\\) cards.",
        "misconceptionId": "G8-REPEATRULE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many objects force \\(2\\) of a kind.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRODRULE:r4-A",
        "description": "Chose \\(7\\) cards",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) suits, the \\(2\\) cards wanted and \\(1\\) more, \\(4 + 2 + 1 = 7\\), counting the wanted cards on top of a worst case that already holds them; the worst case is \\(1\\) card of each suit, so \\(4 + 1 = 5\\) cards.",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r4-B",
        "description": "Chose \\(3\\) cards",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(1\\) to the \\(2\\) cards wanted, \\(2 + 1 = 3\\), without using the \\(4\\) suits in the List; \\(3\\) cards can all show different suits, so more are needed and \\(4 + 1 = 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r4-D",
        "description": "Chose \\(2\\) cards",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Gave the number of matching cards wanted as the answer; \\(2\\) cards can show \\(2\\) different suits, and the worst case has all \\(4\\) suits before a repeat, so \\(4 + 1 = 5\\) cards.",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "A team of \\(3\\) is chosen from \\(7\\) children for a quiz, and the order of the \\(3\\) does not matter. How many different teams can be chosen?",
    "options": [
      {
        "text": "\\(210\\) teams",
        "correct": false,
        "feedback": "Chose \\(210\\) teams. Multiplied \\(7 × 6 × 5 = 210\\), which counts the same \\(3\\) children in every order as different teams. Each team is counted \\(3 × 2 × 1 = 6\\) times, so \\(210 ÷ 6 = 35\\).",
        "misconceptionId": "G8-COUNT:r5-A"
      },
      {
        "text": "\\(35\\) teams",
        "correct": true,
        "feedback": "Correct. There are \\(7 × 6 × 5 = 210\\) ordered picks, and each team is counted \\(3 × 2 × 1 = 6\\) times, so \\(210 ÷ 6 = 35\\)."
      },
      {
        "text": "\\(70\\) teams",
        "correct": false,
        "feedback": "Chose \\(70\\) teams. Divided \\(210 ÷ 3 = 70\\), dividing the ordered picks by the size of the team only. The \\(3\\) children can stand in \\(3 × 2 × 1 = 6\\) orders, so the divisor is \\(6\\) and \\(210 ÷ 6 = 35\\).",
        "misconceptionId": "G8-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(18\\) teams",
        "correct": false,
        "feedback": "Chose \\(18\\) teams. Added \\(7\\), \\(6\\) and \\(5\\) to reach \\(18\\), when the three choices need to be multiplied. Multiplying gives \\(7 × 6 × 5 = 210\\) ordered picks, and \\(210 ÷ 6 = 35\\).",
        "misconceptionId": "G8-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for committees where the order does not matter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r5-A",
        "description": "Chose \\(210\\) teams",
        "rootCause": "Counting Off-By-One — Multiplied \\(7 × 6 × 5 = 210\\), which counts the same \\(3\\) children in every order as different teams.",
        "remediation": "Each team is counted \\(3 × 2 × 1 = 6\\) times, so \\(210 ÷ 6 = 35\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-C",
        "description": "Chose \\(70\\) teams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(210 ÷ 3 = 70\\), dividing the ordered picks by the size of the team only.",
        "remediation": "The \\(3\\) children can stand in \\(3 × 2 × 1 = 6\\) orders, so the divisor is \\(6\\) and \\(210 ÷ 6 = 35\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r5-D",
        "description": "Chose \\(18\\) teams",
        "rootCause": "Not Yet Grouped (Grade 8) — Added \\(7\\), \\(6\\) and \\(5\\) to reach \\(18\\), when the three choices need to be multiplied.",
        "remediation": "Multiplying gives \\(7 × 6 × 5 = 210\\) ordered picks, and \\(210 ÷ 6 = 35\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Some different objects can be arranged in a row in \\(120\\) ways. Two more different objects are then added to the row. How many objects are in the row now?",
    "options": [
      {
        "text": "\\(5\\) objects",
        "correct": false,
        "feedback": "Chose \\(5\\) objects. Solved \\(5 × 4 × 3 × 2 × 1 = 120\\) and stopped, without adding the \\(2\\) new objects. The row now has \\(5\\) plus \\(2\\) is \\(7\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(6\\) objects",
        "correct": false,
        "feedback": "Chose \\(6\\) objects. Added only \\(1\\) to the \\(5\\) objects, as if the \\(2\\) new objects were a single object, \\(5\\) plus \\(1\\) is \\(6\\). Two objects are added, so \\(5\\) plus \\(2\\) is \\(7\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-B"
      },
      {
        "text": "\\(122\\) objects",
        "correct": false,
        "feedback": "Chose \\(122\\) objects. Added the \\(2\\) new objects to the count of arrangements, \\(120\\) plus \\(2\\) is \\(122\\), instead of to the number of objects. The \\(120\\) counts arrangements, and \\(5\\) objects plus \\(2\\) more is \\(7\\).",
        "misconceptionId": "G8-PRODRULE:r6-C"
      },
      {
        "text": "\\(7\\) objects",
        "correct": true,
        "feedback": "Correct. The first row has \\(5\\) objects, because \\(5 × 4 × 3 × 2 × 1 = 120\\). Adding \\(2\\) more gives \\(5\\) plus \\(2\\) is \\(7\\), so \\(7\\) objects."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from an arrangement count to the number of objects.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r6-A",
        "description": "Chose \\(5\\) objects",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Solved \\(5 × 4 × 3 × 2 × 1 = 120\\) and stopped, without adding the \\(2\\) new objects.",
        "remediation": "The row now has \\(5\\) plus \\(2\\) is \\(7\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-B",
        "description": "Chose \\(6\\) objects",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only \\(1\\) to the \\(5\\) objects, as if the \\(2\\) new objects were a single object, \\(5\\) plus \\(1\\) is \\(6\\).",
        "remediation": "Two objects are added, so \\(5\\) plus \\(2\\) is \\(7\\)."
      },
      {
        "misconceptionId": "G8-PRODRULE:r6-C",
        "description": "Chose \\(122\\) objects",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\) new objects to the count of arrangements, \\(120\\) plus \\(2\\) is \\(122\\), instead of to the number of objects.",
        "remediation": "The \\(120\\) counts arrangements, and \\(5\\) objects plus \\(2\\) more is \\(7\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rule of product",
    "question": "A tag is one of \\(5\\) colours (letters) with one of \\(4\\) shapes (numbers). The list should show every tag. How many combinations are missing from it? List: R1, R2, R3, R4, G1, G2, G3, G4, B1, B2, B3, B4",
    "options": [
      {
        "text": "\\(20\\) combinations",
        "correct": false,
        "feedback": "Chose \\(20\\) combinations. Gave the total, \\(5 × 4 = 20\\), as the answer and did not take away the \\(12\\) tags already listed. The missing count is \\(20 − 12\\), which is \\(8\\).",
        "misconceptionId": "G8-COMPLEMENT:r7-A"
      },
      {
        "text": "\\(2\\) combinations",
        "correct": false,
        "feedback": "Chose \\(2\\) combinations. Counted the colours that do not appear, \\(5 − 3\\), which is \\(2\\), instead of the tags that go with them. Each missing colour has \\(4\\) shapes, so \\(2 × 4 = 8\\) are missing.",
        "misconceptionId": "G8-COUNT:r7-B"
      },
      {
        "text": "\\(8\\) combinations",
        "correct": true,
        "feedback": "Correct. There are \\(5 × 4 = 20\\) tags, and the list has \\(12\\) entries, so \\(20 − 12\\), which is \\(8\\)."
      },
      {
        "text": "\\(6\\) combinations",
        "correct": false,
        "feedback": "Chose \\(6\\) combinations. Added the \\(2\\) missing colours to the \\(4\\) shapes, \\(2 + 4\\), which is \\(6\\), instead of multiplying. Each missing colour goes with \\(4\\) shapes, so \\(2 × 4 = 8\\).",
        "misconceptionId": "G8-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a list against the product of its stages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPLEMENT:r7-A",
        "description": "Chose \\(20\\) combinations",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Gave the total, \\(5 × 4 = 20\\), as the answer and did not take away the \\(12\\) tags already listed.",
        "remediation": "The missing count is \\(20 − 12\\), which is \\(8\\)."
      },
      {
        "misconceptionId": "G8-COUNT:r7-B",
        "description": "Chose \\(2\\) combinations",
        "rootCause": "Counting Off-By-One — Counted the colours that do not appear, \\(5 − 3\\), which is \\(2\\), instead of the tags that go with them.",
        "remediation": "Each missing colour has \\(4\\) shapes, so \\(2 × 4 = 8\\) are missing."
      },
      {
        "misconceptionId": "G8-OPSWAP:r7-D",
        "description": "Chose \\(6\\) combinations",
        "rootCause": "Wrong Operation Substituted — Added the \\(2\\) missing colours to the \\(4\\) shapes, \\(2 + 4\\), which is \\(6\\), instead of multiplying.",
        "remediation": "Each missing colour goes with \\(4\\) shapes, so \\(2 × 4 = 8\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Casework and complement",
    "question": "A password has \\(3\\) digits, each from \\(1\\) to \\(4\\), and a digit may repeat. How many passwords do NOT have three different digits?",
    "options": [
      {
        "text": "\\(40\\) passwords",
        "correct": true,
        "feedback": "Correct. All passwords number \\(4 × 4 × 4 = 64\\) and those with three different digits number \\(4 × 3 × 2 = 24\\), so \\(64 − 24\\), which is \\(40\\)."
      },
      {
        "text": "\\(24\\) passwords",
        "correct": false,
        "feedback": "Chose \\(24\\) passwords. Multiplied \\(4 × 3 × 2 = 24\\), which counts the passwords with three different digits, the opposite of what is asked. Those are taken from all \\(64\\), so \\(64 − 24\\), which is \\(40\\).",
        "misconceptionId": "G8-COUNT:r8-B"
      },
      {
        "text": "\\(52\\) passwords",
        "correct": false,
        "feedback": "Chose \\(52\\) passwords. Subtracted \\(4 × 3 = 12\\) from the \\(64\\) passwords, \\(64 − 12\\), which is \\(52\\), as if only the first two digits had to differ. Three different digits give \\(4 × 3 × 2 = 24\\), so \\(64 − 24\\), which is \\(40\\).",
        "misconceptionId": "G8-INCOMPLETE:r8-C"
      },
      {
        "text": "\\(60\\) passwords",
        "correct": false,
        "feedback": "Chose \\(60\\) passwords. Subtracted \\(64 − 4\\), which is \\(60\\), removing only the \\(4\\) passwords made of one digit repeated three times. The passwords to remove are the \\(24\\) with three different digits, so \\(64 − 24\\), which is \\(40\\).",
        "misconceptionId": "G8-REPEATRULE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the opposite and taking it from the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r8-B",
        "description": "Chose \\(24\\) passwords",
        "rootCause": "Counting Off-By-One — Multiplied \\(4 × 3 × 2 = 24\\), which counts the passwords with three different digits, the opposite of what is asked.",
        "remediation": "Those are taken from all \\(64\\), so \\(64 − 24\\), which is \\(40\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-C",
        "description": "Chose \\(52\\) passwords",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted \\(4 × 3 = 12\\) from the \\(64\\) passwords, \\(64 − 12\\), which is \\(52\\), as if only the first two digits had to differ.",
        "remediation": "Three different digits give \\(4 × 3 × 2 = 24\\), so \\(64 − 24\\), which is \\(40\\)."
      },
      {
        "misconceptionId": "G8-REPEATRULE:r8-D",
        "description": "Chose \\(60\\) passwords",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Subtracted \\(64 − 4\\), which is \\(60\\), removing only the \\(4\\) passwords made of one digit repeated three times.",
        "remediation": "The passwords to remove are the \\(24\\) with three different digits, so \\(64 − 24\\), which is \\(40\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Arrangements",
    "question": "Sam takes seat \\(1\\) and Tara takes seat \\(4\\) in a row of \\(6\\) seats. The other \\(4\\) people fill the rest in any way. How many seatings are there?",
    "options": [
      {
        "text": "\\(720\\) seatings",
        "correct": false,
        "feedback": "Chose \\(720\\) seatings. Gave \\(6\\)! = \\(720\\), arranging all \\(6\\) people, and ignored that Sam's and Tara's seats are fixed. Only the other \\(4\\) people are arranged.",
        "misconceptionId": "G8-CONDITION:r9-A"
      },
      {
        "text": "\\(30\\) seatings",
        "correct": false,
        "feedback": "Chose \\(30\\) seatings. Multiplied \\(6 × 5 = 30\\), choosing seats for Sam and Tara, but their seats are already given. What is left to arrange is the \\(4\\) other people.",
        "misconceptionId": "G8-OTHER:r9-B"
      },
      {
        "text": "\\(24\\) seatings",
        "correct": true,
        "feedback": "Correct. Sam and Tara are fixed, so \\(4\\) people fill the \\(4\\) remaining seats: \\(4 × 3 × 2 × 1 = 24\\), which gives \\(24\\) seatings."
      },
      {
        "text": "\\(120\\) seatings",
        "correct": false,
        "feedback": "Chose \\(120\\) seatings. Arranged \\(5\\) people, \\(5\\)! = \\(120\\), as if only Sam were fixed, but Tara is fixed too. So \\(4\\) people are arranged.",
        "misconceptionId": "G8-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for arranging objects when some are fixed in place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-CONDITION:r9-A",
        "description": "Chose \\(720\\) seatings",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Gave \\(6\\)! = \\(720\\), arranging all \\(6\\) people, and ignored that Sam's and Tara's seats are fixed.",
        "remediation": "Only the other \\(4\\) people are arranged."
      },
      {
        "misconceptionId": "G8-OTHER:r9-B",
        "description": "Chose \\(30\\) seatings",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(6 × 5 = 30\\), choosing seats for Sam and Tara, but their seats are already given.",
        "remediation": "What is left to arrange is the \\(4\\) other people."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-D",
        "description": "Chose \\(120\\) seatings",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Arranged \\(5\\) people, \\(5\\)! = \\(120\\), as if only Sam were fixed, but Tara is fixed too.",
        "remediation": "So \\(4\\) people are arranged."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Inclusion-exclusion and pigeonhole",
    "question": "Cards are numbered \\(1\\) to \\(60\\). A card is marked if its number is a multiple of \\(6\\), of \\(9\\), or of both. How many cards are marked?",
    "options": [
      {
        "text": "\\(47\\) cards",
        "correct": false,
        "feedback": "Chose \\(47\\) cards. Counted the cards that are not marked, \\(60 − 13 = 47\\), instead of the marked ones; the question asks for the marked cards, which number \\(10 + 6 − 3 = 13\\).",
        "misconceptionId": "G8-WRONGQ:r10-A"
      },
      {
        "text": "\\(13\\) cards",
        "correct": true,
        "feedback": "Correct. Multiples of \\(6\\): \\(6 × 10 = 60\\), so \\(10\\). Multiples of \\(9\\): \\(9 × 6 = 54\\) and \\(9 × 7 = 63\\), so \\(6\\). Cards in both lists are the multiples of \\(18\\): \\(18 × 3 = 54\\) and \\(18 × 4 = 72\\), so \\(3\\). Then \\(10 + 6 − 3 = 13\\) cards."
      },
      {
        "text": "\\(16\\) cards",
        "correct": false,
        "feedback": "Chose \\(16\\) cards. Added the two counts, \\(10 + 6 = 16\\), without removing the cards counted twice; \\(18\\), \\(36\\) and \\(54\\) are in both lists, so \\(16 − 3 = 13\\) cards.",
        "misconceptionId": "G8-ORDERMATTERS:r10-C"
      },
      {
        "text": "\\(3\\) cards",
        "correct": false,
        "feedback": "Chose \\(3\\) cards. Counted only the cards that are multiples of both, \\(18\\), \\(36\\) and \\(54\\), but a card is marked when it is a multiple of \\(6\\) or of \\(9\\) or of both, so \\(10 + 6 − 3 = 13\\) cards.",
        "misconceptionId": "G8-OVERLAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the multiples of two numbers once each.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:r10-A",
        "description": "Chose \\(47\\) cards",
        "rootCause": "Wrong Value Reported — Counted the cards that are not marked, \\(60 − 13 = 47\\), instead of the marked ones; the question asks for the marked cards, which number \\(10 + 6 − 3 = 13\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-ORDERMATTERS:r10-C",
        "description": "Chose \\(16\\) cards",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Added the two counts, \\(10 + 6 = 16\\), without removing the cards counted twice; \\(18\\), \\(36\\) and \\(54\\) are in both lists, so \\(16 − 3 = 13\\) cards.",
        "remediation": "Read whether order matters. If AB and BA are the same, count each pair once (divide ordered counts by 2). If order matters, count both."
      },
      {
        "misconceptionId": "G8-OVERLAP:r10-D",
        "description": "Chose \\(3\\) cards",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted only the cards that are multiples of both, \\(18\\), \\(36\\) and \\(54\\), but a card is marked when it is a multiple of \\(6\\) or of \\(9\\) or of both, so \\(10 + 6 − 3 = 13\\) cards.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Selections",
    "question": "Row \\(6\\) of Pascal's triangle is \\(1\\), \\(6\\), \\(15\\), \\(20\\), \\(15\\), \\(6\\), \\(1\\) and starts with \\(0\\) chosen. How many teams of \\(4\\) can be chosen from \\(6\\) players?",
    "options": [
      {
        "text": "\\(20\\) teams",
        "correct": false,
        "feedback": "Chose \\(20\\) teams. Counted along the row one place too few, landing on the entry for choosing \\(3\\). The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are \\(1\\), \\(6\\), \\(15\\), \\(20\\) and \\(15\\), and choosing \\(4\\) is the fifth entry.",
        "misconceptionId": "G8-COUNT:r11-A"
      },
      {
        "text": "\\(64\\) teams",
        "correct": false,
        "feedback": "Chose \\(64\\) teams. Added every entry of the row, \\(1 + 6 + 15 + 20 + 15 + 6 + 1 = 64\\), which counts teams of every size. Only the one entry for choosing \\(4\\) is wanted, and it is \\(15\\).",
        "misconceptionId": "G8-INCOMPLETE:r11-B"
      },
      {
        "text": "\\(22\\) teams",
        "correct": false,
        "feedback": "Chose \\(22\\) teams. Added the entries from the start of the row up to the one for choosing \\(4\\), \\(1 + 6 + 15 = 22\\), which counts teams of several sizes. Only the single entry for choosing \\(4\\) is wanted, and it is \\(15\\).",
        "misconceptionId": "G8-WORKBACK:r11-C"
      },
      {
        "text": "\\(15\\) teams",
        "correct": true,
        "feedback": "Correct. The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are \\(1\\), \\(6\\), \\(15\\), \\(20\\) and \\(15\\), and a team of \\(4\\) can be chosen from \\(6\\) players in \\(15\\) ways."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a row of Pascal's triangle as selection counts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r11-A",
        "description": "Chose \\(20\\) teams",
        "rootCause": "Counting Off-By-One — Counted along the row one place too few, landing on the entry for choosing \\(3\\).",
        "remediation": "The row starts at \\(0\\) chosen, so the entries for \\(0\\), \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are \\(1\\), \\(6\\), \\(15\\), \\(20\\) and \\(15\\), and choosing \\(4\\) is the fifth entry."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r11-B",
        "description": "Chose \\(64\\) teams",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added every entry of the row, \\(1 + 6 + 15 + 20 + 15 + 6 + 1 = 64\\), which counts teams of every size.",
        "remediation": "Only the one entry for choosing \\(4\\) is wanted, and it is \\(15\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:r11-C",
        "description": "Chose \\(22\\) teams",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the entries from the start of the row up to the one for choosing \\(4\\), \\(1 + 6 + 15 = 22\\), which counts teams of several sizes.",
        "remediation": "Only the single entry for choosing \\(4\\) is wanted, and it is \\(15\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Seven tickets show the digits \\(1\\) to \\(7\\). Four different tickets are laid in a row to make a \\(4\\)-digit multiple of \\(5\\). How many such numbers are there?",
    "options": [
      {
        "text": "\\(120\\) integers",
        "correct": true,
        "feedback": "Correct. A multiple of \\(5\\) made from these digits must end in \\(5\\), so the last place has \\(1\\) choice. The other three places use the \\(6\\) remaining digits: \\(6 × 5 × 4 = 120\\), so \\(120\\) integers."
      },
      {
        "text": "\\(343\\) integers",
        "correct": false,
        "feedback": "Chose \\(343\\) integers. Fixed the last digit as \\(5\\) and let the other three places use any of the \\(7\\) digits, \\(7 × 7 × 7 = 343\\), but the four tickets are different. Use \\(6 × 5 × 4 = 120\\).",
        "misconceptionId": "G8-REPEATRULE:r12-B"
      },
      {
        "text": "\\(210\\) integers",
        "correct": false,
        "feedback": "Chose \\(210\\) integers. Filled the first three places freely, \\(7 × 6 × 5 = 210\\), and then forced the last digit to be \\(5\\), but the \\(5\\) may already be used. Fix the \\(5\\) first: \\(6 × 5 × 4 = 120\\).",
        "misconceptionId": "G8-OTHER:r12-C"
      },
      {
        "text": "\\(168\\) integers",
        "correct": false,
        "feedback": "Chose \\(168\\) integers. Took one fifth of all the numbers, \\(7 × 6 × 5 × 4 = 840\\) and \\(840 ÷ 5 = 168\\), as if every fifth number were a multiple of \\(5\\). Only the last digit matters and it must be \\(5\\): \\(1 × 6 × 5 × 4 = 120\\).",
        "misconceptionId": "G8-MULTIPLES:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the even numbers made from five digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEATRULE:r12-B",
        "description": "Chose \\(343\\) integers",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Fixed the last digit as \\(5\\) and let the other three places use any of the \\(7\\) digits, \\(7 × 7 × 7 = 343\\), but the four tickets are different.",
        "remediation": "Use \\(6 × 5 × 4 = 120\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r12-C",
        "description": "Chose \\(210\\) integers",
        "rootCause": "Not Yet Grouped (Grade 8) — Filled the first three places freely, \\(7 × 6 × 5 = 210\\), and then forced the last digit to be \\(5\\), but the \\(5\\) may already be used.",
        "remediation": "Fix the \\(5\\) first: \\(6 × 5 × 4 = 120\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r12-D",
        "description": "Chose \\(168\\) integers",
        "rootCause": "Multiple Missed When Counting in a Table — Took one fifth of all the numbers, \\(7 × 6 × 5 × 4 = 840\\) and \\(840 ÷ 5 = 168\\), as if every fifth number were a multiple of \\(5\\).",
        "remediation": "Only the last digit matters and it must be \\(5\\): \\(1 × 6 × 5 × 4 = 120\\)."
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
  title: "Counting — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "The rule of product, arrangements, selections, casework and complement, inclusion-exclusion and pigeonhole, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: the rule of product, arrangements, selections, casework and complements, overlapping sets and pigeonhole arguments, and problems that need two of these at once. Write your working on paper before you choose. n! means n × (n − 1) × ... × 1; nPr is the number of ways to arrange r of n objects in order; nCr is the number of ways to choose r of n objects when order does not matter. A box ☐ is the unknown number. Numbers of four digits or more have commas, for example 5,040. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
