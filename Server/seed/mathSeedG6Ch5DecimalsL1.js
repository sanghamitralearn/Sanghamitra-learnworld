// Decimals — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-decimals-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch5DecimalsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-5-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 1;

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
    "question": "Which digit is just right of the point in \\(8.246\\)?",
    "options": [
      {
        "text": "the digit \\(8\\)",
        "correct": false,
        "feedback": "Chose the digit \\(8\\). Looked at the digit on the left of the point, the whole-number side. The digit just right of the point in \\(8.246\\) is \\(2\\).",
        "misconceptionId": "G6-DECPLACE:w1-A"
      },
      {
        "text": "the digit \\(6\\)",
        "correct": false,
        "feedback": "Chose the digit \\(6\\). Took the last digit of the number as the one beside the point. The digit just right of the point in \\(8.246\\) is \\(2\\).",
        "misconceptionId": "G6-DECCOMPARE:w1-B"
      },
      {
        "text": "the digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. Reading rightwards, the point comes after the \\(8\\), and the digit right after the point is \\(2\\)."
      },
      {
        "text": "the point itself",
        "correct": false,
        "feedback": "Chose the point itself. Counted the point as a digit, though it only separates wholes from parts. The first digit after it is \\(2\\).",
        "misconceptionId": "G6-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Find the point first, then read one place to its right.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w1-A",
        "description": "Chose the digit \\(8\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Looked at the digit on the left of the point, the whole-number side.",
        "remediation": "The digit just right of the point in \\(8.246\\) is \\(2\\)."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w1-B",
        "description": "Chose the digit \\(6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Took the last digit of the number as the one beside the point.",
        "remediation": "The digit just right of the point in \\(8.246\\) is \\(2\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w1-D",
        "description": "Chose the point itself",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the point as a digit, though it only separates wholes from parts.",
        "remediation": "The first digit after it is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A bottle holds \\(0.5\\) litres. How much do \\(2\\) bottles hold?",
    "options": [
      {
        "text": "\\(0.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.25\\) litres. Halved the \\(0.5\\) instead of doubling it, which gives less than one bottle: \\(0.5 ÷ 2 = 0.25\\). Two bottles hold twice as much: \\(0.5 + 0.5 = 1\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-A"
      },
      {
        "text": "\\(1\\) litre",
        "correct": true,
        "feedback": "Correct. Two halves of a litre make a whole litre: \\(0.5 + 0.5 = 1\\)."
      },
      {
        "text": "\\(2.5\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.5\\) litres. Wrote the \\(2\\) bottles in front of the \\(5\\) tenths, as if the \\(2\\) and the \\(0.5\\) were joined together. Two bottles of \\(0.5\\) litres are \\(0.5 + 0.5 = 1\\).",
        "misconceptionId": "G6-DECPLACE:w2-C"
      },
      {
        "text": "\\(0.7\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.7\\) litres. Added the \\(2\\) on as if it were \\(2\\) tenths: \\(0.5 + 0.2 = 0.7\\). The \\(2\\) counts bottles, so the \\(0.5\\) is taken twice: \\(0.5 + 0.5 = 1\\).",
        "misconceptionId": "G6-DECPLACE:w2-D"
      }
    ],
    "retryHint": "Picture \\(0.5\\) litres as half a litre, then put two of those halves together.",
    "backward": "Doubling and halving decimals, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-A",
        "description": "Chose \\(0.25\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(0.5\\) instead of doubling it, which gives less than one bottle: \\(0.5 ÷ 2 = 0.25\\).",
        "remediation": "Two bottles hold twice as much: \\(0.5 + 0.5 = 1\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w2-C",
        "description": "Chose \\(2.5\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(2\\) bottles in front of the \\(5\\) tenths, as if the \\(2\\) and the \\(0.5\\) were joined together.",
        "remediation": "Two bottles of \\(0.5\\) litres are \\(0.5 + 0.5 = 1\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:w2-D",
        "description": "Chose \\(0.7\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the \\(2\\) on as if it were \\(2\\) tenths: \\(0.5 + 0.2 = 0.7\\).",
        "remediation": "The \\(2\\) counts bottles, so the \\(0.5\\) is taken twice: \\(0.5 + 0.5 = 1\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Order from smallest to greatest: \\(2.4\\); \\(2.9\\); \\(2.1\\)",
    "options": [
      {
        "text": "\\(2.1\\); \\(2.4\\); \\(2.9\\)",
        "correct": true,
        "feedback": "Correct. All three have \\(2\\) units, and the tenths are \\(4\\), \\(9\\) and \\(1\\), so the order is \\(2.1\\); \\(2.4\\); \\(2.9\\)."
      },
      {
        "text": "\\(2.9\\); \\(2.4\\); \\(2.1\\)",
        "correct": false,
        "feedback": "Chose \\(2.9\\); \\(2.4\\); \\(2.1\\). Put the greatest first, \\(2.9\\), then \\(2.4\\), then \\(2.1\\), but smallest to greatest must start with \\(2.1\\).",
        "misconceptionId": "G6-COMPARE:w3-B"
      },
      {
        "text": "\\(2.4\\); \\(2.9\\); \\(2.1\\)",
        "correct": false,
        "feedback": "Chose \\(2.4\\); \\(2.9\\); \\(2.1\\). Left the numbers in the order they were printed, but \\(2.1\\) is the smallest, so it must come first.",
        "misconceptionId": "G6-OTHER:w3-C"
      },
      {
        "text": "\\(2.1\\); \\(2.9\\); \\(2.4\\)",
        "correct": false,
        "feedback": "Chose \\(2.1\\); \\(2.9\\); \\(2.4\\). Put \\(2.1\\) first, then read the rest of the printed list backwards, \\(2.9\\) before \\(2.4\\), but \\(2.4\\) is less than \\(2.9\\).",
        "misconceptionId": "G6-OTHER:w3-D"
      }
    ],
    "retryHint": "Look at the digit just after the point in each number, and find the smallest first.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w3-B",
        "description": "Chose \\(2.9\\); \\(2.4\\); \\(2.1\\)",
        "rootCause": "Values Not Actually Compared — Put the greatest first, \\(2.9\\), then \\(2.4\\), then \\(2.1\\), but smallest to greatest must start with \\(2.1\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-OTHER:w3-C",
        "description": "Chose \\(2.4\\); \\(2.9\\); \\(2.1\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Left the numbers in the order they were printed, but \\(2.1\\) is the smallest, so it must come first.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:w3-D",
        "description": "Chose \\(2.1\\); \\(2.9\\); \\(2.4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Put \\(2.1\\) first, then read the rest of the printed list backwards, \\(2.9\\) before \\(2.4\\), but \\(2.4\\) is less than \\(2.9\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Round \\(18.62\\) km to the nearest whole number of kilometres.",
    "options": [
      {
        "text": "\\(18\\) km",
        "correct": false,
        "feedback": "Chose \\(18\\) km. Cut off the decimal part, \\(0.62\\), without asking whether it is more than half. \\(0.62\\) is more than \\(0.5\\), so \\(18.62\\) rounds up to \\(19\\) km.",
        "misconceptionId": "G6-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(18.6\\) km",
        "correct": false,
        "feedback": "Chose \\(18.6\\) km. Rounded to one decimal place, keeping the tenths digit, instead of to a whole number. To the nearest whole number \\(18.62\\) is \\(19\\) km.",
        "misconceptionId": "G6-ROUND:w4-B"
      },
      {
        "text": "\\(20\\) km",
        "correct": false,
        "feedback": "Chose \\(20\\) km. Rounded to the nearest ten kilometres instead of the nearest whole kilometre. The nearest whole number to \\(18.62\\) is \\(19\\), not \\(20\\).",
        "misconceptionId": "G6-ROUND:w4-C"
      },
      {
        "text": "\\(19\\) km",
        "correct": true,
        "feedback": "Correct. \\(18.62\\) lies between \\(18\\) and \\(19\\), and \\(0.62\\) is more than \\(0.5\\), so it is nearer \\(19\\) km."
      }
    ],
    "retryHint": "Say which two whole numbers \\(18.62\\) lies between, then which of the two it is closer to.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w4-A",
        "description": "Chose \\(18\\) km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut off the decimal part, \\(0.62\\), without asking whether it is more than half.",
        "remediation": "\\(0.62\\) is more than \\(0.5\\), so \\(18.62\\) rounds up to \\(19\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:w4-B",
        "description": "Chose \\(18.6\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded to one decimal place, keeping the tenths digit, instead of to a whole number.",
        "remediation": "To the nearest whole number \\(18.62\\) is \\(19\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:w4-C",
        "description": "Chose \\(20\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten kilometres instead of the nearest whole kilometre.",
        "remediation": "The nearest whole number to \\(18.62\\) is \\(19\\), not \\(20\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Add \\(0.6\\) kg and \\(0.4\\) kg.",
    "options": [
      {
        "text": "\\(0.64\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.64\\) kg. Wrote the two tenths digits side by side after the point instead of adding them. The \\(6\\) and the \\(4\\) are both tenths, so they add to \\(10\\) tenths, which is \\(1\\) kg.",
        "misconceptionId": "G6-DECPLACE:w5-A"
      },
      {
        "text": "\\(1\\) kg",
        "correct": true,
        "feedback": "Correct. \\(6\\) tenths + \\(4\\) tenths = \\(10\\) tenths, and \\(10\\) tenths make \\(1\\) whole, so \\(1\\) kg."
      },
      {
        "text": "\\(10\\) kg",
        "correct": false,
        "feedback": "Chose \\(10\\) kg. Added the digits, \\(6 + 4 = 10\\), and read the total as \\(10\\) kg. The \\(10\\) counts tenths, and \\(10\\) tenths make \\(1\\) whole, so the total is \\(1\\) kg.",
        "misconceptionId": "G6-DECPLACE:w5-C"
      },
      {
        "text": "\\(0.2\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.2\\) kg. Subtracted the smaller tenths from the larger, \\(6 − 4 = 2\\), instead of adding them. Masses put together are added, so the tenths give \\(6 + 4 = 10\\).",
        "misconceptionId": "G6-DECPLACE:w5-D"
      }
    ],
    "retryHint": "Think of \\(0.6\\) as \\(6\\) tenths and \\(0.4\\) as \\(4\\) tenths, then count how many tenths there are in all.",
    "backward": "Adding and subtracting decimals using place value, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w5-A",
        "description": "Chose \\(0.64\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the two tenths digits side by side after the point instead of adding them.",
        "remediation": "The \\(6\\) and the \\(4\\) are both tenths, so they add to \\(10\\) tenths, which is \\(1\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:w5-C",
        "description": "Chose \\(10\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the digits, \\(6 + 4 = 10\\), and read the total as \\(10\\) kg.",
        "remediation": "The \\(10\\) counts tenths, and \\(10\\) tenths make \\(1\\) whole, so the total is \\(1\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:w5-D",
        "description": "Chose \\(0.2\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted the smaller tenths from the larger, \\(6 − 4 = 2\\), instead of adding them.",
        "remediation": "Masses put together are added, so the tenths give \\(6 + 4 = 10\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Write ₹\\(2.35\\) in paise.",
    "options": [
      {
        "text": "\\(23.5\\) paise",
        "correct": false,
        "feedback": "Chose \\(23.5\\) paise. Multiplied by \\(10\\) instead of \\(100\\), \\(2.35 × 10 = 23.5\\); there are \\(100\\) paise in a rupee, so \\(2.35 × 100 = 235\\).",
        "misconceptionId": "G6-WRONGOP:w6-A"
      },
      {
        "text": "\\(200\\) paise",
        "correct": false,
        "feedback": "Chose \\(200\\) paise. Converted only the whole rupees, \\(2 × 100 = 200\\), and left out the \\(0.35\\); that part is \\(35\\) paise too, so \\(2.35 × 100 = 235\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(235\\) paise",
        "correct": true,
        "feedback": "Correct. One rupee is \\(100\\) paise, so \\(2.35 × 100 = 235\\) paise."
      },
      {
        "text": "\\(2.35\\) paise",
        "correct": false,
        "feedback": "Chose \\(2.35\\) paise. Changed the label from rupees to paise and kept the number, \\(2.35\\); the number must be multiplied by \\(100\\), \\(2.35 × 100 = 235\\).",
        "misconceptionId": "G6-UNITCONV:w6-D"
      }
    ],
    "retryHint": "Think how many paise make one rupee, then see what that does to each digit.",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w6-A",
        "description": "Chose \\(23.5\\) paise",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(10\\) instead of \\(100\\), \\(2.35 × 10 = 23.5\\); there are \\(100\\) paise in a rupee, so \\(2.35 × 100 = 235\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-B",
        "description": "Chose \\(200\\) paise",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted only the whole rupees, \\(2 × 100 = 200\\), and left out the \\(0.35\\); that part is \\(35\\) paise too, so \\(2.35 × 100 = 235\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNITCONV:w6-D",
        "description": "Chose \\(2.35\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Changed the label from rupees to paise and kept the number, \\(2.35\\); the number must be multiplied by \\(100\\), \\(2.35 × 100 = 235\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "How many tenths make one whole?",
    "options": [
      {
        "text": "\\(1\\) tenth",
        "correct": false,
        "feedback": "Chose \\(1\\) tenth. Treated one tenth as filling a whole, though a tenth is only one equal part of it. A whole is cut into \\(10\\) tenths.",
        "misconceptionId": "G6-DECPLACE:w7-A"
      },
      {
        "text": "\\(9\\) tenths",
        "correct": false,
        "feedback": "Chose \\(9\\) tenths. Counted \\(0.1\\) up to \\(0.9\\) and stopped one tenth short of the whole. One more tenth reaches it, so \\(10\\) tenths.",
        "misconceptionId": "G6-DECPLACE:w7-B"
      },
      {
        "text": "\\(100\\) tenths",
        "correct": false,
        "feedback": "Chose \\(100\\) tenths. Used \\(100\\), the number of hundredths in a whole, for tenths. A whole holds \\(10\\) tenths.",
        "misconceptionId": "G6-DECPLACE:w7-C"
      },
      {
        "text": "\\(10\\) tenths",
        "correct": true,
        "feedback": "Correct. A whole is cut into \\(10\\) equal tenths, so \\(10\\) tenths make one whole."
      }
    ],
    "retryHint": "Count in tenths from zero until you reach one whole.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w7-A",
        "description": "Chose \\(1\\) tenth",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated one tenth as filling a whole, though a tenth is only one equal part of it.",
        "remediation": "A whole is cut into \\(10\\) tenths."
      },
      {
        "misconceptionId": "G6-DECPLACE:w7-B",
        "description": "Chose \\(9\\) tenths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted \\(0.1\\) up to \\(0.9\\) and stopped one tenth short of the whole.",
        "remediation": "One more tenth reaches it, so \\(10\\) tenths."
      },
      {
        "misconceptionId": "G6-DECPLACE:w7-C",
        "description": "Chose \\(100\\) tenths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used \\(100\\), the number of hundredths in a whole, for tenths.",
        "remediation": "A whole holds \\(10\\) tenths."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A tin holds \\(6\\) litres. How much do \\(9\\) tins hold?",
    "options": [
      {
        "text": "\\(54\\) litres",
        "correct": true,
        "feedback": "Correct. Nine groups of \\(6\\) litres: ten sixes make \\(60\\), and one six fewer gives \\(60 − 6 = 54\\)."
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Added the \\(6\\) and the \\(9\\) instead of taking \\(9\\) groups of \\(6\\): \\(6 + 9 = 15\\). Nine tins of \\(6\\) litres each give \\(6 × 9 = 54\\).",
        "misconceptionId": "G6-WRONGOP:w8-B"
      },
      {
        "text": "\\(45\\) litres",
        "correct": false,
        "feedback": "Chose \\(45\\) litres. Used the \\(5\\) times table, multiplying \\(5\\) by \\(9\\) instead of \\(6\\) by \\(9\\): \\(5 × 9 = 45\\). Each tin holds \\(6\\) litres, so \\(6 × 9 = 54\\).",
        "misconceptionId": "G6-WRONGOP:w8-C"
      },
      {
        "text": "\\(63\\) litres",
        "correct": false,
        "feedback": "Chose \\(63\\) litres. Used the \\(7\\) times table, multiplying \\(7\\) by \\(9\\) instead of \\(6\\) by \\(9\\): \\(7 × 9 = 63\\). Each tin holds \\(6\\) litres, so \\(6 × 9 = 54\\).",
        "misconceptionId": "G6-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Count in sixes nine times, or take one six off ten sixes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-B",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the \\(6\\) and the \\(9\\) instead of taking \\(9\\) groups of \\(6\\): \\(6 + 9 = 15\\).",
        "remediation": "Nine tins of \\(6\\) litres each give \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-C",
        "description": "Chose \\(45\\) litres",
        "rootCause": "Wrong Operation Substituted — Used the \\(5\\) times table, multiplying \\(5\\) by \\(9\\) instead of \\(6\\) by \\(9\\): \\(5 × 9 = 45\\).",
        "remediation": "Each tin holds \\(6\\) litres, so \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-D",
        "description": "Chose \\(63\\) litres",
        "rootCause": "Wrong Operation Substituted — Used the \\(7\\) times table, multiplying \\(7\\) by \\(9\\) instead of \\(6\\) by \\(9\\): \\(7 × 9 = 63\\).",
        "remediation": "Each tin holds \\(6\\) litres, so \\(6 × 9 = 54\\)."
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
    "question": "In \\(6.482\\), the digit \\(8\\) is in which place?",
    "options": [
      {
        "text": "tenths",
        "correct": false,
        "feedback": "Chose tenths. Named the place of the \\(4\\), which is the first digit after the point, instead of the \\(8\\). The \\(8\\) is second, so hundredths.",
        "misconceptionId": "G6-DECPLACE:d1-A"
      },
      {
        "text": "hundredths",
        "correct": true,
        "feedback": "Correct. After the point the places run tenths, hundredths, thousandths, so \\(4\\) is tenths and the \\(8\\) is hundredths."
      },
      {
        "text": "thousandths",
        "correct": false,
        "feedback": "Chose thousandths. Counted the point as the first position after the \\(6\\), then the \\(4\\), then the \\(8\\) as third. The point is not a place; the \\(8\\) is second, so hundredths.",
        "misconceptionId": "G6-DECPLACE:d1-C"
      },
      {
        "text": "hundreds",
        "correct": false,
        "feedback": "Chose hundreds. Mixed up hundredths with hundreds, which sit on the left of the point. The \\(8\\) is on the right, second place, so hundredths.",
        "misconceptionId": "G6-DECPLACE:d1-D"
      }
    ],
    "backward": "Knowing what each digit represents in one- and two-place decimals, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d1-A",
        "description": "Chose tenths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the place of the \\(4\\), which is the first digit after the point, instead of the \\(8\\).",
        "remediation": "The \\(8\\) is second, so hundredths."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-C",
        "description": "Chose thousandths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the point as the first position after the \\(6\\), then the \\(4\\), then the \\(8\\) as third.",
        "remediation": "The point is not a place; the \\(8\\) is second, so hundredths."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-D",
        "description": "Chose hundreds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Mixed up hundredths with hundreds, which sit on the left of the point.",
        "remediation": "The \\(8\\) is on the right, second place, so hundredths."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Each rope is \\(2.73\\) metres. How long are \\(10\\) ropes together?",
    "options": [
      {
        "text": "\\(273\\) metres",
        "correct": false,
        "feedback": "Chose \\(273\\) metres. Moved the point two places right, which multiplies by \\(100\\): \\(2.73 × 100 = 273\\). Ten ropes need one place only: \\(2.73 × 10 = 27.3\\).",
        "misconceptionId": "G6-SHIFT10:d2-A"
      },
      {
        "text": "\\(0.273\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.273\\) metres. Moved the point one place left, which divides by \\(10\\): \\(2.73 ÷ 10 = 0.273\\). Ten ropes are longer than one, so the point moves right: \\(2.73 × 10 = 27.3\\).",
        "misconceptionId": "G6-SHIFT10:d2-B"
      },
      {
        "text": "\\(20.7\\) metres",
        "correct": false,
        "feedback": "Chose \\(20.7\\) metres. Multiplied only the whole part by \\(10\\) and kept just the tenths digit, dropping the hundredths: \\(2 × 10 = 20\\), so \\(20.7\\). Every digit moves: \\(2.73 × 10 = 27.3\\).",
        "misconceptionId": "G6-DECPLACE:d2-C"
      },
      {
        "text": "\\(27.3\\) metres",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(10\\) moves each digit one place left: \\(2.73 × 10 = 27.3\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d2-A",
        "description": "Chose \\(273\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places right, which multiplies by \\(100\\): \\(2.73 × 100 = 273\\).",
        "remediation": "Ten ropes need one place only: \\(2.73 × 10 = 27.3\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d2-B",
        "description": "Chose \\(0.273\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left, which divides by \\(10\\): \\(2.73 ÷ 10 = 0.273\\).",
        "remediation": "Ten ropes are longer than one, so the point moves right: \\(2.73 × 10 = 27.3\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d2-C",
        "description": "Chose \\(20.7\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied only the whole part by \\(10\\) and kept just the tenths digit, dropping the hundredths: \\(2 × 10 = 20\\), so \\(20.7\\).",
        "remediation": "Every digit moves: \\(2.73 × 10 = 27.3\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which is greater, and why: \\(9.6\\) or \\(9.58\\)?",
    "options": [
      {
        "text": "\\(9.58\\), because \\(58\\) is more than \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(9.58\\), because \\(58\\) is more than \\(6\\). Compared \\(58\\) with \\(6\\) as whole numbers, but \\(9.6\\) is \\(9.60\\) and \\(60\\) hundredths is more than \\(58\\) hundredths.",
        "misconceptionId": "G6-DECCOMPARE:d3-A"
      },
      {
        "text": "They are equal, because both round to \\(9.6\\)",
        "correct": false,
        "feedback": "Chose They are equal, because both round to \\(9.6\\). Rounded \\(9.58\\) up to \\(9.6\\) and then compared, but rounding changes the number: \\(9.58\\) is less than \\(9.60\\).",
        "misconceptionId": "G6-ROUND:d3-B"
      },
      {
        "text": "\\(9.6\\), because \\(6\\) tenths is more than \\(5\\) tenths",
        "correct": true,
        "feedback": "Correct. Both have \\(9\\) units, then \\(6\\) tenths beats \\(5\\) tenths, so \\(9.6\\) is greater."
      },
      {
        "text": "\\(9.58\\), because \\(8\\) hundredths is more than \\(6\\) tenths",
        "correct": false,
        "feedback": "Chose \\(9.58\\), because \\(8\\) hundredths is more than \\(6\\) tenths. Compared the digits \\(8\\) and \\(6\\) as if they were the same place, but \\(8\\) hundredths is \\(0.08\\) and \\(6\\) tenths is \\(0.6\\).",
        "misconceptionId": "G6-DECCOMPARE:d3-D"
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d3-A",
        "description": "Chose \\(9.58\\), because \\(58\\) is more than \\(6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(58\\) with \\(6\\) as whole numbers, but \\(9.6\\) is \\(9.60\\) and \\(60\\) hundredths is more than \\(58\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-ROUND:d3-B",
        "description": "Chose They are equal, because both round to \\(9.6\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(9.58\\) up to \\(9.6\\) and then compared, but rounding changes the number: \\(9.58\\) is less than \\(9.60\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d3-D",
        "description": "Chose \\(9.58\\), because \\(8\\) hundredths is more than \\(6\\) tenths",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the digits \\(8\\) and \\(6\\) as if they were the same place, but \\(8\\) hundredths is \\(0.08\\) and \\(6\\) tenths is \\(0.6\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Round to whole numbers, then estimate \\(4.8\\) km + \\(3.4\\) km.",
    "options": [
      {
        "text": "\\(8\\) km",
        "correct": true,
        "feedback": "Correct. Round \\(4.8\\) to \\(5\\) and \\(3.4\\) to \\(3\\), then add: \\(5 + 3 = 8\\) km."
      },
      {
        "text": "\\(9\\) km",
        "correct": false,
        "feedback": "Chose \\(9\\) km. Rounded both numbers up, \\(4.8\\) to \\(5\\) and \\(3.4\\) to \\(4\\), then added: \\(5 + 4 = 9\\). The number \\(3.4\\) is nearer \\(3\\) than \\(4\\), so the estimate is \\(5 + 3 = 8\\) km.",
        "misconceptionId": "G6-ROUND:d4-B"
      },
      {
        "text": "\\(2\\) km",
        "correct": false,
        "feedback": "Chose \\(2\\) km. Subtracted the two rounded numbers, \\(5 − 3 = 2\\), instead of adding them. The estimate is \\(5 + 3 = 8\\) km.",
        "misconceptionId": "G6-ROUND:d4-C"
      },
      {
        "text": "\\(7\\) km",
        "correct": false,
        "feedback": "Chose \\(7\\) km. Cut off the decimal part of each number, \\(4\\) and \\(3\\), then added: \\(4 + 3 = 7\\). Rounding \\(4.8\\) gives \\(5\\) and \\(3.4\\) gives \\(3\\), so the estimate is \\(5 + 3 = 8\\) km.",
        "misconceptionId": "G6-ROUND:d4-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d4-B",
        "description": "Chose \\(9\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded both numbers up, \\(4.8\\) to \\(5\\) and \\(3.4\\) to \\(4\\), then added: \\(5 + 4 = 9\\).",
        "remediation": "The number \\(3.4\\) is nearer \\(3\\) than \\(4\\), so the estimate is \\(5 + 3 = 8\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:d4-C",
        "description": "Chose \\(2\\) km",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the two rounded numbers, \\(5 − 3 = 2\\), instead of adding them.",
        "remediation": "The estimate is \\(5 + 3 = 8\\) km."
      },
      {
        "misconceptionId": "G6-ROUND:d4-D",
        "description": "Chose \\(7\\) km",
        "rootCause": "Rounding or Significant Figures Error — Cut off the decimal part of each number, \\(4\\) and \\(3\\), then added: \\(4 + 3 = 7\\).",
        "remediation": "Rounding \\(4.8\\) gives \\(5\\) and \\(3.4\\) gives \\(3\\), so the estimate is \\(5 + 3 = 8\\) km."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Add \\(3.6\\) kg and \\(2.7\\) kg.",
    "options": [
      {
        "text": "\\(5.13\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.13\\) kg. Added the whole parts and the tenths separately, \\(3 + 2 = 5\\) and \\(6 + 7 = 13\\), and wrote them either side of the point. \\(13\\) tenths is \\(1\\) whole and \\(3\\) tenths, so the \\(1\\) carries into the units.",
        "misconceptionId": "G6-DECALIGN:d5-A"
      },
      {
        "text": "\\(6.13\\) kg",
        "correct": false,
        "feedback": "Chose \\(6.13\\) kg. Carried the \\(1\\) into the units, \\(3 + 2 + 1 = 6\\), but also wrote all \\(13\\) tenths after the point. Once the \\(1\\) is carried only \\(3\\) tenths stay.",
        "misconceptionId": "G6-CARRY:d5-B"
      },
      {
        "text": "\\(5.3\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.3\\) kg. Added the tenths, \\(6 + 7 = 13\\), wrote the \\(3\\) and dropped the carried \\(1\\). That \\(1\\) is a whole kilogram, so the wholes are \\(3 + 2 + 1 = 6\\).",
        "misconceptionId": "G6-CARRY:d5-C"
      },
      {
        "text": "\\(6.3\\) kg",
        "correct": true,
        "feedback": "Correct. \\(6\\) tenths + \\(7\\) tenths = \\(13\\) tenths, which is \\(1\\) whole and \\(3\\) tenths, so \\(3 + 2 + 1 = 6\\) wholes and \\(6.3\\) kg."
      }
    ],
    "backward": "Adding and subtracting decimals using place value, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECALIGN:d5-A",
        "description": "Chose \\(5.13\\) kg",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the whole parts and the tenths separately, \\(3 + 2 = 5\\) and \\(6 + 7 = 13\\), and wrote them either side of the point.",
        "remediation": "\\(13\\) tenths is \\(1\\) whole and \\(3\\) tenths, so the \\(1\\) carries into the units."
      },
      {
        "misconceptionId": "G6-CARRY:d5-B",
        "description": "Chose \\(6.13\\) kg",
        "rootCause": "Carry Missed or Doubled When Adding — Carried the \\(1\\) into the units, \\(3 + 2 + 1 = 6\\), but also wrote all \\(13\\) tenths after the point.",
        "remediation": "Once the \\(1\\) is carried only \\(3\\) tenths stay."
      },
      {
        "misconceptionId": "G6-CARRY:d5-C",
        "description": "Chose \\(5.3\\) kg",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths, \\(6 + 7 = 13\\), wrote the \\(3\\) and dropped the carried \\(1\\).",
        "remediation": "That \\(1\\) is a whole kilogram, so the wholes are \\(3 + 2 + 1 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "A pen costs ₹\\(7.50\\). Buy \\(3\\), pay ₹\\(50\\). Change?",
    "options": [
      {
        "text": "₹\\(22.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(22.50\\). Multiplied \\(3 × 7.50 = 22.50\\) and stopped, which is the cost of the pens; the change is what is left of \\(50\\), \\(50 − 22.50 = 27.50\\).",
        "misconceptionId": "G6-MULTISTEP:d6-A"
      },
      {
        "text": "₹\\(27.50\\)",
        "correct": true,
        "feedback": "Correct. Three pens cost \\(3 × 7.50 = 22.50\\), then \\(50 − 22.50 = 27.50\\)."
      },
      {
        "text": "₹\\(42.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(42.50\\). Subtracted the price of one pen, \\(50 − 7.50 = 42.50\\); three pens were bought, \\(3 × 7.50 = 22.50\\), and \\(50 − 22.50 = 27.50\\).",
        "misconceptionId": "G6-OTHER:d6-C"
      },
      {
        "text": "₹\\(28.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(28.50\\). Multiplied only the rupees, \\(3 × 7 = 21\\), and added the \\(0.50\\) once, \\(21 + 0.50 = 21.50\\); the \\(0.50\\) is bought three times too, \\(3 × 7.50 = 22.50\\), and \\(50 − 22.50 = 27.50\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d6-A",
        "description": "Chose ₹\\(22.50\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(3 × 7.50 = 22.50\\) and stopped, which is the cost of the pens; the change is what is left of \\(50\\), \\(50 − 22.50 = 27.50\\).",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G6-OTHER:d6-C",
        "description": "Chose ₹\\(42.50\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the price of one pen, \\(50 − 7.50 = 42.50\\); three pens were bought, \\(3 × 7.50 = 22.50\\), and \\(50 − 22.50 = 27.50\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose ₹\\(28.50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the rupees, \\(3 × 7 = 21\\), and added the \\(0.50\\) once, \\(21 + 0.50 = 21.50\\); the \\(0.50\\) is bought three times too, \\(3 × 7.50 = 22.50\\), and \\(50 − 22.50 = 27.50\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "What is the value of the digit \\(7\\) in \\(3.472\\) m?",
    "options": [
      {
        "text": "\\(0.07\\) m",
        "correct": true,
        "feedback": "Correct. The places after the point are tenths \\(4\\), hundredths \\(7\\), thousandths \\(2\\), so the \\(7\\) is \\(7\\) hundredths, which is \\(0.07\\) m."
      },
      {
        "text": "\\(0.47\\) m",
        "correct": false,
        "feedback": "Chose \\(0.47\\) m. Read the \\(4\\) and the \\(7\\) together as one block of hundredths. The \\(7\\) alone is the second digit after the point, worth \\(0.07\\) m.",
        "misconceptionId": "G6-DECPLACE:d7-B"
      },
      {
        "text": "\\(0.7\\) m",
        "correct": false,
        "feedback": "Chose \\(0.7\\) m. Read the \\(7\\) as tenths, as if it were the first digit after the point. The \\(4\\) is the tenths, so the \\(7\\) is hundredths, worth \\(0.07\\) m.",
        "misconceptionId": "G6-DECPLACE:d7-C"
      },
      {
        "text": "\\(0.007\\) m",
        "correct": false,
        "feedback": "Chose \\(0.007\\) m. Used thousandths for the \\(7\\) because the number has three decimal digits. The \\(7\\) sits second, in hundredths, worth \\(0.07\\) m.",
        "misconceptionId": "G6-DECPLACE:d7-D"
      }
    ],
    "backward": "Knowing what each digit represents in one- and two-place decimals, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d7-B",
        "description": "Chose \\(0.47\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(4\\) and the \\(7\\) together as one block of hundredths.",
        "remediation": "The \\(7\\) alone is the second digit after the point, worth \\(0.07\\) m."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-C",
        "description": "Chose \\(0.7\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(7\\) as tenths, as if it were the first digit after the point.",
        "remediation": "The \\(4\\) is the tenths, so the \\(7\\) is hundredths, worth \\(0.07\\) m."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-D",
        "description": "Chose \\(0.007\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used thousandths for the \\(7\\) because the number has three decimal digits.",
        "remediation": "The \\(7\\) sits second, in hundredths, worth \\(0.07\\) m."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A jug holds \\(4.7\\) litres. How much do \\(2\\) jugs hold?",
    "options": [
      {
        "text": "\\(8.14\\) litres",
        "correct": false,
        "feedback": "Chose \\(8.14\\) litres. Doubled the whole part and the tenths as separate numbers and joined them: \\(2 × 4 = 8\\) and \\(2 × 7 = 14\\), written \\(8.14\\). The \\(14\\) tenths carry across the point: \\(4.7 + 4.7 = 9.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d8-A"
      },
      {
        "text": "\\(2.35\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.35\\) litres. Halved \\(4.7\\) instead of doubling it: \\(4.7 ÷ 2 = 2.35\\). Two jugs hold more than one jug: \\(4.7 + 4.7 = 9.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d8-B"
      },
      {
        "text": "\\(9.4\\) litres",
        "correct": true,
        "feedback": "Correct. Doubling \\(4.7\\) is adding it to itself: \\(4.7 + 4.7 = 9.4\\), which is \\(8\\) and \\(1.4\\)."
      },
      {
        "text": "\\(8.7\\) litres",
        "correct": false,
        "feedback": "Chose \\(8.7\\) litres. Doubled only the whole part: \\(2 × 4 = 8\\), and left the \\(0.7\\) as it was. The \\(0.7\\) doubles too: \\(0.7 + 0.7 = 1.4\\), so \\(8 + 1.4 = 9.4\\).",
        "misconceptionId": "G6-HALFDOUBLE:d8-D"
      }
    ],
    "backward": "Doubling and halving decimals, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d8-A",
        "description": "Chose \\(8.14\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the whole part and the tenths as separate numbers and joined them: \\(2 × 4 = 8\\) and \\(2 × 7 = 14\\), written \\(8.14\\).",
        "remediation": "The \\(14\\) tenths carry across the point: \\(4.7 + 4.7 = 9.4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d8-B",
        "description": "Chose \\(2.35\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved \\(4.7\\) instead of doubling it: \\(4.7 ÷ 2 = 2.35\\).",
        "remediation": "Two jugs hold more than one jug: \\(4.7 + 4.7 = 9.4\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d8-D",
        "description": "Chose \\(8.7\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled only the whole part: \\(2 × 4 = 8\\), and left the \\(0.7\\) as it was.",
        "remediation": "The \\(0.7\\) doubles too: \\(0.7 + 0.7 = 1.4\\), so \\(8 + 1.4 = 9.4\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which sign completes \\(36.5\\) ___ \\(36.45\\)?",
    "options": [
      {
        "text": "\\(&lt;\\)",
        "correct": false,
        "feedback": "Chose \\(&lt;\\). Read \\(45\\) as bigger than \\(5\\) by comparing them as whole numbers, but \\(36.5\\) is \\(36.50\\) and \\(50\\) hundredths is more than \\(45\\) hundredths.",
        "misconceptionId": "G6-DECCOMPARE:d9-A"
      },
      {
        "text": "=",
        "correct": false,
        "feedback": "Chose =. Rounded \\(36.45\\) up to \\(36.5\\) before comparing, but rounding changes the number: \\(36.45\\) is less than \\(36.50\\).",
        "misconceptionId": "G6-ROUND:d9-B"
      },
      {
        "text": "\\(&gt;\\)",
        "correct": true,
        "feedback": "Correct. Write \\(36.5\\) as \\(36.50\\): \\(50\\) hundredths is more than \\(45\\) hundredths, so \\(36.5\\) is greater than \\(36.45\\)."
      },
      {
        "text": "cannot be compared",
        "correct": false,
        "feedback": "Chose cannot be compared. Counted one decimal place against two and decided unlike lengths cannot be compared, but \\(36.5\\) can be written \\(36.50\\), with two places.",
        "misconceptionId": "G6-ROUND:d9-D"
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d9-A",
        "description": "Chose \\(&lt;\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Read \\(45\\) as bigger than \\(5\\) by comparing them as whole numbers, but \\(36.5\\) is \\(36.50\\) and \\(50\\) hundredths is more than \\(45\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-ROUND:d9-B",
        "description": "Chose =",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(36.45\\) up to \\(36.5\\) before comparing, but rounding changes the number: \\(36.45\\) is less than \\(36.50\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d9-D",
        "description": "Chose cannot be compared",
        "rootCause": "Rounding or Significant Figures Error — Counted one decimal place against two and decided unlike lengths cannot be compared, but \\(36.5\\) can be written \\(36.50\\), with two places.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Which fraction of a kilogram is \\(0.75\\) kg?",
    "options": [
      {
        "text": "\\(\\frac{7}{5}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{5}\\) kg. Wrote the two digits after the point, \\(7\\) and \\(5\\), either side of a fraction line. \\(0.75\\) is \\(75\\) hundredths, \\(\\frac{75}{100}\\), which is \\(\\frac{3}{4}\\) kg.",
        "misconceptionId": "G6-DECPLACE:d10-A"
      },
      {
        "text": "\\(\\frac{75}{1000}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{75}{1000}\\) kg. Used thousandths for the two digits after the point instead of hundredths. \\(0.75\\) is \\(\\frac{75}{100} = \\frac{3}{4}\\) kg.",
        "misconceptionId": "G6-DECPLACE:d10-B"
      },
      {
        "text": "\\(\\frac{7}{10}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\) kg. Read only the tenths digit, \\(7\\), and ignored the hundredths digit, \\(5\\). \\(0.75\\) is \\(75\\) hundredths, \\(\\frac{75}{100} = \\frac{3}{4}\\) kg.",
        "misconceptionId": "G6-DECPLACE:d10-C"
      },
      {
        "text": "\\(\\frac{3}{4}\\) kg",
        "correct": true,
        "feedback": "Correct. \\(0.75\\) is \\(75\\) hundredths, \\(\\frac{75}{100}\\), and dividing top and bottom by \\(25\\) gives \\(\\frac{3}{4}\\) kg."
      }
    ],
    "backward": "The equivalence between decimal and fraction forms, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d10-A",
        "description": "Chose \\(\\frac{7}{5}\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the two digits after the point, \\(7\\) and \\(5\\), either side of a fraction line.",
        "remediation": "\\(0.75\\) is \\(75\\) hundredths, \\(\\frac{75}{100}\\), which is \\(\\frac{3}{4}\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:d10-B",
        "description": "Chose \\(\\frac{75}{1000}\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used thousandths for the two digits after the point instead of hundredths.",
        "remediation": "\\(0.75\\) is \\(\\frac{75}{100} = \\frac{3}{4}\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:d10-C",
        "description": "Chose \\(\\frac{7}{10}\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read only the tenths digit, \\(7\\), and ignored the hundredths digit, \\(5\\).",
        "remediation": "\\(0.75\\) is \\(75\\) hundredths, \\(\\frac{75}{100} = \\frac{3}{4}\\) kg."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "What is added to \\(0.7\\) litres to make \\(1\\) litre?",
    "options": [
      {
        "text": "\\(0.03\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.03\\) litres. Found the number that makes \\(10\\) with \\(7\\), \\(7 + 3 = 10\\), and wrote the \\(3\\) in the hundredths place. The \\(7\\) is \\(7\\) tenths, so its pair is \\(3\\) tenths.",
        "misconceptionId": "G6-DECPLACE:d11-A"
      },
      {
        "text": "\\(0.3\\) litres",
        "correct": true,
        "feedback": "Correct. \\(1\\) whole is \\(10\\) tenths, and \\(10 − 7 = 3\\) tenths, so \\(0.3\\) litres."
      },
      {
        "text": "\\(9.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(9.3\\) litres. Made \\(10\\) instead of \\(1\\), \\(10 − 0.7 = 9.3\\). The stem asks for a total of \\(1\\) litre, so only \\(1 − 0.7\\) is needed.",
        "misconceptionId": "G6-WRONGOP:d11-C"
      },
      {
        "text": "\\(0.93\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.93\\) litres. Subtracted \\(0.07\\) from \\(1\\), reading \\(0.7\\) as \\(0.07\\): \\(1 − 0.07 = 0.93\\). The \\(7\\) is in the tenths place, so \\(0.7\\) is \\(7\\) tenths and its pair is \\(3\\) tenths.",
        "misconceptionId": "G6-DECPLACE:d11-D"
      }
    ],
    "backward": "Adding and subtracting decimals using place value, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d11-A",
        "description": "Chose \\(0.03\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Found the number that makes \\(10\\) with \\(7\\), \\(7 + 3 = 10\\), and wrote the \\(3\\) in the hundredths place.",
        "remediation": "The \\(7\\) is \\(7\\) tenths, so its pair is \\(3\\) tenths."
      },
      {
        "misconceptionId": "G6-WRONGOP:d11-C",
        "description": "Chose \\(9.3\\) litres",
        "rootCause": "Wrong Operation Substituted — Made \\(10\\) instead of \\(1\\), \\(10 − 0.7 = 9.3\\).",
        "remediation": "The stem asks for a total of \\(1\\) litre, so only \\(1 − 0.7\\) is needed."
      },
      {
        "misconceptionId": "G6-DECPLACE:d11-D",
        "description": "Chose \\(0.93\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted \\(0.07\\) from \\(1\\), reading \\(0.7\\) as \\(0.07\\): \\(1 − 0.07 = 0.93\\).",
        "remediation": "The \\(7\\) is in the tenths place, so \\(0.7\\) is \\(7\\) tenths and its pair is \\(3\\) tenths."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Rope \\(2.4\\) m; cut off \\(35\\) cm. Left, in cm?",
    "options": [
      {
        "text": "\\(205\\) cm",
        "correct": true,
        "feedback": "Correct. \\(2.4\\) \\(m = 2.4 × 100 = 240\\) cm, then \\(240 − 35 = 205\\) cm."
      },
      {
        "text": "\\(32.6\\) cm",
        "correct": false,
        "feedback": "Chose \\(32.6\\) cm. Subtracted the numbers as they stand, \\(35 − 2.4 = 32.6\\), mixing centimetres with metres; first \\(2.4 × 100 = 240\\), and \\(240 − 35 = 205\\).",
        "misconceptionId": "G6-UNITCONV:d12-B"
      },
      {
        "text": "\\(169\\) cm",
        "correct": false,
        "feedback": "Chose \\(169\\) cm. Converted \\(2.4\\) m as \\(2\\) m and \\(4\\) cm, \\(200 + 4 = 204\\), then \\(204 − 35 = 169\\); \\(0.4\\) m is \\(40\\) cm, so \\(2.4\\) m is \\(240\\) cm and \\(240 − 35 = 205\\).",
        "misconceptionId": "G6-UNITCONV:d12-C"
      },
      {
        "text": "\\(2.05\\) cm",
        "correct": false,
        "feedback": "Chose \\(2.05\\) cm. Subtracted in metres, \\(2.4 − 0.35 = 2.05\\), and then wrote cm after it; \\(2.05\\) is in metres, and \\(2.05 × 100 = 205\\).",
        "misconceptionId": "G6-UNITCONV:d12-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:d12-B",
        "description": "Chose \\(32.6\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Subtracted the numbers as they stand, \\(35 − 2.4 = 32.6\\), mixing centimetres with metres; first \\(2.4 × 100 = 240\\), and \\(240 − 35 = 205\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-UNITCONV:d12-C",
        "description": "Chose \\(169\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Converted \\(2.4\\) m as \\(2\\) m and \\(4\\) cm, \\(200 + 4 = 204\\), then \\(204 − 35 = 169\\); \\(0.4\\) m is \\(40\\) cm, so \\(2.4\\) m is \\(240\\) cm and \\(240 − 35 = 205\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-UNITCONV:d12-D",
        "description": "Chose \\(2.05\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Subtracted in metres, \\(2.4 − 0.35 = 2.05\\), and then wrote cm after it; \\(2.05\\) is in metres, and \\(2.05 × 100 = 205\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Which digit is in the thousandths place of \\(52.806\\)?",
    "options": [
      {
        "text": "the digit \\(0\\)",
        "correct": false,
        "feedback": "Chose the digit \\(0\\). Named the hundredths digit, the second place after the point, not the third. The thousandths digit is the third one, \\(6\\).",
        "misconceptionId": "G6-DECPLACE:d13-A"
      },
      {
        "text": "the digit \\(2\\)",
        "correct": false,
        "feedback": "Chose the digit \\(2\\). Read thousandths as the place just left of the point, the ones. Thousandths lie right of the point, third place, and that digit is \\(6\\).",
        "misconceptionId": "G6-DECPLACE:d13-B"
      },
      {
        "text": "the digit \\(8\\)",
        "correct": false,
        "feedback": "Chose the digit \\(8\\). Took the first digit after the point as the thousandths. That \\(8\\) is tenths; the thousandths digit is the third one, \\(6\\).",
        "misconceptionId": "G6-DECPLACE:d13-C"
      },
      {
        "text": "the digit \\(6\\)",
        "correct": true,
        "feedback": "Correct. After the point the digits are \\(8\\) tenths, \\(0\\) hundredths, \\(6\\) thousandths, so the thousandths digit is \\(6\\)."
      }
    ],
    "backward": "Knowing what each digit represents in one- and two-place decimals, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d13-A",
        "description": "Chose the digit \\(0\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the hundredths digit, the second place after the point, not the third.",
        "remediation": "The thousandths digit is the third one, \\(6\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-B",
        "description": "Chose the digit \\(2\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read thousandths as the place just left of the point, the ones.",
        "remediation": "Thousandths lie right of the point, third place, and that digit is \\(6\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-C",
        "description": "Chose the digit \\(8\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the first digit after the point as the thousandths.",
        "remediation": "That \\(8\\) is tenths; the thousandths digit is the third one, \\(6\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A notebook costs ₹\\(3.40\\). What do \\(100\\) notebooks cost?",
    "options": [
      {
        "text": "₹\\(34\\)",
        "correct": false,
        "feedback": "Chose ₹\\(34\\). Moved the point one place right, as for \\(10\\) notebooks: \\(3.40 × 10 = 34\\). A hundred needs two places: \\(3.40 × 100 = 340\\).",
        "misconceptionId": "G6-SHIFT10:d14-A"
      },
      {
        "text": "₹\\(340\\)",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(100\\) moves each digit two places left: \\(3.40 × 100 = 340\\)."
      },
      {
        "text": "₹\\(304\\)",
        "correct": false,
        "feedback": "Chose ₹\\(304\\). Multiplied the \\(3\\) by \\(100\\) and then put the \\(4\\) tenths down as \\(4\\) ones: \\(300 + 4 = 304\\). Every digit moves two places: \\(3.40 × 100 = 340\\).",
        "misconceptionId": "G6-DECPLACE:d14-C"
      },
      {
        "text": "₹\\(103.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(103.40\\). Added \\(100\\) to the price instead of multiplying: \\(3.40 + 100 = 103.40\\). A hundred notebooks means \\(100\\) prices: \\(3.40 × 100 = 340\\).",
        "misconceptionId": "G6-SHIFT10:d14-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d14-A",
        "description": "Chose ₹\\(34\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place right, as for \\(10\\) notebooks: \\(3.40 × 10 = 34\\).",
        "remediation": "A hundred needs two places: \\(3.40 × 100 = 340\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d14-C",
        "description": "Chose ₹\\(304\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied the \\(3\\) by \\(100\\) and then put the \\(4\\) tenths down as \\(4\\) ones: \\(300 + 4 = 304\\).",
        "remediation": "Every digit moves two places: \\(3.40 × 100 = 340\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d14-D",
        "description": "Chose ₹\\(103.40\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(100\\) to the price instead of multiplying: \\(3.40 + 100 = 103.40\\).",
        "remediation": "A hundred notebooks means \\(100\\) prices: \\(3.40 × 100 = 340\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which distance is between \\(2.3\\) km and \\(2.4\\) km?",
    "options": [
      {
        "text": "\\(2.35\\) km",
        "correct": true,
        "feedback": "Correct. Write both ends in hundredths, \\(2.30\\) and \\(2.40\\); \\(2.35\\) is in the middle of them."
      },
      {
        "text": "\\(2.25\\) km",
        "correct": false,
        "feedback": "Chose \\(2.25\\) km. Went halfway between \\(2.2\\) and \\(2.3\\), but that is below \\(2.3\\), not between \\(2.3\\) and \\(2.4\\).",
        "misconceptionId": "G6-DECROUND:d15-B"
      },
      {
        "text": "\\(2.4\\) km",
        "correct": false,
        "feedback": "Chose \\(2.4\\) km. Gave the upper end itself, but \\(2.4\\) km is one of the two distances, not between them.",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(2.5\\) km",
        "correct": false,
        "feedback": "Chose \\(2.5\\) km. Counted on one tenth from \\(2.4\\), \\(2.4 + 0.1 = 2.5\\), but that is above both ends, not between them.",
        "misconceptionId": "G6-DECALIGN:d15-D"
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECROUND:d15-B",
        "description": "Chose \\(2.25\\) km",
        "rootCause": "Rounded to the Wrong Whole Number — Went halfway between \\(2.2\\) and \\(2.3\\), but that is below \\(2.3\\), not between \\(2.3\\) and \\(2.4\\).",
        "remediation": "Look only at the tenths digit: 5 or more rounds up, less than 5 keeps the whole number. Round once, straight to the whole number."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(2.4\\) km",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the upper end itself, but \\(2.4\\) km is one of the two distances, not between them.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-DECALIGN:d15-D",
        "description": "Chose \\(2.5\\) km",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted on one tenth from \\(2.4\\), \\(2.4 + 0.1 = 2.5\\), but that is above both ends, not between them.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Round to whole numbers, then estimate \\(12.7\\) kg − \\(4.3\\) kg.",
    "options": [
      {
        "text": "\\(17\\) kg",
        "correct": false,
        "feedback": "Chose \\(17\\) kg. Added the two rounded numbers, \\(13 + 4 = 17\\), instead of subtracting. The estimate is \\(13 − 4 = 9\\) kg.",
        "misconceptionId": "G6-ROUND:d16-A"
      },
      {
        "text": "\\(8\\) kg",
        "correct": false,
        "feedback": "Chose \\(8\\) kg. Cut off the decimal part of each number, \\(12\\) and \\(4\\), then subtracted: \\(12 − 4 = 8\\). Rounding \\(12.7\\) gives \\(13\\) and \\(4.3\\) gives \\(4\\), so \\(13 − 4 = 9\\) kg.",
        "misconceptionId": "G6-ROUND:d16-B"
      },
      {
        "text": "\\(9\\) kg",
        "correct": true,
        "feedback": "Correct. Round \\(12.7\\) to \\(13\\) and \\(4.3\\) to \\(4\\), then subtract: \\(13 − 4 = 9\\) kg."
      },
      {
        "text": "\\(8.7\\) kg",
        "correct": false,
        "feedback": "Chose \\(8.7\\) kg. Rounded only the second number, \\(4.3\\) to \\(4\\), and subtracted it from \\(12.7\\): \\(12.7 − 4 = 8.7\\). Rounding both gives \\(13 − 4 = 9\\) kg.",
        "misconceptionId": "G6-ROUND:d16-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d16-A",
        "description": "Chose \\(17\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Added the two rounded numbers, \\(13 + 4 = 17\\), instead of subtracting.",
        "remediation": "The estimate is \\(13 − 4 = 9\\) kg."
      },
      {
        "misconceptionId": "G6-ROUND:d16-B",
        "description": "Chose \\(8\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Cut off the decimal part of each number, \\(12\\) and \\(4\\), then subtracted: \\(12 − 4 = 8\\).",
        "remediation": "Rounding \\(12.7\\) gives \\(13\\) and \\(4.3\\) gives \\(4\\), so \\(13 − 4 = 9\\) kg."
      },
      {
        "misconceptionId": "G6-ROUND:d16-D",
        "description": "Chose \\(8.7\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded only the second number, \\(4.3\\) to \\(4\\), and subtracted it from \\(12.7\\): \\(12.7 − 4 = 8.7\\).",
        "remediation": "Rounding both gives \\(13 − 4 = 9\\) kg."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Take \\(2.8\\) litres from \\(5\\) litres.",
    "options": [
      {
        "text": "\\(3.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.8\\) litres. Subtracted the whole parts and the tenths separately, \\(5 − 2 = 3\\) and \\(8 − 0 = 8\\), with no borrow across the point. The \\(5\\) is \\(5.0\\), and \\(0\\) tenths cannot give \\(8\\) tenths without borrowing \\(1\\) whole.",
        "misconceptionId": "G6-BORROW:d17-A"
      },
      {
        "text": "\\(3.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.2\\) litres. Borrowed \\(1\\) whole for the tenths, \\(10 − 8 = 2\\), but did not take \\(1\\) off the \\(5\\), so \\(5 − 2 = 3\\). After lending \\(1\\) the wholes hold \\(4\\), and \\(4 − 2 = 2\\).",
        "misconceptionId": "G6-BORROW:d17-B"
      },
      {
        "text": "\\(7.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.8\\) litres. Added the two amounts, \\(5 + 2.8 = 7.8\\), instead of subtracting. Taking some away leaves less than \\(5\\) litres.",
        "misconceptionId": "G6-OPSWAP:d17-C"
      },
      {
        "text": "\\(2.2\\) litres",
        "correct": true,
        "feedback": "Correct. \\(5\\) is \\(5.0\\), so borrow \\(1\\) whole as \\(10\\) tenths: \\(10 − 8 = 2\\) tenths and \\(4 − 2 = 2\\) wholes, giving \\(2.2\\) litres."
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d17-A",
        "description": "Chose \\(3.8\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the whole parts and the tenths separately, \\(5 − 2 = 3\\) and \\(8 − 0 = 8\\), with no borrow across the point.",
        "remediation": "The \\(5\\) is \\(5.0\\), and \\(0\\) tenths cannot give \\(8\\) tenths without borrowing \\(1\\) whole."
      },
      {
        "misconceptionId": "G6-BORROW:d17-B",
        "description": "Chose \\(3.2\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Borrowed \\(1\\) whole for the tenths, \\(10 − 8 = 2\\), but did not take \\(1\\) off the \\(5\\), so \\(5 − 2 = 3\\).",
        "remediation": "After lending \\(1\\) the wholes hold \\(4\\), and \\(4 − 2 = 2\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d17-C",
        "description": "Chose \\(7.8\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the two amounts, \\(5 + 2.8 = 7.8\\), instead of subtracting.",
        "remediation": "Taking some away leaves less than \\(5\\) litres."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Round \\(6.84\\) kg and \\(2.37\\) kg to one decimal place, then add.",
    "options": [
      {
        "text": "\\(9.1\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.1\\) kg. Cut off the hundredths instead of rounding, \\(6.8\\) and \\(2.3\\), then \\(6.8 + 2.3 = 9.1\\); \\(2.37\\) is nearer \\(2.4\\), so \\(6.8 + 2.4 = 9.2\\).",
        "misconceptionId": "G6-ROUND:d18-A"
      },
      {
        "text": "\\(9.21\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.21\\) kg. Added the masses without rounding, \\(6.84 + 2.37 = 9.21\\); the question rounds each first, \\(6.8 + 2.4 = 9.2\\).",
        "misconceptionId": "G6-ROUND:d18-B"
      },
      {
        "text": "\\(9.2\\) kg",
        "correct": true,
        "feedback": "Correct. \\(6.84\\) rounds to \\(6.8\\) and \\(2.37\\) rounds to \\(2.4\\), then \\(6.8 + 2.4 = 9.2\\)."
      },
      {
        "text": "\\(9.3\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.3\\) kg. Rounded both masses up because each has a hundredths digit, \\(6.9\\) and \\(2.4\\), then \\(6.9 + 2.4 = 9.3\\); \\(6.84\\) is nearer \\(6.8\\), so \\(6.8 + 2.4 = 9.2\\).",
        "misconceptionId": "G6-ROUND:d18-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d18-A",
        "description": "Chose \\(9.1\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Cut off the hundredths instead of rounding, \\(6.8\\) and \\(2.3\\), then \\(6.8 + 2.3 = 9.1\\); \\(2.37\\) is nearer \\(2.4\\), so \\(6.8 + 2.4 = 9.2\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-B",
        "description": "Chose \\(9.21\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Added the masses without rounding, \\(6.84 + 2.37 = 9.21\\); the question rounds each first, \\(6.8 + 2.4 = 9.2\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d18-D",
        "description": "Chose \\(9.3\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded both masses up because each has a hundredths digit, \\(6.9\\) and \\(2.4\\), then \\(6.9 + 2.4 = 9.3\\); \\(6.84\\) is nearer \\(6.8\\), so \\(6.8 + 2.4 = 9.2\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "What is the value of the digit \\(5\\) in \\(0.805\\) kg?",
    "options": [
      {
        "text": "\\(0.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.5\\) kg. Read the \\(5\\) as \\(5\\) tenths, the way a lone digit after a point is read. In \\(0.805\\) the tenths digit is \\(8\\), so the \\(5\\) is worth \\(0.005\\) kg.",
        "misconceptionId": "G6-DECPLACE:d19-A"
      },
      {
        "text": "\\(0.005\\) kg",
        "correct": true,
        "feedback": "Correct. The places after the point are \\(8\\) tenths, \\(0\\) hundredths, \\(5\\) thousandths, so the \\(5\\) is worth \\(5\\) thousandths, which is \\(0.005\\) kg."
      },
      {
        "text": "\\(5\\) kg",
        "correct": false,
        "feedback": "Chose \\(5\\) kg. Took the digit at face value and ignored its place. The \\(5\\) is third after the point, so it is worth \\(0.005\\) kg.",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(0.05\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.05\\) kg. Ignored the \\(0\\) as empty, so the \\(5\\) moved up to the hundredths. The \\(0\\) holds the hundredths place, which puts the \\(5\\) in thousandths, worth \\(0.005\\) kg.",
        "misconceptionId": "G6-DECPLACE:d19-D"
      }
    ],
    "backward": "Knowing what each digit represents in one- and two-place decimals, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d19-A",
        "description": "Chose \\(0.5\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(5\\) as \\(5\\) tenths, the way a lone digit after a point is read.",
        "remediation": "In \\(0.805\\) the tenths digit is \\(8\\), so the \\(5\\) is worth \\(0.005\\) kg."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(5\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the digit at face value and ignored its place.",
        "remediation": "The \\(5\\) is third after the point, so it is worth \\(0.005\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:d19-D",
        "description": "Chose \\(0.05\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Ignored the \\(0\\) as empty, so the \\(5\\) moved up to the hundredths.",
        "remediation": "The \\(0\\) holds the hundredths place, which puts the \\(5\\) in thousandths, worth \\(0.005\\) kg."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "One coil is \\(5.06\\) metres. How long are \\(100\\) coils together?",
    "options": [
      {
        "text": "\\(506\\) metres",
        "correct": true,
        "feedback": "Correct. Moving each digit two places left keeps the \\(0\\) as the tens digit: \\(5.06 × 100 = 506\\)."
      },
      {
        "text": "\\(50.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(50.6\\) metres. Moved the point one place right, as for \\(10\\) coils: \\(5.06 × 10 = 50.6\\). Two places are needed for \\(100\\): \\(5.06 × 100 = 506\\).",
        "misconceptionId": "G6-SHIFT10:d20-B"
      },
      {
        "text": "\\(500.06\\) metres",
        "correct": false,
        "feedback": "Chose \\(500.06\\) metres. Multiplied only the whole part by \\(100\\) and left the \\(0.06\\) as it was: \\(5 × 100 = 500\\), so \\(500.06\\). The \\(0.06\\) moves too: \\(5.06 × 100 = 506\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-C"
      },
      {
        "text": "\\(56\\) metres",
        "correct": false,
        "feedback": "Chose \\(56\\) metres. Lost the zero when the point moved, dropping the \\(0\\) from \\(5.06\\) and writing \\(56\\). The zero holds the tens place: \\(5.06 × 100 = 506\\).",
        "misconceptionId": "G6-DECPLACE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d20-B",
        "description": "Chose \\(50.6\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place right, as for \\(10\\) coils: \\(5.06 × 10 = 50.6\\).",
        "remediation": "Two places are needed for \\(100\\): \\(5.06 × 100 = 506\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-C",
        "description": "Chose \\(500.06\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part by \\(100\\) and left the \\(0.06\\) as it was: \\(5 × 100 = 500\\), so \\(500.06\\).",
        "remediation": "The \\(0.06\\) moves too: \\(5.06 × 100 = 506\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d20-D",
        "description": "Chose \\(56\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lost the zero when the point moved, dropping the \\(0\\) from \\(5.06\\) and writing \\(56\\).",
        "remediation": "The zero holds the tens place: \\(5.06 × 100 = 506\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Round \\(7.96\\) seconds to the nearest tenth.",
    "options": [
      {
        "text": "\\(7.9\\) seconds",
        "correct": false,
        "feedback": "Chose \\(7.9\\) seconds. Cut off the hundredths digit without rounding, leaving \\(7.9\\), but the \\(6\\) is \\(5\\) or more, so the \\(9\\) tenths rounds up.",
        "misconceptionId": "G6-ROUND:d21-A"
      },
      {
        "text": "\\(7.1\\) seconds",
        "correct": false,
        "feedback": "Chose \\(7.1\\) seconds. Rounded the \\(9\\) tenths up to \\(10\\) tenths and wrote only the \\(1\\) in the tenths place, but \\(10\\) tenths is \\(1\\) whole, which belongs in the units.",
        "misconceptionId": "G6-ROUND:d21-B"
      },
      {
        "text": "\\(8.0\\) seconds",
        "correct": true,
        "feedback": "Correct. The hundredths digit \\(6\\) is \\(5\\) or more, so \\(7.9\\) rounds up to \\(7.9 + 0.1 = 8.0\\) seconds."
      },
      {
        "text": "\\(7.0\\) seconds",
        "correct": false,
        "feedback": "Chose \\(7.0\\) seconds. Rounded the \\(9\\) tenths up to \\(10\\) and wrote the \\(0\\) but not the carried \\(1\\), but \\(9\\) tenths + \\(1\\) tenth = \\(1\\) whole, so the \\(7\\) becomes \\(8\\).",
        "misconceptionId": "G6-ROUND:d21-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d21-A",
        "description": "Chose \\(7.9\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Cut off the hundredths digit without rounding, leaving \\(7.9\\), but the \\(6\\) is \\(5\\) or more, so the \\(9\\) tenths rounds up.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d21-B",
        "description": "Chose \\(7.1\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(9\\) tenths up to \\(10\\) tenths and wrote only the \\(1\\) in the tenths place, but \\(10\\) tenths is \\(1\\) whole, which belongs in the units.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d21-D",
        "description": "Chose \\(7.0\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(9\\) tenths up to \\(10\\) and wrote the \\(0\\) but not the carried \\(1\\), but \\(9\\) tenths + \\(1\\) tenth = \\(1\\) whole, so the \\(7\\) becomes \\(8\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Which fraction of a metre is \\(0.375\\) metres?",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\) metre. Read only the tenths digit, \\(3\\), and ignored the \\(7\\) and the \\(5\\). \\(0.375\\) is \\(375\\) thousandths, \\(\\frac{375}{1000}\\), which is \\(\\frac{3}{8}\\) metre.",
        "misconceptionId": "G6-DECPLACE:d22-A"
      },
      {
        "text": "\\(\\frac{15}{4}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{4}\\) metre. Used hundredths for the three digits after the point: \\(\\frac{375}{100} = \\frac{15}{4}\\). Three digits mean thousandths, so \\(\\frac{375}{1000} = \\frac{3}{8}\\) metre.",
        "misconceptionId": "G6-DECPLACE:d22-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) metre. Wrote the first and last digits after the point, \\(3\\) and \\(5\\), either side of a fraction line. \\(\\frac{375}{1000}\\) divided top and bottom by \\(125\\) is \\(\\frac{3}{8}\\) metre.",
        "misconceptionId": "G6-DECCOMPARE:d22-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\) metre",
        "correct": true,
        "feedback": "Correct. \\(0.375\\) is \\(375\\) thousandths, \\(\\frac{375}{1000}\\), and dividing top and bottom by \\(125\\) gives \\(\\frac{3}{8}\\) metre."
      }
    ],
    "backward": "The equivalence between decimal and fraction forms, from Stage 6, extended here beyond tenths and hundredths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d22-A",
        "description": "Chose \\(\\frac{3}{10}\\) metre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read only the tenths digit, \\(3\\), and ignored the \\(7\\) and the \\(5\\).",
        "remediation": "\\(0.375\\) is \\(375\\) thousandths, \\(\\frac{375}{1000}\\), which is \\(\\frac{3}{8}\\) metre."
      },
      {
        "misconceptionId": "G6-DECPLACE:d22-B",
        "description": "Chose \\(\\frac{15}{4}\\) metre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used hundredths for the three digits after the point: \\(\\frac{375}{100} = \\frac{15}{4}\\).",
        "remediation": "Three digits mean thousandths, so \\(\\frac{375}{1000} = \\frac{3}{8}\\) metre."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d22-C",
        "description": "Chose \\(\\frac{3}{5}\\) metre",
        "rootCause": "Decimals Compared as Whole Numbers — Wrote the first and last digits after the point, \\(3\\) and \\(5\\), either side of a fraction line.",
        "remediation": "\\(\\frac{375}{1000}\\) divided top and bottom by \\(125\\) is \\(\\frac{3}{8}\\) metre."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "What is added to \\(0.65\\) kg to make \\(1\\) kg?",
    "options": [
      {
        "text": "\\(0.35\\) kg",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg is \\(100\\) hundredths, and \\(100 − 65 = 35\\) hundredths, so \\(0.35\\) kg."
      },
      {
        "text": "\\(0.035\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.035\\) kg. Subtracted \\(65\\) from \\(100\\) to get \\(35\\), then wrote the \\(35\\) as thousandths. \\(100 − 65 = 35\\) hundredths, which is \\(0.35\\) kg.",
        "misconceptionId": "G6-DECPLACE:d23-B"
      },
      {
        "text": "\\(0.45\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.45\\) kg. Paired each digit with the number that makes \\(10\\), \\(6 + 4 = 10\\) and \\(5 + 5 = 10\\), giving \\(4\\) and \\(5\\). Only the last place pairs to \\(10\\), and \\(0.65 + 0.45 = 1.10\\) is too much.",
        "misconceptionId": "G6-INCOMPLETE:d23-C"
      },
      {
        "text": "\\(0.34\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.34\\) kg. Paired each digit with the number that makes \\(9\\), \\(6 + 3 = 9\\) and \\(5 + 4 = 9\\), giving \\(3\\) and \\(4\\). The last place must make \\(10\\), so \\(0.65 + 0.34 = 0.99\\) falls short.",
        "misconceptionId": "G6-BORROW:d23-D"
      }
    ],
    "backward": "Adding and subtracting decimals using place value, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d23-B",
        "description": "Chose \\(0.035\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted \\(65\\) from \\(100\\) to get \\(35\\), then wrote the \\(35\\) as thousandths.",
        "remediation": "\\(100 − 65 = 35\\) hundredths, which is \\(0.35\\) kg."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d23-C",
        "description": "Chose \\(0.45\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired each digit with the number that makes \\(10\\), \\(6 + 4 = 10\\) and \\(5 + 5 = 10\\), giving \\(4\\) and \\(5\\).",
        "remediation": "Only the last place pairs to \\(10\\), and \\(0.65 + 0.45 = 1.10\\) is too much."
      },
      {
        "misconceptionId": "G6-BORROW:d23-D",
        "description": "Chose \\(0.34\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Paired each digit with the number that makes \\(9\\), \\(6 + 3 = 9\\) and \\(5 + 4 = 9\\), giving \\(3\\) and \\(4\\).",
        "remediation": "The last place must make \\(10\\), so \\(0.65 + 0.34 = 0.99\\) falls short."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Pour out \\(0.75\\) litres, then add \\(1.6\\) litres; now \\(5.4\\) litres. Start?",
    "options": [
      {
        "text": "\\(3.05\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.05\\) litres. Subtracted both amounts from \\(5.4\\), \\(5.4 − 1.6 = 3.8\\) and \\(3.8 − 0.75 = 3.05\\); the pour is undone by putting it back, \\(3.8 + 0.75 = 4.55\\).",
        "misconceptionId": "G6-WORKBACK:d24-A"
      },
      {
        "text": "\\(4.55\\) litres",
        "correct": true,
        "feedback": "Correct. Undo the add: \\(5.4 − 1.6 = 3.8\\); undo the pour: \\(3.8 + 0.75 = 4.55\\)."
      },
      {
        "text": "\\(7.75\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.75\\) litres. Added both amounts to \\(5.4\\), \\(5.4 + 1.6 = 7\\) and \\(7 + 0.75 = 7.75\\); the \\(1.6\\) was added, so it is taken off, \\(5.4 − 1.6 = 3.8\\), and then \\(3.8 + 0.75 = 4.55\\).",
        "misconceptionId": "G6-WORKBACK:d24-C"
      },
      {
        "text": "\\(3.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.8\\) litres. Undid the \\(1.6\\) added, \\(5.4 − 1.6 = 3.8\\), and stopped; the \\(0.75\\) poured out has to be put back too, \\(3.8 + 0.75 = 4.55\\).",
        "misconceptionId": "G6-WORKBACK:d24-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d24-A",
        "description": "Chose \\(3.05\\) litres",
        "rootCause": "Inverse Operation Not Used When Working Back — Subtracted both amounts from \\(5.4\\), \\(5.4 − 1.6 = 3.8\\) and \\(3.8 − 0.75 = 3.05\\); the pour is undone by putting it back, \\(3.8 + 0.75 = 4.55\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-WORKBACK:d24-C",
        "description": "Chose \\(7.75\\) litres",
        "rootCause": "Inverse Operation Not Used When Working Back — Added both amounts to \\(5.4\\), \\(5.4 + 1.6 = 7\\) and \\(7 + 0.75 = 7.75\\); the \\(1.6\\) was added, so it is taken off, \\(5.4 − 1.6 = 3.8\\), and then \\(3.8 + 0.75 = 4.55\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      },
      {
        "misconceptionId": "G6-WORKBACK:d24-D",
        "description": "Chose \\(3.8\\) litres",
        "rootCause": "Inverse Operation Not Used When Working Back — Undid the \\(1.6\\) added, \\(5.4 − 1.6 = 3.8\\), and stopped; the \\(0.75\\) poured out has to be put back too, \\(3.8 + 0.75 = 4.55\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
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
    "question": "A jug holds \\(2.304\\) litres. What is the digit \\(4\\) worth?",
    "options": [
      {
        "text": "\\(0.04\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.04\\) litres. Read the \\(0\\) as the end of the number, so the \\(4\\) landed right after it, one place short. The \\(4\\) is third after the point, worth \\(0.004\\) litres.",
        "misconceptionId": "G6-SHIFT10:r1-A"
      },
      {
        "text": "\\(0.304\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.304\\) litres. Gave the \\(4\\) the value of all the digits after the point, reading \\(3\\), \\(0\\) and \\(4\\) as one block. The \\(4\\) alone is worth \\(0.004\\) litres.",
        "misconceptionId": "G6-DECPLACE:r1-B"
      },
      {
        "text": "\\(2.004\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.004\\) litres. Attached the whole-number part \\(2\\) to the value of the \\(4\\). A digit's value ignores the digits beside it, so the \\(4\\) is worth \\(0.004\\) litres.",
        "misconceptionId": "G6-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(0.004\\) litres",
        "correct": true,
        "feedback": "Correct. After the point: \\(3\\) tenths, \\(0\\) hundredths, \\(4\\) thousandths, so the \\(4\\) is worth \\(0.004\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of a digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:r1-A",
        "description": "Chose \\(0.04\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Read the \\(0\\) as the end of the number, so the \\(4\\) landed right after it, one place short.",
        "remediation": "The \\(4\\) is third after the point, worth \\(0.004\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:r1-B",
        "description": "Chose \\(0.304\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Gave the \\(4\\) the value of all the digits after the point, reading \\(3\\), \\(0\\) and \\(4\\) as one block.",
        "remediation": "The \\(4\\) alone is worth \\(0.004\\) litres."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-C",
        "description": "Chose \\(2.004\\) litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Attached the whole-number part \\(2\\) to the value of the \\(4\\).",
        "remediation": "A digit's value ignores the digits beside it, so the \\(4\\) is worth \\(0.004\\) litres."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Each coin has \\(7.05\\) grams of silver. What do \\(100\\) weigh?",
    "options": [
      {
        "text": "\\(750\\) grams",
        "correct": false,
        "feedback": "Chose \\(750\\) grams. Moved the point two places but wrote the \\(0\\) last, giving the digits \\(7\\), \\(5\\), \\(0\\) and not \\(7\\), \\(0\\), \\(5\\). The zero sits between the \\(7\\) and the \\(5\\): \\(7.05 × 100 = 705\\).",
        "misconceptionId": "G6-SHIFT10:r2-A"
      },
      {
        "text": "\\(705\\) grams",
        "correct": true,
        "feedback": "Correct. Two places left, with the \\(0\\) kept between the \\(7\\) and the \\(5\\): \\(7.05 × 100 = 705\\)."
      },
      {
        "text": "\\(107.05\\) grams",
        "correct": false,
        "feedback": "Chose \\(107.05\\) grams. Added \\(100\\) to the mass instead of multiplying: \\(7.05 + 100 = 107.05\\). A hundred coins means \\(100\\) masses: \\(7.05 × 100 = 705\\).",
        "misconceptionId": "G6-SHIFT10:r2-C"
      },
      {
        "text": "\\(700.05\\) grams",
        "correct": false,
        "feedback": "Chose \\(700.05\\) grams. Multiplied the \\(7\\) by \\(100\\) and left the \\(0.05\\) untouched: \\(7 × 100 = 700\\), so \\(700.05\\). The \\(0.05\\) shifts as well: \\(7.05 × 100 = 705\\).",
        "misconceptionId": "G6-UNITCONV:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a decimal with a zero digit by \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:r2-A",
        "description": "Chose \\(750\\) grams",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places but wrote the \\(0\\) last, giving the digits \\(7\\), \\(5\\), \\(0\\) and not \\(7\\), \\(0\\), \\(5\\).",
        "remediation": "The zero sits between the \\(7\\) and the \\(5\\): \\(7.05 × 100 = 705\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:r2-C",
        "description": "Chose \\(107.05\\) grams",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(100\\) to the mass instead of multiplying: \\(7.05 + 100 = 107.05\\).",
        "remediation": "A hundred coins means \\(100\\) masses: \\(7.05 × 100 = 705\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:r2-D",
        "description": "Chose \\(700.05\\) grams",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied the \\(7\\) by \\(100\\) and left the \\(0.05\\) untouched: \\(7 × 100 = 700\\), so \\(700.05\\).",
        "remediation": "The \\(0.05\\) shifts as well: \\(7.05 × 100 = 705\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "A rope is \\(36.96\\) metres long. Give it to the nearest tenth.",
    "options": [
      {
        "text": "\\(37.0\\) metres",
        "correct": true,
        "feedback": "Correct. The hundredths digit \\(6\\) is \\(5\\) or more, so \\(36.9\\) rounds up to \\(36.9 + 0.1 = 37.0\\) metres."
      },
      {
        "text": "\\(36.97\\) metres",
        "correct": false,
        "feedback": "Chose \\(36.97\\) metres. Added \\(1\\) to the hundredths digit, \\(36.96 + 0.01 = 36.97\\), but that keeps two places and does not round to a tenth.",
        "misconceptionId": "G6-ROUND:r3-B"
      },
      {
        "text": "\\(37.1\\) metres",
        "correct": false,
        "feedback": "Chose \\(37.1\\) metres. Rounded up twice, \\(36.9 + 0.1 = 37.0\\) and then \\(37.0 + 0.1 = 37.1\\), but the carry already completed the rounding.",
        "misconceptionId": "G6-ROUND:r3-C"
      },
      {
        "text": "\\(36.9\\) metres",
        "correct": false,
        "feedback": "Chose \\(36.9\\) metres. Dropped the \\(6\\) to leave \\(36.9\\), but \\(6\\) hundredths is \\(5\\) or more, so the tenths digit goes up by one.",
        "misconceptionId": "G6-DECPLACE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding a time with a \\(9\\) in the tenths place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r3-B",
        "description": "Chose \\(36.97\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Added \\(1\\) to the hundredths digit, \\(36.96 + 0.01 = 36.97\\), but that keeps two places and does not round to a tenth.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r3-C",
        "description": "Chose \\(37.1\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded up twice, \\(36.9 + 0.1 = 37.0\\) and then \\(37.0 + 0.1 = 37.1\\), but the carry already completed the rounding.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-DECPLACE:r3-D",
        "description": "Chose \\(36.9\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the \\(6\\) to leave \\(36.9\\), but \\(6\\) hundredths is \\(5\\) or more, so the tenths digit goes up by one.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "What fraction of a kilogram is \\(0.125\\) kg of grapes?",
    "options": [
      {
        "text": "\\(\\frac{5}{4}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\) kg. Used hundredths for the three digits after the point: \\(\\frac{125}{100} = \\frac{5}{4}\\). Three digits mean thousandths, so \\(\\frac{125}{1000} = \\frac{1}{8}\\) kg.",
        "misconceptionId": "G6-DECPLACE:r4-A"
      },
      {
        "text": "\\(\\frac{1}{10}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\) kg. Rounded \\(0.125\\) to \\(0.1\\) first and then wrote \\(0.1\\) as \\(\\frac{1}{10}\\). Rounding changes the amount, and \\(0.125\\) is \\(\\frac{125}{1000} = \\frac{1}{8}\\) kg.",
        "misconceptionId": "G6-ROUND:r4-B"
      },
      {
        "text": "\\(\\frac{1}{8}\\) kg",
        "correct": true,
        "feedback": "Correct. \\(0.125\\) is \\(125\\) thousandths, \\(\\frac{125}{1000}\\), and dividing top and bottom by \\(125\\) gives \\(\\frac{1}{8}\\) kg."
      },
      {
        "text": "\\(\\frac{1}{25}\\) kg",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{25}\\) kg. Wrote the first digit after the point over the last two digits, \\(1\\) over \\(25\\). The three digits are \\(125\\) thousandths, \\(\\frac{125}{1000}\\), which is \\(\\frac{1}{8}\\) kg.",
        "misconceptionId": "G6-DECPLACE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a three-place decimal as a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r4-A",
        "description": "Chose \\(\\frac{5}{4}\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used hundredths for the three digits after the point: \\(\\frac{125}{100} = \\frac{5}{4}\\).",
        "remediation": "Three digits mean thousandths, so \\(\\frac{125}{1000} = \\frac{1}{8}\\) kg."
      },
      {
        "misconceptionId": "G6-ROUND:r4-B",
        "description": "Chose \\(\\frac{1}{10}\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.125\\) to \\(0.1\\) first and then wrote \\(0.1\\) as \\(\\frac{1}{10}\\).",
        "remediation": "Rounding changes the amount, and \\(0.125\\) is \\(\\frac{125}{1000} = \\frac{1}{8}\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:r4-D",
        "description": "Chose \\(\\frac{1}{25}\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the first digit after the point over the last two digits, \\(1\\) over \\(25\\).",
        "remediation": "The three digits are \\(125\\) thousandths, \\(\\frac{125}{1000}\\), which is \\(\\frac{1}{8}\\) kg."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Two parcels total \\(1\\) kg. One is \\(0.28\\) kg. The other is?",
    "options": [
      {
        "text": "\\(0.18\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.18\\) kg. Read \\(1\\) kg as \\(0.1\\) kg and subtracted, \\(0.28 − 0.1 = 0.18\\). The \\(1\\) is a whole kilogram, which is \\(10\\) tenths, so the other parcel is \\(1 − 0.28\\).",
        "misconceptionId": "G6-DECALIGN:r5-A"
      },
      {
        "text": "\\(0.72\\) kg",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg is \\(100\\) hundredths, and \\(100 − 28 = 72\\) hundredths, so \\(0.72\\) kg."
      },
      {
        "text": "\\(0.81\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.81\\) kg. Paired the tenths to \\(10\\) and the hundredths to \\(9\\), \\(2 + 8 = 10\\) and \\(8 + 1 = 9\\), giving \\(8\\) and \\(1\\). The tenths pair to \\(9\\) and the last place to \\(10\\), and \\(0.28 + 0.81 = 1.09\\) is too much.",
        "misconceptionId": "G6-DECPLACE:r5-C"
      },
      {
        "text": "\\(0.82\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.82\\) kg. Paired each digit with the number that makes \\(10\\), \\(2 + 8 = 10\\) and \\(8 + 2 = 10\\), giving \\(8\\) and \\(2\\). The tenths need a pair to \\(9\\), and \\(0.28 + 0.82 = 1.10\\) is too much.",
        "misconceptionId": "G6-DECPLACE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the amount that pairs with \\(0.65\\) to make \\(1\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECALIGN:r5-A",
        "description": "Chose \\(0.18\\) kg",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read \\(1\\) kg as \\(0.1\\) kg and subtracted, \\(0.28 − 0.1 = 0.18\\).",
        "remediation": "The \\(1\\) is a whole kilogram, which is \\(10\\) tenths, so the other parcel is \\(1 − 0.28\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r5-C",
        "description": "Chose \\(0.81\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Paired the tenths to \\(10\\) and the hundredths to \\(9\\), \\(2 + 8 = 10\\) and \\(8 + 1 = 9\\), giving \\(8\\) and \\(1\\).",
        "remediation": "The tenths pair to \\(9\\) and the last place to \\(10\\), and \\(0.28 + 0.81 = 1.09\\) is too much."
      },
      {
        "misconceptionId": "G6-DECPLACE:r5-D",
        "description": "Chose \\(0.82\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Paired each digit with the number that makes \\(10\\), \\(2 + 8 = 10\\) and \\(8 + 2 = 10\\), giving \\(8\\) and \\(2\\).",
        "remediation": "The tenths need a pair to \\(9\\), and \\(0.28 + 0.82 = 1.10\\) is too much."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Spent ₹\\(18.75\\), earned ₹\\(6.50\\); now ₹\\(42.50\\). Start?",
    "options": [
      {
        "text": "₹\\(54.00\\)",
        "correct": false,
        "feedback": "Chose ₹\\(54.00\\). Dropped the paise from every amount, \\(42 − 6 = 36\\) and \\(36 + 18 = 54\\); the paise count, \\(42.50 − 6.50 = 36\\) and \\(36 + 18.75 = 54.75\\).",
        "misconceptionId": "G6-UNITCONV:r6-A"
      },
      {
        "text": "₹\\(30.25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(30.25\\). Replayed the changes forward from \\(42.50\\), \\(42.50 − 18.75 = 23.75\\) and \\(23.75 + 6.50 = 30.25\\); working back reverses each one, \\(42.50 − 6.50 = 36\\) and \\(36 + 18.75 = 54.75\\).",
        "misconceptionId": "G6-DECCOMPARE:r6-B"
      },
      {
        "text": "₹\\(67.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(67.75\\). Added both amounts, \\(42.50 + 6.50 = 49\\) and \\(49 + 18.75 = 67.75\\); the earnings were gained, so they come off, \\(42.50 − 6.50 = 36\\), and then \\(36 + 18.75 = 54.75\\).",
        "misconceptionId": "G6-WORKBACK:r6-C"
      },
      {
        "text": "₹\\(54.75\\)",
        "correct": true,
        "feedback": "Correct. Undo the earnings: \\(42.50 − 6.50 = 36\\); undo the spend: \\(36 + 18.75 = 54.75\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through an add and a take-away to a start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:r6-A",
        "description": "Chose ₹\\(54.00\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Dropped the paise from every amount, \\(42 − 6 = 36\\) and \\(36 + 18 = 54\\); the paise count, \\(42.50 − 6.50 = 36\\) and \\(36 + 18.75 = 54.75\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:r6-B",
        "description": "Chose ₹\\(30.25\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Replayed the changes forward from \\(42.50\\), \\(42.50 − 18.75 = 23.75\\) and \\(23.75 + 6.50 = 30.25\\); working back reverses each one, \\(42.50 − 6.50 = 36\\) and \\(36 + 18.75 = 54.75\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-WORKBACK:r6-C",
        "description": "Chose ₹\\(67.75\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added both amounts, \\(42.50 + 6.50 = 49\\) and \\(49 + 18.75 = 67.75\\); the earnings were gained, so they come off, \\(42.50 − 6.50 = 36\\), and then \\(36 + 18.75 = 54.75\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "In \\(3.059\\) litres, which digit counts the thousandths?",
    "options": [
      {
        "text": "the digit \\(5\\)",
        "correct": false,
        "feedback": "Chose the digit \\(5\\). Counted the point as the first position, so the third position landed on the \\(5\\). The point is not a place; the thousandths digit is the third digit after it, \\(9\\).",
        "misconceptionId": "G6-DECPLACE:r7-A"
      },
      {
        "text": "the digit \\(3\\)",
        "correct": false,
        "feedback": "Chose the digit \\(3\\). Took thousandths to be the leading digit because the word sounds big. The thousandths digit sits third after the point, and that is \\(9\\).",
        "misconceptionId": "G6-DECPLACE:r7-B"
      },
      {
        "text": "the digit \\(9\\)",
        "correct": true,
        "feedback": "Correct. After the point the digits are \\(0\\) tenths, \\(5\\) hundredths, \\(9\\) thousandths, so the thousandths digit is \\(9\\)."
      },
      {
        "text": "the digit \\(0\\)",
        "correct": false,
        "feedback": "Chose the digit \\(0\\). Swapped the sounds of tenths and thousandths and named the first digit after the point. That \\(0\\) is tenths; thousandths is the third digit, \\(9\\).",
        "misconceptionId": "G6-DECPLACE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the digit in a given place.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r7-A",
        "description": "Chose the digit \\(5\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the point as the first position, so the third position landed on the \\(5\\).",
        "remediation": "The point is not a place; the thousandths digit is the third digit after it, \\(9\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-B",
        "description": "Chose the digit \\(3\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took thousandths to be the leading digit because the word sounds big.",
        "remediation": "The thousandths digit sits third after the point, and that is \\(9\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-D",
        "description": "Chose the digit \\(0\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Swapped the sounds of tenths and thousandths and named the first digit after the point.",
        "remediation": "That \\(0\\) is tenths; thousandths is the third digit, \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A scoop holds \\(2.6\\) grams. What do \\(100\\) scoops hold?",
    "options": [
      {
        "text": "\\(260\\) grams",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(100\\) moves each digit two places left, with a zero filling the empty place: \\(2.6 × 100 = 260\\)."
      },
      {
        "text": "\\(52\\) grams",
        "correct": false,
        "feedback": "Chose \\(52\\) grams. Treated \\(100\\) as \\(10 + 10\\) and added two lots of ten scoops: \\(2.6 × 10 = 26\\), then \\(26 + 26 = 52\\). A hundred is ten tens, so multiply by \\(100\\): \\(2.6 × 100 = 260\\).",
        "misconceptionId": "G6-UNITCONV:r8-B"
      },
      {
        "text": "\\(206\\) grams",
        "correct": false,
        "feedback": "Chose \\(206\\) grams. Multiplied the \\(2\\) by \\(100\\) and then put the \\(6\\) tenths down as \\(6\\) ones: \\(200 + 6 = 206\\). Every digit moves two places: \\(2.6 × 100 = 260\\).",
        "misconceptionId": "G6-DECPLACE:r8-C"
      },
      {
        "text": "\\(0.026\\) grams",
        "correct": false,
        "feedback": "Chose \\(0.026\\) grams. Divided by \\(100\\) instead of multiplying, moving the point two places left: \\(2.6 ÷ 100 = 0.026\\). A hundred scoops hold more than one scoop: \\(2.6 × 100 = 260\\).",
        "misconceptionId": "G6-SHIFT10:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a decimal by \\(100\\) in a cost context.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:r8-B",
        "description": "Chose \\(52\\) grams",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Treated \\(100\\) as \\(10 + 10\\) and added two lots of ten scoops: \\(2.6 × 10 = 26\\), then \\(26 + 26 = 52\\).",
        "remediation": "A hundred is ten tens, so multiply by \\(100\\): \\(2.6 × 100 = 260\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r8-C",
        "description": "Chose \\(206\\) grams",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied the \\(2\\) by \\(100\\) and then put the \\(6\\) tenths down as \\(6\\) ones: \\(200 + 6 = 206\\).",
        "remediation": "Every digit moves two places: \\(2.6 × 100 = 260\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:r8-D",
        "description": "Chose \\(0.026\\) grams",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided by \\(100\\) instead of multiplying, moving the point two places left: \\(2.6 ÷ 100 = 0.026\\).",
        "remediation": "A hundred scoops hold more than one scoop: \\(2.6 × 100 = 260\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which height is more than \\(1.6\\) m but less than \\(1.7\\) m?",
    "options": [
      {
        "text": "\\(1.06\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.06\\) metres. Read \\(1.6\\) as \\(1.06\\) and picked a number close to it, but \\(1.06\\) has no tenths, so it is below \\(1.6\\).",
        "misconceptionId": "G6-DECPLACE:r9-A"
      },
      {
        "text": "\\(16.5\\) metres",
        "correct": false,
        "feedback": "Chose \\(16.5\\) metres. Ignored the points and took the middle of \\(16\\) and \\(17\\), which is \\(16.5\\), but the point sits after the \\(1\\), so that is ten times too large.",
        "misconceptionId": "G6-DECPLACE:r9-B"
      },
      {
        "text": "\\(1.65\\) metres",
        "correct": true,
        "feedback": "Correct. Write both ends in hundredths, \\(1.60\\) and \\(1.70\\); \\(1.65\\) is between them."
      },
      {
        "text": "\\(1.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.6\\) metres. Gave the lower end itself, but more than \\(1.6\\) m rules out \\(1.6\\) m.",
        "misconceptionId": "G6-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distance between \\(2.3\\) km and \\(2.4\\) km.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r9-A",
        "description": "Chose \\(1.06\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(1.6\\) as \\(1.06\\) and picked a number close to it, but \\(1.06\\) has no tenths, so it is below \\(1.6\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-DECPLACE:r9-B",
        "description": "Chose \\(16.5\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Ignored the points and took the middle of \\(16\\) and \\(17\\), which is \\(16.5\\), but the point sits after the \\(1\\), so that is ten times too large.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-OTHER:r9-D",
        "description": "Chose \\(1.6\\) metres",
        "rootCause": "Not Yet Grouped (Grade 6) — Gave the lower end itself, but more than \\(1.6\\) m rules out \\(1.6\\) m.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Round each price to whole rupees, then estimate ₹\\(78.60 −\\) ₹\\(31.40\\).",
    "options": [
      {
        "text": "₹\\(50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(50\\). Rounded each to the nearest ten rupees, \\(80\\) and \\(30\\), then subtracted: \\(80 − 30 = 50\\). Whole rupees give \\(79 − 31 =\\) ₹\\(48\\).",
        "misconceptionId": "G6-ROUND:r10-A"
      },
      {
        "text": "₹\\(48\\)",
        "correct": true,
        "feedback": "Correct. Round ₹\\(78.60\\) to ₹\\(79\\) and ₹\\(31.40\\) to ₹\\(31\\), then subtract: \\(79 − 31 =\\) ₹\\(48\\)."
      },
      {
        "text": "₹\\(47\\)",
        "correct": false,
        "feedback": "Chose ₹\\(47\\). Cut off the paise, \\(78\\) and \\(31\\), then subtracted: \\(78 − 31 = 47\\). The amount \\(78.60\\) rounds up to \\(79\\), so \\(79 − 31 =\\) ₹\\(48\\).",
        "misconceptionId": "G6-UNITCONV:r10-C"
      },
      {
        "text": "₹\\(47.20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(47.20\\). Subtracted the exact amounts, \\(78.60 − 31.40 = 47.20\\), instead of rounding first. Rounding gives \\(79 − 31 =\\) ₹\\(48\\).",
        "misconceptionId": "G6-ROUND:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a difference by rounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r10-A",
        "description": "Chose ₹\\(50\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded each to the nearest ten rupees, \\(80\\) and \\(30\\), then subtracted: \\(80 − 30 = 50\\).",
        "remediation": "Whole rupees give \\(79 − 31 =\\) ₹\\(48\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:r10-C",
        "description": "Chose ₹\\(47\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Cut off the paise, \\(78\\) and \\(31\\), then subtracted: \\(78 − 31 = 47\\).",
        "remediation": "The amount \\(78.60\\) rounds up to \\(79\\), so \\(79 − 31 =\\) ₹\\(48\\)."
      },
      {
        "misconceptionId": "G6-ROUND:r10-D",
        "description": "Chose ₹\\(47.20\\)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted the exact amounts, \\(78.60 − 31.40 = 47.20\\), instead of rounding first.",
        "remediation": "Rounding gives \\(79 − 31 =\\) ₹\\(48\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A box weighs \\(6\\) kg. \\(2.7\\) kg is taken out. Left?",
    "options": [
      {
        "text": "\\(2.1\\) kg",
        "correct": false,
        "feedback": "Chose \\(2.1\\) kg. Lined the \\(6\\) up under the tenths, reading it as \\(0.6\\), and subtracted: \\(2.7 − 0.6 = 2.1\\). The \\(6\\) is \\(6\\) wholes, so \\(6 − 2.7\\) is needed.",
        "misconceptionId": "G6-DECPLACE:r11-A"
      },
      {
        "text": "\\(3.7\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.7\\) kg. Rounded \\(2.7\\) up to \\(3\\) and subtracted, \\(6 − 3 = 3\\), then added back \\(0.7\\) instead of \\(0.3\\). Rounding up took away \\(3 − 2.7 = 0.3\\) too much, so \\(3 + 0.3 = 3.3\\).",
        "misconceptionId": "G6-ROUND:r11-B"
      },
      {
        "text": "\\(4.7\\) kg",
        "correct": false,
        "feedback": "Chose \\(4.7\\) kg. Subtracted the whole parts and the tenths separately, \\(6 − 2 = 4\\) and \\(7 − 0 = 7\\), with no borrow across the point. The \\(6\\) is \\(6.0\\), and \\(0\\) tenths cannot give \\(7\\) tenths without borrowing \\(1\\) whole.",
        "misconceptionId": "G6-BORROW:r11-C"
      },
      {
        "text": "\\(3.3\\) kg",
        "correct": true,
        "feedback": "Correct. \\(6\\) is \\(6.0\\), so borrow \\(1\\) whole as \\(10\\) tenths: \\(10 − 7 = 3\\) tenths and \\(5 − 2 = 3\\) wholes, giving \\(3.3\\) kg."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a one-place amount from a whole number of litres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r11-A",
        "description": "Chose \\(2.1\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the \\(6\\) up under the tenths, reading it as \\(0.6\\), and subtracted: \\(2.7 − 0.6 = 2.1\\).",
        "remediation": "The \\(6\\) is \\(6\\) wholes, so \\(6 − 2.7\\) is needed."
      },
      {
        "misconceptionId": "G6-ROUND:r11-B",
        "description": "Chose \\(3.7\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.7\\) up to \\(3\\) and subtracted, \\(6 − 3 = 3\\), then added back \\(0.7\\) instead of \\(0.3\\).",
        "remediation": "Rounding up took away \\(3 − 2.7 = 0.3\\) too much, so \\(3 + 0.3 = 3.3\\)."
      },
      {
        "misconceptionId": "G6-BORROW:r11-C",
        "description": "Chose \\(4.7\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the whole parts and the tenths separately, \\(6 − 2 = 4\\) and \\(7 − 0 = 7\\), with no borrow across the point.",
        "remediation": "The \\(6\\) is \\(6.0\\), and \\(0\\) tenths cannot give \\(7\\) tenths without borrowing \\(1\\) whole."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Round \\(5.46\\) kg and \\(3.82\\) kg to one decimal place, then add.",
    "options": [
      {
        "text": "\\(9.3\\) kg",
        "correct": true,
        "feedback": "Correct. \\(5.46\\) rounds to \\(5.5\\) and \\(3.82\\) rounds to \\(3.8\\), then \\(5.5 + 3.8 = 9.3\\)."
      },
      {
        "text": "\\(9\\) kg",
        "correct": false,
        "feedback": "Chose \\(9\\) kg. Rounded both masses to the nearest whole number, \\(5\\) and \\(4\\), and added \\(5 + 4 = 9\\); the question asks for one decimal place, \\(5.5 + 3.8 = 9.3\\).",
        "misconceptionId": "G6-ROUND:r12-B"
      },
      {
        "text": "\\(9.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.5\\) kg. Rounded \\(5.46\\) to \\(5.5\\) but \\(3.82\\) to the nearest whole number, \\(4\\), and added \\(5.5 + 4 = 9.5\\); both go to one decimal place, \\(3.82\\) to \\(3.8\\), so \\(5.5 + 3.8 = 9.3\\).",
        "misconceptionId": "G6-ROUND:r12-C"
      },
      {
        "text": "\\(9.2\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.2\\) kg. Cut off the hundredths instead of rounding, \\(5.4\\) and \\(3.8\\), then \\(5.4 + 3.8 = 9.2\\); \\(5.46\\) is nearer \\(5.5\\), so \\(5.5 + 3.8 = 9.3\\).",
        "misconceptionId": "G6-ROUND:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding two masses to a tenth and adding them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r12-B",
        "description": "Chose \\(9\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded both masses to the nearest whole number, \\(5\\) and \\(4\\), and added \\(5 + 4 = 9\\); the question asks for one decimal place, \\(5.5 + 3.8 = 9.3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r12-C",
        "description": "Chose \\(9.5\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(5.46\\) to \\(5.5\\) but \\(3.82\\) to the nearest whole number, \\(4\\), and added \\(5.5 + 4 = 9.5\\); both go to one decimal place, \\(3.82\\) to \\(3.8\\), so \\(5.5 + 3.8 = 9.3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r12-D",
        "description": "Chose \\(9.2\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Cut off the hundredths instead of rounding, \\(5.4\\) and \\(3.8\\), then \\(5.4 + 3.8 = 9.2\\); \\(5.46\\) is nearer \\(5.5\\), so \\(5.5 + 3.8 = 9.3\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Decimals — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Decimal place value and reading, comparing, ordering and rounding, adding and subtracting, multiplying and dividing by powers of ten and whole numbers, estimating and checking, and mixed multi-step decimal problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: what each digit of a decimal stands for, comparing, ordering and rounding decimals, adding and subtracting decimals, multiplying and dividing them by powers of ten and by whole numbers, estimating and checking, and problems that need several of these at once. Write your working on paper before you choose. A decimal is written with a point, like 4.75, and money is written like ₹12.50.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
