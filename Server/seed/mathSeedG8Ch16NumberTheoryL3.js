// Number Theory — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-squares-cubes-general-form-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch16NumberTheoryL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-16-number-theory";
const CHAPTER_NAME = "Number Theory";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Square numbers",
  "C2": "Square roots",
  "C3": "Cubes and cube roots",
  "C4": "Numbers in general form",
  "C5": "Divisibility by reasoning",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Which number cannot be the square of a whole number?",
    "options": [
      {
        "text": "\\(2\\,704\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,704\\). Judged by the last digit of the root, \\(2\\), instead of the number itself. \\(52 × 52 = 2\\,704\\), so it is a square.",
        "misconceptionId": "G8-DIVRULE:w1-A"
      },
      {
        "text": "\\(5\\,329\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,329\\). Judged by the last digit of the root, \\(3\\), instead of the number itself. \\(73 × 73 = 5\\,329\\), so it is a square.",
        "misconceptionId": "G8-DIVRULE:w1-B"
      },
      {
        "text": "\\(7\\,398\\)",
        "correct": true,
        "feedback": "Correct. \\(86 × 86 = 7\\,396\\) and \\(87 × 87 = 7\\,569\\), so \\(7\\,398\\) lies between two squares and is not the square of a whole number."
      },
      {
        "text": "\\(7\\,569\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,569\\). Judged by the last digit of the root, \\(7\\), instead of the number itself. \\(87 × 87 = 7\\,569\\), so it is a square.",
        "misconceptionId": "G8-DIVRULE:w1-D"
      }
    ],
    "retryHint": "Write down a few whole numbers near the square root of each option and square them to compare.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w1-A",
        "description": "Chose \\(2\\,704\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged by the last digit of the root, \\(2\\), instead of the number itself.",
        "remediation": "\\(52 × 52 = 2\\,704\\), so it is a square."
      },
      {
        "misconceptionId": "G8-DIVRULE:w1-B",
        "description": "Chose \\(5\\,329\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged by the last digit of the root, \\(3\\), instead of the number itself.",
        "remediation": "\\(73 × 73 = 5\\,329\\), so it is a square."
      },
      {
        "misconceptionId": "G8-DIVRULE:w1-D",
        "description": "Chose \\(7\\,569\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Judged by the last digit of the root, \\(7\\), instead of the number itself.",
        "remediation": "\\(87 × 87 = 7\\,569\\), so it is a square."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "The difference of ☐\\(2\\) and its reverse is \\(54\\). Find the missing digit.",
    "options": [
      {
        "text": "the digit \\(6\\)",
        "correct": false,
        "feedback": "Chose the digit \\(6\\). Divided \\(54\\) by \\(9\\) to get \\(6\\) and wrote that as the missing digit, but \\(6\\) is the gap between the digits. The missing tens digit is the units digit \\(2\\) plus the gap: \\(2 + 6 = 8\\).",
        "misconceptionId": "G8-RULE:w2-A"
      },
      {
        "text": "the digit \\(4\\)",
        "correct": false,
        "feedback": "Chose the digit \\(4\\). Took the units digit of \\(54\\) as the missing digit, treating \\(54\\) as the number instead of the difference. Dividing by \\(9\\) instead: \\(54 ÷ 9 = 6\\), and \\(2 + 6 = 8\\).",
        "misconceptionId": "G8-WRONGOP:w2-B"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Read the \\(9\\) in \\(9(a − b)\\) as the answer. That \\(9\\) is a multiplier: \\(54 ÷ 9 = 6\\), and \\(2 + 6 = 8\\).",
        "misconceptionId": "G8-OTHER:w2-C"
      },
      {
        "text": "the digit \\(8\\)",
        "correct": true,
        "feedback": "Correct. The units digit is \\(b = 2\\) and the tens digit a is missing, and the difference is \\(9(a − b) = 54\\), so \\(a − b = 54 ÷ 9 = 6\\) and \\(a = 2 + 6 = 8\\); check \\(82 − 28 = 54\\)."
      }
    ],
    "retryHint": "Call the missing tens digit a, and remember the units digit b is \\(2\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:w2-A",
        "description": "Chose the digit \\(6\\)",
        "rootCause": "Sequence Rule Misread — Divided \\(54\\) by \\(9\\) to get \\(6\\) and wrote that as the missing digit, but \\(6\\) is the gap between the digits.",
        "remediation": "The missing tens digit is the units digit \\(2\\) plus the gap: \\(2 + 6 = 8\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w2-B",
        "description": "Chose the digit \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Took the units digit of \\(54\\) as the missing digit, treating \\(54\\) as the number instead of the difference.",
        "remediation": "Dividing by \\(9\\) instead: \\(54 ÷ 9 = 6\\), and \\(2 + 6 = 8\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w2-C",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Read the \\(9\\) in \\(9(a − b)\\) as the answer.",
        "remediation": "That \\(9\\) is a multiplier: \\(54 ÷ 9 = 6\\), and \\(2 + 6 = 8\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Which number multiplied by itself gives \\(1.44\\)?",
    "options": [
      {
        "text": "\\(1.2\\)",
        "correct": true,
        "feedback": "Correct. \\(1.44\\) is \\(144\\) hundredths and \\(12 × 12 = 144\\), so \\(1.2 × 1.2 = 1.44\\) and \\(\\sqrt{1.44} = 1.2\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Found \\(12 × 12 = 144\\) and ignored the decimal point, but \\(144\\) is not \\(1.44\\).",
        "misconceptionId": "G8-DECIMAL:w3-B"
      },
      {
        "text": "\\(0.12\\)",
        "correct": false,
        "feedback": "Chose \\(0.12\\). Kept both decimal places of \\(1.44\\) in the root, but the root needs half as many places, so \\(1.2\\).",
        "misconceptionId": "G8-ROOT:w3-C"
      },
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Halved \\(1.44\\) and rounded the half to \\(0.7\\), but halving is not rooting. The check is \\(1.2 × 1.2 = 1.44\\).",
        "misconceptionId": "G8-ROOT:w3-D"
      }
    ],
    "retryHint": "Write \\(1.44\\) as \\(144\\) hundredths and look for a whole number that multiplies by itself to give \\(144\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DECIMAL:w3-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Decimal Point Shift — Found \\(12 × 12 = 144\\) and ignored the decimal point, but \\(144\\) is not \\(1.44\\).",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      },
      {
        "misconceptionId": "G8-ROOT:w3-C",
        "description": "Chose \\(0.12\\)",
        "rootCause": "Square and Cube Roots Confused — Kept both decimal places of \\(1.44\\) in the root, but the root needs half as many places, so \\(1.2\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w3-D",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(1.44\\) and rounded the half to \\(0.7\\), but halving is not rooting.",
        "remediation": "The check is \\(1.2 × 1.2 = 1.44\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which of these numbers is divisible by both \\(5\\) and \\(8\\)?",
    "options": [
      {
        "text": "\\(18\\,365\\)",
        "correct": false,
        "feedback": "Chose \\(18\\,365\\). Tested \\(5\\) only: the last digit is \\(5\\), but \\(365 = 8 × 45 + 5\\), so \\(8\\) does not divide it.",
        "misconceptionId": "G8-DIVRULE:w4-A"
      },
      {
        "text": "\\(12\\,520\\)",
        "correct": true,
        "feedback": "Correct. The last digit \\(0\\) passes the test for \\(5\\), and \\(520 = 8 × 65\\) passes the test for \\(8\\), so \\(12\\,520\\) is divisible by both; indeed \\(12\\,520 = 40 × 313\\)."
      },
      {
        "text": "\\(9\\,340\\)",
        "correct": false,
        "feedback": "Chose \\(9\\,340\\). Used only the last two digits for \\(8\\), \\(40 = 8 × 5\\), and the last digit \\(0\\) for \\(5\\); \\(8\\) needs three digits, and \\(340 = 8 × 42 + 4\\), so \\(8\\) does not divide it.",
        "misconceptionId": "G8-DIVRULE:w4-C"
      },
      {
        "text": "\\(6\\,416\\)",
        "correct": false,
        "feedback": "Chose \\(6\\,416\\). Tested \\(8\\) only: \\(416 = 8 × 52\\), but the last digit is \\(6\\), so \\(5\\) does not divide it.",
        "misconceptionId": "G8-DIVRULE:w4-D"
      }
    ],
    "retryHint": "Test each option for \\(5\\) first, then test the ones that remain for \\(8\\), one test at a time.",
    "backward": "7Ni.05, applying a test of divisibility to a number above \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w4-A",
        "description": "Chose \\(18\\,365\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Tested \\(5\\) only: the last digit is \\(5\\), but \\(365 = 8 × 45 + 5\\), so \\(8\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:w4-C",
        "description": "Chose \\(9\\,340\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used only the last two digits for \\(8\\), \\(40 = 8 × 5\\), and the last digit \\(0\\) for \\(5\\); \\(8\\) needs three digits, and \\(340 = 8 × 42 + 4\\), so \\(8\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:w4-D",
        "description": "Chose \\(6\\,416\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Tested \\(8\\) only: \\(416 = 8 × 52\\), but the last digit is \\(6\\), so \\(5\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which whole number has the cube \\(85\\,184\\)? Use the last digit and groups.",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Squared \\(2 × 2 = 4\\) to match the last digit \\(4\\), using the last-digit rule for squares. For a cube, \\(4 × 4 × 4 = 64\\) ends in \\(4\\), so the root ends in \\(4\\).",
        "misconceptionId": "G8-DIVRULE:w5-A"
      },
      {
        "text": "\\(46\\)",
        "correct": false,
        "feedback": "Chose \\(46\\). Subtracted \\(10 − 4 = 6\\) for the last digit, a swap that works only for some digits. Here \\(6 × 6 × 6 = 216\\) ends in \\(6\\), not \\(4\\).",
        "misconceptionId": "G8-DIVRULE:w5-B"
      },
      {
        "text": "\\(44\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 4 × 4 = 64\\) ends in \\(4\\), so the root ends in \\(4\\). The groups are \\(85\\) and \\(184\\), and \\(4 × 4 × 4 = 64\\) is the largest cube not above \\(85\\), so the tens digit is \\(4\\): \\(44\\)."
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Matched the leading group \\(85\\) with \\(3 × 3 × 3 = 27\\) instead of the largest cube not above \\(85\\), which is \\(4 × 4 × 4 = 64\\). That makes the tens digit \\(4\\), not \\(3\\).",
        "misconceptionId": "G8-ROOT:w5-D"
      }
    ],
    "retryHint": "Find the digit whose cube ends the same way as the cube given, then find the cubes on either side of the leading group.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w5-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Squared \\(2 × 2 = 4\\) to match the last digit \\(4\\), using the last-digit rule for squares.",
        "remediation": "For a cube, \\(4 × 4 × 4 = 64\\) ends in \\(4\\), so the root ends in \\(4\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:w5-B",
        "description": "Chose \\(46\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Subtracted \\(10 − 4 = 6\\) for the last digit, a swap that works only for some digits.",
        "remediation": "Here \\(6 × 6 × 6 = 216\\) ends in \\(6\\), not \\(4\\)."
      },
      {
        "misconceptionId": "G8-ROOT:w5-D",
        "description": "Chose \\(34\\)",
        "rootCause": "Square and Cube Roots Confused — Matched the leading group \\(85\\) with \\(3 × 3 × 3 = 27\\) instead of the largest cube not above \\(85\\), which is \\(4 × 4 × 4 = 64\\).",
        "remediation": "That makes the tens digit \\(4\\), not \\(3\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "By which of these is the square of \\(55\\) divisible?",
    "options": [
      {
        "text": "\\(110\\)",
        "correct": false,
        "feedback": "Chose \\(110\\). Doubled \\(55\\) instead of squaring it. \\(110\\) divides \\(2 × 55\\) but not \\(55 × 55 = 3\\,025\\), since \\(110 × 27 = 2\\,970\\) and \\(110 × 28 = 3\\,080\\).",
        "misconceptionId": "G8-OPSWAP:w6-A"
      },
      {
        "text": "\\(165\\)",
        "correct": false,
        "feedback": "Chose \\(165\\). Tripled \\(55\\) instead of squaring it. \\(165 = 3 × 55\\), but \\(165 × 18 = 2\\,970\\) and \\(165 × 19 = 3\\,135\\), so \\(165\\) does not divide \\(3\\,025\\).",
        "misconceptionId": "G8-OPSWAP:w6-B"
      },
      {
        "text": "\\(330\\)",
        "correct": false,
        "feedback": "Chose \\(330\\). Multiplied \\(55\\) by \\(6\\) instead of squaring it. \\(330 × 9 = 2\\,970\\) and \\(330 × 10 = 3\\,300\\), so \\(330\\) does not divide \\(3\\,025\\).",
        "misconceptionId": "G8-OPSWAP:w6-C"
      },
      {
        "text": "\\(275\\)",
        "correct": true,
        "feedback": "Correct. \\(55 × 55 = 3\\,025 = 5 × 5 × 11 × 11\\). Since \\(275 = 5 × 5 × 11\\), it divides it: \\(3\\,025 ÷ 275 = 11\\)."
      }
    ],
    "retryHint": "Write \\(55\\) as a product of primes and square it before testing the options.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OPSWAP:w6-A",
        "description": "Chose \\(110\\)",
        "rootCause": "Wrong Operation Substituted — Doubled \\(55\\) instead of squaring it.",
        "remediation": "\\(110\\) divides \\(2 × 55\\) but not \\(55 × 55 = 3\\,025\\), since \\(110 × 27 = 2\\,970\\) and \\(110 × 28 = 3\\,080\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w6-B",
        "description": "Chose \\(165\\)",
        "rootCause": "Wrong Operation Substituted — Tripled \\(55\\) instead of squaring it.",
        "remediation": "\\(165 = 3 × 55\\), but \\(165 × 18 = 2\\,970\\) and \\(165 × 19 = 3\\,135\\), so \\(165\\) does not divide \\(3\\,025\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w6-C",
        "description": "Chose \\(330\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(55\\) by \\(6\\) instead of squaring it.",
        "remediation": "\\(330 × 9 = 2\\,970\\) and \\(330 × 10 = 3\\,300\\), so \\(330\\) does not divide \\(3\\,025\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "A learner finds \\(\\sqrt[3]{5\\,832}\\). Line \\(1\\): \\(5\\,832 = 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3\\). Line \\(2\\): One number from each group of three gives \\(2 × 3\\). Line \\(3\\): \\(2 × 3 = 6\\). Line \\(4\\): So \\(\\sqrt[3]{5\\,832} = 6\\). Which line contains the first mistake?",
    "options": [
      {
        "text": "Line \\(2\\) (One number from each group of three gives \\(2 × 3\\).)",
        "correct": true,
        "feedback": "Correct. The six 3s make two groups of three, so one number from each group gives \\(2 × 3 × 3 = 18\\), not \\(2 × 3\\). Then \\(18 × 18 × 18 = 5\\,832\\)."
      },
      {
        "text": "Line \\(3\\) (\\(2 × 3 = 6\\).)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(2 × 3 = 6\\).). Multiplied \\(2 × 3 = 6\\), which is true, so Line \\(3\\) follows from Line \\(2\\). The mistake is in the line before it.",
        "misconceptionId": "G8-OTHER:w7-B"
      },
      {
        "text": "Line \\(1\\) (\\(5\\,832 = 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3\\).)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(5\\,832 = 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3\\).). Multiplied \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 × 3 × 3 × 3 = 729\\), and \\(8 × 729 = 5\\,832\\), so Line \\(1\\) is right. The mistake comes later.",
        "misconceptionId": "G8-OTHER:w7-C"
      },
      {
        "text": "Line \\(4\\) (So \\(\\sqrt[3]{5\\,832} = 6\\).)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So \\(\\sqrt[3]{5\\,832} = 6\\).). Compared \\(6 × 6 × 6 = 216\\) with \\(5\\,832\\) and saw they differ, so the answer is wrong. But Line \\(4\\) only repeats Line \\(3\\), so the first mistake came earlier.",
        "misconceptionId": "G8-COMPARE:w7-D"
      }
    ],
    "retryHint": "Count how many groups of three each prime makes, then check each line against that count.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w7-B",
        "description": "Chose Line \\(3\\) (\\(2 × 3 = 6\\).)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(2 × 3 = 6\\), which is true, so Line \\(3\\) follows from Line \\(2\\).",
        "remediation": "The mistake is in the line before it."
      },
      {
        "misconceptionId": "G8-OTHER:w7-C",
        "description": "Chose Line \\(1\\) (\\(5\\,832 = 2 × 2 × 2 × 3 × 3 × 3 × 3 × 3 × 3\\).)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(2 × 2 × 2 = 8\\) and \\(3 × 3 × 3 × 3 × 3 × 3 = 729\\), and \\(8 × 729 = 5\\,832\\), so Line \\(1\\) is right.",
        "remediation": "The mistake comes later."
      },
      {
        "misconceptionId": "G8-COMPARE:w7-D",
        "description": "Chose Line \\(4\\) (So \\(\\sqrt[3]{5\\,832} = 6\\).)",
        "rootCause": "Values Not Actually Compared — Compared \\(6 × 6 × 6 = 216\\) with \\(5\\,832\\) and saw they differ, so the answer is wrong.",
        "remediation": "But Line \\(4\\) only repeats Line \\(3\\), so the first mistake came earlier."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which number \\(n\\) is both a perfect square and even?",
    "options": [
      {
        "text": "\\(n = 18\\)",
        "correct": false,
        "feedback": "Chose \\(n = 18\\). Checked only that \\(18\\) is even, \\(18 ÷ 2 = 9\\), but \\(18\\) is not a square, since \\(4 × 4 = 16\\) and \\(5 × 5 = 25\\).",
        "misconceptionId": "G8-ROOT:w8-A"
      },
      {
        "text": "\\(n = 100\\)",
        "correct": true,
        "feedback": "Correct. \\(10 × 10 = 100\\) is a perfect square, and \\(100 ÷ 2 = 50\\), so it is even."
      },
      {
        "text": "\\(n = 81\\)",
        "correct": false,
        "feedback": "Chose \\(n = 81\\). Checked only that \\(81\\) is a square, \\(9 × 9 = 81\\), but \\(81\\) is odd, so it is not even.",
        "misconceptionId": "G8-ROOT:w8-C"
      },
      {
        "text": "\\(n = 27\\)",
        "correct": false,
        "feedback": "Chose \\(n = 27\\). Took a cube for a square: \\(3 × 3 × 3 = 27\\) is a cube, but it is odd and \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\), so it is not a square either.",
        "misconceptionId": "G8-ROOT:w8-D"
      }
    ],
    "retryHint": "Test each number for the square part first, then for the even part.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:w8-A",
        "description": "Chose \\(n = 18\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only that \\(18\\) is even, \\(18 ÷ 2 = 9\\), but \\(18\\) is not a square, since \\(4 × 4 = 16\\) and \\(5 × 5 = 25\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w8-C",
        "description": "Chose \\(n = 81\\)",
        "rootCause": "Square and Cube Roots Confused — Checked only that \\(81\\) is a square, \\(9 × 9 = 81\\), but \\(81\\) is odd, so it is not even.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:w8-D",
        "description": "Chose \\(n = 27\\)",
        "rootCause": "Square and Cube Roots Confused — Took a cube for a square: \\(3 × 3 × 3 = 27\\) is a cube, but it is odd and \\(5 × 5 = 25\\) and \\(6 × 6 = 36\\), so it is not a square either.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Multiply \\(550\\) by the smallest number to give a perfect square divisible by \\(9\\).",
    "options": [
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Multiplied by \\(2 × 11 = 22\\) and stopped. \\(550 × 22 = 12\\,100 = 110 × 110\\) is a square, but its digits add to \\(1 + 2 + 1 + 0 + 0 = 4\\), so it is not divisible by \\(9\\).",
        "misconceptionId": "G8-MULTISTEP:d1-A"
      },
      {
        "text": "\\(198\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 5 × 5 × 11 = 550\\), so the single primes \\(2\\) and \\(11\\) need partners: \\(2 × 11 = 22\\) makes a square. A square divisible by \\(9\\) also needs \\(3 × 3\\), so multiply by \\(2 × 11 × 3 × 3 = 198\\)."
      },
      {
        "text": "\\(396\\)",
        "correct": false,
        "feedback": "Chose \\(396\\). Multiplied by \\(2 × 2 × 3 × 3 × 11 = 396\\), giving the \\(2\\) a second partner as well. Then \\(2\\) appears three times, \\(2 × 2 × 2\\), an odd count, so \\(550 × 396\\) is not a square.",
        "misconceptionId": "G8-ROOT:d1-C"
      },
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). Multiplied by \\(3 × 3 × 11 = 99\\) and forgot the \\(2\\). \\(550 × 99 = 54\\,450\\) lies between \\(233 × 233 = 54\\,289\\) and \\(234 × 234 = 54\\,756\\), so it is not a square.",
        "misconceptionId": "G8-ROOT:d1-D"
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:d1-A",
        "description": "Chose \\(22\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied by \\(2 × 11 = 22\\) and stopped.",
        "remediation": "\\(550 × 22 = 12\\,100 = 110 × 110\\) is a square, but its digits add to \\(1 + 2 + 1 + 0 + 0 = 4\\), so it is not divisible by \\(9\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d1-C",
        "description": "Chose \\(396\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(2 × 2 × 3 × 3 × 11 = 396\\), giving the \\(2\\) a second partner as well.",
        "remediation": "Then \\(2\\) appears three times, \\(2 × 2 × 2\\), an odd count, so \\(550 × 396\\) is not a square."
      },
      {
        "misconceptionId": "G8-ROOT:d1-D",
        "description": "Chose \\(99\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(3 × 3 × 11 = 99\\) and forgot the \\(2\\).",
        "remediation": "\\(550 × 99 = 54\\,450\\) lies between \\(233 × 233 = 54\\,289\\) and \\(234 × 234 = 54\\,756\\), so it is not a square."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "A two-digit number exceeds its reverse by a multiple of \\(7\\). Find the difference.",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(9(a − b)\\), a multiple of \\(9\\), and it is also a multiple of \\(7\\), so it is a multiple of \\(63\\). Since \\(a − b\\) is at most \\(9\\), the difference is at most \\(81\\), so it is \\(63\\); for example \\(92 − 29 = 63\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Took the smallest two-digit multiple of \\(7\\) and ignored that the difference must also be a multiple of \\(9\\). \\(14 ÷ 9\\) is not a whole number.",
        "misconceptionId": "G8-MULTIPLES:d2-B"
      },
      {
        "text": "\\(126\\)",
        "correct": false,
        "feedback": "Chose \\(126\\). Wrote the difference as \\(9(a + b)\\) and used \\(a + b = 14\\), so \\(9 × 14 = 126\\), a multiple of both \\(7\\) and \\(9\\). But the difference is \\(9(a − b)\\) with \\(a − b\\) at most \\(9\\), so it is at most \\(81\\).",
        "misconceptionId": "G8-MULTIPLES:d2-C"
      },
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Took the difference to be a multiple of \\(11\\), which is the rule for the sum, and used \\(7 × 11 = 77\\). The difference is \\(9(a − b)\\), a multiple of \\(9\\), and \\(77\\) is not.",
        "misconceptionId": "G8-MULTIPLES:d2-D"
      }
    ],
    "backward": "8Ni.03 covers multiples and common multiples, from Stage 8; the difference \\(9(a − b)\\) as a multiple of \\(9\\) is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d2-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the smallest two-digit multiple of \\(7\\) and ignored that the difference must also be a multiple of \\(9\\).",
        "remediation": "\\(14 ÷ 9\\) is not a whole number."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d2-C",
        "description": "Chose \\(126\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Wrote the difference as \\(9(a + b)\\) and used \\(a + b = 14\\), so \\(9 × 14 = 126\\), a multiple of both \\(7\\) and \\(9\\).",
        "remediation": "But the difference is \\(9(a − b)\\) with \\(a − b\\) at most \\(9\\), so it is at most \\(81\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d2-D",
        "description": "Chose \\(77\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took the difference to be a multiple of \\(11\\), which is the rule for the sum, and used \\(7 × 11 = 77\\).",
        "remediation": "The difference is \\(9(a − b)\\), a multiple of \\(9\\), and \\(77\\) is not."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "How many whole numbers between \\(\\sqrt{132.25}\\) and \\(132.25\\) are not perfect squares?",
    "options": [
      {
        "text": "\\(114\\) numbers",
        "correct": false,
        "feedback": "Chose \\(114\\) numbers. Started the count at \\(11\\), which is below \\(11.5\\), so \\(132 − 11 + 1 = 122\\), and took away the \\(8\\) squares: \\(122 − 8 = 114\\). The count starts at \\(12\\).",
        "misconceptionId": "G8-ROOT:d3-A"
      },
      {
        "text": "\\(112\\) numbers",
        "correct": false,
        "feedback": "Chose \\(112\\) numbers. Took out \\(9\\) squares, \\(4^{2}\\) to \\(12^{2}\\), but \\(12 × 12 = 144\\) is above \\(132.25\\). Only \\(8\\) squares lie in the range, so \\(121 − 8 = 113\\).",
        "misconceptionId": "G8-ROOT:d3-B"
      },
      {
        "text": "\\(121\\) numbers",
        "correct": false,
        "feedback": "Chose \\(121\\) numbers. Counted every whole number from \\(12\\) to \\(132\\) and forgot to take out the perfect squares. \\(16\\), \\(25\\), \\(36\\), \\(49\\), \\(64\\), \\(81\\), \\(100\\) and \\(121\\) are squares, so \\(121 − 8 = 113\\).",
        "misconceptionId": "G8-ROOT:d3-C"
      },
      {
        "text": "\\(113\\) numbers",
        "correct": true,
        "feedback": "Correct. \\(11.5 × 11.5 = 132.25\\), so \\(\\sqrt{132.25} = 11.5\\) and the whole numbers run from \\(12\\) to \\(132\\): \\(132 − 12 + 1 = 121\\). The squares among them are \\(4^{2}\\) to \\(11^{2}\\), which is \\(8\\) squares (\\(16\\), \\(25\\), \\(36\\), \\(49\\), \\(64\\), \\(81\\), \\(100\\), \\(121\\)). \\(121 − 8 = 113\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d3-A",
        "description": "Chose \\(114\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Started the count at \\(11\\), which is below \\(11.5\\), so \\(132 − 11 + 1 = 122\\), and took away the \\(8\\) squares: \\(122 − 8 = 114\\).",
        "remediation": "The count starts at \\(12\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d3-B",
        "description": "Chose \\(112\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Took out \\(9\\) squares, \\(4^{2}\\) to \\(12^{2}\\), but \\(12 × 12 = 144\\) is above \\(132.25\\).",
        "remediation": "Only \\(8\\) squares lie in the range, so \\(121 − 8 = 113\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d3-C",
        "description": "Chose \\(121\\) numbers",
        "rootCause": "Square and Cube Roots Confused — Counted every whole number from \\(12\\) to \\(132\\) and forgot to take out the perfect squares.",
        "remediation": "\\(16\\), \\(25\\), \\(36\\), \\(49\\), \\(64\\), \\(81\\), \\(100\\) and \\(121\\) are squares, so \\(121 − 8 = 113\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "The three-digit number \\(100a + 36\\) is a multiple of \\(36\\). Which reason and digit fit?",
    "options": [
      {
        "text": "\\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(9 + a\\) must be a multiple of \\(3\\), so a is \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(9 + a\\) must be a multiple of \\(3\\), so a is \\(6\\). The reason is right, but a multiple of \\(3\\) is not enough for \\(36\\), which needs a multiple of \\(9\\): \\(636 = 36 × 17 + 24\\) leaves a remainder.",
        "misconceptionId": "G8-REMAINDER:d4-A"
      },
      {
        "text": "\\(100a\\) leaves remainder \\(1\\) on division by \\(4\\), so the hundreds can be ignored; the digit sum \\(9 + a\\) must be \\(18\\), so a is \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(100a\\) leaves remainder \\(1\\) on division by \\(4\\), so the hundreds can be ignored; the digit sum \\(9 + a\\) must be \\(18\\), so a is \\(9\\). The digit \\(9\\) is right, but the reason is carried over from \\(9\\), where \\(100\\) leaves remainder \\(1\\); \\(100 = 4 × 25\\) leaves remainder \\(0\\), and that is why the hundreds can be ignored for \\(4\\).",
        "misconceptionId": "G8-REMAINDER:d4-B"
      },
      {
        "text": "\\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(9 + a\\) must be \\(18\\), so a is \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(100a = 4 × 25a\\) is a multiple of \\(4\\), so \\(36 = 4 × 9\\) settles divisibility by \\(4\\) and the hundreds digit never matters; then \\(9\\) divides \\(100a + 36\\) only when \\(9\\) divides \\(9 + a\\), so \\(a = 9\\), and \\(936 = 36 × 26\\)."
      },
      {
        "text": "\\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(6 + a\\) must be \\(9\\), so a is \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(6 + a\\) must be \\(9\\), so a is \\(3\\). The reason is right, but the digit sum left out the tens digit \\(3\\): the digits of \\(336\\) add to \\(12\\), not a multiple of \\(9\\), and \\(336 = 36 × 9 + 12\\).",
        "misconceptionId": "G8-DIVRULE:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:d4-A",
        "description": "Chose \\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(9 + a\\) must be a multiple of \\(3\\), so a is \\(6\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — The reason is right, but a multiple of \\(3\\) is not enough for \\(36\\), which needs a multiple of \\(9\\): \\(636 = 36 × 17 + 24\\) leaves a remainder.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-REMAINDER:d4-B",
        "description": "Chose \\(100a\\) leaves remainder \\(1\\) on division by \\(4\\), so the hundreds can be ignored; the digit sum \\(9 + a\\) must be \\(18\\), so a is \\(9\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — The digit \\(9\\) is right, but the reason is carried over from \\(9\\), where \\(100\\) leaves remainder \\(1\\); \\(100 = 4 × 25\\) leaves remainder \\(0\\), and that is why the hundreds can be ignored for \\(4\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-D",
        "description": "Chose \\(100a\\) is a multiple of \\(4\\), so \\(36\\) settles \\(4\\); the digit sum \\(6 + a\\) must be \\(9\\), so a is \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — The reason is right, but the digit sum left out the tens digit \\(3\\): the digits of \\(336\\) add to \\(12\\), not a multiple of \\(9\\), and \\(336 = 36 × 9 + 12\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which smallest divisor of the sum of odd numbers \\(381\\) to \\(419\\) leaves a square?",
    "options": [
      {
        "text": "Divide by \\(20\\)",
        "correct": false,
        "feedback": "Chose Divide by \\(20\\). Divided by the cube root \\(20\\), since the sum is \\(20 × 20 × 20\\). Then \\(8\\,000 ÷ 20 = 400 = 20 × 20\\) is a square, but it is not the smallest divisor, because \\(8\\,000 ÷ 5 = 1\\,600 = 40 × 40\\) is a square too.",
        "misconceptionId": "G8-ROOT:d5-A"
      },
      {
        "text": "Divide by \\(10\\)",
        "correct": false,
        "feedback": "Chose Divide by \\(10\\). Removed one \\(2\\) and one \\(5\\), as if each prime had to go once. Then \\(8\\,000 ÷ 10 = 800\\), and \\(28 × 28 = 784\\) and \\(29 × 29 = 841\\), so \\(800\\) is not a square.",
        "misconceptionId": "G8-PRIME:d5-B"
      },
      {
        "text": "Divide by \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(419 − 381 = 38\\), and \\(38 ÷ 2 = 19\\) gaps, so there are \\(19 + 1 = 20\\) numbers. They add to \\(20 × 20 × 20 = 8\\,000 = 2 × 2 × 2 × 2 × 2 × 2 × 5 × 5 × 5\\). The six 2s pair up but the three 5s leave one over, so divide by \\(5\\), leaving \\(1\\,600 = 40 × 40\\)."
      },
      {
        "text": "Divide by \\(25\\)",
        "correct": false,
        "feedback": "Chose Divide by \\(25\\). Removed \\(5 × 5 = 25\\), pairing the 5s as for a square root. Then \\(8\\,000 ÷ 25 = 320\\), and \\(17 × 17 = 289\\) and \\(18 × 18 = 324\\), so \\(320\\) is not a square. Three 5s leave one \\(5\\) over after pairing, so only one \\(5\\) must go.",
        "misconceptionId": "G8-ROOT:d5-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation of \\(8\\,000\\); the odd-number sum pattern and the square test on the factorisation are extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d5-A",
        "description": "Chose Divide by \\(20\\)",
        "rootCause": "Square and Cube Roots Confused — Divided by the cube root \\(20\\), since the sum is \\(20 × 20 × 20\\).",
        "remediation": "Then \\(8\\,000 ÷ 20 = 400 = 20 × 20\\) is a square, but it is not the smallest divisor, because \\(8\\,000 ÷ 5 = 1\\,600 = 40 × 40\\) is a square too."
      },
      {
        "misconceptionId": "G8-PRIME:d5-B",
        "description": "Chose Divide by \\(10\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Removed one \\(2\\) and one \\(5\\), as if each prime had to go once.",
        "remediation": "Then \\(8\\,000 ÷ 10 = 800\\), and \\(28 × 28 = 784\\) and \\(29 × 29 = 841\\), so \\(800\\) is not a square."
      },
      {
        "misconceptionId": "G8-ROOT:d5-D",
        "description": "Chose Divide by \\(25\\)",
        "rootCause": "Square and Cube Roots Confused — Removed \\(5 × 5 = 25\\), pairing the 5s as for a square root.",
        "remediation": "Then \\(8\\,000 ÷ 25 = 320\\), and \\(17 × 17 = 289\\) and \\(18 × 18 = 324\\), so \\(320\\) is not a square. Three 5s leave one \\(5\\) over after pairing, so only one \\(5\\) must go."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the smallest multiplier that turns \\(25\\) into a perfect cube divisible by \\(7\\).",
    "options": [
      {
        "text": "\\(1\\,715\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\) needs one more \\(5\\) to give \\(5 × 5 × 5\\). Divisibility by \\(7\\) needs \\(7 × 7 × 7 = 343\\) in the cube. So the multiplier is \\(5 × 343 = 1\\,715\\), and \\(25 × 1\\,715 = 42\\,875 = 35 × 35 × 35\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Made \\(25 = 5 × 5\\) into \\(5 × 5 × 5 = 125\\) and ignored divisibility by \\(7\\). \\(125\\) is a cube, but \\(7 × 17 = 119\\) and \\(7 × 18 = 126\\), so \\(125\\) is not a multiple of \\(7\\).",
        "misconceptionId": "G8-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(8\\,575\\)",
        "correct": false,
        "feedback": "Chose \\(8\\,575\\). Multiplied \\(25\\) by \\(343\\) and gave that product as the multiplier. \\(25 × 343 = 8\\,575 = 5 × 5 × 7 × 7 × 7\\) has only two 5s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:d6-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Multiplied by \\(5\\) for the cube and by \\(7\\) once for divisibility, but \\(25 × 35 = 875 = 5 × 5 × 5 × 7\\) has only one \\(7\\), so it is not a cube.",
        "misconceptionId": "G8-ROOT:d6-D"
      }
    ],
    "backward": "8Ni.03 covers prime factors; making a cube divisible by a number is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d6-B",
        "description": "Chose \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Made \\(25 = 5 × 5\\) into \\(5 × 5 × 5 = 125\\) and ignored divisibility by \\(7\\).",
        "remediation": "\\(125\\) is a cube, but \\(7 × 17 = 119\\) and \\(7 × 18 = 126\\), so \\(125\\) is not a multiple of \\(7\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d6-C",
        "description": "Chose \\(8\\,575\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(25\\) by \\(343\\) and gave that product as the multiplier.",
        "remediation": "\\(25 × 343 = 8\\,575 = 5 × 5 × 7 × 7 × 7\\) has only two 5s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:d6-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(5\\) for the cube and by \\(7\\) once for divisibility, but \\(25 × 35 = 875 = 5 × 5 × 5 × 7\\) has only one \\(7\\), so it is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "A perfect square between \\(2\\,800\\) and \\(3\\,100\\) ends in \\(6\\). Find its square root.",
    "options": [
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Used the root ending in \\(6\\), but \\(56 × 56 = 3\\,136\\) is above \\(3\\,100\\), outside the range. The root ending in \\(4\\) is \\(54\\), and \\(54 × 54 = 2\\,916\\).",
        "misconceptionId": "G8-ROOT:d7-A"
      },
      {
        "text": "\\(54\\)",
        "correct": true,
        "feedback": "Correct. A square ending in \\(6\\) has a root ending in \\(4\\) or \\(6\\). The roots between \\(2\\,800\\) and \\(3\\,100\\) are \\(53\\), \\(54\\) and \\(55\\), because \\(53 × 53 = 2\\,809\\) and \\(55 × 55 = 3\\,025\\). Only \\(54\\) ends in \\(4\\) or \\(6\\): \\(54 × 54 = 2\\,916\\)."
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). Rounded the root of \\(2\\,800\\) up to \\(53\\) and ignored the last digit \\(6\\). But \\(53 × 53 = 2\\,809\\) ends in \\(9\\). The root is \\(54\\), and \\(54 × 54 = 2\\,916\\).",
        "misconceptionId": "G8-DIVRULE:d7-C"
      },
      {
        "text": "\\(55\\)",
        "correct": false,
        "feedback": "Chose \\(55\\). Took the root of about \\(3\\,000\\), which is nearly \\(55\\), and ignored the last digit \\(6\\). But \\(55 × 55 = 3\\,025\\) ends in \\(5\\). The root is \\(54\\), and \\(54 × 54 = 2\\,916\\).",
        "misconceptionId": "G8-DIVRULE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d7-A",
        "description": "Chose \\(56\\)",
        "rootCause": "Square and Cube Roots Confused — Used the root ending in \\(6\\), but \\(56 × 56 = 3\\,136\\) is above \\(3\\,100\\), outside the range.",
        "remediation": "The root ending in \\(4\\) is \\(54\\), and \\(54 × 54 = 2\\,916\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d7-C",
        "description": "Chose \\(53\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Rounded the root of \\(2\\,800\\) up to \\(53\\) and ignored the last digit \\(6\\).",
        "remediation": "But \\(53 × 53 = 2\\,809\\) ends in \\(9\\). The root is \\(54\\), and \\(54 × 54 = 2\\,916\\)."
      },
      {
        "misconceptionId": "G8-DIVRULE:d7-D",
        "description": "Chose \\(55\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the root of about \\(3\\,000\\), which is nearly \\(55\\), and ignored the last digit \\(6\\).",
        "remediation": "But \\(55 × 55 = 3\\,025\\) ends in \\(5\\). The root is \\(54\\), and \\(54 × 54 = 2\\,916\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Five consecutive numbers add to a perfect square between \\(500\\) and \\(700\\). Find the smallest.",
    "options": [
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). Divided the square \\(625\\) by \\(5\\) and gave \\(125\\) as the smallest, but \\(625 ÷ 5\\) is the middle number. The smallest is two below it: \\(125 − 2 = 123\\).",
        "misconceptionId": "G8-ROOT:d8-A"
      },
      {
        "text": "\\(121\\)",
        "correct": false,
        "feedback": "Chose \\(121\\). Found the middle, \\(625 ÷ 5 = 125\\), then took \\(4\\) away, as if \\(125\\) were the largest of the five. The smallest is only two below the middle: \\(125 − 2 = 123\\).",
        "misconceptionId": "G8-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(127\\)",
        "correct": false,
        "feedback": "Chose \\(127\\). Found the middle, \\(625 ÷ 5 = 125\\), then added \\(2\\), which gives the largest of the five. The smallest is \\(125 − 2 = 123\\).",
        "misconceptionId": "G8-OTHER:d8-C"
      },
      {
        "text": "\\(123\\)",
        "correct": true,
        "feedback": "Correct. Five consecutive numbers add to \\(5\\) × the middle, so the sum is a multiple of \\(5\\). The squares from \\(500\\) to \\(700\\) are \\(23 × 23 = 529\\), \\(24 × 24 = 576\\), \\(25 × 25 = 625\\) and \\(26 × 26 = 676\\), and only \\(625\\) is a multiple of \\(5\\). The middle is \\(625 ÷ 5 = 125\\), so the smallest is \\(125 − 2 = 123\\)."
      }
    ],
    "backward": "8Ni.06 covers squares of whole numbers, from Stage 8; the sum of consecutive numbers as a multiple of the middle one is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d8-A",
        "description": "Chose \\(125\\)",
        "rootCause": "Square and Cube Roots Confused — Divided the square \\(625\\) by \\(5\\) and gave \\(125\\) as the smallest, but \\(625 ÷ 5\\) is the middle number.",
        "remediation": "The smallest is two below it: \\(125 − 2 = 123\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d8-B",
        "description": "Chose \\(121\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the middle, \\(625 ÷ 5 = 125\\), then took \\(4\\) away, as if \\(125\\) were the largest of the five.",
        "remediation": "The smallest is only two below the middle: \\(125 − 2 = 123\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d8-C",
        "description": "Chose \\(127\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the middle, \\(625 ÷ 5 = 125\\), then added \\(2\\), which gives the largest of the five.",
        "remediation": "The smallest is \\(125 − 2 = 123\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Pair the digits of \\(10\\,620\\). Which square divisible by \\(4\\) is nearest to it?",
    "options": [
      {
        "text": "\\(103 × 103\\)",
        "correct": false,
        "feedback": "Chose \\(103 × 103\\). \\(103 × 103 = 10\\,609\\) is the square nearest to \\(10\\,620\\), but \\(10\\,609\\) is odd, so it is not divisible by \\(4\\).",
        "misconceptionId": "G8-ROOT:d9-A"
      },
      {
        "text": "\\(100 × 100\\)",
        "correct": false,
        "feedback": "Chose \\(100 × 100\\). Kept the first digit \\(1\\) and added two zeros. \\(100 × 100 = 10\\,000\\) is divisible by \\(4\\), but it is \\(620\\) below \\(10\\,620\\), far from the nearest.",
        "misconceptionId": "G8-DIVTEST:d9-B"
      },
      {
        "text": "\\(102 × 102\\)",
        "correct": false,
        "feedback": "Chose \\(102 × 102\\). Took the even root just below \\(103\\), and \\(102 × 102 = 10\\,404\\) is divisible by \\(4\\), but \\(10\\,620 − 10\\,404 = 216\\) is more than \\(10\\,816 − 10\\,620 = 196\\).",
        "misconceptionId": "G8-ROOT:d9-C"
      },
      {
        "text": "\\(104 × 104\\)",
        "correct": true,
        "feedback": "Correct. Pairing from the right gives \\(1\\) | \\(06\\) | \\(20\\), so the root has \\(3\\) digits and starts with \\(1\\). A square divisible by \\(4\\) has an even root. \\(102 × 102 = 10\\,404\\) and \\(104 × 104 = 10\\,816\\). \\(10\\,620 − 10\\,404 = 216\\) is more than \\(10\\,816 − 10\\,620 = 196\\), so the nearest is \\(104 × 104\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d9-A",
        "description": "Chose \\(103 × 103\\)",
        "rootCause": "Square and Cube Roots Confused — \\(103 × 103 = 10\\,609\\) is the square nearest to \\(10\\,620\\), but \\(10\\,609\\) is odd, so it is not divisible by \\(4\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-DIVTEST:d9-B",
        "description": "Chose \\(100 × 100\\)",
        "rootCause": "Divisibility Test Misapplied — Kept the first digit \\(1\\) and added two zeros.",
        "remediation": "\\(100 × 100 = 10\\,000\\) is divisible by \\(4\\), but it is \\(620\\) below \\(10\\,620\\), far from the nearest."
      },
      {
        "misconceptionId": "G8-ROOT:d9-C",
        "description": "Chose \\(102 × 102\\)",
        "rootCause": "Square and Cube Roots Confused — Took the even root just below \\(103\\), and \\(102 × 102 = 10\\,404\\) is divisible by \\(4\\), but \\(10\\,620 − 10\\,404 = 216\\) is more than \\(10\\,816 − 10\\,620 = 196\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "With \\(a + c = 8\\), the number \\(100a + 90 + c\\) divided by \\(11\\) leaves what remainder?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Left out the tens digit \\(9\\) and gave \\(a + c = 8\\) as the remainder; the \\(90\\) also changes the remainder, so \\(8\\) cannot be it.",
        "misconceptionId": "G8-REMAINDER:d10-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Added the digits, \\(8 + 9 = 17\\), and gave the sum unreduced as the remainder; a remainder on division by \\(11\\) is less than \\(11\\).",
        "misconceptionId": "G8-DIVRULE:d10-B"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(100a + 90 + c = 99a + 88 + a + c + 2\\), and \\(99a\\) and \\(88\\) are multiples of \\(11\\), so the remainder comes from adding \\(a + c\\) and \\(2\\), that is \\(8 + 2 = 10\\), which is less than \\(11\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Subtracted the wrong way round, \\(9 − 8 = 1\\), and gave that as the remainder; the tens digit works against \\(a + c\\), so the remainder is \\(11 − 1 = 10\\).",
        "misconceptionId": "G8-REMAINDER:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REMAINDER:d10-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Left out the tens digit \\(9\\) and gave \\(a + c = 8\\) as the remainder; the \\(90\\) also changes the remainder, so \\(8\\) cannot be it.",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-DIVRULE:d10-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(8 + 9 = 17\\), and gave the sum unreduced as the remainder; a remainder on division by \\(11\\) is less than \\(11\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-REMAINDER:d10-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Subtracted the wrong way round, \\(9 − 8 = 1\\), and gave that as the remainder; the tens digit works against \\(a + c\\), so the remainder is \\(11 − 1 = 10\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest multiplier that turns \\(\\sqrt[3]{21\\,952}\\) into a perfect square.",
    "options": [
      {
        "text": "multiply by \\(7\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 × 8 = 512\\) ends in \\(2\\), so the root ends in \\(8\\). The groups are \\(21\\) and \\(952\\), and \\(21\\) lies between \\(8\\) and \\(27\\), so the tens digit is \\(2\\) and the root is \\(28\\), with \\(28 × 28 × 28 = 21\\,952\\). Then \\(28 = 2 × 2 × 7\\), the 2s pair up and only the \\(7\\) is single, so multiply by \\(7\\), giving \\(196 = 14 × 14\\)."
      },
      {
        "text": "multiply by \\(4\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(4\\). Multiplied by the paired part \\(2 × 2 = 4\\) and left the single \\(7\\) alone. Then \\(28 × 4 = 112\\) lies between \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\), so it is not a square.",
        "misconceptionId": "G8-ROOT:d11-B"
      },
      {
        "text": "multiply by \\(28\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(28\\). Stopped at the cube root \\(28\\), or multiplied by the root itself. \\(28 × 28 = 784 = 28 × 28\\) is a square, but the \\(2 × 2\\) in \\(28\\) is already paired, so a smaller multiplier works.",
        "misconceptionId": "G8-ROOT:d11-C"
      },
      {
        "text": "multiply by \\(14\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(14\\). Treated the \\(2\\) in \\(28 = 2 × 2 × 7\\) as single as well as the \\(7\\), so used \\(2 × 7 = 14\\). Then \\(28 × 14 = 392\\) lies between \\(19 × 19 = 361\\) and \\(20 × 20 = 400\\), so it is not a square.",
        "misconceptionId": "G8-ROOT:d11-D"
      }
    ],
    "backward": "7Ni.06, a cube and its cube root checked by cubing \\(28\\); the groups-of-three method and square-making are extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d11-B",
        "description": "Chose multiply by \\(4\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by the paired part \\(2 × 2 = 4\\) and left the single \\(7\\) alone.",
        "remediation": "Then \\(28 × 4 = 112\\) lies between \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\), so it is not a square."
      },
      {
        "misconceptionId": "G8-ROOT:d11-C",
        "description": "Chose multiply by \\(28\\)",
        "rootCause": "Square and Cube Roots Confused — Stopped at the cube root \\(28\\), or multiplied by the root itself.",
        "remediation": "\\(28 × 28 = 784 = 28 × 28\\) is a square, but the \\(2 × 2\\) in \\(28\\) is already paired, so a smaller multiplier works."
      },
      {
        "misconceptionId": "G8-ROOT:d11-D",
        "description": "Chose multiply by \\(14\\)",
        "rootCause": "Square and Cube Roots Confused — Treated the \\(2\\) in \\(28 = 2 × 2 × 7\\) as single as well as the \\(7\\), so used \\(2 × 7 = 14\\).",
        "remediation": "Then \\(28 × 14 = 392\\) lies between \\(19 × 19 = 361\\) and \\(20 × 20 = 400\\), so it is not a square."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Write a two-digit multiple of \\(7\\) twice in a row. Which always divides it?",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": false,
        "feedback": "Chose \\(77\\). Multiplied \\(7\\) by \\(11\\), a rule from reversing digits. Writing \\(14\\) twice gives \\(1\\,414\\), and \\(77 × 18 = 1\\,386\\) while \\(77 × 19 = 1\\,463\\), so \\(77\\) does not divide it.",
        "misconceptionId": "G8-TABLES:d12-A"
      },
      {
        "text": "\\(707\\)",
        "correct": true,
        "feedback": "Correct. A two-digit number ab written twice is \\(100 × ab + ab = 101 × ab\\). With ab a multiple of \\(7\\), the number is \\(101 × 7 × a\\) whole number, so \\(707\\) always divides it. For \\(14\\): \\(1\\,414 = 707 × 2\\)."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Added \\(7\\) and \\(101\\) instead of multiplying them. Writing \\(14\\) twice gives \\(1\\,414\\), and \\(108 × 13 = 1\\,404\\) while \\(108 × 14 = 1\\,512\\), so \\(108\\) does not divide it.",
        "misconceptionId": "G8-OPSWAP:d12-C"
      },
      {
        "text": "\\(1\\,001\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,001\\). Used \\(1\\,001\\), the factor for a three-digit number written twice. Writing \\(14\\) twice gives \\(1\\,414\\), which is not a multiple of \\(1\\,001\\), since \\(1\\,001 × 2 = 2\\,002\\).",
        "misconceptionId": "G8-FACTORS:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-TABLES:d12-A",
        "description": "Chose \\(77\\)",
        "rootCause": "Times-Table Fact Recalled Wrongly (Calculation Slip) — Multiplied \\(7\\) by \\(11\\), a rule from reversing digits.",
        "remediation": "Writing \\(14\\) twice gives \\(1\\,414\\), and \\(77 × 18 = 1\\,386\\) while \\(77 × 19 = 1\\,463\\), so \\(77\\) does not divide it."
      },
      {
        "misconceptionId": "G8-OPSWAP:d12-C",
        "description": "Chose \\(108\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) and \\(101\\) instead of multiplying them.",
        "remediation": "Writing \\(14\\) twice gives \\(1\\,414\\), and \\(108 × 13 = 1\\,404\\) while \\(108 × 14 = 1\\,512\\), so \\(108\\) does not divide it."
      },
      {
        "misconceptionId": "G8-FACTORS:d12-D",
        "description": "Chose \\(1\\,001\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used \\(1\\,001\\), the factor for a three-digit number written twice.",
        "remediation": "Writing \\(14\\) twice gives \\(1\\,414\\), which is not a multiple of \\(1\\,001\\), since \\(1\\,001 × 2 = 2\\,002\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Hall rows hold \\(1\\), \\(3\\), \\(5\\) and so on chairs. Find the least number of rows above \\(20\\) with a total divisible by \\(16\\).",
    "options": [
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Wanted the number of rows itself to be a multiple of \\(16\\), so used \\(32\\). But the total is already a multiple of \\(16\\) at \\(24\\) rows, since \\(24 × 24 = 576 = 16 × 36\\).",
        "misconceptionId": "G8-MULTIPLES:d13-A"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Used \\(n × (n + 1)\\) as the total for \\(n\\) rows: \\(31 × 32 = 992 = 16 × 62\\). But the total is \\(31 × 31 = 961\\), and \\(961 = 16 × 60 + 1\\), so it is not a multiple of \\(16\\).",
        "misconceptionId": "G8-MULTIPLES:d13-B"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. The first \\(n\\) rows hold \\(1 + 3 + 5\\) + ... chairs, a total of \\(n × n\\). For \\(n × n\\) to be a multiple of \\(16\\), \\(n\\) must be a multiple of \\(4\\), and the first one above \\(20\\) is \\(24\\). Check: \\(24 × 24 = 576 = 16 × 36\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Took any even number of rows as enough. But \\(22 × 22 = 484\\) and \\(484 = 16 × 30 + 4\\), so the total leaves remainder \\(4\\). The first that works is \\(24\\).",
        "misconceptionId": "G8-SIGNRULE:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d13-A",
        "description": "Chose \\(32\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Wanted the number of rows itself to be a multiple of \\(16\\), so used \\(32\\).",
        "remediation": "But the total is already a multiple of \\(16\\) at \\(24\\) rows, since \\(24 × 24 = 576 = 16 × 36\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d13-B",
        "description": "Chose \\(31\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Used \\(n × (n + 1)\\) as the total for \\(n\\) rows: \\(31 × 32 = 992 = 16 × 62\\).",
        "remediation": "But the total is \\(31 × 31 = 961\\), and \\(961 = 16 × 60 + 1\\), so it is not a multiple of \\(16\\)."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d13-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Took any even number of rows as enough.",
        "remediation": "But \\(22 × 22 = 484\\) and \\(484 = 16 × 30 + 4\\), so the total leaves remainder \\(4\\). The first that works is \\(24\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which line contains the first mistake? Working: Line \\(1\\): The sum of \\(10a + b\\) and \\(10b + a\\) is \\(110\\) Line \\(2\\): \\(10a + b + 10b + a = 10a + 10b\\) Line \\(3\\): \\(10a + 10b = 110\\), so \\(a + b = 110 ÷ 10 = 11\\) Line \\(4\\): The digit sum is \\(11\\), so \\(10a + b\\) leaves remainder \\(2\\) when divided by \\(9\\)",
    "options": [
      {
        "text": "Line \\(1\\) (The sum of \\(10a + b\\) and \\(10b + a\\) is \\(110\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The sum of \\(10a + b\\) and \\(10b + a\\) is \\(110\\)). Blamed the set-up, but \\(10a + b\\) and its reverse \\(10b + a\\) are written correctly and \\(110\\) is the given sum. The first wrong step comes later, where like terms are collected: \\(10a + a = 11a\\).",
        "misconceptionId": "G8-STEP:d14-A"
      },
      {
        "text": "Line \\(2\\) \\((10a + b + 10b + a = 10a + 10b)\\)",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) collects the like terms wrongly: \\(10a + a = 11a\\) and \\(b + 10b = 11b\\), so the sum is \\(11a + 11b = 11(a + b)\\). Then \\(11(a + b) = 110\\) gives \\(a + b = 110 ÷ 11 = 10\\)."
      },
      {
        "text": "Line \\(3\\) (\\(10a + 10b = 110\\), so \\(a + b = 110 ÷ 10 = 11\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(10a + 10b = 110\\), so \\(a + b = 110 ÷ 10 = 11\\)). Placed the mistake one line late: line \\(3\\) divides correctly from line \\(2\\) as printed, since \\(110 ÷ 10 = 11\\). The error is already in line \\(2\\), and \\(110 ÷ 11 = 10\\) is the true result.",
        "misconceptionId": "G8-WRONGOP:d14-C"
      },
      {
        "text": "Line \\(4\\) (The digit sum is \\(11\\), so \\(10a + b\\) leaves remainder \\(2\\) when divided by \\(9\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The digit sum is \\(11\\), so \\(10a + b\\) leaves remainder \\(2\\) when divided by \\(9\\)). Doubted the remainder step, but a digit sum of \\(11\\) does leave remainder \\(2\\) on division by \\(9\\), since \\(11 = 9 + 2\\). Line \\(4\\) only carries forward line \\(3\\)'s wrong \\(a + b = 11\\); the true sum is \\(11(a + b) = 110\\), so \\(a + b = 10\\) and the remainder is \\(1\\).",
        "misconceptionId": "G8-DIVRULE:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-STEP:d14-A",
        "description": "Chose Line \\(1\\) (The sum of \\(10a + b\\) and \\(10b + a\\) is \\(110\\))",
        "rootCause": "Error Location Misidentified — Blamed the set-up, but \\(10a + b\\) and its reverse \\(10b + a\\) are written correctly and \\(110\\) is the given sum.",
        "remediation": "The first wrong step comes later, where like terms are collected: \\(10a + a = 11a\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d14-C",
        "description": "Chose Line \\(3\\) (\\(10a + 10b = 110\\), so \\(a + b = 110 ÷ 10 = 11\\))",
        "rootCause": "Wrong Operation Substituted — Placed the mistake one line late: line \\(3\\) divides correctly from line \\(2\\) as printed, since \\(110 ÷ 10 = 11\\).",
        "remediation": "The error is already in line \\(2\\), and \\(110 ÷ 11 = 10\\) is the true result."
      },
      {
        "misconceptionId": "G8-DIVRULE:d14-D",
        "description": "Chose Line \\(4\\) (The digit sum is \\(11\\), so \\(10a + b\\) leaves remainder \\(2\\) when divided by \\(9\\))",
        "rootCause": "Divisibility Test Chosen Wrongly — Doubted the remainder step, but a digit sum of \\(11\\) does leave remainder \\(2\\) on division by \\(9\\), since \\(11 = 9 + 2\\).",
        "remediation": "Line \\(4\\) only carries forward line \\(3\\)'s wrong \\(a + b = 11\\); the true sum is \\(11(a + b) = 110\\), so \\(a + b = 10\\) and the remainder is \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(3\\,136 = 4 × 784\\), as \\(36\\) is a multiple of \\(4\\) Line \\(2\\): \\(3\\,136 = 2^{6} × 7^{2}\\) Line \\(3\\): \\(\\sqrt{3\\,136} = 2^{3} × 7^{2}\\) Line \\(4\\): \\(\\sqrt{3\\,136} = 8 × 49 = 392\\)",
    "options": [
      {
        "text": "Line \\(3\\) \\((\\sqrt{3\\,136} = 2^{3} × 7^{2})\\)",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) halves only the power of \\(2\\) and leaves \\(7^{2}\\) as it is. Both powers must be halved: \\(\\sqrt{3\\,136} = 2^{3} × 7 = 8 × 7 = 56\\)."
      },
      {
        "text": "Line \\(2\\) \\((3\\,136 = 2^{6} × 7^{2})\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((3\\,136 = 2^{6} × 7^{2})\\). Worked out the powers: \\(2^{6} = 64\\) and \\(7^{2} = 49\\), and \\(64 × 49 = 3\\,136\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-INDEX:d15-B"
      },
      {
        "text": "Line \\(4\\) \\((\\sqrt{3\\,136} = 8 × 49 = 392)\\)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) \\((\\sqrt{3\\,136} = 8 × 49 = 392)\\). Placed the mistake one line late: \\(8 × 49 = 392\\) is a correct sum from Line \\(3\\), so the slip was already made in Line \\(3\\).",
        "misconceptionId": "G8-ARITH:d15-C"
      },
      {
        "text": "Line \\(1\\) (\\(3\\,136 = 4 × 784\\), as \\(36\\) is a multiple of \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(3\\,136 = 4 × 784\\), as \\(36\\) is a multiple of \\(4\\)). Checked it: \\(36 = 4 × 9\\), so \\(4\\) divides \\(3\\,136\\), and \\(4 × 784 = 3\\,136\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-WRONGOP:d15-D"
      }
    ],
    "backward": "8Ni.03 covers prime factorisation, from Stage 8; taking the root through prime powers is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:d15-B",
        "description": "Chose Line \\(2\\) \\((3\\,136 = 2^{6} × 7^{2})\\)",
        "rootCause": "Power Worked as Base Times Index — Worked out the powers: \\(2^{6} = 64\\) and \\(7^{2} = 49\\), and \\(64 × 49 = 3\\,136\\), so Line \\(2\\) is correct.",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G8-ARITH:d15-C",
        "description": "Chose Line \\(4\\) \\((\\sqrt{3\\,136} = 8 × 49 = 392)\\)",
        "rootCause": "Computation Error — Placed the mistake one line late: \\(8 × 49 = 392\\) is a correct sum from Line \\(3\\), so the slip was already made in Line \\(3\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G8-WRONGOP:d15-D",
        "description": "Chose Line \\(1\\) (\\(3\\,136 = 4 × 784\\), as \\(36\\) is a multiple of \\(4\\))",
        "rootCause": "Wrong Operation Substituted — Checked it: \\(36 = 4 × 9\\), so \\(4\\) divides \\(3\\,136\\), and \\(4 × 784 = 3\\,136\\), so Line \\(1\\) is correct.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which digit replaces ☐ so that \\(2\\),☐\\(04\\) is divisible by \\(3\\) and a perfect square?",
    "options": [
      {
        "text": "the digit \\(7\\)",
        "correct": false,
        "feedback": "Chose the digit \\(7\\). Looked for a perfect square only: \\(2\\,704 = 52 × 52\\), but its digit sum \\(2 + 7 + 0 + 4 = 13\\) is not a multiple of \\(3\\), so \\(3\\) does not divide it.",
        "misconceptionId": "G8-DIVRULE:d16-A"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Put \\(9\\) in the box because \\(9\\) is a square number; \\(2\\,904\\) has digit sum \\(2 + 9 + 0 + 4 = 15\\), a multiple of \\(3\\), but \\(53^{2} = 2\\,809\\) and \\(54^{2} = 2\\,916\\), so \\(2\\,904\\) is not a square.",
        "misconceptionId": "G8-DIVRULE:d16-B"
      },
      {
        "text": "the digit \\(0\\)",
        "correct": false,
        "feedback": "Chose the digit \\(0\\). Took the first digit that keeps the digit sum a multiple of \\(3\\), \\(2 + 0 + 0 + 4 = 6\\), and skipped the square check; \\(44^{2} = 1\\,936\\) and \\(45^{2} = 2\\,025\\), so \\(2\\,004\\) lies between two squares.",
        "misconceptionId": "G8-DIVRULE:d16-C"
      },
      {
        "text": "the digit \\(3\\)",
        "correct": true,
        "feedback": "Correct. The digit sum \\(2 + 0 + 4 = 6\\) means ☐ is \\(0\\), \\(3\\), \\(6\\) or \\(9\\), giving \\(2\\,004\\), \\(2\\,304\\), \\(2\\,604\\) and \\(2\\,904\\); of these only \\(2\\,304 = 48^{2}\\) is a perfect square."
      }
    ],
    "backward": "7Ni.06 for recognising a square from its root, \\(48^{2} = 2\\,304\\); the missing-digit test for \\(3\\) is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d16-A",
        "description": "Chose the digit \\(7\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked for a perfect square only: \\(2\\,704 = 52 × 52\\), but its digit sum \\(2 + 7 + 0 + 4 = 13\\) is not a multiple of \\(3\\), so \\(3\\) does not divide it.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-B",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Put \\(9\\) in the box because \\(9\\) is a square number; \\(2\\,904\\) has digit sum \\(2 + 9 + 0 + 4 = 15\\), a multiple of \\(3\\), but \\(53^{2} = 2\\,809\\) and \\(54^{2} = 2\\,916\\), so \\(2\\,904\\) is not a square.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-C",
        "description": "Chose the digit \\(0\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the first digit that keeps the digit sum a multiple of \\(3\\), \\(2 + 0 + 0 + 4 = 6\\), and skipped the square check; \\(44^{2} = 1\\,936\\) and \\(45^{2} = 2\\,025\\), so \\(2\\,004\\) lies between two squares.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest number to multiply \\(135\\) by for a perfect cube divisible by \\(4\\).",
    "options": [
      {
        "text": "\\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(135 = 3 × 3 × 3 × 5\\). The \\(5\\) needs two more, and a cube divisible by \\(4\\) needs three 2s, so \\(5 × 5 × 2 × 2 × 2 = 200\\), and \\(135 × 200 = 27\\,000\\)."
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Multiplied \\(25 × 4 = 100\\), adding the factor \\(4\\) itself. Then \\(135 × 100 = 13\\,500\\) has only two 2s, so it is not a cube.",
        "misconceptionId": "G8-FACTORS:d17-B"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Multiplied \\(5 × 5 = 25\\), completing the 5s, so \\(135 × 25 = 3\\,375 = 15 × 15 × 15\\) is a cube. But \\(3\\,375\\) is odd, so it is not divisible by \\(4\\).",
        "misconceptionId": "G8-ROOT:d17-C"
      },
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). Multiplied \\(25 × 2 = 50\\), adding a single \\(2\\). Then \\(135 × 50 = 6\\,750\\) has one \\(2\\), so it is not a cube and not divisible by \\(4\\).",
        "misconceptionId": "G8-ROOT:d17-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation; making a perfect cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORS:d17-B",
        "description": "Chose \\(100\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(25 × 4 = 100\\), adding the factor \\(4\\) itself.",
        "remediation": "Then \\(135 × 100 = 13\\,500\\) has only two 2s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:d17-C",
        "description": "Chose \\(25\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(5 × 5 = 25\\), completing the 5s, so \\(135 × 25 = 3\\,375 = 15 × 15 × 15\\) is a cube.",
        "remediation": "But \\(3\\,375\\) is odd, so it is not divisible by \\(4\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d17-D",
        "description": "Chose \\(50\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(25 × 2 = 50\\), adding a single \\(2\\).",
        "remediation": "Then \\(135 × 50 = 6\\,750\\) has one \\(2\\), so it is not a cube and not divisible by \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which line contains the first mistake? Working: find the smallest multiplier that makes \\(100\\) a cube divisible by \\(3\\). Line \\(1\\): \\(100 = 2 × 2 × 5 × 5\\). Line \\(2\\): \\(100 × 10 = 1\\,000 = 10^{3}\\). Line \\(3\\): \\(1\\,000\\) needs a factor \\(3\\), so multiply by \\(3\\) once more. Line \\(4\\): the multiplier is \\(10 × 3 = 30\\).",
    "options": [
      {
        "text": "Line \\(1\\) \\((100 = 2 × 2 × 5 × 5)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((100 = 2 × 2 × 5 × 5)\\). Checked the factorisation, and \\(2 × 2 × 5 × 5 = 100\\), so Line \\(1\\) is correct and the mistake comes later.",
        "misconceptionId": "G8-FACTORISE:d18-A"
      },
      {
        "text": "Line \\(4\\) (the multiplier is \\(10 × 3 = 30\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (the multiplier is \\(10 × 3 = 30\\)). Placed the mistake one line late. \\(10 × 3 = 30\\) follows correctly from Line \\(3\\), so the error is already in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d18-B"
      },
      {
        "text": "Line \\(2\\) \\((100 × 10 = 1\\,000 = 10^{3})\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((100 × 10 = 1\\,000 = 10^{3})\\). Doubted the cube step, but \\(100 × 10 = 1\\,000\\) and \\(10 × 10 × 10 = 1\\,000\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-ROOT:d18-C"
      },
      {
        "text": "Line \\(3\\) (\\(1\\,000\\) needs a factor \\(3\\), so multiply by \\(3\\) once more)",
        "correct": true,
        "feedback": "Correct. A cube needs the prime \\(3\\) three times, so multiply by \\(3 × 3 × 3 = 27\\), not by \\(3\\) once. The multiplier is \\(10 × 27 = 270\\), and \\(100 × 270 = 27\\,000 = 30 × 30 × 30\\)."
      }
    ],
    "backward": "8Ni.03 covers prime factors; making a cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-FACTORISE:d18-A",
        "description": "Chose Line \\(1\\) \\((100 = 2 × 2 × 5 × 5)\\)",
        "rootCause": "Factorisation Not Finished — Checked the factorisation, and \\(2 × 2 × 5 × 5 = 100\\), so Line \\(1\\) is correct and the mistake comes later.",
        "remediation": "Take out the highest common factor first, then check whether what is left factorises again."
      },
      {
        "misconceptionId": "G8-OTHER:d18-B",
        "description": "Chose Line \\(4\\) (the multiplier is \\(10 × 3 = 30\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Placed the mistake one line late.",
        "remediation": "\\(10 × 3 = 30\\) follows correctly from Line \\(3\\), so the error is already in Line \\(3\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d18-C",
        "description": "Chose Line \\(2\\) \\((100 × 10 = 1\\,000 = 10^{3})\\)",
        "rootCause": "Square and Cube Roots Confused — Doubted the cube step, but \\(100 × 10 = 1\\,000\\) and \\(10 × 10 × 10 = 1\\,000\\), so Line \\(2\\) is correct.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Find the smallest multiple of \\(3\\) to divide \\(4\\,536\\) by to leave a perfect square.",
    "options": [
      {
        "text": "\\(504\\)",
        "correct": false,
        "feedback": "Chose \\(504\\). Multiplied \\(14\\) by \\(6 × 6 = 36\\) to get a multiple of \\(3\\), \\(14 × 36 = 504\\). Then \\(4\\,536 ÷ 504 = 9 = 3 × 3\\) is a square, but \\(126\\) is a smaller multiple of \\(3\\) that works.",
        "misconceptionId": "G8-MULTIPLES:d19-A"
      },
      {
        "text": "\\(126\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 × 3 × 3 × 3 × 3 × 7 = 4\\,536\\). The single factors are one \\(2\\) and the \\(7\\), so a divisor leaving a square is \\(14\\) times a square. To be a multiple of \\(3\\) that square must be \\(3 × 3 = 9\\), so the divisor is \\(14 × 9 = 126\\), and \\(4\\,536 ÷ 126 = 36 = 6 × 6\\)."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Divided by the single factors, \\(2 × 7 = 14\\), and ignored the demand for a multiple of \\(3\\). \\(4\\,536 ÷ 14 = 324 = 18 × 18\\) is a square, but \\(14\\) is not a multiple of \\(3\\).",
        "misconceptionId": "G8-MULTIPLES:d19-C"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Multiplied \\(14\\) by \\(3\\) to make a multiple of \\(3\\), \\(14 × 3 = 42\\). Then \\(4\\,536 ÷ 42 = 108\\), which is not a square, since \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\).",
        "misconceptionId": "G8-MULTIPLES:d19-D"
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d19-A",
        "description": "Chose \\(504\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied \\(14\\) by \\(6 × 6 = 36\\) to get a multiple of \\(3\\), \\(14 × 36 = 504\\).",
        "remediation": "Then \\(4\\,536 ÷ 504 = 9 = 3 × 3\\) is a square, but \\(126\\) is a smaller multiple of \\(3\\) that works."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d19-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Divided by the single factors, \\(2 × 7 = 14\\), and ignored the demand for a multiple of \\(3\\).",
        "remediation": "\\(4\\,536 ÷ 14 = 324 = 18 × 18\\) is a square, but \\(14\\) is not a multiple of \\(3\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d19-D",
        "description": "Chose \\(42\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied \\(14\\) by \\(3\\) to make a multiple of \\(3\\), \\(14 × 3 = 42\\).",
        "remediation": "Then \\(4\\,536 ÷ 42 = 108\\), which is not a square, since \\(10 × 10 = 100\\) and \\(11 × 11 = 121\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "The number formed by writing \\(273\\) twice is divided by \\(91\\). Find the quotient.",
    "options": [
      {
        "text": "\\(3\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,000\\). Wrote the number as \\(1\\,000 × 273\\), which leaves out the second copy of \\(273\\), so \\(273 ÷ 91 = 3\\) and \\(3 × 1\\,000 = 3\\,000\\). The number is \\(1\\,001 × 273\\), and \\(1\\,001 ÷ 91 = 11\\) gives \\(11 × 273 = 3\\,003\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(819\\)",
        "correct": false,
        "feedback": "Chose \\(819\\). Multiplied \\(273\\) by itself instead of writing it twice, so \\(273 ÷ 91 = 3\\) and \\(3 × 273 = 819\\). The number is \\(1\\,001 × 273\\), and \\(1\\,001 ÷ 91 = 11\\) gives \\(11 × 273 = 3\\,003\\).",
        "misconceptionId": "G8-DOUBLE:d20-B"
      },
      {
        "text": "\\(3\\,003\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(273\\) twice gives \\(1\\,001 × 273\\). Since \\(1\\,001 = 7 × 11 × 13\\) and \\(91 = 7 × 13\\), \\(1\\,001 ÷ 91 = 11\\), so the quotient is \\(11 × 273 = 3\\,003\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Divided \\(1\\,001\\) by \\(91\\) to get \\(11\\) and stopped, leaving out the factor \\(273\\). The quotient is \\(11 × 273 = 3\\,003\\).",
        "misconceptionId": "G8-FACTORS:d20-D"
      }
    ],
    "backward": "8Ni.03 covers prime factors, from Stage 8; the number formed by writing a block twice as \\(1\\,001\\) × the block is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d20-A",
        "description": "Chose \\(3\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the number as \\(1\\,000 × 273\\), which leaves out the second copy of \\(273\\), so \\(273 ÷ 91 = 3\\) and \\(3 × 1\\,000 = 3\\,000\\).",
        "remediation": "The number is \\(1\\,001 × 273\\), and \\(1\\,001 ÷ 91 = 11\\) gives \\(11 × 273 = 3\\,003\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d20-B",
        "description": "Chose \\(819\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(273\\) by itself instead of writing it twice, so \\(273 ÷ 91 = 3\\) and \\(3 × 273 = 819\\).",
        "remediation": "The number is \\(1\\,001 × 273\\), and \\(1\\,001 ÷ 91 = 11\\) gives \\(11 × 273 = 3\\,003\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:d20-D",
        "description": "Chose \\(11\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Divided \\(1\\,001\\) by \\(91\\) to get \\(11\\) and stopped, leaving out the factor \\(273\\).",
        "remediation": "The quotient is \\(11 × 273 = 3\\,003\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "The cube \\(7^{3}\\) lies between two consecutive perfect squares. Which is the larger square?",
    "options": [
      {
        "text": "\\(324\\)",
        "correct": false,
        "feedback": "Chose \\(324\\). Found the squares around \\(343\\) as \\(18 × 18 = 324\\) and \\(19 × 19 = 361\\), but gave the smaller one, and the question asks for the larger.",
        "misconceptionId": "G8-ROOT:d21-A"
      },
      {
        "text": "\\(361\\)",
        "correct": true,
        "feedback": "Correct. \\(7^{3} = 343\\). \\(18 × 18 = 324\\) and \\(19 × 19 = 361\\), so \\(343\\) lies between \\(324\\) and \\(361\\) and the larger square is \\(361\\)."
      },
      {
        "text": "\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(49\\). Read \\(7^{3}\\) as \\(7 × 7 = 49\\), using index \\(2\\) instead of \\(3\\), but the cube is \\(7 × 7 × 7 = 343\\), far above \\(49\\).",
        "misconceptionId": "G8-INDEX:d21-C"
      },
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). Multiplied the base and the index, \\(7 × 3 = 21\\), and squared it to get \\(21 × 21 = 441\\), but \\(7^{3} = 7 × 7 × 7 = 343\\), which lies between \\(324\\) and \\(361\\).",
        "misconceptionId": "G8-INDEX:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d21-A",
        "description": "Chose \\(324\\)",
        "rootCause": "Square and Cube Roots Confused — Found the squares around \\(343\\) as \\(18 × 18 = 324\\) and \\(19 × 19 = 361\\), but gave the smaller one, and the question asks for the larger.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-INDEX:d21-C",
        "description": "Chose \\(49\\)",
        "rootCause": "Power Worked as Base Times Index — Read \\(7^{3}\\) as \\(7 × 7 = 49\\), using index \\(2\\) instead of \\(3\\), but the cube is \\(7 × 7 × 7 = 343\\), far above \\(49\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G8-INDEX:d21-D",
        "description": "Chose \\(441\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base and the index, \\(7 × 3 = 21\\), and squared it to get \\(21 × 21 = 441\\), but \\(7^{3} = 7 × 7 × 7 = 343\\), which lies between \\(324\\) and \\(361\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which of these is a perfect square that is divisible by \\(4\\) and by \\(11\\)?",
    "options": [
      {
        "text": "\\(1\\,936\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\,936 = 44^{2}\\) is a perfect square; its last two digits give \\(36 = 4 × 9\\), and its alternate digits give \\(6 + 9 = 15\\) and \\(3 + 1 = 4\\), with \\(15 − 4 = 11\\), so \\(4\\) and \\(11\\) both divide it."
      },
      {
        "text": "\\(2\\,816\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,816\\). Passed both divisibility tests and skipped the square check: \\(2\\,816 = 44 × 64\\), but \\(53^{2} = 2\\,809\\) and \\(54^{2} = 2\\,916\\), so it is not a perfect square.",
        "misconceptionId": "G8-ROOT:d22-B"
      },
      {
        "text": "\\(1\\,764\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,764\\). Matched a perfect square, \\(42^{2} = 1\\,764\\), and the test for \\(4\\) with \\(64 = 4 × 16\\), but never tested \\(11\\); the alternate digits give \\(4 + 7 = 11\\) and \\(6 + 1 = 7\\), and \\(11 − 7 = 4\\), not \\(0\\).",
        "misconceptionId": "G8-DIVRULE:d22-C"
      },
      {
        "text": "\\(3\\,025\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,025\\). Matched a perfect square that \\(11\\) divides, \\(55^{2} = 3\\,025\\) and \\(3\\,025 = 11 × 275\\), but skipped the test for \\(4\\); the last two digits \\(25\\) are not a multiple of \\(4\\) because \\(4 × 6 = 24\\).",
        "misconceptionId": "G8-DIVRULE:d22-D"
      }
    ],
    "backward": "7Ni.06 for recognising \\(1\\,936\\) as the square of \\(44\\); the compound test for \\(4\\) and \\(11\\) is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d22-B",
        "description": "Chose \\(2\\,816\\)",
        "rootCause": "Square and Cube Roots Confused — Passed both divisibility tests and skipped the square check: \\(2\\,816 = 44 × 64\\), but \\(53^{2} = 2\\,809\\) and \\(54^{2} = 2\\,916\\), so it is not a perfect square.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-DIVRULE:d22-C",
        "description": "Chose \\(1\\,764\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Matched a perfect square, \\(42^{2} = 1\\,764\\), and the test for \\(4\\) with \\(64 = 4 × 16\\), but never tested \\(11\\); the alternate digits give \\(4 + 7 = 11\\) and \\(6 + 1 = 7\\), and \\(11 − 7 = 4\\), not \\(0\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d22-D",
        "description": "Chose \\(3\\,025\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Matched a perfect square that \\(11\\) divides, \\(55^{2} = 3\\,025\\) and \\(3\\,025 = 11 × 275\\), but skipped the test for \\(4\\); the last two digits \\(25\\) are not a multiple of \\(4\\) because \\(4 × 6 = 24\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest divisor of \\(3\\,584\\) leaving a perfect square that is also a cube.",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Divided \\(3\\,584 ÷ 7 = 512\\), removing only the \\(7\\) to leave a cube. But \\(512 = 8 × 8 × 8\\) is not a square, since \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\).",
        "misconceptionId": "G8-ROOT:d23-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Divided \\(3\\,584 ÷ 14 = 256\\), removing \\(2 × 7\\) to leave a square. But \\(256 = 16 × 16\\) is not a cube, since \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\).",
        "misconceptionId": "G8-ROOT:d23-B"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\,584 = 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 7\\). A number that is both a square and a cube needs each prime in a multiple of six, so keep six 2s and divide out \\(2 × 2 × 2 × 7 = 56\\), leaving \\(64\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Divided \\(3\\,584 ÷ 8 = 448\\), removing the cube part \\(2 × 2 × 2\\) instead of the leftover. Then \\(448\\) still holds the \\(7\\), so it is neither a square nor a cube.",
        "misconceptionId": "G8-ROOT:d23-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation; leaving a cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d23-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(3\\,584 ÷ 7 = 512\\), removing only the \\(7\\) to leave a cube.",
        "remediation": "But \\(512 = 8 × 8 × 8\\) is not a square, since \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d23-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(3\\,584 ÷ 14 = 256\\), removing \\(2 × 7\\) to leave a square.",
        "remediation": "But \\(256 = 16 × 16\\) is not a cube, since \\(6 × 6 × 6 = 216\\) and \\(7 × 7 × 7 = 343\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d23-D",
        "description": "Chose \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(3\\,584 ÷ 8 = 448\\), removing the cube part \\(2 × 2 × 2\\) instead of the leftover.",
        "remediation": "Then \\(448\\) still holds the \\(7\\), so it is neither a square nor a cube."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Every square \\(n\\) divisible by \\(6\\) is divisible by \\(72\\). Which \\(n\\) disproves this?",
    "options": [
      {
        "text": "\\(n = 72\\)",
        "correct": false,
        "feedback": "Chose \\(n = 72\\). \\(72\\) is divisible by \\(72\\) but is not a perfect square, since \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\), so it does not test the claim.",
        "misconceptionId": "G8-ROOT:d24-A"
      },
      {
        "text": "\\(n = 100\\)",
        "correct": false,
        "feedback": "Chose \\(n = 100\\). \\(10 × 10 = 100\\) is a perfect square, but \\(6 × 16 = 96\\) and \\(6 × 17 = 102\\), so \\(100\\) is not divisible by \\(6\\) and fails the claim's own condition.",
        "misconceptionId": "G8-ROOT:d24-B"
      },
      {
        "text": "\\(n = 144\\)",
        "correct": false,
        "feedback": "Chose \\(n = 144\\). \\(12 × 12 = 144\\) and \\(144 ÷ 6 = 24\\), but \\(144 ÷ 72 = 2\\), so it fits the claim and cannot disprove it.",
        "misconceptionId": "G8-COUNTEREX:d24-C"
      },
      {
        "text": "\\(n = 36\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 6 = 36\\) is a perfect square, and \\(36 ÷ 6 = 6\\), so it is divisible by \\(6\\). But \\(36\\) is less than \\(72\\), so it is not divisible by \\(72\\), and the claim breaks."
      }
    ],
    "backward": "8Ni.06 covers squares of numbers; testing a claim by counterexample is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d24-A",
        "description": "Chose \\(n = 72\\)",
        "rootCause": "Square and Cube Roots Confused — \\(72\\) is divisible by \\(72\\) but is not a perfect square, since \\(8 × 8 = 64\\) and \\(9 × 9 = 81\\), so it does not test the claim.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d24-B",
        "description": "Chose \\(n = 100\\)",
        "rootCause": "Square and Cube Roots Confused — \\(10 × 10 = 100\\) is a perfect square, but \\(6 × 16 = 96\\) and \\(6 × 17 = 102\\), so \\(100\\) is not divisible by \\(6\\) and fails the claim's own condition.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-COUNTEREX:d24-C",
        "description": "Chose \\(n = 144\\)",
        "rootCause": "Claim Accepted Without Checking It — \\(12 × 12 = 144\\) and \\(144 ÷ 6 = 24\\), but \\(144 ÷ 72 = 2\\), so it fits the claim and cannot disprove it.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Find the smallest multiple of \\(4\\) dividing \\(32 × 15\\) to leave a perfect square.",
    "options": [
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). Divided by \\(30 × 2 × 2 × 2 = 240\\), using three extra 2s. Then \\(480 ÷ 240 = 2\\), which is not a square. Two extra 2s are enough: \\(30 × 2 × 2 = 120\\).",
        "misconceptionId": "G8-ROOT:r1-A"
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). Divided by \\(2 × 3 × 5 = 30\\) and ignored the demand for a multiple of \\(4\\). \\(480 ÷ 30 = 16 = 4 × 4\\) is a square, but \\(30\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G8-MULTIPLES:r1-B"
      },
      {
        "text": "\\(480\\)",
        "correct": false,
        "feedback": "Chose \\(480\\). Divided the number by itself, \\(480 ÷ 480 = 1\\). That leaves \\(1 × 1 = 1\\), a square, and \\(480\\) is a multiple of \\(4\\), but \\(120\\) is smaller and also works.",
        "misconceptionId": "G8-ROOT:r1-C"
      },
      {
        "text": "\\(120\\)",
        "correct": true,
        "feedback": "Correct. \\(32 = 2 × 2 × 2 × 2 × 2\\) and \\(15 = 3 × 5\\), so \\(32 × 15 = 480\\). The single factors are one \\(2\\), the \\(3\\) and the \\(5\\), giving \\(30\\), which is not a multiple of \\(4\\). A divisor leaving a square is \\(30\\) times a square, and it needs \\(4\\), so it is \\(30 × 2 × 2 = 120\\), and \\(480 ÷ 120 = 4 = 2 × 2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest divisor of \\(4\\,536\\) that is a multiple of \\(3\\) and leaves a perfect square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r1-A",
        "description": "Chose \\(240\\)",
        "rootCause": "Square and Cube Roots Confused — Divided by \\(30 × 2 × 2 × 2 = 240\\), using three extra 2s.",
        "remediation": "Then \\(480 ÷ 240 = 2\\), which is not a square. Two extra 2s are enough: \\(30 × 2 × 2 = 120\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r1-B",
        "description": "Chose \\(30\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Divided by \\(2 × 3 × 5 = 30\\) and ignored the demand for a multiple of \\(4\\).",
        "remediation": "\\(480 ÷ 30 = 16 = 4 × 4\\) is a square, but \\(30\\) is not a multiple of \\(4\\)."
      },
      {
        "misconceptionId": "G8-ROOT:r1-C",
        "description": "Chose \\(480\\)",
        "rootCause": "Square and Cube Roots Confused — Divided the number by itself, \\(480 ÷ 480 = 1\\).",
        "remediation": "That leaves \\(1 × 1 = 1\\), a square, and \\(480\\) is a multiple of \\(4\\), but \\(120\\) is smaller and also works."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Writing \\(195\\) twice gives \\(13\\) times which whole number?",
    "options": [
      {
        "text": "\\(15\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(15\\,000\\). Treated the number as \\(1\\,000 × 195\\), leaving out the second copy of \\(195\\). Dividing that by \\(13\\) gives \\(15 × 1\\,000 = 15\\,000\\), but the full number is \\(1\\,001 × 195\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-A"
      },
      {
        "text": "\\(15\\,015\\)",
        "correct": true,
        "feedback": "Correct. Writing \\(195\\) twice gives \\(1\\,001 × 195\\), and \\(195 ÷ 13 = 15\\), so the missing number is \\(1\\,001 × 15 = 15\\,015\\)."
      },
      {
        "text": "\\(1\\,515\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,515\\). Used \\(101 × 195\\), the multiplier for a two-digit block, so \\(15 × 101 = 1\\,515\\). A three-digit block written twice needs \\(1\\,001\\), not \\(101\\).",
        "misconceptionId": "G8-DOUBLE:r2-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Divided \\(195\\) by \\(13\\) to get \\(15\\) and stopped there, so the factor \\(1\\,001\\) never entered. The number is \\(1\\,001 × 195\\), so the answer is \\(1\\,001 × 15 = 15\\,015\\).",
        "misconceptionId": "G8-FACTORS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing the number made by writing a three-digit block twice by \\(91\\), using \\(1\\,001 = 7 × 11 × 13\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r2-A",
        "description": "Chose \\(15\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated the number as \\(1\\,000 × 195\\), leaving out the second copy of \\(195\\).",
        "remediation": "Dividing that by \\(13\\) gives \\(15 × 1\\,000 = 15\\,000\\), but the full number is \\(1\\,001 × 195\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:r2-C",
        "description": "Chose \\(1\\,515\\)",
        "rootCause": "Number Counted Twice or Left Out — Used \\(101 × 195\\), the multiplier for a two-digit block, so \\(15 × 101 = 1\\,515\\).",
        "remediation": "A three-digit block written twice needs \\(1\\,001\\), not \\(101\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:r2-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Divided \\(195\\) by \\(13\\) to get \\(15\\) and stopped there, so the factor \\(1\\,001\\) never entered.",
        "remediation": "The number is \\(1\\,001 × 195\\), so the answer is \\(1\\,001 × 15 = 15\\,015\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "A perfect cube lies between \\(22^{2}\\) and \\(23^{2}\\). What is its cube root?",
    "options": [
      {
        "text": "cube root \\(7\\)",
        "correct": false,
        "feedback": "Chose cube root \\(7\\). Cubed \\(7\\) to get \\(7 × 7 × 7 = 343\\), which is below \\(22^{2} = 484\\), so it does not lie between \\(484\\) and \\(529\\). The cube \\(512\\) does.",
        "misconceptionId": "G8-ORDER:r3-A"
      },
      {
        "text": "cube root \\(9\\)",
        "correct": false,
        "feedback": "Chose cube root \\(9\\). Cubed \\(9\\) to get \\(9 × 9 × 9 = 729\\), which is above \\(23^{2} = 529\\). The cube between \\(484\\) and \\(529\\) is \\(512\\).",
        "misconceptionId": "G8-ROOT:r3-B"
      },
      {
        "text": "cube root \\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\), and \\(8 × 8 × 8 = 512\\) lies between them, so the cube root is \\(8\\)."
      },
      {
        "text": "cube root \\(23\\)",
        "correct": false,
        "feedback": "Chose cube root \\(23\\). Gave the larger of the two bracket numbers as the cube root, but \\(23\\) is the root of the square \\(529\\). The cube is \\(8 × 8 × 8 = 512\\).",
        "misconceptionId": "G8-ROOT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for bracketing a number between the squares of two consecutive whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ORDER:r3-A",
        "description": "Chose cube root \\(7\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Cubed \\(7\\) to get \\(7 × 7 × 7 = 343\\), which is below \\(22^{2} = 484\\), so it does not lie between \\(484\\) and \\(529\\).",
        "remediation": "The cube \\(512\\) does."
      },
      {
        "misconceptionId": "G8-ROOT:r3-B",
        "description": "Chose cube root \\(9\\)",
        "rootCause": "Square and Cube Roots Confused — Cubed \\(9\\) to get \\(9 × 9 × 9 = 729\\), which is above \\(23^{2} = 529\\).",
        "remediation": "The cube between \\(484\\) and \\(529\\) is \\(512\\)."
      },
      {
        "misconceptionId": "G8-ROOT:r3-D",
        "description": "Chose cube root \\(23\\)",
        "rootCause": "Square and Cube Roots Confused — Gave the larger of the two bracket numbers as the cube root, but \\(23\\) is the root of the square \\(529\\).",
        "remediation": "The cube is \\(8 × 8 × 8 = 512\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A square divisible by \\(4\\) and \\(5\\) must be divisible by which largest option?",
    "options": [
      {
        "text": "\\(100\\)",
        "correct": true,
        "feedback": "Correct. A square divisible by \\(4\\) has an even root, and one divisible by \\(5\\) has a root divisible by \\(5\\), so the root is a multiple of \\(10\\) and the square is a multiple of \\(10 × 10 = 100\\); for example \\(20 × 20 = 400\\) and \\(30 × 30 = 900\\)."
      },
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). Multiplied the two divisors, \\(4 × 5 = 20\\), and stopped; \\(20\\) does divide every such square, but the root must be a multiple of \\(10\\), so \\(100\\) divides it too, and \\(100\\) is greater.",
        "misconceptionId": "G8-ROOT:r4-B"
      },
      {
        "text": "\\(400\\)",
        "correct": false,
        "feedback": "Chose \\(400\\). Squared the product of the divisors, \\(20 × 20 = 400\\); but \\(100\\) is a square divisible by \\(4\\) and by \\(5\\), and \\(400\\) does not divide \\(100\\).",
        "misconceptionId": "G8-ROOT:r4-C"
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). Took \\(100\\) and doubled it; but \\(100 = 10 × 10\\) is itself a square divisible by \\(4\\) and by \\(5\\), and \\(200\\) does not divide \\(100\\).",
        "misconceptionId": "G8-ROOT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a perfect square that passes the tests for both \\(4\\) and \\(11\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r4-B",
        "description": "Chose \\(20\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the two divisors, \\(4 × 5 = 20\\), and stopped; \\(20\\) does divide every such square, but the root must be a multiple of \\(10\\), so \\(100\\) divides it too, and \\(100\\) is greater.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r4-C",
        "description": "Chose \\(400\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the product of the divisors, \\(20 × 20 = 400\\); but \\(100\\) is a square divisible by \\(4\\) and by \\(5\\), and \\(400\\) does not divide \\(100\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r4-D",
        "description": "Chose \\(200\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(100\\) and doubled it; but \\(100 = 10 × 10\\) is itself a square divisible by \\(4\\) and by \\(5\\), and \\(200\\) does not divide \\(100\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the smallest divisor of \\(40 × 128\\) leaving a square that is also a cube.",
    "options": [
      {
        "text": "\\(80\\)",
        "correct": true,
        "feedback": "Correct. \\(40 = 2 × 2 × 2 × 5\\) and \\(128 = 2 × 2 × 2 × 2 × 2 × 2 × 2\\), so the product \\(5\\,120\\) has ten 2s and one \\(5\\). Keep six 2s, and divide out the other four 2s and the \\(5\\): \\(2 × 2 × 2 × 2 × 5 = 80\\), leaving \\(64\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Divided \\(5\\,120 ÷ 80 = 64\\) and gave the number left as the divisor. Dividing by \\(64\\) instead leaves \\(80\\), which is neither a square nor a cube.",
        "misconceptionId": "G8-ROOT:r5-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Divided \\(5\\,120 ÷ 10 = 512\\), removing \\(2 × 5\\) so that only a cube is left. But \\(512 = 8 × 8 × 8\\) is not a square, so the second condition fails.",
        "misconceptionId": "G8-ROOT:r5-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Divided \\(5\\,120 ÷ 16 = 320\\), removing only the four extra 2s and forgetting the \\(5\\). So \\(320\\) is neither a square nor a cube.",
        "misconceptionId": "G8-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for keeping whole groups of copies of each prime and dividing out the rest, here for a square that is also a cube.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r5-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(5\\,120 ÷ 80 = 64\\) and gave the number left as the divisor.",
        "remediation": "Dividing by \\(64\\) instead leaves \\(80\\), which is neither a square nor a cube."
      },
      {
        "misconceptionId": "G8-ROOT:r5-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Square and Cube Roots Confused — Divided \\(5\\,120 ÷ 10 = 512\\), removing \\(2 × 5\\) so that only a cube is left.",
        "remediation": "But \\(512 = 8 × 8 × 8\\) is not a square, so the second condition fails."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(5\\,120 ÷ 16 = 320\\), removing only the four extra 2s and forgetting the \\(5\\).",
        "remediation": "So \\(320\\) is neither a square nor a cube."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which of these claims about perfect squares is true?",
    "options": [
      {
        "text": "A square divisible by \\(4\\) is divisible by \\(8\\)",
        "correct": false,
        "feedback": "Chose A square divisible by \\(4\\) is divisible by \\(8\\). Accepted the claim because \\(64\\) fits it, but \\(36\\) is a square, \\(36 ÷ 4 = 9\\), and \\(8 × 4 = 32\\) and \\(8 × 5 = 40\\), so \\(36\\) is not divisible by \\(8\\).",
        "misconceptionId": "G8-ROOT:r6-A"
      },
      {
        "text": "A square divisible by \\(10\\) is divisible by \\(100\\)",
        "correct": true,
        "feedback": "Correct. If \\(10\\) divides a square, then \\(2\\) and \\(5\\) divide its root, so \\(10\\) divides the root. The square then holds \\(10 × 10 = 100\\), so \\(100\\) divides it. Check: \\(20 × 20 = 400 = 100 × 4\\)."
      },
      {
        "text": "A square divisible by \\(9\\) is divisible by \\(27\\)",
        "correct": false,
        "feedback": "Chose A square divisible by \\(9\\) is divisible by \\(27\\). Accepted the claim because \\(81\\) fits it, but \\(9\\) is a square, \\(9 ÷ 9 = 1\\), and \\(9\\) is smaller than \\(27\\), so \\(9\\) is not divisible by \\(27\\).",
        "misconceptionId": "G8-ROOT:r6-C"
      },
      {
        "text": "A square divisible by \\(5\\) is divisible by \\(50\\)",
        "correct": false,
        "feedback": "Chose A square divisible by \\(5\\) is divisible by \\(50\\). Accepted the claim because \\(100\\) fits it, but \\(25\\) is a square, \\(25 ÷ 5 = 5\\), and \\(25\\) is smaller than \\(50\\), so \\(25\\) is not divisible by \\(50\\).",
        "misconceptionId": "G8-ROOT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about squares and divisibility with a square that meets its condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r6-A",
        "description": "Chose A square divisible by \\(4\\) is divisible by \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Accepted the claim because \\(64\\) fits it, but \\(36\\) is a square, \\(36 ÷ 4 = 9\\), and \\(8 × 4 = 32\\) and \\(8 × 5 = 40\\), so \\(36\\) is not divisible by \\(8\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r6-C",
        "description": "Chose A square divisible by \\(9\\) is divisible by \\(27\\)",
        "rootCause": "Square and Cube Roots Confused — Accepted the claim because \\(81\\) fits it, but \\(9\\) is a square, \\(9 ÷ 9 = 1\\), and \\(9\\) is smaller than \\(27\\), so \\(9\\) is not divisible by \\(27\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r6-D",
        "description": "Chose A square divisible by \\(5\\) is divisible by \\(50\\)",
        "rootCause": "Square and Cube Roots Confused — Accepted the claim because \\(100\\) fits it, but \\(25\\) is a square, \\(25 ÷ 5 = 5\\), and \\(25\\) is smaller than \\(50\\), so \\(25\\) is not divisible by \\(50\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Layers of a pile hold \\(1\\), \\(3\\), \\(5\\) and so on tiles. Find the least number of layers above \\(40\\) with total divisible by \\(48\\).",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Took \\(n\\) as a multiple of \\(6 = 2 × 3\\), the primes of \\(48\\). But \\(42 × 42 = 1\\,764 = 48 × 36 + 36\\), so the total leaves remainder \\(36\\). The first that works is \\(48\\).",
        "misconceptionId": "G8-PRIME:r7-A"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Took \\(n\\) as a multiple of \\(4\\) and ignored the \\(3\\) in \\(48\\). But \\(44 × 44 = 1\\,936 = 48 × 40 + 16\\), so the total leaves remainder \\(16\\). The first that works is \\(48\\).",
        "misconceptionId": "G8-MULTIPLES:r7-B"
      },
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. The first \\(n\\) layers hold \\(n × n\\) tiles. For \\(n × n\\) to be a multiple of \\(48 = 2 × 2 × 2 × 2 × 3\\), \\(n\\) needs \\(2 × 2\\) and a \\(3\\), so \\(n\\) is a multiple of \\(12\\). The first above \\(40\\) is \\(48\\), since \\(48 × 48 = 2\\,304\\)."
      },
      {
        "text": "\\(2\\,304\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,304\\). Gave the total of \\(48\\) layers, \\(48 × 48 = 2\\,304\\), instead of the number of layers. The question asks for \\(n\\), which is \\(48\\).",
        "misconceptionId": "G8-WRONGOP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the first \\(n\\) odd numbers as \\(n × n\\) and testing the total for divisibility by \\(16\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r7-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Took \\(n\\) as a multiple of \\(6 = 2 × 3\\), the primes of \\(48\\).",
        "remediation": "But \\(42 × 42 = 1\\,764 = 48 × 36 + 36\\), so the total leaves remainder \\(36\\). The first that works is \\(48\\)."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r7-B",
        "description": "Chose \\(44\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Took \\(n\\) as a multiple of \\(4\\) and ignored the \\(3\\) in \\(48\\).",
        "remediation": "But \\(44 × 44 = 1\\,936 = 48 × 40 + 16\\), so the total leaves remainder \\(16\\). The first that works is \\(48\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r7-D",
        "description": "Chose \\(2\\,304\\)",
        "rootCause": "Wrong Operation Substituted — Gave the total of \\(48\\) layers, \\(48 × 48 = 2\\,304\\), instead of the number of layers.",
        "remediation": "The question asks for \\(n\\), which is \\(48\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which line contains the first mistake? Working: Line \\(1\\): The numbers are \\(a − 1\\), a and \\(a + 1\\), and they add to \\(63\\) Line \\(2\\): Their sum is \\(a − 1 + a + a + 1\\) Line \\(3\\): \\(a − 1 + a + a + 1 = 3a + 3\\) Line \\(4\\): \\(3a + 3 = 63\\), so \\(a = 20\\)",
    "options": [
      {
        "text": "Line \\(1\\) (The numbers are \\(a − 1\\), a and \\(a + 1\\), and they add to \\(63\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The numbers are \\(a − 1\\), a and \\(a + 1\\), and they add to \\(63\\)). Rejected the set-up because a sits in the middle rather than being the smallest number. But \\(a − 1\\), a and \\(a + 1\\) are three consecutive numbers, so line \\(1\\) is sound.",
        "misconceptionId": "G8-WRONGQ:r8-A"
      },
      {
        "text": "Line \\(2\\) (Their sum is \\(a − 1 + a + a + 1\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Their sum is \\(a − 1 + a + a + 1\\)). Placed the mistake one line early, reading the sum as missing a term. Line \\(2\\) lists exactly the three numbers, each once; the error comes when they are collected in line \\(3\\).",
        "misconceptionId": "G8-NEGATIVE:r8-B"
      },
      {
        "text": "Line \\(4\\) (\\(3a + 3 = 63\\), so \\(a = 20\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(3a + 3 = 63\\), so \\(a = 20\\)). Expected \\(a = 63 ÷ 3 = 21\\) and so called \\(a = 20\\) an arithmetic slip. But \\(3a + 3 = 63\\) gives \\(3a = 60\\) and \\(a = 20\\), which is right for that equation; the fault is in line \\(3\\).",
        "misconceptionId": "G8-ARITH:r8-C"
      },
      {
        "text": "Line \\(3\\) \\((a − 1 + a + a + 1 = 3a + 3)\\)",
        "correct": true,
        "feedback": "Correct. In line \\(3\\) the subtracted \\(1\\) and the added \\(1\\) cancel, so \\(a − 1 + a + a + 1 = 3a\\), not \\(3a + 3\\). Then \\(3a = 63\\) gives \\(a = 63 ÷ 3 = 21\\), and the numbers are \\(20\\), \\(21\\) and \\(22\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked collection of like terms for a number plus its reverse.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:r8-A",
        "description": "Chose Line \\(1\\) (The numbers are \\(a − 1\\), a and \\(a + 1\\), and they add to \\(63\\))",
        "rootCause": "Wrong Value Reported — Rejected the set-up because a sits in the middle rather than being the smallest number.",
        "remediation": "But \\(a − 1\\), a and \\(a + 1\\) are three consecutive numbers, so line \\(1\\) is sound."
      },
      {
        "misconceptionId": "G8-NEGATIVE:r8-B",
        "description": "Chose Line \\(2\\) (Their sum is \\(a − 1 + a + a + 1\\))",
        "rootCause": "Negative Number Error (Temperature) — Placed the mistake one line early, reading the sum as missing a term.",
        "remediation": "Line \\(2\\) lists exactly the three numbers, each once; the error comes when they are collected in line \\(3\\)."
      },
      {
        "misconceptionId": "G8-ARITH:r8-C",
        "description": "Chose Line \\(4\\) (\\(3a + 3 = 63\\), so \\(a = 20\\))",
        "rootCause": "Computation Error — Expected \\(a = 63 ÷ 3 = 21\\) and so called \\(a = 20\\) an arithmetic slip.",
        "remediation": "But \\(3a + 3 = 63\\) gives \\(3a = 60\\) and \\(a = 20\\), which is right for that equation; the fault is in line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Which line contains the first mistake? Line \\(1\\): \\(7\\,396\\) ends in \\(6\\), so its root ends in \\(4\\) or \\(6\\). Line \\(2\\): \\(7\\,396\\) has \\(4\\) digits, so its root has \\(3\\) digits. Line \\(3\\): So the root is a \\(3\\)-digit number ending in \\(4\\) or \\(6\\). Line \\(4\\): So the root lies between \\(100\\) and \\(999\\).",
    "options": [
      {
        "text": "Line \\(2\\) (\\(7\\,396\\) has \\(4\\) digits, so its root has \\(3\\) digits)",
        "correct": true,
        "feedback": "Correct. A \\(4\\)-digit square has a \\(2\\)-digit root, since \\(10 × 10 = 100\\) and \\(99 × 99 = 9\\,801\\) and \\(7\\,396\\) lies between them \\((86 × 86 = 7\\,396)\\). Line \\(2\\) says \\(3\\) digits, so Line \\(2\\) is the first mistake."
      },
      {
        "text": "Line \\(3\\) (So the root is a \\(3\\)-digit number ending in \\(4\\) or \\(6\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (So the root is a \\(3\\)-digit number ending in \\(4\\) or \\(6\\)). Read Line \\(3\\) as the error, but it only joins Line \\(1\\) to the \\(3\\) digits claimed in Line \\(2\\), so it follows correctly. The slip is one line earlier.",
        "misconceptionId": "G8-INCOMPLETE:r9-B"
      },
      {
        "text": "Line \\(1\\) (\\(7\\,396\\) ends in \\(6\\), so its root ends in \\(4\\) or \\(6\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(7\\,396\\) ends in \\(6\\), so its root ends in \\(4\\) or \\(6\\)). Squared the endings: \\(4 × 4 = 16\\) and \\(6 × 6 = 36\\) both end in \\(6\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-ROOT:r9-C"
      },
      {
        "text": "Line \\(4\\) (So the root lies between \\(100\\) and \\(999\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (So the root lies between \\(100\\) and \\(999\\)). Judged the last line, the biggest claim, as the error, but \\(100\\) to \\(999\\) are exactly the \\(3\\)-digit numbers, so Line \\(4\\) follows from Line \\(3\\).",
        "misconceptionId": "G8-COUNTEREX:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked chain about the digits of a square and its root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r9-B",
        "description": "Chose Line \\(3\\) (So the root is a \\(3\\)-digit number ending in \\(4\\) or \\(6\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read Line \\(3\\) as the error, but it only joins Line \\(1\\) to the \\(3\\) digits claimed in Line \\(2\\), so it follows correctly.",
        "remediation": "The slip is one line earlier."
      },
      {
        "misconceptionId": "G8-ROOT:r9-C",
        "description": "Chose Line \\(1\\) (\\(7\\,396\\) ends in \\(6\\), so its root ends in \\(4\\) or \\(6\\))",
        "rootCause": "Square and Cube Roots Confused — Squared the endings: \\(4 × 4 = 16\\) and \\(6 × 6 = 36\\) both end in \\(6\\), so Line \\(1\\) is correct.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-COUNTEREX:r9-D",
        "description": "Chose Line \\(4\\) (So the root lies between \\(100\\) and \\(999\\))",
        "rootCause": "Claim Accepted Without Checking It — Judged the last line, the biggest claim, as the error, but \\(100\\) to \\(999\\) are exactly the \\(3\\)-digit numbers, so Line \\(4\\) follows from Line \\(3\\).",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A perfect square \\(2\\),☐\\(16\\) is divisible by \\(3\\). Which digit is ☐?",
    "options": [
      {
        "text": "the digit \\(3\\)",
        "correct": false,
        "feedback": "Chose the digit \\(3\\). Wrote the divisor in the box; \\(2\\,316\\) passes the test for \\(3\\), with digit sum \\(2 + 3 + 1 + 6 = 12\\), but fails as a square, since it lies between \\(48^{2} = 2\\,304\\) and \\(49^{2} = 2\\,401\\).",
        "misconceptionId": "G8-DIVRULE:r10-A"
      },
      {
        "text": "the digit \\(1\\)",
        "correct": false,
        "feedback": "Chose the digit \\(1\\). Settled on the other perfect square of that pattern, \\(2\\,116 = 46^{2}\\), without testing it for \\(3\\); adding its digits, \\(2 + 1 + 1 + 6 = 10\\), shows that \\(3\\) does not divide it.",
        "misconceptionId": "G8-ROOT:r10-B"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. The digit sum \\(2 + 1 + 6 = 9\\) allows ☐ to be \\(0\\), \\(3\\), \\(6\\) or \\(9\\), giving \\(2\\,016\\), \\(2\\,316\\), \\(2\\,616\\) and \\(2\\,916\\); only \\(2\\,916 = 54^{2}\\) is a perfect square."
      },
      {
        "text": "the digit \\(6\\)",
        "correct": false,
        "feedback": "Chose the digit \\(6\\). Took the \\(6\\) from the root \\(46\\) of \\(2\\,116\\) and put it in the box; \\(2\\,616\\) has digit sum \\(2 + 6 + 1 + 6 = 15\\), a multiple of \\(3\\), but \\(51^{2} = 2\\,601\\) and \\(52^{2} = 2\\,704\\), so \\(2\\,616\\) is not a square.",
        "misconceptionId": "G8-DIVRULE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing digit that makes a number divisible by \\(3\\) and a perfect square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:r10-A",
        "description": "Chose the digit \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Wrote the divisor in the box; \\(2\\,316\\) passes the test for \\(3\\), with digit sum \\(2 + 3 + 1 + 6 = 12\\), but fails as a square, since it lies between \\(48^{2} = 2\\,304\\) and \\(49^{2} = 2\\,401\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-ROOT:r10-B",
        "description": "Chose the digit \\(1\\)",
        "rootCause": "Square and Cube Roots Confused — Settled on the other perfect square of that pattern, \\(2\\,116 = 46^{2}\\), without testing it for \\(3\\); adding its digits, \\(2 + 1 + 1 + 6 = 10\\), shows that \\(3\\) does not divide it.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-DIVRULE:r10-D",
        "description": "Chose the digit \\(6\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the \\(6\\) from the root \\(46\\) of \\(2\\,116\\) and put it in the box; \\(2\\,616\\) has digit sum \\(2 + 6 + 1 + 6 = 15\\), a multiple of \\(3\\), but \\(51^{2} = 2\\,601\\) and \\(52^{2} = 2\\,704\\), so \\(2\\,616\\) is not a square.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which smallest whole number multiplies \\(361\\) into an even perfect cube?",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Completed the cube with \\(19\\), since \\(361 × 19 = 6\\,859 = 19 × 19 × 19\\), and never checked evenness. But \\(6\\,859\\) is odd, so it is not an even cube.",
        "misconceptionId": "G8-ROOT:r11-A"
      },
      {
        "text": "\\(152\\)",
        "correct": true,
        "feedback": "Correct. \\(361 = 19 × 19\\), so the 19s need one more, and an even cube needs three 2s: \\(19 × 2 × 2 × 2 = 152\\), and \\(361 × 152 = 54\\,872 = 38 × 38 × 38\\)."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Multiplied by \\(2 × 2 × 2 = 8\\) to make the cube even, and left the 19s alone. Then \\(361 × 8 = 2\\,888\\) still has only two 19s, so it is not a cube.",
        "misconceptionId": "G8-ROOT:r11-C"
      },
      {
        "text": "\\(722\\)",
        "correct": false,
        "feedback": "Chose \\(722\\). Multiplied \\(2 × 19 × 19 = 722\\), using the \\(2\\) once and squaring the \\(19\\), which swaps what each factor needs. The product has one \\(2\\) and four 19s, not groups of three.",
        "misconceptionId": "G8-FACTORS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest multiplier that makes a perfect cube while the product must also be even.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r11-A",
        "description": "Chose \\(19\\)",
        "rootCause": "Square and Cube Roots Confused — Completed the cube with \\(19\\), since \\(361 × 19 = 6\\,859 = 19 × 19 × 19\\), and never checked evenness.",
        "remediation": "But \\(6\\,859\\) is odd, so it is not an even cube."
      },
      {
        "misconceptionId": "G8-ROOT:r11-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(2 × 2 × 2 = 8\\) to make the cube even, and left the 19s alone.",
        "remediation": "Then \\(361 × 8 = 2\\,888\\) still has only two 19s, so it is not a cube."
      },
      {
        "misconceptionId": "G8-FACTORS:r11-D",
        "description": "Chose \\(722\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(2 × 19 × 19 = 722\\), using the \\(2\\) once and squaring the \\(19\\), which swaps what each factor needs.",
        "remediation": "The product has one \\(2\\) and four 19s, not groups of three."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which line contains the first mistake? Working: find the smallest multiplier that makes \\(200\\) a square divisible by \\(7\\). Line \\(1\\): \\(200 = 2 × 2 × 2 × 5 × 5\\). Line \\(2\\): \\(200 × 2 = 400 = 20^{2}\\). Line \\(3\\): \\(400\\) needs \\(7 × 7\\) as well, so multiply \\(400\\) by \\(49\\). Line \\(4\\): the multiplier is \\(2 + 49 = 51\\).",
    "options": [
      {
        "text": "Line \\(3\\) (\\(400\\) needs \\(7 × 7\\) as well, so multiply \\(400\\) by \\(49\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (\\(400\\) needs \\(7 × 7\\) as well, so multiply \\(400\\) by \\(49\\)). Placed the mistake one line early. A square divisible by \\(7\\) must hold \\(7 × 7\\), so multiplying \\(400\\) by \\(49\\) is correct and the error is later.",
        "misconceptionId": "G8-ROOT:r12-A"
      },
      {
        "text": "Line \\(1\\) \\((200 = 2 × 2 × 2 × 5 × 5)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((200 = 2 × 2 × 2 × 5 × 5)\\). Saw three 2s, an odd count, and blamed the factorisation. But \\(2 × 2 × 2 × 5 × 5 = 200\\) is correct, and the odd count is exactly why a multiplier is needed.",
        "misconceptionId": "G8-PARITY:r12-B"
      },
      {
        "text": "Line \\(2\\) \\((200 × 2 = 400 = 20^{2})\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((200 × 2 = 400 = 20^{2})\\). Expected \\(2 × 2 = 4\\) to be needed to pair the 2s, but \\(200 × 2 = 400\\) and \\(20 × 20 = 400\\) is already a square, while \\(200 × 4 = 800\\) is not.",
        "misconceptionId": "G8-ROOT:r12-C"
      },
      {
        "text": "Line \\(4\\) (the multiplier is \\(2 + 49 = 51\\))",
        "correct": true,
        "feedback": "Correct. The two multipliers combine by multiplying, not adding: \\(2 × 49 = 98\\), and \\(200 × 98 = 19\\,600 = 140 × 140\\). Adding gives \\(51\\), and \\(200 × 51 = 10\\,200\\) is not a square."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked chain for the smallest multiplier that makes a cube divisible by a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r12-A",
        "description": "Chose Line \\(3\\) (\\(400\\) needs \\(7 × 7\\) as well, so multiply \\(400\\) by \\(49\\))",
        "rootCause": "Square and Cube Roots Confused — Placed the mistake one line early.",
        "remediation": "A square divisible by \\(7\\) must hold \\(7 × 7\\), so multiplying \\(400\\) by \\(49\\) is correct and the error is later."
      },
      {
        "misconceptionId": "G8-PARITY:r12-B",
        "description": "Chose Line \\(1\\) \\((200 = 2 × 2 × 2 × 5 × 5)\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Saw three 2s, an odd count, and blamed the factorisation.",
        "remediation": "But \\(2 × 2 × 2 × 5 × 5 = 200\\) is correct, and the odd count is exactly why a multiplier is needed."
      },
      {
        "misconceptionId": "G8-ROOT:r12-C",
        "description": "Chose Line \\(2\\) \\((200 × 2 = 400 = 20^{2})\\)",
        "rootCause": "Square and Cube Roots Confused — Expected \\(2 × 2 = 4\\) to be needed to pair the 2s, but \\(200 × 2 = 400\\) and \\(20 × 20 = 400\\) is already a square, while \\(200 × 4 = 800\\) is not.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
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
  title: "Number Theory — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Square numbers, square roots, cubes and cube roots, numbers in general form, divisibility by reasoning, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including finding the first mistake in a worked solution; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
