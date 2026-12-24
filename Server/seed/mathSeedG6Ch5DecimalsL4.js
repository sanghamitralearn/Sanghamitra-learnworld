// Decimals — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-decimals-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch5DecimalsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-5-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Decimal place value and reading",
  "C2": "Comparing, ordering and rounding decimals",
  "C3": "Adding and subtracting decimals",
  "C4": "Multiplying and dividing decimals by powers of ten and by whole numbers",
  "C5": "Estimating, checking and easier calculations with decimals",
  "C6": "Mixed and multi-step decimal problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "tier": "H",
    "question": "From \\(1\\) kg to \\(2\\) kg are \\(5\\) equal steps. What is \\(3\\) steps up?",
    "options": [
      {
        "text": "\\(1.6\\) kg",
        "correct": true,
        "feedback": "Correct. Five equal steps cover \\(1\\) kg, so one step is \\(1 ÷ 5 = 0.2\\) kg. Three steps of \\(0.2\\) make \\(0.6\\), so the mass is \\(1.6\\) kg."
      },
      {
        "text": "\\(1.2\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.2\\) kg. Moved only one step of \\(0.2\\) kg from \\(1\\) kg, not \\(3\\) steps. Three steps of \\(0.2\\) make \\(0.6\\), so \\(1.6\\) kg.",
        "misconceptionId": "G6-SHIFT10:w1-B"
      },
      {
        "text": "\\(1.75\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.75\\) kg. Divided \\(1\\) by \\(4\\), so each step was \\(0.25\\) kg, and \\(3\\) steps gave \\(0.75\\) kg. There are \\(5\\) steps, so each is \\(0.2\\) kg.",
        "misconceptionId": "G6-DECALIGN:w1-C"
      },
      {
        "text": "\\(1.3\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.3\\) kg. Took each step as \\(0.1\\) kg, so \\(3\\) steps reach \\(1.3\\) kg. Five equal steps cover \\(1\\) kg, so each is \\(0.2\\) kg.",
        "misconceptionId": "G6-DECALIGN:w1-D"
      }
    ],
    "retryHint": "Find how big one step is, then count up that many steps from the start.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w1-B",
        "description": "Chose \\(1.2\\) kg",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved only one step of \\(0.2\\) kg from \\(1\\) kg, not \\(3\\) steps.",
        "remediation": "Three steps of \\(0.2\\) make \\(0.6\\), so \\(1.6\\) kg."
      },
      {
        "misconceptionId": "G6-DECALIGN:w1-C",
        "description": "Chose \\(1.75\\) kg",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Divided \\(1\\) by \\(4\\), so each step was \\(0.25\\) kg, and \\(3\\) steps gave \\(0.75\\) kg.",
        "remediation": "There are \\(5\\) steps, so each is \\(0.2\\) kg."
      },
      {
        "misconceptionId": "G6-DECALIGN:w1-D",
        "description": "Chose \\(1.3\\) kg",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took each step as \\(0.1\\) kg, so \\(3\\) steps reach \\(1.3\\) kg.",
        "remediation": "Five equal steps cover \\(1\\) kg, so each is \\(0.2\\) kg."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "tier": "C",
    "question": "Half of \\(0.8\\) metres is multiplied by what to make \\(40\\) metres?",
    "options": [
      {
        "text": "multiply by \\(10\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(10\\). Moved the point one place right from \\(0.4\\), which gives \\(4\\) and not \\(40\\): \\(0.4 × 10 = 4\\). Two places are needed: \\(0.4 × 100 = 40\\).",
        "misconceptionId": "G6-SHIFT10:w2-A"
      },
      {
        "text": "multiply by \\(100\\)",
        "correct": true,
        "feedback": "Correct. Half of \\(0.8\\) is \\(0.8 ÷ 2 = 0.4\\). The point then moves two places right: \\(0.4 × 100 = 40\\)."
      },
      {
        "text": "multiply by \\(50\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(50\\). Skipped the halving and worked from \\(0.8\\): \\(0.8 × 50 = 40\\). The half is \\(0.4\\), and \\(0.4 × 100 = 40\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-C"
      },
      {
        "text": "multiply by \\(25\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(25\\). Doubled \\(0.8\\) to \\(1.6\\) instead of halving it: \\(1.6 × 25 = 40\\). Half of \\(0.8\\) is \\(0.8 ÷ 2 = 0.4\\), and \\(0.4 × 100 = 40\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-D"
      }
    ],
    "retryHint": "Find the half first, then ask how many places the point must move to reach \\(40\\).",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond a given multiplier to finding the missing multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w2-A",
        "description": "Chose multiply by \\(10\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place right from \\(0.4\\), which gives \\(4\\) and not \\(40\\): \\(0.4 × 10 = 4\\).",
        "remediation": "Two places are needed: \\(0.4 × 100 = 40\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-C",
        "description": "Chose multiply by \\(50\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Skipped the halving and worked from \\(0.8\\): \\(0.8 × 50 = 40\\).",
        "remediation": "The half is \\(0.4\\), and \\(0.4 × 100 = 40\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-D",
        "description": "Chose multiply by \\(25\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(0.8\\) to \\(1.6\\) instead of halving it: \\(1.6 × 25 = 40\\).",
        "remediation": "Half of \\(0.8\\) is \\(0.8 ÷ 2 = 0.4\\), and \\(0.4 × 100 = 40\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "tier": "C",
    "question": "Which distance rounds to \\(6.3\\) km, to one decimal place?",
    "options": [
      {
        "text": "\\(6.21\\) km",
        "correct": false,
        "feedback": "Chose \\(6.21\\) km. Rounded up because a digit follows the tenths place, \\(6.2 + 0.1 = 6.3\\), but a hundredths digit of \\(1\\) is below \\(5\\), so \\(6.21\\) stays \\(6.2\\).",
        "misconceptionId": "G6-ROUND:w3-A"
      },
      {
        "text": "\\(6.36\\) km",
        "correct": false,
        "feedback": "Chose \\(6.36\\) km. Cut the \\(6\\) off to leave \\(6.3\\), but \\(6\\) hundredths is \\(5\\) or more, so \\(6.36\\) rounds up to \\(6.4\\).",
        "misconceptionId": "G6-ROUND:w3-B"
      },
      {
        "text": "\\(6.27\\) km",
        "correct": true,
        "feedback": "Correct. The hundredths digit \\(7\\) is \\(5\\) or more, so \\(6.2\\) rounds up to \\(6.3\\) km."
      },
      {
        "text": "\\(6.35\\) km",
        "correct": false,
        "feedback": "Chose \\(6.35\\) km. Rounded the halfway digit \\(5\\) down to leave \\(6.3\\), but a \\(5\\) rounds up, so \\(6.35\\) gives \\(6.4\\).",
        "misconceptionId": "G6-ROUND:w3-D"
      }
    ],
    "retryHint": "Write the two tenths each distance sits between, then pick the nearer.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w3-A",
        "description": "Chose \\(6.21\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded up because a digit follows the tenths place, \\(6.2 + 0.1 = 6.3\\), but a hundredths digit of \\(1\\) is below \\(5\\), so \\(6.21\\) stays \\(6.2\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w3-B",
        "description": "Chose \\(6.36\\) km",
        "rootCause": "Rounding or Significant Figures Error — Cut the \\(6\\) off to leave \\(6.3\\), but \\(6\\) hundredths is \\(5\\) or more, so \\(6.36\\) rounds up to \\(6.4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w3-D",
        "description": "Chose \\(6.35\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway digit \\(5\\) down to leave \\(6.3\\), but a \\(5\\) rounds up, so \\(6.35\\) gives \\(6.4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "S",
    "question": "Ali says \\(7.2 − 3.5 = 3.7\\). Which sum checks it?",
    "options": [
      {
        "text": "\\(7.2 + 3.5 = 10.7\\)",
        "correct": false,
        "feedback": "Chose \\(7.2 + 3.5 = 10.7\\). Added the number taken away to the starting number, which makes it bigger and checks nothing. Adding back to the answer, \\(3.7 + 3.5 = 7.2\\), returns to the start.",
        "misconceptionId": "G6-COMPARE:w4-A"
      },
      {
        "text": "\\(3.7 + 7.2 = 10.9\\)",
        "correct": false,
        "feedback": "Chose \\(3.7 + 7.2 = 10.9\\). Added the answer to the starting number, \\(3.7 + 7.2 = 10.9\\), which does not use the amount taken away. Adding back \\(3.5\\) gives \\(3.7 + 3.5 = 7.2\\).",
        "misconceptionId": "G6-WORKBACK:w4-B"
      },
      {
        "text": "\\(3.7 − 3.5 = 0.2\\)",
        "correct": false,
        "feedback": "Chose \\(3.7 − 3.5 = 0.2\\). Subtracted again, \\(3.7 − 3.5 = 0.2\\), but repeating the operation does not undo it. Adding back, \\(3.7 + 3.5 = 7.2\\), returns to the start.",
        "misconceptionId": "G6-RATIO:w4-C"
      },
      {
        "text": "\\(3.7 + 3.5 = 7.2\\)",
        "correct": true,
        "feedback": "Correct. Undo the subtraction by adding back: \\(3.7 + 3.5 = 7.2\\), the number he started with."
      }
    ],
    "retryHint": "Which operation undoes taking away? Use it on his answer and on the number taken away.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w4-A",
        "description": "Chose \\(7.2 + 3.5 = 10.7\\)",
        "rootCause": "Values Not Actually Compared — Added the number taken away to the starting number, which makes it bigger and checks nothing.",
        "remediation": "Adding back to the answer, \\(3.7 + 3.5 = 7.2\\), returns to the start."
      },
      {
        "misconceptionId": "G6-WORKBACK:w4-B",
        "description": "Chose \\(3.7 + 7.2 = 10.9\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the answer to the starting number, \\(3.7 + 7.2 = 10.9\\), which does not use the amount taken away.",
        "remediation": "Adding back \\(3.5\\) gives \\(3.7 + 3.5 = 7.2\\)."
      },
      {
        "misconceptionId": "G6-RATIO:w4-C",
        "description": "Chose \\(3.7 − 3.5 = 0.2\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted again, \\(3.7 − 3.5 = 0.2\\), but repeating the operation does not undo it.",
        "remediation": "Adding back, \\(3.7 + 3.5 = 7.2\\), returns to the start."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "C",
    "question": "How many kg added to \\(4.35\\) kg make \\(8.1\\) kg?",
    "options": [
      {
        "text": "\\(12.45\\) kg",
        "correct": false,
        "feedback": "Chose \\(12.45\\) kg. Added the two masses, \\(4.35 + 8.1 = 12.45\\), instead of finding the gap. The amount added is less than \\(8.1\\) kg.",
        "misconceptionId": "G6-WRONGOP:w5-A"
      },
      {
        "text": "\\(3.66\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.66\\) kg. Lined the digits up from the right, reading \\(8.1\\) as \\(8.01\\): \\(8.01 − 4.35 = 3.66\\). The \\(1\\) is in the tenths place, so \\(8.1\\) is \\(8.10\\) and \\(8.10 − 4.35 = 3.75\\).",
        "misconceptionId": "G6-DECPLACE:w5-B"
      },
      {
        "text": "\\(4.25\\) kg",
        "correct": false,
        "feedback": "Chose \\(4.25\\) kg. Subtracted the smaller digit from the larger in each column, \\(8 − 4 = 4\\), \\(3 − 1 = 2\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, so \\(8.10 − 4.35 = 3.75\\).",
        "misconceptionId": "G6-BORROW:w5-C"
      },
      {
        "text": "\\(3.75\\) kg",
        "correct": true,
        "feedback": "Correct. The amount added is the total minus the start, \\(8.10 − 4.35 = 3.75\\), and \\(4.35 + 3.75 = 8.10\\) checks."
      }
    ],
    "retryHint": "Ask what must be taken from the total to leave the starting amount, then write both with the same number of places.",
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w5-A",
        "description": "Chose \\(12.45\\) kg",
        "rootCause": "Wrong Operation Substituted — Added the two masses, \\(4.35 + 8.1 = 12.45\\), instead of finding the gap.",
        "remediation": "The amount added is less than \\(8.1\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:w5-B",
        "description": "Chose \\(3.66\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(8.1\\) as \\(8.01\\): \\(8.01 − 4.35 = 3.66\\).",
        "remediation": "The \\(1\\) is in the tenths place, so \\(8.1\\) is \\(8.10\\) and \\(8.10 − 4.35 = 3.75\\)."
      },
      {
        "misconceptionId": "G6-BORROW:w5-C",
        "description": "Chose \\(4.25\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(8 − 4 = 4\\), \\(3 − 1 = 2\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, so \\(8.10 − 4.35 = 3.75\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "tier": "H",
    "question": "Check: \\(0.8\\) litres = \\(80\\) ml; \\(80 ÷ 4 = 20\\). Which line is wrong?",
    "options": [
      {
        "text": "the division line",
        "correct": false,
        "feedback": "Chose the division line. Checked \\(80 ÷ 4 = 20\\), which is right for the \\(80\\) it was given; the slip is earlier, \\(0.8\\) litres = \\(0.8 × 1000 = 800\\) ml.",
        "misconceptionId": "G6-ARITH:w6-A"
      },
      {
        "text": "the conversion to millilitres",
        "correct": true,
        "feedback": "Correct. \\(0.8\\) litres = \\(0.8 × 1000 = 800\\) ml, not \\(80\\) ml, so the conversion is wrong; \\(80 ÷ 4 = 20\\) is right for the \\(80\\) it starts from."
      },
      {
        "text": "both lines",
        "correct": false,
        "feedback": "Chose both lines. Found the real slip, \\(0.8 × 1000 = 800\\), but also divided \\(80\\) by \\(4\\) and got \\(2\\) by dropping the zero, so doubted \\(20\\); \\(80 ÷ 4 = 20\\) is right, since \\(4 × 20 = 80\\).",
        "misconceptionId": "G6-DECPLACE:w6-C"
      },
      {
        "text": "neither line",
        "correct": false,
        "feedback": "Chose neither line. Multiplied \\(0.8 × 100 = 80\\), using \\(100\\) ml for a litre as for centimetres in a metre, the same slip as the working, so \\(80\\) looked right; a litre is \\(1000\\) ml, so \\(0.8 × 1000 = 800\\).",
        "misconceptionId": "G6-ARITH:w6-D"
      }
    ],
    "retryHint": "Work out how many millilitres make one litre, then use it on the \\(0.8\\).",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ARITH:w6-A",
        "description": "Chose the division line",
        "rootCause": "Computation Error — Checked \\(80 ÷ 4 = 20\\), which is right for the \\(80\\) it was given; the slip is earlier, \\(0.8\\) litres = \\(0.8 × 1000 = 800\\) ml.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-DECPLACE:w6-C",
        "description": "Chose both lines",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Found the real slip, \\(0.8 × 1000 = 800\\), but also divided \\(80\\) by \\(4\\) and got \\(2\\) by dropping the zero, so doubted \\(20\\); \\(80 ÷ 4 = 20\\) is right, since \\(4 × 20 = 80\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-ARITH:w6-D",
        "description": "Chose neither line",
        "rootCause": "Computation Error — Multiplied \\(0.8 × 100 = 80\\), using \\(100\\) ml for a litre as for centimetres in a metre, the same slip as the working, so \\(80\\) looked right; a litre is \\(1000\\) ml, so \\(0.8 × 1000 = 800\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "tier": "C",
    "question": "Which fraction of a litre is \\(0.029\\) litres?",
    "options": [
      {
        "text": "\\(\\frac{29}{1000}\\) of a litre",
        "correct": true,
        "feedback": "Correct. The last digit \\(9\\) is in the thousandths place, so \\(0.029\\) is \\(29\\) thousandths, which is \\(\\frac{29}{1000}\\) of a litre."
      },
      {
        "text": "\\(\\frac{29}{10}\\) of a litre",
        "correct": false,
        "feedback": "Chose \\(\\frac{29}{10}\\) of a litre. Used tenths, the first place after the point. The last digit is in the third place, so the denominator is \\(1000\\).",
        "misconceptionId": "G6-DECPLACE:w7-B"
      },
      {
        "text": "\\(\\frac{209}{1000}\\) of a litre",
        "correct": false,
        "feedback": "Chose \\(\\frac{209}{1000}\\) of a litre. Moved the \\(0\\) between the \\(2\\) and the \\(9\\) when writing the numerator. The digits \\(029\\) give \\(29\\) as the numerator, so \\(\\frac{29}{1000}\\).",
        "misconceptionId": "G6-SHIFT10:w7-C"
      },
      {
        "text": "\\(\\frac{29}{100}\\) of a litre",
        "correct": false,
        "feedback": "Chose \\(\\frac{29}{100}\\) of a litre. Used hundredths because two digits follow the zero. The last digit is in the third place, so the denominator is \\(1000\\).",
        "misconceptionId": "G6-DECPLACE:w7-D"
      }
    ],
    "retryHint": "Name the place of the last digit; that gives the denominator.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w7-B",
        "description": "Chose \\(\\frac{29}{10}\\) of a litre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used tenths, the first place after the point.",
        "remediation": "The last digit is in the third place, so the denominator is \\(1000\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:w7-C",
        "description": "Chose \\(\\frac{209}{1000}\\) of a litre",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the \\(0\\) between the \\(2\\) and the \\(9\\) when writing the numerator.",
        "remediation": "The digits \\(029\\) give \\(29\\) as the numerator, so \\(\\frac{29}{1000}\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w7-D",
        "description": "Chose \\(\\frac{29}{100}\\) of a litre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used hundredths because two digits follow the zero.",
        "remediation": "The last digit is in the third place, so the denominator is \\(1000\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "H",
    "question": "Estimate: \\(6\\) pens at ₹\\(8.95\\) taken from ₹\\(89.40\\). Round to whole rupees.",
    "options": [
      {
        "text": "₹\\(35.70\\)",
        "correct": false,
        "feedback": "Chose ₹\\(35.70\\). Worked with the exact amounts, \\(6 × 8.95 = 53.70\\) and \\(89.40 − 53.70 = 35.70\\), without rounding; rounding first gives \\(90\\) and \\(6 × 9 = 54\\), and \\(90 − 54 = 36\\).",
        "misconceptionId": "G6-ROUND:w8-A"
      },
      {
        "text": "₹\\(81\\)",
        "correct": false,
        "feedback": "Chose ₹\\(81\\). Took off one pen's rounded price, \\(90 − 9 = 81\\), instead of six; \\(6 × 9 = 54\\), and \\(90 − 54 = 36\\).",
        "misconceptionId": "G6-ROUND:w8-B"
      },
      {
        "text": "₹\\(36\\)",
        "correct": true,
        "feedback": "Correct. ₹\\(89.40\\) rounds to ₹\\(90\\) and ₹\\(8.95\\) rounds to ₹\\(9\\); \\(6 × 9 = 54\\), then \\(90 − 54 = 36\\)."
      },
      {
        "text": "₹\\(41\\)",
        "correct": false,
        "feedback": "Chose ₹\\(41\\). Cut each amount down instead of rounding, \\(89\\) and \\(8\\), then \\(6 × 8 = 48\\) and \\(89 − 48 = 41\\); ₹\\(89.40\\) is nearer \\(90\\) and ₹\\(8.95\\) is nearer \\(9\\), so \\(6 × 9 = 54\\) and \\(90 − 54 = 36\\).",
        "misconceptionId": "G6-ROUND:w8-D"
      }
    ],
    "retryHint": "Round each amount to a whole rupee first, then find the cost of the pens, then take it away.",
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w8-A",
        "description": "Chose ₹\\(35.70\\)",
        "rootCause": "Rounding or Significant Figures Error — Worked with the exact amounts, \\(6 × 8.95 = 53.70\\) and \\(89.40 − 53.70 = 35.70\\), without rounding; rounding first gives \\(90\\) and \\(6 × 9 = 54\\), and \\(90 − 54 = 36\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w8-B",
        "description": "Chose ₹\\(81\\)",
        "rootCause": "Rounding or Significant Figures Error — Took off one pen's rounded price, \\(90 − 9 = 81\\), instead of six; \\(6 × 9 = 54\\), and \\(90 − 54 = 36\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w8-D",
        "description": "Chose ₹\\(41\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut each amount down instead of rounding, \\(89\\) and \\(8\\), then \\(6 × 8 = 48\\) and \\(89 − 48 = 41\\); ₹\\(89.40\\) is nearer \\(90\\) and ₹\\(8.95\\) is nearer \\(9\\), so \\(6 × 9 = 54\\) and \\(90 − 54 = 36\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "tier": "S",
    "question": "Length between \\(7\\) m and \\(8\\) m: \\(3\\) tenths, \\(5\\) thousandths, nothing else. In metres?",
    "options": [
      {
        "text": "\\(7.35\\) metres",
        "correct": false,
        "feedback": "Chose \\(7.35\\) metres. Wrote the \\(3\\) and the \\(5\\) side by side, skipping the \\(0\\) hundredths. The \\(5\\) must sit in the third place after the point, so \\(7.305\\) metres.",
        "misconceptionId": "G6-DECPLACE:d1-A"
      },
      {
        "text": "\\(7.53\\) metres",
        "correct": false,
        "feedback": "Chose \\(7.53\\) metres. Wrote the thousandths digit before the tenths digit. The \\(3\\) tenths come first after the point, then \\(0\\) hundredths, then the \\(5\\), so \\(7.305\\) metres.",
        "misconceptionId": "G6-DECPLACE:d1-B"
      },
      {
        "text": "\\(7.035\\) metres",
        "correct": false,
        "feedback": "Chose \\(7.035\\) metres. Put a \\(0\\) in the tenths because the \\(3\\) was not in the first place. The \\(3\\) tenths belong in the first place after the point, so \\(7.305\\) metres.",
        "misconceptionId": "G6-DECPLACE:d1-C"
      },
      {
        "text": "\\(7.305\\) metres",
        "correct": true,
        "feedback": "Correct. Tenths \\(3\\), hundredths \\(0\\) since nothing else is given, thousandths \\(5\\), after the whole number \\(7\\), give \\(7.305\\) metres."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d1-A",
        "description": "Chose \\(7.35\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(3\\) and the \\(5\\) side by side, skipping the \\(0\\) hundredths.",
        "remediation": "The \\(5\\) must sit in the third place after the point, so \\(7.305\\) metres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-B",
        "description": "Chose \\(7.53\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the thousandths digit before the tenths digit.",
        "remediation": "The \\(3\\) tenths come first after the point, then \\(0\\) hundredths, then the \\(5\\), so \\(7.305\\) metres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-C",
        "description": "Chose \\(7.035\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put a \\(0\\) in the tenths because the \\(3\\) was not in the first place.",
        "remediation": "The \\(3\\) tenths belong in the first place after the point, so \\(7.305\\) metres."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "tier": "S",
    "question": "Pipe A is \\(0.65\\) metres. Pipe B is \\(8\\) times as long. B's length?",
    "options": [
      {
        "text": "\\(5.2\\) metres",
        "correct": true,
        "feedback": "Correct. \\(65 × 8 = 520\\), and \\(0.65\\) has two decimal places, so \\(0.65 × 8 = 5.2\\)."
      },
      {
        "text": "\\(8.65\\) metres",
        "correct": false,
        "feedback": "Chose \\(8.65\\) metres. Added \\(8\\) to \\(0.65\\) as if \"times as long\" meant \\(8\\) more: \\(0.65 + 8 = 8.65\\). Eight times as long means eight lengths: \\(0.65 × 8 = 5.2\\).",
        "misconceptionId": "G6-WRONGOP:d2-B"
      },
      {
        "text": "\\(4.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.8\\) metres. Multiplied only the \\(6\\) tenths by \\(8\\) and dropped the \\(5\\) hundredths: \\(0.6 × 8 = 4.8\\). The \\(5\\) hundredths count too: \\(0.05 × 8 = 0.4\\), and \\(4.8 + 0.4 = 5.2\\).",
        "misconceptionId": "G6-DECPLACE:d2-C"
      },
      {
        "text": "\\(0.52\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.52\\) metres. Multiplied \\(65\\) by \\(8\\) to get \\(520\\), then put the point three places from the right instead of two: \\(65 × 8 = 520\\). With two decimal places \\(520\\) becomes \\(5.20\\): \\(0.65 × 8 = 5.2\\).",
        "misconceptionId": "G6-SHIFT10:d2-D"
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6, extended here beyond a mental fact.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d2-B",
        "description": "Chose \\(8.65\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(8\\) to \\(0.65\\) as if \"times as long\" meant \\(8\\) more: \\(0.65 + 8 = 8.65\\).",
        "remediation": "Eight times as long means eight lengths: \\(0.65 × 8 = 5.2\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d2-C",
        "description": "Chose \\(4.8\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied only the \\(6\\) tenths by \\(8\\) and dropped the \\(5\\) hundredths: \\(0.6 × 8 = 4.8\\).",
        "remediation": "The \\(5\\) hundredths count too: \\(0.05 × 8 = 0.4\\), and \\(4.8 + 0.4 = 5.2\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d2-D",
        "description": "Chose \\(0.52\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(65\\) by \\(8\\) to get \\(520\\), then put the point three places from the right instead of two: \\(65 × 8 = 520\\).",
        "remediation": "With two decimal places \\(520\\) becomes \\(5.20\\): \\(0.65 × 8 = 5.2\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "tier": "T",
    "question": "Which of \\(2.449\\); \\(2.45\\); \\(2.451\\) round to \\(2.5\\), to the nearest tenth?",
    "options": [
      {
        "text": "All three",
        "correct": false,
        "feedback": "Chose All three. Rounded \\(2.449\\) up to \\(2.45\\) first and then up to \\(2.5\\), but only the hundredths digit decides, and for \\(2.449\\) it is \\(4\\).",
        "misconceptionId": "G6-ROUND:d3-A"
      },
      {
        "text": "\\(2.45\\) and \\(2.451\\)",
        "correct": true,
        "feedback": "Correct. The hundredths digits are \\(4\\), \\(5\\) and \\(5\\): \\(2.449\\) stays at \\(2.4\\), while \\(2.45\\) and \\(2.451\\) round up to \\(2.5\\)."
      },
      {
        "text": "\\(2.451\\) only",
        "correct": false,
        "feedback": "Chose \\(2.451\\) only. Rounded the halfway number \\(2.45\\) down, as if a \\(5\\) needed more digits after it, but a hundredths digit of \\(5\\) rounds up.",
        "misconceptionId": "G6-ROUND:d3-C"
      },
      {
        "text": "None of them",
        "correct": false,
        "feedback": "Chose None of them. Cut each number at the tenths digit, \\(2.4\\), without rounding, but \\(2.45\\) and \\(2.451\\) have hundredths digit \\(5\\), so they round up.",
        "misconceptionId": "G6-ROUND:d3-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d3-A",
        "description": "Chose All three",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.449\\) up to \\(2.45\\) first and then up to \\(2.5\\), but only the hundredths digit decides, and for \\(2.449\\) it is \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d3-C",
        "description": "Chose \\(2.451\\) only",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway number \\(2.45\\) down, as if a \\(5\\) needed more digits after it, but a hundredths digit of \\(5\\) rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d3-D",
        "description": "Chose None of them",
        "rootCause": "Rounding or Significant Figures Error — Cut each number at the tenths digit, \\(2.4\\), without rounding, but \\(2.45\\) and \\(2.451\\) have hundredths digit \\(5\\), so they round up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "H",
    "question": "Which route finds \\(4.97 × 6\\) exactly and easily?",
    "options": [
      {
        "text": "multiply \\(5\\) by \\(6\\), then subtract \\(0.03\\)",
        "correct": false,
        "feedback": "Chose multiply \\(5\\) by \\(6\\), then subtract \\(0.03\\). Subtracted the gap only once, but \\(4.97\\) is counted six times in the product. \\(0.03 × 6 = 0.18\\), so \\(30 − 0.18 = 29.82\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-A"
      },
      {
        "text": "round \\(4.97\\) to \\(5\\), then multiply by \\(6\\)",
        "correct": false,
        "feedback": "Chose round \\(4.97\\) to \\(5\\), then multiply by \\(6\\). Rounded and multiplied, \\(5 × 6 = 30\\), and stopped, which is an estimate and not the exact product. The exact product is \\(30 − 0.18 = 29.82\\).",
        "misconceptionId": "G6-ROUND:d4-B"
      },
      {
        "text": "multiply \\(5\\) by \\(6\\), then subtract \\(0.18\\)",
        "correct": true,
        "feedback": "Correct. \\(4.97\\) is \\(0.03\\) less than \\(5\\), so \\(5 × 6 = 30\\) is \\(0.03 × 6 = 0.18\\) too big, and \\(30 − 0.18 = 29.82\\)."
      },
      {
        "text": "multiply \\(5\\) by \\(6\\), then add \\(0.18\\)",
        "correct": false,
        "feedback": "Chose multiply \\(5\\) by \\(6\\), then add \\(0.18\\). Added the correction where it should come off: \\(4.97\\) is less than \\(5\\), so the product is less than \\(30\\). Taking it off gives \\(30 − 0.18 = 29.82\\).",
        "misconceptionId": "G6-COMPENSATE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d4-A",
        "description": "Chose multiply \\(5\\) by \\(6\\), then subtract \\(0.03\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the gap only once, but \\(4.97\\) is counted six times in the product.",
        "remediation": "\\(0.03 × 6 = 0.18\\), so \\(30 − 0.18 = 29.82\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d4-B",
        "description": "Chose round \\(4.97\\) to \\(5\\), then multiply by \\(6\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded and multiplied, \\(5 × 6 = 30\\), and stopped, which is an estimate and not the exact product.",
        "remediation": "The exact product is \\(30 − 0.18 = 29.82\\)."
      },
      {
        "misconceptionId": "G6-COMPENSATE:d4-D",
        "description": "Chose multiply \\(5\\) by \\(6\\), then add \\(0.18\\)",
        "rootCause": "Rounded Then Compensated Wrongly (Near Whole Numbers) — Added the correction where it should come off: \\(4.97\\) is less than \\(5\\), so the product is less than \\(30\\).",
        "remediation": "Taking it off gives \\(30 − 0.18 = 29.82\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "C",
    "question": "Start with \\(5.3\\) litres. Remove \\(1.75\\) litres, then add \\(0.6\\) litres. Result?",
    "options": [
      {
        "text": "\\(3.88\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.88\\) litres. Lined the digits up from the right, reading \\(5.3\\) as \\(5.03\\): \\(5.03 − 1.75 = 3.28\\) and \\(3.28 + 0.6 = 3.88\\). The \\(3\\) is in the tenths place, so \\(5.3\\) is \\(5.30\\) and \\(5.30 − 1.75 = 3.55\\).",
        "misconceptionId": "G6-DECPLACE:d5-A"
      },
      {
        "text": "\\(4.15\\) litres",
        "correct": true,
        "feedback": "Correct. \\(5.30 − 1.75 = 3.55\\), and \\(3.55 + 0.60 = 4.15\\)."
      },
      {
        "text": "\\(3.61\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.61\\) litres. Subtracted \\(5.30 − 1.75 = 3.55\\), then added \\(0.6\\) as if it were \\(0.06\\): \\(3.55 + 0.06 = 3.61\\). The \\(6\\) is in the tenths place, so \\(0.6\\) is \\(0.60\\) and \\(3.55 + 0.60 = 4.15\\).",
        "misconceptionId": "G6-DECPLACE:d5-C"
      },
      {
        "text": "\\(2.95\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.95\\) litres. Subtracted both amounts, \\(5.30 − 1.75 = 3.55\\) and \\(3.55 − 0.6 = 2.95\\), reading the second step as another removal. The stem says to add \\(0.6\\), so \\(3.55 + 0.6 = 4.15\\).",
        "misconceptionId": "G6-WORKBACK:d5-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d5-A",
        "description": "Chose \\(3.88\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(5.3\\) as \\(5.03\\): \\(5.03 − 1.75 = 3.28\\) and \\(3.28 + 0.6 = 3.88\\).",
        "remediation": "The \\(3\\) is in the tenths place, so \\(5.3\\) is \\(5.30\\) and \\(5.30 − 1.75 = 3.55\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d5-C",
        "description": "Chose \\(3.61\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted \\(5.30 − 1.75 = 3.55\\), then added \\(0.6\\) as if it were \\(0.06\\): \\(3.55 + 0.06 = 3.61\\).",
        "remediation": "The \\(6\\) is in the tenths place, so \\(0.6\\) is \\(0.60\\) and \\(3.55 + 0.60 = 4.15\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:d5-D",
        "description": "Chose \\(2.95\\) litres",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted both amounts, \\(5.30 − 1.75 = 3.55\\) and \\(3.55 − 0.6 = 2.95\\), reading the second step as another removal.",
        "remediation": "The stem says to add \\(0.6\\), so \\(3.55 + 0.6 = 4.15\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "tier": "T",
    "question": "\\(3\\) pens at ₹\\(4.50\\) and a ruler at \\(75\\) paise. Pay ₹\\(20\\). Change?",
    "options": [
      {
        "text": "₹\\(6.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6.50\\). Multiplied the pens, \\(3 × 4.50 = 13.50\\), and took that from \\(20\\), \\(20 − 13.50 = 6.50\\), leaving out the ruler; the ruler costs \\(0.75\\) more, \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-A"
      },
      {
        "text": "₹\\(4.25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4.25\\). Multiplied the ruler by \\(3\\) as well, \\(3 × 0.75 = 2.25\\), so the cost was \\(13.50 + 2.25 = 15.75\\) and \\(20 − 15.75 = 4.25\\); only the pens come in threes, and \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-B"
      },
      {
        "text": "₹\\(14.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(14.75\\). Counted one pen, \\(4.50 + 0.75 = 5.25\\), and took that from \\(20\\), \\(20 − 5.25 = 14.75\\); there are \\(3\\) pens, \\(3 × 4.50 = 13.50\\), so the cost is \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "misconceptionId": "G6-DECALIGN:d6-C"
      },
      {
        "text": "₹\\(5.75\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 4.50 = 13.50\\) and \\(75\\) paise is \\(0.75\\) rupees, so the cost is \\(13.50 + 0.75 = 14.25\\), and \\(20 − 14.25 = 5.75\\)."
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d6-A",
        "description": "Chose ₹\\(6.50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the pens, \\(3 × 4.50 = 13.50\\), and took that from \\(20\\), \\(20 − 13.50 = 6.50\\), leaving out the ruler; the ruler costs \\(0.75\\) more, \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-B",
        "description": "Chose ₹\\(4.25\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the ruler by \\(3\\) as well, \\(3 × 0.75 = 2.25\\), so the cost was \\(13.50 + 2.25 = 15.75\\) and \\(20 − 15.75 = 4.25\\); only the pens come in threes, and \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-DECALIGN:d6-C",
        "description": "Chose ₹\\(14.75\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted one pen, \\(4.50 + 0.75 = 5.25\\), and took that from \\(20\\), \\(20 − 5.25 = 14.75\\); there are \\(3\\) pens, \\(3 × 4.50 = 13.50\\), so the cost is \\(13.50 + 0.75 = 14.25\\) and \\(20 − 14.25 = 5.75\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "tier": "S",
    "question": "Marks every \\(0.2\\) m from \\(4\\) m. Which length is \\(7\\) steps on?",
    "options": [
      {
        "text": "\\(5.4\\) m",
        "correct": true,
        "feedback": "Correct. Seven steps of \\(0.2\\) m add \\(1.4\\) m, so the length is \\(4 + 1.4 = 5.4\\) m."
      },
      {
        "text": "\\(5.2\\) m",
        "correct": false,
        "feedback": "Chose \\(5.2\\) m. Counted the starting mark as the first step, so only \\(6\\) steps were taken. Six steps of \\(0.2\\) add \\(1.2\\) m; \\(7\\) steps add \\(1.4\\) m, giving \\(5.4\\) m.",
        "misconceptionId": "G6-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(4.14\\) m",
        "correct": false,
        "feedback": "Chose \\(4.14\\) m. Wrote the \\(1.4\\) m of steps after the \\(4\\) as \\(4.14\\) instead of adding it to \\(4\\). Seven steps of \\(0.2\\) add \\(1.4\\) m, so \\(4 + 1.4\\) is \\(5.4\\) m.",
        "misconceptionId": "G6-OPSWAP:d7-C"
      },
      {
        "text": "\\(4.7\\) m",
        "correct": false,
        "feedback": "Chose \\(4.7\\) m. Took each step as \\(0.1\\) m, so \\(7\\) steps add \\(0.7\\) m. Each step is \\(0.2\\) m, so \\(7\\) steps add \\(1.4\\) m.",
        "misconceptionId": "G6-DECALIGN:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d7-B",
        "description": "Chose \\(5.2\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the starting mark as the first step, so only \\(6\\) steps were taken.",
        "remediation": "Six steps of \\(0.2\\) add \\(1.2\\) m; \\(7\\) steps add \\(1.4\\) m, giving \\(5.4\\) m."
      },
      {
        "misconceptionId": "G6-OPSWAP:d7-C",
        "description": "Chose \\(4.14\\) m",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(1.4\\) m of steps after the \\(4\\) as \\(4.14\\) instead of adding it to \\(4\\).",
        "remediation": "Seven steps of \\(0.2\\) add \\(1.4\\) m, so \\(4 + 1.4\\) is \\(5.4\\) m."
      },
      {
        "misconceptionId": "G6-DECALIGN:d7-D",
        "description": "Chose \\(4.7\\) m",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took each step as \\(0.1\\) m, so \\(7\\) steps add \\(0.7\\) m.",
        "remediation": "Each step is \\(0.2\\) m, so \\(7\\) steps add \\(1.4\\) m."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "tier": "C",
    "question": "A tub holds \\(100\\) times \\(2.5\\) grams. Shared equally among \\(4\\) bowls, each gets?",
    "options": [
      {
        "text": "\\(6.25\\) grams",
        "correct": false,
        "feedback": "Chose \\(6.25\\) grams. Multiplied \\(2.5\\) by \\(10\\) and not \\(100\\), moving the point one place: \\(2.5 × 10 = 25\\), then shared it: \\(25 ÷ 4 = 6.25\\). A hundred needs two places: \\(2.5 × 100 = 250\\).",
        "misconceptionId": "G6-SHIFT10:d8-A"
      },
      {
        "text": "\\(250\\) grams",
        "correct": false,
        "feedback": "Chose \\(250\\) grams. Multiplied \\(2.5\\) by \\(100\\) and never shared the amount among the \\(4\\) bowls: \\(2.5 × 100 = 250\\). Each bowl gets a quarter: \\(250 ÷ 4 = 62.5\\).",
        "misconceptionId": "G6-MULTISTEP:d8-B"
      },
      {
        "text": "\\(62.5\\) grams",
        "correct": true,
        "feedback": "Correct. \\(100\\) times \\(2.5\\) is \\(2.5 × 100 = 250\\). Shared among \\(4\\): \\(250 ÷ 4 = 62.5\\), which is \\(60\\) and \\(2.5\\)."
      },
      {
        "text": "\\(62.2\\) grams",
        "correct": false,
        "feedback": "Chose \\(62.2\\) grams. Divided \\(250\\) by \\(4\\) as \\(62\\) remainder \\(2\\) and wrote the remainder as \\(0.2\\). The remainder \\(2\\) is half of \\(4\\), so it is \\(0.5\\): \\(250 ÷ 4 = 62.5\\).",
        "misconceptionId": "G6-UNITCONV:d8-D"
      }
    ],
    "backward": "Giving a division answer as a decimal, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d8-A",
        "description": "Chose \\(6.25\\) grams",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(2.5\\) by \\(10\\) and not \\(100\\), moving the point one place: \\(2.5 × 10 = 25\\), then shared it: \\(25 ÷ 4 = 6.25\\).",
        "remediation": "A hundred needs two places: \\(2.5 × 100 = 250\\)."
      },
      {
        "misconceptionId": "G6-MULTISTEP:d8-B",
        "description": "Chose \\(250\\) grams",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(2.5\\) by \\(100\\) and never shared the amount among the \\(4\\) bowls: \\(2.5 × 100 = 250\\).",
        "remediation": "Each bowl gets a quarter: \\(250 ÷ 4 = 62.5\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d8-D",
        "description": "Chose \\(62.2\\) grams",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided \\(250\\) by \\(4\\) as \\(62\\) remainder \\(2\\) and wrote the remainder as \\(0.2\\).",
        "remediation": "The remainder \\(2\\) is half of \\(4\\), so it is \\(0.5\\): \\(250 ÷ 4 = 62.5\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "tier": "H",
    "question": "Which list is in order, greatest first?",
    "options": [
      {
        "text": "\\(3.08\\); \\(3.081\\); \\(3.17\\); \\(3.7\\)",
        "correct": false,
        "feedback": "Chose \\(3.08\\); \\(3.081\\); \\(3.17\\); \\(3.7\\). Put the smallest first, but the question asks for greatest first.",
        "misconceptionId": "G6-WRONGQ:d9-A"
      },
      {
        "text": "\\(3.7\\); \\(3.17\\); \\(3.081\\); \\(3.08\\)",
        "correct": true,
        "feedback": "Correct. Write all with three places: \\(3.700\\); \\(3.170\\); \\(3.081\\); \\(3.080\\), so greatest first is \\(3.7\\); \\(3.17\\); \\(3.081\\); \\(3.08\\)."
      },
      {
        "text": "\\(3.7\\); \\(3.17\\); \\(3.08\\); \\(3.081\\)",
        "correct": false,
        "feedback": "Chose \\(3.7\\); \\(3.17\\); \\(3.08\\); \\(3.081\\). Ordered the first two correctly but put \\(3.08\\) ahead of \\(3.081\\), as if fewer digits meant greater, but \\(3.080\\) is less than \\(3.081\\).",
        "misconceptionId": "G6-DECCOMPARE:d9-C"
      },
      {
        "text": "\\(3.081\\); \\(3.17\\); \\(3.08\\); \\(3.7\\)",
        "correct": false,
        "feedback": "Chose \\(3.081\\); \\(3.17\\); \\(3.08\\); \\(3.7\\). Read the digits after the point as whole numbers, \\(81\\), \\(17\\), \\(8\\) and \\(7\\), but \\(3.7\\) is \\(3.700\\), the greatest.",
        "misconceptionId": "G6-DECCOMPARE:d9-D"
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d9-A",
        "description": "Chose \\(3.08\\); \\(3.081\\); \\(3.17\\); \\(3.7\\)",
        "rootCause": "Wrong Value Reported — Put the smallest first, but the question asks for greatest first.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d9-C",
        "description": "Chose \\(3.7\\); \\(3.17\\); \\(3.08\\); \\(3.081\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered the first two correctly but put \\(3.08\\) ahead of \\(3.081\\), as if fewer digits meant greater, but \\(3.080\\) is less than \\(3.081\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d9-D",
        "description": "Chose \\(3.081\\); \\(3.17\\); \\(3.08\\); \\(3.7\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(81\\), \\(17\\), \\(8\\) and \\(7\\), but \\(3.7\\) is \\(3.700\\), the greatest.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "T",
    "question": "Which route turns \\(2.5 × 8\\) into an easier calculation correctly?",
    "options": [
      {
        "text": "double \\(2.5\\) to make \\(5\\), then halve \\(8\\) to make \\(4\\)",
        "correct": true,
        "feedback": "Correct. Doubling one number and halving the other keeps the product: \\(5 × 4 = 20\\), the same as \\(2.5 × 8 = 20\\)."
      },
      {
        "text": "halve \\(2.5\\) to make \\(1.25\\), then halve \\(8\\) to make \\(4\\)",
        "correct": false,
        "feedback": "Chose halve \\(2.5\\) to make \\(1.25\\), then halve \\(8\\) to make \\(4\\). Halved both numbers, so the product is a quarter of what it should be: \\(1.25 × 4 = 5\\), but \\(2.5 × 8 = 20\\). Halving one number needs doubling the other.",
        "misconceptionId": "G6-HALFDOUBLE:d10-B"
      },
      {
        "text": "double \\(2.5\\) to make \\(5\\), then double \\(8\\) to make \\(16\\)",
        "correct": false,
        "feedback": "Chose double \\(2.5\\) to make \\(5\\), then double \\(8\\) to make \\(16\\). Doubled both numbers, so the product is four times too big: \\(5 × 16 = 80\\), but \\(2.5 × 8 = 20\\). Doubling one number needs halving the other: \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-HALFDOUBLE:d10-C"
      },
      {
        "text": "halve \\(8\\) to make \\(4\\), then multiply \\(2.5\\) by \\(4\\)",
        "correct": false,
        "feedback": "Chose halve \\(8\\) to make \\(4\\), then multiply \\(2.5\\) by \\(4\\). Halved only one number and did not double the other, so the product is halved: \\(2.5 × 4 = 10\\), but \\(2.5 × 8 = 20\\). Doubling \\(2.5\\) as well gives \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-HALFDOUBLE:d10-D"
      }
    ],
    "backward": "Doubling and halving decimals, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d10-B",
        "description": "Chose halve \\(2.5\\) to make \\(1.25\\), then halve \\(8\\) to make \\(4\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved both numbers, so the product is a quarter of what it should be: \\(1.25 × 4 = 5\\), but \\(2.5 × 8 = 20\\).",
        "remediation": "Halving one number needs doubling the other."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d10-C",
        "description": "Chose double \\(2.5\\) to make \\(5\\), then double \\(8\\) to make \\(16\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled both numbers, so the product is four times too big: \\(5 × 16 = 80\\), but \\(2.5 × 8 = 20\\).",
        "remediation": "Doubling one number needs halving the other: \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d10-D",
        "description": "Chose halve \\(8\\) to make \\(4\\), then multiply \\(2.5\\) by \\(4\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved only one number and did not double the other, so the product is halved: \\(2.5 × 4 = 10\\), but \\(2.5 × 8 = 20\\).",
        "remediation": "Doubling \\(2.5\\) as well gives \\(5 × 4 = 20\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "C",
    "question": "Take \\(4.9\\) kg from \\(12.6\\) kg, then add \\(3.8\\) kg.",
    "options": [
      {
        "text": "\\(12.1\\) kg",
        "correct": false,
        "feedback": "Chose \\(12.1\\) kg. Subtracted the whole parts and the tenths separately, \\(12 − 4 = 8\\) and \\(0.9 − 0.6 = 0.3\\), giving \\(8.3\\), then added \\(3.8\\): \\(8.3 + 3.8 = 12.1\\). The \\(9\\) tenths cannot come off \\(6\\) tenths, so \\(12.6 − 4.9 = 7.7\\).",
        "misconceptionId": "G6-DECPLACE:d11-A"
      },
      {
        "text": "\\(11.4\\) kg",
        "correct": false,
        "feedback": "Chose \\(11.4\\) kg. Subtracted \\(5\\) from \\(12.6\\) to get \\(7.6\\), then added \\(3.8\\): \\(7.6 + 3.8 = 11.4\\). Taking \\(5\\) away removes \\(0.1\\) more than \\(4.9\\), so \\(0.1\\) is added back.",
        "misconceptionId": "G6-WORKBACK:d11-B"
      },
      {
        "text": "\\(3.9\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.9\\) kg. Subtracted both amounts, \\(12.6 − 4.9 = 7.7\\) and \\(7.7 − 3.8 = 3.9\\), reading the second step as another removal. The stem says to add \\(3.8\\), so \\(7.7 + 3.8 = 11.5\\).",
        "misconceptionId": "G6-WORKBACK:d11-C"
      },
      {
        "text": "\\(11.5\\) kg",
        "correct": true,
        "feedback": "Correct. \\(4.9\\) is \\(0.1\\) less than \\(5\\), so \\(12.6 − 5 = 7.6\\) and \\(7.6 + 0.1 = 7.7\\), then \\(7.7 + 3.8 = 11.5\\) kg."
      }
    ],
    "backward": "Adding and subtracting near multiples of one, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d11-A",
        "description": "Chose \\(12.1\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted the whole parts and the tenths separately, \\(12 − 4 = 8\\) and \\(0.9 − 0.6 = 0.3\\), giving \\(8.3\\), then added \\(3.8\\): \\(8.3 + 3.8 = 12.1\\).",
        "remediation": "The \\(9\\) tenths cannot come off \\(6\\) tenths, so \\(12.6 − 4.9 = 7.7\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:d11-B",
        "description": "Chose \\(11.4\\) kg",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted \\(5\\) from \\(12.6\\) to get \\(7.6\\), then added \\(3.8\\): \\(7.6 + 3.8 = 11.4\\).",
        "remediation": "Taking \\(5\\) away removes \\(0.1\\) more than \\(4.9\\), so \\(0.1\\) is added back."
      },
      {
        "misconceptionId": "G6-WORKBACK:d11-C",
        "description": "Chose \\(3.9\\) kg",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted both amounts, \\(12.6 − 4.9 = 7.7\\) and \\(7.7 − 3.8 = 3.9\\), reading the second step as another removal.",
        "remediation": "The stem says to add \\(3.8\\), so \\(7.7 + 3.8 = 11.5\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "tier": "S",
    "question": "\\(1.8\\) litres plus \\(250\\) ml. Total, in litres?",
    "options": [
      {
        "text": "\\(251.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(251.8\\) litres. Added the numbers as they stand, \\(1.8 + 250 = 251.8\\), without changing millilitres to litres; \\(250\\) ml is \\(250 ÷ 1000 = 0.25\\) litres, so \\(1.8 + 0.25 = 2.05\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(4.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.3\\) litres. Changed \\(250\\) ml to litres by dividing by \\(100\\), \\(250 ÷ 100 = 2.5\\), and added \\(1.8 + 2.5 = 4.3\\); a litre is \\(1000\\) ml, so \\(250 ÷ 1000 = 0.25\\) and \\(1.8 + 0.25 = 2.05\\).",
        "misconceptionId": "G6-UNITCONV:d12-B"
      },
      {
        "text": "\\(2.05\\) litres",
        "correct": true,
        "feedback": "Correct. \\(250\\) ml is \\(250 ÷ 1000 = 0.25\\) litres, then \\(1.8 + 0.25 = 2.05\\)."
      },
      {
        "text": "\\(2.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.25\\) litres. Rounded \\(1.8\\) up to \\(2\\) before adding, \\(2 + 0.25 = 2.25\\); the sum uses the exact \\(1.8\\), and \\(1.8 + 0.25 = 2.05\\).",
        "misconceptionId": "G6-ROUND:d12-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d12-A",
        "description": "Chose \\(251.8\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the numbers as they stand, \\(1.8 + 250 = 251.8\\), without changing millilitres to litres; \\(250\\) ml is \\(250 ÷ 1000 = 0.25\\) litres, so \\(1.8 + 0.25 = 2.05\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNITCONV:d12-B",
        "description": "Chose \\(4.3\\) litres",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Changed \\(250\\) ml to litres by dividing by \\(100\\), \\(250 ÷ 100 = 2.5\\), and added \\(1.8 + 2.5 = 4.3\\); a litre is \\(1000\\) ml, so \\(250 ÷ 1000 = 0.25\\) and \\(1.8 + 0.25 = 2.05\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-D",
        "description": "Chose \\(2.25\\) litres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(1.8\\) up to \\(2\\) before adding, \\(2 + 0.25 = 2.25\\); the sum uses the exact \\(1.8\\), and \\(1.8 + 0.25 = 2.05\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "tier": "H",
    "question": "Litres between \\(6\\) and \\(7\\): tenths \\(3\\), hundredths \\(0\\), thousandths one more than tenths. Value?",
    "options": [
      {
        "text": "\\(6.34\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.34\\) litres. Wrote the tenths \\(3\\) and the thousandths \\(4\\) side by side, skipping the \\(0\\) hundredths. The \\(4\\) must sit in the third place, so \\(6.304\\) litres.",
        "misconceptionId": "G6-DECPLACE:d13-A"
      },
      {
        "text": "\\(6.403\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.403\\) litres. Made the tenths digit one more, \\(4\\), and put the \\(3\\) in thousandths. The tenths are given as \\(3\\) and the thousandths is \\(4\\), so \\(6.304\\) litres.",
        "misconceptionId": "G6-DECPLACE:d13-B"
      },
      {
        "text": "\\(6.304\\) litres",
        "correct": true,
        "feedback": "Correct. Tenths \\(3\\) and hundredths \\(0\\), with thousandths one more than \\(3\\), which is \\(4\\), give \\(6.304\\) litres."
      },
      {
        "text": "\\(6.303\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.303\\) litres. Repeated the tenths digit for the thousandths and ignored 'one more'. One more than \\(3\\) is \\(4\\), so the thousandths digit is \\(4\\) and the value is \\(6.304\\) litres.",
        "misconceptionId": "G6-DECPLACE:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d13-A",
        "description": "Chose \\(6.34\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the tenths \\(3\\) and the thousandths \\(4\\) side by side, skipping the \\(0\\) hundredths.",
        "remediation": "The \\(4\\) must sit in the third place, so \\(6.304\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-B",
        "description": "Chose \\(6.403\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Made the tenths digit one more, \\(4\\), and put the \\(3\\) in thousandths.",
        "remediation": "The tenths are given as \\(3\\) and the thousandths is \\(4\\), so \\(6.304\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-D",
        "description": "Chose \\(6.303\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Repeated the tenths digit for the thousandths and ignored 'one more'.",
        "remediation": "One more than \\(3\\) is \\(4\\), so the thousandths digit is \\(4\\) and the value is \\(6.304\\) litres."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "tier": "T",
    "question": "Multiply \\(0.04\\) metres by \\(1000\\), divide by \\(100\\), then halve. Result?",
    "options": [
      {
        "text": "\\(0.2\\) metres",
        "correct": true,
        "feedback": "Correct. \\(0.04 × 1000 = 40\\), three places right and past the \\(0\\). Then \\(40 ÷ 100 = 0.4\\), and halving gives \\(0.4 ÷ 2 = 0.2\\)."
      },
      {
        "text": "\\(0.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.4\\) metres. Multiplied and divided correctly and then forgot to halve: \\(0.04 × 1000 = 40\\) and \\(40 ÷ 100 = 0.4\\). The last step halves: \\(0.4 ÷ 2 = 0.2\\).",
        "misconceptionId": "G6-MULTISTEP:d14-B"
      },
      {
        "text": "\\(2\\) metres",
        "correct": false,
        "feedback": "Chose \\(2\\) metres. Moved the point one place left for ÷\\(100\\), as for ÷\\(10\\), which gives \\(4\\), then halved: \\(4 ÷ 2 = 2\\). Dividing \\(40\\) by \\(100\\) moves it two places: \\(40 ÷ 100 = 0.4\\).",
        "misconceptionId": "G6-SHIFT10:d14-C"
      },
      {
        "text": "\\(20\\) metres",
        "correct": false,
        "feedback": "Chose \\(20\\) metres. Multiplied by \\(1000\\) and halved but never divided by \\(100\\): \\(0.04 × 1000 = 40\\) and \\(40 ÷ 2 = 20\\). The middle step is ÷\\(100\\): \\(40 ÷ 100 = 0.4\\), then \\(0.4 ÷ 2 = 0.2\\).",
        "misconceptionId": "G6-HALFDOUBLE:d14-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d14-B",
        "description": "Chose \\(0.4\\) metres",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied and divided correctly and then forgot to halve: \\(0.04 × 1000 = 40\\) and \\(40 ÷ 100 = 0.4\\).",
        "remediation": "The last step halves: \\(0.4 ÷ 2 = 0.2\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d14-C",
        "description": "Chose \\(2\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left for ÷\\(100\\), as for ÷\\(10\\), which gives \\(4\\), then halved: \\(4 ÷ 2 = 2\\).",
        "remediation": "Dividing \\(40\\) by \\(100\\) moves it two places: \\(40 ÷ 100 = 0.4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d14-D",
        "description": "Chose \\(20\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Multiplied by \\(1000\\) and halved but never divided by \\(100\\): \\(0.04 × 1000 = 40\\) and \\(40 ÷ 2 = 20\\).",
        "remediation": "The middle step is ÷\\(100\\): \\(40 ÷ 100 = 0.4\\), then \\(0.4 ÷ 2 = 0.2\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "tier": "C",
    "question": "How many different values are there in \\(4.5\\); \\(4.50\\); \\(4.05\\); \\(4.500\\)?",
    "options": [
      {
        "text": "Four different values",
        "correct": false,
        "feedback": "Chose Four different values. Counted each written form as its own value, but \\(4.5\\), \\(4.50\\) and \\(4.500\\) all mean \\(4\\) units and \\(5\\) tenths.",
        "misconceptionId": "G6-DECPLACE:d15-A"
      },
      {
        "text": "Three different values",
        "correct": false,
        "feedback": "Chose Three different values. Treated \\(4.500\\) as different from \\(4.5\\) and \\(4.50\\) because it has three places, but extra final zeros add nothing.",
        "misconceptionId": "G6-SHIFT10:d15-B"
      },
      {
        "text": "One value",
        "correct": false,
        "feedback": "Chose One value. Dropped the zero in \\(4.05\\), reading it as \\(4.5\\), but \\(4.05\\) is \\(5\\) hundredths, not \\(5\\) tenths.",
        "misconceptionId": "G6-DECCOMPARE:d15-C"
      },
      {
        "text": "Two different values",
        "correct": true,
        "feedback": "Correct. \\(4.5\\), \\(4.50\\) and \\(4.500\\) are all the same value; only \\(4.05\\) differs, so there are two values."
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d15-A",
        "description": "Chose Four different values",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted each written form as its own value, but \\(4.5\\), \\(4.50\\) and \\(4.500\\) all mean \\(4\\) units and \\(5\\) tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-SHIFT10:d15-B",
        "description": "Chose Three different values",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Treated \\(4.500\\) as different from \\(4.5\\) and \\(4.50\\) because it has three places, but extra final zeros add nothing.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d15-C",
        "description": "Chose One value",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero in \\(4.05\\), reading it as \\(4.5\\), but \\(4.05\\) is \\(5\\) hundredths, not \\(5\\) tenths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "S",
    "question": "Round first, then estimate the distance per day: \\(20.2\\) km in \\(4\\) days.",
    "options": [
      {
        "text": "\\(5.05\\) km",
        "correct": false,
        "feedback": "Chose \\(5.05\\) km. Divided the exact distance, \\(20.2 ÷ 4 = 5.05\\), instead of rounding first. Rounding gives \\(20 ÷ 4 = 5\\) km.",
        "misconceptionId": "G6-ROUND:d16-A"
      },
      {
        "text": "\\(5\\) km",
        "correct": true,
        "feedback": "Correct. Round \\(20.2\\) to \\(20\\), then divide by \\(4\\): \\(20 ÷ 4 = 5\\) km a day."
      },
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. Subtracted the number of days from the rounded distance, \\(20 − 4 = 16\\), instead of dividing. The estimate is \\(20 ÷ 4 = 5\\) km.",
        "misconceptionId": "G6-ROUND:d16-C"
      },
      {
        "text": "\\(80\\) km",
        "correct": false,
        "feedback": "Chose \\(80\\) km. Multiplied the rounded distance by the number of days, \\(20 × 4 = 80\\), instead of dividing. The estimate is \\(20 ÷ 4 = 5\\) km.",
        "misconceptionId": "G6-ROUND:d16-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d16-A",
        "description": "Chose \\(5.05\\) km",
        "rootCause": "Rounding or Significant Figures Error — Divided the exact distance, \\(20.2 ÷ 4 = 5.05\\), instead of rounding first.",
        "remediation": "Rounding gives \\(20 ÷ 4 = 5\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:d16-C",
        "description": "Chose \\(16\\) km",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the number of days from the rounded distance, \\(20 − 4 = 16\\), instead of dividing.",
        "remediation": "The estimate is \\(20 ÷ 4 = 5\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:d16-D",
        "description": "Chose \\(80\\) km",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the rounded distance by the number of days, \\(20 × 4 = 80\\), instead of dividing.",
        "remediation": "The estimate is \\(20 ÷ 4 = 5\\) km."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "H",
    "question": "A drum holds \\(25\\) litres. Use \\(4.75\\) litres, then \\(6.8\\) litres, then \\(0.375\\) litres. Left?",
    "options": [
      {
        "text": "\\(13.075\\) litres",
        "correct": true,
        "feedback": "Correct. \\(25 − 4.75 = 20.25\\), \\(20.25 − 6.80 = 13.45\\) and \\(13.45 − 0.375 = 13.075\\)."
      },
      {
        "text": "\\(13.45\\) litres",
        "correct": false,
        "feedback": "Chose \\(13.45\\) litres. Subtracted the first two amounts, \\(25 − 4.75 = 20.25\\) and \\(20.25 − 6.8 = 13.45\\), and stopped there. The \\(0.375\\) litres is also used, so it must come off too.",
        "misconceptionId": "G6-MULTISTEP:d17-B"
      },
      {
        "text": "\\(13.825\\) litres",
        "correct": false,
        "feedback": "Chose \\(13.825\\) litres. Subtracted the first two amounts to reach \\(13.45\\), then added the last: \\(13.45 + 0.375 = 13.825\\). The \\(0.375\\) litres is used, not added, so \\(13.45 − 0.375 = 13.075\\).",
        "misconceptionId": "G6-OTHER:d17-C"
      },
      {
        "text": "\\(13.795\\) litres",
        "correct": false,
        "feedback": "Chose \\(13.795\\) litres. Lined the digits up from the right, reading \\(6.8\\) as \\(6.08\\): \\(25 − 4.75 = 20.25\\), \\(20.25 − 6.08 = 14.17\\) and \\(14.17 − 0.375 = 13.795\\). The \\(8\\) is in the tenths place, so \\(6.8\\) is \\(6.80\\).",
        "misconceptionId": "G6-DECPLACE:d17-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d17-B",
        "description": "Chose \\(13.45\\) litres",
        "rootCause": "Multi-Step Problem Stopped Early — Subtracted the first two amounts, \\(25 − 4.75 = 20.25\\) and \\(20.25 − 6.8 = 13.45\\), and stopped there.",
        "remediation": "The \\(0.375\\) litres is also used, so it must come off too."
      },
      {
        "misconceptionId": "G6-OTHER:d17-C",
        "description": "Chose \\(13.825\\) litres",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the first two amounts to reach \\(13.45\\), then added the last: \\(13.45 + 0.375 = 13.825\\).",
        "remediation": "The \\(0.375\\) litres is used, not added, so \\(13.45 − 0.375 = 13.075\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d17-D",
        "description": "Chose \\(13.795\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(6.8\\) as \\(6.08\\): \\(25 − 4.75 = 20.25\\), \\(20.25 − 6.08 = 14.17\\) and \\(14.17 − 0.375 = 13.795\\).",
        "remediation": "The \\(8\\) is in the tenths place, so \\(6.8\\) is \\(6.80\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "tier": "H",
    "question": "Tom's rope is \\(85\\) cm longer than Sam's; together \\(4.35\\) m. Sam's, in cm?",
    "options": [
      {
        "text": "\\(217.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(217.5\\) cm. Halved the total, \\(435 ÷ 2 = 217.5\\), as if the ropes were equal; Tom's is \\(85\\) cm longer, so first \\(435 − 85 = 350\\) and \\(350 ÷ 2 = 175\\).",
        "misconceptionId": "G6-DECCOMPARE:d18-A"
      },
      {
        "text": "\\(260\\) cm",
        "correct": false,
        "feedback": "Chose \\(260\\) cm. Added the \\(85\\) before halving, \\(435 + 85 = 520\\) and \\(520 ÷ 2 = 260\\), which is Tom's rope; Sam's is the shorter, so take it off, \\(435 − 85 = 350\\) and \\(350 ÷ 2 = 175\\).",
        "misconceptionId": "G6-DECCOMPARE:d18-B"
      },
      {
        "text": "\\(175\\) cm",
        "correct": true,
        "feedback": "Correct. \\(4.35\\) m is \\(4.35 × 100 = 435\\) cm; remove Tom's extra, \\(435 − 85 = 350\\); share equally, \\(350 ÷ 2 = 175\\) cm."
      },
      {
        "text": "\\(350\\) cm",
        "correct": false,
        "feedback": "Chose \\(350\\) cm. Took the \\(85\\) cm off the total, \\(435 − 85 = 350\\), and stopped; that is two equal ropes, and Sam's is half of it, \\(350 ÷ 2 = 175\\).",
        "misconceptionId": "G6-UNITCONV:d18-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d18-A",
        "description": "Chose \\(217.5\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Halved the total, \\(435 ÷ 2 = 217.5\\), as if the ropes were equal; Tom's is \\(85\\) cm longer, so first \\(435 − 85 = 350\\) and \\(350 ÷ 2 = 175\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d18-B",
        "description": "Chose \\(260\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Added the \\(85\\) before halving, \\(435 + 85 = 520\\) and \\(520 ÷ 2 = 260\\), which is Tom's rope; Sam's is the shorter, so take it off, \\(435 − 85 = 350\\) and \\(350 ÷ 2 = 175\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-UNITCONV:d18-D",
        "description": "Chose \\(350\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took the \\(85\\) cm off the total, \\(435 − 85 = 350\\), and stopped; that is two equal ropes, and Sam's is half of it, \\(350 ÷ 2 = 175\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "tier": "H",
    "question": "How many numbers with one decimal place round to \\(4\\), to the nearest whole number?",
    "options": [
      {
        "text": "Nine numbers",
        "correct": false,
        "feedback": "Chose Nine numbers. Took \\(4.4 − 3.5 = 0.9\\) and counted \\(9\\), but that counts the gaps of \\(0.1\\), and there is one more number than gaps.",
        "misconceptionId": "G6-COUNT:d19-A"
      },
      {
        "text": "Five numbers",
        "correct": false,
        "feedback": "Chose Five numbers. Counted only \\(4.0\\) to \\(4.4\\), the numbers starting with \\(4\\), but \\(3.5\\) to \\(3.9\\) also round up to \\(4\\).",
        "misconceptionId": "G6-ROUND:d19-B"
      },
      {
        "text": "Eleven numbers",
        "correct": false,
        "feedback": "Chose Eleven numbers. Counted \\(3.5\\) to \\(4.5\\), but \\(4.5\\) rounds up to \\(5\\), so it does not round to \\(4\\).",
        "misconceptionId": "G6-ROUND:d19-C"
      },
      {
        "text": "Ten numbers",
        "correct": true,
        "feedback": "Correct. The numbers run from \\(3.5\\), which rounds up, to \\(4.4\\): \\(3.5\\) to \\(3.9\\) is \\(5\\) numbers and \\(4.0\\) to \\(4.4\\) is \\(5\\), so \\(5 + 5 = 10\\)."
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d19-A",
        "description": "Chose Nine numbers",
        "rootCause": "Counting Off-By-One — Took \\(4.4 − 3.5 = 0.9\\) and counted \\(9\\), but that counts the gaps of \\(0.1\\), and there is one more number than gaps.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-ROUND:d19-B",
        "description": "Chose Five numbers",
        "rootCause": "Rounding or Significant Figures Error — Counted only \\(4.0\\) to \\(4.4\\), the numbers starting with \\(4\\), but \\(3.5\\) to \\(3.9\\) also round up to \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d19-C",
        "description": "Chose Eleven numbers",
        "rootCause": "Rounding or Significant Figures Error — Counted \\(3.5\\) to \\(4.5\\), but \\(4.5\\) rounds up to \\(5\\), so it does not round to \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "tier": "H",
    "question": "Which route divides \\(31.2\\) by \\(6\\) easily and correctly?",
    "options": [
      {
        "text": "divide \\(31.2\\) by \\(2\\), then divide by \\(4\\)",
        "correct": false,
        "feedback": "Chose divide \\(31.2\\) by \\(2\\), then divide by \\(4\\). Divided by \\(2\\) and then by \\(4\\), adding the factors \\(2 + 4 = 6\\) instead of multiplying them: \\(31.2 ÷ 2 = 15.6\\) and \\(15.6 ÷ 4 = 3.9\\). The factors must multiply to \\(6\\), as \\(2 × 3 = 6\\).",
        "misconceptionId": "G6-SHIFT10:d20-A"
      },
      {
        "text": "divide \\(31.2\\) by \\(2\\), then divide by \\(3\\)",
        "correct": true,
        "feedback": "Correct. Split \\(6\\) into the factors \\(2\\) and \\(3\\), since \\(2 × 3 = 6\\): \\(31.2 ÷ 2 = 15.6\\), and \\(15.6 ÷ 3 = 5.2\\)."
      },
      {
        "text": "halve \\(31.2\\), then halve again",
        "correct": false,
        "feedback": "Chose halve \\(31.2\\), then halve again. Halved twice, which divides by \\(4\\) and not \\(6\\): \\(31.2 ÷ 2 = 15.6\\) and \\(15.6 ÷ 2 = 7.8\\). Dividing by \\(2\\) and then by \\(3\\) gives \\(15.6 ÷ 3 = 5.2\\).",
        "misconceptionId": "G6-HALFDOUBLE:d20-C"
      },
      {
        "text": "divide \\(31.2\\) by \\(3\\), then multiply by \\(2\\)",
        "correct": false,
        "feedback": "Chose divide \\(31.2\\) by \\(3\\), then multiply by \\(2\\). Divided by \\(3\\) and then multiplied by the other factor, \\(2\\), instead of dividing by it: \\(31.2 ÷ 3 = 10.4\\) and \\(10.4 × 2 = 20.8\\). Dividing by \\(2\\) gives \\(10.4 ÷ 2 = 5.2\\).",
        "misconceptionId": "G6-RATIO:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d20-A",
        "description": "Chose divide \\(31.2\\) by \\(2\\), then divide by \\(4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided by \\(2\\) and then by \\(4\\), adding the factors \\(2 + 4 = 6\\) instead of multiplying them: \\(31.2 ÷ 2 = 15.6\\) and \\(15.6 ÷ 4 = 3.9\\).",
        "remediation": "The factors must multiply to \\(6\\), as \\(2 × 3 = 6\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d20-C",
        "description": "Chose halve \\(31.2\\), then halve again",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved twice, which divides by \\(4\\) and not \\(6\\): \\(31.2 ÷ 2 = 15.6\\) and \\(15.6 ÷ 2 = 7.8\\).",
        "remediation": "Dividing by \\(2\\) and then by \\(3\\) gives \\(15.6 ÷ 3 = 5.2\\)."
      },
      {
        "misconceptionId": "G6-RATIO:d20-D",
        "description": "Chose divide \\(31.2\\) by \\(3\\), then multiply by \\(2\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided by \\(3\\) and then multiplied by the other factor, \\(2\\), instead of dividing by it: \\(31.2 ÷ 3 = 10.4\\) and \\(10.4 × 2 = 20.8\\).",
        "remediation": "Dividing by \\(2\\) gives \\(10.4 ÷ 2 = 5.2\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "From \\(40\\) kg take \\(6.25\\) kg, then \\(8.9\\) kg, then \\(0.625\\) kg. What is left?",
    "options": [
      {
        "text": "\\(32.235\\) kg",
        "correct": false,
        "feedback": "Chose \\(32.235\\) kg. Read \\(8.9\\) as \\(0.89\\) and took it off: \\(40 − 6.25 = 33.75\\), \\(33.75 − 0.89 = 32.86\\) and \\(32.86 − 0.625 = 32.235\\). The \\(9\\) is in the tenths place, so \\(8.9\\) is \\(8\\) wholes and \\(9\\) tenths.",
        "misconceptionId": "G6-DECPLACE:r1-A"
      },
      {
        "text": "\\(24.25\\) kg",
        "correct": false,
        "feedback": "Chose \\(24.25\\) kg. Subtracted the first two amounts to reach \\(24.85\\), then rounded \\(0.625\\) to \\(0.6\\) and took that off: \\(24.85 − 0.6 = 24.25\\). The \\(0.025\\) is part of the last amount, so \\(24.85 − 0.625 = 24.225\\).",
        "misconceptionId": "G6-ROUND:r1-B"
      },
      {
        "text": "\\(24.225\\) kg",
        "correct": true,
        "feedback": "Correct. \\(40 − 6.25 = 33.75\\), \\(33.75 − 8.9 = 24.85\\) and \\(24.85 − 0.625 = 24.225\\)."
      },
      {
        "text": "\\(25.475\\) kg",
        "correct": false,
        "feedback": "Chose \\(25.475\\) kg. Subtracted the first two amounts to reach \\(24.85\\), then added the last: \\(24.85 + 0.625 = 25.475\\). The \\(0.625\\) kg is taken off, not added, so \\(24.85 − 0.625 = 24.225\\).",
        "misconceptionId": "G6-OTHER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking three amounts in turn from a starting amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r1-A",
        "description": "Chose \\(32.235\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(8.9\\) as \\(0.89\\) and took it off: \\(40 − 6.25 = 33.75\\), \\(33.75 − 0.89 = 32.86\\) and \\(32.86 − 0.625 = 32.235\\).",
        "remediation": "The \\(9\\) is in the tenths place, so \\(8.9\\) is \\(8\\) wholes and \\(9\\) tenths."
      },
      {
        "misconceptionId": "G6-ROUND:r1-B",
        "description": "Chose \\(24.25\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the first two amounts to reach \\(24.85\\), then rounded \\(0.625\\) to \\(0.6\\) and took that off: \\(24.85 − 0.6 = 24.25\\).",
        "remediation": "The \\(0.025\\) is part of the last amount, so \\(24.85 − 0.625 = 24.225\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r1-D",
        "description": "Chose \\(25.475\\) kg",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the first two amounts to reach \\(24.85\\), then added the last: \\(24.85 + 0.625 = 25.475\\).",
        "remediation": "The \\(0.625\\) kg is taken off, not added, so \\(24.85 − 0.625 = 24.225\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Rita has \\(80\\) paise more than Sam; together they have ₹\\(9.10\\). Sam's amount?",
    "options": [
      {
        "text": "₹\\(3.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3.75\\). Halved the total, \\(9.10 ÷ 2 = 4.55\\), and then took the whole \\(80\\) paise off, \\(4.55 − 0.80 = 3.75\\); the \\(80\\) paise is the gap between the two, so it is removed before halving, \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-A"
      },
      {
        "text": "₹\\(0.55\\)",
        "correct": false,
        "feedback": "Chose ₹\\(0.55\\). Wrote \\(80\\) paise as ₹\\(8.00\\), \\(9.10 − 8.00 = 1.10\\), and halved \\(1.10 ÷ 2 = 0.55\\); \\(80\\) paise is ₹\\(0.80\\), so \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-B"
      },
      {
        "text": "₹\\(4.55\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4.55\\). Halved the total, \\(9.10 ÷ 2 = 4.55\\), as if they had equal amounts; Rita has \\(80\\) paise more, so first \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-C"
      },
      {
        "text": "₹\\(4.15\\)",
        "correct": true,
        "feedback": "Correct. \\(80\\) paise is \\(0.80\\) rupees; remove Rita's extra, \\(9.10 − 0.80 = 8.30\\); share equally, \\(8.30 ÷ 2 = 4.15\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one of two lengths from their total and difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-A",
        "description": "Chose ₹\\(3.75\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the total, \\(9.10 ÷ 2 = 4.55\\), and then took the whole \\(80\\) paise off, \\(4.55 − 0.80 = 3.75\\); the \\(80\\) paise is the gap between the two, so it is removed before halving, \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-B",
        "description": "Chose ₹\\(0.55\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Wrote \\(80\\) paise as ₹\\(8.00\\), \\(9.10 − 8.00 = 1.10\\), and halved \\(1.10 ÷ 2 = 0.55\\); \\(80\\) paise is ₹\\(0.80\\), so \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-C",
        "description": "Chose ₹\\(4.55\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the total, \\(9.10 ÷ 2 = 4.55\\), as if they had equal amounts; Rita has \\(80\\) paise more, so first \\(9.10 − 0.80 = 8.30\\) and \\(8.30 ÷ 2 = 4.15\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "How many numbers with one decimal place round to \\(12\\) and are above \\(12\\)?",
    "options": [
      {
        "text": "Four numbers",
        "correct": true,
        "feedback": "Correct. The numbers that round to \\(12\\) run from \\(11.5\\) to \\(12.4\\), and those above \\(12\\) are \\(12.1\\); \\(12.2\\); \\(12.3\\) and \\(12.4\\), which is \\(4\\)."
      },
      {
        "text": "Ten numbers",
        "correct": false,
        "feedback": "Chose Ten numbers. Counted every number that rounds to \\(12\\), \\(11.5\\) to \\(12.4\\), without keeping only those above \\(12\\); the ones above \\(12\\) are \\(12.1\\) to \\(12.4\\).",
        "misconceptionId": "G6-ROUND:r3-B"
      },
      {
        "text": "Five numbers",
        "correct": false,
        "feedback": "Chose Five numbers. Included \\(12.0\\), but \\(12.0\\) is not above \\(12\\); the numbers are \\(12.1\\), \\(12.2\\), \\(12.3\\) and \\(12.4\\).",
        "misconceptionId": "G6-OTHER:r3-C"
      },
      {
        "text": "Nine numbers",
        "correct": false,
        "feedback": "Chose Nine numbers. Counted \\(12.1\\) up to \\(12.9\\), but \\(12.5\\) and above round up to \\(13\\), so they do not round to \\(12\\).",
        "misconceptionId": "G6-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the numbers that round to \\(4\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r3-B",
        "description": "Chose Ten numbers",
        "rootCause": "Rounding or Significant Figures Error — Counted every number that rounds to \\(12\\), \\(11.5\\) to \\(12.4\\), without keeping only those above \\(12\\); the ones above \\(12\\) are \\(12.1\\) to \\(12.4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-OTHER:r3-C",
        "description": "Chose Five numbers",
        "rootCause": "Not Yet Grouped (Grade 6) — Included \\(12.0\\), but \\(12.0\\) is not above \\(12\\); the numbers are \\(12.1\\), \\(12.2\\), \\(12.3\\) and \\(12.4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-ROUND:r3-D",
        "description": "Chose Nine numbers",
        "rootCause": "Rounding or Significant Figures Error — Counted \\(12.1\\) up to \\(12.9\\), but \\(12.5\\) and above round up to \\(13\\), so they do not round to \\(12\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which of \\(0.994\\); \\(0.995\\); \\(0.996\\) metres round to \\(1.00\\) at two places?",
    "options": [
      {
        "text": "\\(0.996\\) only",
        "correct": false,
        "feedback": "Chose \\(0.996\\) only. Rounded the halfway digit \\(5\\) down, so \\(0.995\\) stays \\(0.99\\), but a \\(5\\) rounds up: \\(0.99 + 0.01 = 1.00\\).",
        "misconceptionId": "G6-ROUND:r4-A"
      },
      {
        "text": "\\(0.995\\) and \\(0.996\\)",
        "correct": true,
        "feedback": "Correct. The thousandths digits are \\(4\\), \\(5\\) and \\(6\\), so \\(0.994\\) stays \\(0.99\\), while \\(0.995\\) and \\(0.996\\) round up to \\(0.99 + 0.01 = 1.00\\)."
      },
      {
        "text": "\\(0.995\\) only",
        "correct": false,
        "feedback": "Chose \\(0.995\\) only. Rounded up only the number ending in \\(5\\), but \\(0.996\\) ends in a \\(6\\), which also rounds up.",
        "misconceptionId": "G6-ROUND:r4-C"
      },
      {
        "text": "All three",
        "correct": false,
        "feedback": "Chose All three. Rounded to the nearest whole number, where each gives \\(1\\), but the question asks for two places, and \\(0.994\\) gives \\(0.99\\).",
        "misconceptionId": "G6-ROUND:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sorting \\(2.449\\), \\(2.45\\) and \\(2.451\\) by their rounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r4-A",
        "description": "Chose \\(0.996\\) only",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway digit \\(5\\) down, so \\(0.995\\) stays \\(0.99\\), but a \\(5\\) rounds up: \\(0.99 + 0.01 = 1.00\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r4-C",
        "description": "Chose \\(0.995\\) only",
        "rootCause": "Rounding or Significant Figures Error — Rounded up only the number ending in \\(5\\), but \\(0.996\\) ends in a \\(6\\), which also rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r4-D",
        "description": "Chose All three",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest whole number, where each gives \\(1\\), but the question asks for two places, and \\(0.994\\) gives \\(0.99\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "\\(7\\) pens at ₹\\(2.99\\) each. Which route finds the total exactly and easily?",
    "options": [
      {
        "text": "multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(0.7\\)",
        "correct": false,
        "feedback": "Chose multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(0.7\\). Read the correction of \\(7\\) paise as \\(0.7\\) rupees, one place too high. \\(0.01 × 7 = 0.07\\), so \\(21 − 0.07 =\\) ₹\\(20.93\\).",
        "misconceptionId": "G6-SHIFT10:r5-A"
      },
      {
        "text": "multiply ₹\\(3\\) by \\(7\\), then add ₹\\(0.07\\)",
        "correct": false,
        "feedback": "Chose multiply ₹\\(3\\) by \\(7\\), then add ₹\\(0.07\\). Added the correction where it should come off: ₹\\(2.99\\) is less than ₹\\(3\\), so the total is less than ₹\\(21\\). Taking it off gives \\(21 − 0.07 =\\) ₹\\(20.93\\).",
        "misconceptionId": "G6-COMPENSATE:r5-B"
      },
      {
        "text": "multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(7\\)",
        "correct": false,
        "feedback": "Chose multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(7\\). Subtracted \\(7\\) whole rupees, treating \\(7\\) paise as \\(7\\) rupees. The correction is \\(0.01 × 7 = 0.07\\), so \\(21 − 0.07 =\\) ₹\\(20.93\\).",
        "misconceptionId": "G6-UNITCONV:r5-C"
      },
      {
        "text": "multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(0.07\\)",
        "correct": true,
        "feedback": "Correct. ₹\\(2.99\\) is ₹\\(0.01\\) less than ₹\\(3\\), so \\(3 × 7 =\\) ₹\\(21\\) is \\(0.01 × 7 = 0.07\\) too big, and \\(21 − 0.07 =\\) ₹\\(20.93\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a rounded product with the gap times the number of items.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:r5-A",
        "description": "Chose multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(0.7\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Read the correction of \\(7\\) paise as \\(0.7\\) rupees, one place too high.",
        "remediation": "\\(0.01 × 7 = 0.07\\), so \\(21 − 0.07 =\\) ₹\\(20.93\\)."
      },
      {
        "misconceptionId": "G6-COMPENSATE:r5-B",
        "description": "Chose multiply ₹\\(3\\) by \\(7\\), then add ₹\\(0.07\\)",
        "rootCause": "Rounded Then Compensated Wrongly (Near Whole Numbers) — Added the correction where it should come off: ₹\\(2.99\\) is less than ₹\\(3\\), so the total is less than ₹\\(21\\).",
        "remediation": "Taking it off gives \\(21 − 0.07 =\\) ₹\\(20.93\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:r5-C",
        "description": "Chose multiply ₹\\(3\\) by \\(7\\), then subtract ₹\\(7\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Subtracted \\(7\\) whole rupees, treating \\(7\\) paise as \\(7\\) rupees.",
        "remediation": "The correction is \\(0.01 × 7 = 0.07\\), so \\(21 − 0.07 =\\) ₹\\(20.93\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "From \\(10\\) m rope: \\(4\\) pieces of \\(1.25\\) m and one of \\(40\\) cm. Left?",
    "options": [
      {
        "text": "\\(5.4\\) m",
        "correct": false,
        "feedback": "Chose \\(5.4\\) m. Added the pieces, \\(4 × 1.25 = 5\\) and \\(5 + 0.4 = 5.4\\), which is the length used, and did not take it from the \\(10\\) m rope; \\(10 − 5.4 = 4.6\\).",
        "misconceptionId": "G6-OTHER:r6-A"
      },
      {
        "text": "\\(4.6\\) m",
        "correct": true,
        "feedback": "Correct. \\(4 × 1.25 = 5\\) and \\(40\\) cm is \\(0.4\\) m, so \\(5 + 0.4 = 5.4\\) is used, then \\(10 − 5.4 = 4.6\\) m."
      },
      {
        "text": "\\(4.96\\) m",
        "correct": false,
        "feedback": "Chose \\(4.96\\) m. Wrote \\(40\\) cm as \\(0.04\\) m, dividing by \\(1000\\), so \\(5 + 0.04 = 5.04\\) and \\(10 − 5.04 = 4.96\\); \\(40\\) cm is \\(0.4\\) m, and \\(5 + 0.4 = 5.4\\) and \\(10 − 5.4 = 4.6\\).",
        "misconceptionId": "G6-DECALIGN:r6-C"
      },
      {
        "text": "\\(5\\) m",
        "correct": false,
        "feedback": "Chose \\(5\\) m. Took only the four pieces from the rope, \\(10 − 5 = 5\\), and left out the \\(40\\) cm strip; the strip is \\(0.4\\) m, so \\(5 + 0.4 = 5.4\\) and \\(10 − 5.4 = 4.6\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the total cost of items priced in rupees and one in paise, taken from a payment.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r6-A",
        "description": "Chose \\(5.4\\) m",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the pieces, \\(4 × 1.25 = 5\\) and \\(5 + 0.4 = 5.4\\), which is the length used, and did not take it from the \\(10\\) m rope; \\(10 − 5.4 = 4.6\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DECALIGN:r6-C",
        "description": "Chose \\(4.96\\) m",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Wrote \\(40\\) cm as \\(0.04\\) m, dividing by \\(1000\\), so \\(5 + 0.04 = 5.04\\) and \\(10 − 5.04 = 4.96\\); \\(40\\) cm is \\(0.4\\) m, and \\(5 + 0.4 = 5.4\\) and \\(10 − 5.4 = 4.6\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-D",
        "description": "Chose \\(5\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the four pieces from the rope, \\(10 − 5 = 5\\), and left out the \\(40\\) cm strip; the strip is \\(0.4\\) m, so \\(5 + 0.4 = 5.4\\) and \\(10 − 5.4 = 4.6\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Longest first: which list of lengths, in metres, is in the right order?",
    "options": [
      {
        "text": "\\(12.075\\); \\(12.07\\); \\(9.75\\); \\(9.6\\)",
        "correct": true,
        "feedback": "Correct. Compare whole parts first, \\(12\\), \\(12\\), \\(9\\), \\(9\\); then \\(12.075\\) beats \\(12.070\\) and \\(9.75\\) beats \\(9.60\\)."
      },
      {
        "text": "\\(12.075\\); \\(12.07\\); \\(9.6\\); \\(9.75\\)",
        "correct": false,
        "feedback": "Chose \\(12.075\\); \\(12.07\\); \\(9.6\\); \\(9.75\\). Got the 12s right but compared \\(9.6\\) with \\(9.75\\) by their last digits, \\(6\\) and \\(5\\), so put \\(9.6\\) first; \\(9.6\\) is \\(9.60\\), which is less than \\(9.75\\).",
        "misconceptionId": "G6-DECCOMPARE:r7-B"
      },
      {
        "text": "\\(12.07\\); \\(12.075\\); \\(9.75\\); \\(9.6\\)",
        "correct": false,
        "feedback": "Chose \\(12.07\\); \\(12.075\\); \\(9.75\\); \\(9.6\\). Read \\(12.07\\) as \\(12.7\\), dropping the zero after the point, so it looked greater than \\(12.075\\); but \\(12.070\\) is less than \\(12.075\\).",
        "misconceptionId": "G6-DECPLACE:r7-C"
      },
      {
        "text": "\\(9.75\\); \\(12.075\\); \\(12.07\\); \\(9.6\\)",
        "correct": false,
        "feedback": "Chose \\(9.75\\); \\(12.075\\); \\(12.07\\); \\(9.6\\). Ignored the whole parts and read the digits after the point as whole numbers, \\(75\\), \\(75\\), \\(7\\) and \\(6\\); but the whole part must be compared first.",
        "misconceptionId": "G6-DECCOMPARE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering decimals with different numbers of places, greatest first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:r7-B",
        "description": "Chose \\(12.075\\); \\(12.07\\); \\(9.6\\); \\(9.75\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Got the 12s right but compared \\(9.6\\) with \\(9.75\\) by their last digits, \\(6\\) and \\(5\\), so put \\(9.6\\) first; \\(9.6\\) is \\(9.60\\), which is less than \\(9.75\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-C",
        "description": "Chose \\(12.07\\); \\(12.075\\); \\(9.75\\); \\(9.6\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(12.07\\) as \\(12.7\\), dropping the zero after the point, so it looked greater than \\(12.075\\); but \\(12.070\\) is less than \\(12.075\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:r7-D",
        "description": "Chose \\(9.75\\); \\(12.075\\); \\(12.07\\); \\(9.6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ignored the whole parts and read the digits after the point as whole numbers, \\(75\\), \\(75\\), \\(7\\) and \\(6\\); but the whole part must be compared first.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "\\(8\\) bags of \\(4.5\\) kg each. Which route finds the total easily and correctly?",
    "options": [
      {
        "text": "double \\(4.5\\) to make \\(9\\), then keep \\(8\\) as it is",
        "correct": false,
        "feedback": "Chose double \\(4.5\\) to make \\(9\\), then keep \\(8\\) as it is. Doubled only one number and did not halve the other, so the product is doubled: \\(9 × 8 = 72\\), but \\(4.5 × 8 = 36\\). Halving \\(8\\) gives \\(9 × 4 = 36\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-A"
      },
      {
        "text": "double \\(4.5\\) to make \\(9\\), then double \\(8\\) to make \\(16\\)",
        "correct": false,
        "feedback": "Chose double \\(4.5\\) to make \\(9\\), then double \\(8\\) to make \\(16\\). Doubled the second number as well, so the total is four times too big: \\(9 × 16 = 144\\), and \\(144\\) is four times \\(36\\). Halving \\(8\\) gives \\(9 × 4 = 36\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-B"
      },
      {
        "text": "double \\(4.5\\) to make \\(9\\), then halve \\(8\\) to make \\(4\\)",
        "correct": true,
        "feedback": "Correct. Doubling \\(4.5\\) and halving \\(8\\) keeps the product: \\(9 × 4 = 36\\), which equals \\(4.5 × 8 = 36\\)."
      },
      {
        "text": "double \\(4.5\\) to make \\(9\\), then halve \\(8\\) to make \\(4\\) and add \\(9\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose double \\(4.5\\) to make \\(9\\), then halve \\(8\\) to make \\(4\\) and add \\(9\\) and \\(4\\). Added the two new numbers, \\(9 + 4 = 13\\), instead of multiplying them. The product is \\(9 × 4 = 36\\), which equals \\(4.5 × 8\\).",
        "misconceptionId": "G6-SHIFT10:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling one factor and halving the other.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-A",
        "description": "Chose double \\(4.5\\) to make \\(9\\), then keep \\(8\\) as it is",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled only one number and did not halve the other, so the product is doubled: \\(9 × 8 = 72\\), but \\(4.5 × 8 = 36\\).",
        "remediation": "Halving \\(8\\) gives \\(9 × 4 = 36\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-B",
        "description": "Chose double \\(4.5\\) to make \\(9\\), then double \\(8\\) to make \\(16\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the second number as well, so the total is four times too big: \\(9 × 16 = 144\\), and \\(144\\) is four times \\(36\\).",
        "remediation": "Halving \\(8\\) gives \\(9 × 4 = 36\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:r8-D",
        "description": "Chose double \\(4.5\\) to make \\(9\\), then halve \\(8\\) to make \\(4\\) and add \\(9\\) and \\(4\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the two new numbers, \\(9 + 4 = 13\\), instead of multiplying them.",
        "remediation": "The product is \\(9 × 4 = 36\\), which equals \\(4.5 × 8\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Mass: \\(9\\) ones; tenths \\(2\\); hundredths \\(0\\); thousandths double the tenths. In kilograms?",
    "options": [
      {
        "text": "\\(9.24\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.24\\) kg. Joined the tenths and the doubled digit, leaving the \\(0\\) hundredths out. The \\(4\\) must sit in the third place, so \\(9.204\\) kg.",
        "misconceptionId": "G6-HALFDOUBLE:r9-A"
      },
      {
        "text": "\\(9.204\\) kg",
        "correct": true,
        "feedback": "Correct. Tenths \\(2\\), hundredths \\(0\\), thousandths double \\(2\\), which is \\(4\\), after \\(9\\) ones give \\(9.204\\) kg."
      },
      {
        "text": "\\(9.024\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.024\\) kg. Put the \\(0\\) straight after the point, so the \\(2\\) slipped into hundredths. The tenths digit \\(2\\) comes first, then \\(0\\), then \\(4\\), giving \\(9.204\\) kg.",
        "misconceptionId": "G6-DECPLACE:r9-C"
      },
      {
        "text": "\\(9.224\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.224\\) kg. Copied the tenths digit into the hundredths, though that digit is \\(0\\). The hundredths is \\(0\\) and the thousandths is \\(4\\), so \\(9.204\\) kg.",
        "misconceptionId": "G6-DECPLACE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building a decimal from clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r9-A",
        "description": "Chose \\(9.24\\) kg",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Joined the tenths and the doubled digit, leaving the \\(0\\) hundredths out.",
        "remediation": "The \\(4\\) must sit in the third place, so \\(9.204\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:r9-C",
        "description": "Chose \\(9.024\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the \\(0\\) straight after the point, so the \\(2\\) slipped into hundredths.",
        "remediation": "The tenths digit \\(2\\) comes first, then \\(0\\), then \\(4\\), giving \\(9.204\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:r9-D",
        "description": "Chose \\(9.224\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Copied the tenths digit into the hundredths, though that digit is \\(0\\).",
        "remediation": "The hundredths is \\(0\\) and the thousandths is \\(4\\), so \\(9.204\\) kg."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A tap runs \\(0.08\\) litres a second. Water from \\(1000\\) seconds is shared equally among \\(100\\) buckets. How much is in half a bucket?",
    "options": [
      {
        "text": "\\(0.04\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.04\\) litres. Multiplied \\(0.08\\) by \\(100\\) instead of \\(1000\\), counting only its two decimal places: \\(0.08 × 100 = 8\\). Then \\(8 ÷ 100 = 0.08\\) and half is \\(0.04\\). The \\(1000\\) seconds give \\(0.08 × 1000 = 80\\).",
        "misconceptionId": "G6-ROUND:r10-A"
      },
      {
        "text": "\\(0.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.8\\) litres. Found one bucket's share and stopped without halving: \\(80 ÷ 100 = 0.8\\). Half a bucket is half of that: \\(0.8 ÷ 2 = 0.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:r10-B"
      },
      {
        "text": "\\(0.4\\) litres",
        "correct": true,
        "feedback": "Correct. \\(1000\\) seconds: \\(0.08 × 1000 = 80\\) litres. One bucket: \\(80 ÷ 100 = 0.8\\). Half a bucket: \\(0.8 ÷ 2 = 0.4\\)."
      },
      {
        "text": "\\(1.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.6\\) litres. Doubled the bucket's \\(0.8\\) litres instead of halving it: \\(0.8 + 0.8 = 1.6\\). Half a bucket is smaller than a bucket: \\(0.8 ÷ 2 = 0.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling up by \\(1000\\), scaling down by \\(100\\) and halving.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r10-A",
        "description": "Chose \\(0.04\\) litres",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(0.08\\) by \\(100\\) instead of \\(1000\\), counting only its two decimal places: \\(0.08 × 100 = 8\\).",
        "remediation": "Then \\(8 ÷ 100 = 0.08\\) and half is \\(0.04\\). The \\(1000\\) seconds give \\(0.08 × 1000 = 80\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r10-B",
        "description": "Chose \\(0.8\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Found one bucket's share and stopped without halving: \\(80 ÷ 100 = 0.8\\).",
        "remediation": "Half a bucket is half of that: \\(0.8 ÷ 2 = 0.4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r10-D",
        "description": "Chose \\(1.6\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the bucket's \\(0.8\\) litres instead of halving it: \\(0.8 + 0.8 = 1.6\\).",
        "remediation": "Half a bucket is smaller than a bucket: \\(0.8 ÷ 2 = 0.4\\)."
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
  title: "Decimals — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every decimals cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
