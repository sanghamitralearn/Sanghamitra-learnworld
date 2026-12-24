// Decimals — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-decimals-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch5DecimalsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-5-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 3;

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
    "question": "Which capacity in litres has \\(6\\) ones, \\(0\\) tenths, \\(2\\) hundredths and \\(5\\) thousandths?",
    "options": [
      {
        "text": "\\(6.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.25\\) litres. Left out the \\(0\\) tenths, so the \\(2\\) slid up into tenths. The \\(0\\) must be written, so \\(6.025\\) litres.",
        "misconceptionId": "G6-DECPLACE:w1-A"
      },
      {
        "text": "\\(6.205\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.205\\) litres. Wrote the digits in the order \\(2\\), \\(0\\), \\(5\\), with the \\(0\\) after the \\(2\\). The order after the point is tenths \\(0\\), hundredths \\(2\\), thousandths \\(5\\), so \\(6.025\\) litres.",
        "misconceptionId": "G6-DECPLACE:w1-B"
      },
      {
        "text": "\\(6.025\\) litres",
        "correct": true,
        "feedback": "Correct. Ones \\(6\\), tenths \\(0\\), hundredths \\(2\\), thousandths \\(5\\) give \\(6.025\\) litres."
      },
      {
        "text": "\\(60.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(60.25\\) litres. Read the \\(6\\) and the \\(0\\) as a two-digit whole number. The \\(0\\) is the tenths digit, after the point, so \\(6.025\\) litres.",
        "misconceptionId": "G6-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Write the ones digit, then the point, then one digit for each place in turn.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w1-A",
        "description": "Chose \\(6.25\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Left out the \\(0\\) tenths, so the \\(2\\) slid up into tenths.",
        "remediation": "The \\(0\\) must be written, so \\(6.025\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:w1-B",
        "description": "Chose \\(6.205\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the digits in the order \\(2\\), \\(0\\), \\(5\\), with the \\(0\\) after the \\(2\\).",
        "remediation": "The order after the point is tenths \\(0\\), hundredths \\(2\\), thousandths \\(5\\), so \\(6.025\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:w1-D",
        "description": "Chose \\(60.25\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(6\\) and the \\(0\\) as a two-digit whole number.",
        "remediation": "The \\(0\\) is the tenths digit, after the point, so \\(6.025\\) litres."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Share \\(85.2\\) grams equally among \\(100\\) tins. What do \\(2\\) tins hold?",
    "options": [
      {
        "text": "\\(17.04\\) grams",
        "correct": false,
        "feedback": "Chose \\(17.04\\) grams. Moved the point one place left for ÷\\(100\\): \\(85.2 ÷ 10 = 8.52\\), then took \\(2\\) tins: \\(8.52 + 8.52 = 17.04\\). Dividing by \\(100\\) moves it two places: \\(85.2 ÷ 100 = 0.852\\).",
        "misconceptionId": "G6-SHIFT10:w2-A"
      },
      {
        "text": "\\(170.4\\) grams",
        "correct": false,
        "feedback": "Chose \\(170.4\\) grams. Doubled the \\(85.2\\) and never shared it among \\(100\\) tins: \\(85.2 + 85.2 = 170.4\\). Share first: \\(85.2 ÷ 100 = 0.852\\), then \\(0.852 + 0.852 = 1.704\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-B"
      },
      {
        "text": "\\(0.426\\) grams",
        "correct": false,
        "feedback": "Chose \\(0.426\\) grams. Halved the \\(0.852\\) instead of doubling it: \\(0.852 ÷ 2 = 0.426\\). Two tins hold twice one tin: \\(0.852 + 0.852 = 1.704\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-C"
      },
      {
        "text": "\\(1.704\\) grams",
        "correct": true,
        "feedback": "Correct. One tin holds \\(85.2 ÷ 100 = 0.852\\), and two tins hold \\(0.852 + 0.852 = 1.704\\)."
      }
    ],
    "retryHint": "Find what one tin holds first, then use that for two tins.",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w2-A",
        "description": "Chose \\(17.04\\) grams",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left for ÷\\(100\\): \\(85.2 ÷ 10 = 8.52\\), then took \\(2\\) tins: \\(8.52 + 8.52 = 17.04\\).",
        "remediation": "Dividing by \\(100\\) moves it two places: \\(85.2 ÷ 100 = 0.852\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-B",
        "description": "Chose \\(170.4\\) grams",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(85.2\\) and never shared it among \\(100\\) tins: \\(85.2 + 85.2 = 170.4\\).",
        "remediation": "Share first: \\(85.2 ÷ 100 = 0.852\\), then \\(0.852 + 0.852 = 1.704\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-C",
        "description": "Chose \\(0.426\\) grams",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(0.852\\) instead of doubling it: \\(0.852 ÷ 2 = 0.426\\).",
        "remediation": "Two tins hold twice one tin: \\(0.852 + 0.852 = 1.704\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which list of lengths, in metres, runs smallest first?",
    "options": [
      {
        "text": "\\(0.28\\); \\(0.3\\); \\(0.309\\)",
        "correct": true,
        "feedback": "Correct. Write them with three places: \\(0.280\\); \\(0.300\\); \\(0.309\\), so the order is \\(0.28\\); \\(0.3\\); \\(0.309\\)."
      },
      {
        "text": "\\(0.3\\); \\(0.28\\); \\(0.309\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\); \\(0.28\\); \\(0.309\\). Read the digits after the point as whole numbers, \\(3\\), \\(28\\) and \\(309\\), but \\(0.3\\) is \\(0.300\\), which is more than \\(0.280\\).",
        "misconceptionId": "G6-DECCOMPARE:w3-B"
      },
      {
        "text": "\\(0.309\\); \\(0.3\\); \\(0.28\\)",
        "correct": false,
        "feedback": "Chose \\(0.309\\); \\(0.3\\); \\(0.28\\). Listed the greatest first, but smallest first must start with \\(0.28\\).",
        "misconceptionId": "G6-COMPARE:w3-C"
      },
      {
        "text": "\\(0.28\\); \\(0.309\\); \\(0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.28\\); \\(0.309\\); \\(0.3\\). Ordered by the tenths digit and then put the longer \\(0.309\\) ahead of \\(0.3\\) in the tie, but \\(0.3\\) is \\(0.300\\), which is less than \\(0.309\\).",
        "misconceptionId": "G6-DECCOMPARE:w3-D"
      }
    ],
    "retryHint": "Give every number the same count of places before comparing.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:w3-B",
        "description": "Chose \\(0.3\\); \\(0.28\\); \\(0.309\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(3\\), \\(28\\) and \\(309\\), but \\(0.3\\) is \\(0.300\\), which is more than \\(0.280\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-COMPARE:w3-C",
        "description": "Chose \\(0.309\\); \\(0.3\\); \\(0.28\\)",
        "rootCause": "Values Not Actually Compared — Listed the greatest first, but smallest first must start with \\(0.28\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w3-D",
        "description": "Chose \\(0.28\\); \\(0.309\\); \\(0.3\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered by the tenths digit and then put the longer \\(0.309\\) ahead of \\(0.3\\) in the tie, but \\(0.3\\) is \\(0.300\\), which is less than \\(0.309\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "A \\(5.6\\) km path joins a \\(0.15\\) km track. Which total distance is reasonable?",
    "options": [
      {
        "text": "\\(0.71\\) km",
        "correct": false,
        "feedback": "Chose \\(0.71\\) km. Lined the digits up from the right, \\(56 + 15 = 71\\), and put the point at the front. The total must be more than \\(5.6\\) km, and \\(5.6 + 0.15 = 5.75\\) km.",
        "misconceptionId": "G6-DECPLACE:w4-A"
      },
      {
        "text": "\\(5.75\\) km",
        "correct": true,
        "feedback": "Correct. \\(0.15\\) is about \\(0.2\\), so the total is about \\(5.6 + 0.2 = 5.8\\) km. The value \\(5.75\\) km is the one close to that."
      },
      {
        "text": "\\(5.21\\) km",
        "correct": false,
        "feedback": "Chose \\(5.21\\) km. Added the digits after the point as whole numbers, \\(6 + 15 = 21\\), and kept \\(5\\) as the whole part. That is less than \\(5.6\\) km, which cannot be, and \\(5.6 + 0.15 = 5.75\\) km.",
        "misconceptionId": "G6-DECCOMPARE:w4-C"
      },
      {
        "text": "\\(7.1\\) km",
        "correct": false,
        "feedback": "Chose \\(7.1\\) km. Read \\(0.15\\) as \\(1.5\\) and added: \\(5.6 + 1.5 = 7.1\\). The track is much shorter than \\(1.5\\) km, and \\(5.6 + 0.15 = 5.75\\) km.",
        "misconceptionId": "G6-DECCOMPARE:w4-D"
      }
    ],
    "retryHint": "Say whether the total must be more or less than \\(5.6\\), and roughly by how much.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w4-A",
        "description": "Chose \\(0.71\\) km",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, \\(56 + 15 = 71\\), and put the point at the front.",
        "remediation": "The total must be more than \\(5.6\\) km, and \\(5.6 + 0.15 = 5.75\\) km."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w4-C",
        "description": "Chose \\(5.21\\) km",
        "rootCause": "Decimals Compared as Whole Numbers — Added the digits after the point as whole numbers, \\(6 + 15 = 21\\), and kept \\(5\\) as the whole part.",
        "remediation": "That is less than \\(5.6\\) km, which cannot be, and \\(5.6 + 0.15 = 5.75\\) km."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w4-D",
        "description": "Chose \\(7.1\\) km",
        "rootCause": "Decimals Compared as Whole Numbers — Read \\(0.15\\) as \\(1.5\\) and added: \\(5.6 + 1.5 = 7.1\\).",
        "remediation": "The track is much shorter than \\(1.5\\) km, and \\(5.6 + 0.15 = 5.75\\) km."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A sack has \\(4.2\\) kg. \\(1.65\\) kg is sold. How much is left?",
    "options": [
      {
        "text": "\\(5.85\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.85\\) kg. Added the two masses, \\(4.2 + 1.65 = 5.85\\), instead of subtracting. What is left after a sale is less than \\(4.2\\) kg.",
        "misconceptionId": "G6-OPSWAP:w5-A"
      },
      {
        "text": "\\(3.45\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.45\\) kg. Subtracted the smaller digit from the larger in each column, \\(4 − 1 = 3\\), \\(6 − 2 = 4\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, so \\(4.20 − 1.65 = 2.55\\).",
        "misconceptionId": "G6-BORROW:w5-B"
      },
      {
        "text": "\\(2.55\\) kg",
        "correct": true,
        "feedback": "Correct. \\(4.2\\) is \\(4.20\\), and \\(4.20 − 1.65 = 2.55\\), borrowing across the point."
      },
      {
        "text": "\\(2.37\\) kg",
        "correct": false,
        "feedback": "Chose \\(2.37\\) kg. Lined the digits up from the right, reading \\(4.2\\) as \\(4.02\\): \\(4.02 − 1.65 = 2.37\\). The \\(2\\) is in the tenths place, so \\(4.2\\) is \\(4.20\\) and \\(4.20 − 1.65 = 2.55\\).",
        "misconceptionId": "G6-DECPLACE:w5-D"
      }
    ],
    "retryHint": "Write both masses with the same number of places, then subtract from the right and borrow where needed.",
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:w5-A",
        "description": "Chose \\(5.85\\) kg",
        "rootCause": "Wrong Operation Substituted — Added the two masses, \\(4.2 + 1.65 = 5.85\\), instead of subtracting.",
        "remediation": "What is left after a sale is less than \\(4.2\\) kg."
      },
      {
        "misconceptionId": "G6-BORROW:w5-B",
        "description": "Chose \\(3.45\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(4 − 1 = 3\\), \\(6 − 2 = 4\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, so \\(4.20 − 1.65 = 2.55\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w5-D",
        "description": "Chose \\(2.37\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(4.2\\) as \\(4.02\\): \\(4.02 − 1.65 = 2.37\\).",
        "remediation": "The \\(2\\) is in the tenths place, so \\(4.2\\) is \\(4.20\\) and \\(4.20 − 1.65 = 2.55\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "\\(6\\) sweets at ₹\\(1.25\\) each. Total cost in paise?",
    "options": [
      {
        "text": "\\(7.5\\) paise",
        "correct": false,
        "feedback": "Chose \\(7.5\\) paise. Multiplied \\(6 × 1.25 = 7.5\\) and wrote paise after it; \\(7.5\\) is in rupees, and \\(7.5 × 100 = 750\\).",
        "misconceptionId": "G6-UNITCONV:w6-A"
      },
      {
        "text": "\\(125\\) paise",
        "correct": false,
        "feedback": "Chose \\(125\\) paise. Changed ₹\\(1.25\\) into paise, \\(1.25 × 100 = 125\\), and stopped; that is one sweet, and six cost \\(6 × 125 = 750\\).",
        "misconceptionId": "G6-UNITCONV:w6-B"
      },
      {
        "text": "\\(625\\) paise",
        "correct": false,
        "feedback": "Chose \\(625\\) paise. Multiplied only the rupee part, \\(6 × 100 = 600\\), and added the \\(25\\) paise once, \\(600 + 25 = 625\\); the \\(25\\) paise is bought six times too, \\(6 × 125 = 750\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(750\\) paise",
        "correct": true,
        "feedback": "Correct. \\(1.25 × 100 = 125\\) paise for one sweet, then \\(6 × 125 = 750\\)."
      }
    ],
    "retryHint": "Change the price of one sweet into paise first, then count six of them.",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:w6-A",
        "description": "Chose \\(7.5\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(6 × 1.25 = 7.5\\) and wrote paise after it; \\(7.5\\) is in rupees, and \\(7.5 × 100 = 750\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-UNITCONV:w6-B",
        "description": "Chose \\(125\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Changed ₹\\(1.25\\) into paise, \\(1.25 × 100 = 125\\), and stopped; that is one sweet, and six cost \\(6 × 125 = 750\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-C",
        "description": "Chose \\(625\\) paise",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the rupee part, \\(6 × 100 = 600\\), and added the \\(25\\) paise once, \\(600 + 25 = 625\\); the \\(25\\) paise is bought six times too, \\(6 × 125 = 750\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "A can has \\(14.6\\) litres. \\(3.8\\) litres are poured out. How much is left?",
    "options": [
      {
        "text": "\\(10.8\\) litres",
        "correct": true,
        "feedback": "Correct. \\(3.8\\) is \\(0.2\\) less than \\(4\\), so \\(14.6 − 4 = 10.6\\) and then \\(10.6 + 0.2 = 10.8\\) litres."
      },
      {
        "text": "\\(11.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(11.2\\) litres. Subtracted the smaller digit from the larger in each column, \\(4 − 3 = 1\\) and \\(8 − 6 = 2\\), with no borrowing. The \\(8\\) tenths cannot come off \\(6\\) tenths, so \\(14.6 − 3.8 = 10.8\\).",
        "misconceptionId": "G6-BORROW:w7-B"
      },
      {
        "text": "\\(10.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(10.6\\) litres. Subtracted \\(4\\) from \\(14.6\\), \\(14.6 − 4 = 10.6\\), and stopped there. Taking \\(4\\) away removes \\(0.2\\) more than \\(3.8\\), so \\(0.2\\) is added back.",
        "misconceptionId": "G6-MULTISTEP:w7-C"
      },
      {
        "text": "\\(10.4\\) litres",
        "correct": false,
        "feedback": "Chose \\(10.4\\) litres. Subtracted \\(4\\) from \\(14.6\\) to get \\(10.6\\), then took off \\(0.2\\) more: \\(10.6 − 0.2 = 10.4\\). Taking \\(4\\) away removes \\(0.2\\) too much, so \\(0.2\\) is added back.",
        "misconceptionId": "G6-COMPENSATE:w7-D"
      }
    ],
    "retryHint": "Round the amount taken away to a whole number, subtract it, and then correct for the difference.",
    "backward": "Adding and subtracting near multiples of one, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:w7-B",
        "description": "Chose \\(11.2\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(4 − 3 = 1\\) and \\(8 − 6 = 2\\), with no borrowing.",
        "remediation": "The \\(8\\) tenths cannot come off \\(6\\) tenths, so \\(14.6 − 3.8 = 10.8\\)."
      },
      {
        "misconceptionId": "G6-MULTISTEP:w7-C",
        "description": "Chose \\(10.6\\) litres",
        "rootCause": "Multi-Step Problem Stopped Early — Subtracted \\(4\\) from \\(14.6\\), \\(14.6 − 4 = 10.6\\), and stopped there.",
        "remediation": "Taking \\(4\\) away removes \\(0.2\\) more than \\(3.8\\), so \\(0.2\\) is added back."
      },
      {
        "misconceptionId": "G6-COMPENSATE:w7-D",
        "description": "Chose \\(10.4\\) litres",
        "rootCause": "Rounded Then Compensated Wrongly (Near Whole Numbers) — Subtracted \\(4\\) from \\(14.6\\) to get \\(10.6\\), then took off \\(0.2\\) more: \\(10.6 − 0.2 = 10.4\\).",
        "remediation": "Taking \\(4\\) away removes \\(0.2\\) too much, so \\(0.2\\) is added back."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Round ₹\\(18.70\\) to the nearest rupee; estimate \\(8\\) pens at that price.",
    "options": [
      {
        "text": "₹\\(149.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(149.60\\). Multiplied the exact price, \\(8 × 18.70 = 149.60\\), without rounding; the price is rounded first, \\(18.70\\) to \\(19\\), and \\(8 × 19 = 152\\).",
        "misconceptionId": "G6-ROUND:w8-A"
      },
      {
        "text": "₹\\(152\\)",
        "correct": true,
        "feedback": "Correct. ₹\\(18.70\\) rounds to ₹\\(19\\), then \\(8 × 19 = 152\\)."
      },
      {
        "text": "₹\\(144\\)",
        "correct": false,
        "feedback": "Chose ₹\\(144\\). Cut \\(18.70\\) down to \\(18\\) instead of rounding, \\(8 × 18 = 144\\); \\(18.70\\) is nearer \\(19\\), so \\(8 × 19 = 152\\).",
        "misconceptionId": "G6-ROUND:w8-C"
      },
      {
        "text": "₹\\(160\\)",
        "correct": false,
        "feedback": "Chose ₹\\(160\\). Rounded \\(18.70\\) to the nearest ten, \\(20\\), and multiplied \\(8 × 20 = 160\\); the nearest rupee is \\(19\\), and \\(8 × 19 = 152\\).",
        "misconceptionId": "G6-ROUND:w8-D"
      }
    ],
    "retryHint": "Decide which two whole rupees \\(18.70\\) lies between, and which of them it is nearer to.",
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w8-A",
        "description": "Chose ₹\\(149.60\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the exact price, \\(8 × 18.70 = 149.60\\), without rounding; the price is rounded first, \\(18.70\\) to \\(19\\), and \\(8 × 19 = 152\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w8-C",
        "description": "Chose ₹\\(144\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(18.70\\) down to \\(18\\) instead of rounding, \\(8 × 18 = 144\\); \\(18.70\\) is nearer \\(19\\), so \\(8 × 19 = 152\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w8-D",
        "description": "Chose ₹\\(160\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(18.70\\) to the nearest ten, \\(20\\), and multiplied \\(8 × 20 = 160\\); the nearest rupee is \\(19\\), and \\(8 × 19 = 152\\).",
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
    "question": "Four equal steps run from \\(2\\) to \\(3\\). Which number is \\(3\\) steps from \\(2\\)?",
    "options": [
      {
        "text": "\\(2.3\\)",
        "correct": false,
        "feedback": "Chose \\(2.3\\). Took each step as \\(0.1\\), so \\(3\\) steps reach \\(2.3\\). Four equal steps cover \\(1\\), so each is \\(0.25\\), not \\(0.1\\).",
        "misconceptionId": "G6-SCALESTEP:d1-A"
      },
      {
        "text": "\\(2.75\\)",
        "correct": true,
        "feedback": "Correct. Four equal steps cover \\(1\\), so one step is \\(1 ÷ 4 = 0.25\\). Three steps of \\(0.25\\) make \\(0.75\\), so the number is \\(2 + 0.75 = 2.75\\)."
      },
      {
        "text": "\\(2.25\\)",
        "correct": false,
        "feedback": "Chose \\(2.25\\). Moved only one step of \\(0.25\\) from \\(2\\), not \\(3\\) steps. Three steps of \\(0.25\\) make \\(0.75\\), so \\(2.75\\).",
        "misconceptionId": "G6-SHIFT10:d1-C"
      },
      {
        "text": "\\(2.6\\)",
        "correct": false,
        "feedback": "Chose \\(2.6\\). Divided \\(1\\) by \\(5\\), counting the marks instead of the steps, so each step was \\(0.2\\). Four steps from \\(2\\) to \\(3\\) make each step \\(0.25\\), and \\(3\\) steps make \\(0.75\\).",
        "misconceptionId": "G6-WRONGOP:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SCALESTEP:d1-A",
        "description": "Chose \\(2.3\\)",
        "rootCause": "Number Line Steps Misread (Reading Error) — Took each step as \\(0.1\\), so \\(3\\) steps reach \\(2.3\\).",
        "remediation": "Four equal steps cover \\(1\\), so each is \\(0.25\\), not \\(0.1\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d1-C",
        "description": "Chose \\(2.25\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved only one step of \\(0.25\\) from \\(2\\), not \\(3\\) steps.",
        "remediation": "Three steps of \\(0.25\\) make \\(0.75\\), so \\(2.75\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d1-D",
        "description": "Chose \\(2.6\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(1\\) by \\(5\\), counting the marks instead of the steps, so each step was \\(0.2\\).",
        "remediation": "Four steps from \\(2\\) to \\(3\\) make each step \\(0.25\\), and \\(3\\) steps make \\(0.75\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Multiply \\(0.18\\) litres by \\(4\\), halve it, then multiply by what to get \\(360\\) litres?",
    "options": [
      {
        "text": "multiply by \\(1000\\)",
        "correct": true,
        "feedback": "Correct. \\(0.18 × 4 = 0.72\\), and halving gives \\(0.72 ÷ 2 = 0.36\\). To reach \\(360\\) the point moves three places: \\(0.36 × 1000 = 360\\)."
      },
      {
        "text": "multiply by \\(500\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(500\\). Skipped the halving and worked from \\(0.72\\), which needs a smaller multiplier: \\(0.72 × 500 = 360\\). After halving the amount is \\(0.36\\), and \\(0.36 × 1000 = 360\\).",
        "misconceptionId": "G6-HALFDOUBLE:d2-B"
      },
      {
        "text": "multiply by \\(100\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(100\\). Moved the point two places right from \\(0.36\\), which gives \\(36\\) and not \\(360\\): \\(0.36 × 100 = 36\\). Three places are needed: \\(0.36 × 1000 = 360\\).",
        "misconceptionId": "G6-SHIFT10:d2-C"
      },
      {
        "text": "multiply by \\(250\\)",
        "correct": false,
        "feedback": "Chose multiply by \\(250\\). Doubled \\(0.72\\) to \\(1.44\\) instead of halving it: \\(1.44 × 250 = 360\\). Halving gives \\(0.72 ÷ 2 = 0.36\\), and \\(0.36 × 1000 = 360\\).",
        "misconceptionId": "G6-HALFDOUBLE:d2-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d2-B",
        "description": "Chose multiply by \\(500\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Skipped the halving and worked from \\(0.72\\), which needs a smaller multiplier: \\(0.72 × 500 = 360\\).",
        "remediation": "After halving the amount is \\(0.36\\), and \\(0.36 × 1000 = 360\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d2-C",
        "description": "Chose multiply by \\(100\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places right from \\(0.36\\), which gives \\(36\\) and not \\(360\\): \\(0.36 × 100 = 36\\).",
        "remediation": "Three places are needed: \\(0.36 × 1000 = 360\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d2-D",
        "description": "Chose multiply by \\(250\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(0.72\\) to \\(1.44\\) instead of halving it: \\(1.44 × 250 = 360\\).",
        "remediation": "Halving gives \\(0.72 ÷ 2 = 0.36\\), and \\(0.36 × 1000 = 360\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which rounds to \\(12.46\\) at two places and to \\(12.5\\) at one place?",
    "options": [
      {
        "text": "\\(12.451\\) km",
        "correct": false,
        "feedback": "Chose \\(12.451\\) km. Rounded up because a digit follows the hundredths place, \\(12.45 + 0.01 = 12.46\\), but a final \\(1\\) is below \\(5\\), so \\(12.451\\) stays \\(12.45\\).",
        "misconceptionId": "G6-ROUND:d3-A"
      },
      {
        "text": "\\(12.468\\) km",
        "correct": false,
        "feedback": "Chose \\(12.468\\) km. Cut off the \\(8\\) without rounding, leaving \\(12.46\\), but \\(8\\) thousandths is \\(5\\) or more, so \\(12.468\\) rounds up to \\(12.47\\).",
        "misconceptionId": "G6-ROUND:d3-B"
      },
      {
        "text": "\\(12.465\\) km",
        "correct": false,
        "feedback": "Chose \\(12.465\\) km. Rounded the halfway digit \\(5\\) down to leave \\(12.46\\), but a \\(5\\) rounds up, so \\(12.465\\) gives \\(12.47\\) at two places.",
        "misconceptionId": "G6-ROUND:d3-C"
      },
      {
        "text": "\\(12.457\\) km",
        "correct": true,
        "feedback": "Correct. At two places the \\(7\\) rounds \\(12.45\\) up to \\(12.45 + 0.01 = 12.46\\), and at one place the \\(5\\) rounds \\(12.4\\) up to \\(12.5\\)."
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond the nearest tenth or whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d3-A",
        "description": "Chose \\(12.451\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded up because a digit follows the hundredths place, \\(12.45 + 0.01 = 12.46\\), but a final \\(1\\) is below \\(5\\), so \\(12.451\\) stays \\(12.45\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d3-B",
        "description": "Chose \\(12.468\\) km",
        "rootCause": "Rounding or Significant Figures Error — Cut off the \\(8\\) without rounding, leaving \\(12.46\\), but \\(8\\) thousandths is \\(5\\) or more, so \\(12.468\\) rounds up to \\(12.47\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d3-C",
        "description": "Chose \\(12.465\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway digit \\(5\\) down to leave \\(12.46\\), but a \\(5\\) rounds up, so \\(12.465\\) gives \\(12.47\\) at two places.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Check each sum with the inverse. Which sum is wrong?",
    "options": [
      {
        "text": "\\(4.6 + 2.9 = 7.5\\)",
        "correct": false,
        "feedback": "Chose \\(4.6 + 2.9 = 7.5\\). Checked \\(7.5 − 2.9\\) by taking the smaller digit from the larger in each column: \\(7 − 2 = 5\\) and \\(9 − 5 = 4\\), giving \\(5.4\\). Done properly \\(7.5 − 2.9 = 4.6\\), so the sum is right.",
        "misconceptionId": "G6-BORROW:d4-A"
      },
      {
        "text": "\\(8.3 + 1.8 = 10.1\\)",
        "correct": false,
        "feedback": "Chose \\(8.3 + 1.8 = 10.1\\). Checked \\(10.1 − 1.8\\) by subtracting the whole parts, \\(10 − 1 = 9\\), and keeping the tenths of \\(10.1\\), giving \\(9.1\\). Done properly \\(10.1 − 1.8 = 8.3\\), so the sum is right.",
        "misconceptionId": "G6-DECPLACE:d4-B"
      },
      {
        "text": "\\(6.4 + 2.8 = 9.1\\)",
        "correct": true,
        "feedback": "Correct. Check by subtracting: \\(9.1 − 2.8 = 6.3\\), which is not \\(6.4\\), so the sum is wrong. The right total is \\(6.4 + 2.8 = 9.2\\)."
      },
      {
        "text": "\\(5.7 + 3.6 = 9.3\\)",
        "correct": false,
        "feedback": "Chose \\(5.7 + 3.6 = 9.3\\). Checked by adding again instead of subtracting: \\(9.3 + 3.6 = 12.9\\), which is not \\(5.7\\). The inverse is \\(9.3 − 3.6 = 5.7\\), so the sum is right.",
        "misconceptionId": "G6-OPSWAP:d4-D"
      }
    ],
    "backward": "Adding and subtracting decimals using place value, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d4-A",
        "description": "Chose \\(4.6 + 2.9 = 7.5\\)",
        "rootCause": "Borrowing Error in Subtraction — Checked \\(7.5 − 2.9\\) by taking the smaller digit from the larger in each column: \\(7 − 2 = 5\\) and \\(9 − 5 = 4\\), giving \\(5.4\\).",
        "remediation": "Done properly \\(7.5 − 2.9 = 4.6\\), so the sum is right."
      },
      {
        "misconceptionId": "G6-DECPLACE:d4-B",
        "description": "Chose \\(8.3 + 1.8 = 10.1\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Checked \\(10.1 − 1.8\\) by subtracting the whole parts, \\(10 − 1 = 9\\), and keeping the tenths of \\(10.1\\), giving \\(9.1\\).",
        "remediation": "Done properly \\(10.1 − 1.8 = 8.3\\), so the sum is right."
      },
      {
        "misconceptionId": "G6-OPSWAP:d4-D",
        "description": "Chose \\(5.7 + 3.6 = 9.3\\)",
        "rootCause": "Wrong Operation Substituted — Checked by adding again instead of subtracting: \\(9.3 + 3.6 = 12.9\\), which is not \\(5.7\\).",
        "remediation": "The inverse is \\(9.3 − 3.6 = 5.7\\), so the sum is right."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A tank had some litres. Adding \\(2.75\\) litres gives \\(9.1\\) litres. How many before?",
    "options": [
      {
        "text": "\\(6.26\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.26\\) litres. Lined the digits up from the right, reading \\(9.1\\) as \\(9.01\\): \\(9.01 − 2.75 = 6.26\\). The \\(1\\) is in the tenths place, so \\(9.1\\) is \\(9.10\\) and \\(9.10 − 2.75 = 6.35\\).",
        "misconceptionId": "G6-DECPLACE:d5-A"
      },
      {
        "text": "\\(11.85\\) litres",
        "correct": false,
        "feedback": "Chose \\(11.85\\) litres. Added the two amounts, \\(9.1 + 2.75 = 11.85\\), instead of undoing the addition. The tank held less before the \\(2.75\\) litres went in.",
        "misconceptionId": "G6-WRONGOP:d5-B"
      },
      {
        "text": "\\(6.35\\) litres",
        "correct": true,
        "feedback": "Correct. Before is after minus added, and \\(9.10 − 2.75 = 6.35\\), which checks since \\(6.35 + 2.75 = 9.10\\)."
      },
      {
        "text": "\\(7.65\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.65\\) litres. Subtracted the smaller digit from the larger in each column, \\(9 − 2 = 7\\), \\(7 − 1 = 6\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, so \\(9.10 − 2.75 = 6.35\\).",
        "misconceptionId": "G6-BORROW:d5-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d5-A",
        "description": "Chose \\(6.26\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(9.1\\) as \\(9.01\\): \\(9.01 − 2.75 = 6.26\\).",
        "remediation": "The \\(1\\) is in the tenths place, so \\(9.1\\) is \\(9.10\\) and \\(9.10 − 2.75 = 6.35\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d5-B",
        "description": "Chose \\(11.85\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the two amounts, \\(9.1 + 2.75 = 11.85\\), instead of undoing the addition.",
        "remediation": "The tank held less before the \\(2.75\\) litres went in."
      },
      {
        "misconceptionId": "G6-BORROW:d5-D",
        "description": "Chose \\(7.65\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(9 − 2 = 7\\), \\(7 − 1 = 6\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, so \\(9.10 − 2.75 = 6.35\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "\\(480 − 135 = 345\\) cm; \\(345\\) cm = \\(34.5\\) m. Which step is wrong?",
    "options": [
      {
        "text": "the conversion to metres",
        "correct": true,
        "feedback": "Correct. \\(480 − 135 = 345\\) is right, but \\(345\\) cm in metres is \\(345 ÷ 100 = 3.45\\), not \\(34.5\\), so the conversion is wrong."
      },
      {
        "text": "both steps",
        "correct": false,
        "feedback": "Chose both steps. Found the conversion slip, \\(345 ÷ 100 = 3.45\\), but also distrusted \\(480 − 135 = 345\\) because the two tens digits differ; the subtraction is right, since \\(345 + 135 = 480\\).",
        "misconceptionId": "G6-ARITH:d6-B"
      },
      {
        "text": "the subtraction",
        "correct": false,
        "feedback": "Chose the subtraction. Redid \\(480 − 135\\) without lowering the tens digit after borrowing, getting \\(355\\); the borrow lowers \\(8\\) tens to \\(7\\) tens, so \\(480 − 135 = 345\\) and the step is right.",
        "misconceptionId": "G6-BORROW:d6-C"
      },
      {
        "text": "neither step",
        "correct": false,
        "feedback": "Chose neither step. Divided \\(345\\) by \\(10\\), \\(345 ÷ 10 = 34.5\\), the same slip as the working, so the digits looked right; centimetres to metres needs ÷\\(100\\), \\(345 ÷ 100 = 3.45\\).",
        "misconceptionId": "G6-ARITH:d6-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ARITH:d6-B",
        "description": "Chose both steps",
        "rootCause": "Computation Error — Found the conversion slip, \\(345 ÷ 100 = 3.45\\), but also distrusted \\(480 − 135 = 345\\) because the two tens digits differ; the subtraction is right, since \\(345 + 135 = 480\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G6-BORROW:d6-C",
        "description": "Chose the subtraction",
        "rootCause": "Borrowing Error in Subtraction — Redid \\(480 − 135\\) without lowering the tens digit after borrowing, getting \\(355\\); the borrow lowers \\(8\\) tens to \\(7\\) tens, so \\(480 − 135 = 345\\) and the step is right.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G6-ARITH:d6-D",
        "description": "Chose neither step",
        "rootCause": "Computation Error — Divided \\(345\\) by \\(10\\), \\(345 ÷ 10 = 34.5\\), the same slip as the working, so the digits looked right; centimetres to metres needs ÷\\(100\\), \\(345 ÷ 100 = 3.45\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A jug holds \\(\\frac{3}{10} + \\frac{7}{1000}\\) litre. Write that as a decimal.",
    "options": [
      {
        "text": "\\(0.37\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.37\\) litres. Wrote \\(\\frac{7}{1000}\\) as \\(7\\) hundredths and joined it to the \\(3\\) tenths. Seven thousandths needs the \\(7\\) in the third place, with a \\(0\\) in hundredths.",
        "misconceptionId": "G6-DECPLACE:d7-A"
      },
      {
        "text": "\\(0.307\\) litres",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{10}\\) is \\(0.3\\) and \\(\\frac{7}{1000}\\) is \\(0.007\\), so together they are \\(0.307\\) litres."
      },
      {
        "text": "\\(0.037\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.037\\) litres. Read \\(\\frac{3}{10}\\) as \\(3\\) hundredths, so the \\(3\\) went one place too far right. Three tenths is \\(0.3\\), and \\(\\frac{7}{1000}\\) is \\(0.007\\), so \\(0.307\\) litres.",
        "misconceptionId": "G6-SHIFT10:d7-C"
      },
      {
        "text": "\\(3.007\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.007\\) litres. Put the numerator \\(3\\) in front of the point, as if \\(\\frac{3}{10}\\) were \\(3\\) wholes. Three tenths is \\(0.3\\), so the total is \\(0.307\\) litres.",
        "misconceptionId": "G6-DECPLACE:d7-D"
      }
    ],
    "backward": "The equivalence between decimal and fraction forms, from Stage 6, extended here beyond tenths and hundredths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d7-A",
        "description": "Chose \\(0.37\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote \\(\\frac{7}{1000}\\) as \\(7\\) hundredths and joined it to the \\(3\\) tenths.",
        "remediation": "Seven thousandths needs the \\(7\\) in the third place, with a \\(0\\) in hundredths."
      },
      {
        "misconceptionId": "G6-SHIFT10:d7-C",
        "description": "Chose \\(0.037\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Read \\(\\frac{3}{10}\\) as \\(3\\) hundredths, so the \\(3\\) went one place too far right.",
        "remediation": "Three tenths is \\(0.3\\), and \\(\\frac{7}{1000}\\) is \\(0.007\\), so \\(0.307\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-D",
        "description": "Chose \\(3.007\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the numerator \\(3\\) in front of the point, as if \\(\\frac{3}{10}\\) were \\(3\\) wholes.",
        "remediation": "Three tenths is \\(0.3\\), so the total is \\(0.307\\) litres."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "\\(5\\) notebooks cost ₹\\(37.50\\). A school buys \\(12\\) and shares the cost equally among \\(4\\) classes. What does each class pay?",
    "options": [
      {
        "text": "₹\\(90\\)",
        "correct": false,
        "feedback": "Chose ₹\\(90\\). Found the cost of \\(12\\) notebooks and stopped without sharing: \\(7.50 × 12 = 90\\). The cost is shared among \\(4\\) classes: \\(90 ÷ 4 = 22.5\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-A"
      },
      {
        "text": "₹\\(18\\)",
        "correct": false,
        "feedback": "Chose ₹\\(18\\). Divided the ₹\\(90\\) by \\(5\\), the notebook count in the first price, instead of by the \\(4\\) classes: \\(90 ÷ 5 = 18\\). Four classes share it: \\(90 ÷ 4 = 22.5\\).",
        "misconceptionId": "G6-WRONGOP:d8-B"
      },
      {
        "text": "₹\\(112.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(112.50\\). Took ₹\\(37.50\\) as the price of one notebook, so \\(12\\) cost \\(37.50 × 12 = 450\\) and \\(4\\) classes pay \\(450 ÷ 4 = 112.5\\). The ₹\\(37.50\\) buys \\(5\\) notebooks: \\(37.50 ÷ 5 = 7.5\\).",
        "misconceptionId": "G6-OTHER:d8-C"
      },
      {
        "text": "₹\\(22.50\\)",
        "correct": true,
        "feedback": "Correct. One notebook costs \\(37.50 ÷ 5 = 7.5\\), twelve cost \\(7.5 × 12 = 90\\), and \\(4\\) classes pay \\(90 ÷ 4 = 22.5\\), which is ₹\\(22.50\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6, extended here beyond a mental fact.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d8-A",
        "description": "Chose ₹\\(90\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of \\(12\\) notebooks and stopped without sharing: \\(7.50 × 12 = 90\\).",
        "remediation": "The cost is shared among \\(4\\) classes: \\(90 ÷ 4 = 22.5\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d8-B",
        "description": "Chose ₹\\(18\\)",
        "rootCause": "Wrong Operation Substituted — Divided the ₹\\(90\\) by \\(5\\), the notebook count in the first price, instead of by the \\(4\\) classes: \\(90 ÷ 5 = 18\\).",
        "remediation": "Four classes share it: \\(90 ÷ 4 = 22.5\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d8-C",
        "description": "Chose ₹\\(112.50\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took ₹\\(37.50\\) as the price of one notebook, so \\(12\\) cost \\(37.50 × 12 = 450\\) and \\(4\\) classes pay \\(450 ÷ 4 = 112.5\\).",
        "remediation": "The ₹\\(37.50\\) buys \\(5\\) notebooks: \\(37.50 ÷ 5 = 7.5\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Nearest tenth gives \\(3.5\\); nearest whole gives \\(3\\). Which distance fits?",
    "options": [
      {
        "text": "\\(3.52\\) km",
        "correct": false,
        "feedback": "Chose \\(3.52\\) km. Checked only the tenth, \\(3.52\\) to \\(3.5\\), and stopped, but to the nearest whole number \\(3.52\\) rounds up to \\(4\\), not \\(3\\).",
        "misconceptionId": "G6-ROUND:d9-A"
      },
      {
        "text": "\\(3.56\\) km",
        "correct": false,
        "feedback": "Chose \\(3.56\\) km. Took any number that starts \\(3.5\\) as rounding to \\(3.5\\), cutting \\(3.56\\) to \\(3.5\\), but \\(3.56\\) rounds up to \\(3.6\\) to the nearest tenth.",
        "misconceptionId": "G6-ROUND:d9-B"
      },
      {
        "text": "\\(3.43\\) km",
        "correct": false,
        "feedback": "Chose \\(3.43\\) km. Checked only the whole number, \\(3.43\\) to \\(3\\), and stopped, but to the nearest tenth \\(3.43\\) rounds down to \\(3.4\\), not \\(3.5\\).",
        "misconceptionId": "G6-ROUND:d9-C"
      },
      {
        "text": "\\(3.47\\) km",
        "correct": true,
        "feedback": "Correct. To the nearest tenth, \\(3.47\\) rounds up to \\(3.5\\), and to the nearest whole number it rounds down to \\(3\\)."
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "Later in this chapter, estimating rounds numbers to make quick checks.",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d9-A",
        "description": "Chose \\(3.52\\) km",
        "rootCause": "Rounding or Significant Figures Error — Checked only the tenth, \\(3.52\\) to \\(3.5\\), and stopped, but to the nearest whole number \\(3.52\\) rounds up to \\(4\\), not \\(3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d9-B",
        "description": "Chose \\(3.56\\) km",
        "rootCause": "Rounding or Significant Figures Error — Took any number that starts \\(3.5\\) as rounding to \\(3.5\\), cutting \\(3.56\\) to \\(3.5\\), but \\(3.56\\) rounds up to \\(3.6\\) to the nearest tenth.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d9-C",
        "description": "Chose \\(3.43\\) km",
        "rootCause": "Rounding or Significant Figures Error — Checked only the whole number, \\(3.43\\) to \\(3\\), and stopped, but to the nearest tenth \\(3.43\\) rounds down to \\(3.4\\), not \\(3.5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Which easier route gives the same answer as \\(6.9 + 3.5\\)?",
    "options": [
      {
        "text": "add \\(7\\) and \\(3.5\\), then add \\(0.1\\)",
        "correct": false,
        "feedback": "Chose add \\(7\\) and \\(3.5\\), then add \\(0.1\\). Added the \\(0.1\\) gained by rounding up instead of taking it back. \\(7 + 3.5 = 10.5\\), and \\(6.9\\) is \\(0.1\\) less than \\(7\\), so \\(10.5 − 0.1 = 10.4\\).",
        "misconceptionId": "G6-ROUND:d10-A"
      },
      {
        "text": "add \\(7\\) and \\(3.5\\), then subtract \\(1\\)",
        "correct": false,
        "feedback": "Chose add \\(7\\) and \\(3.5\\), then subtract \\(1\\). Subtracted \\(1\\), reading the gap between \\(6.9\\) and \\(7\\) as \\(1\\) instead of \\(0.1\\). The gap is \\(7 − 6.9 = 0.1\\), so \\(10.5 − 0.1 = 10.4\\).",
        "misconceptionId": "G6-WRONGOP:d10-B"
      },
      {
        "text": "add \\(7\\) and \\(3.5\\), then subtract \\(0.1\\)",
        "correct": true,
        "feedback": "Correct. \\(6.9\\) is \\(0.1\\) less than \\(7\\), so add \\(7\\) and \\(3.5\\) to get \\(10.5\\), then take off the extra \\(0.1\\): \\(10.5 − 0.1 = 10.4\\)."
      },
      {
        "text": "add \\(7\\) and \\(3.5\\), then subtract \\(0.9\\)",
        "correct": false,
        "feedback": "Chose add \\(7\\) and \\(3.5\\), then subtract \\(0.9\\). Subtracted \\(0.9\\), the decimal part of \\(6.9\\), instead of the gap to \\(7\\). The gap is \\(7 − 6.9 = 0.1\\), so \\(10.5 − 0.1 = 10.4\\).",
        "misconceptionId": "G6-WRONGOP:d10-D"
      }
    ],
    "backward": "Adding and subtracting near multiples of one, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d10-A",
        "description": "Chose add \\(7\\) and \\(3.5\\), then add \\(0.1\\)",
        "rootCause": "Rounding or Significant Figures Error — Added the \\(0.1\\) gained by rounding up instead of taking it back.",
        "remediation": "\\(7 + 3.5 = 10.5\\), and \\(6.9\\) is \\(0.1\\) less than \\(7\\), so \\(10.5 − 0.1 = 10.4\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-B",
        "description": "Chose add \\(7\\) and \\(3.5\\), then subtract \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(1\\), reading the gap between \\(6.9\\) and \\(7\\) as \\(1\\) instead of \\(0.1\\).",
        "remediation": "The gap is \\(7 − 6.9 = 0.1\\), so \\(10.5 − 0.1 = 10.4\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-D",
        "description": "Chose add \\(7\\) and \\(3.5\\), then subtract \\(0.9\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(0.9\\), the decimal part of \\(6.9\\), instead of the gap to \\(7\\).",
        "remediation": "The gap is \\(7 − 6.9 = 0.1\\), so \\(10.5 − 0.1 = 10.4\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A tank has \\(12.4\\) litres. It loses \\(4.85\\) litres, then gains \\(2.5\\) litres. Litres now?",
    "options": [
      {
        "text": "\\(10.05\\) litres",
        "correct": true,
        "feedback": "Correct. \\(12.40 − 4.85 = 7.55\\), and \\(7.55 + 2.50 = 10.05\\)."
      },
      {
        "text": "\\(9.69\\) litres",
        "correct": false,
        "feedback": "Chose \\(9.69\\) litres. Lined the digits up from the right, reading \\(12.4\\) as \\(12.04\\): \\(12.04 − 4.85 = 7.19\\) and \\(7.19 + 2.5 = 9.69\\). The \\(4\\) is in the tenths place, so \\(12.4\\) is \\(12.40\\) and \\(12.40 − 4.85 = 7.55\\).",
        "misconceptionId": "G6-DECPLACE:d11-B"
      },
      {
        "text": "\\(7.55\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.55\\) litres. Subtracted the loss, \\(12.40 − 4.85 = 7.55\\), and left out the gain. The tank then gains \\(2.5\\) litres, so \\(7.55 + 2.5 = 10.05\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(10.15\\) litres",
        "correct": false,
        "feedback": "Chose \\(10.15\\) litres. Subtracted \\(12.40 − 4.85\\) and borrowed for the hundredths, but wrote \\(14 − 8 = 6\\) in the tenths without taking \\(1\\) off the \\(4\\), getting \\(7.65\\). After lending \\(1\\) the tenths hold \\(3\\), and \\(13 − 8 = 5\\), so the loss leaves \\(7.55\\) and \\(7.55 + 2.5 = 10.05\\).",
        "misconceptionId": "G6-BORROW:d11-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d11-B",
        "description": "Chose \\(9.69\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(12.4\\) as \\(12.04\\): \\(12.04 − 4.85 = 7.19\\) and \\(7.19 + 2.5 = 9.69\\).",
        "remediation": "The \\(4\\) is in the tenths place, so \\(12.4\\) is \\(12.40\\) and \\(12.40 − 4.85 = 7.55\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose \\(7.55\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the loss, \\(12.40 − 4.85 = 7.55\\), and left out the gain.",
        "remediation": "The tank then gains \\(2.5\\) litres, so \\(7.55 + 2.5 = 10.05\\)."
      },
      {
        "misconceptionId": "G6-BORROW:d11-D",
        "description": "Chose \\(10.15\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(12.40 − 4.85\\) and borrowed for the hundredths, but wrote \\(14 − 8 = 6\\) in the tenths without taking \\(1\\) off the \\(4\\), getting \\(7.65\\).",
        "remediation": "After lending \\(1\\) the tenths hold \\(3\\), and \\(13 − 8 = 5\\), so the loss leaves \\(7.55\\) and \\(7.55 + 2.5 = 10.05\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Estimate \\(7\\) parcels of \\(6.85\\) kg and one of \\(3.15\\) kg, rounding to whole kilograms.",
    "options": [
      {
        "text": "\\(51.1\\) kg",
        "correct": false,
        "feedback": "Chose \\(51.1\\) kg. Multiplied and added the exact masses, \\(7 × 6.85 = 47.95\\) and \\(47.95 + 3.15 = 51.1\\), without rounding; rounding first gives \\(7 × 7 = 49\\) and \\(49 + 3 = 52\\).",
        "misconceptionId": "G6-ROUND:d12-A"
      },
      {
        "text": "\\(52\\) kg",
        "correct": true,
        "feedback": "Correct. \\(6.85\\) rounds to \\(7\\) and \\(3.15\\) rounds to \\(3\\); \\(7 × 7 = 49\\), then \\(49 + 3 = 52\\)."
      },
      {
        "text": "\\(49\\) kg",
        "correct": false,
        "feedback": "Chose \\(49\\) kg. Rounded \\(6.85\\) to \\(7\\) and multiplied, \\(7 × 7 = 49\\), but left out the single \\(3.15\\) kg parcel, which rounds to \\(3\\); \\(49 + 3 = 52\\).",
        "misconceptionId": "G6-ROUND:d12-C"
      },
      {
        "text": "\\(45\\) kg",
        "correct": false,
        "feedback": "Chose \\(45\\) kg. Cut \\(6.85\\) down to \\(6\\) instead of rounding, \\(7 × 6 = 42\\) and \\(42 + 3 = 45\\); \\(6.85\\) is nearer \\(7\\), so \\(7 × 7 = 49\\) and \\(49 + 3 = 52\\).",
        "misconceptionId": "G6-ROUND:d12-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d12-A",
        "description": "Chose \\(51.1\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Multiplied and added the exact masses, \\(7 × 6.85 = 47.95\\) and \\(47.95 + 3.15 = 51.1\\), without rounding; rounding first gives \\(7 × 7 = 49\\) and \\(49 + 3 = 52\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-C",
        "description": "Chose \\(49\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(6.85\\) to \\(7\\) and multiplied, \\(7 × 7 = 49\\), but left out the single \\(3.15\\) kg parcel, which rounds to \\(3\\); \\(49 + 3 = 52\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-D",
        "description": "Chose \\(45\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(6.85\\) down to \\(6\\) instead of rounding, \\(7 × 6 = 42\\) and \\(42 + 3 = 45\\); \\(6.85\\) is nearer \\(7\\), so \\(7 × 7 = 49\\) and \\(49 + 3 = 52\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "In \\(0.305\\), the \\(0\\) is a placeholder. Which statement is true?",
    "options": [
      {
        "text": "The \\(0\\) can go, as \\(0.35\\) is the same number.",
        "correct": false,
        "feedback": "Chose The \\(0\\) can go, as \\(0.35\\) is the same number. Dropped the placeholder, which moves the \\(5\\) up a place. \\(0.35\\) has \\(5\\) hundredths, so it is not equal to \\(0.305\\).",
        "misconceptionId": "G6-DECPLACE:d13-A"
      },
      {
        "text": "The \\(0\\) holds the tenths, so the \\(3\\) is \\(3\\) hundredths.",
        "correct": false,
        "feedback": "Chose The \\(0\\) holds the tenths, so the \\(3\\) is \\(3\\) hundredths. Counted the \\(0\\) before the point as the tenths place, pushing the \\(3\\) right. The \\(3\\) is the first digit after the point, so it is \\(3\\) tenths.",
        "misconceptionId": "G6-DECPLACE:d13-B"
      },
      {
        "text": "The \\(0\\) holds the hundredths, so the \\(5\\) is \\(5\\) thousandths.",
        "correct": true,
        "feedback": "Correct. The digits after the point are \\(3\\) tenths, \\(0\\) hundredths, \\(5\\) thousandths, so the \\(0\\) holds the hundredths and the \\(5\\) is \\(5\\) thousandths."
      },
      {
        "text": "The \\(0\\) makes the \\(5\\) worth \\(5\\) hundredths.",
        "correct": false,
        "feedback": "Chose The \\(0\\) makes the \\(5\\) worth \\(5\\) hundredths. Skipped the placeholder when counting the places, so the \\(5\\) looked second. The \\(0\\) fills hundredths, which puts the \\(5\\) in thousandths.",
        "misconceptionId": "G6-COUNT:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d13-A",
        "description": "Chose The \\(0\\) can go, as \\(0.35\\) is the same number.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the placeholder, which moves the \\(5\\) up a place.",
        "remediation": "\\(0.35\\) has \\(5\\) hundredths, so it is not equal to \\(0.305\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-B",
        "description": "Chose The \\(0\\) holds the tenths, so the \\(3\\) is \\(3\\) hundredths.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the \\(0\\) before the point as the tenths place, pushing the \\(3\\) right.",
        "remediation": "The \\(3\\) is the first digit after the point, so it is \\(3\\) tenths."
      },
      {
        "misconceptionId": "G6-COUNT:d13-D",
        "description": "Chose The \\(0\\) makes the \\(5\\) worth \\(5\\) hundredths.",
        "rootCause": "Counting Off-By-One — Skipped the placeholder when counting the places, so the \\(5\\) looked second.",
        "remediation": "The \\(0\\) fills hundredths, which puts the \\(5\\) in thousandths."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "\\(14\\) litres are shared equally among \\(4\\) tanks. One tank's litres are shared equally among \\(10\\) bottles. How much is in \\(3\\) bottles?",
    "options": [
      {
        "text": "\\(0.35\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.35\\) litres. Shared one tank's litres among the \\(10\\) bottles and stopped at one bottle: \\(3.5 ÷ 10 = 0.35\\). Three bottles hold three times that: \\(0.35 + 0.35 + 0.35 = 1.05\\).",
        "misconceptionId": "G6-MULTISTEP:d14-A"
      },
      {
        "text": "\\(1.05\\) litres",
        "correct": true,
        "feedback": "Correct. One tank: \\(14 ÷ 4 = 3.5\\). One bottle: \\(3.5 ÷ 10 = 0.35\\). Three bottles: \\(0.35 × 3 = 1.05\\)."
      },
      {
        "text": "\\(0.96\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.96\\) litres. Wrote \\(3\\) remainder \\(2\\) as \\(3.2\\) for the litres in a tank, then divided by \\(10\\) and tripled: \\(3.2 ÷ 10 = 0.32\\) and \\(0.32 + 0.32 + 0.32 = 0.96\\). The remainder \\(2\\) is half of \\(4\\), so \\(14 ÷ 4 = 3.5\\).",
        "misconceptionId": "G6-OTHER:d14-C"
      },
      {
        "text": "\\(0.105\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.105\\) litres. Divided \\(3.5\\) by \\(10\\) by moving the point two places left, giving \\(0.035\\), then tripled: \\(0.035 + 0.035 + 0.035 = 0.105\\). Dividing by \\(10\\) moves it one place: \\(3.5 ÷ 10 = 0.35\\).",
        "misconceptionId": "G6-SHIFT10:d14-D"
      }
    ],
    "backward": "Giving a division answer as a decimal, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d14-A",
        "description": "Chose \\(0.35\\) litres",
        "rootCause": "Multi-Step Problem Stopped Early — Shared one tank's litres among the \\(10\\) bottles and stopped at one bottle: \\(3.5 ÷ 10 = 0.35\\).",
        "remediation": "Three bottles hold three times that: \\(0.35 + 0.35 + 0.35 = 1.05\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d14-C",
        "description": "Chose \\(0.96\\) litres",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote \\(3\\) remainder \\(2\\) as \\(3.2\\) for the litres in a tank, then divided by \\(10\\) and tripled: \\(3.2 ÷ 10 = 0.32\\) and \\(0.32 + 0.32 + 0.32 = 0.96\\).",
        "remediation": "The remainder \\(2\\) is half of \\(4\\), so \\(14 ÷ 4 = 3.5\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d14-D",
        "description": "Chose \\(0.105\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(3.5\\) by \\(10\\) by moving the point two places left, giving \\(0.035\\), then tripled: \\(0.035 + 0.035 + 0.035 = 0.105\\).",
        "remediation": "Dividing by \\(10\\) moves it one place: \\(3.5 ÷ 10 = 0.35\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Rounded to one place, which is greater, and why: \\(5.84\\) or \\(5.76\\)?",
    "options": [
      {
        "text": "Neither, because both round to \\(5.8\\)",
        "correct": true,
        "feedback": "Correct. \\(5.84\\) rounds down to \\(5.8\\) and \\(5.76\\) rounds up to \\(5.8\\), so neither is greater."
      },
      {
        "text": "\\(5.84\\), because \\(5.84\\) rounds to \\(5.8\\) and \\(5.76\\) to \\(5.7\\)",
        "correct": false,
        "feedback": "Chose \\(5.84\\), because \\(5.84\\) rounds to \\(5.8\\) and \\(5.76\\) to \\(5.7\\). Cut \\(5.76\\) off at \\(5.7\\) instead of rounding up, but \\(6\\) hundredths is \\(5\\) or more, so \\(5.76\\) rounds up to \\(5.8\\).",
        "misconceptionId": "G6-ROUND:d15-B"
      },
      {
        "text": "\\(5.76\\), because \\(6\\) is more than \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(5.76\\), because \\(6\\) is more than \\(4\\). Compared the last digits, \\(6\\) and \\(4\\), as if they were the same place, but rounding to one place gives \\(5.8\\) for both.",
        "misconceptionId": "G6-ROUND:d15-C"
      },
      {
        "text": "\\(5.84\\), because \\(5.84\\) is more than \\(5.76\\)",
        "correct": false,
        "feedback": "Chose \\(5.84\\), because \\(5.84\\) is more than \\(5.76\\). Compared the numbers as given without rounding first, but rounded to one place both are \\(5.8\\).",
        "misconceptionId": "G6-ROUND:d15-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond rounding alone to comparing the rounded values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d15-B",
        "description": "Chose \\(5.84\\), because \\(5.84\\) rounds to \\(5.8\\) and \\(5.76\\) to \\(5.7\\)",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(5.76\\) off at \\(5.7\\) instead of rounding up, but \\(6\\) hundredths is \\(5\\) or more, so \\(5.76\\) rounds up to \\(5.8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d15-C",
        "description": "Chose \\(5.76\\), because \\(6\\) is more than \\(4\\)",
        "rootCause": "Rounding or Significant Figures Error — Compared the last digits, \\(6\\) and \\(4\\), as if they were the same place, but rounding to one place gives \\(5.8\\) for both.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d15-D",
        "description": "Chose \\(5.84\\), because \\(5.84\\) is more than \\(5.76\\)",
        "rootCause": "Rounding or Significant Figures Error — Compared the numbers as given without rounding first, but rounded to one place both are \\(5.8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Ravi says \\(52.4 ÷ 4 = 13.2\\). Which check shows he is wrong?",
    "options": [
      {
        "text": "\\(52.4 × 4 = 209.6\\)",
        "correct": false,
        "feedback": "Chose \\(52.4 × 4 = 209.6\\). Multiplied the number being divided instead of Ravi's answer, so the check does not undo the division. The check \\(13.2 × 4 = 52.8\\) is not \\(52.4\\).",
        "misconceptionId": "G6-WRONGOP:d16-A"
      },
      {
        "text": "\\(52.4 − 4 = 48.4\\)",
        "correct": false,
        "feedback": "Chose \\(52.4 − 4 = 48.4\\). Subtracted the divisor from the number divided, but subtracting does not undo dividing. Multiplying does, and \\(13.2 × 4 = 52.8\\), not \\(52.4\\).",
        "misconceptionId": "G6-INVERSE:d16-B"
      },
      {
        "text": "\\(13.2 + 4 = 17.2\\)",
        "correct": false,
        "feedback": "Chose \\(13.2 + 4 = 17.2\\). Added the divisor to Ravi's answer, but adding does not undo dividing. Multiplying undoes it, and \\(13.2 × 4 = 52.8\\), not \\(52.4\\).",
        "misconceptionId": "G6-INVERSE:d16-C"
      },
      {
        "text": "\\(13.2 × 4 = 52.8\\)",
        "correct": true,
        "feedback": "Correct. Undo the division by multiplying: \\(13.2 × 4 = 52.8\\), which is not \\(52.4\\), so Ravi is wrong. The true answer is \\(52.4 ÷ 4 = 13.1\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d16-A",
        "description": "Chose \\(52.4 × 4 = 209.6\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the number being divided instead of Ravi's answer, so the check does not undo the division.",
        "remediation": "The check \\(13.2 × 4 = 52.8\\) is not \\(52.4\\)."
      },
      {
        "misconceptionId": "G6-INVERSE:d16-B",
        "description": "Chose \\(52.4 − 4 = 48.4\\)",
        "rootCause": "Inverse Operation Not Used to Check — Subtracted the divisor from the number divided, but subtracting does not undo dividing.",
        "remediation": "Multiplying does, and \\(13.2 × 4 = 52.8\\), not \\(52.4\\)."
      },
      {
        "misconceptionId": "G6-INVERSE:d16-C",
        "description": "Chose \\(13.2 + 4 = 17.2\\)",
        "rootCause": "Inverse Operation Not Used to Check — Added the divisor to Ravi's answer, but adding does not undo dividing.",
        "remediation": "Multiplying undoes it, and \\(13.2 × 4 = 52.8\\), not \\(52.4\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "It is \\(−3.4\\) °C. It falls by \\(2.8\\) °C. New temperature?",
    "options": [
      {
        "text": "\\(−6.2\\) °C",
        "correct": true,
        "feedback": "Correct. A fall moves left, so add the sizes and keep the minus: \\(3.4 + 2.8 = 6.2\\), giving \\(−6.2\\) °C."
      },
      {
        "text": "\\(6.2\\) °C",
        "correct": false,
        "feedback": "Chose \\(6.2\\) °C. Added the sizes, \\(3.4 + 2.8 = 6.2\\), and dropped the minus sign. A fall from below zero ends further below zero, so the reading stays negative.",
        "misconceptionId": "G6-DECPLACE:d17-B"
      },
      {
        "text": "\\(−0.6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−0.6\\) °C. Added the fall to the temperature, \\(−3.4 + 2.8 = −0.6\\), as if it were a rise. A fall moves left on the line, so \\(−3.4 − 2.8 = −6.2\\).",
        "misconceptionId": "G6-OTHER:d17-C"
      },
      {
        "text": "\\(−5.12\\) °C",
        "correct": false,
        "feedback": "Chose \\(−5.12\\) °C. Added the whole parts and the tenths separately, \\(3 + 2 = 5\\) and \\(4 + 8 = 12\\), and wrote them either side of the point. \\(12\\) tenths is \\(1\\) whole and \\(2\\) tenths, so \\(3.4 + 2.8 = 6.2\\).",
        "misconceptionId": "G6-DECALIGN:d17-D"
      }
    ],
    "backward": "Adding and subtracting decimals using place value, from Stage 6, extended here beyond positive decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d17-B",
        "description": "Chose \\(6.2\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the sizes, \\(3.4 + 2.8 = 6.2\\), and dropped the minus sign.",
        "remediation": "A fall from below zero ends further below zero, so the reading stays negative."
      },
      {
        "misconceptionId": "G6-OTHER:d17-C",
        "description": "Chose \\(−0.6\\) °C",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the fall to the temperature, \\(−3.4 + 2.8 = −0.6\\), as if it were a rise.",
        "remediation": "A fall moves left on the line, so \\(−3.4 − 2.8 = −6.2\\)."
      },
      {
        "misconceptionId": "G6-DECALIGN:d17-D",
        "description": "Chose \\(−5.12\\) °C",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the whole parts and the tenths separately, \\(3 + 2 = 5\\) and \\(4 + 8 = 12\\), and wrote them either side of the point.",
        "remediation": "\\(12\\) tenths is \\(1\\) whole and \\(2\\) tenths, so \\(3.4 + 2.8 = 6.2\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Multiply a length by \\(4\\), remove \\(35\\) cm: \\(2.45\\) m left. Length?",
    "options": [
      {
        "text": "\\(0.525\\) m",
        "correct": false,
        "feedback": "Chose \\(0.525\\) m. Subtracted the \\(35\\) cm again, \\(2.45 − 0.35 = 2.1\\), and divided \\(2.1 ÷ 4 = 0.525\\); the \\(35\\) cm was removed, so it is added back, \\(2.45 + 0.35 = 2.8\\) and \\(2.8 ÷ 4 = 0.7\\).",
        "misconceptionId": "G6-WORKBACK:d18-A"
      },
      {
        "text": "\\(2.8\\) m",
        "correct": false,
        "feedback": "Chose \\(2.8\\) m. Added the \\(35\\) cm back, \\(2.45 + 0.35 = 2.8\\), and stopped; the length was also multiplied by \\(4\\), so it is divided, \\(2.8 ÷ 4 = 0.7\\).",
        "misconceptionId": "G6-WORKBACK:d18-B"
      },
      {
        "text": "\\(11.2\\) m",
        "correct": false,
        "feedback": "Chose \\(11.2\\) m. Added the \\(35\\) cm back, \\(2.45 + 0.35 = 2.8\\), then multiplied by \\(4\\) again, \\(2.8 × 4 = 11.2\\); undoing a multiplication needs a division, \\(2.8 ÷ 4 = 0.7\\).",
        "misconceptionId": "G6-INVERSE:d18-C"
      },
      {
        "text": "\\(0.7\\) m",
        "correct": true,
        "feedback": "Correct. \\(35\\) cm is \\(0.35\\) m; undo the removal: \\(2.45 + 0.35 = 2.8\\); undo the multiplying: \\(2.8 ÷ 4 = 0.7\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond one step to working back through two operations.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d18-A",
        "description": "Chose \\(0.525\\) m",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted the \\(35\\) cm again, \\(2.45 − 0.35 = 2.1\\), and divided \\(2.1 ÷ 4 = 0.525\\); the \\(35\\) cm was removed, so it is added back, \\(2.45 + 0.35 = 2.8\\) and \\(2.8 ÷ 4 = 0.7\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-WORKBACK:d18-B",
        "description": "Chose \\(2.8\\) m",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the \\(35\\) cm back, \\(2.45 + 0.35 = 2.8\\), and stopped; the length was also multiplied by \\(4\\), so it is divided, \\(2.8 ÷ 4 = 0.7\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-INVERSE:d18-C",
        "description": "Chose \\(11.2\\) m",
        "rootCause": "Inverse Operation Not Used to Check — Added the \\(35\\) cm back, \\(2.45 + 0.35 = 2.8\\), then multiplied by \\(4\\) again, \\(2.8 × 4 = 11.2\\); undoing a multiplication needs a division, \\(2.8 ÷ 4 = 0.7\\).",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Which statement about ₹\\(6.05\\); ₹\\(6.5\\); ₹\\(6.50\\) is true?",
    "options": [
      {
        "text": "₹\\(6.05\\) is \\(6\\) rupees \\(50\\) paise.",
        "correct": false,
        "feedback": "Chose ₹\\(6.05\\) is \\(6\\) rupees \\(50\\) paise. Read the \\(5\\) as \\(50\\) paise and ignored the \\(0\\) in the tenths place. ₹\\(6.05\\) has no tenths, so it is \\(6\\) rupees \\(5\\) paise.",
        "misconceptionId": "G6-DECPLACE:d19-A"
      },
      {
        "text": "₹\\(6.5\\) and ₹\\(6.50\\) are the same amount.",
        "correct": true,
        "feedback": "Correct. ₹\\(6.5\\) is \\(5\\) tenths, which is \\(50\\) paise, and ₹\\(6.50\\) is \\(5\\) tenths and \\(0\\) hundredths, also \\(50\\) paise, so they are the same amount."
      },
      {
        "text": "₹\\(6.50\\) is worth more than ₹\\(6.5\\).",
        "correct": false,
        "feedback": "Chose ₹\\(6.50\\) is worth more than ₹\\(6.5\\). Treated the extra \\(0\\) as adding value, as a zero on the end of a whole number would. A \\(0\\) in the hundredths adds nothing, so both are \\(6\\) rupees \\(50\\) paise.",
        "misconceptionId": "G6-DECPLACE:d19-C"
      },
      {
        "text": "₹\\(6.5\\) is \\(6\\) rupees \\(5\\) paise.",
        "correct": false,
        "feedback": "Chose ₹\\(6.5\\) is \\(6\\) rupees \\(5\\) paise. Took the single digit \\(5\\) after the point as \\(5\\) paise. It is \\(5\\) tenths of a rupee, which is \\(50\\) paise, so ₹\\(6.5\\) is \\(6\\) rupees \\(50\\) paise.",
        "misconceptionId": "G6-DECPLACE:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d19-A",
        "description": "Chose ₹\\(6.05\\) is \\(6\\) rupees \\(50\\) paise.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(5\\) as \\(50\\) paise and ignored the \\(0\\) in the tenths place.",
        "remediation": "₹\\(6.05\\) has no tenths, so it is \\(6\\) rupees \\(5\\) paise."
      },
      {
        "misconceptionId": "G6-DECPLACE:d19-C",
        "description": "Chose ₹\\(6.50\\) is worth more than ₹\\(6.5\\).",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated the extra \\(0\\) as adding value, as a zero on the end of a whole number would.",
        "remediation": "A \\(0\\) in the hundredths adds nothing, so both are \\(6\\) rupees \\(50\\) paise."
      },
      {
        "misconceptionId": "G6-DECPLACE:d19-D",
        "description": "Chose ₹\\(6.5\\) is \\(6\\) rupees \\(5\\) paise.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the single digit \\(5\\) after the point as \\(5\\) paise.",
        "remediation": "It is \\(5\\) tenths of a rupee, which is \\(50\\) paise, so ₹\\(6.5\\) is \\(6\\) rupees \\(50\\) paise."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A jug holds double \\(0.35\\) litres. How many jugs hold \\(8.4\\) litres?",
    "options": [
      {
        "text": "\\(24\\) jugs",
        "correct": false,
        "feedback": "Chose \\(24\\) jugs. Used \\(0.35\\) litres as the jug's size and skipped the doubling: \\(0.35 × 24 = 8.4\\). A jug holds \\(0.7\\) litres, and \\(0.7 × 12 = 8.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d20-A"
      },
      {
        "text": "\\(6\\) jugs",
        "correct": false,
        "feedback": "Chose \\(6\\) jugs. Doubled the \\(0.35\\) twice, to \\(0.7\\) and then \\(1.4\\), so each jug was too big: \\(1.4 × 6 = 8.4\\). One doubling gives \\(0.7\\), and \\(0.7 × 12 = 8.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d20-B"
      },
      {
        "text": "\\(12\\) jugs",
        "correct": true,
        "feedback": "Correct. Double \\(0.35\\) is \\(0.35 + 0.35 = 0.7\\) litres. Counting jugs: \\(0.7 × 6 = 4.2\\) and \\(4.2 + 4.2 = 8.4\\), so \\(12\\) jugs."
      },
      {
        "text": "\\(120\\) jugs",
        "correct": false,
        "feedback": "Chose \\(120\\) jugs. Read \\(8.4\\) litres as \\(84\\) litres by moving the point a place: \\(0.7 × 120 = 84\\). The total is \\(8.4\\) litres, and \\(0.7 × 12 = 8.4\\).",
        "misconceptionId": "G6-DECPLACE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6, extended here beyond a mental fact.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d20-A",
        "description": "Chose \\(24\\) jugs",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Used \\(0.35\\) litres as the jug's size and skipped the doubling: \\(0.35 × 24 = 8.4\\).",
        "remediation": "A jug holds \\(0.7\\) litres, and \\(0.7 × 12 = 8.4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d20-B",
        "description": "Chose \\(6\\) jugs",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(0.35\\) twice, to \\(0.7\\) and then \\(1.4\\), so each jug was too big: \\(1.4 × 6 = 8.4\\).",
        "remediation": "One doubling gives \\(0.7\\), and \\(0.7 × 12 = 8.4\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d20-D",
        "description": "Chose \\(120\\) jugs",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(8.4\\) litres as \\(84\\) litres by moving the point a place: \\(0.7 × 120 = 84\\).",
        "remediation": "The total is \\(8.4\\) litres, and \\(0.7 × 12 = 8.4\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Rounding \\(6.996\\) to \\(2\\) places: which line is the first wrong one?",
    "options": [
      {
        "text": "\\(6\\) is \\(5\\) or more, so round up",
        "correct": false,
        "feedback": "Chose \\(6\\) is \\(5\\) or more, so round up. Thought the thousandths digit \\(6\\) was too small to round up, but \\(6\\) is \\(5\\) or more, so rounding up is right.",
        "misconceptionId": "G6-ROUND:d21-A"
      },
      {
        "text": "Tenths: \\(9 + 1 = 10\\), write \\(0\\), carry nothing",
        "correct": true,
        "feedback": "Correct. Tenths \\(9 + 1 = 10\\), so write \\(0\\) and carry \\(1\\), not nothing; then \\(6 + 1 = 7\\), giving \\(7.00\\)."
      },
      {
        "text": "Hundredths: \\(9 + 1 = 10\\), write \\(0\\), carry \\(1\\)",
        "correct": false,
        "feedback": "Chose Hundredths: \\(9 + 1 = 10\\), write \\(0\\), carry \\(1\\). Thought a \\(9\\) plus \\(1\\) cannot leave a \\(0\\), but \\(9 + 1 = 10\\) puts \\(0\\) in that place and carries the \\(1\\).",
        "misconceptionId": "G6-CARRY:d21-C"
      },
      {
        "text": "Units: \\(6 + 1 = 7\\)",
        "correct": false,
        "feedback": "Chose Units: \\(6 + 1 = 7\\). Blamed the units line, but with the carry of \\(1\\) that should reach it, \\(6 + 1 = 7\\) is right; the fault is the tenths line.",
        "misconceptionId": "G6-CARRY:d21-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond the nearest tenth or whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d21-A",
        "description": "Chose \\(6\\) is \\(5\\) or more, so round up",
        "rootCause": "Rounding or Significant Figures Error — Thought the thousandths digit \\(6\\) was too small to round up, but \\(6\\) is \\(5\\) or more, so rounding up is right.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-CARRY:d21-C",
        "description": "Chose Hundredths: \\(9 + 1 = 10\\), write \\(0\\), carry \\(1\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Thought a \\(9\\) plus \\(1\\) cannot leave a \\(0\\), but \\(9 + 1 = 10\\) puts \\(0\\) in that place and carries the \\(1\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-CARRY:d21-D",
        "description": "Chose Units: \\(6 + 1 = 7\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Blamed the units line, but with the carry of \\(1\\) that should reach it, \\(6 + 1 = 7\\) is right; the fault is the tenths line.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Which easier route finds \\(6.4 × 5\\) by using \\(10\\)?",
    "options": [
      {
        "text": "multiply \\(6.4\\) by \\(10\\), then halve the result",
        "correct": true,
        "feedback": "Correct. \\(5\\) is half of \\(10\\), so multiply by \\(10\\) and then halve: \\(6.4 × 10 = 64\\), and \\(64 ÷ 2 = 32\\)."
      },
      {
        "text": "halve \\(6.4\\), then divide the result by \\(10\\)",
        "correct": false,
        "feedback": "Chose halve \\(6.4\\), then divide the result by \\(10\\). Halved correctly, \\(6.4 ÷ 2 = 3.2\\), but then divided by \\(10\\) instead of multiplying: \\(3.2 ÷ 10 = 0.32\\). Multiplying gives \\(3.2 × 10 = 32\\).",
        "misconceptionId": "G6-SHIFT10:d22-B"
      },
      {
        "text": "divide \\(6.4\\) by \\(10\\), then double the result",
        "correct": false,
        "feedback": "Chose divide \\(6.4\\) by \\(10\\), then double the result. Moved the point the wrong way, dividing by \\(10\\) instead of multiplying, and then doubled: \\(6.4 ÷ 10 = 0.64\\) and \\(0.64 × 2 = 1.28\\). The route is \\(6.4 × 10 = 64\\), then \\(64 ÷ 2 = 32\\).",
        "misconceptionId": "G6-SHIFT10:d22-C"
      },
      {
        "text": "multiply \\(6.4\\) by \\(10\\), then double the result",
        "correct": false,
        "feedback": "Chose multiply \\(6.4\\) by \\(10\\), then double the result. Doubled where \\(5\\) needs a halving, since \\(5\\) is half of \\(10\\) and not twice \\(10\\). \\(6.4 × 10 = 64\\), and half of \\(64\\) is \\(32\\), while doubling gives \\(128\\).",
        "misconceptionId": "G6-HALFDOUBLE:d22-D"
      }
    ],
    "backward": "Doubling and halving decimals, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d22-B",
        "description": "Chose halve \\(6.4\\), then divide the result by \\(10\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Halved correctly, \\(6.4 ÷ 2 = 3.2\\), but then divided by \\(10\\) instead of multiplying: \\(3.2 ÷ 10 = 0.32\\).",
        "remediation": "Multiplying gives \\(3.2 × 10 = 32\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d22-C",
        "description": "Chose divide \\(6.4\\) by \\(10\\), then double the result",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point the wrong way, dividing by \\(10\\) instead of multiplying, and then doubled: \\(6.4 ÷ 10 = 0.64\\) and \\(0.64 × 2 = 1.28\\).",
        "remediation": "The route is \\(6.4 × 10 = 64\\), then \\(64 ÷ 2 = 32\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d22-D",
        "description": "Chose multiply \\(6.4\\) by \\(10\\), then double the result",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled where \\(5\\) needs a halving, since \\(5\\) is half of \\(10\\) and not twice \\(10\\).",
        "remediation": "\\(6.4 × 10 = 64\\), and half of \\(64\\) is \\(32\\), while doubling gives \\(128\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "It is \\(−5.8\\) °C. It rises \\(2.35\\) °C. New temperature?",
    "options": [
      {
        "text": "\\(−8.15\\) °C",
        "correct": false,
        "feedback": "Chose \\(−8.15\\) °C. Added the sizes, \\(5.8 + 2.35 = 8.15\\), and kept the minus as if the temperature had fallen. A rise moves right, toward zero, so the reading is closer to zero than \\(−5.8\\).",
        "misconceptionId": "G6-DECPLACE:d23-A"
      },
      {
        "text": "\\(3.45\\) °C",
        "correct": false,
        "feedback": "Chose \\(3.45\\) °C. Subtracted the sizes, \\(5.80 − 2.35 = 3.45\\), but dropped the minus sign. The start is below zero and the rise is less than \\(5.8\\), so the reading is still below zero.",
        "misconceptionId": "G6-DECPLACE:d23-B"
      },
      {
        "text": "\\(−3.45\\) °C",
        "correct": true,
        "feedback": "Correct. A rise moves right, so subtract the sizes and keep the sign of the larger: \\(5.80 − 2.35 = 3.45\\), giving \\(−3.45\\) °C."
      },
      {
        "text": "\\(−2.73\\) °C",
        "correct": false,
        "feedback": "Chose \\(−2.73\\) °C. Lined the digits up from the right, reading \\(−5.8\\) as \\(−5.08\\): \\(−5.08 + 2.35 = −2.73\\). The \\(8\\) is in the tenths place, so \\(−5.8\\) is \\(−5.80\\) and \\(−5.80 + 2.35 = −3.45\\).",
        "misconceptionId": "G6-DECPLACE:d23-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6, extended here beyond positive decimals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d23-A",
        "description": "Chose \\(−8.15\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the sizes, \\(5.8 + 2.35 = 8.15\\), and kept the minus as if the temperature had fallen.",
        "remediation": "A rise moves right, toward zero, so the reading is closer to zero than \\(−5.8\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d23-B",
        "description": "Chose \\(3.45\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted the sizes, \\(5.80 − 2.35 = 3.45\\), but dropped the minus sign.",
        "remediation": "The start is below zero and the rise is less than \\(5.8\\), so the reading is still below zero."
      },
      {
        "misconceptionId": "G6-DECPLACE:d23-D",
        "description": "Chose \\(−2.73\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(−5.8\\) as \\(−5.08\\): \\(−5.08 + 2.35 = −2.73\\).",
        "remediation": "The \\(8\\) is in the tenths place, so \\(−5.8\\) is \\(−5.80\\) and \\(−5.80 + 2.35 = −3.45\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "\\(7.2 − 2.85\\): Mia adds \\(0.15\\) to both, then subtracts. Valid, and why?",
    "options": [
      {
        "text": "No: \\(3\\) is not \\(2.85\\), so the answer is only an estimate",
        "correct": false,
        "feedback": "Chose No: \\(3\\) is not \\(2.85\\), so the answer is only an estimate. Rounded \\(2.85\\) to \\(3\\) and treated \\(7.35 − 3\\) as a rough value; but \\(2.85 + 0.15 = 3\\) exactly, and \\(7.35 − 3 = 4.35\\) equals \\(7.2 − 2.85 = 4.35\\).",
        "misconceptionId": "G6-ROUND:d24-A"
      },
      {
        "text": "Yes: adding \\(0.15\\) to just one number leaves the difference unchanged",
        "correct": false,
        "feedback": "Chose Yes: adding \\(0.15\\) to just one number leaves the difference unchanged. Added \\(0.15\\) to \\(7.2\\) only, \\(7.2 + 0.15 = 7.35\\), and subtracted \\(2.85\\), \\(7.35 − 2.85 = 4.5\\); that is \\(0.15\\) too big, because the \\(0.15\\) must go on both numbers, \\(7.35 − 3 = 4.35\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-B"
      },
      {
        "text": "No: the \\(0.15\\) must be taken off again at the end",
        "correct": false,
        "feedback": "Chose No: the \\(0.15\\) must be taken off again at the end. Took \\(0.15\\) off the answer, \\(4.35 − 0.15 = 4.2\\), as if only one number had moved; both moved by \\(0.15\\), so nothing is owed back, and \\(7.35 − 3 = 4.35\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-C"
      },
      {
        "text": "Yes: the same \\(0.15\\) added to both leaves the difference unchanged",
        "correct": true,
        "feedback": "Correct. \\(7.2 + 0.15 = 7.35\\) and \\(2.85 + 0.15 = 3\\), so \\(7.35 − 3 = 4.35\\), the same as \\(7.2 − 2.85 = 4.35\\)."
      }
    ],
    "backward": "Adding and subtracting near multiples of one, from Stage 6, extended here beyond one decimal place to testing a shortcut.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d24-A",
        "description": "Chose No: \\(3\\) is not \\(2.85\\), so the answer is only an estimate",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.85\\) to \\(3\\) and treated \\(7.35 − 3\\) as a rough value; but \\(2.85 + 0.15 = 3\\) exactly, and \\(7.35 − 3 = 4.35\\) equals \\(7.2 − 2.85 = 4.35\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-B",
        "description": "Chose Yes: adding \\(0.15\\) to just one number leaves the difference unchanged",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(0.15\\) to \\(7.2\\) only, \\(7.2 + 0.15 = 7.35\\), and subtracted \\(2.85\\), \\(7.35 − 2.85 = 4.5\\); that is \\(0.15\\) too big, because the \\(0.15\\) must go on both numbers, \\(7.35 − 3 = 4.35\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-C",
        "description": "Chose No: the \\(0.15\\) must be taken off again at the end",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(0.15\\) off the answer, \\(4.35 − 0.15 = 4.2\\), as if only one number had moved; both moved by \\(0.15\\), so nothing is owed back, and \\(7.35 − 3 = 4.35\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Which statement about \\(4.07\\) m; \\(4.7\\) m; \\(4.70\\) m is true?",
    "options": [
      {
        "text": "\\(4.7\\) m and \\(4.07\\) m are the same length.",
        "correct": false,
        "feedback": "Chose \\(4.7\\) m and \\(4.07\\) m are the same length. Dropped the placeholder \\(0\\) in \\(4.07\\), so both looked like \\(4\\) and \\(7\\). The \\(0\\) keeps the \\(7\\) in hundredths, so \\(4.07\\) m is \\(4\\) metres \\(7\\) centimetres and \\(4.7\\) m is \\(70\\) centimetres.",
        "misconceptionId": "G6-DECPLACE:r1-A"
      },
      {
        "text": "\\(4.70\\) m is \\(4\\) metres \\(7\\) centimetres.",
        "correct": false,
        "feedback": "Chose \\(4.70\\) m is \\(4\\) metres \\(7\\) centimetres. Read the \\(70\\) hundredths as \\(7\\) centimetres. Seventy hundredths of a metre is \\(70\\) centimetres, so \\(4.70\\) m is \\(4\\) metres \\(70\\) centimetres.",
        "misconceptionId": "G6-DECPLACE:r1-B"
      },
      {
        "text": "\\(4.70\\) m is ten times \\(4.7\\) m.",
        "correct": false,
        "feedback": "Chose \\(4.70\\) m is ten times \\(4.7\\) m. Scaled the number up for the extra digit, as if the \\(0\\) shifted the \\(7\\) left. The \\(0\\) sits in hundredths and changes nothing, so the two lengths are equal.",
        "misconceptionId": "G6-RATIO:r1-C"
      },
      {
        "text": "\\(4.7\\) m and \\(4.70\\) m are the same length.",
        "correct": true,
        "feedback": "Correct. \\(4.7\\) m is \\(7\\) tenths, \\(70\\) centimetres, and \\(4.70\\) m is \\(7\\) tenths and \\(0\\) hundredths, also \\(70\\) centimetres, so the lengths are equal."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements about placeholder and trailing zeros.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r1-A",
        "description": "Chose \\(4.7\\) m and \\(4.07\\) m are the same length.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the placeholder \\(0\\) in \\(4.07\\), so both looked like \\(4\\) and \\(7\\).",
        "remediation": "The \\(0\\) keeps the \\(7\\) in hundredths, so \\(4.07\\) m is \\(4\\) metres \\(7\\) centimetres and \\(4.7\\) m is \\(70\\) centimetres."
      },
      {
        "misconceptionId": "G6-DECPLACE:r1-B",
        "description": "Chose \\(4.70\\) m is \\(4\\) metres \\(7\\) centimetres.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(70\\) hundredths as \\(7\\) centimetres.",
        "remediation": "Seventy hundredths of a metre is \\(70\\) centimetres, so \\(4.70\\) m is \\(4\\) metres \\(70\\) centimetres."
      },
      {
        "misconceptionId": "G6-RATIO:r1-C",
        "description": "Chose \\(4.70\\) m is ten times \\(4.7\\) m.",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled the number up for the extra digit, as if the \\(0\\) shifted the \\(7\\) left.",
        "remediation": "The \\(0\\) sits in hundredths and changes nothing, so the two lengths are equal."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Each container is filled twice with \\(0.15\\) litres. How many containers use \\(4.5\\) litres?",
    "options": [
      {
        "text": "\\(30\\) containers",
        "correct": false,
        "feedback": "Chose \\(30\\) containers. Counted one fill of \\(0.15\\) litres per container and skipped the second: \\(0.15 × 30 = 4.5\\). Each container takes \\(0.3\\) litres, and \\(0.3 × 15 = 4.5\\).",
        "misconceptionId": "G6-DECALIGN:r2-A"
      },
      {
        "text": "\\(15\\) containers",
        "correct": true,
        "feedback": "Correct. Each container takes \\(0.15 + 0.15 = 0.3\\) litres. Then \\(0.3 × 5 = 1.5\\), and \\(1.5 + 1.5 + 1.5 = 4.5\\), so \\(15\\) containers."
      },
      {
        "text": "\\(1.5\\) containers",
        "correct": false,
        "feedback": "Chose \\(1.5\\) containers. Treated \\(0.3\\) litres as \\(3\\) litres and lost the point: \\(1.5 × 3 = 4.5\\). Each container takes \\(0.3\\) litres, and \\(0.3 × 15 = 4.5\\).",
        "misconceptionId": "G6-DECPLACE:r2-C"
      },
      {
        "text": "\\(18\\) containers",
        "correct": false,
        "feedback": "Chose \\(18\\) containers. Doubled \\(0.15\\) by adding \\(0.1\\), which gives \\(0.25\\), and counted containers of that size: \\(0.25 × 18 = 4.5\\). Doubling \\(0.15\\) gives \\(0.15 + 0.15 = 0.3\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling a decimal and then finding the whole-number count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECALIGN:r2-A",
        "description": "Chose \\(30\\) containers",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted one fill of \\(0.15\\) litres per container and skipped the second: \\(0.15 × 30 = 4.5\\).",
        "remediation": "Each container takes \\(0.3\\) litres, and \\(0.3 × 15 = 4.5\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r2-C",
        "description": "Chose \\(1.5\\) containers",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated \\(0.3\\) litres as \\(3\\) litres and lost the point: \\(1.5 × 3 = 4.5\\).",
        "remediation": "Each container takes \\(0.3\\) litres, and \\(0.3 × 15 = 4.5\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-D",
        "description": "Chose \\(18\\) containers",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(0.15\\) by adding \\(0.1\\), which gives \\(0.25\\), and counted containers of that size: \\(0.25 × 18 = 4.5\\).",
        "remediation": "Doubling \\(0.15\\) gives \\(0.15 + 0.15 = 0.3\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Rounding \\(19.98\\) to a whole number: which line is the first wrong one?",
    "options": [
      {
        "text": "Tenths digit \\(9\\), so round up",
        "correct": false,
        "feedback": "Chose Tenths digit \\(9\\), so round up. Thought a \\(9\\) is too big to round up and so stays put, but \\(9\\) tenths is \\(5\\) or more, so the units round up.",
        "misconceptionId": "G6-ROUND:r3-A"
      },
      {
        "text": "Tens: \\(1 + 1 = 2\\)",
        "correct": false,
        "feedback": "Chose Tens: \\(1 + 1 = 2\\). Thought only the units digit can change, so the tens must stay \\(1\\), but a carry of \\(1\\) from the units makes \\(1 + 1 = 2\\).",
        "misconceptionId": "G6-CARRY:r3-B"
      },
      {
        "text": "Units: \\(9 + 1 = 10\\), write \\(10\\), carry nothing",
        "correct": true,
        "feedback": "Correct. Units \\(9 + 1 = 10\\), and one place holds one digit, so write \\(0\\) and carry \\(1\\) to the tens: \\(1 + 1 = 2\\), giving \\(20\\)."
      },
      {
        "text": "Answer: \\(20\\)",
        "correct": false,
        "feedback": "Chose Answer: \\(20\\). Thought a whole number must keep a decimal point, so wanted \\(20.0\\), but rounding to a whole number leaves none.",
        "misconceptionId": "G6-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the wrong carry when rounding \\(6.996\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r3-A",
        "description": "Chose Tenths digit \\(9\\), so round up",
        "rootCause": "Rounding or Significant Figures Error — Thought a \\(9\\) is too big to round up and so stays put, but \\(9\\) tenths is \\(5\\) or more, so the units round up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-CARRY:r3-B",
        "description": "Chose Tens: \\(1 + 1 = 2\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Thought only the units digit can change, so the tens must stay \\(1\\), but a carry of \\(1\\) from the units makes \\(1 + 1 = 2\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-ROUND:r3-D",
        "description": "Chose Answer: \\(20\\)",
        "rootCause": "Rounding or Significant Figures Error — Thought a whole number must keep a decimal point, so wanted \\(20.0\\), but rounding to a whole number leaves none.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "\\(5\\) pieces of cloth, \\(8.6\\) metres each. Which shortcut finds the total length?",
    "options": [
      {
        "text": "multiply \\(8.6\\) by \\(10\\), then halve the result",
        "correct": true,
        "feedback": "Correct. \\(5\\) is half of \\(10\\), so multiply by \\(10\\) and then halve: \\(8.6 × 10 = 86\\), and \\(86 ÷ 2 = 43\\)."
      },
      {
        "text": "multiply \\(8.6\\) by \\(100\\), then halve the result",
        "correct": false,
        "feedback": "Chose multiply \\(8.6\\) by \\(100\\), then halve the result. Moved the point two places instead of one: \\(8.6 × 100 = 860\\), and half of that is \\(430\\). Ten is the number whose half is \\(5\\), so \\(8.6 × 10 = 86\\) and \\(86 ÷ 2 = 43\\).",
        "misconceptionId": "G6-SHIFT10:r4-B"
      },
      {
        "text": "multiply \\(8.6\\) by \\(2\\), then divide the result by \\(10\\)",
        "correct": false,
        "feedback": "Chose multiply \\(8.6\\) by \\(2\\), then divide the result by \\(10\\). Used the shortcut for dividing by \\(5\\), doubling and then dividing by \\(10\\), instead of the one for multiplying by \\(5\\). That gives \\(8.6 × 2 = 17.2\\) and \\(17.2 ÷ 10 = 1.72\\), but \\(8.6 × 10 = 86\\) and \\(86 ÷ 2 = 43\\).",
        "misconceptionId": "G6-HALFDOUBLE:r4-C"
      },
      {
        "text": "multiply \\(8.6\\) by \\(10\\), then double the result",
        "correct": false,
        "feedback": "Chose multiply \\(8.6\\) by \\(10\\), then double the result. Doubled after multiplying by \\(10\\): \\(86 × 2 = 172\\). Five is half of ten, so the second step is \\(86 ÷ 2 = 43\\).",
        "misconceptionId": "G6-HALFDOUBLE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for making a multiplication by \\(5\\) easier with ten and a half.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:r4-B",
        "description": "Chose multiply \\(8.6\\) by \\(100\\), then halve the result",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places instead of one: \\(8.6 × 100 = 860\\), and half of that is \\(430\\).",
        "remediation": "Ten is the number whose half is \\(5\\), so \\(8.6 × 10 = 86\\) and \\(86 ÷ 2 = 43\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r4-C",
        "description": "Chose multiply \\(8.6\\) by \\(2\\), then divide the result by \\(10\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Used the shortcut for dividing by \\(5\\), doubling and then dividing by \\(10\\), instead of the one for multiplying by \\(5\\).",
        "remediation": "That gives \\(8.6 × 2 = 17.2\\) and \\(17.2 ÷ 10 = 1.72\\), but \\(8.6 × 10 = 86\\) and \\(86 ÷ 2 = 43\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r4-D",
        "description": "Chose multiply \\(8.6\\) by \\(10\\), then double the result",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled after multiplying by \\(10\\): \\(86 × 2 = 172\\).",
        "remediation": "Five is half of ten, so the second step is \\(86 ÷ 2 = 43\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Start at \\(−7.4\\) °C and warm it by \\(2.85\\) °C. Final reading?",
    "options": [
      {
        "text": "\\(−4.55\\) °C",
        "correct": true,
        "feedback": "Correct. Warming moves right, so subtract the sizes and keep the minus: \\(7.40 − 2.85 = 4.55\\), giving \\(−4.55\\) °C."
      },
      {
        "text": "\\(−5.45\\) °C",
        "correct": false,
        "feedback": "Chose \\(−5.45\\) °C. Subtracted the smaller digit from the larger in each column of \\(7.40\\) and \\(2.85\\), \\(7 − 2 = 5\\), \\(8 − 4 = 4\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, with borrowing, so \\(7.40 − 2.85 = 4.55\\).",
        "misconceptionId": "G6-BORROW:r5-B"
      },
      {
        "text": "\\(−4.65\\) °C",
        "correct": false,
        "feedback": "Chose \\(−4.65\\) °C. Subtracted \\(7.40 − 2.85\\) and borrowed for the hundredths, but wrote \\(14 − 8 = 6\\) in the tenths without taking \\(1\\) off the \\(4\\). After lending \\(1\\) the tenths hold \\(3\\), and \\(13 − 8 = 5\\).",
        "misconceptionId": "G6-BORROW:r5-C"
      },
      {
        "text": "\\(−10.25\\) °C",
        "correct": false,
        "feedback": "Chose \\(−10.25\\) °C. Added the sizes, \\(7.4 + 2.85 = 10.25\\), and kept the minus as if the temperature had fallen. Warming moves right, toward zero, so the reading is above \\(−7.4\\).",
        "misconceptionId": "G6-DECPLACE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rise from a negative temperature.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:r5-B",
        "description": "Chose \\(−5.45\\) °C",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column of \\(7.40\\) and \\(2.85\\), \\(7 − 2 = 5\\), \\(8 − 4 = 4\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, with borrowing, so \\(7.40 − 2.85 = 4.55\\)."
      },
      {
        "misconceptionId": "G6-BORROW:r5-C",
        "description": "Chose \\(−4.65\\) °C",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(7.40 − 2.85\\) and borrowed for the hundredths, but wrote \\(14 − 8 = 6\\) in the tenths without taking \\(1\\) off the \\(4\\).",
        "remediation": "After lending \\(1\\) the tenths hold \\(3\\), and \\(13 − 8 = 5\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r5-D",
        "description": "Chose \\(−10.25\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the sizes, \\(7.4 + 2.85 = 10.25\\), and kept the minus as if the temperature had fallen.",
        "remediation": "Warming moves right, toward zero, so the reading is above \\(−7.4\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "\\(8.5 − 3.95\\): Leo adds \\(0.05\\) to both, then subtracts. Valid, and why?",
    "options": [
      {
        "text": "No: both numbers got bigger, so the answer is \\(0.05\\) bigger",
        "correct": false,
        "feedback": "Chose No: both numbers got bigger, so the answer is \\(0.05\\) bigger. Let the answer move with the numbers, \\(4.55 + 0.05 = 4.60\\); but both moved by \\(0.05\\), so the gap between them is unchanged, \\(8.55 − 4 = 4.55\\).",
        "misconceptionId": "G6-COMPARE:r6-A"
      },
      {
        "text": "Yes: the same \\(0.05\\) added to both leaves the difference unchanged",
        "correct": true,
        "feedback": "Correct. \\(8.5 + 0.05 = 8.55\\) and \\(3.95 + 0.05 = 4\\), so \\(8.55 − 4 = 4.55\\), the same as \\(8.5 − 3.95 = 4.55\\)."
      },
      {
        "text": "No: the number taken away got bigger, so the answer is \\(0.05\\) smaller",
        "correct": false,
        "feedback": "Chose No: the number taken away got bigger, so the answer is \\(0.05\\) smaller. Looked only at the number taken away, which grew by \\(0.05\\), and took \\(0.05\\) off the answer, \\(4.55 − 0.05 = 4.50\\); but the first number grew by \\(0.05\\) as well, so \\(8.55 − 4 = 4.55\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-C"
      },
      {
        "text": "No: the \\(0.05\\) must be taken off again at the end",
        "correct": false,
        "feedback": "Chose No: the \\(0.05\\) must be taken off again at the end. Took \\(0.05\\) off the answer, \\(4.55 − 0.05 = 4.50\\), as if only one number had moved; both moved by \\(0.05\\), so nothing is owed back, and \\(8.55 − 4 = 4.55\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a shortcut for a decimal subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r6-A",
        "description": "Chose No: both numbers got bigger, so the answer is \\(0.05\\) bigger",
        "rootCause": "Values Not Actually Compared — Let the answer move with the numbers, \\(4.55 + 0.05 = 4.60\\); but both moved by \\(0.05\\), so the gap between them is unchanged, \\(8.55 − 4 = 4.55\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-C",
        "description": "Chose No: the number taken away got bigger, so the answer is \\(0.05\\) smaller",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked only at the number taken away, which grew by \\(0.05\\), and took \\(0.05\\) off the answer, \\(4.55 − 0.05 = 4.50\\); but the first number grew by \\(0.05\\) as well, so \\(8.55 − 4 = 4.55\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-D",
        "description": "Chose No: the \\(0.05\\) must be taken off again at the end",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(0.05\\) off the answer, \\(4.55 − 0.05 = 4.50\\), as if only one number had moved; both moved by \\(0.05\\), so nothing is owed back, and \\(8.55 − 4 = 4.55\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Which price is \\(9\\) rupees and \\(6\\) paise?",
    "options": [
      {
        "text": "₹\\(9.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(9.60\\). Read \\(6\\) paise as \\(6\\) tenths of a rupee, which is \\(60\\) paise. Six paise is \\(0.06\\) rupee, so the price is ₹\\(9.06\\).",
        "misconceptionId": "G6-DECPLACE:r7-A"
      },
      {
        "text": "₹\\(0.96\\)",
        "correct": false,
        "feedback": "Chose ₹\\(0.96\\). Ran the \\(9\\) and the \\(6\\) together as \\(96\\) paise and lost the rupees. The \\(9\\) rupees stay in front, so ₹\\(9.06\\).",
        "misconceptionId": "G6-UNITCONV:r7-B"
      },
      {
        "text": "₹\\(9.06\\)",
        "correct": true,
        "feedback": "Correct. One rupee is \\(100\\) paise, so \\(6\\) paise is \\(0.06\\) rupee, and \\(9\\) rupees and \\(6\\) paise is ₹\\(9.06\\)."
      },
      {
        "text": "₹\\(906\\)",
        "correct": false,
        "feedback": "Chose ₹\\(906\\). Wrote the \\(0\\) placeholder but left out the point, so it reads \\(906\\) rupees. The point separates \\(9\\) rupees from \\(6\\) paise, giving ₹\\(9.06\\).",
        "misconceptionId": "G6-DECPLACE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading rupees and paise as one decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r7-A",
        "description": "Chose ₹\\(9.60\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(6\\) paise as \\(6\\) tenths of a rupee, which is \\(60\\) paise.",
        "remediation": "Six paise is \\(0.06\\) rupee, so the price is ₹\\(9.06\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:r7-B",
        "description": "Chose ₹\\(0.96\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Ran the \\(9\\) and the \\(6\\) together as \\(96\\) paise and lost the rupees.",
        "remediation": "The \\(9\\) rupees stay in front, so ₹\\(9.06\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-D",
        "description": "Chose ₹\\(906\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(0\\) placeholder but left out the point, so it reads \\(906\\) rupees.",
        "remediation": "The point separates \\(9\\) rupees from \\(6\\) paise, giving ₹\\(9.06\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "An \\(8.4\\) litre tank is poured equally into \\(7\\) containers. How much in \\(4\\) containers?",
    "options": [
      {
        "text": "\\(1.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.2\\) litres. Divided \\(8.4\\) by \\(7\\) to find one container and stopped: \\(8.4 ÷ 7 = 1.2\\). The question asks about \\(4\\) containers: \\(1.2 × 4 = 4.8\\).",
        "misconceptionId": "G6-MULTISTEP:r8-A"
      },
      {
        "text": "\\(5.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(5.2\\) litres. Added \\(4\\) to one container's share instead of multiplying: \\(1.2 + 4 = 5.2\\). Four containers hold four shares: \\(1.2 × 4 = 4.8\\).",
        "misconceptionId": "G6-SHIFT10:r8-B"
      },
      {
        "text": "\\(2.1\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.1\\) litres. Divided the \\(8.4\\) litres by \\(4\\) and not by \\(7\\): \\(8.4 ÷ 4 = 2.1\\). Divide by the \\(7\\) containers first: \\(8.4 ÷ 7 = 1.2\\), then \\(1.2 × 4 = 4.8\\).",
        "misconceptionId": "G6-OTHER:r8-C"
      },
      {
        "text": "\\(4.8\\) litres",
        "correct": true,
        "feedback": "Correct. One container: \\(8.4 ÷ 7 = 1.2\\). Four containers: \\(1.2 × 4 = 4.8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing a length equally and then taking several pieces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:r8-A",
        "description": "Chose \\(1.2\\) litres",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(8.4\\) by \\(7\\) to find one container and stopped: \\(8.4 ÷ 7 = 1.2\\).",
        "remediation": "The question asks about \\(4\\) containers: \\(1.2 × 4 = 4.8\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:r8-B",
        "description": "Chose \\(5.2\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(4\\) to one container's share instead of multiplying: \\(1.2 + 4 = 5.2\\).",
        "remediation": "Four containers hold four shares: \\(1.2 × 4 = 4.8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r8-C",
        "description": "Chose \\(2.1\\) litres",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the \\(8.4\\) litres by \\(4\\) and not by \\(7\\): \\(8.4 ÷ 4 = 2.1\\).",
        "remediation": "Divide by the \\(7\\) containers first: \\(8.4 ÷ 7 = 1.2\\), then \\(1.2 × 4 = 4.8\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which pair of distances is equal in value?",
    "options": [
      {
        "text": "\\(0.6\\) km and \\(0.60\\) km",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) is \\(6\\) tenths and \\(0.60\\) is \\(60\\) hundredths, which is the same amount, so the pair is equal."
      },
      {
        "text": "\\(0.06\\) km and \\(0.6\\) km",
        "correct": false,
        "feedback": "Chose \\(0.06\\) km and \\(0.6\\) km. Ignored the zero after the point, reading \\(0.06\\) as \\(0.6\\), but \\(0.06\\) is \\(6\\) hundredths and \\(0.6\\) is \\(60\\) hundredths.",
        "misconceptionId": "G6-DECCOMPARE:r9-B"
      },
      {
        "text": "\\(0.60\\) km and \\(6\\) km",
        "correct": false,
        "feedback": "Chose \\(0.60\\) km and \\(6\\) km. Read \\(0.60\\) as ten times \\(0.6\\), giving \\(6\\), but the extra zero adds no value: \\(0.60 = 0.6\\).",
        "misconceptionId": "G6-DECPLACE:r9-C"
      },
      {
        "text": "\\(0.60\\) km and \\(0.06\\) km",
        "correct": false,
        "feedback": "Chose \\(0.60\\) km and \\(0.06\\) km. Moved the final zero to the front of the \\(6\\), reading \\(0.60\\) as \\(0.06\\), but \\(0.60\\) is \\(60\\) hundredths and \\(0.06\\) is \\(6\\) hundredths.",
        "misconceptionId": "G6-SHIFT10:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing \\(7.40\\) seconds with \\(7.4\\) seconds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:r9-B",
        "description": "Chose \\(0.06\\) km and \\(0.6\\) km",
        "rootCause": "Decimals Compared as Whole Numbers — Ignored the zero after the point, reading \\(0.06\\) as \\(0.6\\), but \\(0.06\\) is \\(6\\) hundredths and \\(0.6\\) is \\(60\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECPLACE:r9-C",
        "description": "Chose \\(0.60\\) km and \\(6\\) km",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(0.60\\) as ten times \\(0.6\\), giving \\(6\\), but the extra zero adds no value: \\(0.60 = 0.6\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-SHIFT10:r9-D",
        "description": "Chose \\(0.60\\) km and \\(0.06\\) km",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the final zero to the front of the \\(6\\), reading \\(0.60\\) as \\(0.06\\), but \\(0.60\\) is \\(60\\) hundredths and \\(0.06\\) is \\(6\\) hundredths.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "A walk is \\(\\frac{7}{8}\\) of a kilometre. Which decimal length is that?",
    "options": [
      {
        "text": "\\(0.125\\) km",
        "correct": false,
        "feedback": "Chose \\(0.125\\) km. Used \\(8 − 7 = 1\\) as the number of eighths: \\(0.125 × 1 = 0.125\\). Seven eighths are \\(0.125 × 7 = 0.875\\) km.",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(0.78\\) km",
        "correct": false,
        "feedback": "Chose \\(0.78\\) km. Wrote the numerator and denominator, \\(7\\) and \\(8\\), as the digits after the point. Dividing gives \\(7 ÷ 8 = 0.875\\) km.",
        "misconceptionId": "G6-DECPLACE:r10-B"
      },
      {
        "text": "\\(0.875\\) km",
        "correct": true,
        "feedback": "Correct. One eighth is \\(0.125\\), so seven eighths are \\(0.125 × 7 = 0.875\\) km."
      },
      {
        "text": "\\(0.7\\) km",
        "correct": false,
        "feedback": "Chose \\(0.7\\) km. Ignored the denominator and wrote the numerator, \\(7\\), as \\(7\\) tenths. Seven eighths are not \\(7\\) tenths, and \\(7 ÷ 8 = 0.875\\) km.",
        "misconceptionId": "G6-DECPLACE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing five eighths as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(0.125\\) km",
        "rootCause": "Not Yet Grouped (Grade 6) — Used \\(8 − 7 = 1\\) as the number of eighths: \\(0.125 × 1 = 0.125\\).",
        "remediation": "Seven eighths are \\(0.125 × 7 = 0.875\\) km."
      },
      {
        "misconceptionId": "G6-DECPLACE:r10-B",
        "description": "Chose \\(0.78\\) km",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the numerator and denominator, \\(7\\) and \\(8\\), as the digits after the point.",
        "remediation": "Dividing gives \\(7 ÷ 8 = 0.875\\) km."
      },
      {
        "misconceptionId": "G6-DECPLACE:r10-D",
        "description": "Chose \\(0.7\\) km",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Ignored the denominator and wrote the numerator, \\(7\\), as \\(7\\) tenths.",
        "remediation": "Seven eighths are not \\(7\\) tenths, and \\(7 ÷ 8 = 0.875\\) km."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Work out \\(−2.7 + (−4.9)\\), in °C.",
    "options": [
      {
        "text": "\\(−2.2\\) °C",
        "correct": false,
        "feedback": "Chose \\(−2.2\\) °C. Subtracted the sizes, \\(4.9 − 2.7 = 2.2\\), as if the signs were different, and kept the minus. Two negatives both move left, so the sizes add: \\(2.7 + 4.9 = 7.6\\).",
        "misconceptionId": "G6-OTHER:r11-A"
      },
      {
        "text": "\\(−7.6\\) °C",
        "correct": true,
        "feedback": "Correct. Both numbers are negative, so add the sizes and keep the minus: \\(2.7 + 4.9 = 7.6\\), giving \\(−7.6\\) °C."
      },
      {
        "text": "\\(−6.6\\) °C",
        "correct": false,
        "feedback": "Chose \\(−6.6\\) °C. Added the tenths, \\(7 + 9 = 16\\), wrote the \\(6\\) and dropped the carried \\(1\\). That \\(1\\) is a whole degree, so the wholes are \\(2 + 4 + 1 = 7\\).",
        "misconceptionId": "G6-CARRY:r11-C"
      },
      {
        "text": "\\(7.6\\) °C",
        "correct": false,
        "feedback": "Chose \\(7.6\\) °C. Added the sizes, \\(2.7 + 4.9 = 7.6\\), and dropped the minus sign. Two negative numbers have a negative sum, so the reading is below zero.",
        "misconceptionId": "G6-DECPLACE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fall from a negative temperature.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r11-A",
        "description": "Chose \\(−2.2\\) °C",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the sizes, \\(4.9 − 2.7 = 2.2\\), as if the signs were different, and kept the minus.",
        "remediation": "Two negatives both move left, so the sizes add: \\(2.7 + 4.9 = 7.6\\)."
      },
      {
        "misconceptionId": "G6-CARRY:r11-C",
        "description": "Chose \\(−6.6\\) °C",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths, \\(7 + 9 = 16\\), wrote the \\(6\\) and dropped the carried \\(1\\).",
        "remediation": "That \\(1\\) is a whole degree, so the wholes are \\(2 + 4 + 1 = 7\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r11-D",
        "description": "Chose \\(7.6\\) °C",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the sizes, \\(2.7 + 4.9 = 7.6\\), and dropped the minus sign.",
        "remediation": "Two negative numbers have a negative sum, so the reading is below zero."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "A price is tripled, then \\(60\\) paise comes off, leaving ₹\\(8.70\\). Price?",
    "options": [
      {
        "text": "₹\\(2.70\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2.70\\). Took the \\(60\\) paise off again, \\(8.70 − 0.60 = 8.10\\), and shared \\(8.10 ÷ 3 = 2.70\\); the \\(60\\) paise was removed, so it is added back, \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "misconceptionId": "G6-WORKBACK:r12-A"
      },
      {
        "text": "₹\\(4.90\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4.90\\). Wrote \\(60\\) paise as ₹\\(6.00\\), added it, \\(8.70 + 6.00 = 14.70\\), and divided \\(14.70 ÷ 3 = 4.90\\); \\(60\\) paise is ₹\\(0.60\\), so \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "misconceptionId": "G6-UNITCONV:r12-B"
      },
      {
        "text": "₹\\(3.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3.50\\). Divided the \\(8.70\\) by \\(3\\) first, \\(8.70 ÷ 3 = 2.90\\), and then added the \\(60\\) paise, \\(2.90 + 0.60 = 3.50\\); the \\(60\\) paise came off the tripled amount, so it goes back before dividing, \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "misconceptionId": "G6-WORKBACK:r12-C"
      },
      {
        "text": "₹\\(3.10\\)",
        "correct": true,
        "feedback": "Correct. \\(60\\) paise is \\(0.60\\) rupees; undo the removal: \\(8.70 + 0.60 = 9.30\\); undo the tripling: \\(9.30 ÷ 3 = 3.10\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a length through a multiplication and a removal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:r12-A",
        "description": "Chose ₹\\(2.70\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the \\(60\\) paise off again, \\(8.70 − 0.60 = 8.10\\), and shared \\(8.10 ÷ 3 = 2.70\\); the \\(60\\) paise was removed, so it is added back, \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-UNITCONV:r12-B",
        "description": "Chose ₹\\(4.90\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(60\\) paise as ₹\\(6.00\\), added it, \\(8.70 + 6.00 = 14.70\\), and divided \\(14.70 ÷ 3 = 4.90\\); \\(60\\) paise is ₹\\(0.60\\), so \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-WORKBACK:r12-C",
        "description": "Chose ₹\\(3.50\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided the \\(8.70\\) by \\(3\\) first, \\(8.70 ÷ 3 = 2.90\\), and then added the \\(60\\) paise, \\(2.90 + 0.60 = 3.50\\); the \\(60\\) paise came off the tripled amount, so it goes back before dividing, \\(8.70 + 0.60 = 9.30\\) and \\(9.30 ÷ 3 = 3.10\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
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
  title: "Decimals — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Decimal place value and reading, comparing, ordering and rounding, adding and subtracting, multiplying and dividing by powers of ten and whole numbers, estimating and checking, and mixed multi-step decimal problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, rounding before you estimate, checking an answer another way, and testing whether a statement about decimals is true. Many questions join two ideas, so write your working before you choose. It is untimed. A decimal is written with a point, like 4.75, and money is written like ₹12.50.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
