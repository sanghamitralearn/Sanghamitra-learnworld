// Number Theory — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch01-squares-cubes-general-form-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch16NumberTheoryL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-16-number-theory";
const CHAPTER_NAME = "Number Theory";
const LEVEL = 1;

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
    "question": "Work out \\(18 × 18\\).",
    "options": [
      {
        "text": "\\(144\\)",
        "correct": false,
        "feedback": "Chose \\(144\\). Found only \\(18 × 8 = 144\\) and left out the \\(18 × 10 = 180\\) part. Together \\(180 + 144 = 324\\).",
        "misconceptionId": "G8-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added \\(18 + 18 = 36\\) instead of multiplying \\(18\\) by itself. The product is \\(18 × 18 = 324\\).",
        "misconceptionId": "G8-OPSWAP:w1-B"
      },
      {
        "text": "\\(324\\)",
        "correct": true,
        "feedback": "Correct. \\(18 × 10 = 180\\) and \\(18 × 8 = 144\\), so \\(180 + 144 = 324\\)."
      },
      {
        "text": "\\(164\\)",
        "correct": false,
        "feedback": "Chose \\(164\\). Squared the two digits separately, \\(1 × 1 = 1\\) and \\(8 × 8 = 64\\), and wrote them side by side. The product is \\(18 × 18 = 324\\).",
        "misconceptionId": "G8-ROOT:w1-D"
      }
    ],
    "retryHint": "Split \\(18\\) into \\(10\\) and \\(8\\), multiply \\(18\\) by each part, then add the two answers.",
    "backward": "Squares of numbers, from Stage 8, 8Ni.06.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:w1-A",
        "description": "Chose \\(144\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only \\(18 × 8 = 144\\) and left out the \\(18 × 10 = 180\\) part.",
        "remediation": "Together \\(180 + 144 = 324\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:w1-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(18 + 18 = 36\\) instead of multiplying \\(18\\) by itself.",
        "remediation": "The product is \\(18 × 18 = 324\\)."
      },
      {
        "misconceptionId": "G8-ROOT:w1-D",
        "description": "Chose \\(164\\)",
        "rootCause": "Square and Cube Roots Confused — Squared the two digits separately, \\(1 × 1 = 1\\) and \\(8 × 8 = 64\\), and wrote them side by side.",
        "remediation": "The product is \\(18 × 18 = 324\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which number has \\(5\\) tens and \\(7\\) units?",
    "options": [
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Wrote the \\(7\\) in the tens place and the \\(5\\) in the units place, so the digits are the wrong way round. The \\(5\\) is the tens digit: \\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\).",
        "misconceptionId": "G8-ROUND:w2-A"
      },
      {
        "text": "\\(57\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) tens is \\(5 × 10 = 50\\), and adding the \\(7\\) units gives \\(50 + 7 = 57\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Multiplied the two digits, \\(5 × 7 = 35\\), instead of giving the \\(5\\) its value as tens. \\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\).",
        "misconceptionId": "G8-WRONGOP:w2-C"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the two digits, \\(5 + 7 = 12\\), which ignores that the \\(5\\) stands for tens. \\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\).",
        "misconceptionId": "G8-PLACEVALUE:w2-D"
      }
    ],
    "retryHint": "Work out what \\(5\\) tens is worth on its own, then put the units with it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:w2-A",
        "description": "Chose \\(75\\)",
        "rootCause": "Rounding or Significant Figures Error — Wrote the \\(7\\) in the tens place and the \\(5\\) in the units place, so the digits are the wrong way round.",
        "remediation": "The \\(5\\) is the tens digit: \\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w2-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two digits, \\(5 × 7 = 35\\), instead of giving the \\(5\\) its value as tens.",
        "remediation": "\\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:w2-D",
        "description": "Chose \\(12\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added the two digits, \\(5 + 7 = 12\\), which ignores that the \\(5\\) stands for tens.",
        "remediation": "\\(5\\) tens is \\(50\\), and \\(50 + 7 = 57\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Which of these writes \\(784\\) as a product of primes?",
    "options": [
      {
        "text": "\\(2 × 2 × 2 × 2 × 7 × 7\\)",
        "correct": true,
        "feedback": "Correct. \\(784 ÷ 2 = 392\\), \\(392 ÷ 2 = 196\\), \\(196 ÷ 2 = 98\\), \\(98 ÷ 2 = 49\\) and \\(49 = 7 × 7\\), so \\(784 = 2 × 2 × 2 × 2 × 7 × 7\\)."
      },
      {
        "text": "\\(4 × 4 × 7 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(4 × 4 × 7 × 7\\). Stopped splitting while \\(4\\) was still a factor, and \\(4\\) is not prime, although \\(4 × 4 × 7 × 7 = 784\\). Split each \\(4\\) as \\(2 × 2\\) to reach primes only.",
        "misconceptionId": "G8-PRIME:w3-B"
      },
      {
        "text": "\\(2 × 2 × 2 × 7 × 7\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 2 × 7 × 7\\). Wrote only three 2s, but \\(2 × 2 × 2 × 7 × 7 = 392\\), not \\(784\\), so a fourth \\(2\\) is needed.",
        "misconceptionId": "G8-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(8 × 98\\)",
        "correct": false,
        "feedback": "Chose \\(8 × 98\\). Split \\(784\\) just once as \\(8 × 98 = 784\\), but neither \\(8\\) nor \\(98\\) is prime, so the splitting must go on until every factor is prime.",
        "misconceptionId": "G8-PRIME:w3-D"
      }
    ],
    "retryHint": "Divide by \\(2\\) while you can, then try \\(3\\), \\(5\\) and \\(7\\), until every factor left is prime.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:w3-B",
        "description": "Chose \\(4 × 4 × 7 × 7\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Stopped splitting while \\(4\\) was still a factor, and \\(4\\) is not prime, although \\(4 × 4 × 7 × 7 = 784\\).",
        "remediation": "Split each \\(4\\) as \\(2 × 2\\) to reach primes only."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w3-C",
        "description": "Chose \\(2 × 2 × 2 × 7 × 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote only three 2s, but \\(2 × 2 × 2 × 7 × 7 = 392\\), not \\(784\\), so a fourth \\(2\\) is needed.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-PRIME:w3-D",
        "description": "Chose \\(8 × 98\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Split \\(784\\) just once as \\(8 × 98 = 784\\), but neither \\(8\\) nor \\(98\\) is prime, so the splitting must go on until every factor is prime.",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which digit is in the ones place of \\(8\\,092\\)?",
    "options": [
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Read the tens place instead of the ones place; the ones digit is the last one, and the \\(9\\) sits just before it.",
        "misconceptionId": "G8-PLACEVALUE:w4-A"
      },
      {
        "text": "the digit \\(8\\)",
        "correct": false,
        "feedback": "Chose the digit \\(8\\). Read the first digit of the numeral, which is the thousands place, instead of the last digit, which is the ones place.",
        "misconceptionId": "G8-DIVRULE:w4-B"
      },
      {
        "text": "the digit \\(0\\)",
        "correct": false,
        "feedback": "Chose the digit \\(0\\). Read the hundreds place; counting from the right the places are ones, tens, hundreds, and the \\(0\\) is in the hundreds.",
        "misconceptionId": "G8-PLACEVALUE:w4-C"
      },
      {
        "text": "the digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. The ones place is the last digit of the numeral, and \\(8\\,092 = 8\\,090 + 2\\), so the digit is \\(2\\)."
      }
    ],
    "retryHint": "Name the places from the right-hand end of the numeral: ones, tens, hundreds, thousands.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:w4-A",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Place Value Confused (Digit Value) — Read the tens place instead of the ones place; the ones digit is the last one, and the \\(9\\) sits just before it.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      },
      {
        "misconceptionId": "G8-DIVRULE:w4-B",
        "description": "Chose the digit \\(8\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Read the first digit of the numeral, which is the thousands place, instead of the last digit, which is the ones place.",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:w4-C",
        "description": "Chose the digit \\(0\\)",
        "rootCause": "Place Value Confused (Digit Value) — Read the hundreds place; counting from the right the places are ones, tens, hundreds, and the \\(0\\) is in the hundreds.",
        "remediation": "Name each digit's place (ones, tens, hundreds, thousands, lakhs); its value is the digit times that place, with a 0 in any empty place."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Work out \\(2 × 2 × 2 × 13\\).",
    "options": [
      {
        "text": "\\(208\\)",
        "correct": false,
        "feedback": "Chose \\(208\\). Multiplied four 2s, \\(2 × 2 × 2 × 2 = 16\\), and then \\(16 × 13 = 208\\), using one \\(2\\) too many. The sum has three 2s: \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\).",
        "misconceptionId": "G8-OTHER:w5-A"
      },
      {
        "text": "\\(104\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\)."
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Multiplied \\(2 × 2 × 13 = 52\\), dropping one of the three 2s. All three 2s are needed: \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\).",
        "misconceptionId": "G8-OTHER:w5-C"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added the numbers, \\(2 + 2 + 2 + 13 = 19\\), when the signs ask for multiplying. Multiplying gives \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\).",
        "misconceptionId": "G8-SIGN:w5-D"
      }
    ],
    "retryHint": "Multiply the first two numbers, then multiply the answer by each number that is left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:w5-A",
        "description": "Chose \\(208\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied four 2s, \\(2 × 2 × 2 × 2 = 16\\), and then \\(16 × 13 = 208\\), using one \\(2\\) too many.",
        "remediation": "The sum has three 2s: \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w5-C",
        "description": "Chose \\(52\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied \\(2 × 2 × 13 = 52\\), dropping one of the three 2s.",
        "remediation": "All three 2s are needed: \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\)."
      },
      {
        "misconceptionId": "G8-SIGN:w5-D",
        "description": "Chose \\(19\\)",
        "rootCause": "Sign Error (Negative Numbers) — Added the numbers, \\(2 + 2 + 2 + 13 = 19\\), when the signs ask for multiplying.",
        "remediation": "Multiplying gives \\(2 × 2 × 2 = 8\\), and \\(8 × 13 = 104\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the cube root of \\(4\\,913\\).",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Copied the last digit \\(3\\) of \\(4\\,913\\) into the root, but \\(13 × 13 × 13 = 2\\,197\\), which is not \\(4\\,913\\). The last digit of the root is \\(7\\), since \\(7 × 7 × 7 = 343\\).",
        "misconceptionId": "G8-DIVRULE:w6-A"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Took a square root instead of a cube root, since \\(70 × 70 = 4\\,900\\) is close to \\(4\\,913\\). A cube root needs three equal factors.",
        "misconceptionId": "G8-ROOT:w6-B"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(10 × 10 × 10 = 1\\,000\\) and \\(20 × 20 × 20 = 8\\,000\\), so the root is between \\(10\\) and \\(20\\), and it ends in \\(7\\): \\(17 × 17 × 17 = 4\\,913\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Stopped after finding only the last digit of the root, which is \\(7\\). The root lies between \\(10\\) and \\(20\\), so it is \\(17\\).",
        "misconceptionId": "G8-DIVRULE:w6-D"
      }
    ],
    "retryHint": "Test \\(10 × 10 × 10\\) and \\(20 × 20 × 20\\) to trap the root, then use the last digit.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:w6-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Copied the last digit \\(3\\) of \\(4\\,913\\) into the root, but \\(13 × 13 × 13 = 2\\,197\\), which is not \\(4\\,913\\).",
        "remediation": "The last digit of the root is \\(7\\), since \\(7 × 7 × 7 = 343\\)."
      },
      {
        "misconceptionId": "G8-ROOT:w6-B",
        "description": "Chose \\(70\\)",
        "rootCause": "Square and Cube Roots Confused — Took a square root instead of a cube root, since \\(70 × 70 = 4\\,900\\) is close to \\(4\\,913\\).",
        "remediation": "A cube root needs three equal factors."
      },
      {
        "misconceptionId": "G8-DIVRULE:w6-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Stopped after finding only the last digit of the root, which is \\(7\\).",
        "remediation": "The root lies between \\(10\\) and \\(20\\), so it is \\(17\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "How many whole numbers lie between \\(30\\) and \\(40\\)?",
    "options": [
      {
        "text": "\\(10\\) numbers",
        "correct": false,
        "feedback": "Chose \\(10\\) numbers. Subtracted \\(40 − 30 = 10\\), which counts the steps from \\(30\\) to \\(40\\), not the numbers strictly between them. Those are \\(31\\) to \\(39\\), nine numbers.",
        "misconceptionId": "G8-WRONGQ:w7-A"
      },
      {
        "text": "\\(11\\) numbers",
        "correct": false,
        "feedback": "Chose \\(11\\) numbers. Counted \\(30\\) and \\(40\\) as well as the nine numbers between them, \\(9 + 2 = 11\\). The two ends are not between themselves, so the count is nine.",
        "misconceptionId": "G8-ORDER:w7-B"
      },
      {
        "text": "\\(8\\) numbers",
        "correct": false,
        "feedback": "Chose \\(8\\) numbers. Began the count at \\(32\\) and missed \\(31\\), so one number was lost. The numbers are \\(31\\) to \\(39\\), nine numbers.",
        "misconceptionId": "G8-WORKBACK:w7-C"
      },
      {
        "text": "\\(9\\) numbers",
        "correct": true,
        "feedback": "Correct. The numbers \\(31\\), \\(32\\), \\(33\\), \\(34\\), \\(35\\), \\(36\\), \\(37\\), \\(38\\) and \\(39\\) are nine numbers."
      }
    ],
    "retryHint": "Write out the numbers that come after \\(30\\) and before \\(40\\), then count them.",
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:w7-A",
        "description": "Chose \\(10\\) numbers",
        "rootCause": "Wrong Value Reported — Subtracted \\(40 − 30 = 10\\), which counts the steps from \\(30\\) to \\(40\\), not the numbers strictly between them.",
        "remediation": "Those are \\(31\\) to \\(39\\), nine numbers."
      },
      {
        "misconceptionId": "G8-ORDER:w7-B",
        "description": "Chose \\(11\\) numbers",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Counted \\(30\\) and \\(40\\) as well as the nine numbers between them, \\(9 + 2 = 11\\).",
        "remediation": "The two ends are not between themselves, so the count is nine."
      },
      {
        "misconceptionId": "G8-WORKBACK:w7-C",
        "description": "Chose \\(8\\) numbers",
        "rootCause": "Inverse Operation Not Used When Working Back — Began the count at \\(32\\) and missed \\(31\\), so one number was lost.",
        "remediation": "The numbers are \\(31\\) to \\(39\\), nine numbers."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which number has \\(3\\) hundreds, \\(0\\) tens and \\(9\\) units?",
    "options": [
      {
        "text": "\\(309\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) hundreds is \\(3 × 100 = 300\\), \\(0\\) tens is \\(0\\) and \\(9\\) units is \\(9\\), so \\(300 + 0 + 9 = 309\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the three digits, \\(3 + 0 + 9 = 12\\), instead of giving each digit its place value. The hundreds are \\(300\\), and \\(300 + 0 + 9 = 309\\).",
        "misconceptionId": "G8-PLACEVALUE:w8-B"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Left out the empty tens column, so the \\(9\\) slid into the tens place. The \\(0\\) tens still holds a place: \\(3\\) hundreds is \\(300\\), and \\(300 + 0 + 9 = 309\\).",
        "misconceptionId": "G8-PLACEVALUE:w8-C"
      },
      {
        "text": "\\(390\\)",
        "correct": false,
        "feedback": "Chose \\(390\\). Put the \\(9\\) in the tens place and the \\(0\\) in the units place. The \\(9\\) units belong in the last column: \\(300 + 0 + 9 = 309\\).",
        "misconceptionId": "G8-PLACEVALUE:w8-D"
      }
    ],
    "retryHint": "Give each digit its own column, hundreds then tens then units, and keep the empty column filled with a zero.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:w8-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added the three digits, \\(3 + 0 + 9 = 12\\), instead of giving each digit its place value.",
        "remediation": "The hundreds are \\(300\\), and \\(300 + 0 + 9 = 309\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:w8-C",
        "description": "Chose \\(39\\)",
        "rootCause": "Place Value Confused (Digit Value) — Left out the empty tens column, so the \\(9\\) slid into the tens place.",
        "remediation": "The \\(0\\) tens still holds a place: \\(3\\) hundreds is \\(300\\), and \\(300 + 0 + 9 = 309\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:w8-D",
        "description": "Chose \\(390\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put the \\(9\\) in the tens place and the \\(0\\) in the units place.",
        "remediation": "The \\(9\\) units belong in the last column: \\(300 + 0 + 9 = 309\\)."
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
    "question": "Which of these numbers is a perfect square?",
    "options": [
      {
        "text": "\\(1\\,769\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,769\\). Looked only at the last digit \\(9\\), which a square can end in, and accepted it. But \\(42 × 42 = 1\\,764\\) and \\(43 × 43 = 1\\,849\\), so \\(1\\,769\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-A"
      },
      {
        "text": "\\(1\\,764\\)",
        "correct": true,
        "feedback": "Correct. \\(42 × 42 = 1\\,764\\), so \\(1\\,764\\) is a perfect square."
      },
      {
        "text": "\\(1\\,574\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,574\\). Looked only at the last digit \\(4\\), which a square can end in, and accepted it. But \\(39 × 39 = 1\\,521\\) and \\(40 × 40 = 1\\,600\\), so \\(1\\,574\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-C"
      },
      {
        "text": "\\(1\\,331\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,331\\). Looked only at the last digit \\(1\\), which a square can end in, and accepted it. But \\(36 × 36 = 1\\,296\\) and \\(37 × 37 = 1\\,369\\), so \\(1\\,331\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:d1-D"
      }
    ],
    "backward": "Squares and square roots of numbers, from Stage 8, 8Ni.06; four-digit squares are extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d1-A",
        "description": "Chose \\(1\\,769\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(9\\), which a square can end in, and accepted it.",
        "remediation": "But \\(42 × 42 = 1\\,764\\) and \\(43 × 43 = 1\\,849\\), so \\(1\\,769\\) falls between two squares."
      },
      {
        "misconceptionId": "G8-DIVRULE:d1-C",
        "description": "Chose \\(1\\,574\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(4\\), which a square can end in, and accepted it.",
        "remediation": "But \\(39 × 39 = 1\\,521\\) and \\(40 × 40 = 1\\,600\\), so \\(1\\,574\\) falls between two squares."
      },
      {
        "misconceptionId": "G8-DIVRULE:d1-D",
        "description": "Chose \\(1\\,331\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(1\\), which a square can end in, and accepted it.",
        "remediation": "But \\(36 × 36 = 1\\,296\\) and \\(37 × 37 = 1\\,369\\), so \\(1\\,331\\) falls between two squares."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Find the number \\(10a + b\\) when \\(a = 9\\) and \\(b = 3\\).",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Put b in the tens place and a in the units place, which reverses the digits. In \\(10a + b\\) the a is multiplied by \\(10\\): \\(10 × 9 + 3 = 93\\).",
        "misconceptionId": "G8-PLACEVALUE:d2-A"
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Multiplied the digit total by \\(10\\), \\(10 × 12 = 120\\), as though \\(10a + b\\) meant \\(10\\) times \\(a + b\\). Only a is multiplied: \\(10 × 9 + 3 = 93\\).",
        "misconceptionId": "G8-WRONGOP:d2-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added a and b, \\(9 + 3 = 12\\), instead of giving a its tens place value. Only a is multiplied by \\(10\\): \\(10 × 9 + 3 = 93\\).",
        "misconceptionId": "G8-PLACEVALUE:d2-C"
      },
      {
        "text": "\\(93\\)",
        "correct": true,
        "feedback": "Correct. \\(10a + b = 10 × 9 + 3 = 90 + 3 = 93\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:d2-A",
        "description": "Chose \\(39\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put b in the tens place and a in the units place, which reverses the digits.",
        "remediation": "In \\(10a + b\\) the a is multiplied by \\(10\\): \\(10 × 9 + 3 = 93\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-B",
        "description": "Chose \\(120\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the digit total by \\(10\\), \\(10 × 12 = 120\\), as though \\(10a + b\\) meant \\(10\\) times \\(a + b\\).",
        "remediation": "Only a is multiplied: \\(10 × 9 + 3 = 93\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:d2-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added a and b, \\(9 + 3 = 12\\), instead of giving a its tens place value.",
        "remediation": "Only a is multiplied by \\(10\\): \\(10 × 9 + 3 = 93\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Find \\(\\sqrt{3\\,025}\\) by prime factorisation.",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added one \\(5\\) and one \\(11\\) to get \\(5 + 11 = 16\\), but a root multiplies the factors it keeps. The right working is \\(5 × 11 = 55\\).",
        "misconceptionId": "G8-ROOT:d3-A"
      },
      {
        "text": "\\(275\\)",
        "correct": false,
        "feedback": "Chose \\(275\\). Multiplied \\(5 × 5 × 11 = 275\\), so both 5s were kept as a pair, but each pair gives only one factor. The right working is \\(5 × 11 = 55\\).",
        "misconceptionId": "G8-FACTORS:d3-B"
      },
      {
        "text": "\\(55\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\,025 ÷ 5 = 605\\), \\(605 ÷ 5 = 121\\) and \\(121 = 11 × 11\\), so \\(3\\,025 = 5 × 5 × 11 × 11\\). Keep one of each pair: \\(5 × 11 = 55\\), so \\(\\sqrt{3\\,025} = 55\\)."
      },
      {
        "text": "\\(605\\)",
        "correct": false,
        "feedback": "Chose \\(605\\). Divided once, \\(3\\,025 ÷ 5 = 605\\), and stopped there, but \\(605\\) is not the root. Keep dividing to \\(5 × 5 × 11 × 11\\), then \\(5 × 11 = 55\\).",
        "misconceptionId": "G8-ROOT:d3-D"
      }
    ],
    "backward": "8Ni.06 covers squares and square roots of numbers, from Stage 8; taking the root through prime factors is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d3-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Square and Cube Roots Confused — Added one \\(5\\) and one \\(11\\) to get \\(5 + 11 = 16\\), but a root multiplies the factors it keeps.",
        "remediation": "The right working is \\(5 × 11 = 55\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:d3-B",
        "description": "Chose \\(275\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(5 × 5 × 11 = 275\\), so both 5s were kept as a pair, but each pair gives only one factor.",
        "remediation": "The right working is \\(5 × 11 = 55\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d3-D",
        "description": "Chose \\(605\\)",
        "rootCause": "Square and Cube Roots Confused — Divided once, \\(3\\,025 ÷ 5 = 605\\), and stopped there, but \\(605\\) is not the root.",
        "remediation": "Keep dividing to \\(5 × 5 × 11 × 11\\), then \\(5 × 11 = 55\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which of these numbers is divisible by \\(4\\)?",
    "options": [
      {
        "text": "\\(3\\,652\\)",
        "correct": true,
        "feedback": "Correct. Only the last two digits decide, and \\(52 = 4 × 13\\), so \\(3\\,652\\) is divisible by \\(4\\); indeed \\(3\\,652 = 4 × 913\\)."
      },
      {
        "text": "\\(7\\,926\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,926\\). Added the digits, \\(7 + 9 + 2 + 6 = 24\\), a multiple of \\(4\\), and used the digit sum; that is not the test for \\(4\\), and the last two digits \\(26\\) are not a multiple of \\(4\\) because \\(4 × 6 = 24\\).",
        "misconceptionId": "G8-DIVRULE:d4-B"
      },
      {
        "text": "\\(4\\,813\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,813\\). Read the first two digits, \\(48 = 4 × 12\\), instead of the last two; the last two digits are \\(13\\), and \\(4 × 3 = 12\\), so \\(13\\) is not a multiple of \\(4\\).",
        "misconceptionId": "G8-DIVRULE:d4-C"
      },
      {
        "text": "\\(1\\,046\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,046\\). Called the number a multiple of \\(4\\) because it is even; the last two digits are \\(46\\), and \\(4 × 11 = 44\\), so \\(46\\) is \\(2\\) more than a multiple of \\(4\\).",
        "misconceptionId": "G8-DIVRULE:d4-D"
      }
    ],
    "backward": "7Ni.05, applying a test of divisibility to a number above \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d4-B",
        "description": "Chose \\(7\\,926\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(7 + 9 + 2 + 6 = 24\\), a multiple of \\(4\\), and used the digit sum; that is not the test for \\(4\\), and the last two digits \\(26\\) are not a multiple of \\(4\\) because \\(4 × 6 = 24\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-C",
        "description": "Chose \\(4\\,813\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Read the first two digits, \\(48 = 4 × 12\\), instead of the last two; the last two digits are \\(13\\), and \\(4 × 3 = 12\\), so \\(13\\) is not a multiple of \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d4-D",
        "description": "Chose \\(1\\,046\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Called the number a multiple of \\(4\\) because it is even; the last two digits are \\(46\\), and \\(4 × 11 = 44\\), so \\(46\\) is \\(2\\) more than a multiple of \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which of these numbers is a perfect cube?",
    "options": [
      {
        "text": "\\(4\\,356\\)",
        "correct": false,
        "feedback": "Chose \\(4\\,356\\). Multiplied \\(66 × 66 = 4\\,356\\), which uses two equal factors, so it is a square and not a cube. A cube needs three equal factors, and \\(16 × 16 × 16 = 4\\,096\\) and \\(17 × 17 × 17 = 4\\,913\\) miss it.",
        "misconceptionId": "G8-ROOT:d5-A"
      },
      {
        "text": "\\(21\\,951\\)",
        "correct": false,
        "feedback": "Chose \\(21\\,951\\). Added the digits \\(2 + 1 + 9 + 5 + 1 = 18\\) and took a multiple of \\(9\\) as the sign of a cube. A digit sum proves nothing about cubes, and \\(28 × 28 × 28 = 21\\,952\\) is one more than \\(21\\,951\\).",
        "misconceptionId": "G8-DIVRULE:d5-B"
      },
      {
        "text": "\\(7\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(7\\,000\\). Counted the three zeros and took them as the mark of a cube. But \\(7\\,000 = 7 × 1\\,000\\) and \\(7\\) is not a cube, and \\(19 × 19 × 19 = 6\\,859\\) and \\(20 × 20 × 20 = 8\\,000\\) sit either side.",
        "misconceptionId": "G8-ROOT:d5-C"
      },
      {
        "text": "\\(54\\,872\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 8 × 8 = 512\\) ends in \\(2\\), so a root ending in \\(8\\) fits, and \\(38 × 38 × 38 = 54\\,872\\)."
      }
    ],
    "backward": "8Ni.07, a cube number and its cube root; the last-digit test is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d5-A",
        "description": "Chose \\(4\\,356\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(66 × 66 = 4\\,356\\), which uses two equal factors, so it is a square and not a cube.",
        "remediation": "A cube needs three equal factors, and \\(16 × 16 × 16 = 4\\,096\\) and \\(17 × 17 × 17 = 4\\,913\\) miss it."
      },
      {
        "misconceptionId": "G8-DIVRULE:d5-B",
        "description": "Chose \\(21\\,951\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits \\(2 + 1 + 9 + 5 + 1 = 18\\) and took a multiple of \\(9\\) as the sign of a cube.",
        "remediation": "A digit sum proves nothing about cubes, and \\(28 × 28 × 28 = 21\\,952\\) is one more than \\(21\\,951\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d5-C",
        "description": "Chose \\(7\\,000\\)",
        "rootCause": "Square and Cube Roots Confused — Counted the three zeros and took them as the mark of a cube.",
        "remediation": "But \\(7\\,000 = 7 × 1\\,000\\) and \\(7\\) is not a cube, and \\(19 × 19 × 19 = 6\\,859\\) and \\(20 × 20 × 20 = 8\\,000\\) sit either side."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A perfect cube has square root \\(27\\). Find its cube root.",
    "options": [
      {
        "text": "cube root \\(3\\)",
        "correct": false,
        "feedback": "Chose cube root \\(3\\). Took the cube root of \\(27\\) itself instead of the cube root of the number. The number is \\(27 × 27 = 729\\), and \\(9 × 9 × 9 = 729\\).",
        "misconceptionId": "G8-ROOT:d6-A"
      },
      {
        "text": "cube root \\(9\\)",
        "correct": true,
        "feedback": "Correct. Square \\(27\\) to get the number: \\(27 × 27 = 729\\). Then \\(9 × 9 × 9 = 729\\), so the cube root is \\(9\\)."
      },
      {
        "text": "cube root \\(81\\)",
        "correct": false,
        "feedback": "Chose cube root \\(81\\). Multiplied \\(27\\) by \\(3\\) to get \\(81\\), as if a cube root were three times the square root. The number is \\(27 × 27 = 729\\), and \\(9 × 9 × 9 = 729\\).",
        "misconceptionId": "G8-ROOT:d6-C"
      },
      {
        "text": "cube root \\(729\\)",
        "correct": false,
        "feedback": "Chose cube root \\(729\\). Squared \\(27\\) to reach the number, \\(27 × 27 = 729\\), and stopped there, giving the number itself as its cube root. The cube root is \\(9\\), because \\(9 × 9 × 9 = 729\\).",
        "misconceptionId": "G8-ROOT:d6-D"
      }
    ],
    "backward": "8Ni.06 and 8Ni.07 cover squares, cubes and their roots; a number that is both a square and a cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d6-A",
        "description": "Chose cube root \\(3\\)",
        "rootCause": "Square and Cube Roots Confused — Took the cube root of \\(27\\) itself instead of the cube root of the number.",
        "remediation": "The number is \\(27 × 27 = 729\\), and \\(9 × 9 × 9 = 729\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d6-C",
        "description": "Chose cube root \\(81\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(27\\) by \\(3\\) to get \\(81\\), as if a cube root were three times the square root.",
        "remediation": "The number is \\(27 × 27 = 729\\), and \\(9 × 9 × 9 = 729\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d6-D",
        "description": "Chose cube root \\(729\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(27\\) to reach the number, \\(27 × 27 = 729\\), and stopped there, giving the number itself as its cube root.",
        "remediation": "The cube root is \\(9\\), because \\(9 × 9 × 9 = 729\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Find the sum of the first \\(12\\) odd numbers.",
    "options": [
      {
        "text": "\\(144\\)",
        "correct": true,
        "feedback": "Correct. The sum of the first \\(12\\) odd numbers is \\(12 × 12 = 144\\)."
      },
      {
        "text": "\\(156\\)",
        "correct": false,
        "feedback": "Chose \\(156\\). Multiplied \\(12\\) by the next number, \\(12 × 13 = 156\\). The sum of the first \\(12\\) odd numbers is \\(12 × 12 = 144\\).",
        "misconceptionId": "G8-SIGNRULE:d7-B"
      },
      {
        "text": "\\(143\\)",
        "correct": false,
        "feedback": "Chose \\(143\\). Worked out \\(12 × 12 = 144\\) and then took \\(1\\) off to get \\(143\\). The sum of the first \\(12\\) odd numbers is exactly \\(12 × 12 = 144\\), with nothing taken off.",
        "misconceptionId": "G8-SIGNRULE:d7-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Found the 12th odd number, \\(2 × 12 − 1 = 23\\), instead of the sum of all twelve. The sum is \\(12 × 12 = 144\\).",
        "misconceptionId": "G8-SIGNRULE:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-SIGNRULE:d7-B",
        "description": "Chose \\(156\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Multiplied \\(12\\) by the next number, \\(12 × 13 = 156\\).",
        "remediation": "The sum of the first \\(12\\) odd numbers is \\(12 × 12 = 144\\)."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d7-C",
        "description": "Chose \\(143\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Worked out \\(12 × 12 = 144\\) and then took \\(1\\) off to get \\(143\\).",
        "remediation": "The sum of the first \\(12\\) odd numbers is exactly \\(12 × 12 = 144\\), with nothing taken off."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d7-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Found the 12th odd number, \\(2 × 12 − 1 = 23\\), instead of the sum of all twelve.",
        "remediation": "The sum is \\(12 × 12 = 144\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Find \\(100a + 10b + c\\) when \\(a = 6\\), \\(b = 0\\), \\(c = 9\\).",
    "options": [
      {
        "text": "\\(690\\)",
        "correct": false,
        "feedback": "Chose \\(690\\). Put c in the tens place and b in the units place. The \\(c = 9\\) is the units digit: \\(100 × 6 + 10 × 0 + 9 = 609\\).",
        "misconceptionId": "G8-PLACEVALUE:d8-A"
      },
      {
        "text": "\\(69\\)",
        "correct": false,
        "feedback": "Chose \\(69\\). Wrote a and c side by side and skipped b because it is \\(0\\), but the \\(0\\) holds the tens place. \\(100 × 6 + 10 × 0 + 9 = 609\\).",
        "misconceptionId": "G8-PLACEVALUE:d8-B"
      },
      {
        "text": "\\(609\\)",
        "correct": true,
        "feedback": "Correct. \\(100a + 10b + c = 100 × 6 + 10 × 0 + 9 = 600 + 0 + 9 = 609\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added the three digits, \\(6 + 0 + 9 = 15\\), instead of giving each digit its place value. \\(100 × 6 + 10 × 0 + 9 = 609\\).",
        "misconceptionId": "G8-PLACEVALUE:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PLACEVALUE:d8-A",
        "description": "Chose \\(690\\)",
        "rootCause": "Place Value Confused (Digit Value) — Put c in the tens place and b in the units place.",
        "remediation": "The \\(c = 9\\) is the units digit: \\(100 × 6 + 10 × 0 + 9 = 609\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:d8-B",
        "description": "Chose \\(69\\)",
        "rootCause": "Place Value Confused (Digit Value) — Wrote a and c side by side and skipped b because it is \\(0\\), but the \\(0\\) holds the tens place.",
        "remediation": "\\(100 × 6 + 10 × 0 + 9 = 609\\)."
      },
      {
        "misconceptionId": "G8-PLACEVALUE:d8-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Place Value Confused (Digit Value) — Added the three digits, \\(6 + 0 + 9 = 15\\), instead of giving each digit its place value.",
        "remediation": "\\(100 × 6 + 10 × 0 + 9 = 609\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Subtract \\(1\\), \\(3\\), \\(5\\), ... from \\(169\\) until \\(0\\). How many subtractions?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Stopped one subtraction early, after \\(12\\) subtractions, when \\(169 − 144 = 25\\) is still left. The 13th subtraction takes away that \\(25\\) and gives \\(0\\).",
        "misconceptionId": "G8-OTHER:d9-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Counted the final \\(0\\) as one more subtraction, but \\(13\\) subtractions already reach \\(0\\), and \\(14\\) would pass it.",
        "misconceptionId": "G8-COUNT:d9-B"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Each odd number removed uses up one root, and \\(13 × 13 = 169\\), so \\(\\sqrt{169} = 13\\). After \\(12\\) subtractions \\(169 − 144 = 25\\) is left, and the 13th subtraction of \\(25\\) gives \\(0\\), so \\(13\\) subtractions."
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Gave the last odd number used, which is \\(25\\), instead of how many numbers were subtracted. The \\(25\\) is the 13th odd number, so there were \\(13\\) subtractions.",
        "misconceptionId": "G8-SIGNRULE:d9-D"
      }
    ],
    "backward": "7Ni.06 covers squares as the inverse of their roots, from Stage 7; counting the odd-number subtractions is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:d9-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Stopped one subtraction early, after \\(12\\) subtractions, when \\(169 − 144 = 25\\) is still left.",
        "remediation": "The 13th subtraction takes away that \\(25\\) and gives \\(0\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d9-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Counting Off-By-One — Counted the final \\(0\\) as one more subtraction, but \\(13\\) subtractions already reach \\(0\\), and \\(14\\) would pass it.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G8-SIGNRULE:d9-D",
        "description": "Chose \\(25\\)",
        "rootCause": "Sign Rule for Products and Quotients Confused — Gave the last odd number used, which is \\(25\\), instead of how many numbers were subtracted.",
        "remediation": "The \\(25\\) is the 13th odd number, so there were \\(13\\) subtractions."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which digit replaces ☐ so that \\(2\\),☐\\(48\\) is divisible by \\(9\\)?",
    "options": [
      {
        "text": "the digit \\(1\\)",
        "correct": false,
        "feedback": "Chose the digit \\(1\\). Found a digit that makes the digit sum a multiple of \\(3\\), \\(2 + 1 + 4 + 8 = 15\\), and stopped; for \\(9\\) the sum must reach \\(18\\), and \\(14 + 4 = 18\\).",
        "misconceptionId": "G8-DIVRULE:d10-A"
      },
      {
        "text": "the digit \\(5\\)",
        "correct": false,
        "feedback": "Chose the digit \\(5\\). Took the remainder as the digit: \\(14 = 9 + 5\\), so \\(14\\) leaves \\(5\\), but the box must make up the rest, and \\(14 + 4 = 18\\).",
        "misconceptionId": "G8-REMAINDER:d10-B"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": false,
        "feedback": "Chose the digit \\(9\\). Put the divisor \\(9\\) in the box; \\(14 + 9 = 23\\), which is not a multiple of \\(9\\), so \\(2\\,948\\) fails.",
        "misconceptionId": "G8-MULTIPLES:d10-C"
      },
      {
        "text": "the digit \\(4\\)",
        "correct": true,
        "feedback": "Correct. The other digits give \\(2 + 4 + 8 = 14\\), and the next multiple of \\(9\\) is \\(18\\), so ☐ = \\(18 − 14 = 4\\); check \\(2\\,448 = 9 × 272\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d10-A",
        "description": "Chose the digit \\(1\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Found a digit that makes the digit sum a multiple of \\(3\\), \\(2 + 1 + 4 + 8 = 15\\), and stopped; for \\(9\\) the sum must reach \\(18\\), and \\(14 + 4 = 18\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-REMAINDER:d10-B",
        "description": "Chose the digit \\(5\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Took the remainder as the digit: \\(14 = 9 + 5\\), so \\(14\\) leaves \\(5\\), but the box must make up the rest, and \\(14 + 4 = 18\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-MULTIPLES:d10-C",
        "description": "Chose the digit \\(9\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Put the divisor \\(9\\) in the box; \\(14 + 9 = 23\\), which is not a multiple of \\(9\\), so \\(2\\,948\\) fails.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which cube equals \\(57 + 59 + 61 + 63 + 65 + 67 + 69 + 71\\)?",
    "options": [
      {
        "text": "\\(343\\)",
        "correct": false,
        "feedback": "Chose \\(343\\). Counted the gaps between \\(57\\) and \\(71\\), which is \\(7\\) steps of \\(2\\), instead of the \\(8\\) numbers, and cubed \\(7 × 7 × 7 = 343\\). The list holds \\(8\\) numbers, so the cube is of \\(8\\).",
        "misconceptionId": "G8-RULE:d11-A"
      },
      {
        "text": "\\(512\\)",
        "correct": true,
        "feedback": "Correct. The sum has \\(8\\) odd numbers, and \\(n\\) cubed is the sum of \\(n\\) consecutive odd numbers, so \\(8 × 8 × 8 = 512\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Multiplied the count \\(8 × 8 = 64\\), squaring it instead of cubing it. The cube needs one more factor of \\(8\\), and \\(64 × 8 = 512\\).",
        "misconceptionId": "G8-ROOT:d11-C"
      },
      {
        "text": "\\(568\\)",
        "correct": false,
        "feedback": "Chose \\(568\\). Multiplied \\(8 × 71 = 568\\), treating all \\(8\\) numbers as if each were the largest, \\(71\\). The numbers start at \\(57\\), so the pattern is used instead: \\(8 × 8 × 8 = 512\\).",
        "misconceptionId": "G8-WRONGOP:d11-D"
      }
    ],
    "backward": "8Ni.07, the cube of a number; the odd-number sum pattern is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RULE:d11-A",
        "description": "Chose \\(343\\)",
        "rootCause": "Sequence Rule Misread — Counted the gaps between \\(57\\) and \\(71\\), which is \\(7\\) steps of \\(2\\), instead of the \\(8\\) numbers, and cubed \\(7 × 7 × 7 = 343\\).",
        "remediation": "The list holds \\(8\\) numbers, so the cube is of \\(8\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d11-C",
        "description": "Chose \\(64\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied the count \\(8 × 8 = 64\\), squaring it instead of cubing it.",
        "remediation": "The cube needs one more factor of \\(8\\), and \\(64 × 8 = 512\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d11-D",
        "description": "Chose \\(568\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(8 × 71 = 568\\), treating all \\(8\\) numbers as if each were the largest, \\(71\\).",
        "remediation": "The numbers start at \\(57\\), so the pattern is used instead: \\(8 × 8 × 8 = 512\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the root of the smallest square above \\(4\\,900\\) divisible by \\(49\\).",
    "options": [
      {
        "text": "\\(77\\)",
        "correct": true,
        "feedback": "Correct. A square divisible by \\(49 = 7 × 7\\) has a root divisible by \\(7\\). \\(70\\) gives \\(4\\,900\\), which is not above \\(4\\,900\\), so the next multiple of \\(7\\) is \\(77\\): \\(77 × 77 = 5\\,929 = 49 × 121\\)."
      },
      {
        "text": "\\(71\\)",
        "correct": false,
        "feedback": "Chose \\(71\\). Found the smallest square above \\(4\\,900\\) and ignored divisibility by \\(49\\). \\(71 × 71 = 5\\,041\\), but \\(49 × 102 = 4\\,998\\) and \\(49 × 103 = 5\\,047\\), so \\(5\\,041\\) is not a multiple of \\(49\\).",
        "misconceptionId": "G8-ROOT:d12-B"
      },
      {
        "text": "\\(5\\,929\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,929\\). Gave the square itself instead of its root. \\(77 × 77 = 5\\,929\\), so the root is \\(77\\).",
        "misconceptionId": "G8-ROOT:d12-C"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Took \\(4\\,900\\) itself, but the square must be above \\(4\\,900\\), and \\(70 × 70 = 4\\,900\\) is not above it. The next root that works is \\(77\\).",
        "misconceptionId": "G8-ROOT:d12-D"
      }
    ],
    "backward": "8Ni.06 covers squares and square roots; a square with a divisibility condition is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d12-B",
        "description": "Chose \\(71\\)",
        "rootCause": "Square and Cube Roots Confused — Found the smallest square above \\(4\\,900\\) and ignored divisibility by \\(49\\).",
        "remediation": "\\(71 × 71 = 5\\,041\\), but \\(49 × 102 = 4\\,998\\) and \\(49 × 103 = 5\\,047\\), so \\(5\\,041\\) is not a multiple of \\(49\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d12-C",
        "description": "Chose \\(5\\,929\\)",
        "rootCause": "Square and Cube Roots Confused — Gave the square itself instead of its root.",
        "remediation": "\\(77 × 77 = 5\\,929\\), so the root is \\(77\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d12-D",
        "description": "Chose \\(70\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(4\\,900\\) itself, but the square must be above \\(4\\,900\\), and \\(70 × 70 = 4\\,900\\) is not above it.",
        "remediation": "The next root that works is \\(77\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "How many whole numbers lie between \\(18^{2}\\) and \\(19^{2}\\)?",
    "options": [
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Doubled the larger root, \\(2 × 19 = 38\\). The gap is worked from the smaller root, \\(2 × 18 = 36\\).",
        "misconceptionId": "G8-ROOT:d13-A"
      },
      {
        "text": "\\(37\\)",
        "correct": false,
        "feedback": "Chose \\(37\\). Subtracted \\(361 − 324 = 37\\) and kept it, but that difference counts \\(361\\) itself, which is not between. The count is \\(37 − 1 = 36\\).",
        "misconceptionId": "G8-ORDER:d13-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Used the root \\(18\\) as the count of numbers in the gap. The gap holds \\(2 × 18 = 36\\) numbers.",
        "misconceptionId": "G8-ROOT:d13-C"
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. \\(18 × 18 = 324\\) and \\(19 × 19 = 361\\). The numbers from \\(325\\) to \\(360\\) number \\(360 − 325 + 1 = 36\\)."
      }
    ],
    "backward": "Squares and square roots of numbers, from Stage 8, 8Ni.06; the count of numbers between two squares is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d13-A",
        "description": "Chose \\(38\\)",
        "rootCause": "Square and Cube Roots Confused — Doubled the larger root, \\(2 × 19 = 38\\).",
        "remediation": "The gap is worked from the smaller root, \\(2 × 18 = 36\\)."
      },
      {
        "misconceptionId": "G8-ORDER:d13-B",
        "description": "Chose \\(37\\)",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Subtracted \\(361 − 324 = 37\\) and kept it, but that difference counts \\(361\\) itself, which is not between.",
        "remediation": "The count is \\(37 − 1 = 36\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d13-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Square and Cube Roots Confused — Used the root \\(18\\) as the count of numbers in the gap.",
        "remediation": "The gap holds \\(2 × 18 = 36\\) numbers."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which statement is always true of a two-digit number plus its reverse?",
    "options": [
      {
        "text": "It is a multiple of \\(22\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(22\\). Doubled the \\(11\\) because two numbers are added together. Testing \\(12 + 21 = 33\\) shows \\(33\\) is not a multiple of \\(22\\), so only \\(11\\) always works.",
        "misconceptionId": "G8-MULTIPLES:d14-A"
      },
      {
        "text": "It is a multiple of \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(10a + b + 10b + a = 11a + 11b = 11(a + b)\\), so the sum is always a multiple of \\(11\\); \\(12 + 21 = 33 = 11 × 3\\) shows it."
      },
      {
        "text": "It is a multiple of \\(9\\)",
        "correct": false,
        "feedback": "Chose It is a multiple of \\(9\\). Applied the rule for the difference, which gives \\(9(a − b)\\), to the sum. Testing \\(12 + 21 = 33\\) shows \\(33\\) is not a multiple of \\(9\\), but it is \\(11 × 3\\).",
        "misconceptionId": "G8-RULE:d14-C"
      },
      {
        "text": "It is even",
        "correct": false,
        "feedback": "Chose It is even. Treated the reverse as equal to the number, so the sum looks like a doubled number. Testing \\(12 + 21 = 33\\) shows the sum can be odd, but it is always \\(11(a + b)\\).",
        "misconceptionId": "G8-PARITY:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTIPLES:d14-A",
        "description": "Chose It is a multiple of \\(22\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Doubled the \\(11\\) because two numbers are added together.",
        "remediation": "Testing \\(12 + 21 = 33\\) shows \\(33\\) is not a multiple of \\(22\\), so only \\(11\\) always works."
      },
      {
        "misconceptionId": "G8-RULE:d14-C",
        "description": "Chose It is a multiple of \\(9\\)",
        "rootCause": "Sequence Rule Misread — Applied the rule for the difference, which gives \\(9(a − b)\\), to the sum.",
        "remediation": "Testing \\(12 + 21 = 33\\) shows \\(33\\) is not a multiple of \\(9\\), but it is \\(11 × 3\\)."
      },
      {
        "misconceptionId": "G8-PARITY:d14-D",
        "description": "Chose It is even",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Treated the reverse as equal to the number, so the sum looks like a doubled number.",
        "remediation": "Testing \\(12 + 21 = 33\\) shows the sum can be odd, but it is always \\(11(a + b)\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "How many digits has the square root of a \\(5\\)-digit perfect square?",
    "options": [
      {
        "text": "\\(3\\) digits",
        "correct": true,
        "feedback": "Correct. The smallest \\(5\\)-digit square is \\(100 × 100 = 10\\,000\\) and the largest is \\(316 × 316 = 99\\,856\\), so a \\(5\\)-digit square has a \\(3\\)-digit root."
      },
      {
        "text": "\\(2\\) digits",
        "correct": false,
        "feedback": "Chose \\(2\\) digits. Halved \\(5\\) digits and rounded down to \\(2\\), but even the largest \\(2\\)-digit root gives only \\(99 × 99 = 9\\,801\\), a \\(4\\)-digit square.",
        "misconceptionId": "G8-ROOT:d15-B"
      },
      {
        "text": "\\(4\\) digits",
        "correct": false,
        "feedback": "Chose \\(4\\) digits. Took one digit off the \\(5\\) digits instead of halving, but \\(100 × 100 = 10\\,000\\) already has \\(5\\) digits, so a \\(3\\)-digit root is enough.",
        "misconceptionId": "G8-ROOT:d15-C"
      },
      {
        "text": "\\(5\\) digits",
        "correct": false,
        "feedback": "Chose \\(5\\) digits. Copied the digit count of the square, but a \\(3\\)-digit root such as \\(100\\) gives \\(100 × 100 = 10\\,000\\), which already has \\(5\\) digits.",
        "misconceptionId": "G8-ROOT:d15-D"
      }
    ],
    "backward": "7Ni.06 covers squares as the inverse of their roots, from Stage 7; linking the digits of a square to the digits of its root is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d15-B",
        "description": "Chose \\(2\\) digits",
        "rootCause": "Square and Cube Roots Confused — Halved \\(5\\) digits and rounded down to \\(2\\), but even the largest \\(2\\)-digit root gives only \\(99 × 99 = 9\\,801\\), a \\(4\\)-digit square.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d15-C",
        "description": "Chose \\(4\\) digits",
        "rootCause": "Square and Cube Roots Confused — Took one digit off the \\(5\\) digits instead of halving, but \\(100 × 100 = 10\\,000\\) already has \\(5\\) digits, so a \\(3\\)-digit root is enough.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:d15-D",
        "description": "Chose \\(5\\) digits",
        "rootCause": "Square and Cube Roots Confused — Copied the digit count of the square, but a \\(3\\)-digit root such as \\(100\\) gives \\(100 × 100 = 10\\,000\\), which already has \\(5\\) digits.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Find the remainder when \\(5\\,846\\) is divided by \\(9\\).",
    "options": [
      {
        "text": "remainder \\(23\\)",
        "correct": false,
        "feedback": "Chose remainder \\(23\\). Added the digits, \\(5 + 8 + 4 + 6 = 23\\), and gave the digit sum as the remainder without reducing it; \\(23 = 9 + 9 + 5\\), so the remainder is \\(5\\).",
        "misconceptionId": "G8-DIVRULE:d16-A"
      },
      {
        "text": "remainder \\(6\\)",
        "correct": false,
        "feedback": "Chose remainder \\(6\\). Took the last digit \\(6\\) as the remainder; \\(9 × 649 = 5\\,841\\) and \\(5\\,846 − 5\\,841 = 5\\), so the remainder is \\(5\\).",
        "misconceptionId": "G8-DIVRULE:d16-B"
      },
      {
        "text": "remainder \\(5\\)",
        "correct": true,
        "feedback": "Correct. The digit sum is \\(5 + 8 + 4 + 6 = 23\\), and \\(23 = 9 + 9 + 5\\), so \\(23\\) leaves remainder \\(5\\) and so does \\(5\\,846\\); check \\(5\\,846 = 9 × 649 + 5\\)."
      },
      {
        "text": "remainder \\(1\\)",
        "correct": false,
        "feedback": "Chose remainder \\(1\\). Divided only the last two digits, \\(46 = 45 + 1\\), and used what was left; the test for \\(9\\) uses all the digits, whose sum \\(23\\) leaves \\(5\\).",
        "misconceptionId": "G8-DIVRULE:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d16-A",
        "description": "Chose remainder \\(23\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(5 + 8 + 4 + 6 = 23\\), and gave the digit sum as the remainder without reducing it; \\(23 = 9 + 9 + 5\\), so the remainder is \\(5\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-B",
        "description": "Chose remainder \\(6\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Took the last digit \\(6\\) as the remainder; \\(9 × 649 = 5\\,841\\) and \\(5\\,846 − 5\\,841 = 5\\), so the remainder is \\(5\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:d16-D",
        "description": "Chose remainder \\(1\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Divided only the last two digits, \\(46 = 45 + 1\\), and used what was left; the test for \\(9\\) uses all the digits, whose sum \\(23\\) leaves \\(5\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "The cube \\(39\\,304\\) ends in \\(4\\). Find its cube root's last digit.",
    "options": [
      {
        "text": "root ends in \\(2\\)",
        "correct": false,
        "feedback": "Chose root ends in \\(2\\). Squared \\(2 × 2 = 4\\) and matched it to the \\(4\\), using the last-digit rule for squares. A cube works differently, since \\(2 × 2 × 2 = 8\\) gives a cube ending in \\(8\\).",
        "misconceptionId": "G8-ROOT:d17-A"
      },
      {
        "text": "root ends in \\(8\\)",
        "correct": false,
        "feedback": "Chose root ends in \\(8\\). Multiplied \\(8 × 8 = 64\\), which ends in \\(4\\), but that uses only two factors. With three factors, \\(8 × 8 × 8 = 512\\) ends in \\(2\\).",
        "misconceptionId": "G8-FACTORS:d17-B"
      },
      {
        "text": "root ends in \\(6\\)",
        "correct": false,
        "feedback": "Chose root ends in \\(6\\). Subtracted \\(10 − 4 = 6\\), swapping digits to \\(10\\) as happens for \\(3\\) and \\(7\\). That swap fails here, since \\(6 × 6 × 6 = 216\\) ends in \\(6\\), not \\(4\\).",
        "misconceptionId": "G8-SWAP:d17-C"
      },
      {
        "text": "root ends in \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 4 × 4 = 64\\) ends in \\(4\\), and no other digit cubed ends in \\(4\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d17-A",
        "description": "Chose root ends in \\(2\\)",
        "rootCause": "Square and Cube Roots Confused — Squared \\(2 × 2 = 4\\) and matched it to the \\(4\\), using the last-digit rule for squares.",
        "remediation": "A cube works differently, since \\(2 × 2 × 2 = 8\\) gives a cube ending in \\(8\\)."
      },
      {
        "misconceptionId": "G8-FACTORS:d17-B",
        "description": "Chose root ends in \\(8\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Multiplied \\(8 × 8 = 64\\), which ends in \\(4\\), but that uses only two factors.",
        "remediation": "With three factors, \\(8 × 8 × 8 = 512\\) ends in \\(2\\)."
      },
      {
        "misconceptionId": "G8-SWAP:d17-C",
        "description": "Chose root ends in \\(6\\)",
        "rootCause": "Values Swapped (Order Confused) — Subtracted \\(10 − 4 = 6\\), swapping digits to \\(10\\) as happens for \\(3\\) and \\(7\\).",
        "remediation": "That swap fails here, since \\(6 × 6 × 6 = 216\\) ends in \\(6\\), not \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the smallest multiplier that makes \\(36\\) a cube divisible by \\(8\\).",
    "options": [
      {
        "text": "multiplier \\(2\\)",
        "correct": false,
        "feedback": "Chose multiplier \\(2\\). Fixed only the prime \\(2\\): \\(36 × 2 = 72 = 2 × 2 × 2 × 3 × 3\\). The \\(3 × 3\\) still needs one more \\(3\\), so \\(72\\) is not a cube.",
        "misconceptionId": "G8-PRIME:d18-A"
      },
      {
        "text": "multiplier \\(3\\)",
        "correct": false,
        "feedback": "Chose multiplier \\(3\\). Fixed only the prime \\(3\\): \\(36 × 3 = 108 = 2 × 2 × 3 × 3 × 3\\). The \\(2 × 2\\) still needs one more \\(2\\), so \\(108\\) is not a cube.",
        "misconceptionId": "G8-PRIME:d18-B"
      },
      {
        "text": "multiplier \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(36 = 2 × 2 × 3 × 3\\), so each prime needs one more: \\(2 × 3 = 6\\). Then \\(36 × 6 = 216 = 6 × 6 × 6\\), and \\(216 ÷ 8 = 27\\), so it is divisible by \\(8\\)."
      },
      {
        "text": "multiplier \\(8\\)",
        "correct": false,
        "feedback": "Chose multiplier \\(8\\). Multiplied by \\(8\\) to force divisibility by \\(8\\) and skipped the cube: \\(36 × 8 = 288 = 2 × 2 × 2 × 2 × 2 × 3 × 3\\), which is not a cube.",
        "misconceptionId": "G8-ROOT:d18-D"
      }
    ],
    "backward": "8Ni.03 covers prime factors; making a cube is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:d18-A",
        "description": "Chose multiplier \\(2\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Fixed only the prime \\(2\\): \\(36 × 2 = 72 = 2 × 2 × 2 × 3 × 3\\).",
        "remediation": "The \\(3 × 3\\) still needs one more \\(3\\), so \\(72\\) is not a cube."
      },
      {
        "misconceptionId": "G8-PRIME:d18-B",
        "description": "Chose multiplier \\(3\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Fixed only the prime \\(3\\): \\(36 × 3 = 108 = 2 × 2 × 3 × 3 × 3\\).",
        "remediation": "The \\(2 × 2\\) still needs one more \\(2\\), so \\(108\\) is not a cube."
      },
      {
        "misconceptionId": "G8-ROOT:d18-D",
        "description": "Chose multiplier \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(8\\) to force divisibility by \\(8\\) and skipped the cube: \\(36 × 8 = 288 = 2 × 2 × 2 × 2 × 2 × 3 × 3\\), which is not a cube.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "What is the smallest multiplier that makes \\(120\\) a perfect square?",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Left out the \\(2\\) because \\(2 × 2 × 2\\) holds a pair of 2s, but one \\(2\\) stays unpaired. Multiplying by \\(15\\) gives \\(120 × 15 = 1\\,800\\), which is not a square. The multiplier needs the \\(2\\) as well: \\(2 × 3 × 5 = 30\\).",
        "misconceptionId": "G8-PAIRS:d19-A"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 × 2 × 3 × 5 = 120\\). Two of the 2s pair up, but one \\(2\\), the \\(3\\) and the \\(5\\) are left single, so multiply by \\(2 × 3 × 5 = 30\\). Then \\(120 × 30 = 3\\,600\\) and \\(60 × 60 = 3\\,600\\)."
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Multiplied \\(120\\) by itself, \\(120 × 120 = 14\\,400\\). That is a perfect square, but \\(120 × 30 = 3\\,600\\) is smaller, so \\(30\\) is the smallest multiplier.",
        "misconceptionId": "G8-ROOT:d19-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Multiplied by \\(2 × 2 × 3 × 5 = 60\\), adding a second \\(2\\) that is not needed. One more \\(2\\) completes the three 2s to four, so the multiplier is \\(2 × 3 × 5 = 30\\).",
        "misconceptionId": "G8-OTHER:d19-D"
      }
    ],
    "backward": "Prime factors, from Stage 8, 8Ni.03; making a perfect square from them is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PAIRS:d19-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Left out the \\(2\\) because \\(2 × 2 × 2\\) holds a pair of 2s, but one \\(2\\) stays unpaired.",
        "remediation": "Multiplying by \\(15\\) gives \\(120 × 15 = 1\\,800\\), which is not a square. The multiplier needs the \\(2\\) as well: \\(2 × 3 × 5 = 30\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d19-C",
        "description": "Chose \\(120\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied \\(120\\) by itself, \\(120 × 120 = 14\\,400\\).",
        "remediation": "That is a perfect square, but \\(120 × 30 = 3\\,600\\) is smaller, so \\(30\\) is the smallest multiplier."
      },
      {
        "misconceptionId": "G8-OTHER:d19-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied by \\(2 × 2 × 3 × 5 = 60\\), adding a second \\(2\\) that is not needed.",
        "remediation": "One more \\(2\\) completes the three 2s to four, so the multiplier is \\(2 × 3 × 5 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Three consecutive numbers add to \\(84\\). Find the smallest.",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. Three consecutive numbers add to \\(3\\) × the middle, so the middle is \\(84 ÷ 3 = 28\\) and the smallest is \\(28 − 1 = 27\\); check \\(27 + 28 + 29 = 84\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Divided \\(84\\) by \\(3\\) and gave \\(28\\) as the smallest, but \\(84 ÷ 3\\) is the middle number. The smallest is one below it: \\(28 − 1 = 27\\).",
        "misconceptionId": "G8-DEGREE:d20-B"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Divided \\(84\\) by \\(2\\), as if only two numbers were added. With three numbers the middle is \\(84 ÷ 3 = 28\\), so the smallest is \\(28 − 1 = 27\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Found the middle, \\(84 ÷ 3 = 28\\), then added \\(1\\) instead of taking \\(1\\) away, which gives the largest. The smallest is \\(28 − 1 = 27\\).",
        "misconceptionId": "G8-WRONGOP:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:d20-B",
        "description": "Chose \\(28\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Divided \\(84\\) by \\(3\\) and gave \\(28\\) as the smallest, but \\(84 ÷ 3\\) is the middle number.",
        "remediation": "The smallest is one below it: \\(28 − 1 = 27\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d20-C",
        "description": "Chose \\(42\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(84\\) by \\(2\\), as if only two numbers were added.",
        "remediation": "With three numbers the middle is \\(84 ÷ 3 = 28\\), so the smallest is \\(28 − 1 = 27\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d20-D",
        "description": "Chose \\(29\\)",
        "rootCause": "Wrong Operation Substituted — Found the middle, \\(84 ÷ 3 = 28\\), then added \\(1\\) instead of taking \\(1\\) away, which gives the largest.",
        "remediation": "The smallest is \\(28 − 1 = 27\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Between which two consecutive whole numbers does \\(\\sqrt{700}\\) lie?",
    "options": [
      {
        "text": "\\(27\\) and \\(28\\)",
        "correct": false,
        "feedback": "Chose \\(27\\) and \\(28\\). Used \\(27 × 27 = 729\\) as the lower square, but \\(729\\) is above \\(700\\), so the root is below \\(27\\).",
        "misconceptionId": "G8-ROOT:d21-A"
      },
      {
        "text": "\\(25\\) and \\(26\\)",
        "correct": false,
        "feedback": "Chose \\(25\\) and \\(26\\). Stopped at \\(25 × 25 = 625\\) and never tested \\(26 × 26 = 676\\), which is still below \\(700\\), so \\(\\sqrt{700}\\) is above \\(26\\).",
        "misconceptionId": "G8-MULTISTEP:d21-B"
      },
      {
        "text": "\\(26\\) and \\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(26 × 26 = 676\\) and \\(27 × 27 = 729\\), and \\(700\\) is between \\(676\\) and \\(729\\), so \\(\\sqrt{700}\\) lies between \\(26\\) and \\(27\\)."
      },
      {
        "text": "\\(350\\) and \\(351\\)",
        "correct": false,
        "feedback": "Chose \\(350\\) and \\(351\\). Halved \\(700\\) to get \\(350\\) and used that as the root, but \\(350\\) is far too big, since \\(26 × 26 = 676\\) is already close to \\(700\\).",
        "misconceptionId": "G8-ROOT:d21-D"
      }
    ],
    "backward": "8Ni.06 covers squares of whole numbers, from Stage 8; placing a root between two squares is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:d21-A",
        "description": "Chose \\(27\\) and \\(28\\)",
        "rootCause": "Square and Cube Roots Confused — Used \\(27 × 27 = 729\\) as the lower square, but \\(729\\) is above \\(700\\), so the root is below \\(27\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-MULTISTEP:d21-B",
        "description": "Chose \\(25\\) and \\(26\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Stopped at \\(25 × 25 = 625\\) and never tested \\(26 × 26 = 676\\), which is still below \\(700\\), so \\(\\sqrt{700}\\) is above \\(26\\).",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G8-ROOT:d21-D",
        "description": "Chose \\(350\\) and \\(351\\)",
        "rootCause": "Square and Cube Roots Confused — Halved \\(700\\) to get \\(350\\) and used that as the root, but \\(350\\) is far too big, since \\(26 × 26 = 676\\) is already close to \\(700\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "A number is divisible by \\(2\\) and \\(3\\). Which must be true?",
    "options": [
      {
        "text": "It ends in \\(6\\)",
        "correct": false,
        "feedback": "Chose It ends in \\(6\\). Read divisible by \\(6\\) as ending in \\(6\\); \\(12 = 2 × 6\\) is divisible by \\(2\\) and by \\(3\\) and ends in \\(2\\), so it need not end in \\(6\\).",
        "misconceptionId": "G8-DIVTEST:d22-A"
      },
      {
        "text": "It is divisible by \\(12\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(12\\). Doubled \\(6\\) to \\(12\\) as if both tests were needed twice; \\(6\\) is divisible by \\(2\\) and by \\(3\\), and \\(12\\) is larger than \\(6\\), so \\(12\\) cannot divide it.",
        "misconceptionId": "G8-ACROSS:d22-B"
      },
      {
        "text": "It is divisible by \\(5\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(5\\). Added the two numbers, \\(2 + 3 = 5\\), to combine the tests; \\(6\\) is divisible by \\(2\\) and by \\(3\\), and \\(6\\) is not a multiple of \\(5\\).",
        "misconceptionId": "G8-DIVTEST:d22-C"
      },
      {
        "text": "It is divisible by \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) and \\(3\\) share no common factor, so a number divisible by both is divisible by \\(2 × 3 = 6\\); for example \\(18 = 6 × 3\\)."
      }
    ],
    "backward": "8Ni.03 for multiples and the lowest common multiple of \\(2\\) and \\(3\\); combining two tests is extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVTEST:d22-A",
        "description": "Chose It ends in \\(6\\)",
        "rootCause": "Divisibility Test Misapplied — Read divisible by \\(6\\) as ending in \\(6\\); \\(12 = 2 × 6\\) is divisible by \\(2\\) and by \\(3\\) and ends in \\(2\\), so it need not end in \\(6\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G8-ACROSS:d22-B",
        "description": "Chose It is divisible by \\(12\\)",
        "rootCause": "Gap Across Negative and Positive Found Wrongly — Doubled \\(6\\) to \\(12\\) as if both tests were needed twice; \\(6\\) is divisible by \\(2\\) and by \\(3\\), and \\(12\\) is larger than \\(6\\), so \\(12\\) cannot divide it.",
        "remediation": "When two values lie on opposite sides of zero, add their distances from zero to find the gap."
      },
      {
        "misconceptionId": "G8-DIVTEST:d22-C",
        "description": "Chose It is divisible by \\(5\\)",
        "rootCause": "Divisibility Test Misapplied — Added the two numbers, \\(2 + 3 = 5\\), to combine the tests; \\(6\\) is divisible by \\(2\\) and by \\(3\\), and \\(6\\) is not a multiple of \\(5\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find \\(\\sqrt[3]{2\\,744}\\) by prime factorisation.",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\,744 = 2 × 2 × 2 × 7 × 7 × 7\\), so taking one \\(2\\) and one \\(7\\) from the two groups of three gives \\(2 × 7 = 14\\)."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Multiplied \\(2 × 2 × 2 × 7 = 56\\), taking a whole group of 2s and one \\(7\\). Only one number is taken from each group of three, so \\(2 × 7 = 14\\).",
        "misconceptionId": "G8-REPEAT:d23-B"
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Took the whole first group \\(2 × 2 × 2 = 8\\) as the root, instead of one \\(2\\) from it, and left the 7s out. One number comes from each group, and \\(8 × 8 × 8 = 512\\), not \\(2\\,744\\).",
        "misconceptionId": "G8-ROOT:d23-C"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Multiplied \\(2 × 3 × 7 = 42\\), using the index \\(3\\) as if it were a factor. The factors of \\(2\\,744\\) are only 2s and 7s, so the root is \\(2 × 7 = 14\\).",
        "misconceptionId": "G8-INDEX:d23-D"
      }
    ],
    "backward": "8Ni.03, prime factorisation; taking a root from it is extended here beyond Stage 8; Telangana Class VIII Chapter 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-REPEAT:d23-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Repeating Pattern Position Miscounted — Multiplied \\(2 × 2 × 2 × 7 = 56\\), taking a whole group of 2s and one \\(7\\).",
        "remediation": "Only one number is taken from each group of three, so \\(2 × 7 = 14\\)."
      },
      {
        "misconceptionId": "G8-ROOT:d23-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Square and Cube Roots Confused — Took the whole first group \\(2 × 2 × 2 = 8\\) as the root, instead of one \\(2\\) from it, and left the 7s out.",
        "remediation": "One number comes from each group, and \\(8 × 8 × 8 = 512\\), not \\(2\\,744\\)."
      },
      {
        "misconceptionId": "G8-INDEX:d23-D",
        "description": "Chose \\(42\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied \\(2 × 3 × 7 = 42\\), using the index \\(3\\) as if it were a factor.",
        "remediation": "The factors of \\(2\\,744\\) are only 2s and 7s, so the root is \\(2 × 7 = 14\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which number always divides a two-digit number with equal digits?",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Applied the digit-sum test for \\(9\\), but equal digits give a digit sum of \\(a + a = 2a\\), which is not always a multiple of \\(9\\). For \\(44\\) the digit sum is \\(8\\), and \\(44\\) is not a multiple of \\(9\\).",
        "misconceptionId": "G8-DIVRULE:d24-A"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. A number with equal digits is \\(10a + a = 11a\\), so \\(11\\) always divides it: \\(33 = 11 × 3\\) and \\(77 = 11 × 7\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Used the last-digit test for \\(10\\), but equal digits never end in \\(0\\). \\(33\\) ends in \\(3\\), so \\(33\\) is not a multiple of \\(10\\).",
        "misconceptionId": "G8-DIVTEST:d24-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Tested one example, \\(22\\), and generalised from it. \\(22 × 1 = 22\\) and \\(22 × 2 = 44\\), so \\(33\\) is not a multiple of \\(22\\).",
        "misconceptionId": "G8-ALWAYSTRUE:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 8; Telangana Class VIII Chapter 15.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:d24-A",
        "description": "Chose \\(9\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Applied the digit-sum test for \\(9\\), but equal digits give a digit sum of \\(a + a = 2a\\), which is not always a multiple of \\(9\\).",
        "remediation": "For \\(44\\) the digit sum is \\(8\\), and \\(44\\) is not a multiple of \\(9\\)."
      },
      {
        "misconceptionId": "G8-DIVTEST:d24-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Divisibility Test Misapplied — Used the last-digit test for \\(10\\), but equal digits never end in \\(0\\).",
        "remediation": "\\(33\\) ends in \\(3\\), so \\(33\\) is not a multiple of \\(10\\)."
      },
      {
        "misconceptionId": "G8-ALWAYSTRUE:d24-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Tested one example, \\(22\\), and generalised from it.",
        "remediation": "\\(22 × 1 = 22\\) and \\(22 × 2 = 44\\), so \\(33\\) is not a multiple of \\(22\\)."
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
    "question": "Find the smallest multiplier that makes \\(51 × 8\\) a perfect square.",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Multiplied by \\(2 × 17 = 34\\) and dropped the \\(3\\), which stands alone inside \\(51\\). Then \\(51 × 8 × 34 = 13\\,872\\), which lies between \\(117 × 117 = 13\\,689\\) and \\(118 × 118 = 13\\,924\\), so it is not a square.",
        "misconceptionId": "G8-ROOT:r1-A"
      },
      {
        "text": "\\(306\\)",
        "correct": false,
        "feedback": "Chose \\(306\\). Multiplied by \\(2 × 3 × 3 × 17 = 306\\), giving the lone \\(3\\) a pair of its own. Then \\(3\\) appears three times, an odd count, so the product is not a square. One extra \\(3\\) is enough.",
        "misconceptionId": "G8-PAIRS:r1-B"
      },
      {
        "text": "\\(51\\)",
        "correct": false,
        "feedback": "Chose \\(51\\). Multiplied by \\(3 × 17 = 51\\), leaving the \\(2\\) because \\(8\\) holds a pair of 2s. Then \\(51 × 8 × 51 = 20\\,808\\), which lies between \\(144 × 144 = 20\\,736\\) and \\(145 × 145 = 21\\,025\\), so it is not a square.",
        "misconceptionId": "G8-PAIRS:r1-C"
      },
      {
        "text": "\\(102\\)",
        "correct": true,
        "feedback": "Correct. \\(51 = 3 × 17\\) and \\(8 = 2 × 2 × 2\\), so the product is \\(2 × 2 × 2 × 3 × 17\\). Two 2s pair; one \\(2\\), the \\(3\\) and the \\(17\\) are single, so multiply by \\(2 × 3 × 17 = 102\\). Then \\(51 × 8 × 102 = 41\\,616 = 204 × 204\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest multiplier that makes \\(120\\) a perfect square by pairing its prime factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r1-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Square and Cube Roots Confused — Multiplied by \\(2 × 17 = 34\\) and dropped the \\(3\\), which stands alone inside \\(51\\).",
        "remediation": "Then \\(51 × 8 × 34 = 13\\,872\\), which lies between \\(117 × 117 = 13\\,689\\) and \\(118 × 118 = 13\\,924\\), so it is not a square."
      },
      {
        "misconceptionId": "G8-PAIRS:r1-B",
        "description": "Chose \\(306\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied by \\(2 × 3 × 3 × 17 = 306\\), giving the lone \\(3\\) a pair of its own.",
        "remediation": "Then \\(3\\) appears three times, an odd count, so the product is not a square. One extra \\(3\\) is enough."
      },
      {
        "misconceptionId": "G8-PAIRS:r1-C",
        "description": "Chose \\(51\\)",
        "rootCause": "Adding in a Good Order Not Used (Method Choice) — Multiplied by \\(3 × 17 = 51\\), leaving the \\(2\\) because \\(8\\) holds a pair of 2s.",
        "remediation": "Then \\(51 × 8 × 51 = 20\\,808\\), which lies between \\(144 × 144 = 20\\,736\\) and \\(145 × 145 = 21\\,025\\), so it is not a square."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Five consecutive numbers add to \\(155\\). Find the largest.",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Divided \\(155\\) by \\(5\\) and gave \\(31\\) as the largest, but \\(155 ÷ 5\\) is the middle number. The largest is two above it: \\(31 + 2 = 33\\).",
        "misconceptionId": "G8-DEGREE:r2-A"
      },
      {
        "text": "\\(33\\)",
        "correct": true,
        "feedback": "Correct. Five consecutive numbers add to \\(5\\) × the middle, so the middle is \\(155 ÷ 5 = 31\\) and the largest is \\(31 + 2 = 33\\); check \\(29 + 30 + 31 + 32 + 33 = 155\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Found the middle, \\(155 ÷ 5 = 31\\), then added \\(4\\), as if \\(31\\) were the smallest of the five. The largest is only two above the middle: \\(31 + 2 = 33\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Found the middle, \\(155 ÷ 5 = 31\\), then took \\(2\\) away, which gives the smallest of the five. The largest is \\(31 + 2 = 33\\).",
        "misconceptionId": "G8-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest of three consecutive numbers from their total through the middle number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DEGREE:r2-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Coefficient, Term or Degree Misread — Divided \\(155\\) by \\(5\\) and gave \\(31\\) as the largest, but \\(155 ÷ 5\\) is the middle number.",
        "remediation": "The largest is two above it: \\(31 + 2 = 33\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-C",
        "description": "Chose \\(35\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the middle, \\(155 ÷ 5 = 31\\), then added \\(4\\), as if \\(31\\) were the smallest of the five.",
        "remediation": "The largest is only two above the middle: \\(31 + 2 = 33\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r2-D",
        "description": "Chose \\(29\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the middle, \\(155 ÷ 5 = 31\\), then took \\(2\\) away, which gives the smallest of the five.",
        "remediation": "The largest is \\(31 + 2 = 33\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "Which of these numbers has a square root between \\(21\\) and \\(22\\)?",
    "options": [
      {
        "text": "\\(445\\)",
        "correct": true,
        "feedback": "Correct. \\(21 × 21 = 441\\) and \\(22 × 22 = 484\\), so any number from \\(441\\) to \\(484\\) has its root between \\(21\\) and \\(22\\), and \\(445\\) sits in that gap."
      },
      {
        "text": "\\(430\\)",
        "correct": false,
        "feedback": "Chose \\(430\\). Bracketed \\(430\\) with \\(20 × 20 = 400\\) and \\(21 × 21 = 441\\), which puts its root between \\(20\\) and \\(21\\), one step too low.",
        "misconceptionId": "G8-ROOT:r3-B"
      },
      {
        "text": "\\(490\\)",
        "correct": false,
        "feedback": "Chose \\(490\\). Bracketed \\(490\\) with \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\), which puts its root between \\(22\\) and \\(23\\), one step too high.",
        "misconceptionId": "G8-ROOT:r3-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Offered the lower bracket number itself, but \\(21\\) is far below \\(441\\), so its root is nowhere near \\(21\\) and \\(22\\).",
        "misconceptionId": "G8-ROOT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing the square root of a non-square between the squares of two consecutive whole numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROOT:r3-B",
        "description": "Chose \\(430\\)",
        "rootCause": "Square and Cube Roots Confused — Bracketed \\(430\\) with \\(20 × 20 = 400\\) and \\(21 × 21 = 441\\), which puts its root between \\(20\\) and \\(21\\), one step too low.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r3-C",
        "description": "Chose \\(490\\)",
        "rootCause": "Square and Cube Roots Confused — Bracketed \\(490\\) with \\(22 × 22 = 484\\) and \\(23 × 23 = 529\\), which puts its root between \\(22\\) and \\(23\\), one step too high.",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      },
      {
        "misconceptionId": "G8-ROOT:r3-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Square and Cube Roots Confused — Offered the lower bracket number itself, but \\(21\\) is far below \\(441\\), so its root is nowhere near \\(21\\) and \\(22\\).",
        "remediation": "A square root multiplies by itself once (14 × 14 = 196); a cube root three times (6 × 6 × 6 = 216). Neither is a half or a third."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which is true of every number divisible by \\(3\\) and \\(4\\)?",
    "options": [
      {
        "text": "It is divisible by \\(34\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(34\\). Joined the two divisors as digits to make \\(34\\); \\(12\\) is divisible by \\(3\\) and by \\(4\\), and \\(12\\) is smaller than \\(34\\), so \\(34\\) cannot divide it.",
        "misconceptionId": "G8-DIVTEST:r4-A"
      },
      {
        "text": "Its last two digits are a multiple of \\(3\\)",
        "correct": false,
        "feedback": "Chose Its last two digits are a multiple of \\(3\\). Used the last-two-digits test, which belongs to \\(4\\), for the \\(3\\) as well; \\(108\\) is divisible by \\(3\\) and by \\(4\\), but its last two digits \\(08\\) make \\(8\\), which is not a multiple of \\(3\\).",
        "misconceptionId": "G8-DIVRULE:r4-B"
      },
      {
        "text": "It is divisible by \\(12\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) and \\(4\\) share no common factor, so a number divisible by both is divisible by \\(3 × 4 = 12\\); for example \\(36 = 12 × 3\\)."
      },
      {
        "text": "It is divisible by \\(7\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(7\\). Added the two divisors, \\(3 + 4 = 7\\), to combine the tests; \\(12\\) is divisible by \\(3\\) and by \\(4\\), and \\(12\\) is not a multiple of \\(7\\) because \\(7 × 1 = 7\\) and \\(7 × 2 = 14\\).",
        "misconceptionId": "G8-DIVTEST:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what a number divisible by both \\(2\\) and \\(3\\) must also be divisible by.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVTEST:r4-A",
        "description": "Chose It is divisible by \\(34\\)",
        "rootCause": "Divisibility Test Misapplied — Joined the two divisors as digits to make \\(34\\); \\(12\\) is divisible by \\(3\\) and by \\(4\\), and \\(12\\) is smaller than \\(34\\), so \\(34\\) cannot divide it.",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      },
      {
        "misconceptionId": "G8-DIVRULE:r4-B",
        "description": "Chose Its last two digits are a multiple of \\(3\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the last-two-digits test, which belongs to \\(4\\), for the \\(3\\) as well; \\(108\\) is divisible by \\(3\\) and by \\(4\\), but its last two digits \\(08\\) make \\(8\\), which is not a multiple of \\(3\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVTEST:r4-D",
        "description": "Chose It is divisible by \\(7\\)",
        "rootCause": "Divisibility Test Misapplied — Added the two divisors, \\(3 + 4 = 7\\), to combine the tests; \\(12\\) is divisible by \\(3\\) and by \\(4\\), and \\(12\\) is not a multiple of \\(7\\) because \\(7 × 1 = 7\\) and \\(7 × 2 = 14\\).",
        "remediation": "Divisible by 2: even ones digit. By 5: ones digit 0 or 5. By 10: ones digit 0. By 100: last two digits 00."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Find the cube root of \\(16 × 500\\) by prime factorisation.",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Halved each power of the prime factors, keeping \\(2 × 2 × 2\\) and one \\(5\\), so \\(8 × 5 = 40\\), as for a square root. A cube root takes a third of each power, not a half.",
        "misconceptionId": "G8-PRIME:r5-A"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. \\(16 = 2 × 2 × 2 × 2\\) and \\(500 = 2 × 2 × 5 × 5 × 5\\), so the product has six 2s and three 5s. The 2s make two groups of three and the 5s make one, so one from each group gives \\(2 × 2 × 5 = 20\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Multiplied \\(2 × 5 = 10\\), taking each prime once and ignoring how many copies there are. The six 2s make two groups of three, so a second \\(2\\) is needed: \\(2 × 2 × 5 = 20\\).",
        "misconceptionId": "G8-PRIME:r5-C"
      },
      {
        "text": "\\(100\\)",
        "correct": false,
        "feedback": "Chose \\(100\\). Multiplied \\(2 × 2 × 5 × 5 = 100\\), grouping the primes in pairs as for a square. A cube needs groups of three, so only one \\(5\\) is taken.",
        "misconceptionId": "G8-PRIME:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a cube root by choosing one prime from each group of three in a factorisation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r5-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Halved each power of the prime factors, keeping \\(2 × 2 × 2\\) and one \\(5\\), so \\(8 × 5 = 40\\), as for a square root.",
        "remediation": "A cube root takes a third of each power, not a half."
      },
      {
        "misconceptionId": "G8-PRIME:r5-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 5 = 10\\), taking each prime once and ignoring how many copies there are.",
        "remediation": "The six 2s make two groups of three, so a second \\(2\\) is needed: \\(2 × 2 × 5 = 20\\)."
      },
      {
        "misconceptionId": "G8-PRIME:r5-D",
        "description": "Chose \\(100\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied \\(2 × 2 × 5 × 5 = 100\\), grouping the primes in pairs as for a square.",
        "remediation": "A cube needs groups of three, so only one \\(5\\) is taken."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is always true of a three-digit number with equal digits?",
    "options": [
      {
        "text": "It is divisible by \\(6\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(6\\). Took divisibility by \\(3\\) and assumed the number is also even, but \\(111\\) is odd, and \\(6 × 18 = 108\\) and \\(6 × 19 = 114\\), so \\(111\\) is not a multiple of \\(6\\).",
        "misconceptionId": "G8-PARITY:r6-A"
      },
      {
        "text": "It is divisible by \\(1\\,001\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(1\\,001\\). Used \\(1\\,001\\), the factor for a three-digit number written twice, but \\(111\\) is smaller than \\(1\\,001\\), so \\(1\\,001\\) cannot divide it.",
        "misconceptionId": "G8-FACTORS:r6-B"
      },
      {
        "text": "It is divisible by \\(11\\)",
        "correct": false,
        "feedback": "Chose It is divisible by \\(11\\). Carried over the two-digit equal-digit result \\(11a\\) to three digits, but \\(11 × 10 = 110\\) and \\(11 × 11 = 121\\), so \\(111\\) is not a multiple of \\(11\\).",
        "misconceptionId": "G8-MULTIPLES:r6-C"
      },
      {
        "text": "It is divisible by \\(111\\)",
        "correct": true,
        "feedback": "Correct. A three-digit number with equal digits is \\(100a + 10a + a = 111a\\), so \\(111\\) always divides it: \\(222 = 111 × 2\\) and \\(777 = 111 × 7\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a two-digit number with equal digits in general form to find the divisor that always divides it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PARITY:r6-A",
        "description": "Chose It is divisible by \\(6\\)",
        "rootCause": "Odd or Even Judged by the Wrong Digit — Took divisibility by \\(3\\) and assumed the number is also even, but \\(111\\) is odd, and \\(6 × 18 = 108\\) and \\(6 × 19 = 114\\), so \\(111\\) is not a multiple of \\(6\\).",
        "remediation": "Only the ones digit decides: 0, 2, 4, 6 or 8 means even. Odd + odd and even + even are even; odd + even is odd."
      },
      {
        "misconceptionId": "G8-FACTORS:r6-B",
        "description": "Chose It is divisible by \\(1\\,001\\)",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Used \\(1\\,001\\), the factor for a three-digit number written twice, but \\(111\\) is smaller than \\(1\\,001\\), so \\(1\\,001\\) cannot divide it.",
        "remediation": "List factors in pairs (1 × 20, 2 × 10, 4 × 5); a factor divides exactly, with nothing left over."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r6-C",
        "description": "Chose It is divisible by \\(11\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Carried over the two-digit equal-digit result \\(11a\\) to three digits, but \\(11 × 10 = 110\\) and \\(11 × 11 = 121\\), so \\(111\\) is not a multiple of \\(11\\).",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Square numbers",
    "question": "Which could be the number of tiles filling a square floor?",
    "options": [
      {
        "text": "\\(2\\,926\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,926\\). Looked only at the last digit \\(6\\), which a square can end in, and accepted it. But \\(54 × 54 = 2\\,916\\) and \\(55 × 55 = 3\\,025\\), so \\(2\\,926\\) falls between two squares.",
        "misconceptionId": "G8-DIVRULE:r7-A"
      },
      {
        "text": "\\(2\\,915\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,915\\). Took \\(2\\,915\\) because it is one less than \\(2\\,916\\), close to a square. But \\(54 × 54 = 2\\,916\\) and \\(53 × 53 = 2\\,809\\), so \\(2\\,915\\) is not a square number of tiles.",
        "misconceptionId": "G8-ROOT:r7-B"
      },
      {
        "text": "\\(2\\,916\\)",
        "correct": true,
        "feedback": "Correct. \\(54 × 54 = 2\\,916\\), so \\(2\\,916\\) tiles make a square floor of \\(54\\) rows of \\(54\\)."
      },
      {
        "text": "\\(2\\,744\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,744\\). Took \\(2\\,744\\) as a square, but \\(14 × 14 × 14 = 2\\,744\\) is a cube. It lies between \\(52 × 52 = 2\\,704\\) and \\(53 × 53 = 2\\,809\\), so it is not a square number of tiles.",
        "misconceptionId": "G8-ROOT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking the one perfect square among four four-digit numbers by checking the squares on either side.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:r7-A",
        "description": "Chose \\(2\\,926\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Looked only at the last digit \\(6\\), which a square can end in, and accepted it.",
        "remediation": "But \\(54 × 54 = 2\\,916\\) and \\(55 × 55 = 3\\,025\\), so \\(2\\,926\\) falls between two squares."
      },
      {
        "misconceptionId": "G8-ROOT:r7-B",
        "description": "Chose \\(2\\,915\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(2\\,915\\) because it is one less than \\(2\\,916\\), close to a square.",
        "remediation": "But \\(54 × 54 = 2\\,916\\) and \\(53 × 53 = 2\\,809\\), so \\(2\\,915\\) is not a square number of tiles."
      },
      {
        "misconceptionId": "G8-ROOT:r7-D",
        "description": "Chose \\(2\\,744\\)",
        "rootCause": "Square and Cube Roots Confused — Took \\(2\\,744\\) as a square, but \\(14 × 14 × 14 = 2\\,744\\) is a cube.",
        "remediation": "It lies between \\(52 × 52 = 2\\,704\\) and \\(53 × 53 = 2\\,809\\), so it is not a square number of tiles."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Numbers in general form",
    "question": "Which values of a and b make \\(10a + b\\) equal to \\(58\\)?",
    "options": [
      {
        "text": "\\(a = 5\\) and \\(b = 8\\)",
        "correct": true,
        "feedback": "Correct. \\(58\\) is \\(5\\) tens and \\(8\\) units, so \\(a = 5\\) and \\(b = 8\\); check \\(10 × 5 + 8 = 50 + 8 = 58\\)."
      },
      {
        "text": "\\(a = 8\\) and \\(b = 5\\)",
        "correct": false,
        "feedback": "Chose \\(a = 8\\) and \\(b = 5\\). Gave the \\(8\\) to a and the \\(5\\) to b by reading \\(58\\) from right to left. The tens digit of \\(58\\) is \\(5\\), so \\(a = 5\\) and \\(10 × 5 + 8 = 58\\).",
        "misconceptionId": "G8-NEGATIVE:r8-B"
      },
      {
        "text": "\\(a = 6\\) and \\(b = 8\\)",
        "correct": false,
        "feedback": "Chose \\(a = 6\\) and \\(b = 8\\). Rounded \\(58\\) up to \\(60\\) to find a, so \\(60 ÷ 10 = 6\\), and kept \\(b = 8\\). That makes \\(10 × 6 + 8 = 68\\), not \\(58\\), because a is the tens digit \\(5\\).",
        "misconceptionId": "G8-ROUND:r8-C"
      },
      {
        "text": "\\(a = 5\\) and \\(b = 0\\)",
        "correct": false,
        "feedback": "Chose \\(a = 5\\) and \\(b = 0\\). Divided \\(58\\) by \\(10\\) to get \\(a = 5\\) and dropped the units by setting \\(b = 0\\). That gives only \\(10 × 5 + 0 = 50\\), so b must carry the \\(8\\): \\(10 × 5 + 8 = 58\\).",
        "misconceptionId": "G8-CARRY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a two-digit number from its tens digit a and units digit b as \\(10a + b\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-NEGATIVE:r8-B",
        "description": "Chose \\(a = 8\\) and \\(b = 5\\)",
        "rootCause": "Negative Number Error (Temperature) — Gave the \\(8\\) to a and the \\(5\\) to b by reading \\(58\\) from right to left.",
        "remediation": "The tens digit of \\(58\\) is \\(5\\), so \\(a = 5\\) and \\(10 × 5 + 8 = 58\\)."
      },
      {
        "misconceptionId": "G8-ROUND:r8-C",
        "description": "Chose \\(a = 6\\) and \\(b = 8\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(58\\) up to \\(60\\) to find a, so \\(60 ÷ 10 = 6\\), and kept \\(b = 8\\).",
        "remediation": "That makes \\(10 × 6 + 8 = 68\\), not \\(58\\), because a is the tens digit \\(5\\)."
      },
      {
        "misconceptionId": "G8-CARRY:r8-D",
        "description": "Chose \\(a = 5\\) and \\(b = 0\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Divided \\(58\\) by \\(10\\) to get \\(a = 5\\) and dropped the units by setting \\(b = 0\\).",
        "remediation": "That gives only \\(10 × 5 + 0 = 50\\), so b must carry the \\(8\\): \\(10 × 5 + 8 = 58\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Square roots",
    "question": "\\(2\\,401\\) chairs stand in a square arrangement. How many in each row?",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Multiplied the prime by how many 7s there are, \\(7 × 4 = 28\\), but a root multiplies half of the factors together: \\(7 × 7 = 49\\).",
        "misconceptionId": "G8-PRIME:r9-A"
      },
      {
        "text": "\\(1\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,200\\). Halved \\(2\\,401\\) and dropped the remainder, but a row is not half the chairs, since \\(49 × 49 = 2\\,401\\).",
        "misconceptionId": "G8-REMAINDER:r9-B"
      },
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\,401 ÷ 7 = 343\\), \\(343 ÷ 7 = 49\\) and \\(49 = 7 × 7\\), so \\(2\\,401 = 7 × 7 × 7 × 7\\). A row has \\(7 × 7 = 49\\) chairs."
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Summed one pair of 7s into \\(14\\) rather than multiplying them, which gives \\(7 × 7 = 49\\).",
        "misconceptionId": "G8-WRONGQ:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a square root by writing a perfect square as prime factors and keeping one prime from each equal pair.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PRIME:r9-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Multiplied the prime by how many 7s there are, \\(7 × 4 = 28\\), but a root multiplies half of the factors together: \\(7 × 7 = 49\\).",
        "remediation": "A prime has exactly two factors, 1 and itself: 1 is not prime, 2 is the only even prime, and odd numbers such as 9 or 91 can be composite."
      },
      {
        "misconceptionId": "G8-REMAINDER:r9-B",
        "description": "Chose \\(1\\,200\\)",
        "rootCause": "Remainder Dropped or Misplaced (Division) — Halved \\(2\\,401\\) and dropped the remainder, but a row is not half the chairs, since \\(49 × 49 = 2\\,401\\).",
        "remediation": "Write the whole-number answer, then the leftover as r; decide from the story whether the leftover needs one more group."
      },
      {
        "misconceptionId": "G8-WRONGQ:r9-D",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Value Reported — Summed one pair of 7s into \\(14\\) rather than multiplying them, which gives \\(7 × 7 = 49\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Divisibility by reasoning",
    "question": "Which reason shows that \\(7\\,316\\) is divisible by \\(4\\)?",
    "options": [
      {
        "text": "Its digit sum, \\(17\\), is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose Its digit sum, \\(17\\), is a multiple of \\(4\\). Added the digits, \\(7 + 3 + 1 + 6 = 17\\), and tried to use the sum; but \\(17 = 4 × 4 + 1\\) is not a multiple of \\(4\\), and the digit sum is not the test for \\(4\\).",
        "misconceptionId": "G8-DIVRULE:r10-A"
      },
      {
        "text": "Its last two digits, \\(16\\), are a multiple of \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(100\\) is a multiple of \\(4\\), so only the last two digits matter, and \\(16 = 4 × 4\\); indeed \\(7\\,316 = 4 × 1\\,829\\)."
      },
      {
        "text": "Its last digit, \\(6\\), is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose Its last digit, \\(6\\), is a multiple of \\(4\\). Used the last digit alone; \\(4 × 1 = 4\\) and \\(4 × 2 = 8\\), so \\(6\\) is not a multiple of \\(4\\), and one digit cannot decide a test for \\(4\\).",
        "misconceptionId": "G8-DIVRULE:r10-C"
      },
      {
        "text": "Its tens digit, \\(1\\), is a multiple of \\(4\\)",
        "correct": false,
        "feedback": "Chose Its tens digit, \\(1\\), is a multiple of \\(4\\). Picked out the tens digit as the one that counts; \\(4 × 0 = 0\\) and \\(4 × 1 = 4\\), so \\(1\\) is not a multiple of \\(4\\), and the tens digit only works together with the units digit.",
        "misconceptionId": "G8-MULTIPLES:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a four-digit number for divisibility by \\(4\\) from its last two digits.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DIVRULE:r10-A",
        "description": "Chose Its digit sum, \\(17\\), is a multiple of \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Added the digits, \\(7 + 3 + 1 + 6 = 17\\), and tried to use the sum; but \\(17 = 4 × 4 + 1\\) is not a multiple of \\(4\\), and the digit sum is not the test for \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-DIVRULE:r10-C",
        "description": "Chose Its last digit, \\(6\\), is a multiple of \\(4\\)",
        "rootCause": "Divisibility Test Chosen Wrongly — Used the last digit alone; \\(4 × 1 = 4\\) and \\(4 × 2 = 8\\), so \\(6\\) is not a multiple of \\(4\\), and one digit cannot decide a test for \\(4\\).",
        "remediation": "2, 5, 10: last digit. 4, 25: last two digits. 8: last three digits. 3, 9: digit sum. 11: alternating sum. For 6, 12, 15 … use two tests with no shared factor."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r10-D",
        "description": "Chose Its tens digit, \\(1\\), is a multiple of \\(4\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Picked out the tens digit as the one that counts; \\(4 × 0 = 0\\) and \\(4 × 1 = 4\\), so \\(1\\) is not a multiple of \\(4\\), and the tens digit only works together with the units digit.",
        "remediation": "Count in the table from the start (8, 16, 24 …) and check the number is actually said."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Cubes and cube roots",
    "question": "Which product is a perfect cube?",
    "options": [
      {
        "text": "\\(2 × 2 × 2 × 2 × 3 × 3 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 2 × 2 × 3 × 3 × 3\\). Counted the three 3s and three of the 2s as a group and ignored the fourth \\(2\\). A cube needs every prime in a multiple of three copies, and four 2s is not.",
        "misconceptionId": "G8-COUNT:r11-A"
      },
      {
        "text": "\\(2 × 2 × 3 × 3 × 5 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 3 × 3 × 5 × 5\\). Grouped each prime in pairs, which makes a square: \\(2 × 3 × 5 = 30\\) and \\(30 × 30 = 900\\). A cube needs groups of three, not pairs.",
        "misconceptionId": "G8-PRIME:r11-B"
      },
      {
        "text": "\\(2 × 2 × 2 × 2 × 3 × 3 × 5 × 5 × 5\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 2 × 2 × 3 × 3 × 5 × 5 × 5\\). Counted nine numbers in all, a multiple of three, and stopped there. The count for each prime matters, and four 2s and two 3s do not split into threes.",
        "misconceptionId": "G8-MULTIPLES:r11-C"
      },
      {
        "text": "\\(2 × 2 × 2 × 3 × 3 × 3 × 5 × 5 × 5\\)",
        "correct": true,
        "feedback": "Correct. Each prime appears exactly three times, so each makes one group of three, and \\(2 × 3 × 5 = 30\\) with \\(30 × 30 × 30 = 27\\,000\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for picking out the perfect cube from a list by counting the copies of each prime.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COUNT:r11-A",
        "description": "Chose \\(2 × 2 × 2 × 2 × 3 × 3 × 3\\)",
        "rootCause": "Counting Off-By-One — Counted the three 3s and three of the 2s as a group and ignored the fourth \\(2\\).",
        "remediation": "A cube needs every prime in a multiple of three copies, and four 2s is not."
      },
      {
        "misconceptionId": "G8-PRIME:r11-B",
        "description": "Chose \\(2 × 2 × 3 × 3 × 5 × 5\\)",
        "rootCause": "Prime Number Misidentified (1, Odd Numbers) — Grouped each prime in pairs, which makes a square: \\(2 × 3 × 5 = 30\\) and \\(30 × 30 = 900\\).",
        "remediation": "A cube needs groups of three, not pairs."
      },
      {
        "misconceptionId": "G8-MULTIPLES:r11-C",
        "description": "Chose \\(2 × 2 × 2 × 2 × 3 × 3 × 5 × 5 × 5\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Counted nine numbers in all, a multiple of three, and stopped there.",
        "remediation": "The count for each prime matters, and four 2s and two 3s do not split into threes."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A number is \\(2\\) with index \\(12\\). Find its cube root.",
    "options": [
      {
        "text": "cube root \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 3 = 4\\), so the cube root is \\(2\\) with index \\(4\\), and \\(2 × 2 × 2 × 2 = 16\\). Check: \\(16 × 16 × 16 = 4\\,096\\), which is \\(2\\) with index \\(12\\)."
      },
      {
        "text": "cube root \\(24\\)",
        "correct": false,
        "feedback": "Chose cube root \\(24\\). Multiplied the base \\(2\\) by the index \\(12\\) to get \\(24\\), but \\(24 × 24 × 24 = 13\\,824\\), which is not \\(4\\,096\\).",
        "misconceptionId": "G8-INDEX:r12-B"
      },
      {
        "text": "cube root \\(4\\)",
        "correct": false,
        "feedback": "Chose cube root \\(4\\). Divided the index \\(12\\) by \\(3\\) to get \\(4\\) and stopped, giving only the new index. \\(2\\) with index \\(4\\) means \\(2 × 2 × 2 × 2 = 16\\).",
        "misconceptionId": "G8-INDEX:r12-C"
      },
      {
        "text": "cube root \\(64\\)",
        "correct": false,
        "feedback": "Chose cube root \\(64\\). Halved the index \\(12\\) to \\(6\\), which takes a square root: \\(2\\) with index \\(6 = 64\\). A cube root divides the index by \\(3\\).",
        "misconceptionId": "G8-INDEX:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the cube root of a number that is also a square, starting from its square root.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INDEX:r12-B",
        "description": "Chose cube root \\(24\\)",
        "rootCause": "Power Worked as Base Times Index — Multiplied the base \\(2\\) by the index \\(12\\) to get \\(24\\), but \\(24 × 24 × 24 = 13\\,824\\), which is not \\(4\\,096\\).",
        "remediation": "The index counts how many times the base is multiplied: 3⁴ = 3 × 3 × 3 × 3 = 81, not 3 × 4."
      },
      {
        "misconceptionId": "G8-INDEX:r12-C",
        "description": "Chose cube root \\(4\\)",
        "rootCause": "Power Worked as Base Times Index — Divided the index \\(12\\) by \\(3\\) to get \\(4\\) and stopped, giving only the new index.",
        "remediation": "\\(2\\) with index \\(4\\) means \\(2 × 2 × 2 × 2 = 16\\)."
      },
      {
        "misconceptionId": "G8-INDEX:r12-D",
        "description": "Chose cube root \\(64\\)",
        "rootCause": "Power Worked as Base Times Index — Halved the index \\(12\\) to \\(6\\), which takes a square root: \\(2\\) with index \\(6 = 64\\).",
        "remediation": "A cube root divides the index by \\(3\\)."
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
  title: "Number Theory — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Square numbers, square roots, cubes and cube roots, numbers in general form, divisibility by reasoning, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: square numbers and square roots, cubes and cube roots, numbers in general form, divisibility by reasoning, and problems that need two of these at once. Write your working on paper before you choose. Powers are written 2², 3³ and a larger index in words; √ is the square root and ∛ the cube root. Numbers of four digits or more have commas, for example 4,356. A box ☐ is a missing digit; a, b and c stand for digits. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
