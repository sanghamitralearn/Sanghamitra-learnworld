// Counting and Logic — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch13-counting-logic-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch13CountingLogicL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-13-counting-logic";
const CHAPTER_NAME = "Counting and Logic";
const LEVEL = 2;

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
    "question": "Two different digits from \\(1\\), \\(2\\), \\(3\\) and \\(4\\) are chosen one after the other, and the order matters. List the outcomes in numerical order. How many different outcomes are there?",
    "options": [
      {
        "text": "\\(6\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(6\\) outcomes. Counted each pair of digits once, but the order matters, so \\(12\\) and \\(21\\) are different outcomes. Each of the \\(6\\) pairs gives \\(2\\) outcomes, and \\(6 × 2 = 12\\) outcomes.",
        "misconceptionId": "G6-ORDERMATTERS:w1-A"
      },
      {
        "text": "\\(16\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(16\\) outcomes. Multiplied \\(4 × 4 = 16\\), which lets a digit repeat, but the two digits are different. Taking away the \\(4\\) repeats \\(11\\), \\(22\\), \\(33\\) and \\(44\\) leaves \\(16 − 4 = 12\\) outcomes.",
        "misconceptionId": "G6-REPEATRULE:w1-B"
      },
      {
        "text": "\\(12\\) outcomes",
        "correct": true,
        "feedback": "Correct. Each of the \\(4\\) first digits can be followed by \\(3\\) other digits: \\(12\\), \\(13\\), \\(14\\), then \\(21\\), \\(23\\), \\(24\\), then \\(31\\), \\(32\\), \\(34\\), then \\(41\\), \\(42\\), \\(43\\). That is \\(3 + 3 + 3 + 3 = 12\\) outcomes."
      },
      {
        "text": "\\(7\\) outcomes",
        "correct": false,
        "feedback": "Chose \\(7\\) outcomes. Added the \\(4\\) choices for the first digit and the \\(3\\) choices for the second, \\(4 + 3 = 7\\), but each first digit can be followed by each of the \\(3\\) other digits. So \\(4 × 3 = 12\\) outcomes.",
        "misconceptionId": "G6-PRODRULE:w1-D"
      }
    ],
    "retryHint": "List the outcomes that start with \\(1\\), then those that start with \\(2\\), and so on, never using the same digit twice.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ORDERMATTERS:w1-A",
        "description": "Chose \\(6\\) outcomes",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted each pair of digits once, but the order matters, so \\(12\\) and \\(21\\) are different outcomes.",
        "remediation": "Each of the \\(6\\) pairs gives \\(2\\) outcomes, and \\(6 × 2 = 12\\) outcomes."
      },
      {
        "misconceptionId": "G6-REPEATRULE:w1-B",
        "description": "Chose \\(16\\) outcomes",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Multiplied \\(4 × 4 = 16\\), which lets a digit repeat, but the two digits are different.",
        "remediation": "Taking away the \\(4\\) repeats \\(11\\), \\(22\\), \\(33\\) and \\(44\\) leaves \\(16 − 4 = 12\\) outcomes."
      },
      {
        "misconceptionId": "G6-PRODRULE:w1-D",
        "description": "Chose \\(7\\) outcomes",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(4\\) choices for the first digit and the \\(3\\) choices for the second, \\(4 + 3 = 7\\), but each first digit can be followed by each of the \\(3\\) other digits.",
        "remediation": "So \\(4 × 3 = 12\\) outcomes."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "A team list has \\(9\\) pupils who play only hockey, \\(4\\) who play both games and \\(7\\) who play only football. How many pupils play at least one of the two games?",
    "options": [
      {
        "text": "\\(20\\) pupils",
        "correct": true,
        "feedback": "Correct. Each pupil is in one group only: \\(9 + 4 + 7 = 20\\), so \\(20\\) pupils play at least one game."
      },
      {
        "text": "\\(24\\) pupils",
        "correct": false,
        "feedback": "Chose \\(24\\) pupils. Added the hockey group, \\(9 + 4 = 13\\), and the football group, \\(7 + 4 = 11\\), and then \\(13 + 11 = 24\\), which counts the \\(4\\) who play both twice. Each group once gives \\(9 + 4 + 7 = 20\\).",
        "misconceptionId": "G6-OVERLAP:w2-B"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Added the two only-groups, \\(9 + 7 = 16\\), and left out the \\(4\\) who play both. Those \\(4\\) play a game, so \\(16 + 4 = 20\\).",
        "misconceptionId": "G6-OVERLAP:w2-C"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Added \\(9 + 4 = 13\\), which counts only the hockey players and leaves out the \\(7\\) who play only football. All three groups give \\(9 + 4 + 7 = 20\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "List the three groups the team list gives and make sure each pupil is counted in only one of them.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies to sorting pupils into groups that do not overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:w2-B",
        "description": "Chose \\(24\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the hockey group, \\(9 + 4 = 13\\), and the football group, \\(7 + 4 = 11\\), and then \\(13 + 11 = 24\\), which counts the \\(4\\) who play both twice.",
        "remediation": "Each group once gives \\(9 + 4 + 7 = 20\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:w2-C",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two only-groups, \\(9 + 7 = 16\\), and left out the \\(4\\) who play both.",
        "remediation": "Those \\(4\\) play a game, so \\(16 + 4 = 20\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-D",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(9 + 4 = 13\\), which counts only the hockey players and leaves out the \\(7\\) who play only football.",
        "remediation": "All three groups give \\(9 + 4 + 7 = 20\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A tailor offers \\(6\\) cloth designs and \\(3\\) sleeve styles. An outfit is one design with one sleeve style. How many different outfits are possible?",
    "options": [
      {
        "text": "\\(9\\) outfits",
        "correct": false,
        "feedback": "Chose \\(9\\) outfits. Added the \\(6\\) designs and the \\(3\\) sleeve styles, \\(6 + 3 = 9\\), but each design can have every sleeve style, so one design alone gives \\(3\\) outfits and six designs give \\(3 + 3 + 3 + 3 + 3 + 3 = 18\\).",
        "misconceptionId": "G6-PRODRULE:w3-A"
      },
      {
        "text": "\\(3\\) outfits",
        "correct": false,
        "feedback": "Chose \\(3\\) outfits. Counted only the sleeve styles and left the designs out, but each of the \\(6\\) designs has its own \\(3\\) outfits, so \\(3 + 3 + 3 + 3 + 3 + 3 = 18\\).",
        "misconceptionId": "G6-CASEWORK:w3-B"
      },
      {
        "text": "\\(36\\) outfits",
        "correct": false,
        "feedback": "Chose \\(36\\) outfits. Multiplied \\(6 × 6\\), using the number of designs for the sleeves as well, but there are only \\(3\\) sleeve styles, so the outfits are \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(18\\) outfits",
        "correct": true,
        "feedback": "Correct. Each of the \\(6\\) designs goes with \\(3\\) sleeve styles, so the outfits are \\(3 + 3 + 3 + 3 + 3 + 3 = 18\\) outfits."
      }
    ],
    "retryHint": "Pick one cloth design, count the sleeve styles it can have, then do the same for the next design.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:w3-A",
        "description": "Chose \\(9\\) outfits",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(6\\) designs and the \\(3\\) sleeve styles, \\(6 + 3 = 9\\), but each design can have every sleeve style, so one design alone gives \\(3\\) outfits and six designs give \\(3 + 3 + 3 + 3 + 3 + 3 = 18\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:w3-B",
        "description": "Chose \\(3\\) outfits",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the sleeve styles and left the designs out, but each of the \\(6\\) designs has its own \\(3\\) outfits, so \\(3 + 3 + 3 + 3 + 3 + 3 = 18\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-C",
        "description": "Chose \\(36\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6 × 6\\), using the number of designs for the sleeves as well, but there are only \\(3\\) sleeve styles, so the outfits are \\(6 × 3 = 18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Three plants in a pot differ in height. Which list shows them from tallest to shortest? Clues: \\(1\\). The rose is taller than the tulip. \\(2\\). The jasmine is taller than the rose.",
    "options": [
      {
        "text": "Tulip, rose, jasmine",
        "correct": false,
        "feedback": "Chose Tulip, rose, jasmine. Read \"taller than\" as \"shorter than\" in both clues and wrote the list upside down. The jasmine is the tallest, so it comes first.",
        "misconceptionId": "G6-OVERLAP:w4-A"
      },
      {
        "text": "Jasmine, rose, tulip",
        "correct": true,
        "feedback": "Correct. Clue \\(2\\) puts the jasmine above the rose and clue \\(1\\) puts the rose above the tulip, so the list is jasmine, rose, tulip."
      },
      {
        "text": "Rose, jasmine, tulip",
        "correct": false,
        "feedback": "Chose Rose, jasmine, tulip. Turned clue \\(2\\) round and put the rose above the jasmine, but clue \\(2\\) says the jasmine is taller than the rose. Only clue \\(1\\) was followed.",
        "misconceptionId": "G6-CLUEREV:w4-C"
      },
      {
        "text": "Jasmine, tulip, rose",
        "correct": false,
        "feedback": "Chose Jasmine, tulip, rose. Turned clue \\(1\\) round and put the tulip above the rose, but clue \\(1\\) says the rose is taller than the tulip. Only clue \\(2\\) was followed.",
        "misconceptionId": "G6-CLUEREV:w4-D"
      }
    ],
    "retryHint": "Write the three names in a column, tallest at the top, and place the pair from each clue one at a time.",
    "backward": "No Stage 7 objective covers ordering from clues; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:w4-A",
        "description": "Chose Tulip, rose, jasmine",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read \"taller than\" as \"shorter than\" in both clues and wrote the list upside down.",
        "remediation": "The jasmine is the tallest, so it comes first."
      },
      {
        "misconceptionId": "G6-CLUEREV:w4-C",
        "description": "Chose Rose, jasmine, tulip",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(2\\) round and put the rose above the jasmine, but clue \\(2\\) says the jasmine is taller than the rose.",
        "remediation": "Only clue \\(1\\) was followed."
      },
      {
        "misconceptionId": "G6-CLUEREV:w4-D",
        "description": "Chose Jasmine, tulip, rose",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Turned clue \\(1\\) round and put the tulip above the rose, but clue \\(1\\) says the rose is taller than the tulip.",
        "remediation": "Only clue \\(2\\) was followed."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A choir has six songs, P, Q, R, S, T and U. Two different songs are sung, one after the other. The first song must be P or Q. How many ways are there?",
    "options": [
      {
        "text": "\\(5\\) ways",
        "correct": false,
        "feedback": "Chose \\(5\\) ways. Counted the second songs that can follow P only, so the case of Q first was missed. Each first song leaves \\(5\\) choices: \\(5 + 5 = 10\\), so \\(10\\) ways.",
        "misconceptionId": "G6-CASEWORK:w5-A"
      },
      {
        "text": "\\(30\\) ways",
        "correct": false,
        "feedback": "Chose \\(30\\) ways. Multiplied \\(6 × 5 = 30\\), letting any of the six songs be first, so the condition on the first song was ignored. Only P or Q may be first: \\(5 + 5 = 10\\), so \\(10\\) ways.",
        "misconceptionId": "G6-CONDITION:w5-B"
      },
      {
        "text": "\\(25\\) ways",
        "correct": false,
        "feedback": "Chose \\(25\\) ways. Multiplied \\(5 × 5 = 25\\), treating the two cases as stages that happen together, but the first song is P or Q, never both. Add: \\(5 + 5 = 10\\), so \\(10\\) ways.",
        "misconceptionId": "G6-CASEWORK:w5-C"
      },
      {
        "text": "\\(10\\) ways",
        "correct": true,
        "feedback": "Correct. Split by the first song. P first leaves \\(5\\) songs for the second place, Q first leaves \\(5\\), and the cases do not overlap: \\(5 + 5 = 10\\) ways."
      }
    ],
    "retryHint": "Take the first song one letter at a time, and ask which songs may follow it.",
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:w5-A",
        "description": "Chose \\(5\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted the second songs that can follow P only, so the case of Q first was missed.",
        "remediation": "Each first song leaves \\(5\\) choices: \\(5 + 5 = 10\\), so \\(10\\) ways."
      },
      {
        "misconceptionId": "G6-CONDITION:w5-B",
        "description": "Chose \\(30\\) ways",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(6 × 5 = 30\\), letting any of the six songs be first, so the condition on the first song was ignored.",
        "remediation": "Only P or Q may be first: \\(5 + 5 = 10\\), so \\(10\\) ways."
      },
      {
        "misconceptionId": "G6-CASEWORK:w5-C",
        "description": "Chose \\(25\\) ways",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(5 × 5 = 25\\), treating the two cases as stages that happen together, but the first song is P or Q, never both.",
        "remediation": "Add: \\(5 + 5 = 10\\), so \\(10\\) ways."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A bowl holds \\(6\\) mint, \\(3\\) lemon and \\(7\\) orange sweets. One sweet is picked at random. What is the probability that it is orange?",
    "options": [
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{9}\\). Divided the \\(7\\) orange sweets by the \\(9\\) sweets that are not orange, which compares orange with the rest. All \\(6 + 3 + 7 = 16\\) sweets are possible picks, so the probability is \\(\\frac{7}{16}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-A"
      },
      {
        "text": "\\(\\frac{9}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{16}\\). Counted the sweets that are not orange, \\(6 + 3 = 9\\), as the favourable sweets. The orange sweets are \\(7\\), so the probability is \\(\\frac{7}{16}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-B"
      },
      {
        "text": "\\(\\frac{7}{16}\\)",
        "correct": true,
        "feedback": "Correct. Orange sweets: \\(7\\). All sweets: \\(6 + 3 + 7 = 16\\). So the probability is \\(\\frac{7}{16}\\), already in lowest terms."
      },
      {
        "text": "\\(\\frac{7}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{17}\\). Counted \\(17\\) sweets in all, one more than the bowl holds. The total is \\(6 + 3 + 7 = 16\\), so the probability is \\(\\frac{7}{16}\\).",
        "misconceptionId": "G6-COUNT:w6-D"
      }
    ],
    "retryHint": "Count the orange sweets. Then count every sweet in the bowl. Use the two counts to build the fraction and check it is in lowest terms.",
    "backward": "Chapter 12 of this grade found a probability by counting outcomes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:w6-A",
        "description": "Chose \\(\\frac{7}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Divided the \\(7\\) orange sweets by the \\(9\\) sweets that are not orange, which compares orange with the rest.",
        "remediation": "All \\(6 + 3 + 7 = 16\\) sweets are possible picks, so the probability is \\(\\frac{7}{16}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w6-B",
        "description": "Chose \\(\\frac{9}{16}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the sweets that are not orange, \\(6 + 3 = 9\\), as the favourable sweets.",
        "remediation": "The orange sweets are \\(7\\), so the probability is \\(\\frac{7}{16}\\)."
      },
      {
        "misconceptionId": "G6-COUNT:w6-D",
        "description": "Chose \\(\\frac{7}{17}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(17\\) sweets in all, one more than the bowl holds.",
        "remediation": "The total is \\(6 + 3 + 7 = 16\\), so the probability is \\(\\frac{7}{16}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A lunch box has one snack, one fruit and one drink. There are \\(3\\) snacks, \\(5\\) fruits and \\(2\\) drinks. How many different meals are possible?",
    "options": [
      {
        "text": "\\(30\\) meals",
        "correct": true,
        "feedback": "Correct. There are \\(3\\) snacks, \\(5\\) fruits and \\(2\\) drinks, so the meals are \\(3 × 5 × 2 = 30\\) meals."
      },
      {
        "text": "\\(10\\) meals",
        "correct": false,
        "feedback": "Chose \\(10\\) meals. Added the three counts, \\(3 + 5 + 2 = 10\\), but each choice opens all the later ones, so the meals are \\(3 × 5 × 2 = 30\\).",
        "misconceptionId": "G6-PRODRULE:w7-B"
      },
      {
        "text": "\\(15\\) meals",
        "correct": false,
        "feedback": "Chose \\(15\\) meals. Multiplied only the snacks and the fruits, \\(3 × 5 = 15\\), and left out the drink, but \\(2\\) drinks double the count: \\(15 × 2 = 30\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(6\\) meals",
        "correct": false,
        "feedback": "Chose \\(6\\) meals. Multiplied the snacks and the drinks, \\(3 × 2 = 6\\), and left out the fruit, but \\(5\\) fruits multiply in as well: \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-PRODRULE:w7-D"
      }
    ],
    "retryHint": "Draw three boxes in a row, one for each choice, and write in each box how many options it has.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:w7-B",
        "description": "Chose \\(10\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the three counts, \\(3 + 5 + 2 = 10\\), but each choice opens all the later ones, so the meals are \\(3 × 5 × 2 = 30\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-C",
        "description": "Chose \\(15\\) meals",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the snacks and the fruits, \\(3 × 5 = 15\\), and left out the drink, but \\(2\\) drinks double the count: \\(15 × 2 = 30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PRODRULE:w7-D",
        "description": "Chose \\(6\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Multiplied the snacks and the drinks, \\(3 × 2 = 6\\), and left out the fruit, but \\(5\\) fruits multiply in as well: \\(6 × 5 = 30\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Kavya, Lekha and Manoj each choose a different drink: tea, juice or milk. Which list gives each friend's drink? Clues: \\(1\\). Kavya chooses juice. \\(2\\). Manoj does not choose tea.",
    "options": [
      {
        "text": "Kavya juice, Lekha milk, Manoj tea",
        "correct": false,
        "feedback": "Chose Kavya juice, Lekha milk, Manoj tea. Gave Manoj the tea, but clue \\(2\\) says Manoj does not choose tea. With Kavya on juice, Manoj must take milk and Lekha takes tea.",
        "misconceptionId": "G6-CLUEREV:w8-A"
      },
      {
        "text": "Kavya juice, Lekha tea, Manoj milk",
        "correct": true,
        "feedback": "Correct. Kavya has juice. Manoj is not tea, so Manoj takes milk and Lekha is left with tea."
      },
      {
        "text": "Kavya juice, Lekha tea, Manoj tea",
        "correct": false,
        "feedback": "Chose Kavya juice, Lekha tea, Manoj tea. Let Lekha and Manoj share the tea, which breaks the rule that each drink is different, and left milk unchosen. Manoj takes milk.",
        "misconceptionId": "G6-RULE:w8-C"
      },
      {
        "text": "Kavya tea, Lekha juice, Manoj milk",
        "correct": false,
        "feedback": "Chose Kavya tea, Lekha juice, Manoj milk. Swapped the drinks of Kavya and Lekha and so broke clue \\(1\\), which says Kavya chooses juice. Kavya keeps the juice.",
        "misconceptionId": "G6-CLUEREV:w8-D"
      }
    ],
    "retryHint": "Draw a small grid of friends against drinks, mark what each clue fixes, and cross out what each clue rules out.",
    "backward": "No Stage 7 objective covers assigning from clues; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLUEREV:w8-A",
        "description": "Chose Kavya juice, Lekha milk, Manoj tea",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Gave Manoj the tea, but clue \\(2\\) says Manoj does not choose tea.",
        "remediation": "With Kavya on juice, Manoj must take milk and Lekha takes tea."
      },
      {
        "misconceptionId": "G6-RULE:w8-C",
        "description": "Chose Kavya juice, Lekha tea, Manoj tea",
        "rootCause": "Sequence Rule Misread — Let Lekha and Manoj share the tea, which breaks the rule that each drink is different, and left milk unchosen.",
        "remediation": "Manoj takes milk."
      },
      {
        "misconceptionId": "G6-CLUEREV:w8-D",
        "description": "Chose Kavya tea, Lekha juice, Manoj milk",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Swapped the drinks of Kavya and Lekha and so broke clue \\(1\\), which says Kavya chooses juice.",
        "remediation": "Kavya keeps the juice."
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
    "question": "Rani lists every two-letter code from A, B and C. Order matters and a letter may repeat, so AB and BA are different codes. Which code is missing from her list? List: AA, AB, AC, BA, BB, BB, CA, CB, CC",
    "options": [
      {
        "text": "BB",
        "correct": false,
        "feedback": "Chose BB. Named the code written twice instead of the code never written. BB is in the list, so it cannot be missing; the codes starting with B are BA, BB and BB, so BC is absent.",
        "misconceptionId": "G6-WRONGOP:d1-A"
      },
      {
        "text": "CB",
        "correct": false,
        "feedback": "Chose CB. Swapped the letters of the missing code, but order matters and CB is already in the list. The code that never appears is BC.",
        "misconceptionId": "G6-ORDERMATTERS:d1-B"
      },
      {
        "text": "BC",
        "correct": true,
        "feedback": "Correct. The \\(9\\) entries equal the \\(3 × 3 = 9\\) codes needed, but BB appears twice, so one code must be absent. The codes starting with B are BA, BB and BB, so BC is missing."
      },
      {
        "text": "CA",
        "correct": false,
        "feedback": "Chose CA. Named the code that follows the gap in the list, not the code that is absent. CA is already written; the gap after BB is BC.",
        "misconceptionId": "G6-RULE:d1-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d1-A",
        "description": "Chose BB",
        "rootCause": "Wrong Operation Substituted — Named the code written twice instead of the code never written.",
        "remediation": "BB is in the list, so it cannot be missing; the codes starting with B are BA, BB and BB, so BC is absent."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:d1-B",
        "description": "Chose CB",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Swapped the letters of the missing code, but order matters and CB is already in the list.",
        "remediation": "The code that never appears is BC."
      },
      {
        "misconceptionId": "G6-RULE:d1-D",
        "description": "Chose CA",
        "rootCause": "Sequence Rule Misread — Named the code that follows the gap in the list, not the code that is absent.",
        "remediation": "CA is already written; the gap after BB is BC."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "\\(22\\) pupils visited the fort in all, \\(15\\) visited the museum in all, and \\(9\\) visited both. Every pupil visited at least one place. How many pupils visited exactly one place?",
    "options": [
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Took \\(22 + 15 = 37\\) and subtracted the \\(9\\) once, \\(37 − 9 = 28\\), which gives the pupils who visited at least one place. For exactly one the \\(9\\) must come off twice: \\(37 − 18 = 19\\).",
        "misconceptionId": "G6-OVERLAP:d2-A"
      },
      {
        "text": "\\(19\\) pupils",
        "correct": true,
        "feedback": "Correct. Only the fort is \\(22 − 9 = 13\\) and only the museum is \\(15 − 9 = 6\\), so \\(13 + 6 = 19\\) pupils visited exactly one place."
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Found the pupils who visited only the fort, \\(22 − 9 = 13\\), and stopped before adding the pupils who visited only the museum. Those are \\(15 − 9 = 6\\), and \\(13 + 6 = 19\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(37\\) pupils",
        "correct": false,
        "feedback": "Chose \\(37\\) pupils. Added \\(22 + 15 = 37\\) and stopped, which counts each of the \\(9\\) who visited both places twice. Taking them off twice gives \\(37 − 9 − 9 = 19\\).",
        "misconceptionId": "G6-OVERLAP:d2-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies to sorting pupils into cases that do not overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d2-A",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took \\(22 + 15 = 37\\) and subtracted the \\(9\\) once, \\(37 − 9 = 28\\), which gives the pupils who visited at least one place.",
        "remediation": "For exactly one the \\(9\\) must come off twice: \\(37 − 18 = 19\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the pupils who visited only the fort, \\(22 − 9 = 13\\), and stopped before adding the pupils who visited only the museum.",
        "remediation": "Those are \\(15 − 9 = 6\\), and \\(13 + 6 = 19\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d2-D",
        "description": "Chose \\(37\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(22 + 15 = 37\\) and stopped, which counts each of the \\(9\\) who visited both places twice.",
        "remediation": "Taking them off twice gives \\(37 − 9 − 9 = 19\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A shop has \\(3\\) cotton kurtas and \\(2\\) silk kurtas. Each cotton kurta goes with \\(5\\) dupattas and each silk kurta with \\(3\\) dupattas. An outfit is one kurta with one dupatta. How many different outfits are possible?",
    "options": [
      {
        "text": "\\(25\\) outfits",
        "correct": false,
        "feedback": "Chose \\(25\\) outfits. Gave all \\(5\\) kurtas the \\(5\\) dupattas that cotton kurtas have, \\(5 × 5 = 25\\), but silk kurtas have only \\(3\\), so the dupattas depend on the kind: \\(3 × 5 = 15\\) and \\(2 × 3 = 6\\), and \\(15 + 6 = 21\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(15\\) outfits",
        "correct": false,
        "feedback": "Chose \\(15\\) outfits. Worked out only the cotton kurtas, \\(3 × 5 = 15\\), and left out the silk kurtas, which add \\(2 × 3 = 6\\) more outfits: \\(15 + 6 = 21\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(13\\) outfits",
        "correct": false,
        "feedback": "Chose \\(13\\) outfits. Added every count, \\(3 + 5 + 2 + 3 = 13\\), but each kurta goes with each of its own dupattas, so each kind multiplies first: \\(15 + 6 = 21\\).",
        "misconceptionId": "G6-CASEWORK:d3-C"
      },
      {
        "text": "\\(21\\) outfits",
        "correct": true,
        "feedback": "Correct. The dupattas depend on the kind of kurta, so count kind by kind: cotton \\(3 × 5 = 15\\) outfits, silk \\(2 × 3 = 6\\) outfits, and the kinds are separate cases, so \\(15 + 6 = 21\\) outfits."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d3-A",
        "description": "Chose \\(25\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave all \\(5\\) kurtas the \\(5\\) dupattas that cotton kurtas have, \\(5 × 5 = 25\\), but silk kurtas have only \\(3\\), so the dupattas depend on the kind: \\(3 × 5 = 15\\) and \\(2 × 3 = 6\\), and \\(15 + 6 = 21\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(15\\) outfits",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out only the cotton kurtas, \\(3 × 5 = 15\\), and left out the silk kurtas, which add \\(2 × 3 = 6\\) more outfits: \\(15 + 6 = 21\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-CASEWORK:d3-C",
        "description": "Chose \\(13\\) outfits",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added every count, \\(3 + 5 + 2 + 3 = 13\\), but each kurta goes with each of its own dupattas, so each kind multiplies first: \\(15 + 6 = 21\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Rani claims that if the sum of two different whole numbers is even, then both numbers are even. Which pair of numbers shows the claim is false?",
    "options": [
      {
        "text": "\\(3\\) and \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 5 = 8\\) is even, yet \\(3\\) and \\(5\\) are both odd, so the sum is even without both numbers being even."
      },
      {
        "text": "\\(4\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(8\\). Added \\(4 + 8 = 12\\), which is even, and both numbers are even, so the pair agrees with the claim. A pair that breaks it needs an even sum with a number that is odd.",
        "misconceptionId": "G6-OVERLAP:d4-B"
      },
      {
        "text": "\\(2\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(9\\). Spotted that \\(9\\) is odd and stopped there, forgetting the claim only applies when the sum is even. \\(2 + 9 = 11\\) is odd, so the claim says nothing about this pair.",
        "misconceptionId": "G6-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(6\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(3\\). Multiplied \\(3 × 6 = 18\\), which is even with an odd number in the pair, but the claim is about the sum. \\(3 + 6 = 9\\) is odd, so the claim says nothing about this pair.",
        "misconceptionId": "G6-COUNTEREX:d4-D"
      }
    ],
    "backward": "Chapter 1 of this grade for odd and even sums; TWM.\\(04\\) applies, one example that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d4-B",
        "description": "Chose \\(4\\) and \\(8\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(4 + 8 = 12\\), which is even, and both numbers are even, so the pair agrees with the claim.",
        "remediation": "A pair that breaks it needs an even sum with a number that is odd."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-C",
        "description": "Chose \\(2\\) and \\(9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Spotted that \\(9\\) is odd and stopped there, forgetting the claim only applies when the sum is even.",
        "remediation": "\\(2 + 9 = 11\\) is odd, so the claim says nothing about this pair."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d4-D",
        "description": "Chose \\(6\\) and \\(3\\)",
        "rootCause": "Claim Accepted Without Checking It — Multiplied \\(3 × 6 = 18\\), which is even with an odd number in the pair, but the claim is about the sum.",
        "remediation": "\\(3 + 6 = 9\\) is odd, so the claim says nothing about this pair."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Four pupils, Tej, Sana, Rohan and Pooja, may serve on a committee of either \\(2\\) or \\(3\\) different pupils, and the same names in a different order are the same committee. How many committees are possible?",
    "options": [
      {
        "text": "\\(18\\) committees",
        "correct": false,
        "feedback": "Chose \\(18\\) committees. Counted the \\(2\\)-pupil committees as \\(6\\), but divided the ordered triples by \\(2\\) only, \\(4 × 3 × 2 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(6 + 12 = 18\\). Each \\(3\\)-pupil committee is written in \\(6\\) orders: \\(24 ÷ 6 = 4\\), so \\(6 + 4 = 10\\) committees.",
        "misconceptionId": "G6-COUNT:d5-A"
      },
      {
        "text": "\\(6\\) committees",
        "correct": false,
        "feedback": "Chose \\(6\\) committees. Listed the committees of \\(2\\) pupils only (TS, TR, TP, SR, SP, RP), so the case of \\(3\\) pupils was missed. Each \\(3\\)-pupil committee leaves one pupil out, so there are \\(4\\) of them: \\(6 + 4 = 10\\) committees.",
        "misconceptionId": "G6-CASEWORK:d5-B"
      },
      {
        "text": "\\(10\\) committees",
        "correct": true,
        "feedback": "Correct. Split by size. Size \\(2\\), so \\(4 × 3 = 12\\) ordered pairs, and \\(12 ÷ 2 = 6\\) committees. Size \\(3\\): leave one pupil out, \\(4\\) committees. The sizes cannot overlap, so \\(6 + 4 = 10\\) committees."
      },
      {
        "text": "\\(36\\) committees",
        "correct": false,
        "feedback": "Chose \\(36\\) committees. Counted names in order: \\(4 × 3 = 12\\) pairs and \\(4 × 3 × 2 = 24\\) triples, so \\(12 + 24 = 36\\). The same names in another order are one committee: \\(6 + 4 = 10\\) committees.",
        "misconceptionId": "G6-ORDERMATTERS:d5-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d5-A",
        "description": "Chose \\(18\\) committees",
        "rootCause": "Counting Off-By-One — Counted the \\(2\\)-pupil committees as \\(6\\), but divided the ordered triples by \\(2\\) only, \\(4 × 3 × 2 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(6 + 12 = 18\\).",
        "remediation": "Each \\(3\\)-pupil committee is written in \\(6\\) orders: \\(24 ÷ 6 = 4\\), so \\(6 + 4 = 10\\) committees."
      },
      {
        "misconceptionId": "G6-CASEWORK:d5-B",
        "description": "Chose \\(6\\) committees",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Listed the committees of \\(2\\) pupils only (TS, TR, TP, SR, SP, RP), so the case of \\(3\\) pupils was missed.",
        "remediation": "Each \\(3\\)-pupil committee leaves one pupil out, so there are \\(4\\) of them: \\(6 + 4 = 10\\) committees."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:d5-D",
        "description": "Chose \\(36\\) committees",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Counted names in order: \\(4 × 3 = 12\\) pairs and \\(4 × 3 × 2 = 24\\) triples, so \\(12 + 24 = 36\\).",
        "remediation": "The same names in another order are one committee: \\(6 + 4 = 10\\) committees."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A card is picked at random from \\(18\\) cards numbered \\(1\\) to \\(18\\). What is the probability that the number on it is a perfect square?",
    "options": [
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{9}\\). Counted the \\(14\\) cards that are not squares as the favourable cards, \\(\\frac{14}{18} = \\frac{7}{9}\\), so it found the probability of a number that is not a square. The squares are \\(4\\) cards, so \\(\\frac{4}{18} = \\frac{2}{9}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-A"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Listed the squares \\(1\\), \\(4\\) and \\(9\\) and stopped, so it counted \\(3\\) squares and missed \\(16\\). Then \\(\\frac{3}{18} = \\frac{1}{6}\\). With \\(4\\) squares the fraction is \\(\\frac{4}{18} = \\frac{2}{9}\\).",
        "misconceptionId": "G6-COUNT:d6-B"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Divided the \\(4\\) square cards by the \\(14\\) cards that are not squares, \\(\\frac{4}{14} = \\frac{2}{7}\\), which compares squares with the rest. All \\(18\\) cards are possible picks, so \\(\\frac{4}{18} = \\frac{2}{9}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-C"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. The squares from \\(1\\) to \\(18\\) are \\(1 × 1 = 1\\), \\(2 × 2 = 4\\), \\(3 × 3 = 9\\) and \\(4 × 4 = 16\\), which is \\(4\\) cards. All \\(18\\) cards are possible, so \\(\\frac{4}{18} = \\frac{2}{9}\\) in lowest terms."
      }
    ],
    "backward": "Chapter 4 of this grade reduced a fraction to lowest terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d6-A",
        "description": "Chose \\(\\frac{7}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the \\(14\\) cards that are not squares as the favourable cards, \\(\\frac{14}{18} = \\frac{7}{9}\\), so it found the probability of a number that is not a square.",
        "remediation": "The squares are \\(4\\) cards, so \\(\\frac{4}{18} = \\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d6-B",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Counting Off-By-One — Listed the squares \\(1\\), \\(4\\) and \\(9\\) and stopped, so it counted \\(3\\) squares and missed \\(16\\).",
        "remediation": "Then \\(\\frac{3}{18} = \\frac{1}{6}\\). With \\(4\\) squares the fraction is \\(\\frac{4}{18} = \\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d6-C",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Divided the \\(4\\) square cards by the \\(14\\) cards that are not squares, \\(\\frac{4}{14} = \\frac{2}{7}\\), which compares squares with the rest.",
        "remediation": "All \\(18\\) cards are possible picks, so \\(\\frac{4}{18} = \\frac{2}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "A beetle walks from the start to the finish along grid lines, moving only right or up, and cannot enter the blocked point. Points are named (across, up) from the start. How many different paths can it take? Grid (\\(2\\) across, \\(2\\) up): start bottom-left, finish top-right; blocked (\\(1\\), \\(1\\))",
    "options": [
      {
        "text": "\\(2\\) paths",
        "correct": true,
        "feedback": "Correct. Paths that pass through (\\(1\\), \\(1\\)) are RURU, RUUR, URRU and URUR, so they are out. The paths that go round the corner are RRUU and UURR, so \\(2\\) paths."
      },
      {
        "text": "\\(6\\) paths",
        "correct": false,
        "feedback": "Chose \\(6\\) paths. Counted every path from the start to the finish and ignored the blocked point (\\(1\\), \\(1\\)). Four of the \\(6\\) paths pass through (\\(1\\), \\(1\\)), so they are not allowed, and \\(6 − 4 = 2\\) paths.",
        "misconceptionId": "G6-CONDITION:d7-B"
      },
      {
        "text": "\\(4\\) paths",
        "correct": false,
        "feedback": "Chose \\(4\\) paths. Counted the paths that pass through the blocked point (\\(1\\), \\(1\\)) instead of the paths that avoid it. Four of the \\(6\\) paths use (\\(1\\), \\(1\\)), so \\(6 − 4 = 2\\) paths avoid it.",
        "misconceptionId": "G6-PATHS:d7-C"
      },
      {
        "text": "\\(1\\) path",
        "correct": false,
        "feedback": "Chose \\(1\\) path. Found only RRUU, along the bottom and up the right side, and missed UURR, up the left side and along the top. Both of these avoid (\\(1\\), \\(1\\)), so \\(1 + 1 = 2\\) paths.",
        "misconceptionId": "G6-INCOMPLETE:d7-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:d7-B",
        "description": "Chose \\(6\\) paths",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Counted every path from the start to the finish and ignored the blocked point (\\(1\\), \\(1\\)).",
        "remediation": "Four of the \\(6\\) paths pass through (\\(1\\), \\(1\\)), so they are not allowed, and \\(6 − 4 = 2\\) paths."
      },
      {
        "misconceptionId": "G6-PATHS:d7-C",
        "description": "Chose \\(4\\) paths",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Counted the paths that pass through the blocked point (\\(1\\), \\(1\\)) instead of the paths that avoid it.",
        "remediation": "Four of the \\(6\\) paths use (\\(1\\), \\(1\\)), so \\(6 − 4 = 2\\) paths avoid it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-D",
        "description": "Chose \\(1\\) path",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only RRUU, along the bottom and up the right side, and missed UURR, up the left side and along the top.",
        "remediation": "Both of these avoid (\\(1\\), \\(1\\)), so \\(1 + 1 = 2\\) paths."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "A trekking group has \\(30\\) members. \\(12\\) do not carry a rope and \\(14\\) do not carry a torch. Each member may carry both, one or neither. What is the least possible number of members who carry both?",
    "options": [
      {
        "text": "\\(0\\) members",
        "correct": false,
        "feedback": "Chose \\(0\\) members. Set the overlap to \\(0\\), as if the two groups can avoid each other, but \\(18\\) members carry a rope and \\(16\\) carry a torch, and \\(18 + 16 = 34\\) is more than the \\(30\\) members, so some carry both.",
        "misconceptionId": "G6-BOUNDS:d8-A"
      },
      {
        "text": "\\(4\\) members",
        "correct": true,
        "feedback": "Correct. \\(30 − 12 = 18\\) carry a rope and \\(30 − 14 = 16\\) carry a torch, so the two groups hold \\(18 + 16 = 34\\) places for \\(30\\) members, and at least \\(34 − 30 = 4\\) carry both."
      },
      {
        "text": "\\(26\\) members",
        "correct": false,
        "feedback": "Chose \\(26\\) members. Added the two not-carrying counts, \\(12 + 14 = 26\\), which counts members who miss an item and not members who carry both. The carriers are \\(30 − 12 = 18\\) and \\(30 − 14 = 16\\), and \\(18 + 16 − 30 = 4\\).",
        "misconceptionId": "G6-OVERLAP:d8-C"
      },
      {
        "text": "\\(16\\) members",
        "correct": false,
        "feedback": "Chose \\(16\\) members. Took the size of the smaller group, the \\(16\\) with a torch, as the overlap, but that is the greatest the overlap could be, not the least. The least comes from \\(18 + 16 − 30 = 4\\).",
        "misconceptionId": "G6-BOUNDS:d8-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies to explaining why some members must overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BOUNDS:d8-A",
        "description": "Chose \\(0\\) members",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Set the overlap to \\(0\\), as if the two groups can avoid each other, but \\(18\\) members carry a rope and \\(16\\) carry a torch, and \\(18 + 16 = 34\\) is more than the \\(30\\) members, so some carry both.",
        "remediation": "Least overlap: the two totals added minus the whole group (or 0). Greatest overlap: the smaller group, unless another condition caps it."
      },
      {
        "misconceptionId": "G6-OVERLAP:d8-C",
        "description": "Chose \\(26\\) members",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two not-carrying counts, \\(12 + 14 = 26\\), which counts members who miss an item and not members who carry both.",
        "remediation": "The carriers are \\(30 − 12 = 18\\) and \\(30 − 14 = 16\\), and \\(18 + 16 − 30 = 4\\)."
      },
      {
        "misconceptionId": "G6-BOUNDS:d8-D",
        "description": "Chose \\(16\\) members",
        "rootCause": "Overlap Bound Misjudged (Least and Greatest) — Took the size of the smaller group, the \\(16\\) with a torch, as the overlap, but that is the greatest the overlap could be, not the least.",
        "remediation": "The least comes from \\(18 + 16 − 30 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A scooter number plate has one digit from \\(1\\) to \\(6\\) followed by two different letters from A, B, C, D, in order. How many different plates are possible?",
    "options": [
      {
        "text": "\\(72\\) plates",
        "correct": true,
        "feedback": "Correct. The digit has \\(6\\) choices, the first letter \\(4\\), and the second letter \\(3\\) because one letter is used, so \\(6 × 4 × 3 = 72\\) plates."
      },
      {
        "text": "\\(96\\) plates",
        "correct": false,
        "feedback": "Chose \\(96\\) plates. Gave the second letter all \\(4\\) choices, \\(6 × 4 × 4 = 96\\), but the two letters must be different, so the second letter has only \\(3\\) choices: \\(6 × 4 × 3 = 72\\).",
        "misconceptionId": "G6-REPEATRULE:d9-B"
      },
      {
        "text": "\\(13\\) plates",
        "correct": false,
        "feedback": "Chose \\(13\\) plates. Added the choices, \\(6 + 4 + 3 = 13\\), but each choice opens all the later ones, so they multiply: \\(6 × 4 × 3 = 72\\).",
        "misconceptionId": "G6-PRODRULE:d9-C"
      },
      {
        "text": "\\(24\\) plates",
        "correct": false,
        "feedback": "Chose \\(24\\) plates. Multiplied the digit by the first letter, \\(6 × 4 = 24\\), and left out the second letter, which multiplies in as well: \\(24 × 3 = 72\\).",
        "misconceptionId": "G6-INCOMPLETE:d9-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:d9-B",
        "description": "Chose \\(96\\) plates",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Gave the second letter all \\(4\\) choices, \\(6 × 4 × 4 = 96\\), but the two letters must be different, so the second letter has only \\(3\\) choices: \\(6 × 4 × 3 = 72\\).",
        "remediation": "If items must be different, each later place has one fewer choice; if repeats are allowed, every place keeps all its choices."
      },
      {
        "misconceptionId": "G6-PRODRULE:d9-C",
        "description": "Chose \\(13\\) plates",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices, \\(6 + 4 + 3 = 13\\), but each choice opens all the later ones, so they multiply: \\(6 × 4 × 3 = 72\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d9-D",
        "description": "Chose \\(24\\) plates",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the digit by the first letter, \\(6 × 4 = 24\\), and left out the second letter, which multiplies in as well: \\(24 × 3 = 72\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A bag holds \\(9\\) marbles, each red, blue or green. Exactly \\(4\\) are red and at least \\(3\\) are blue. Which statement must be true?",
    "options": [
      {
        "text": "Exactly \\(2\\) marbles are green",
        "correct": false,
        "feedback": "Chose Exactly \\(2\\) marbles are green. Read \"at least \\(3\\) blue\" as \"exactly \\(3\\) blue\", which would leave \\(9 − 4 − 3 = 2\\) green. With \\(4\\) or \\(5\\) blue marbles there are fewer green ones, so exactly \\(2\\) need not hold.",
        "misconceptionId": "G6-ATLEAST:d10-A"
      },
      {
        "text": "At most \\(2\\) marbles are green",
        "correct": true,
        "feedback": "Correct. Red leaves \\(9 − 4 = 5\\) marbles, and at least \\(3\\) of those are blue, so \\(5 − 3 = 2\\) or fewer are green."
      },
      {
        "text": "At least \\(2\\) marbles are green",
        "correct": false,
        "feedback": "Chose At least \\(2\\) marbles are green. Worked out the \\(2\\) correctly but read it as \"at least\", the wrong direction. More blue marbles mean fewer green ones, so green is at most \\(2\\).",
        "misconceptionId": "G6-ATLEAST:d10-C"
      },
      {
        "text": "At most \\(3\\) marbles are blue",
        "correct": false,
        "feedback": "Chose At most \\(3\\) marbles are blue. Read \"at least \\(3\\) blue\" as \"at most \\(3\\) blue\", flipping the direction. A bag with \\(4\\) blue marbles fits the facts, and then at most \\(3\\) is false.",
        "misconceptionId": "G6-ATLEAST:d10-D"
      }
    ],
    "backward": "No Stage 7 objective covers at least and at most; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ATLEAST:d10-A",
        "description": "Chose Exactly \\(2\\) marbles are green",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at least \\(3\\) blue\" as \"exactly \\(3\\) blue\", which would leave \\(9 − 4 − 3 = 2\\) green.",
        "remediation": "With \\(4\\) or \\(5\\) blue marbles there are fewer green ones, so exactly \\(2\\) need not hold."
      },
      {
        "misconceptionId": "G6-ATLEAST:d10-C",
        "description": "Chose At least \\(2\\) marbles are green",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Worked out the \\(2\\) correctly but read it as \"at least\", the wrong direction.",
        "remediation": "More blue marbles mean fewer green ones, so green is at most \\(2\\)."
      },
      {
        "misconceptionId": "G6-ATLEAST:d10-D",
        "description": "Chose At most \\(3\\) marbles are blue",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at least \\(3\\) blue\" as \"at most \\(3\\) blue\", flipping the direction.",
        "remediation": "A bag with \\(4\\) blue marbles fits the facts, and then at most \\(3\\) is false."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A teacher writes every two-digit number, \\(10\\) to \\(99\\), and rubs out the multiples of \\(7\\). How many numbers are left?",
    "options": [
      {
        "text": "\\(13\\) numbers",
        "correct": false,
        "feedback": "Chose \\(13\\) numbers. Counted the multiples of \\(7\\) that have two digits, \\(14\\) to \\(98\\), and gave them as the answer instead of taking them from the \\(90\\) numbers. \\(90 − 13 = 77\\), so \\(77\\) numbers.",
        "misconceptionId": "G6-COMPLEMENT:d11-A"
      },
      {
        "text": "\\(76\\) numbers",
        "correct": false,
        "feedback": "Chose \\(76\\) numbers. Counted the multiples of \\(7\\) as \\(98 ÷ 7 = 14\\), which includes \\(7\\) itself, then took \\(90 − 14 = 76\\). But \\(7\\) is not a two-digit number: \\(14 − 1 = 13\\), and \\(90 − 13 = 77\\), so \\(77\\) numbers.",
        "misconceptionId": "G6-COUNT:d11-B"
      },
      {
        "text": "\\(78\\) numbers",
        "correct": false,
        "feedback": "Chose \\(78\\) numbers. Divided \\(90\\) by \\(7\\) and kept the whole part, \\(12\\), as the number of multiples, then took \\(90 − 12 = 78\\). The two-digit multiples run from \\(14\\) to \\(98\\) and there are \\(13\\), so \\(90 − 13 = 77\\), so \\(77\\) numbers.",
        "misconceptionId": "G6-OTHER:d11-C"
      },
      {
        "text": "\\(77\\) numbers",
        "correct": true,
        "feedback": "Correct. There are \\(90\\) two-digit numbers. The multiples of \\(7\\) up to \\(98\\) number \\(98 ÷ 7 = 14\\), and \\(7\\) itself is not two-digit, so \\(14 − 1 = 13\\) are rubbed out. \\(90 − 13 = 77\\) numbers."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:d11-A",
        "description": "Chose \\(13\\) numbers",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the multiples of \\(7\\) that have two digits, \\(14\\) to \\(98\\), and gave them as the answer instead of taking them from the \\(90\\) numbers.",
        "remediation": "\\(90 − 13 = 77\\), so \\(77\\) numbers."
      },
      {
        "misconceptionId": "G6-COUNT:d11-B",
        "description": "Chose \\(76\\) numbers",
        "rootCause": "Counting Off-By-One — Counted the multiples of \\(7\\) as \\(98 ÷ 7 = 14\\), which includes \\(7\\) itself, then took \\(90 − 14 = 76\\).",
        "remediation": "But \\(7\\) is not a two-digit number: \\(14 − 1 = 13\\), and \\(90 − 13 = 77\\), so \\(77\\) numbers."
      },
      {
        "misconceptionId": "G6-OTHER:d11-C",
        "description": "Chose \\(78\\) numbers",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(90\\) by \\(7\\) and kept the whole part, \\(12\\), as the number of multiples, then took \\(90 − 12 = 78\\).",
        "remediation": "The two-digit multiples run from \\(14\\) to \\(98\\) and there are \\(13\\), so \\(90 − 13 = 77\\), so \\(77\\) numbers."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A set is one sari and one dupatta, any sari with any dupatta. With \\(5\\) saris there are \\(35\\) different sets. Two new dupattas arrive. How many different sets are there now?",
    "options": [
      {
        "text": "\\(37\\) sets",
        "correct": false,
        "feedback": "Chose \\(37\\) sets. Added the \\(2\\) new dupattas to the \\(35\\) sets, \\(35 + 2 = 37\\), but each new dupatta makes a set with every sari. Each of the \\(5\\) saris goes with \\(2\\) more dupattas, so \\(5 × 2 = 10\\) new sets and \\(35 + 10 = 45\\) sets.",
        "misconceptionId": "G6-PRODRULE:d12-A"
      },
      {
        "text": "\\(10\\) sets",
        "correct": false,
        "feedback": "Chose \\(10\\) sets. Multiplied \\(5 × 2 = 10\\) to count only the sets with the \\(2\\) new dupattas, and left out the \\(35\\) sets already there. All the sets are \\(35 + 10 = 45\\) sets.",
        "misconceptionId": "G6-INCOMPLETE:d12-B"
      },
      {
        "text": "\\(45\\) sets",
        "correct": true,
        "feedback": "Correct. Work back: \\(35 ÷ 5 = 7\\) dupattas. Two more makes \\(7 + 2 = 9\\). Each of the \\(5\\) saris goes with each of them, so \\(5 × 9 = 45\\) sets."
      },
      {
        "text": "\\(63\\) sets",
        "correct": false,
        "feedback": "Chose \\(63\\) sets. Multiplied the old dupatta count by the new one, \\(7 × 9 = 63\\), but a set also has one sari. Multiply the \\(5\\) saris by the \\(9\\) dupattas: \\(5 × 9 = 45\\) sets.",
        "misconceptionId": "G6-PRODRULE:d12-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d12-A",
        "description": "Chose \\(37\\) sets",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the \\(2\\) new dupattas to the \\(35\\) sets, \\(35 + 2 = 37\\), but each new dupatta makes a set with every sari.",
        "remediation": "Each of the \\(5\\) saris goes with \\(2\\) more dupattas, so \\(5 × 2 = 10\\) new sets and \\(35 + 10 = 45\\) sets."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-B",
        "description": "Chose \\(10\\) sets",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 2 = 10\\) to count only the sets with the \\(2\\) new dupattas, and left out the \\(35\\) sets already there.",
        "remediation": "All the sets are \\(35 + 10 = 45\\) sets."
      },
      {
        "misconceptionId": "G6-PRODRULE:d12-D",
        "description": "Chose \\(63\\) sets",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Multiplied the old dupatta count by the new one, \\(7 × 9 = 63\\), but a set also has one sari.",
        "remediation": "Multiply the \\(5\\) saris by the \\(9\\) dupattas: \\(5 × 9 = 45\\) sets."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "Kabir lists each pair of two different players from A, B, C and D, where AB and BA are the same pair, and counts them. Which line contains the first mistake? List: A, B, C, D Line \\(1\\): New pairs with A: AB, AC, AD, which is \\(3\\) pairs. Line \\(2\\): New pairs with B: BA, BC, BD, which is \\(3\\) pairs. Line \\(3\\): New pairs with C: CA, CB, CD, which is \\(3\\) pairs. Line \\(4\\): \\(3 + 3 + 3 = 9\\) pairs.",
    "options": [
      {
        "text": "Line \\(1\\) (New pairs with A: AB, AC, AD, which is \\(3\\) pairs)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (New pairs with A: AB, AC, AD, which is \\(3\\) pairs). Doubted the first line because A seems to pair with everyone, but AB, AC and AD are \\(3\\) different pairs and none repeats yet. The first repeated pair appears in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d13-A"
      },
      {
        "text": "Line \\(4\\) (\\(3 + 3 + 3 = 9\\) pairs)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(3 + 3 + 3 = 9\\) pairs). Blamed the total because \\(9\\) seemed too many pairs for four players, but \\(3 + 3 + 3 = 9\\) is true for the numbers on its lines. The mistake is earlier, where BA repeated the pair AB.",
        "misconceptionId": "G6-LINEJUDGE:d13-B"
      },
      {
        "text": "Line \\(3\\) (New pairs with C: CA, CB, CD, which is \\(3\\) pairs)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (New pairs with C: CA, CB, CD, which is \\(3\\) pairs). Spotted that CA and CB repeat pairs already counted, which is true, but Line \\(2\\) already repeated AB as BA. Line \\(3\\) is therefore not the first mistake.",
        "misconceptionId": "G6-REPEATRULE:d13-C"
      },
      {
        "text": "Line \\(2\\) (New pairs with B: BA, BC, BD, which is \\(3\\) pairs)",
        "correct": true,
        "feedback": "Correct. BA is the same pair as AB, already counted in Line \\(1\\): B adds only BC and BD, which is \\(2\\) pairs. Line \\(2\\) is the first mistake."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d13-A",
        "description": "Chose Line \\(1\\) (New pairs with A: AB, AC, AD, which is \\(3\\) pairs)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the first line because A seems to pair with everyone, but AB, AC and AD are \\(3\\) different pairs and none repeats yet.",
        "remediation": "The first repeated pair appears in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d13-B",
        "description": "Chose Line \\(4\\) (\\(3 + 3 + 3 = 9\\) pairs)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the total because \\(9\\) seemed too many pairs for four players, but \\(3 + 3 + 3 = 9\\) is true for the numbers on its lines.",
        "remediation": "The mistake is earlier, where BA repeated the pair AB."
      },
      {
        "misconceptionId": "G6-REPEATRULE:d13-C",
        "description": "Chose Line \\(3\\) (New pairs with C: CA, CB, CD, which is \\(3\\) pairs)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Spotted that CA and CB repeat pairs already counted, which is true, but Line \\(2\\) already repeated AB as BA.",
        "remediation": "Line \\(3\\) is therefore not the first mistake."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "A fair stall served \\(35\\) people. \\(21\\) had jalebi in all, \\(18\\) had samosa in all and \\(4\\) had neither. Each person had jalebi, samosa, both or neither. How many people had both?",
    "options": [
      {
        "text": "\\(14\\) people",
        "correct": false,
        "feedback": "Chose \\(14\\) people. Took the people who did not have jalebi, \\(35 − 21 = 14\\), as the overlap, but those people are outside the jalebi group. The overlap needs \\(35 − 4 = 31\\), then \\(21 + 18 = 39\\) and \\(39 − 31 = 8\\).",
        "misconceptionId": "G6-OVERLAP:d14-A"
      },
      {
        "text": "\\(4\\) people",
        "correct": false,
        "feedback": "Chose \\(4\\) people. Compared \\(21 + 18 = 39\\) with all \\(35\\) people instead of the \\(31\\) who had a snack, so \\(39 − 35 = 4\\) still contains the people who had neither. Against \\(31\\) the gap is \\(39 − 31 = 8\\).",
        "misconceptionId": "G6-OVERLAP:d14-B"
      },
      {
        "text": "\\(8\\) people",
        "correct": true,
        "feedback": "Correct. \\(35 − 4 = 31\\) people had at least one snack, \\(21 + 18 = 39\\), and \\(39 − 31 = 8\\), so \\(8\\) people had both."
      },
      {
        "text": "\\(3\\) people",
        "correct": false,
        "feedback": "Chose \\(3\\) people. Took the difference of the two snack counts, \\(21 − 18 = 3\\), which compares the snacks with each other and not with the \\(31\\) people who had one. Then \\(21 + 18 = 39\\) and \\(39 − 31 = 8\\).",
        "misconceptionId": "G6-COMPARE:d14-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies to recording the people who had a snack before comparing the totals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d14-A",
        "description": "Chose \\(14\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the people who did not have jalebi, \\(35 − 21 = 14\\), as the overlap, but those people are outside the jalebi group.",
        "remediation": "The overlap needs \\(35 − 4 = 31\\), then \\(21 + 18 = 39\\) and \\(39 − 31 = 8\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d14-B",
        "description": "Chose \\(4\\) people",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Compared \\(21 + 18 = 39\\) with all \\(35\\) people instead of the \\(31\\) who had a snack, so \\(39 − 35 = 4\\) still contains the people who had neither.",
        "remediation": "Against \\(31\\) the gap is \\(39 − 31 = 8\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d14-D",
        "description": "Chose \\(3\\) people",
        "rootCause": "Values Not Actually Compared — Took the difference of the two snack counts, \\(21 − 18 = 3\\), which compares the snacks with each other and not with the \\(31\\) people who had one.",
        "remediation": "Then \\(21 + 18 = 39\\) and \\(39 − 31 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Zoya counts the ways to give gold, silver and bronze to \\(3\\) of \\(5\\) runners, one prize each. Which line contains the first mistake? Line \\(1\\): gold: \\(5\\) runners Line \\(2\\): silver: \\(5\\) runners Line \\(3\\): bronze: \\(3\\) runners Line \\(4\\): ways: \\(5 × 5 × 3 = 75\\)",
    "options": [
      {
        "text": "Line \\(2\\) (silver: \\(5\\) runners)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) lets all \\(5\\) runners in again, but the gold winner cannot also win silver, so silver has \\(4\\) runners and the total should be \\(5 × 4 × 3 = 60\\). Lines \\(1\\), \\(3\\) and \\(4\\) follow correctly from the numbers given."
      },
      {
        "text": "Line \\(1\\) (gold: \\(5\\) runners)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (gold: \\(5\\) runners). Counted the runners, \\(5\\) of them, and found that any one can win gold, so Line \\(1\\) is right. The first wrong line is Line \\(2\\), which should say \\(4\\) runners.",
        "misconceptionId": "G6-COUNT:d15-B"
      },
      {
        "text": "Line \\(3\\) (bronze: \\(3\\) runners)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (bronze: \\(3\\) runners). Doubted the \\(3\\) because Line \\(2\\) said \\(5\\), but after gold and silver go to two runners \\(5 − 2 = 3\\) runners remain, so Line \\(3\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d15-C"
      },
      {
        "text": "Line \\(4\\) (ways: \\(5 × 5 × 3 = 75\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (ways: \\(5 × 5 × 3 = 75\\)). Expected \\(5 × 5 × 5 = 125\\) and doubted the product, but \\(5 × 5 × 3 = 75\\) is the correct product of the three lines above it; the error entered at Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d15-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d15-B",
        "description": "Chose Line \\(1\\) (gold: \\(5\\) runners)",
        "rootCause": "Counting Off-By-One — Counted the runners, \\(5\\) of them, and found that any one can win gold, so Line \\(1\\) is right.",
        "remediation": "The first wrong line is Line \\(2\\), which should say \\(4\\) runners."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d15-C",
        "description": "Chose Line \\(3\\) (bronze: \\(3\\) runners)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted the \\(3\\) because Line \\(2\\) said \\(5\\), but after gold and silver go to two runners \\(5 − 2 = 3\\) runners remain, so Line \\(3\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d15-D",
        "description": "Chose Line \\(4\\) (ways: \\(5 × 5 × 3 = 75\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected \\(5 × 5 × 5 = 125\\) and doubted the product, but \\(5 × 5 × 3 = 75\\) is the correct product of the three lines above it; the error entered at Line \\(2\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Ananya had some cards. She gave \\(7\\) cards to Bhavna, then Charan doubled the cards Ananya had left. Ananya now has \\(18\\) cards. How many cards did Ananya have at the start?",
    "options": [
      {
        "text": "\\(25\\) cards",
        "correct": false,
        "feedback": "Chose \\(25\\) cards. Added \\(18 + 7 = 25\\), undoing the \\(7\\) cards given away but skipping the doubling. Charan doubled her cards, so that has to be undone first.",
        "misconceptionId": "G6-WORKBACK:d16-A"
      },
      {
        "text": "\\(16\\) cards",
        "correct": true,
        "feedback": "Correct. Undo the doubling first: \\(18 ÷ 2 = 9\\), so \\(9\\) cards. Then undo the \\(7\\) given away: \\(9 + 7 = 16\\), so \\(16\\) cards."
      },
      {
        "text": "\\(29\\) cards",
        "correct": false,
        "feedback": "Chose \\(29\\) cards. Doubled \\(18 × 2 = 36\\) and then took away \\(7\\) to get \\(29\\), working forward again instead of undoing each event. The doubling is undone by halving, not by doubling again.",
        "misconceptionId": "G6-WORKBACK:d16-C"
      },
      {
        "text": "\\(9\\) cards",
        "correct": false,
        "feedback": "Chose \\(9\\) cards. Halved \\(18 ÷ 2 = 9\\) to undo the doubling and stopped, forgetting the \\(7\\) cards Ananya gave to Bhavna. Those \\(7\\) must be added back.",
        "misconceptionId": "G6-WORKBACK:d16-D"
      }
    ],
    "backward": "Chapter 7 of this grade, undoing each operation in reverse order; TWM.\\(07\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d16-A",
        "description": "Chose \\(25\\) cards",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(18 + 7 = 25\\), undoing the \\(7\\) cards given away but skipping the doubling.",
        "remediation": "Charan doubled her cards, so that has to be undone first."
      },
      {
        "misconceptionId": "G6-WORKBACK:d16-C",
        "description": "Chose \\(29\\) cards",
        "rootCause": "Inverse Operation Not Used When Working Back — Doubled \\(18 × 2 = 36\\) and then took away \\(7\\) to get \\(29\\), working forward again instead of undoing each event.",
        "remediation": "The doubling is undone by halving, not by doubling again."
      },
      {
        "misconceptionId": "G6-WORKBACK:d16-D",
        "description": "Chose \\(9\\) cards",
        "rootCause": "Inverse Operation Not Used When Working Back — Halved \\(18 ÷ 2 = 9\\) to undo the doubling and stopped, forgetting the \\(7\\) cards Ananya gave to Bhavna.",
        "remediation": "Those \\(7\\) must be added back."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A three-digit number cannot start with \\(0\\). How many three-digit numbers have digits that add up to \\(5\\)?",
    "options": [
      {
        "text": "\\(14\\) numbers",
        "correct": false,
        "feedback": "Chose \\(14\\) numbers. Added the cases for hundreds digit \\(1\\) to \\(4\\), \\(5 + 4 + 3 + 2 = 14\\), so the case of hundreds digit \\(5\\) (the number \\(500\\)) was missed. Add it: \\(14 + 1 = 15\\), so \\(15\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d17-A"
      },
      {
        "text": "\\(25\\) numbers",
        "correct": false,
        "feedback": "Chose \\(25\\) numbers. Multiplied \\(5 × 5 = 25\\), giving each of the \\(5\\) hundreds digits the \\(5\\) endings of the hundreds digit \\(1\\) case. Larger hundreds digits leave fewer endings: \\(5 + 4 + 3 + 2 + 1 = 15\\), so \\(15\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d17-B"
      },
      {
        "text": "\\(21\\) numbers",
        "correct": false,
        "feedback": "Chose \\(21\\) numbers. Counted hundreds digit \\(0\\) as a case too, \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), but a three-digit number cannot start with \\(0\\). Take that case away: \\(21 − 6 = 15\\), so \\(15\\) numbers.",
        "misconceptionId": "G6-CASEWORK:d17-C"
      },
      {
        "text": "\\(15\\) numbers",
        "correct": true,
        "feedback": "Correct. Split by the hundreds digit. Hundreds digit \\(1\\) leaves a sum of \\(4\\) for the other two digits, which gives \\(5\\) numbers; hundreds digits \\(2\\), \\(3\\), \\(4\\), \\(5\\) give \\(4\\), \\(3\\), \\(2\\), \\(1\\). The cases do not overlap: \\(5 + 4 + 3 + 2 + 1 = 15\\) numbers."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:d17-A",
        "description": "Chose \\(14\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the cases for hundreds digit \\(1\\) to \\(4\\), \\(5 + 4 + 3 + 2 = 14\\), so the case of hundreds digit \\(5\\) (the number \\(500\\)) was missed.",
        "remediation": "Add it: \\(14 + 1 = 15\\), so \\(15\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:d17-B",
        "description": "Chose \\(25\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied \\(5 × 5 = 25\\), giving each of the \\(5\\) hundreds digits the \\(5\\) endings of the hundreds digit \\(1\\) case.",
        "remediation": "Larger hundreds digits leave fewer endings: \\(5 + 4 + 3 + 2 + 1 = 15\\), so \\(15\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:d17-C",
        "description": "Chose \\(21\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted hundreds digit \\(0\\) as a case too, \\(6 + 5 + 4 + 3 + 2 + 1 = 21\\), but a three-digit number cannot start with \\(0\\).",
        "remediation": "Take that case away: \\(21 − 6 = 15\\), so \\(15\\) numbers."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A lunch set is either a curry and a bread, or a rice, a raita and a sweet, one item from each named group. The menu has \\(3\\) curries, \\(2\\) breads, \\(4\\) rices, \\(3\\) raitas and \\(2\\) sweets. How many different sets are there?",
    "options": [
      {
        "text": "\\(144\\) sets",
        "correct": false,
        "feedback": "Chose \\(144\\) sets. Multiplied all five group sizes, \\(3 × 2 × 4 × 3 × 2 = 144\\), as if a set used a curry, a bread, a rice, a raita and a sweet together. A set is one pattern or the other: \\(3 × 2 = 6\\) sets and \\(4 × 3 × 2 = 24\\) sets, and \\(6 + 24 = 30\\) sets.",
        "misconceptionId": "G6-PRODRULE:d18-A"
      },
      {
        "text": "\\(30\\) sets",
        "correct": true,
        "feedback": "Correct. Case \\(1\\), curry and bread: \\(3 × 2 = 6\\) sets. Case \\(2\\), rice, raita and sweet: \\(4 × 3 × 2 = 24\\) sets. No set belongs to both cases, so \\(6 + 24 = 30\\) sets."
      },
      {
        "text": "\\(14\\) sets",
        "correct": false,
        "feedback": "Chose \\(14\\) sets. Added the five group sizes, \\(3 + 2 + 4 + 3 + 2 = 14\\), instead of multiplying the choices inside each case. Each case multiplies, giving \\(6\\) sets and \\(24\\) sets, so \\(6 + 24 = 30\\) sets.",
        "misconceptionId": "G6-OPSWAP:d18-C"
      },
      {
        "text": "\\(6\\) sets",
        "correct": false,
        "feedback": "Chose \\(6\\) sets. Counted only the curry-and-bread case, \\(3 × 2 = 6\\), and left out the rice case. The rice case gives \\(4 × 3 × 2 = 24\\) sets, so \\(6 + 24 = 30\\) sets.",
        "misconceptionId": "G6-CASEWORK:d18-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(03\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PRODRULE:d18-A",
        "description": "Chose \\(144\\) sets",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Multiplied all five group sizes, \\(3 × 2 × 4 × 3 × 2 = 144\\), as if a set used a curry, a bread, a rice, a raita and a sweet together.",
        "remediation": "A set is one pattern or the other: \\(3 × 2 = 6\\) sets and \\(4 × 3 × 2 = 24\\) sets, and \\(6 + 24 = 30\\) sets."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-C",
        "description": "Chose \\(14\\) sets",
        "rootCause": "Wrong Operation Substituted — Added the five group sizes, \\(3 + 2 + 4 + 3 + 2 = 14\\), instead of multiplying the choices inside each case.",
        "remediation": "Each case multiplies, giving \\(6\\) sets and \\(24\\) sets, so \\(6 + 24 = 30\\) sets."
      },
      {
        "misconceptionId": "G6-CASEWORK:d18-D",
        "description": "Chose \\(6\\) sets",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Counted only the curry-and-bread case, \\(3 × 2 = 6\\), and left out the rice case.",
        "remediation": "The rice case gives \\(4 × 3 × 2 = 24\\) sets, so \\(6 + 24 = 30\\) sets."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "These one-way bus legs between towns have lengths in km. What is the shortest total length of a route from A to E? Routes: A to B \\(3\\), A to C \\(2\\), B to D \\(2\\), C to D \\(5\\), C to E \\(9\\), D to E \\(3\\)",
    "options": [
      {
        "text": "\\(8\\) km in total",
        "correct": true,
        "feedback": "Correct. The routes are A, B, D, E at \\(3 + 2 + 3 = 8\\) km; A, C, D, E at \\(2 + 5 + 3 = 10\\) km; and A, C, E at \\(2 + 9 = 11\\) km. The smallest total is \\(8\\) km."
      },
      {
        "text": "\\(11\\) km in total",
        "correct": false,
        "feedback": "Chose \\(11\\) km in total. Took the route with the fewest legs, A, C, E, which is \\(2 + 9 = 11\\) km, but the fewest legs is not the same as the shortest. Route A, B, D, E is \\(3 + 2 + 3 = 8\\) km.",
        "misconceptionId": "G6-PATHS:d19-B"
      },
      {
        "text": "\\(10\\) km in total",
        "correct": false,
        "feedback": "Chose \\(10\\) km in total. At each town took the shortest leg out of it: A to C is \\(2\\), then C to D is \\(5\\), then D to E is \\(3\\), so \\(2 + 5 + 3 = 10\\) km. A short first leg does not make a short route; A, B, D, E is \\(3 + 2 + 3 = 8\\) km.",
        "misconceptionId": "G6-PATHS:d19-C"
      },
      {
        "text": "\\(5\\) km in total",
        "correct": false,
        "feedback": "Chose \\(5\\) km in total. Added only the first two legs, \\(3 + 2 = 5\\), and stopped at D without reaching E. The route needs the last leg D to E as well, so \\(5 + 3 = 8\\) km.",
        "misconceptionId": "G6-PATHS:d19-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(06\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:d19-B",
        "description": "Chose \\(11\\) km in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took the route with the fewest legs, A, C, E, which is \\(2 + 9 = 11\\) km, but the fewest legs is not the same as the shortest.",
        "remediation": "Route A, B, D, E is \\(3 + 2 + 3 = 8\\) km."
      },
      {
        "misconceptionId": "G6-PATHS:d19-C",
        "description": "Chose \\(10\\) km in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — At each town took the shortest leg out of it: A to C is \\(2\\), then C to D is \\(5\\), then D to E is \\(3\\), so \\(2 + 5 + 3 = 10\\) km.",
        "remediation": "A short first leg does not make a short route; A, B, D, E is \\(3 + 2 + 3 = 8\\) km."
      },
      {
        "misconceptionId": "G6-PATHS:d19-D",
        "description": "Chose \\(5\\) km in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added only the first two legs, \\(3 + 2 = 5\\), and stopped at D without reaching E.",
        "remediation": "The route needs the last leg D to E as well, so \\(5 + 3 = 8\\) km."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "A class has \\(50\\) students. \\(22\\) study Hindi in all, \\(19\\) study Telugu in all and \\(7\\) study both. Each student studies Hindi, Telugu, both or neither. How many students study neither?",
    "options": [
      {
        "text": "\\(34\\) students",
        "correct": false,
        "feedback": "Chose \\(34\\) students. Found the students who study a language, \\(22 + 19 − 7 = 34\\), and stopped there. Those \\(34\\) study at least one language, so neither is \\(50 − 34 = 16\\).",
        "misconceptionId": "G6-OVERLAP:d20-A"
      },
      {
        "text": "\\(9\\) students",
        "correct": false,
        "feedback": "Chose \\(9\\) students. Took the two groups from the class, \\(22 + 19 = 41\\) and \\(50 − 41 = 9\\), which counts the \\(7\\) who study both twice. Taking them off once gives \\(41 − 7 = 34\\), and \\(50 − 34 = 16\\).",
        "misconceptionId": "G6-OVERLAP:d20-B"
      },
      {
        "text": "\\(16\\) students",
        "correct": true,
        "feedback": "Correct. \\(22 + 19 = 41\\) counts the \\(7\\) who study both twice, \\(41 − 7 = 34\\) study a language, and \\(50 − 34 = 16\\), so \\(16\\) students study neither."
      },
      {
        "text": "\\(23\\) students",
        "correct": false,
        "feedback": "Chose \\(23\\) students. Took the \\(7\\) off twice, \\(22 + 19 − 7 − 7 = 27\\), and then \\(50 − 27 = 23\\), but the \\(7\\) come off the sum only once. That gives \\(34\\) and \\(50 − 34 = 16\\).",
        "misconceptionId": "G6-OVERLAP:d20-D"
      }
    ],
    "backward": "From Chapter 12 of this grade, reading both, either and neither in a Venn display.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d20-A",
        "description": "Chose \\(34\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the students who study a language, \\(22 + 19 − 7 = 34\\), and stopped there.",
        "remediation": "Those \\(34\\) study at least one language, so neither is \\(50 − 34 = 16\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-B",
        "description": "Chose \\(9\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the two groups from the class, \\(22 + 19 = 41\\) and \\(50 − 41 = 9\\), which counts the \\(7\\) who study both twice.",
        "remediation": "Taking them off once gives \\(41 − 7 = 34\\), and \\(50 − 34 = 16\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d20-D",
        "description": "Chose \\(23\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(7\\) off twice, \\(22 + 19 − 7 − 7 = 27\\), and then \\(50 − 27 = 23\\), but the \\(7\\) come off the sum only once.",
        "remediation": "That gives \\(34\\) and \\(50 − 34 = 16\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A monitor and \\(4\\) friends sit on \\(5\\) chairs in a row, one on each. The monitor takes an end chair. Two arrangements differ if any child sits on a different chair. How many arrangements are possible?",
    "options": [
      {
        "text": "\\(120\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(120\\) arrangements. Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\), letting the monitor sit on any chair, but the monitor must take an end chair, so the first stage has \\(2\\) choices: \\(2 × 4 × 3 × 2 × 1 = 48\\).",
        "misconceptionId": "G6-CONDITION:d21-A"
      },
      {
        "text": "\\(12\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(12\\) arrangements. Added the choices, \\(2 + 4 + 3 + 2 + 1 = 12\\), but each choice opens all the later ones, so they multiply: \\(2 × 4 × 3 × 2 × 1 = 48\\).",
        "misconceptionId": "G6-PRODRULE:d21-B"
      },
      {
        "text": "\\(8\\) arrangements",
        "correct": false,
        "feedback": "Chose \\(8\\) arrangements. Multiplied \\(2 × 4 = 8\\), placing the monitor and only one friend, but the other \\(3\\) friends still have \\(3\\), \\(2\\) and \\(1\\) chairs to choose from: \\(8 × 3 × 2 × 1 = 48\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(48\\) arrangements",
        "correct": true,
        "feedback": "Correct. The monitor has \\(2\\) end chairs to choose from, then the \\(4\\) friends fill the other chairs in \\(4 × 3 × 2 × 1 = 24\\) ways, so \\(2 × 24 = 48\\) arrangements."
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(02\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CONDITION:d21-A",
        "description": "Chose \\(120\\) arrangements",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Multiplied \\(5 × 4 × 3 × 2 × 1 = 120\\), letting the monitor sit on any chair, but the monitor must take an end chair, so the first stage has \\(2\\) choices: \\(2 × 4 × 3 × 2 × 1 = 48\\).",
        "remediation": "Before multiplying, mark every condition (fixed first place, not last, must be even). Fix the restricted places first, then count the free ones."
      },
      {
        "misconceptionId": "G6-PRODRULE:d21-B",
        "description": "Chose \\(12\\) arrangements",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added the choices, \\(2 + 4 + 3 + 2 + 1 = 12\\), but each choice opens all the later ones, so they multiply: \\(2 × 4 × 3 × 2 × 1 = 48\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-C",
        "description": "Chose \\(8\\) arrangements",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(2 × 4 = 8\\), placing the monitor and only one friend, but the other \\(3\\) friends still have \\(3\\), \\(2\\) and \\(1\\) chairs to choose from: \\(8 × 3 × 2 × 1 = 48\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Four cousins all have different ages. Which statement must be true? Clues: \\(1\\). Isha is older than Jay. \\(2\\). Jay is older than Kiran. \\(3\\). Lata is older than Kiran.",
    "options": [
      {
        "text": "Isha is older than Lata",
        "correct": false,
        "feedback": "Chose Isha is older than Lata. Took a statement that may be true for one that must be true. The clues never compare Isha with Lata, so Lata could be the older one.",
        "misconceptionId": "G6-MUSTMAY:d22-A"
      },
      {
        "text": "Kiran is older than Isha",
        "correct": false,
        "feedback": "Chose Kiran is older than Isha. Read the chain of clues \\(1\\) and \\(2\\) backwards, building the order with each clue reversed. Isha is older than Jay and Jay is older than Kiran, so Isha is older than Kiran.",
        "misconceptionId": "G6-CLUEREV:d22-B"
      },
      {
        "text": "Isha is older than Kiran",
        "correct": true,
        "feedback": "Correct. Clue \\(1\\) puts Isha above Jay and clue \\(2\\) puts Jay above Kiran, so Isha is older than Kiran."
      },
      {
        "text": "Lata is the oldest of the four",
        "correct": false,
        "feedback": "Chose Lata is the oldest of the four. Added the extra assumption that nobody is older than Lata, but the clues allow Isha or Jay to be older than her.",
        "misconceptionId": "G6-MUSTMAY:d22-D"
      }
    ],
    "backward": "No Stage 7 objective covers deduction; TWM.\\(05\\) applies to must-be-true and may-be-true statements.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MUSTMAY:d22-A",
        "description": "Chose Isha is older than Lata",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Took a statement that may be true for one that must be true.",
        "remediation": "The clues never compare Isha with Lata, so Lata could be the older one."
      },
      {
        "misconceptionId": "G6-CLUEREV:d22-B",
        "description": "Chose Kiran is older than Isha",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read the chain of clues \\(1\\) and \\(2\\) backwards, building the order with each clue reversed.",
        "remediation": "Isha is older than Jay and Jay is older than Kiran, so Isha is older than Kiran."
      },
      {
        "misconceptionId": "G6-MUSTMAY:d22-D",
        "description": "Chose Lata is the oldest of the four",
        "rootCause": "Possible Case Taken as Certain, Without Checking (Must Be True) — Added the extra assumption that nobody is older than Lata, but the clues allow Isha or Jay to be older than her.",
        "remediation": "A statement must be true only if every case that fits the facts makes it true. If one allowed case breaks it, it only may be true."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Three pupils each choose one snack from samosa, vada and idli. Two pupils may choose the same snack, and who chooses what matters. In how many ways does at least one pupil choose a vada?",
    "options": [
      {
        "text": "\\(19\\) ways",
        "correct": true,
        "feedback": "Correct. All ways: \\(3 × 3 × 3 = 27\\). No vada: each pupil has \\(2\\) other snacks, \\(2 × 2 × 2 = 8\\). At least one vada means all minus none: \\(27 − 8 = 19\\) ways."
      },
      {
        "text": "\\(8\\) ways",
        "correct": false,
        "feedback": "Chose \\(8\\) ways. Counted the ways with no vada, \\(2 × 2 × 2 = 8\\), and gave them as the answer without subtracting from all the ways. All ways are \\(3 × 3 × 3 = 27\\), so \\(27 − 8 = 19\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d23-B"
      },
      {
        "text": "\\(15\\) ways",
        "correct": false,
        "feedback": "Chose \\(15\\) ways. Counted the no-vada ways as \\(2 × 2 × 3 = 12\\), restricting only two of the three pupils, then took \\(27 − 12 = 15\\). All three pupils must avoid vada: \\(2 × 2 × 2 = 8\\), and \\(27 − 8 = 19\\) ways.",
        "misconceptionId": "G6-COUNT:d23-C"
      },
      {
        "text": "\\(12\\) ways",
        "correct": false,
        "feedback": "Chose \\(12\\) ways. Read at least one as exactly one: \\(3 × 2 × 2 = 12\\), a vada for one pupil and no vada for the others. Two or three vadas also count. All ways \\(3 × 3 × 3 = 27\\), none \\(2 × 2 × 2 = 8\\), and \\(27 − 8 = 19\\) ways.",
        "misconceptionId": "G6-COMPLEMENT:d23-D"
      }
    ],
    "backward": "No Stage 7 objective covers counting; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPLEMENT:d23-B",
        "description": "Chose \\(8\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the ways with no vada, \\(2 × 2 × 2 = 8\\), and gave them as the answer without subtracting from all the ways.",
        "remediation": "All ways are \\(3 × 3 × 3 = 27\\), so \\(27 − 8 = 19\\) ways."
      },
      {
        "misconceptionId": "G6-COUNT:d23-C",
        "description": "Chose \\(15\\) ways",
        "rootCause": "Counting Off-By-One — Counted the no-vada ways as \\(2 × 2 × 3 = 12\\), restricting only two of the three pupils, then took \\(27 − 12 = 15\\).",
        "remediation": "All three pupils must avoid vada: \\(2 × 2 × 2 = 8\\), and \\(27 − 8 = 19\\) ways."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:d23-D",
        "description": "Chose \\(12\\) ways",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Read at least one as exactly one: \\(3 × 2 × 2 = 12\\), a vada for one pupil and no vada for the others.",
        "remediation": "Two or three vadas also count. All ways \\(3 × 3 × 3 = 27\\), none \\(2 × 2 × 2 = 8\\), and \\(27 − 8 = 19\\) ways."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "One of the pupils in the Venn display is picked at random. What is the probability that the pupil is in art, alone or with drama? Venn: only drama \\(5\\), both \\(3\\), only art \\(4\\), neither \\(8\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Took the pupils in the overlap, \\(3\\), as the art pupils, but art also has \\(4\\) pupils who are in art only. The art pupils are \\(4 + 3 = 7\\) and the total is \\(5 + 3 + 4 + 8 = 20\\), so \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-OVERLAP:d24-A"
      },
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": true,
        "feedback": "Correct. Pupils in art: \\(4 + 3 = 7\\). All pupils: \\(5 + 3 + 4 + 8 = 20\\). So the probability is \\(\\frac{7}{20}\\), already in lowest terms."
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Used the \\(4\\) pupils who are in art only, \\(\\frac{4}{20} = \\frac{1}{5}\\), and left out the \\(3\\) who are in art with drama. The art pupils are \\(4 + 3 = 7\\), so \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(\\frac{7}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{13}\\). Divided the \\(7\\) art pupils by the \\(13\\) pupils who are not in art, \\(5 + 8 = 13\\), instead of by all the pupils. The total is \\(5 + 3 + 4 + 8 = 20\\), so \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-PROBTOTAL:d24-D"
      }
    ],
    "backward": "Chapter 12 of this grade read a Venn display for a count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d24-A",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the pupils in the overlap, \\(3\\), as the art pupils, but art also has \\(4\\) pupils who are in art only.",
        "remediation": "The art pupils are \\(4 + 3 = 7\\) and the total is \\(5 + 3 + 4 + 8 = 20\\), so \\(\\frac{7}{20}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-C",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the \\(4\\) pupils who are in art only, \\(\\frac{4}{20} = \\frac{1}{5}\\), and left out the \\(3\\) who are in art with drama.",
        "remediation": "The art pupils are \\(4 + 3 = 7\\), so \\(\\frac{7}{20}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d24-D",
        "description": "Chose \\(\\frac{7}{13}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Divided the \\(7\\) art pupils by the \\(13\\) pupils who are not in art, \\(5 + 8 = 13\\), instead of by all the pupils.",
        "remediation": "The total is \\(5 + 3 + 4 + 8 = 20\\), so \\(\\frac{7}{20}\\)."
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
    "question": "Pooja lists every two-letter code from P, Q and R with no letter repeated, order mattering, and counts them. Which line contains the first mistake? List: P, Q, R Line \\(1\\): Codes starting with P: PQ, PR, which is \\(2\\) codes. Line \\(2\\): Codes starting with Q: QP, QR, which is \\(2\\) codes. Line \\(3\\): Codes starting with R: RP, RQ, RR, which is \\(3\\) codes. Line \\(4\\): \\(2 + 2 + 3 = 7\\) codes.",
    "options": [
      {
        "text": "Line \\(1\\) (Codes starting with P: PQ, PR, which is \\(2\\) codes)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Codes starting with P: PQ, PR, which is \\(2\\) codes). Thought the code PP was missing from Line \\(1\\), as if a letter could be repeated. The question says no letter is repeated, so P is followed only by Q or R, which is \\(2\\) codes, and Line \\(1\\) is right.",
        "misconceptionId": "G6-REPEATRULE:r1-A"
      },
      {
        "text": "Line \\(3\\) (Codes starting with R: RP, RQ, RR, which is \\(3\\) codes)",
        "correct": true,
        "feedback": "Correct. RR repeats the letter R, and the codes allow no repeated letter, so R gives only RP and RQ, which is \\(2\\) codes. Line \\(3\\) is the first mistake."
      },
      {
        "text": "Line \\(2\\) (Codes starting with Q: QP, QR, which is \\(2\\) codes)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Codes starting with Q: QP, QR, which is \\(2\\) codes). Treated QP as a repeat of PQ in Line \\(1\\), but order matters here, so QP is a different code from PQ. Line \\(2\\) lists Q followed by P or R, which is correct.",
        "misconceptionId": "G6-ORDERMATTERS:r1-C"
      },
      {
        "text": "Line \\(4\\) (\\(2 + 2 + 3 = 7\\) codes)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(2 + 2 + 3 = 7\\) codes). Expected the list to hold \\(6\\) codes and blamed the total line for showing \\(7\\). The sum \\(2 + 2 + 3 = 7\\) adds its own lines correctly; the wrong number is the \\(3\\) on Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked list of pairs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPEATRULE:r1-A",
        "description": "Chose Line \\(1\\) (Codes starting with P: PQ, PR, which is \\(2\\) codes)",
        "rootCause": "Repetition Rule Misapplied (Choices Used Twice) — Thought the code PP was missing from Line \\(1\\), as if a letter could be repeated.",
        "remediation": "The question says no letter is repeated, so P is followed only by Q or R, which is \\(2\\) codes, and Line \\(1\\) is right."
      },
      {
        "misconceptionId": "G6-ORDERMATTERS:r1-C",
        "description": "Chose Line \\(2\\) (Codes starting with Q: QP, QR, which is \\(2\\) codes)",
        "rootCause": "Pairs Counted in Both Orders (or Order Lost When It Matters) — Treated QP as a repeat of PQ in Line \\(1\\), but order matters here, so QP is a different code from PQ.",
        "remediation": "Line \\(2\\) lists Q followed by P or R, which is correct."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r1-D",
        "description": "Chose Line \\(4\\) (\\(2 + 2 + 3 = 7\\) codes)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected the list to hold \\(6\\) codes and blamed the total line for showing \\(7\\).",
        "remediation": "The sum \\(2 + 2 + 3 = 7\\) adds its own lines correctly; the wrong number is the \\(3\\) on Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "\\(30\\) students were asked about two hobbies, and the table counts them. \\(4\\) students have both hobbies. How many students have exactly one of the two hobbies? Table: Reading — does \\(16\\), does not \\(14\\); Painting — does \\(13\\), does not \\(17\\)",
    "options": [
      {
        "text": "\\(25\\) students",
        "correct": false,
        "feedback": "Chose \\(25\\) students. Added \\(16 + 13 = 29\\) and took the \\(4\\) off once, \\(29 − 4 = 25\\), which gives the students with at least one hobby. For exactly one the \\(4\\) must come off twice: \\(29 − 8 = 21\\).",
        "misconceptionId": "G6-OVERLAP:r2-A"
      },
      {
        "text": "\\(26\\) students",
        "correct": false,
        "feedback": "Chose \\(26\\) students. Took the students with both hobbies off the whole group, \\(30 − 4 = 26\\), but that keeps the students who have neither hobby. The two hobbies give \\(16 + 13 − 4 − 4 = 21\\).",
        "misconceptionId": "G6-OVERLAP:r2-B"
      },
      {
        "text": "\\(31\\) students",
        "correct": false,
        "feedback": "Chose \\(31\\) students. Added the does-not cells, \\(14 + 17 = 31\\), which counts the students who lack each hobby. The does cells give \\(16 + 13 = 29\\), and \\(29 − 8 = 21\\).",
        "misconceptionId": "G6-COUNT:r2-C"
      },
      {
        "text": "\\(21\\) students",
        "correct": true,
        "feedback": "Correct. The two hobbies hold \\(16 + 13 = 29\\) places, and each of the \\(4\\) students with both uses two of them, so \\(29 − 4 − 4 = 21\\) students have exactly one hobby."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a double count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r2-A",
        "description": "Chose \\(25\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added \\(16 + 13 = 29\\) and took the \\(4\\) off once, \\(29 − 4 = 25\\), which gives the students with at least one hobby.",
        "remediation": "For exactly one the \\(4\\) must come off twice: \\(29 − 8 = 21\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r2-B",
        "description": "Chose \\(26\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the students with both hobbies off the whole group, \\(30 − 4 = 26\\), but that keeps the students who have neither hobby.",
        "remediation": "The two hobbies give \\(16 + 13 − 4 − 4 = 21\\)."
      },
      {
        "misconceptionId": "G6-COUNT:r2-C",
        "description": "Chose \\(31\\) students",
        "rootCause": "Counting Off-By-One — Added the does-not cells, \\(14 + 17 = 31\\), which counts the students who lack each hobby.",
        "remediation": "The does cells give \\(16 + 13 = 29\\), and \\(29 − 8 = 21\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "Farhan counts the flags with \\(3\\) stripes, top to bottom, each a different colour from red, white, green and blue. Which line contains the first mistake? Line \\(1\\): top stripe: \\(4\\) colours Line \\(2\\): middle stripe: \\(3\\) colours Line \\(3\\): bottom stripe: \\(3\\) colours Line \\(4\\): flags: \\(4 × 3 × 3 = 36\\)",
    "options": [
      {
        "text": "Line \\(1\\) (top stripe: \\(4\\) colours)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (top stripe: \\(4\\) colours). Counted the \\(3\\) stripes and wondered if the top stripe has only \\(3\\) choices, but the top stripe can take any of the \\(4\\) colours, so Line \\(1\\) is right. The first wrong line is Line \\(3\\).",
        "misconceptionId": "G6-COUNT:r3-A"
      },
      {
        "text": "Line \\(2\\) (middle stripe: \\(3\\) colours)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (middle stripe: \\(3\\) colours). Thought the middle stripe must also differ from the bottom stripe, so only \\(2\\) colours remain, but only the top colour is used so far, so \\(4 − 1 = 3\\) colours remain and Line \\(2\\) is right.",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "Line \\(3\\) (bottom stripe: \\(3\\) colours)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) keeps \\(3\\) colours for the bottom stripe, but the top and middle stripes already use \\(2\\) colours, so \\(4 − 2 = 2\\) colours remain and the total should be \\(4 × 3 × 2 = 24\\). Lines \\(1\\), \\(2\\) and \\(4\\) follow correctly from the numbers given."
      },
      {
        "text": "Line \\(4\\) (flags: \\(4 × 3 × 3 = 36\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (flags: \\(4 × 3 × 3 = 36\\)). Took the lines to be added, \\(4 + 3 + 3 = 10\\), and doubted the product, but stripes are chosen one after another, so \\(4 × 3 × 3 = 36\\) is the correct product of the three lines above it; the error entered at Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r3-A",
        "description": "Chose Line \\(1\\) (top stripe: \\(4\\) colours)",
        "rootCause": "Counting Off-By-One — Counted the \\(3\\) stripes and wondered if the top stripe has only \\(3\\) choices, but the top stripe can take any of the \\(4\\) colours, so Line \\(1\\) is right.",
        "remediation": "The first wrong line is Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose Line \\(2\\) (middle stripe: \\(3\\) colours)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought the middle stripe must also differ from the bottom stripe, so only \\(2\\) colours remain, but only the top colour is used so far, so \\(4 − 1 = 3\\) colours remain and Line \\(2\\) is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r3-D",
        "description": "Chose Line \\(4\\) (flags: \\(4 × 3 × 3 = 36\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took the lines to be added, \\(4 + 3 + 3 = 10\\), and doubted the product, but stripes are chosen one after another, so \\(4 × 3 × 3 = 36\\) is the correct product of the three lines above it; the error entered at Line \\(3\\).",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "Esha claims that every number in the List that is even and a multiple of \\(3\\) is also a multiple of \\(12\\). Which number shows the claim is false? List: \\(6\\), \\(9\\), \\(12\\), \\(16\\), \\(24\\)",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) is even and \\(3 × 2 = 6\\) is a multiple of \\(3\\), yet \\(6\\) is not a multiple of \\(12\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Saw that \\(12\\) is even and a multiple of \\(3\\), so it meets the condition, but \\(12\\) is also a multiple of \\(12\\). A number that breaks the claim must fail the ending as well.",
        "misconceptionId": "G6-PARITY:r4-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Saw that \\(16\\) is even and not a multiple of \\(12\\), and stopped. The claim covers only multiples of \\(3\\) and \\(16\\) is not one, so it says nothing about \\(16\\).",
        "misconceptionId": "G6-PARITY:r4-C"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Saw that \\(9\\) is a multiple of \\(3\\) and not a multiple of \\(12\\), and stopped. The claim covers only even numbers and \\(9\\) is odd, so it says nothing about \\(9\\).",
        "misconceptionId": "G6-MULTIPLES:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one example that breaks a claim.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r4-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Saw that \\(12\\) is even and a multiple of \\(3\\), so it meets the condition, but \\(12\\) is also a multiple of \\(12\\).",
        "remediation": "A number that breaks the claim must fail the ending as well."
      },
      {
        "misconceptionId": "G6-PARITY:r4-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Saw that \\(16\\) is even and not a multiple of \\(12\\), and stopped.",
        "remediation": "The claim covers only multiples of \\(3\\) and \\(16\\) is not one, so it says nothing about \\(16\\)."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r4-D",
        "description": "Chose \\(9\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Saw that \\(9\\) is a multiple of \\(3\\) and not a multiple of \\(12\\), and stopped.",
        "remediation": "The claim covers only even numbers and \\(9\\) is odd, so it says nothing about \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "Teams A, B and C each pick one practice slot on their own. A has \\(4\\) slots, B and C have \\(3\\) each, and every team has exactly one morning slot. How many schedules have at least one team in the morning?",
    "options": [
      {
        "text": "\\(29\\) schedules",
        "correct": false,
        "feedback": "Chose \\(29\\) schedules. Counted the no-morning schedules as \\(3 + 2 + 2 = 7\\) by adding the other slots, then took \\(36 − 7 = 29\\). Slots of different teams combine by multiplying: \\(3 × 2 × 2 = 12\\), and \\(36 − 12 = 24\\), so \\(24\\) schedules.",
        "misconceptionId": "G6-COUNT:r5-A"
      },
      {
        "text": "\\(24\\) schedules",
        "correct": true,
        "feedback": "Correct. All schedules: \\(4 × 3 × 3 = 36\\). No team in the morning: team A has \\(3\\) other slots, teams B and C have \\(2\\) each, so \\(3 × 2 × 2 = 12\\). All minus none: \\(36 − 12 = 24\\) schedules."
      },
      {
        "text": "\\(12\\) schedules",
        "correct": false,
        "feedback": "Chose \\(12\\) schedules. Counted the schedules with no team in the morning, \\(3 × 2 × 2 = 12\\), and gave them as the answer without taking them from all \\(36\\). \\(36 − 12 = 24\\), so \\(24\\) schedules.",
        "misconceptionId": "G6-COMPLEMENT:r5-C"
      },
      {
        "text": "\\(15\\) schedules",
        "correct": false,
        "feedback": "Chose \\(15\\) schedules. Took all as \\(3 × 3 × 3 = 27\\), giving team A \\(3\\) slots like the others, then \\(27 − 12 = 15\\). Team A has \\(4\\) slots, so all is \\(4 × 3 × 3 = 36\\), and \\(36 − 12 = 24\\), so \\(24\\) schedules.",
        "misconceptionId": "G6-CONDITION:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for at least one as all minus none.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r5-A",
        "description": "Chose \\(29\\) schedules",
        "rootCause": "Counting Off-By-One — Counted the no-morning schedules as \\(3 + 2 + 2 = 7\\) by adding the other slots, then took \\(36 − 7 = 29\\).",
        "remediation": "Slots of different teams combine by multiplying: \\(3 × 2 × 2 = 12\\), and \\(36 − 12 = 24\\), so \\(24\\) schedules."
      },
      {
        "misconceptionId": "G6-COMPLEMENT:r5-C",
        "description": "Chose \\(12\\) schedules",
        "rootCause": "Complement Count Given Instead of the Answer (All Minus None) — Counted the schedules with no team in the morning, \\(3 × 2 × 2 = 12\\), and gave them as the answer without taking them from all \\(36\\).",
        "remediation": "\\(36 − 12 = 24\\), so \\(24\\) schedules."
      },
      {
        "misconceptionId": "G6-CONDITION:r5-D",
        "description": "Chose \\(15\\) schedules",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Took all as \\(3 × 3 × 3 = 27\\), giving team A \\(3\\) slots like the others, then \\(27 − 12 = 15\\).",
        "remediation": "Team A has \\(4\\) slots, so all is \\(4 × 3 × 3 = 36\\), and \\(36 − 12 = 24\\), so \\(24\\) schedules."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The table gives the one way each pupil gets to school, by whether the pupil swims. One pupil is picked at random. What is the probability that the pupil swims or cycles, or does both? Table: Swimmers — cycle \\(4\\), walk \\(3\\); Others — cycle \\(7\\), walk \\(6\\)",
    "options": [
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Swimmers: \\(4 + 3 = 7\\). Others who cycle: \\(7\\). Nobody is counted twice, so \\(7 + 7 = 14\\) pupils swim or cycle. All pupils: \\(4 + 3 + 7 + 6 = 20\\). The probability is \\(\\frac{14}{20} = \\frac{7}{10}\\) in lowest terms."
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\). Added all the swimmers and all the cyclists, \\(7 + 11 = 18\\), which counts the \\(4\\) swimmers who cycle twice. Count each pupil once: \\(18 − 4 = 14\\), so \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-OVERLAP:r6-B"
      },
      {
        "text": "\\(\\frac{11}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{20}\\). Read \"swims or cycles\" as \"cycles\" and counted the cyclists only, \\(4 + 7 = 11\\). The \\(3\\) swimmers who walk also swim, so \\(14\\) pupils count and the probability is \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-CLUEREV:r6-C"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Counted the \\(6\\) others who walk, \\(\\frac{6}{20} = \\frac{3}{10}\\), which is the group that neither swims nor cycles. Take them away from all the pupils: \\(20 − 6 = 14\\), so \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-OVERLAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a probability from an overlap count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r6-B",
        "description": "Chose \\(\\frac{9}{10}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added all the swimmers and all the cyclists, \\(7 + 11 = 18\\), which counts the \\(4\\) swimmers who cycle twice.",
        "remediation": "Count each pupil once: \\(18 − 4 = 14\\), so \\(\\frac{14}{20} = \\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G6-CLUEREV:r6-C",
        "description": "Chose \\(\\frac{11}{20}\\)",
        "rootCause": "Clue Reversed or Left Out (Deduction) — Read \"swims or cycles\" as \"cycles\" and counted the cyclists only, \\(4 + 7 = 11\\).",
        "remediation": "The \\(3\\) swimmers who walk also swim, so \\(14\\) pupils count and the probability is \\(\\frac{14}{20} = \\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r6-D",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Counted the \\(6\\) others who walk, \\(\\frac{6}{20} = \\frac{3}{10}\\), which is the group that neither swims nor cycles.",
        "remediation": "Take them away from all the pupils: \\(20 − 6 = 14\\), so \\(\\frac{14}{20} = \\frac{7}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Systematic listing",
    "question": "These one-way metro links join stations A to F, with travel times in minutes. What is the shortest total travel time from A to F? Routes: A to B \\(5\\), A to C \\(9\\), B to C \\(3\\), C to D \\(4\\), D to E \\(3\\), D to F \\(3\\), E to F \\(3\\)",
    "options": [
      {
        "text": "\\(16\\) minutes in total",
        "correct": false,
        "feedback": "Chose \\(16\\) minutes in total. Took the route with the fewest links, A, C, D, F, which is \\(9 + 4 + 3 = 16\\) minutes, but the fewest links is not the same as the shortest time. Route A, B, C, D, F is \\(5 + 3 + 4 + 3 = 15\\) minutes.",
        "misconceptionId": "G6-PATHS:r7-A"
      },
      {
        "text": "\\(19\\) minutes in total",
        "correct": false,
        "feedback": "Chose \\(19\\) minutes in total. Added the times of the longest route, A, C, D, E, F, which is \\(9 + 4 + 3 + 3 = 19\\) minutes, as if the question asked for the longest. The shortest total is \\(5 + 3 + 4 + 3 = 15\\) minutes.",
        "misconceptionId": "G6-PATHS:r7-B"
      },
      {
        "text": "\\(30\\) minutes in total",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes in total. Added every time in the display, \\(9 + 5 + 3 + 4 + 3 + 3 + 3 = 30\\), although a route uses only some of the links. The best route uses A to B, B to C, C to D and D to F: \\(5 + 3 + 4 + 3 = 15\\) minutes.",
        "misconceptionId": "G6-PATHS:r7-C"
      },
      {
        "text": "\\(15\\) minutes in total",
        "correct": true,
        "feedback": "Correct. The routes are A, B, C, D, F at \\(5 + 3 + 4 + 3 = 15\\); A, C, D, F at \\(9 + 4 + 3 = 16\\); A, B, C, D, E, F at \\(5 + 3 + 4 + 3 + 3 = 18\\); and A, C, D, E, F at \\(9 + 4 + 3 + 3 = 19\\). The smallest total is \\(15\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the shortest bus route.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PATHS:r7-A",
        "description": "Chose \\(16\\) minutes in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Took the route with the fewest links, A, C, D, F, which is \\(9 + 4 + 3 = 16\\) minutes, but the fewest links is not the same as the shortest time.",
        "remediation": "Route A, B, C, D, F is \\(5 + 3 + 4 + 3 = 15\\) minutes."
      },
      {
        "misconceptionId": "G6-PATHS:r7-B",
        "description": "Chose \\(19\\) minutes in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added the times of the longest route, A, C, D, E, F, which is \\(9 + 4 + 3 + 3 = 19\\) minutes, as if the question asked for the longest.",
        "remediation": "The shortest total is \\(5 + 3 + 4 + 3 = 15\\) minutes."
      },
      {
        "misconceptionId": "G6-PATHS:r7-C",
        "description": "Chose \\(30\\) minutes in total",
        "rootCause": "Routes or Paths Miscounted (Grid and Network) — Added every time in the display, \\(9 + 5 + 3 + 4 + 3 + 3 + 3 = 30\\), although a route uses only some of the links.",
        "remediation": "The best route uses A to B, B to C, C to D and D to F: \\(5 + 3 + 4 + 3 = 15\\) minutes."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Two-set overlap",
    "question": "Each of \\(36\\) children is asked about two games, and the table counts the players by girls and boys. A child may play both, one or neither. What is the least possible number of children who play both? Table: Girls — carrom \\(14\\), ludo \\(11\\); Boys — carrom \\(9\\), ludo \\(14\\)",
    "options": [
      {
        "text": "\\(2\\) children",
        "correct": false,
        "feedback": "Chose \\(2\\) children. Took the difference of the two games, \\(25 − 23 = 2\\), which compares the games with each other and not with the \\(36\\) children. The overlap is \\(23 + 25 − 36 = 12\\).",
        "misconceptionId": "G6-COMPARE:r8-A"
      },
      {
        "text": "\\(3\\) children",
        "correct": false,
        "feedback": "Chose \\(3\\) children. Used only the girls' carrom cell with the ludo total, \\(14 + 25 = 39\\), and took \\(39 − 36 = 3\\), which leaves the \\(9\\) boys who play carrom out of the carrom group. Both rows count: \\(14 + 9 = 23\\), and \\(23 + 25 − 36 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(12\\) children",
        "correct": true,
        "feedback": "Correct. \\(14 + 9 = 23\\) play carrom and \\(11 + 14 = 25\\) play ludo, so the games hold \\(23 + 25 = 48\\) places for \\(36\\) children, and at least \\(48 − 36 = 12\\) play both."
      },
      {
        "text": "\\(11\\) children",
        "correct": false,
        "feedback": "Chose \\(11\\) children. Read the girls' ludo cell, \\(11\\), as the overlap, but that cell counts the girls who play ludo and says nothing about carrom. The overlap is \\(23 + 25 − 36 = 12\\).",
        "misconceptionId": "G6-OVERLAP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the least possible overlap.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r8-A",
        "description": "Chose \\(2\\) children",
        "rootCause": "Values Not Actually Compared — Took the difference of the two games, \\(25 − 23 = 2\\), which compares the games with each other and not with the \\(36\\) children.",
        "remediation": "The overlap is \\(23 + 25 − 36 = 12\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r8-B",
        "description": "Chose \\(3\\) children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the girls' carrom cell with the ludo total, \\(14 + 25 = 39\\), and took \\(39 − 36 = 3\\), which leaves the \\(9\\) boys who play carrom out of the carrom group.",
        "remediation": "Both rows count: \\(14 + 9 = 23\\), and \\(23 + 25 − 36 = 12\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r8-D",
        "description": "Chose \\(11\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read the girls' ludo cell, \\(11\\), as the overlap, but that cell counts the girls who play ludo and says nothing about carrom.",
        "remediation": "The overlap is \\(23 + 25 − 36 = 12\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "The rule of product",
    "question": "A meal is one curry and one sweet, and each curry goes with all the sweets of its own kind of meal. How many different meals are possible? Table: Rice meals — curries \\(2\\), sweets \\(5\\); Roti meals — curries \\(3\\), sweets \\(4\\)",
    "options": [
      {
        "text": "\\(120\\) meals",
        "correct": false,
        "feedback": "Chose \\(120\\) meals. Multiplied all four numbers, \\(2 × 5 × 3 × 4 = 120\\), as if curries and sweets from both kinds could be mixed, but a meal belongs to one kind, so the kinds are added: \\(2 × 5 = 10\\) and \\(3 × 4 = 12\\), and \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-CASEWORK:r9-A"
      },
      {
        "text": "\\(14\\) meals",
        "correct": false,
        "feedback": "Chose \\(14\\) meals. Added inside each kind, \\(2 + 5 = 7\\) and \\(3 + 4 = 7\\), then \\(7 + 7 = 14\\), but a curry and a sweet are chosen together, so inside a kind they multiply: \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-PRODRULE:r9-B"
      },
      {
        "text": "\\(25\\) meals",
        "correct": false,
        "feedback": "Chose \\(25\\) meals. Gave all \\(5\\) curries the \\(5\\) sweets that rice meals have, \\(5 × 5 = 25\\), but roti meals have only \\(4\\) sweets, so each kind is worked out on its own: \\(10 + 12 = 22\\).",
        "misconceptionId": "G6-CASEWORK:r9-C"
      },
      {
        "text": "\\(22\\) meals",
        "correct": true,
        "feedback": "Correct. Each kind has its own curries and sweets, so multiply inside each kind and add the kinds: rice \\(2 × 5 = 10\\) meals, roti \\(3 × 4 = 12\\) meals, and \\(10 + 12 = 22\\) meals."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a second stage whose size depends on the first choice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CASEWORK:r9-A",
        "description": "Chose \\(120\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Multiplied all four numbers, \\(2 × 5 × 3 × 4 = 120\\), as if curries and sweets from both kinds could be mixed, but a meal belongs to one kind, so the kinds are added: \\(2 × 5 = 10\\) and \\(3 × 4 = 12\\), and \\(10 + 12 = 22\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      },
      {
        "misconceptionId": "G6-PRODRULE:r9-B",
        "description": "Chose \\(14\\) meals",
        "rootCause": "Choices Added Instead of Multiplied (Rule of Product) — Added inside each kind, \\(2 + 5 = 7\\) and \\(3 + 4 = 7\\), then \\(7 + 7 = 14\\), but a curry and a sweet are chosen together, so inside a kind they multiply: \\(10 + 12 = 22\\).",
        "remediation": "When one choice is made after another, every first choice goes with every second choice: multiply the numbers of choices."
      },
      {
        "misconceptionId": "G6-CASEWORK:r9-C",
        "description": "Chose \\(25\\) meals",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Gave all \\(5\\) curries the \\(5\\) sweets that rice meals have, \\(5 × 5 = 25\\), but roti meals have only \\(4\\) sweets, so each kind is worked out on its own: \\(10 + 12 = 22\\).",
        "remediation": "Split into cases that cannot happen together, count each case, then add them. Check every case is listed and none overlap."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Logical deduction",
    "question": "A shelf holds \\(11\\) books, each a story book, a comic or a puzzle book. Which statement must be true? Clues: \\(1\\). At most \\(4\\) books are story books. \\(2\\). At most \\(3\\) of the books are comics.",
    "options": [
      {
        "text": "Exactly \\(4\\) books are puzzle books",
        "correct": false,
        "feedback": "Chose Exactly \\(4\\) books are puzzle books. Read \"at most\" as \"exactly\", taking \\(4\\) story books and \\(3\\) comics as fixed, which leaves \\(11 − 4 − 3 = 4\\). Fewer story books or comics leave more puzzle books, so exactly \\(4\\) need not hold.",
        "misconceptionId": "G6-ATLEAST:r10-A"
      },
      {
        "text": "At most \\(7\\) books are puzzle books",
        "correct": false,
        "feedback": "Chose At most \\(7\\) books are puzzle books. Added the two limits \\(4 + 3 = 7\\) and called the total an upper limit on puzzle books. The limits cap the other two kinds, so the puzzle books are at least \\(4\\), not at most \\(7\\).",
        "misconceptionId": "G6-PROBTOTAL:r10-B"
      },
      {
        "text": "At least \\(4\\) books are puzzle books",
        "correct": true,
        "feedback": "Correct. The story books and comics together are at most \\(4 + 3 = 7\\), so puzzle books are at least \\(11 − 7 = 4\\)."
      },
      {
        "text": "At least \\(7\\) books are puzzle books",
        "correct": false,
        "feedback": "Chose At least \\(7\\) books are puzzle books. Used only clue \\(1\\), \\(11 − 4 = 7\\), and ignored the comics. Up to \\(3\\) of the books can be comics, so only at least \\(4\\) puzzle books is certain.",
        "misconceptionId": "G6-CONDITION:r10-D"
      }
    ],
    "backward": "No Stage 7 objective covers at least and at most; TWM.\\(05\\) applies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ATLEAST:r10-A",
        "description": "Chose Exactly \\(4\\) books are puzzle books",
        "rootCause": "Boundary Direction Flipped (At Least, At Most, Exactly) — Read \"at most\" as \"exactly\", taking \\(4\\) story books and \\(3\\) comics as fixed, which leaves \\(11 − 4 − 3 = 4\\).",
        "remediation": "Fewer story books or comics leave more puzzle books, so exactly \\(4\\) need not hold."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r10-B",
        "description": "Chose At most \\(7\\) books are puzzle books",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the two limits \\(4 + 3 = 7\\) and called the total an upper limit on puzzle books.",
        "remediation": "The limits cap the other two kinds, so the puzzle books are at least \\(4\\), not at most \\(7\\)."
      },
      {
        "misconceptionId": "G6-CONDITION:r10-D",
        "description": "Chose At least \\(7\\) books are puzzle books",
        "rootCause": "Constraint Overlooked (Restricted Choices) — Used only clue \\(1\\), \\(11 − 4 = 7\\), and ignored the comics.",
        "remediation": "Up to \\(3\\) of the books can be comics, so only at least \\(4\\) puzzle books is certain."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Casework and complementary counting",
    "question": "A house number has three digits, all odd (\\(1\\), \\(3\\), \\(5\\), \\(7\\) or \\(9\\)), and a digit may repeat. How many house numbers have digits adding up to \\(9\\)?",
    "options": [
      {
        "text": "\\(25\\) numbers",
        "correct": false,
        "feedback": "Chose \\(25\\) numbers. Kept the hundreds digit odd but let the tens and units be any digits, \\(9 + 7 + 5 + 3 + 1 = 25\\). Those two digits must be odd as well: \\(4 + 3 + 2 + 1 = 10\\), so \\(10\\) numbers.",
        "misconceptionId": "G6-PARITY:r11-A"
      },
      {
        "text": "\\(10\\) numbers",
        "correct": true,
        "feedback": "Correct. Split by the hundreds digit, keeping every digit odd. Hundreds \\(1\\) leaves \\(8\\) for two odd digits: \\(1 + 7\\), \\(3 + 5\\), \\(5 + 3\\), \\(7 + 1\\), so \\(4\\) numbers. Hundreds \\(3\\) leaves \\(6\\), which gives \\(3\\); hundreds \\(5\\) gives \\(2\\); hundreds \\(7\\) gives \\(1\\); hundreds \\(9\\) gives none. The cases do not overlap: \\(4 + 3 + 2 + 1 = 10\\) numbers."
      },
      {
        "text": "\\(6\\) numbers",
        "correct": false,
        "feedback": "Chose \\(6\\) numbers. Counted each pair of digits once, as if \\(1 + 7\\) and \\(7 + 1\\) gave the same number, so \\(2 + 2 + 1 + 1 = 6\\). The tens and units digits are in order, so \\(117\\) and \\(171\\) are different numbers: \\(4 + 3 + 2 + 1 = 10\\), so \\(10\\) numbers.",
        "misconceptionId": "G6-COUNT:r11-C"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": false,
        "feedback": "Chose \\(9\\) numbers. Added the cases for hundreds \\(1\\), \\(3\\) and \\(5\\) only, \\(4 + 3 + 2 = 9\\), so the case of hundreds digit \\(7\\) (the number \\(711\\)) was missed. Add it: \\(9 + 1 = 10\\), so \\(10\\) numbers.",
        "misconceptionId": "G6-CASEWORK:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for numbers with a digit sum, counted by cases.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PARITY:r11-A",
        "description": "Chose \\(25\\) numbers",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Kept the hundreds digit odd but let the tens and units be any digits, \\(9 + 7 + 5 + 3 + 1 = 25\\).",
        "remediation": "Those two digits must be odd as well: \\(4 + 3 + 2 + 1 = 10\\), so \\(10\\) numbers."
      },
      {
        "misconceptionId": "G6-COUNT:r11-C",
        "description": "Chose \\(6\\) numbers",
        "rootCause": "Counting Off-By-One — Counted each pair of digits once, as if \\(1 + 7\\) and \\(7 + 1\\) gave the same number, so \\(2 + 2 + 1 + 1 = 6\\).",
        "remediation": "The tens and units digits are in order, so \\(117\\) and \\(171\\) are different numbers: \\(4 + 3 + 2 + 1 = 10\\), so \\(10\\) numbers."
      },
      {
        "misconceptionId": "G6-CASEWORK:r11-D",
        "description": "Chose \\(9\\) numbers",
        "rootCause": "Case Analysis Error (Cases Missed, Multiplied or Overlapping) — Added the cases for hundreds \\(1\\), \\(3\\) and \\(5\\) only, \\(4 + 3 + 2 = 9\\), so the case of hundreds digit \\(7\\) (the number \\(711\\)) was missed.",
        "remediation": "Add it: \\(9 + 1 = 10\\), so \\(10\\) numbers."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A badge layout is one shape, one colour and one border, any shape with any colour and border. There are \\(4\\) shapes and \\(3\\) colours, and \\(36\\) different layouts. One border is withdrawn. How many different layouts are left?",
    "options": [
      {
        "text": "\\(24\\) layouts",
        "correct": true,
        "feedback": "Correct. Work back: \\(4 × 3 = 12\\) and \\(36 ÷ 12 = 3\\) borders. One is withdrawn, so \\(2\\) remain. Then \\(4 × 3 × 2 = 24\\) layouts."
      },
      {
        "text": "\\(12\\) layouts",
        "correct": false,
        "feedback": "Chose \\(12\\) layouts. Multiplied \\(4 × 3 = 12\\) and stopped before the border stage, so it counted layouts with no border choice. The borders are \\(36 ÷ 12 = 3\\), one withdrawn leaves \\(2\\), and \\(12 × 2 = 24\\) layouts.",
        "misconceptionId": "G6-COUNT:r12-B"
      },
      {
        "text": "\\(35\\) layouts",
        "correct": false,
        "feedback": "Chose \\(35\\) layouts. Subtracted \\(1\\) from \\(36\\) as if one layout were removed, but withdrawing a border removes every layout that uses it. With \\(4\\) shapes and \\(3\\) colours that is \\(4 × 3 = 12\\) layouts, and \\(36 − 12 = 24\\) layouts.",
        "misconceptionId": "G6-REPEAT:r12-C"
      },
      {
        "text": "\\(18\\) layouts",
        "correct": false,
        "feedback": "Chose \\(18\\) layouts. Divided \\(36\\) by \\(2\\), the number of borders left, but the \\(36\\) layouts came from \\(3\\) borders, not from \\(2\\). Each border gives \\(36 ÷ 3 = 12\\) layouts, so \\(2\\) borders give \\(24\\) layouts.",
        "misconceptionId": "G6-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a total to a missing number of choices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r12-B",
        "description": "Chose \\(12\\) layouts",
        "rootCause": "Counting Off-By-One — Multiplied \\(4 × 3 = 12\\) and stopped before the border stage, so it counted layouts with no border choice.",
        "remediation": "The borders are \\(36 ÷ 12 = 3\\), one withdrawn leaves \\(2\\), and \\(12 × 2 = 24\\) layouts."
      },
      {
        "misconceptionId": "G6-REPEAT:r12-C",
        "description": "Chose \\(35\\) layouts",
        "rootCause": "Repeating Pattern Position Miscounted — Subtracted \\(1\\) from \\(36\\) as if one layout were removed, but withdrawing a border removes every layout that uses it.",
        "remediation": "With \\(4\\) shapes and \\(3\\) colours that is \\(4 × 3 = 12\\) layouts, and \\(36 − 12 = 24\\) layouts."
      },
      {
        "misconceptionId": "G6-OTHER:r12-D",
        "description": "Chose \\(18\\) layouts",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(36\\) by \\(2\\), the number of borders left, but the \\(36\\) layouts came from \\(3\\) borders, not from \\(2\\).",
        "remediation": "Each border gives \\(36 ÷ 3 = 12\\) layouts, so \\(2\\) borders give \\(24\\) layouts."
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
  title: "Counting and Logic — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Systematic listing, the rule of product, casework and complementary counting, two-set overlap, logical deduction, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Read each question slowly: it says whether order matters and whether something may be used twice. Take your time.</p>",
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
