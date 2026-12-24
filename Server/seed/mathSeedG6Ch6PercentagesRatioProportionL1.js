// Percentages, Ratio and Proportion — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-percentages-ratio-proportion-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch6PercentagesRatioProportionL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-6-percentages-ratio-proportion";
const CHAPTER_NAME = "Percentages, Ratio and Proportion";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Percent: meaning and equivalence",
  "C2": "Percentages of quantities and shapes",
  "C3": "Ratio: meaning, simplifying and comparing",
  "C4": "Dividing in a given ratio",
  "C5": "Proportion and the unitary method",
  "C6": "Mixed and multi-step percentage, ratio and proportion problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A grid has \\(100\\) squares. What fraction is one square?",
    "options": [
      {
        "text": "\\(\\frac{1}{10}\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\) of the grid. Cut the grid into \\(10\\) equal parts, which gives tenths. One square is \\(1\\) of the \\(100\\) equal squares, so \\(\\frac{1}{100}\\).",
        "misconceptionId": "G6-DECPLACE:w1-A"
      },
      {
        "text": "\\(\\frac{1}{1000}\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{1000}\\) of the grid. Put an extra zero on the \\(100\\), as if every square were cut again. The grid has \\(100\\) squares, so one square is \\(\\frac{1}{100}\\).",
        "misconceptionId": "G6-DECPLACE:w1-B"
      },
      {
        "text": "\\(\\frac{1}{100}\\) of the grid",
        "correct": true,
        "feedback": "Correct. The grid is cut into \\(100\\) equal squares, so one square is \\(1\\) out of \\(100\\), written \\(\\frac{1}{100}\\)."
      },
      {
        "text": "\\(\\frac{1}{50}\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{50}\\) of the grid. Halved the \\(100\\) squares to \\(50\\) and used that as the number of parts. One square is \\(1\\) of \\(100\\) equal parts, so \\(\\frac{1}{100}\\).",
        "misconceptionId": "G6-HALFDOUBLE:w1-D"
      }
    ],
    "retryHint": "Count how many equal squares make the whole grid, then write one of them over that count.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w1-A",
        "description": "Chose \\(\\frac{1}{10}\\) of the grid",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Cut the grid into \\(10\\) equal parts, which gives tenths.",
        "remediation": "One square is \\(1\\) of the \\(100\\) equal squares, so \\(\\frac{1}{100}\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w1-B",
        "description": "Chose \\(\\frac{1}{1000}\\) of the grid",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put an extra zero on the \\(100\\), as if every square were cut again.",
        "remediation": "The grid has \\(100\\) squares, so one square is \\(\\frac{1}{100}\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w1-D",
        "description": "Chose \\(\\frac{1}{50}\\) of the grid",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(100\\) squares to \\(50\\) and used that as the number of parts.",
        "remediation": "One square is \\(1\\) of \\(100\\) equal parts, so \\(\\frac{1}{100}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Asha gets \\(3\\) marbles, Ravi \\(4\\). How many marbles altogether?",
    "options": [
      {
        "text": "\\(12\\) marbles",
        "correct": false,
        "feedback": "Chose \\(12\\) marbles. Multiplied the two amounts instead of joining them: \\(3 × 4 = 12\\). Altogether means put together, so add: \\(3 + 4 = 7\\).",
        "misconceptionId": "G6-WRONGOP:w2-A"
      },
      {
        "text": "\\(7\\) marbles",
        "correct": true,
        "feedback": "Correct. Altogether means adding the two amounts: \\(3 + 4 = 7\\)."
      },
      {
        "text": "\\(1\\) marble",
        "correct": false,
        "feedback": "Chose \\(1\\) marble. Subtracted the smaller amount from the larger: \\(4 − 3 = 1\\). Altogether needs both amounts joined: \\(3 + 4 = 7\\).",
        "misconceptionId": "G6-COMPARE:w2-C"
      },
      {
        "text": "\\(34\\) marbles",
        "correct": false,
        "feedback": "Chose \\(34\\) marbles. Wrote the \\(3\\) and the \\(4\\) side by side as one number, \\(34\\). They are two separate amounts to add: \\(3 + 4 = 7\\).",
        "misconceptionId": "G6-UNITARY:w2-D"
      }
    ],
    "retryHint": "Imagine Asha's marbles and Ravi's marbles tipped into one pile, then count the pile.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w2-A",
        "description": "Chose \\(12\\) marbles",
        "rootCause": "Wrong Operation Substituted — Multiplied the two amounts instead of joining them: \\(3 × 4 = 12\\).",
        "remediation": "Altogether means put together, so add: \\(3 + 4 = 7\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-C",
        "description": "Chose \\(1\\) marble",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller amount from the larger: \\(4 − 3 = 1\\).",
        "remediation": "Altogether needs both amounts joined: \\(3 + 4 = 7\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:w2-D",
        "description": "Chose \\(34\\) marbles",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Wrote the \\(3\\) and the \\(4\\) side by side as one number, \\(34\\).",
        "remediation": "They are two separate amounts to add: \\(3 + 4 = 7\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find half of ₹\\(86\\).",
    "options": [
      {
        "text": "₹\\(43\\)",
        "correct": true,
        "feedback": "Correct. Half is one of \\(2\\) equal parts: \\(86 ÷ 2 = 43\\)."
      },
      {
        "text": "₹\\(172\\)",
        "correct": false,
        "feedback": "Chose ₹\\(172\\). Doubled the amount instead of halving it: \\(86 × 2 = 172\\), but half is one of \\(2\\) equal parts, so divide by \\(2\\).",
        "misconceptionId": "G6-HALFDOUBLE:w3-B"
      },
      {
        "text": "₹\\(8.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8.60\\). Divided by \\(10\\) instead of by \\(2\\): \\(86 ÷ 10 = 8.6\\), but half is one of \\(2\\) equal parts.",
        "misconceptionId": "G6-WRONGOP:w3-C"
      },
      {
        "text": "₹\\(46\\)",
        "correct": false,
        "feedback": "Chose ₹\\(46\\). Halved the \\(80\\) and left the \\(6\\) as it was: \\(80 ÷ 2 = 40\\) and \\(40 + 6 = 46\\), but the \\(6\\) must be halved too.",
        "misconceptionId": "G6-HALFDOUBLE:w3-D"
      }
    ],
    "retryHint": "Split \\(86\\) into \\(80\\) and \\(6\\), halve each part, then put the halves together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:w3-B",
        "description": "Chose ₹\\(172\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the amount instead of halving it: \\(86 × 2 = 172\\), but half is one of \\(2\\) equal parts, so divide by \\(2\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-C",
        "description": "Chose ₹\\(8.60\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(10\\) instead of by \\(2\\): \\(86 ÷ 10 = 8.6\\), but half is one of \\(2\\) equal parts.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w3-D",
        "description": "Chose ₹\\(46\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(80\\) and left the \\(6\\) as it was: \\(80 ÷ 2 = 40\\) and \\(40 + 6 = 46\\), but the \\(6\\) must be halved too.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A recipe uses \\(4\\) cups of flour. How many cups for double?",
    "options": [
      {
        "text": "\\(6\\) cups",
        "correct": false,
        "feedback": "Chose \\(6\\) cups. Added \\(2\\) to the \\(4\\) cups instead of multiplying by \\(2\\): \\(4 + 2 = 6\\). Double means \\(4 × 2 = 8\\) cups.",
        "misconceptionId": "G6-SHIFT10:w4-A"
      },
      {
        "text": "\\(16\\) cups",
        "correct": false,
        "feedback": "Chose \\(16\\) cups. Doubled twice: \\(4 × 2 = 8\\), and then \\(8 × 2 = 16\\). Doubling once gives \\(4 × 2 = 8\\) cups.",
        "misconceptionId": "G6-HALFDOUBLE:w4-B"
      },
      {
        "text": "\\(2\\) cups",
        "correct": false,
        "feedback": "Chose \\(2\\) cups. Halved the \\(4\\) cups, \\(4 ÷ 2 = 2\\), instead of doubling them. Double means \\(4 × 2 = 8\\) cups.",
        "misconceptionId": "G6-HALFDOUBLE:w4-C"
      },
      {
        "text": "\\(8\\) cups",
        "correct": true,
        "feedback": "Correct. Double means two times as much: \\(4 × 2 = 8\\) cups."
      }
    ],
    "retryHint": "Say what double means for one cup, then do the same to all \\(4\\) cups.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w4-A",
        "description": "Chose \\(6\\) cups",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(2\\) to the \\(4\\) cups instead of multiplying by \\(2\\): \\(4 + 2 = 6\\).",
        "remediation": "Double means \\(4 × 2 = 8\\) cups."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w4-B",
        "description": "Chose \\(16\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled twice: \\(4 × 2 = 8\\), and then \\(8 × 2 = 16\\).",
        "remediation": "Doubling once gives \\(4 × 2 = 8\\) cups."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w4-C",
        "description": "Chose \\(2\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(4\\) cups, \\(4 ÷ 2 = 2\\), instead of doubling them.",
        "remediation": "Double means \\(4 × 2 = 8\\) cups."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Multiply \\(4\\) and \\(6\\) each by \\(3\\).",
    "options": [
      {
        "text": "\\(7\\) and \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(9\\). Added \\(3\\) to each number instead of multiplying, \\(4 + 3 = 7\\) and \\(6 + 3 = 9\\). Each number is multiplied: \\(4 × 3 = 12\\) and \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-SHIFT10:w5-A"
      },
      {
        "text": "\\(12\\) and \\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 3 = 12\\) and \\(6 × 3 = 18\\)."
      },
      {
        "text": "\\(12\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(12\\) and \\(6\\). Multiplied only the first number, \\(4 × 3 = 12\\), and left the \\(6\\) as it was. Both numbers are multiplied, so \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-C"
      },
      {
        "text": "\\(4\\) and \\(18\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(18\\). Multiplied only the second number, \\(6 × 3 = 18\\), and left the \\(4\\) as it was. Both numbers are multiplied, so \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Multiply the first number by \\(3\\), then multiply the second number by \\(3\\) separately; do not add.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w5-A",
        "description": "Chose \\(7\\) and \\(9\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(3\\) to each number instead of multiplying, \\(4 + 3 = 7\\) and \\(6 + 3 = 9\\).",
        "remediation": "Each number is multiplied: \\(4 × 3 = 12\\) and \\(6 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-C",
        "description": "Chose \\(12\\) and \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first number, \\(4 × 3 = 12\\), and left the \\(6\\) as it was.",
        "remediation": "Both numbers are multiplied, so \\(6 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-D",
        "description": "Chose \\(4\\) and \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the second number, \\(6 × 3 = 18\\), and left the \\(4\\) as it was.",
        "remediation": "Both numbers are multiplied, so \\(4 × 3 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Find \\(10\\%\\) of \\(70\\) stickers, then double it.",
    "options": [
      {
        "text": "\\(7\\) stickers",
        "correct": false,
        "feedback": "Chose \\(7\\) stickers. Found \\(10\\%\\) as \\(70 ÷ 10 = 7\\) and stopped; it still has to be doubled, \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-PERCENT:w6-A"
      },
      {
        "text": "\\(140\\) stickers",
        "correct": false,
        "feedback": "Chose \\(140\\) stickers. Doubled the \\(70\\) and never took \\(10\\%\\), \\(70 × 2 = 140\\); \\(10\\%\\) of \\(70\\) is \\(7\\), and \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-PERCENT:w6-B"
      },
      {
        "text": "\\(14\\) stickers",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) of \\(70\\) is \\(70 ÷ 10 = 7\\), then \\(7 × 2 = 14\\)."
      },
      {
        "text": "\\(1.4\\) stickers",
        "correct": false,
        "feedback": "Chose \\(1.4\\) stickers. Took \\(10\\%\\) as ÷ \\(100\\), \\(70 ÷ 100 = 0.7\\), then doubled, \\(0.7 × 2 = 1.4\\); \\(10\\%\\) is ÷ \\(10\\), \\(70 ÷ 10 = 7\\), and \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-PERCENT:w6-D"
      }
    ],
    "retryHint": "Find one tenth of \\(70\\) first, then use the word double.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w6-A",
        "description": "Chose \\(7\\) stickers",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) as \\(70 ÷ 10 = 7\\) and stopped; it still has to be doubled, \\(7 × 2 = 14\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w6-B",
        "description": "Chose \\(140\\) stickers",
        "rootCause": "Percentage Read as a Plain Number — Doubled the \\(70\\) and never took \\(10\\%\\), \\(70 × 2 = 140\\); \\(10\\%\\) of \\(70\\) is \\(7\\), and \\(7 × 2 = 14\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w6-D",
        "description": "Chose \\(1.4\\) stickers",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) as ÷ \\(100\\), \\(70 ÷ 100 = 0.7\\), then doubled, \\(0.7 × 2 = 1.4\\); \\(10\\%\\) is ÷ \\(10\\), \\(70 ÷ 10 = 7\\), and \\(7 × 2 = 14\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Write \\(\\frac{23}{100}\\) of a tank as a decimal.",
    "options": [
      {
        "text": "\\(2.3\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(2.3\\) of the tank. Divided \\(23\\) by \\(10\\) instead of by \\(100\\). Hundredths need \\(23 ÷ 100 = 0.23\\).",
        "misconceptionId": "G6-WRONGOP:w7-A"
      },
      {
        "text": "\\(0.77\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.77\\) of the tank. Wrote the part left over, \\(100 − 23 = 77\\) hundredths, instead of the \\(23\\) hundredths asked. \\(\\frac{23}{100}\\) is \\(0.23\\).",
        "misconceptionId": "G6-DECPLACE:w7-B"
      },
      {
        "text": "\\(0.123\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.123\\) of the tank. Put the \\(1\\) of the \\(100\\) and then the \\(23\\) after the point. Dividing the top number by the \\(100\\) gives \\(23 ÷ 100 = 0.23\\).",
        "misconceptionId": "G6-DECPLACE:w7-C"
      },
      {
        "text": "\\(0.23\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(\\frac{23}{100}\\) is \\(23\\) hundredths, which is \\(23 ÷ 100 = 0.23\\)."
      }
    ],
    "retryHint": "Hundredths end two places after the point, so write the \\(23\\) so that it finishes there.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w7-A",
        "description": "Chose \\(2.3\\) of the tank",
        "rootCause": "Wrong Operation Substituted — Divided \\(23\\) by \\(10\\) instead of by \\(100\\).",
        "remediation": "Hundredths need \\(23 ÷ 100 = 0.23\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w7-B",
        "description": "Chose \\(0.77\\) of the tank",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the part left over, \\(100 − 23 = 77\\) hundredths, instead of the \\(23\\) hundredths asked.",
        "remediation": "\\(\\frac{23}{100}\\) is \\(0.23\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w7-C",
        "description": "Chose \\(0.123\\) of the tank",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the \\(1\\) of the \\(100\\) and then the \\(23\\) after the point.",
        "remediation": "Dividing the top number by the \\(100\\) gives \\(23 ÷ 100 = 0.23\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share \\(12\\) stickers equally between \\(3\\) children. How many does each get?",
    "options": [
      {
        "text": "\\(4\\) stickers",
        "correct": true,
        "feedback": "Correct. Sharing equally between \\(3\\) is dividing by \\(3\\): \\(12 ÷ 3 = 4\\)."
      },
      {
        "text": "\\(3\\) stickers",
        "correct": false,
        "feedback": "Chose \\(3\\) stickers. Gave the number of children as the number of stickers each. Twelve stickers split into \\(3\\) piles: \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G6-RATIOPARTS:w8-B"
      },
      {
        "text": "\\(6\\) stickers",
        "correct": false,
        "feedback": "Chose \\(6\\) stickers. Divided by \\(2\\) as if two children shared: \\(12 ÷ 2 = 6\\). There are \\(3\\) children: \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G6-RATIOPARTS:w8-C"
      },
      {
        "text": "\\(9\\) stickers",
        "correct": false,
        "feedback": "Chose \\(9\\) stickers. Subtracted the \\(3\\) children from the \\(12\\) stickers: \\(12 − 3 = 9\\). Sharing equally is dividing: \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G6-RATIOPARTS:w8-D"
      }
    ],
    "retryHint": "Count out \\(12\\) counters and deal them one at a time into \\(3\\) piles.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w8-B",
        "description": "Chose \\(3\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the number of children as the number of stickers each.",
        "remediation": "Twelve stickers split into \\(3\\) piles: \\(12 ÷ 3 = 4\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w8-C",
        "description": "Chose \\(6\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided by \\(2\\) as if two children shared: \\(12 ÷ 2 = 6\\).",
        "remediation": "There are \\(3\\) children: \\(12 ÷ 3 = 4\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w8-D",
        "description": "Chose \\(9\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the \\(3\\) children from the \\(12\\) stickers: \\(12 − 3 = 9\\).",
        "remediation": "Sharing equally is dividing: \\(12 ÷ 3 = 4\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A grid of \\(100\\) squares has \\(35\\) shaded. What percentage is shaded?",
    "options": [
      {
        "text": "\\(65\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(65\\%\\) of the grid. Counted the unshaded squares, \\(100 − 35 = 65\\), instead of the shaded ones. The \\(35\\) shaded squares are \\(35\\) out of \\(100\\), so \\(35\\%\\).",
        "misconceptionId": "G6-DECPLACE:d1-A"
      },
      {
        "text": "\\(35\\%\\) of the grid",
        "correct": true,
        "feedback": "Correct. \\(35\\) shaded out of \\(100\\) squares is \\(35\\) in every \\(100\\), which is \\(35\\%\\)."
      },
      {
        "text": "\\(3.5\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(3.5\\%\\) of the grid. Divided \\(35\\) by \\(10\\), as if percent meant out of \\(10\\). Percent means out of \\(100\\), so \\(35\\) shaded squares are \\(35\\%\\).",
        "misconceptionId": "G6-PERCENT:d1-C"
      },
      {
        "text": "\\(0.35\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(0.35\\%\\) of the grid. Wrote \\(\\frac{35}{100}\\) as the decimal \\(0.35\\) and then kept the percent sign. \\(35\\) out of \\(100\\) is already \\(35\\%\\).",
        "misconceptionId": "G6-PERCENT:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d1-A",
        "description": "Chose \\(65\\%\\) of the grid",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the unshaded squares, \\(100 − 35 = 65\\), instead of the shaded ones.",
        "remediation": "The \\(35\\) shaded squares are \\(35\\) out of \\(100\\), so \\(35\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d1-C",
        "description": "Chose \\(3.5\\%\\) of the grid",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(35\\) by \\(10\\), as if percent meant out of \\(10\\).",
        "remediation": "Percent means out of \\(100\\), so \\(35\\) shaded squares are \\(35\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d1-D",
        "description": "Chose \\(0.35\\%\\) of the grid",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(\\frac{35}{100}\\) as the decimal \\(0.35\\) and then kept the percent sign.",
        "remediation": "\\(35\\) out of \\(100\\) is already \\(35\\%\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "\\(20\\) marbles are shared \\(1 : 3\\). How many marbles is one part?",
    "options": [
      {
        "text": "\\(15\\) marbles",
        "correct": false,
        "feedback": "Chose \\(15\\) marbles. Multiplied one part by the \\(3\\), which gives the larger share: \\(5 × 3 = 15\\). One part is the total over all the parts: \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-COMPARE:d2-A"
      },
      {
        "text": "\\(10\\) marbles",
        "correct": false,
        "feedback": "Chose \\(10\\) marbles. Divided the \\(20\\) by \\(2\\) because two people share it: \\(20 ÷ 2 = 10\\). The parts are unequal; there are \\(4\\) equal parts: \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-RATIOPARTS:d2-B"
      },
      {
        "text": "\\(4\\) marbles",
        "correct": false,
        "feedback": "Chose \\(4\\) marbles. Added the two terms and read the sum as marbles: \\(1 + 3 = 4\\). That counts parts; one part is \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-RATIOPARTS:d2-C"
      },
      {
        "text": "\\(5\\) marbles",
        "correct": true,
        "feedback": "Correct. The terms make \\(1 + 3 = 4\\) equal parts, and \\(20 ÷ 4 = 5\\)."
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d2-A",
        "description": "Chose \\(15\\) marbles",
        "rootCause": "Values Not Actually Compared — Multiplied one part by the \\(3\\), which gives the larger share: \\(5 × 3 = 15\\).",
        "remediation": "One part is the total over all the parts: \\(20 ÷ 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d2-B",
        "description": "Chose \\(10\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the \\(20\\) by \\(2\\) because two people share it: \\(20 ÷ 2 = 10\\).",
        "remediation": "The parts are unequal; there are \\(4\\) equal parts: \\(20 ÷ 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d2-C",
        "description": "Chose \\(4\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as marbles: \\(1 + 3 = 4\\).",
        "remediation": "That counts parts; one part is \\(20 ÷ 4 = 5\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(50\\%\\) of \\(64\\) kg.",
    "options": [
      {
        "text": "\\(0.64\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.64\\) kg. Divided by \\(100\\): \\(64 ÷ 100 = 0.64\\), but \\(50\\%\\) is \\(50\\) in every \\(100\\), which is one half, so divide by \\(2\\).",
        "misconceptionId": "G6-PERCENT:d3-A"
      },
      {
        "text": "\\(50\\) kg",
        "correct": false,
        "feedback": "Chose \\(50\\) kg. Took \\(50\\%\\) to mean \\(50\\) kg and ignored the \\(64\\) kg, but \\(50\\%\\) is a share of the amount: half of \\(64\\) is \\(32\\).",
        "misconceptionId": "G6-PERCENT:d3-B"
      },
      {
        "text": "\\(32\\) kg",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) is one half: \\(64 ÷ 2 = 32\\)."
      },
      {
        "text": "\\(14\\) kg",
        "correct": false,
        "feedback": "Chose \\(14\\) kg. Subtracted \\(50\\) from \\(64\\): \\(64 − 50 = 14\\), but a percentage is a share of the amount, not a number to take away.",
        "misconceptionId": "G6-PERCENT:d3-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d3-A",
        "description": "Chose \\(0.64\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(64 ÷ 100 = 0.64\\), but \\(50\\%\\) is \\(50\\) in every \\(100\\), which is one half, so divide by \\(2\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-B",
        "description": "Chose \\(50\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Took \\(50\\%\\) to mean \\(50\\) kg and ignored the \\(64\\) kg, but \\(50\\%\\) is a share of the amount: half of \\(64\\) is \\(32\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-D",
        "description": "Chose \\(14\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(50\\) from \\(64\\): \\(64 − 50 = 14\\), but a percentage is a share of the amount, not a number to take away.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(90\\) km on \\(6\\) litres. Find the distance per litre.",
    "options": [
      {
        "text": "\\(15\\) km per litre",
        "correct": true,
        "feedback": "Correct. One litre is one sixth of \\(6\\) litres, so divide: \\(90 ÷ 6 = 15\\) km per litre."
      },
      {
        "text": "\\(1.5\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(1.5\\) km per litre. Divided \\(9\\) by \\(6\\) and ignored the zero in \\(90\\). \\(90 ÷ 6 = 15\\), so the car goes \\(15\\) km on each litre.",
        "misconceptionId": "G6-DECCOMPARE:d4-B"
      },
      {
        "text": "\\(45\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(45\\) km per litre. Halved the distance, \\(90 ÷ 2 = 45\\), instead of dividing by the \\(6\\) litres. \\(90 ÷ 6 = 15\\) km per litre.",
        "misconceptionId": "G6-HALFDOUBLE:d4-C"
      },
      {
        "text": "\\(84\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(84\\) km per litre. Subtracted the litres from the distance: \\(90 − 6 = 84\\). To find one litre, divide: \\(90 ÷ 6 = 15\\) km per litre.",
        "misconceptionId": "G6-UNITARY:d4-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d4-B",
        "description": "Chose \\(1.5\\) km per litre",
        "rootCause": "Decimals Compared as Whole Numbers — Divided \\(9\\) by \\(6\\) and ignored the zero in \\(90\\).",
        "remediation": "\\(90 ÷ 6 = 15\\), so the car goes \\(15\\) km on each litre."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d4-C",
        "description": "Chose \\(45\\) km per litre",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the distance, \\(90 ÷ 2 = 45\\), instead of dividing by the \\(6\\) litres.",
        "remediation": "\\(90 ÷ 6 = 15\\) km per litre."
      },
      {
        "misconceptionId": "G6-UNITARY:d4-D",
        "description": "Chose \\(84\\) km per litre",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the litres from the distance: \\(90 − 6 = 84\\).",
        "remediation": "To find one litre, divide: \\(90 ÷ 6 = 15\\) km per litre."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Mix: \\(7\\) spoons sugar, \\(4\\) spoons flour. Write sugar to flour.",
    "options": [
      {
        "text": "\\(4 : 7\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(4 : 7\\) (sugar to flour). Put the smaller count first, as if a ratio always starts with the smaller number. The question names sugar first, so it is \\(7 : 4\\).",
        "misconceptionId": "G6-RATIO:d5-A"
      },
      {
        "text": "\\(7 : 11\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(7 : 11\\) (sugar to flour). Added \\(7 + 4 = 11\\) and put the total after the sugar. The second term is the flour itself, \\(4\\), so it is \\(7 : 4\\).",
        "misconceptionId": "G6-RATIOPARTS:d5-B"
      },
      {
        "text": "\\(3 : 4\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(3 : 4\\) (sugar to flour). Subtracted \\(7 − 4 = 3\\) and wrote that where the sugar belongs. The first term is the \\(7\\) spoons of sugar, so it is \\(7 : 4\\).",
        "misconceptionId": "G6-RATIOPARTS:d5-C"
      },
      {
        "text": "\\(7 : 4\\) (sugar to flour)",
        "correct": true,
        "feedback": "Correct. Sugar is named first, so write the \\(7\\) sugar then the \\(4\\) flour: \\(7 : 4\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d5-A",
        "description": "Chose \\(4 : 7\\) (sugar to flour)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Put the smaller count first, as if a ratio always starts with the smaller number.",
        "remediation": "The question names sugar first, so it is \\(7 : 4\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d5-B",
        "description": "Chose \\(7 : 11\\) (sugar to flour)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added \\(7 + 4 = 11\\) and put the total after the sugar.",
        "remediation": "The second term is the flour itself, \\(4\\), so it is \\(7 : 4\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d5-C",
        "description": "Chose \\(3 : 4\\) (sugar to flour)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted \\(7 − 4 = 3\\) and wrote that where the sugar belongs.",
        "remediation": "The first term is the \\(7\\) spoons of sugar, so it is \\(7 : 4\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A class has \\(60\\) pupils; \\(15\\%\\) are absent. How many are present?",
    "options": [
      {
        "text": "\\(48\\) pupils",
        "correct": false,
        "feedback": "Chose \\(48\\) pupils. Built \\(15\\%\\) as \\(10\\% + 10\\%\\), \\(6 + 6 = 12\\), and took that off, \\(60 − 12 = 48\\); \\(15\\%\\) is \\(10\\% + 5\\%\\), \\(6 + 3 = 9\\), and \\(60 − 9 = 51\\).",
        "misconceptionId": "G6-PERCENT:d6-A"
      },
      {
        "text": "\\(51\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) of \\(60\\) is \\(6\\) and \\(5\\%\\) is \\(3\\), so \\(15\\%\\) is \\(6 + 3 = 9\\) absent; then \\(60 − 9 = 51\\)."
      },
      {
        "text": "\\(45\\) pupils",
        "correct": false,
        "feedback": "Chose \\(45\\) pupils. Subtracted \\(15\\) as a number of pupils, \\(60 − 15 = 45\\); \\(15\\%\\) of \\(60\\) is \\(6 + 3 = 9\\), and \\(60 − 9 = 51\\).",
        "misconceptionId": "G6-PERCENT:d6-C"
      },
      {
        "text": "\\(9\\) pupils",
        "correct": false,
        "feedback": "Chose \\(9\\) pupils. Answered with the absent pupils, \\(6 + 3 = 9\\), but the question asks who is present; \\(60 − 9 = 51\\).",
        "misconceptionId": "G6-WRONGQ:d6-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d6-A",
        "description": "Chose \\(48\\) pupils",
        "rootCause": "Percentage Read as a Plain Number — Built \\(15\\%\\) as \\(10\\% + 10\\%\\), \\(6 + 6 = 12\\), and took that off, \\(60 − 12 = 48\\); \\(15\\%\\) is \\(10\\% + 5\\%\\), \\(6 + 3 = 9\\), and \\(60 − 9 = 51\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d6-C",
        "description": "Chose \\(45\\) pupils",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(15\\) as a number of pupils, \\(60 − 15 = 45\\); \\(15\\%\\) of \\(60\\) is \\(6 + 3 = 9\\), and \\(60 − 9 = 51\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-WRONGQ:d6-D",
        "description": "Chose \\(9\\) pupils",
        "rootCause": "Wrong Value Reported — Answered with the absent pupils, \\(6 + 3 = 9\\), but the question asks who is present; \\(60 − 9 = 51\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A tank is \\(\\frac{9}{100}\\) full. What percentage is full?",
    "options": [
      {
        "text": "\\(9\\%\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(\\frac{9}{100}\\) means \\(9\\) out of every \\(100\\), so the tank is \\(9\\%\\) full."
      },
      {
        "text": "\\(91\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(91\\%\\) of the tank. Subtracted \\(100 − 9 = 91\\) to find the part that is not full. The full part is \\(9\\) out of \\(100\\), so \\(9\\%\\).",
        "misconceptionId": "G6-RATIOPARTS:d7-B"
      },
      {
        "text": "\\(0.09\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.09\\%\\) of the tank. Divided \\(9\\) by \\(100\\) to get \\(0.09\\) and then put a percent sign on it. \\(9\\) out of \\(100\\) is already \\(9\\%\\).",
        "misconceptionId": "G6-PERCENT:d7-C"
      },
      {
        "text": "\\(90\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(90\\%\\) of the tank. Read the denominator as \\(10\\), so \\(\\frac{9}{10}\\), and wrote that as \\(90\\%\\). The denominator is \\(100\\), so \\(9\\) out of \\(100\\) is \\(9\\%\\).",
        "misconceptionId": "G6-PERCENT:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d7-B",
        "description": "Chose \\(91\\%\\) of the tank",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted \\(100 − 9 = 91\\) to find the part that is not full.",
        "remediation": "The full part is \\(9\\) out of \\(100\\), so \\(9\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-C",
        "description": "Chose \\(0.09\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(9\\) by \\(100\\) to get \\(0.09\\) and then put a percent sign on it.",
        "remediation": "\\(9\\) out of \\(100\\) is already \\(9\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-D",
        "description": "Chose \\(90\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Read the denominator as \\(10\\), so \\(\\frac{9}{10}\\), and wrote that as \\(90\\%\\).",
        "remediation": "The denominator is \\(100\\), so \\(9\\) out of \\(100\\) is \\(9\\%\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "In a \\(2 : 5\\) ratio each part is \\(6\\) stickers. Second share?",
    "options": [
      {
        "text": "\\(12\\) stickers",
        "correct": false,
        "feedback": "Chose \\(12\\) stickers. Multiplied the part by the first term, \\(2\\), and not the second: \\(6 × 2 = 12\\). The second share has \\(5\\) parts: \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-A"
      },
      {
        "text": "\\(11\\) stickers",
        "correct": false,
        "feedback": "Chose \\(11\\) stickers. Added the \\(5\\) to the part instead of multiplying: \\(6 + 5 = 11\\). Five parts of \\(6\\) stickers each: \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-SHIFT10:d8-B"
      },
      {
        "text": "\\(30\\) stickers",
        "correct": true,
        "feedback": "Correct. The second share is \\(5\\) parts of \\(6\\) stickers each: \\(6 × 5 = 30\\)."
      },
      {
        "text": "\\(42\\) stickers",
        "correct": false,
        "feedback": "Chose \\(42\\) stickers. Multiplied the part by both terms together: \\(2 + 5 = 7\\), then \\(6 × 7 = 42\\). The second share is only its own \\(5\\) parts: \\(6 × 5 = 30\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d8-A",
        "description": "Chose \\(12\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the part by the first term, \\(2\\), and not the second: \\(6 × 2 = 12\\).",
        "remediation": "The second share has \\(5\\) parts: \\(6 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d8-B",
        "description": "Chose \\(11\\) stickers",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the \\(5\\) to the part instead of multiplying: \\(6 + 5 = 11\\).",
        "remediation": "Five parts of \\(6\\) stickers each: \\(6 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d8-D",
        "description": "Chose \\(42\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the part by both terms together: \\(2 + 5 = 7\\), then \\(6 × 7 = 42\\).",
        "remediation": "The second share is only its own \\(5\\) parts: \\(6 × 5 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(10\\%\\) of \\(350\\) m.",
    "options": [
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Took \\(10\\%\\) to mean \\(10\\) m and ignored the \\(350\\) m, but \\(10\\%\\) is a tenth of the length: \\(350 ÷ 10 = 35\\).",
        "misconceptionId": "G6-PERCENT:d9-A"
      },
      {
        "text": "\\(340\\) m",
        "correct": false,
        "feedback": "Chose \\(340\\) m. Subtracted \\(10\\) from \\(350\\): \\(350 − 10 = 340\\), but a percentage is a share of the length, not a number to take away.",
        "misconceptionId": "G6-PERCENT:d9-B"
      },
      {
        "text": "\\(35\\) m",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is one tenth: \\(350 ÷ 10 = 35\\)."
      },
      {
        "text": "\\(3.5\\) m",
        "correct": false,
        "feedback": "Chose \\(3.5\\) m. Divided by \\(100\\): \\(350 ÷ 100 = 3.5\\), but \\(10\\%\\) is \\(10\\) in every \\(100\\), which is a tenth, so divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:d9-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d9-A",
        "description": "Chose \\(10\\) m",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) to mean \\(10\\) m and ignored the \\(350\\) m, but \\(10\\%\\) is a tenth of the length: \\(350 ÷ 10 = 35\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-B",
        "description": "Chose \\(340\\) m",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(10\\) from \\(350\\): \\(350 − 10 = 340\\), but a percentage is a share of the length, not a number to take away.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-D",
        "description": "Chose \\(3.5\\) m",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(350 ÷ 100 = 3.5\\), but \\(10\\%\\) is \\(10\\) in every \\(100\\), which is a tenth, so divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A recipe for \\(6\\) uses \\(9\\) cups. How many cups for \\(12\\)?",
    "options": [
      {
        "text": "\\(15\\) cups",
        "correct": false,
        "feedback": "Chose \\(15\\) cups. Added the \\(6\\) extra people to the cups: \\(9 + 6 = 15\\). The recipe doubles from \\(6\\) to \\(12\\) people, so the cups double: \\(9 × 2 = 18\\) cups.",
        "misconceptionId": "G6-UNITARY:d10-A"
      },
      {
        "text": "\\(4.5\\) cups",
        "correct": false,
        "feedback": "Chose \\(4.5\\) cups. Halved the cups, \\(9 ÷ 2 = 4.5\\), though the people are doubled. \\(6\\) doubled is \\(12\\), so the cups double: \\(9 × 2 = 18\\) cups.",
        "misconceptionId": "G6-HALFDOUBLE:d10-B"
      },
      {
        "text": "\\(21\\) cups",
        "correct": false,
        "feedback": "Chose \\(21\\) cups. Added the \\(12\\) people to the \\(9\\) cups: \\(9 + 12 = 21\\). The recipe doubles from \\(6\\) to \\(12\\) people, so \\(9 × 2 = 18\\) cups.",
        "misconceptionId": "G6-UNITARY:d10-C"
      },
      {
        "text": "\\(18\\) cups",
        "correct": true,
        "feedback": "Correct. \\(12\\) is double \\(6\\), so double the cups: \\(9 × 2 = 18\\) cups."
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:d10-A",
        "description": "Chose \\(15\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(6\\) extra people to the cups: \\(9 + 6 = 15\\).",
        "remediation": "The recipe doubles from \\(6\\) to \\(12\\) people, so the cups double: \\(9 × 2 = 18\\) cups."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d10-B",
        "description": "Chose \\(4.5\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the cups, \\(9 ÷ 2 = 4.5\\), though the people are doubled.",
        "remediation": "\\(6\\) doubled is \\(12\\), so the cups double: \\(9 × 2 = 18\\) cups."
      },
      {
        "misconceptionId": "G6-UNITARY:d10-C",
        "description": "Chose \\(21\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(12\\) people to the \\(9\\) cups: \\(9 + 12 = 21\\).",
        "remediation": "The recipe doubles from \\(6\\) to \\(12\\) people, so \\(9 × 2 = 18\\) cups."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Red to blue is \\(2 : 7\\). Double both terms. New ratio?",
    "options": [
      {
        "text": "\\(4 : 9\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(4 : 9\\) (red to blue). Added \\(2\\) to each term, \\(2 + 2 = 4\\) and \\(7 + 2 = 9\\), instead of doubling. Doubling multiplies: \\(2 × 2 = 4\\) and \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-HALFDOUBLE:d11-A"
      },
      {
        "text": "\\(4 : 14\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 = 4\\) and \\(7 × 2 = 14\\), so the new ratio is \\(4 : 14\\)."
      },
      {
        "text": "\\(2 : 14\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(2 : 14\\) (red to blue). Doubled only the blue term, \\(7 × 2 = 14\\), and left the \\(2\\) as it was. Both terms are doubled, so \\(2 × 2 = 4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d11-C"
      },
      {
        "text": "\\(4 : 7\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(4 : 7\\) (red to blue). Doubled only the red term, \\(2 × 2 = 4\\), and left the \\(7\\) as it was. Both terms are doubled, so \\(7 × 2 = 14\\).",
        "misconceptionId": "G6-HALFDOUBLE:d11-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d11-A",
        "description": "Chose \\(4 : 9\\) (red to blue)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Added \\(2\\) to each term, \\(2 + 2 = 4\\) and \\(7 + 2 = 9\\), instead of doubling.",
        "remediation": "Doubling multiplies: \\(2 × 2 = 4\\) and \\(7 × 2 = 14\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d11-C",
        "description": "Chose \\(2 : 14\\) (red to blue)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled only the blue term, \\(7 × 2 = 14\\), and left the \\(2\\) as it was.",
        "remediation": "Both terms are doubled, so \\(2 × 2 = 4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d11-D",
        "description": "Chose \\(4 : 7\\) (red to blue)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled only the red term, \\(2 × 2 = 4\\), and left the \\(7\\) as it was.",
        "remediation": "Both terms are doubled, so \\(7 × 2 = 14\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Boys to girls is \\(1 : 4\\). What percentage are boys?",
    "options": [
      {
        "text": "\\(20\\%\\) are boys",
        "correct": true,
        "feedback": "Correct. Parts in all: \\(1 + 4 = 5\\); the boys are \\(1 ÷ 5 = 0.2\\), which is \\(20\\%\\)."
      },
      {
        "text": "\\(25\\%\\) are boys",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) are boys. Wrote the ratio as \\(1\\) out of \\(4\\), \\(1 ÷ 4 = 0.25\\), which is \\(25\\%\\); that compares boys with girls only, and the whole is \\(1 + 4 = 5\\), so \\(1 ÷ 5 = 0.2\\).",
        "misconceptionId": "G6-PERCENT:d12-B"
      },
      {
        "text": "\\(80\\%\\) are boys",
        "correct": false,
        "feedback": "Chose \\(80\\%\\) are boys. Used the girls' term, \\(4 ÷ 5 = 0.8\\), which is \\(80\\%\\); the boys are \\(1\\) of the \\(5\\) parts, \\(1 ÷ 5 = 0.2 = 20\\%\\).",
        "misconceptionId": "G6-PERCENT:d12-C"
      },
      {
        "text": "\\(14\\%\\) are boys",
        "correct": false,
        "feedback": "Chose \\(14\\%\\) are boys. Put the two terms side by side as \\(1\\) and \\(4\\) and wrote \\(14\\%\\); the boys are \\(1\\) of the \\(5\\) parts, \\(1 ÷ 5 = 0.2 = 20\\%\\).",
        "misconceptionId": "G6-PERCENT:d12-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems; understanding percentage as parts in every \\(100\\) and expressing simple fractions as percentages, from Stage 6, extended here beyond simple fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d12-B",
        "description": "Chose \\(25\\%\\) are boys",
        "rootCause": "Percentage Read as a Plain Number — Wrote the ratio as \\(1\\) out of \\(4\\), \\(1 ÷ 4 = 0.25\\), which is \\(25\\%\\); that compares boys with girls only, and the whole is \\(1 + 4 = 5\\), so \\(1 ÷ 5 = 0.2\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-C",
        "description": "Chose \\(80\\%\\) are boys",
        "rootCause": "Percentage Read as a Plain Number — Used the girls' term, \\(4 ÷ 5 = 0.8\\), which is \\(80\\%\\); the boys are \\(1\\) of the \\(5\\) parts, \\(1 ÷ 5 = 0.2 = 20\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-D",
        "description": "Chose \\(14\\%\\) are boys",
        "rootCause": "Percentage Read as a Plain Number — Put the two terms side by side as \\(1\\) and \\(4\\) and wrote \\(14\\%\\); the boys are \\(1\\) of the \\(5\\) parts, \\(1 ÷ 5 = 0.2 = 20\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A test result is \\(62\\%\\). What does that mean?",
    "options": [
      {
        "text": "\\(62\\) marks, whatever the test is out of",
        "correct": false,
        "feedback": "Chose \\(62\\) marks, whatever the test is out of. Read the \\(62\\) as a plain number of marks and ignored the \\(100\\) behind a percentage. Percent means out of every \\(100\\), so \\(62\\%\\) is \\(62\\) marks out of \\(100\\).",
        "misconceptionId": "G6-PERCENT:d13-A"
      },
      {
        "text": "\\(100\\) marks out of every \\(62\\)",
        "correct": false,
        "feedback": "Chose \\(100\\) marks out of every \\(62\\). Turned the fraction upside down, with \\(100\\) on top. \\(62\\%\\) is \\(62\\) out of \\(100\\), not \\(100\\) out of \\(62\\).",
        "misconceptionId": "G6-PERCENT:d13-B"
      },
      {
        "text": "\\(38\\) marks out of every \\(100\\)",
        "correct": false,
        "feedback": "Chose \\(38\\) marks out of every \\(100\\). Found the marks lost, \\(100 − 62 = 38\\), instead of the marks gained. \\(62\\%\\) is the \\(62\\) marks gained out of \\(100\\).",
        "misconceptionId": "G6-WRONGOP:d13-C"
      },
      {
        "text": "\\(62\\) marks out of every \\(100\\)",
        "correct": true,
        "feedback": "Correct. Percent means out of every \\(100\\), so \\(62\\%\\) is \\(62\\) marks out of every \\(100\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d13-A",
        "description": "Chose \\(62\\) marks, whatever the test is out of",
        "rootCause": "Percentage Read as a Plain Number — Read the \\(62\\) as a plain number of marks and ignored the \\(100\\) behind a percentage.",
        "remediation": "Percent means out of every \\(100\\), so \\(62\\%\\) is \\(62\\) marks out of \\(100\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d13-B",
        "description": "Chose \\(100\\) marks out of every \\(62\\)",
        "rootCause": "Percentage Read as a Plain Number — Turned the fraction upside down, with \\(100\\) on top.",
        "remediation": "\\(62\\%\\) is \\(62\\) out of \\(100\\), not \\(100\\) out of \\(62\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-C",
        "description": "Chose \\(38\\) marks out of every \\(100\\)",
        "rootCause": "Wrong Operation Substituted — Found the marks lost, \\(100 − 62 = 38\\), instead of the marks gained.",
        "remediation": "\\(62\\%\\) is the \\(62\\) marks gained out of \\(100\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "₹\\(60\\) is shared \\(1 : 4\\). What is the smaller share?",
    "options": [
      {
        "text": "₹\\(48\\) (smaller share)",
        "correct": false,
        "feedback": "Chose ₹\\(48\\) (smaller share). Found the larger share, \\(4\\) parts of \\(12\\): \\(12 × 4 = 48\\). The smaller share is the \\(1\\) part: \\(60 ÷ 5 = 12\\).",
        "misconceptionId": "G6-COMPARE:d14-A"
      },
      {
        "text": "₹\\(12\\) (smaller share)",
        "correct": true,
        "feedback": "Correct. \\(1 + 4 = 5\\) parts, and the \\(1\\) part is \\(60 ÷ 5 = 12\\)."
      },
      {
        "text": "₹\\(30\\) (smaller share)",
        "correct": false,
        "feedback": "Chose ₹\\(30\\) (smaller share). Halved the money as if the two shares were equal: \\(60 ÷ 2 = 30\\). The shares are \\(1\\) part and \\(4\\) parts: \\(60 ÷ 5 = 12\\).",
        "misconceptionId": "G6-HALFDOUBLE:d14-C"
      },
      {
        "text": "₹\\(15\\) (smaller share)",
        "correct": false,
        "feedback": "Chose ₹\\(15\\) (smaller share). Divided by the \\(4\\) only, not by all \\(5\\) parts: \\(60 ÷ 4 = 15\\). Total parts are \\(1 + 4 = 5\\), so \\(60 ÷ 5 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d14-A",
        "description": "Chose ₹\\(48\\) (smaller share)",
        "rootCause": "Values Not Actually Compared — Found the larger share, \\(4\\) parts of \\(12\\): \\(12 × 4 = 48\\).",
        "remediation": "The smaller share is the \\(1\\) part: \\(60 ÷ 5 = 12\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d14-C",
        "description": "Chose ₹\\(30\\) (smaller share)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the money as if the two shares were equal: \\(60 ÷ 2 = 30\\).",
        "remediation": "The shares are \\(1\\) part and \\(4\\) parts: \\(60 ÷ 5 = 12\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-D",
        "description": "Chose ₹\\(15\\) (smaller share)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided by the \\(4\\) only, not by all \\(5\\) parts: \\(60 ÷ 4 = 15\\).",
        "remediation": "Total parts are \\(1 + 4 = 5\\), so \\(60 ÷ 5 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(25\\%\\) of ₹\\(160\\).",
    "options": [
      {
        "text": "₹\\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter: \\(160 ÷ 4 = 40\\)."
      },
      {
        "text": "₹\\(80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(80\\). Halved the amount: \\(160 ÷ 2 = 80\\), but \\(25\\%\\) is a quarter, not a half.",
        "misconceptionId": "G6-PERCENT:d15-B"
      },
      {
        "text": "₹\\(25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(25\\). Took \\(25\\%\\) to mean ₹\\(25\\) and ignored the ₹\\(160\\), but \\(25\\%\\) is a quarter of the amount.",
        "misconceptionId": "G6-PERCENT:d15-C"
      },
      {
        "text": "₹\\(32\\)",
        "correct": false,
        "feedback": "Chose ₹\\(32\\). Divided by \\(5\\): \\(160 ÷ 5 = 32\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "misconceptionId": "G6-PERCENT:d15-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d15-B",
        "description": "Chose ₹\\(80\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the amount: \\(160 ÷ 2 = 80\\), but \\(25\\%\\) is a quarter, not a half.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-C",
        "description": "Chose ₹\\(25\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) to mean ₹\\(25\\) and ignored the ₹\\(160\\), but \\(25\\%\\) is a quarter of the amount.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-D",
        "description": "Chose ₹\\(32\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\): \\(160 ÷ 5 = 32\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A recipe for \\(10\\) uses \\(14\\) cups. How many cups for \\(5\\)?",
    "options": [
      {
        "text": "\\(9\\) cups",
        "correct": false,
        "feedback": "Chose \\(9\\) cups. Subtracted the \\(5\\) people from the \\(14\\) cups: \\(14 − 5 = 9\\). \\(5\\) is half of \\(10\\), so halve the cups: \\(14 ÷ 2 = 7\\) cups.",
        "misconceptionId": "G6-UNITARY:d16-A"
      },
      {
        "text": "\\(2.8\\) cups",
        "correct": false,
        "feedback": "Chose \\(2.8\\) cups. Divided the cups by the \\(5\\) people, \\(14 ÷ 5 = 2.8\\), instead of by \\(2\\). \\(5\\) is half of \\(10\\), so \\(14 ÷ 2 = 7\\) cups.",
        "misconceptionId": "G6-WRONGOP:d16-B"
      },
      {
        "text": "\\(7\\) cups",
        "correct": true,
        "feedback": "Correct. \\(5\\) is half of \\(10\\), so halve the cups: \\(14 ÷ 2 = 7\\) cups."
      },
      {
        "text": "\\(28\\) cups",
        "correct": false,
        "feedback": "Chose \\(28\\) cups. Doubled the cups, \\(14 × 2 = 28\\), though fewer people need fewer cups. \\(5\\) is half of \\(10\\), so \\(14 ÷ 2 = 7\\) cups.",
        "misconceptionId": "G6-HALFDOUBLE:d16-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:d16-A",
        "description": "Chose \\(9\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the \\(5\\) people from the \\(14\\) cups: \\(14 − 5 = 9\\).",
        "remediation": "\\(5\\) is half of \\(10\\), so halve the cups: \\(14 ÷ 2 = 7\\) cups."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-B",
        "description": "Chose \\(2.8\\) cups",
        "rootCause": "Wrong Operation Substituted — Divided the cups by the \\(5\\) people, \\(14 ÷ 5 = 2.8\\), instead of by \\(2\\).",
        "remediation": "\\(5\\) is half of \\(10\\), so \\(14 ÷ 2 = 7\\) cups."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d16-D",
        "description": "Chose \\(28\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the cups, \\(14 × 2 = 28\\), though fewer people need fewer cups.",
        "remediation": "\\(5\\) is half of \\(10\\), so \\(14 ÷ 2 = 7\\) cups."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Cats to dogs is \\(2 : 5\\). \\(6\\) cats means how many dogs?",
    "options": [
      {
        "text": "\\(9\\) dogs",
        "correct": false,
        "feedback": "Chose \\(9\\) dogs. Added the extra cats to the dogs term, \\(6 − 2 = 4\\) and \\(5 + 4 = 9\\), instead of multiplying. The cat term was multiplied by \\(3\\) \\((2 × 3 = 6)\\), so \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-SHIFT10:d17-A"
      },
      {
        "text": "\\(11\\) dogs",
        "correct": false,
        "feedback": "Chose \\(11\\) dogs. Added the \\(6\\) cats to the dog term, \\(5 + 6 = 11\\). Ratio terms scale by multiplying, and \\(2 × 3 = 6\\), so \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-RATIOPARTS:d17-B"
      },
      {
        "text": "\\(30\\) dogs",
        "correct": false,
        "feedback": "Chose \\(30\\) dogs. Multiplied the \\(6\\) cats by the dog term, \\(6 × 5 = 30\\), instead of scaling the ratio. The scale is \\(6 ÷ 2 = 3\\), so \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-RATIO:d17-C"
      },
      {
        "text": "\\(15\\) dogs",
        "correct": true,
        "feedback": "Correct. \\(2 × 3 = 6\\), so multiply the dogs term the same way: \\(5 × 3 = 15\\) dogs."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d17-A",
        "description": "Chose \\(9\\) dogs",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the extra cats to the dogs term, \\(6 − 2 = 4\\) and \\(5 + 4 = 9\\), instead of multiplying.",
        "remediation": "The cat term was multiplied by \\(3\\) \\((2 × 3 = 6)\\), so \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d17-B",
        "description": "Chose \\(11\\) dogs",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the \\(6\\) cats to the dog term, \\(5 + 6 = 11\\).",
        "remediation": "Ratio terms scale by multiplying, and \\(2 × 3 = 6\\), so \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G6-RATIO:d17-C",
        "description": "Chose \\(30\\) dogs",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(6\\) cats by the dog term, \\(6 × 5 = 30\\), instead of scaling the ratio.",
        "remediation": "The scale is \\(6 ÷ 2 = 3\\), so \\(5 × 3 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "What is \\(20\\%\\) of \\(1.5\\) kg, in grams?",
    "options": [
      {
        "text": "\\(150\\) grams",
        "correct": false,
        "feedback": "Chose \\(150\\) grams. Took \\(20\\%\\) as ÷ \\(10\\), \\(1.5 ÷ 10 = 0.15\\) kg, and \\(0.15 × 1000 = 150\\); \\(20\\%\\) is one fifth, \\(1.5 ÷ 5 = 0.3\\) kg, and \\(0.3 × 1000 = 300\\).",
        "misconceptionId": "G6-PERCENT:d18-A"
      },
      {
        "text": "\\(75\\) grams",
        "correct": false,
        "feedback": "Chose \\(75\\) grams. Divided by the percentage number, \\(1.5 ÷ 20 = 0.075\\) kg, and \\(0.075 × 1000 = 75\\); \\(20\\%\\) is one fifth, \\(1.5 ÷ 5 = 0.3\\) kg, and \\(0.3 × 1000 = 300\\).",
        "misconceptionId": "G6-PERCENT:d18-B"
      },
      {
        "text": "\\(300\\) grams",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) is one fifth, \\(1.5 ÷ 5 = 0.3\\) kg; then \\(0.3 × 1000 = 300\\) g."
      },
      {
        "text": "\\(30\\) grams",
        "correct": false,
        "feedback": "Chose \\(30\\) grams. Changed \\(0.3\\) kg to grams with × \\(100\\), \\(0.3 × 100 = 30\\); a kilogram is \\(1000\\) g, so \\(0.3 × 1000 = 300\\).",
        "misconceptionId": "G6-UNITCONV:d18-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6, extended here beyond whole numbers to a decimal mass.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d18-A",
        "description": "Chose \\(150\\) grams",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) as ÷ \\(10\\), \\(1.5 ÷ 10 = 0.15\\) kg, and \\(0.15 × 1000 = 150\\); \\(20\\%\\) is one fifth, \\(1.5 ÷ 5 = 0.3\\) kg, and \\(0.3 × 1000 = 300\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d18-B",
        "description": "Chose \\(75\\) grams",
        "rootCause": "Percentage Read as a Plain Number — Divided by the percentage number, \\(1.5 ÷ 20 = 0.075\\) kg, and \\(0.075 × 1000 = 75\\); \\(20\\%\\) is one fifth, \\(1.5 ÷ 5 = 0.3\\) kg, and \\(0.3 × 1000 = 300\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-UNITCONV:d18-D",
        "description": "Chose \\(30\\) grams",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Changed \\(0.3\\) kg to grams with × \\(100\\), \\(0.3 × 100 = 30\\); a kilogram is \\(1000\\) g, so \\(0.3 × 1000 = 300\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A tank is \\(\\frac{3}{10}\\) full. What percentage is full?",
    "options": [
      {
        "text": "\\(3\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(3\\%\\) of the tank. Used the top number \\(3\\) as the percentage and ignored the \\(10\\) underneath. Tenths must become hundredths first: \\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\).",
        "misconceptionId": "G6-PERCENT:d19-A"
      },
      {
        "text": "\\(30\\%\\) of the tank",
        "correct": true,
        "feedback": "Correct. Multiply the top and bottom by \\(10\\): \\(\\frac{3}{10} = \\frac{30}{100}\\), which is \\(30\\%\\)."
      },
      {
        "text": "\\(70\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(70\\%\\) of the tank. Worked out the part that is not full, \\(\\frac{7}{10} = 70\\%\\), instead of the \\(\\frac{3}{10}\\) that is full. \\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\).",
        "misconceptionId": "G6-PERCENT:d19-C"
      },
      {
        "text": "\\(0.3\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.3\\%\\) of the tank. Divided \\(3\\) by \\(10\\) to get \\(0.3\\) and then kept a percent sign. \\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\).",
        "misconceptionId": "G6-PERCENT:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d19-A",
        "description": "Chose \\(3\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Used the top number \\(3\\) as the percentage and ignored the \\(10\\) underneath.",
        "remediation": "Tenths must become hundredths first: \\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-C",
        "description": "Chose \\(70\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Worked out the part that is not full, \\(\\frac{7}{10} = 70\\%\\), instead of the \\(\\frac{3}{10}\\) that is full.",
        "remediation": "\\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-D",
        "description": "Chose \\(0.3\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(3\\) by \\(10\\) to get \\(0.3\\) and then kept a percent sign.",
        "remediation": "\\(\\frac{3}{10} = \\frac{30}{100}\\), so \\(30\\%\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "\\(90\\) pencils are shared \\(4 : 5\\). How many pencils is one part?",
    "options": [
      {
        "text": "\\(10\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(4 + 5 = 9\\) equal parts, and \\(90 ÷ 9 = 10\\)."
      },
      {
        "text": "\\(45\\) pencils",
        "correct": false,
        "feedback": "Chose \\(45\\) pencils. Divided the \\(90\\) by \\(2\\), treating the shares as equal: \\(90 ÷ 2 = 45\\). There are \\(9\\) equal parts: \\(90 ÷ 9 = 10\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-B"
      },
      {
        "text": "\\(20\\) pencils",
        "correct": false,
        "feedback": "Chose \\(20\\) pencils. Multiplied the two terms: \\(4 × 5 = 20\\). One part comes from dividing by their sum: \\(90 ÷ 9 = 10\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-C"
      },
      {
        "text": "\\(9\\) pencils",
        "correct": false,
        "feedback": "Chose \\(9\\) pencils. Added the two terms and read the sum as pencils: \\(4 + 5 = 9\\). That is the number of parts; one part is \\(90 ÷ 9 = 10\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d20-B",
        "description": "Chose \\(45\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the \\(90\\) by \\(2\\), treating the shares as equal: \\(90 ÷ 2 = 45\\).",
        "remediation": "There are \\(9\\) equal parts: \\(90 ÷ 9 = 10\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d20-C",
        "description": "Chose \\(20\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the two terms: \\(4 × 5 = 20\\).",
        "remediation": "One part comes from dividing by their sum: \\(90 ÷ 9 = 10\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d20-D",
        "description": "Chose \\(9\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as pencils: \\(4 + 5 = 9\\).",
        "remediation": "That is the number of parts; one part is \\(90 ÷ 9 = 10\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(10\\%\\) of \\(7.5\\) kg.",
    "options": [
      {
        "text": "\\(0.075\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.075\\) kg. Divided by \\(100\\): \\(7.5 ÷ 100 = 0.075\\), but \\(10\\%\\) is a tenth of the mass, so divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:d21-A"
      },
      {
        "text": "\\(3.75\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.75\\) kg. Halved the mass: \\(7.5 ÷ 2 = 3.75\\), but \\(10\\%\\) is a tenth, not a half.",
        "misconceptionId": "G6-PERCENT:d21-B"
      },
      {
        "text": "\\(0.75\\) kg",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is a tenth: \\(7.5 ÷ 10 = 0.75\\)."
      },
      {
        "text": "\\(1.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.5\\) kg. Divided by \\(5\\): \\(7.5 ÷ 5 = 1.5\\), but that is \\(20\\%\\), and \\(10\\%\\) needs a divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:d21-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6, extended here beyond simple percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d21-A",
        "description": "Chose \\(0.075\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(7.5 ÷ 100 = 0.075\\), but \\(10\\%\\) is a tenth of the mass, so divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-B",
        "description": "Chose \\(3.75\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Halved the mass: \\(7.5 ÷ 2 = 3.75\\), but \\(10\\%\\) is a tenth, not a half.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-D",
        "description": "Chose \\(1.5\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\): \\(7.5 ÷ 5 = 1.5\\), but that is \\(20\\%\\), and \\(10\\%\\) needs a divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(4\\) kg of apples cost ₹\\(470\\). Find the price per kg.",
    "options": [
      {
        "text": "₹\\(117\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(117\\) per kg. Divided \\(470\\) by \\(4\\) and dropped the remainder: \\(4 × 117 = 468\\), leaving ₹\\(2\\) over. That ₹\\(2\\) must still be shared among the \\(4\\) kg, \\(2 ÷ 4 = 0.50\\), so \\(470 ÷ 4 =\\) ₹\\(117.50\\) per kg.",
        "misconceptionId": "G6-RATIOPARTS:d22-A"
      },
      {
        "text": "₹\\(235\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(235\\) per kg. Halved the total, \\(470 ÷ 2 = 235\\), instead of dividing by the \\(4\\) kg. \\(470 ÷ 4 =\\) ₹\\(117.50\\) per kg.",
        "misconceptionId": "G6-HALFDOUBLE:d22-B"
      },
      {
        "text": "₹\\(117.20\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(117.20\\) per kg. Divided \\(470\\) by \\(4\\) to get \\(117\\) remainder \\(2\\), then wrote the remainder as \\(0.2\\). The leftover \\(2 ÷ 4 = 0.5\\), so the price is ₹\\(117.50\\) per kg.",
        "misconceptionId": "G6-UNITARY:d22-C"
      },
      {
        "text": "₹\\(117.50\\) per kg",
        "correct": true,
        "feedback": "Correct. One kg is a quarter of \\(4\\) kg, so divide: \\(470 ÷ 4 = 117.5\\), which is ₹\\(117.50\\) per kg."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d22-A",
        "description": "Chose ₹\\(117\\) per kg",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided \\(470\\) by \\(4\\) and dropped the remainder: \\(4 × 117 = 468\\), leaving ₹\\(2\\) over.",
        "remediation": "That ₹\\(2\\) must still be shared among the \\(4\\) kg, \\(2 ÷ 4 = 0.50\\), so \\(470 ÷ 4 =\\) ₹\\(117.50\\) per kg."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d22-B",
        "description": "Chose ₹\\(235\\) per kg",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the total, \\(470 ÷ 2 = 235\\), instead of dividing by the \\(4\\) kg.",
        "remediation": "\\(470 ÷ 4 =\\) ₹\\(117.50\\) per kg."
      },
      {
        "misconceptionId": "G6-UNITARY:d22-C",
        "description": "Chose ₹\\(117.20\\) per kg",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Divided \\(470\\) by \\(4\\) to get \\(117\\) remainder \\(2\\), then wrote the remainder as \\(0.2\\).",
        "remediation": "The leftover \\(2 ÷ 4 = 0.5\\), so the price is ₹\\(117.50\\) per kg."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "There are \\(7\\) dogs and \\(3\\) cats. Write cats to dogs.",
    "options": [
      {
        "text": "\\(3 : 7\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. Cats come first, so write the \\(3\\) cats then the \\(7\\) dogs: \\(3 : 7\\)."
      },
      {
        "text": "\\(3 : 10\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(3 : 10\\) (cats to dogs). Added the counts, \\(7 + 3 = 10\\), and used the total as the dogs term. The second term is the \\(7\\) dogs, so it is \\(3 : 7\\).",
        "misconceptionId": "G6-RATIOPARTS:d23-B"
      },
      {
        "text": "\\(4 : 7\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(4 : 7\\) (cats to dogs). Subtracted the counts, \\(7 − 3 = 4\\), and used the difference as the cats term. The first term is the \\(3\\) cats, so it is \\(3 : 7\\).",
        "misconceptionId": "G6-RATIOPARTS:d23-C"
      },
      {
        "text": "\\(7 : 3\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(7 : 3\\) (cats to dogs). Wrote the counts in the order the stem mentions them, dogs then cats, so the terms are swapped. Cats come first in cats to dogs, so it is \\(3 : 7\\).",
        "misconceptionId": "G6-RATIOORDER:d23-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d23-B",
        "description": "Chose \\(3 : 10\\) (cats to dogs)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the counts, \\(7 + 3 = 10\\), and used the total as the dogs term.",
        "remediation": "The second term is the \\(7\\) dogs, so it is \\(3 : 7\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d23-C",
        "description": "Chose \\(4 : 7\\) (cats to dogs)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the counts, \\(7 − 3 = 4\\), and used the difference as the cats term.",
        "remediation": "The first term is the \\(3\\) cats, so it is \\(3 : 7\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:d23-D",
        "description": "Chose \\(7 : 3\\) (cats to dogs)",
        "rootCause": "Ratio Written in the Wrong Order — Wrote the counts in the order the stem mentions them, dogs then cats, so the terms are swapped.",
        "remediation": "Cats come first in cats to dogs, so it is \\(3 : 7\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Pens cost ₹\\(20\\) each. Paid ₹\\(200\\), got ₹\\(60\\) change. Pens bought?",
    "options": [
      {
        "text": "\\(3\\) pens",
        "correct": false,
        "feedback": "Chose \\(3\\) pens. Divided the change by the price, \\(60 ÷ 20 = 3\\); the change is not the cost of the pens, they cost \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "misconceptionId": "G6-OTHER:d24-A"
      },
      {
        "text": "\\(7\\) pens",
        "correct": true,
        "feedback": "Correct. The pens cost \\(200 − 60 = 140\\) in all, then \\(140 ÷ 20 = 7\\)."
      },
      {
        "text": "\\(10\\) pens",
        "correct": false,
        "feedback": "Chose \\(10\\) pens. Divided the payment by the price, \\(200 ÷ 20 = 10\\), ignoring the change; the pens cost \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(13\\) pens",
        "correct": false,
        "feedback": "Chose \\(13\\) pens. Added the change to the payment, \\(200 + 60 = 260\\), and divided, \\(260 ÷ 20 = 13\\); the change comes out of the \\(200\\), \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "misconceptionId": "G6-OTHER:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d24-A",
        "description": "Chose \\(3\\) pens",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the change by the price, \\(60 ÷ 20 = 3\\); the change is not the cost of the pens, they cost \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-C",
        "description": "Chose \\(10\\) pens",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the payment by the price, \\(200 ÷ 20 = 10\\), ignoring the change; the pens cost \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d24-D",
        "description": "Chose \\(13\\) pens",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the change to the payment, \\(200 + 60 = 260\\), and divided, \\(260 ÷ 20 = 13\\); the change comes out of the \\(200\\), \\(200 − 60 = 140\\), and \\(140 ÷ 20 = 7\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "In a class, \\(9\\) of every \\(10\\) pupils swim. What percentage swim?",
    "options": [
      {
        "text": "\\(9\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(9\\%\\) of the class. Used the top number \\(9\\) as the percentage and ignored the \\(10\\) underneath. Tenths must become hundredths: \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\).",
        "misconceptionId": "G6-PERCENT:r1-A"
      },
      {
        "text": "\\(19\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(19\\%\\) of the class. Added \\(9 + 10 = 19\\) and wrote the total as the percentage. \\(9\\) of every \\(10\\) is \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\).",
        "misconceptionId": "G6-PERCENT:r1-B"
      },
      {
        "text": "\\(1\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(1\\%\\) of the class. Subtracted \\(10 − 9 = 1\\) and wrote the difference as the percentage. \\(9\\) of every \\(10\\) is \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\).",
        "misconceptionId": "G6-PERCENT:r1-C"
      },
      {
        "text": "\\(90\\%\\) of the class",
        "correct": true,
        "feedback": "Correct. \\(9\\) of every \\(10\\) is \\(\\frac{9}{10}\\); multiplying top and bottom by \\(10\\) gives \\(\\frac{90}{100}\\), which is \\(90\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing tenths as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r1-A",
        "description": "Chose \\(9\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Used the top number \\(9\\) as the percentage and ignored the \\(10\\) underneath.",
        "remediation": "Tenths must become hundredths: \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r1-B",
        "description": "Chose \\(19\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Added \\(9 + 10 = 19\\) and wrote the total as the percentage.",
        "remediation": "\\(9\\) of every \\(10\\) is \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r1-C",
        "description": "Chose \\(1\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(10 − 9 = 1\\) and wrote the difference as the percentage.",
        "remediation": "\\(9\\) of every \\(10\\) is \\(\\frac{9}{10} = \\frac{90}{100}\\), so \\(90\\%\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Ria and Sam split \\(63\\) marbles \\(2 : 5\\). One part holds?",
    "options": [
      {
        "text": "\\(7\\) marbles",
        "correct": false,
        "feedback": "Chose \\(7\\) marbles. Added the two terms and read the sum as marbles: \\(2 + 5 = 7\\). That counts parts; one part is \\(63 ÷ 7 = 9\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-A"
      },
      {
        "text": "\\(9\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(2 + 5 = 7\\) equal parts, and \\(63 ÷ 7 = 9\\)."
      },
      {
        "text": "\\(18\\) marbles",
        "correct": false,
        "feedback": "Chose \\(18\\) marbles. Gave Ria's share, \\(2\\) parts of \\(9\\): \\(9 × 2 = 18\\). One part is \\(63 ÷ 7 = 9\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-C"
      },
      {
        "text": "\\(45\\) marbles",
        "correct": false,
        "feedback": "Chose \\(45\\) marbles. Gave Sam's share, \\(5\\) parts of \\(9\\): \\(9 × 5 = 45\\). One part is \\(63 ÷ 7 = 9\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one part of a ratio share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r2-A",
        "description": "Chose \\(7\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as marbles: \\(2 + 5 = 7\\).",
        "remediation": "That counts parts; one part is \\(63 ÷ 7 = 9\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r2-C",
        "description": "Chose \\(18\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave Ria's share, \\(2\\) parts of \\(9\\): \\(9 × 2 = 18\\).",
        "remediation": "One part is \\(63 ÷ 7 = 9\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r2-D",
        "description": "Chose \\(45\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave Sam's share, \\(5\\) parts of \\(9\\): \\(9 × 5 = 45\\).",
        "remediation": "One part is \\(63 ÷ 7 = 9\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "\\(10\\%\\) of a \\(7.2\\) litre jug is juice. How many litres?",
    "options": [
      {
        "text": "\\(0.72\\) litres",
        "correct": true,
        "feedback": "Correct. A tenth: \\(7.2 ÷ 10 = 0.72\\)."
      },
      {
        "text": "\\(0.9\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.9\\) litres. Took \\(10\\%\\) of the \\(7\\) only, \\(7 ÷ 10 = 0.7\\), and added the \\(0.2\\) unchanged: \\(0.7 + 0.2 = 0.9\\), but the \\(0.2\\) must be divided by \\(10\\) too.",
        "misconceptionId": "G6-PERCENT:r3-B"
      },
      {
        "text": "\\(6.48\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.48\\) litres. Subtracted the juice from the jug: \\(7.2 − 0.72 = 6.48\\), but that is the part that is not juice.",
        "misconceptionId": "G6-RATIOPARTS:r3-C"
      },
      {
        "text": "\\(3.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.6\\) litres. Halved the jug: \\(7.2 ÷ 2 = 3.6\\), but \\(10\\%\\) is a tenth, not a half.",
        "misconceptionId": "G6-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(10\\%\\) of a decimal amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r3-B",
        "description": "Chose \\(0.9\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the \\(7\\) only, \\(7 ÷ 10 = 0.7\\), and added the \\(0.2\\) unchanged: \\(0.7 + 0.2 = 0.9\\), but the \\(0.2\\) must be divided by \\(10\\) too.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r3-C",
        "description": "Chose \\(6.48\\) litres",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the juice from the jug: \\(7.2 − 0.72 = 6.48\\), but that is the part that is not juice.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-D",
        "description": "Chose \\(3.6\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Halved the jug: \\(7.2 ÷ 2 = 3.6\\), but \\(10\\%\\) is a tenth, not a half.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Hiba reads \\(90\\) pages in \\(4\\) hours. Find the pages per hour.",
    "options": [
      {
        "text": "\\(2.25\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(2.25\\) pages per hour. Divided \\(90\\) by \\(4\\) and put the point one place too far left, so \\(22.5\\) became \\(2.25\\). \\(90 ÷ 4 = 22.5\\) pages per hour.",
        "misconceptionId": "G6-SHIFT10:r4-A"
      },
      {
        "text": "\\(23\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(23\\) pages per hour. Rounded \\(90 ÷ 4 = 22.5\\) up to a whole number, though the rate is not whole. The rate is \\(22.5\\) pages per hour.",
        "misconceptionId": "G6-ROUND:r4-B"
      },
      {
        "text": "\\(22.5\\) pages per hour",
        "correct": true,
        "feedback": "Correct. One hour is a quarter of \\(4\\) hours, so divide: \\(90 ÷ 4 = 22.5\\) pages per hour."
      },
      {
        "text": "\\(45\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(45\\) pages per hour. Halved the pages, \\(90 ÷ 2 = 45\\), instead of dividing by the \\(4\\) hours. \\(90 ÷ 4 = 22.5\\) pages per hour.",
        "misconceptionId": "G6-HALFDOUBLE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a price per kg.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:r4-A",
        "description": "Chose \\(2.25\\) pages per hour",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(90\\) by \\(4\\) and put the point one place too far left, so \\(22.5\\) became \\(2.25\\).",
        "remediation": "\\(90 ÷ 4 = 22.5\\) pages per hour."
      },
      {
        "misconceptionId": "G6-ROUND:r4-B",
        "description": "Chose \\(23\\) pages per hour",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(90 ÷ 4 = 22.5\\) up to a whole number, though the rate is not whole.",
        "remediation": "The rate is \\(22.5\\) pages per hour."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r4-D",
        "description": "Chose \\(45\\) pages per hour",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the pages, \\(90 ÷ 2 = 45\\), instead of dividing by the \\(4\\) hours.",
        "remediation": "\\(90 ÷ 4 = 22.5\\) pages per hour."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "\\(9\\) blue and \\(2\\) red counters. Write red to blue.",
    "options": [
      {
        "text": "\\(9 : 2\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(9 : 2\\) (red to blue). Copied the numbers in the sentence order, \\(9\\) then \\(2\\), but the question wants red first. Turn the pair round to get \\(2 : 9\\).",
        "misconceptionId": "G6-RATIOORDER:r5-A"
      },
      {
        "text": "\\(2 : 9\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. Red comes first, so write the \\(2\\) red then the \\(9\\) blue: \\(2 : 9\\)."
      },
      {
        "text": "\\(2 : 18\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(2 : 18\\) (red to blue). Multiplied \\(9 × 2 = 18\\) and put that product after the red count. A ratio uses the counts as they are, so blue stays \\(9\\) and the answer is \\(2 : 9\\).",
        "misconceptionId": "G6-RATIOPARTS:r5-C"
      },
      {
        "text": "\\(1 : 4\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(1 : 4\\) (red to blue). Tried to simplify by halving both counts, \\(2 ÷ 2 = 1\\) and \\(9 ÷ 2 = 4\\), dropping the leftover. Counts are written as they are: \\(2\\) red and \\(9\\) blue make \\(2 : 9\\).",
        "misconceptionId": "G6-HALFDOUBLE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a ratio in the order asked.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:r5-A",
        "description": "Chose \\(9 : 2\\) (red to blue)",
        "rootCause": "Ratio Written in the Wrong Order — Copied the numbers in the sentence order, \\(9\\) then \\(2\\), but the question wants red first.",
        "remediation": "Turn the pair round to get \\(2 : 9\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r5-C",
        "description": "Chose \\(2 : 18\\) (red to blue)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied \\(9 × 2 = 18\\) and put that product after the red count.",
        "remediation": "A ratio uses the counts as they are, so blue stays \\(9\\) and the answer is \\(2 : 9\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r5-D",
        "description": "Chose \\(1 : 4\\) (red to blue)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Tried to simplify by halving both counts, \\(2 ÷ 2 = 1\\) and \\(9 ÷ 2 = 4\\), dropping the leftover.",
        "remediation": "Counts are written as they are: \\(2\\) red and \\(9\\) blue make \\(2 : 9\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "\\(300\\) kg load: \\(60\\) kg sand, the rest \\(30\\) kg sacks. Sacks?",
    "options": [
      {
        "text": "\\(10\\) sacks",
        "correct": false,
        "feedback": "Chose \\(10\\) sacks. Divided the whole load by the sack weight, \\(300 ÷ 30 = 10\\), ignoring the sand; the sacks hold \\(300 − 60 = 240\\), and \\(240 ÷ 30 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(9\\) sacks",
        "correct": false,
        "feedback": "Chose \\(9\\) sacks. Took off one sack's weight, \\(300 − 30 = 270\\), and divided, \\(270 ÷ 30 = 9\\); the sand is what comes off, \\(300 − 60 = 240\\), and \\(240 ÷ 30 = 8\\).",
        "misconceptionId": "G6-WORKBACK:r6-B"
      },
      {
        "text": "\\(4\\) sacks",
        "correct": false,
        "feedback": "Chose \\(4\\) sacks. Divided by the sand's weight, \\(240 ÷ 60 = 4\\); each sack weighs \\(30\\), so \\(240 ÷ 30 = 8\\).",
        "misconceptionId": "G6-OTHER:r6-C"
      },
      {
        "text": "\\(8\\) sacks",
        "correct": true,
        "feedback": "Correct. The sacks hold \\(300 − 60 = 240\\) kg, then \\(240 ÷ 30 = 8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a total and an extra amount to a number of items.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r6-A",
        "description": "Chose \\(10\\) sacks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the whole load by the sack weight, \\(300 ÷ 30 = 10\\), ignoring the sand; the sacks hold \\(300 − 60 = 240\\), and \\(240 ÷ 30 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WORKBACK:r6-B",
        "description": "Chose \\(9\\) sacks",
        "rootCause": "Inverse Operation Not Used When Working Back — Took off one sack's weight, \\(300 − 30 = 270\\), and divided, \\(270 ÷ 30 = 9\\); the sand is what comes off, \\(300 − 60 = 240\\), and \\(240 ÷ 30 = 8\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-OTHER:r6-C",
        "description": "Chose \\(4\\) sacks",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided by the sand's weight, \\(240 ÷ 60 = 4\\); each sack weighs \\(30\\), so \\(240 ÷ 30 = 8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "\\(\\frac{17}{100}\\) of a test is done. What percentage is done?",
    "options": [
      {
        "text": "\\(83\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(83\\%\\) of the test. Found the part not done, \\(100 − 17 = 83\\), instead of the part done. The done part is \\(17\\) out of \\(100\\), so \\(17\\%\\).",
        "misconceptionId": "G6-WRONGOP:r7-A"
      },
      {
        "text": "\\(1.7\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(1.7\\%\\) of the test. Divided \\(17\\) by \\(10\\) instead of reading \\(17\\) out of \\(100\\). Percent means out of \\(100\\), so \\(\\frac{17}{100}\\) is \\(17\\%\\).",
        "misconceptionId": "G6-WRONGOP:r7-B"
      },
      {
        "text": "\\(17\\%\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(\\frac{17}{100}\\) means \\(17\\) out of every \\(100\\), so \\(17\\%\\) of the test is done."
      },
      {
        "text": "\\(100\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(100\\%\\) of the test. Read the denominator \\(100\\) as the percentage. The fraction \\(\\frac{17}{100}\\) is \\(17\\) out of \\(100\\), so \\(17\\%\\).",
        "misconceptionId": "G6-PERCENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing hundredths as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r7-A",
        "description": "Chose \\(83\\%\\) of the test",
        "rootCause": "Wrong Operation Substituted — Found the part not done, \\(100 − 17 = 83\\), instead of the part done.",
        "remediation": "The done part is \\(17\\) out of \\(100\\), so \\(17\\%\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r7-B",
        "description": "Chose \\(1.7\\%\\) of the test",
        "rootCause": "Wrong Operation Substituted — Divided \\(17\\) by \\(10\\) instead of reading \\(17\\) out of \\(100\\).",
        "remediation": "Percent means out of \\(100\\), so \\(\\frac{17}{100}\\) is \\(17\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r7-D",
        "description": "Chose \\(100\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Read the denominator \\(100\\) as the percentage.",
        "remediation": "The fraction \\(\\frac{17}{100}\\) is \\(17\\) out of \\(100\\), so \\(17\\%\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Pencils split \\(3 : 4\\), each part \\(8\\). How many for the \\(4\\)?",
    "options": [
      {
        "text": "\\(32\\) pencils",
        "correct": true,
        "feedback": "Correct. The \\(4\\) is \\(4\\) parts of \\(8\\) pencils each: \\(8 × 4 = 32\\)."
      },
      {
        "text": "\\(7\\) pencils",
        "correct": false,
        "feedback": "Chose \\(7\\) pencils. Added the two terms and read the sum as pencils: \\(3 + 4 = 7\\). Each part is already \\(8\\), so the \\(4\\) gets \\(8 × 4 = 32\\).",
        "misconceptionId": "G6-RATIOPARTS:r8-B"
      },
      {
        "text": "\\(24\\) pencils",
        "correct": false,
        "feedback": "Chose \\(24\\) pencils. Gave the \\(3\\) its share, \\(3\\) parts of \\(8\\): \\(8 × 3 = 24\\). The \\(4\\) gets \\(4\\) parts: \\(8 × 4 = 32\\).",
        "misconceptionId": "G6-RATIOPARTS:r8-C"
      },
      {
        "text": "\\(4\\) pencils",
        "correct": false,
        "feedback": "Chose \\(4\\) pencils. Gave the ratio term itself as the number of pencils. The \\(4\\) means \\(4\\) parts of \\(8\\) pencils: \\(8 × 4 = 32\\).",
        "misconceptionId": "G6-RATIO:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning one part into a share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r8-B",
        "description": "Chose \\(7\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as pencils: \\(3 + 4 = 7\\).",
        "remediation": "Each part is already \\(8\\), so the \\(4\\) gets \\(8 × 4 = 32\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r8-C",
        "description": "Chose \\(24\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the \\(3\\) its share, \\(3\\) parts of \\(8\\): \\(8 × 3 = 24\\).",
        "remediation": "The \\(4\\) gets \\(4\\) parts: \\(8 × 4 = 32\\)."
      },
      {
        "misconceptionId": "G6-RATIO:r8-D",
        "description": "Chose \\(4\\) pencils",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Gave the ratio term itself as the number of pencils.",
        "remediation": "The \\(4\\) means \\(4\\) parts of \\(8\\) pencils: \\(8 × 4 = 32\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "\\(10\\%\\) of a \\(520\\) m wall is painted. How many metres?",
    "options": [
      {
        "text": "\\(26\\) m",
        "correct": false,
        "feedback": "Chose \\(26\\) m. Divided by \\(20\\): \\(520 ÷ 20 = 26\\), as if \\(10\\%\\) were a twentieth, but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:r9-A"
      },
      {
        "text": "\\(104\\) m",
        "correct": false,
        "feedback": "Chose \\(104\\) m. Divided by \\(5\\): \\(520 ÷ 5 = 104\\), but \\(10\\%\\) is a tenth, and \\(20\\%\\) would be a fifth.",
        "misconceptionId": "G6-PERCENT:r9-B"
      },
      {
        "text": "\\(52\\) m",
        "correct": true,
        "feedback": "Correct. A tenth: \\(520 ÷ 10 = 52\\)."
      },
      {
        "text": "\\(5.2\\) m",
        "correct": false,
        "feedback": "Chose \\(5.2\\) m. Divided by \\(100\\): \\(520 ÷ 100 = 5.2\\), but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(10\\%\\) of a measure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r9-A",
        "description": "Chose \\(26\\) m",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(20\\): \\(520 ÷ 20 = 26\\), as if \\(10\\%\\) were a twentieth, but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r9-B",
        "description": "Chose \\(104\\) m",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\): \\(520 ÷ 5 = 104\\), but \\(10\\%\\) is a tenth, and \\(20\\%\\) would be a fifth.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r9-D",
        "description": "Chose \\(5.2\\) m",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(520 ÷ 100 = 5.2\\), but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(4\\) jugs need \\(3\\) cups of juice. Cups for \\(12\\) jugs?",
    "options": [
      {
        "text": "\\(11\\) cups",
        "correct": false,
        "feedback": "Chose \\(11\\) cups. Added the \\(8\\) extra jugs to the cups: \\(3 + 8 = 11\\). \\(12\\) jugs is \\(3\\) times \\(4\\) jugs, so the cups triple: \\(3 × 3 = 9\\) cups.",
        "misconceptionId": "G6-UNITARY:r10-A"
      },
      {
        "text": "\\(9\\) cups",
        "correct": true,
        "feedback": "Correct. \\(12\\) is \\(3\\) times \\(4\\), so the juice triples: \\(3 × 3 = 9\\) cups."
      },
      {
        "text": "\\(0.75\\) cups",
        "correct": false,
        "feedback": "Chose \\(0.75\\) cups. Divided the cups by the jugs, \\(3 ÷ 4 = 0.75\\), which is the juice for one jug, and stopped. \\(12\\) jugs need \\(0.75 × 12 = 9\\) cups.",
        "misconceptionId": "G6-UNITARY:r10-C"
      },
      {
        "text": "\\(36\\) cups",
        "correct": false,
        "feedback": "Chose \\(36\\) cups. Multiplied the cups by the jugs: \\(3 × 12 = 36\\). \\(12\\) jugs is \\(3\\) times \\(4\\) jugs, so multiply the cups by \\(3\\): \\(3 × 3 = 9\\) cups.",
        "misconceptionId": "G6-UNITARY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling a recipe.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:r10-A",
        "description": "Chose \\(11\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(8\\) extra jugs to the cups: \\(3 + 8 = 11\\).",
        "remediation": "\\(12\\) jugs is \\(3\\) times \\(4\\) jugs, so the cups triple: \\(3 × 3 = 9\\) cups."
      },
      {
        "misconceptionId": "G6-UNITARY:r10-C",
        "description": "Chose \\(0.75\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Divided the cups by the jugs, \\(3 ÷ 4 = 0.75\\), which is the juice for one jug, and stopped.",
        "remediation": "\\(12\\) jugs need \\(0.75 × 12 = 9\\) cups."
      },
      {
        "misconceptionId": "G6-UNITARY:r10-D",
        "description": "Chose \\(36\\) cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Multiplied the cups by the jugs: \\(3 × 12 = 36\\).",
        "remediation": "\\(12\\) jugs is \\(3\\) times \\(4\\) jugs, so multiply the cups by \\(3\\): \\(3 × 3 = 9\\) cups."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Cats to dogs is \\(3 : 5\\). Write it with both terms doubled.",
    "options": [
      {
        "text": "\\(33 : 55\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(33 : 55\\) (cats to dogs). Wrote each digit twice, \\(3\\) as \\(33\\) and \\(5\\) as \\(55\\), as if doubling meant repeating. Doubling multiplies: \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-HALFDOUBLE:r11-A"
      },
      {
        "text": "\\(5 : 7\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(5 : 7\\) (cats to dogs). Made both terms bigger by \\(2\\), \\(3\\) to \\(5\\) and \\(5\\) to \\(7\\), which keeps the gap and changes the ratio. Both terms are multiplied by \\(2\\): \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-RATIO:r11-B"
      },
      {
        "text": "\\(6 : 15\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(6 : 15\\) (cats to dogs). Doubled the cats term, \\(3 × 2 = 6\\), but multiplied the dogs term by \\(3\\), \\(5 × 3 = 15\\), borrowing the cat term as the multiplier. Both terms use the same multiplier, \\(2\\): \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-HALFDOUBLE:r11-C"
      },
      {
        "text": "\\(6 : 10\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\), so doubled it is \\(6 : 10\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling both terms of a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r11-A",
        "description": "Chose \\(33 : 55\\) (cats to dogs)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Wrote each digit twice, \\(3\\) as \\(33\\) and \\(5\\) as \\(55\\), as if doubling meant repeating.",
        "remediation": "Doubling multiplies: \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\)."
      },
      {
        "misconceptionId": "G6-RATIO:r11-B",
        "description": "Chose \\(5 : 7\\) (cats to dogs)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Made both terms bigger by \\(2\\), \\(3\\) to \\(5\\) and \\(5\\) to \\(7\\), which keeps the gap and changes the ratio.",
        "remediation": "Both terms are multiplied by \\(2\\): \\(3 × 2 = 6\\) and \\(5 × 2 = 10\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r11-C",
        "description": "Chose \\(6 : 15\\) (cats to dogs)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the cats term, \\(3 × 2 = 6\\), but multiplied the dogs term by \\(3\\), \\(5 × 3 = 15\\), borrowing the cat term as the multiplier.",
        "remediation": "Both terms use the same multiplier, \\(2\\): \\(5 × 2 = 10\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A cup holds \\(3\\) parts tea, \\(7\\) parts milk. Percentage milk?",
    "options": [
      {
        "text": "\\(70\\%\\) is milk",
        "correct": true,
        "feedback": "Correct. Parts in all: \\(3 + 7 = 10\\); milk is \\(7 ÷ 10 = 0.7\\), which is \\(70\\%\\)."
      },
      {
        "text": "\\(40\\%\\) is milk",
        "correct": false,
        "feedback": "Chose \\(40\\%\\) is milk. Took the gap between the terms, \\(7 − 3 = 4\\), over the \\(10\\) parts, \\(4 ÷ 10 = 0.4\\); the milk share is \\(7 ÷ 10 = 0.7 = 70\\%\\).",
        "misconceptionId": "G6-PERCENT:r12-B"
      },
      {
        "text": "\\(30\\%\\) is milk",
        "correct": false,
        "feedback": "Chose \\(30\\%\\) is milk. Used the tea's term, \\(3 ÷ 10 = 0.3\\), which is \\(30\\%\\); milk is \\(7 ÷ 10 = 0.7 = 70\\%\\).",
        "misconceptionId": "G6-PERCENT:r12-C"
      },
      {
        "text": "\\(10\\%\\) is milk",
        "correct": false,
        "feedback": "Chose \\(10\\%\\) is milk. Found what one part is worth, \\(100 ÷ 10 = 10\\), and gave that as the milk share; milk has \\(7\\) parts, \\(7 × 10 = 70\\).",
        "misconceptionId": "G6-RATIOPARTS:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a ratio share as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r12-B",
        "description": "Chose \\(40\\%\\) is milk",
        "rootCause": "Percentage Read as a Plain Number — Took the gap between the terms, \\(7 − 3 = 4\\), over the \\(10\\) parts, \\(4 ÷ 10 = 0.4\\); the milk share is \\(7 ÷ 10 = 0.7 = 70\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r12-C",
        "description": "Chose \\(30\\%\\) is milk",
        "rootCause": "Percentage Read as a Plain Number — Used the tea's term, \\(3 ÷ 10 = 0.3\\), which is \\(30\\%\\); milk is \\(7 ÷ 10 = 0.7 = 70\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r12-D",
        "description": "Chose \\(10\\%\\) is milk",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found what one part is worth, \\(100 ÷ 10 = 10\\), and gave that as the milk share; milk has \\(7\\) parts, \\(7 × 10 = 70\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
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
  title: "Percentages, Ratio and Proportion — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Percent meaning and equivalence, percentages of quantities, ratio meaning, simplifying and comparing, dividing in a ratio, proportion and the unitary method, and mixed multi-step problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: percentages and what they mean, finding a percentage of a quantity, ratios and how to simplify and compare them, sharing in a ratio, working with proportion and the unitary method, and problems that need several of these at once. Write your working on paper before you choose. A percentage is written like 45% and a ratio like 2 : 3, read “2 to 3”.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
