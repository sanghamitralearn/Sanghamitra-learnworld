// Ratio, Proportion and Percentages — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-ratio-proportion-percentages-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch4RatioProportionPercentagesL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-4-ratio-proportion-percentages";
const CHAPTER_NAME = "Ratio, Proportion and Percentages";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Ratio: writing, simplifying, equivalent and different units",
  "C2": "Sharing in a ratio",
  "C3": "Proportion: the unitary method, direct proportion, rate and scale",
  "C4": "Percentages",
  "C5": "Percentage increase and decrease, change and the multiplier",
  "C6": "Commercial applications and synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "What is the largest number that divides both \\(16\\) and \\(24\\) exactly?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Divided both numbers by \\(4\\) (\\(16 ÷ 4 = 4\\) and \\(24 ÷ 4 = 6\\)) and stopped, but a larger number also divides both: \\(16 ÷ 8 = 2\\) and \\(24 ÷ 8 = 3\\).",
        "misconceptionId": "G7-WRONGOP:w1-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Divided both numbers by \\(2\\) (\\(16 ÷ 2 = 8\\) and \\(24 ÷ 2 = 12\\)) and stopped at the first shared factor, but \\(8\\) divides both too: \\(16 ÷ 8 = 2\\) and \\(24 ÷ 8 = 3\\).",
        "misconceptionId": "G7-RATIO:w1-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. The factors of \\(16\\) are \\(1\\), \\(2\\), \\(4\\), \\(8\\), \\(16\\) and the factors of \\(24\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(8\\), \\(12\\), \\(24\\); the largest on both lists is \\(8\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Took the smaller number as the divisor of both, but \\(24 ÷ 16 = 1.5\\), which is not whole; the largest shared factor is \\(8\\).",
        "misconceptionId": "G7-RATIO:w1-D"
      }
    ],
    "retryHint": "List the factors of \\(16\\), then the factors of \\(24\\), and find the biggest number on both lists.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Divided both numbers by \\(4\\) (\\(16 ÷ 4 = 4\\) and \\(24 ÷ 4 = 6\\)) and stopped, but a larger number also divides both: \\(16 ÷ 8 = 2\\) and \\(24 ÷ 8 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-RATIO:w1-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided both numbers by \\(2\\) (\\(16 ÷ 2 = 8\\) and \\(24 ÷ 2 = 12\\)) and stopped at the first shared factor, but \\(8\\) divides both too: \\(16 ÷ 8 = 2\\) and \\(24 ÷ 8 = 3\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:w1-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took the smaller number as the divisor of both, but \\(24 ÷ 16 = 1.5\\), which is not whole; the largest shared factor is \\(8\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Write \\(\\frac{3}{20}\\) as a fraction with denominator \\(100\\).",
    "options": [
      {
        "text": "\\(\\frac{3}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{100}\\). Changed the denominator \\(20\\) into \\(100\\) and left the numerator \\(3\\) as it was. To keep the value, \\(20 × 5 = 100\\) means \\(3 × 5 = 15\\) as well.",
        "misconceptionId": "G7-OTHER:w2-A"
      },
      {
        "text": "\\(\\frac{15}{100}\\)",
        "correct": true,
        "feedback": "Correct. \\(20 × 5 = 100\\), so multiply the top the same way: \\(3 × 5 = 15\\), giving \\(\\frac{15}{100}\\)."
      },
      {
        "text": "\\(\\frac{83}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{83}{100}\\). Added \\(80\\) to both terms, \\(3 + 80 = 83\\) and \\(20 + 80 = 100\\). Adding does not keep the value; multiplying both terms by \\(5\\) does, \\(3 × 5 = 15\\).",
        "misconceptionId": "G7-RATIOPARTS:w2-C"
      },
      {
        "text": "\\(\\frac{15}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{20}\\). Multiplied only the numerator, \\(3 × 5 = 15\\), and kept the denominator \\(20\\). The denominator must grow too, \\(20 × 5 = 100\\).",
        "misconceptionId": "G7-INCOMPLETE:w2-D"
      }
    ],
    "retryHint": "Find what \\(20\\) is multiplied by to reach \\(100\\), then multiply \\(3\\) by that number too.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w2-A",
        "description": "Chose \\(\\frac{3}{100}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed the denominator \\(20\\) into \\(100\\) and left the numerator \\(3\\) as it was.",
        "remediation": "To keep the value, \\(20 × 5 = 100\\) means \\(3 × 5 = 15\\) as well."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w2-C",
        "description": "Chose \\(\\frac{83}{100}\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added \\(80\\) to both terms, \\(3 + 80 = 83\\) and \\(20 + 80 = 100\\).",
        "remediation": "Adding does not keep the value; multiplying both terms by \\(5\\) does, \\(3 × 5 = 15\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w2-D",
        "description": "Chose \\(\\frac{15}{20}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the numerator, \\(3 × 5 = 15\\), and kept the denominator \\(20\\).",
        "remediation": "The denominator must grow too, \\(20 × 5 = 100\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "₹ \\(96\\) is shared equally by \\(4\\) children. How much does each get?",
    "options": [
      {
        "text": "₹ \\(24\\)",
        "correct": true,
        "feedback": "Correct. Sharing equally is division, ₹ \\(96 ÷ 4 = 24\\), so each child gets ₹ \\(24\\)."
      },
      {
        "text": "₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\). Rounded ₹ \\(96\\) up to ₹ \\(100\\) before dividing, \\(100 ÷ 4 = 25\\); the amount to share is exactly ₹ \\(96\\), and \\(96 ÷ 4 = 24\\).",
        "misconceptionId": "G7-ROUND:w3-B"
      },
      {
        "text": "₹ \\(48\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(48\\). Halved ₹ \\(96\\) once and stopped, \\(96 ÷ 2 = 48\\), as if \\(4\\) children meant \\(2\\) groups; sharing among \\(4\\) needs halving twice, \\(48 ÷ 2 = 24\\).",
        "misconceptionId": "G7-HALFDOUBLE:w3-C"
      },
      {
        "text": "₹ \\(92\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(92\\). Subtracted the \\(4\\) children from the \\(96\\) rupees, \\(96 − 4 = 92\\); sharing is division, and \\(96 ÷ 4 = 24\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-D"
      }
    ],
    "retryHint": "Cut the amount into \\(4\\) equal groups and find how much one group holds.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w3-B",
        "description": "Chose ₹ \\(25\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded ₹ \\(96\\) up to ₹ \\(100\\) before dividing, \\(100 ÷ 4 = 25\\); the amount to share is exactly ₹ \\(96\\), and \\(96 ÷ 4 = 24\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-HALFDOUBLE:w3-C",
        "description": "Chose ₹ \\(48\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved ₹ \\(96\\) once and stopped, \\(96 ÷ 2 = 48\\), as if \\(4\\) children meant \\(2\\) groups; sharing among \\(4\\) needs halving twice, \\(48 ÷ 2 = 24\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w3-D",
        "description": "Chose ₹ \\(92\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the \\(4\\) children from the \\(96\\) rupees, \\(96 − 4 = 92\\); sharing is division, and \\(96 ÷ 4 = 24\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Find \\(35\\%\\) of \\(1800\\).",
    "options": [
      {
        "text": "\\(1170\\)",
        "correct": false,
        "feedback": "Chose \\(1170\\). Subtracted the \\(35\\%\\) from \\(1800\\) and gave what was left. The part left is \\(1800 − 630 = 1170\\); \\(35\\%\\) of \\(1800\\) is \\(630\\).",
        "misconceptionId": "G7-PERCENT:w4-A"
      },
      {
        "text": "\\(600\\)",
        "correct": false,
        "feedback": "Chose \\(600\\). Divided \\(1800\\) by \\(3\\), treating \\(35\\%\\) as one third. But \\(35\\%\\) is \\(35\\) out of \\(100\\), so \\(1800 × 35 ÷ 100 = 630\\).",
        "misconceptionId": "G7-PERCENT:w4-B"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Wrote \\(35\\%\\) as \\(0.035\\), moving the decimal point three places, so \\(1800 × 0.035 = 63\\). Two places give \\(0.35\\), and \\(1800 × 0.35 = 630\\).",
        "misconceptionId": "G7-PERCENT:w4-C"
      },
      {
        "text": "\\(630\\)",
        "correct": true,
        "feedback": "Correct. \\(35\\% = 0.35\\), so \\(1800 × 0.35 = 630\\), or \\(1800 ÷ 100 × 35 = 18 × 35 = 630\\)."
      }
    ],
    "retryHint": "Turn \\(35\\%\\) into a decimal, or find \\(1\\%\\) of the amount first; there is nothing to add or subtract yet.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w4-A",
        "description": "Chose \\(1170\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the \\(35\\%\\) from \\(1800\\) and gave what was left.",
        "remediation": "The part left is \\(1800 − 630 = 1170\\); \\(35\\%\\) of \\(1800\\) is \\(630\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-B",
        "description": "Chose \\(600\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(1800\\) by \\(3\\), treating \\(35\\%\\) as one third.",
        "remediation": "But \\(35\\%\\) is \\(35\\) out of \\(100\\), so \\(1800 × 35 ÷ 100 = 630\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-C",
        "description": "Chose \\(63\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(35\\%\\) as \\(0.035\\), moving the decimal point three places, so \\(1800 × 0.035 = 63\\).",
        "remediation": "Two places give \\(0.35\\), and \\(1800 × 0.35 = 630\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "\\(1\\) notebook costs ₹ \\(14\\). What do \\(9\\) notebooks cost?",
    "options": [
      {
        "text": "₹ \\(23\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(23\\). Added \\(14 + 9 = 23\\), joining the price and the number of notebooks. Nine notebooks cost nine times as much as one: \\(14 × 9 = 126\\).",
        "misconceptionId": "G7-WRONGOP:w5-A"
      },
      {
        "text": "₹ \\(126\\)",
        "correct": true,
        "feedback": "Correct. Nine notebooks cost nine times the price of one: \\(14 × 9 = 126\\)."
      },
      {
        "text": "₹ \\(96\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(96\\). Multiplied \\(9 × 4 = 36\\), wrote the \\(6\\) and forgot to carry the \\(3\\), so the tens column read \\(9\\) instead of \\(9 + 3 = 12\\). That gives \\(96\\), not \\(126\\).",
        "misconceptionId": "G7-CARRY:w5-C"
      },
      {
        "text": "₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(140\\). Multiplied \\(14 × 10 = 140\\), rounding \\(9\\) up to \\(10\\) and not taking one notebook back. That is the price of \\(10\\) notebooks, and \\(140 − 14 = 126\\) is the price of \\(9\\).",
        "misconceptionId": "G7-ROUND:w5-D"
      }
    ],
    "retryHint": "Say what one notebook costs and how many are bought; split \\(14\\) into \\(10\\) and \\(4\\) if that helps.",
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w5-A",
        "description": "Chose ₹ \\(23\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(14 + 9 = 23\\), joining the price and the number of notebooks.",
        "remediation": "Nine notebooks cost nine times as much as one: \\(14 × 9 = 126\\)."
      },
      {
        "misconceptionId": "G7-CARRY:w5-C",
        "description": "Chose ₹ \\(96\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(9 × 4 = 36\\), wrote the \\(6\\) and forgot to carry the \\(3\\), so the tens column read \\(9\\) instead of \\(9 + 3 = 12\\).",
        "remediation": "That gives \\(96\\), not \\(126\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w5-D",
        "description": "Chose ₹ \\(140\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(14 × 10 = 140\\), rounding \\(9\\) up to \\(10\\) and not taking one notebook back.",
        "remediation": "That is the price of \\(10\\) notebooks, and \\(140 − 14 = 126\\) is the price of \\(9\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Find \\(12\\%\\) of ₹ \\(2500\\).",
    "options": [
      {
        "text": "₹ \\(252\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(252\\). Found \\(10\\%\\) of \\(2500\\) as \\(250\\) and added \\(2\\) for the other \\(2\\%\\): \\(250 + 2 = 252\\). The other \\(2\\%\\) is \\(2 × 25 = 50\\), so \\(250 + 50 = 300\\).",
        "misconceptionId": "G7-PERCENT:w6-A"
      },
      {
        "text": "₹ \\(3000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3000\\). Multiplied \\(2500\\) by \\(12\\) and divided by \\(10\\) instead of \\(100\\): \\(2500 × 12 ÷ 10 = 3000\\). Dividing by \\(100\\) gives \\(2500 × 12 ÷ 100 = 300\\).",
        "misconceptionId": "G7-WRONGOP:w6-B"
      },
      {
        "text": "₹ \\(300\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) of \\(2500\\) is \\(2500 ÷ 100 = 25\\), and \\(12\\%\\) is \\(12 × 25 = 300\\)."
      },
      {
        "text": "₹ \\(37\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(37\\). Found \\(1\\%\\) as \\(2500 ÷ 100 = 25\\) and added \\(12\\) instead of multiplying by \\(12\\): \\(25 + 12 = 37\\). Twelve of those 25s make \\(12 × 25 = 300\\).",
        "misconceptionId": "G7-PERCENT:w6-D"
      }
    ],
    "retryHint": "Think of \\(10\\%\\) as one tenth of the amount and \\(1\\%\\) as one hundredth, then build up.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w6-A",
        "description": "Chose ₹ \\(252\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) of \\(2500\\) as \\(250\\) and added \\(2\\) for the other \\(2\\%\\): \\(250 + 2 = 252\\).",
        "remediation": "The other \\(2\\%\\) is \\(2 × 25 = 50\\), so \\(250 + 50 = 300\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w6-B",
        "description": "Chose ₹ \\(3000\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(2500\\) by \\(12\\) and divided by \\(10\\) instead of \\(100\\): \\(2500 × 12 ÷ 10 = 3000\\).",
        "remediation": "Dividing by \\(100\\) gives \\(2500 × 12 ÷ 100 = 300\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w6-D",
        "description": "Chose ₹ \\(37\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(1\\%\\) as \\(2500 ÷ 100 = 25\\) and added \\(12\\) instead of multiplying by \\(12\\): \\(25 + 12 = 37\\).",
        "remediation": "Twelve of those 25s make \\(12 × 25 = 300\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Divide both \\(42\\) and \\(56\\) by \\(14\\). What do you get?",
    "options": [
      {
        "text": "\\(28\\) and \\(42\\)",
        "correct": false,
        "feedback": "Chose \\(28\\) and \\(42\\). Subtracted \\(14\\) from each number (\\(42 − 14 = 28\\) and \\(56 − 14 = 42\\)) instead of dividing; dividing gives \\(42 ÷ 14 = 3\\) and \\(56 ÷ 14 = 4\\).",
        "misconceptionId": "G7-OPSWAP:w7-A"
      },
      {
        "text": "\\(6\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(8\\). Divided both numbers by \\(7\\), half of the divisor (\\(42 ÷ 7 = 6\\) and \\(56 ÷ 7 = 8\\)); dividing by \\(14\\) gives \\(42 ÷ 14 = 3\\) and \\(56 ÷ 14 = 4\\).",
        "misconceptionId": "G7-OTHER:w7-B"
      },
      {
        "text": "\\(3\\) and \\(56\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(56\\). Divided only the first number \\((42 ÷ 14 = 3)\\) and left \\(56\\) unchanged; the second number needs dividing too: \\(56 ÷ 14 = 4\\).",
        "misconceptionId": "G7-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × 3 = 42\\), so \\(42 ÷ 14 = 3\\), and \\(14 × 4 = 56\\), so \\(56 ÷ 14 = 4\\)."
      }
    ],
    "retryHint": "Work out \\(42 ÷ 14\\) and \\(56 ÷ 14\\) one at a time, checking each with a multiplication.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w7-A",
        "description": "Chose \\(28\\) and \\(42\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(14\\) from each number (\\(42 − 14 = 28\\) and \\(56 − 14 = 42\\)) instead of dividing; dividing gives \\(42 ÷ 14 = 3\\) and \\(56 ÷ 14 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-OTHER:w7-B",
        "description": "Chose \\(6\\) and \\(8\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided both numbers by \\(7\\), half of the divisor (\\(42 ÷ 7 = 6\\) and \\(56 ÷ 7 = 8\\)); dividing by \\(14\\) gives \\(42 ÷ 14 = 3\\) and \\(56 ÷ 14 = 4\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w7-C",
        "description": "Chose \\(3\\) and \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the first number \\((42 ÷ 14 = 3)\\) and left \\(56\\) unchanged; the second number needs dividing too: \\(56 ÷ 14 = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Find \\(\\frac{5}{9}\\) of \\(360\\).",
    "options": [
      {
        "text": "\\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(360 ÷ 9 = 40\\) is one ninth, and \\(40 × 5 = 200\\)."
      },
      {
        "text": "\\(160\\)",
        "correct": false,
        "feedback": "Chose \\(160\\). Found \\(\\frac{4}{9}\\) of \\(360\\), the part that is left over, since \\(360 ÷ 9 = 40\\) and \\(40 × 4 = 160\\). The question asks for \\(\\frac{5}{9}\\), so \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-RATIOPARTS:w8-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Divided \\(360\\) by \\(9\\) to get one ninth, \\(360 ÷ 9 = 40\\), and stopped there. Five ninths need five of those, \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-MULTISTEP:w8-C"
      },
      {
        "text": "\\(648\\)",
        "correct": false,
        "feedback": "Chose \\(648\\). Multiplied \\(360\\) by \\(\\frac{9}{5}\\) instead of \\(\\frac{5}{9}\\), \\(360 ÷ 5 = 72\\) and \\(72 × 9 = 648\\). A fraction below \\(1\\) gives less than \\(360\\); \\(360 ÷ 9 = 40\\) and \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Divide \\(360\\) by the denominator first, then multiply by the numerator.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:w8-B",
        "description": "Chose \\(160\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found \\(\\frac{4}{9}\\) of \\(360\\), the part that is left over, since \\(360 ÷ 9 = 40\\) and \\(40 × 4 = 160\\).",
        "remediation": "The question asks for \\(\\frac{5}{9}\\), so \\(40 × 5 = 200\\)."
      },
      {
        "misconceptionId": "G7-MULTISTEP:w8-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(360\\) by \\(9\\) to get one ninth, \\(360 ÷ 9 = 40\\), and stopped there.",
        "remediation": "Five ninths need five of those, \\(40 × 5 = 200\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-D",
        "description": "Chose \\(648\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(360\\) by \\(\\frac{9}{5}\\) instead of \\(\\frac{5}{9}\\), \\(360 ÷ 5 = 72\\) and \\(72 × 9 = 648\\).",
        "remediation": "A fraction below \\(1\\) gives less than \\(360\\); \\(360 ÷ 9 = 40\\) and \\(40 × 5 = 200\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Boys \\(14\\), girls \\(9\\). Write the ratio of boys to girls.",
    "options": [
      {
        "text": "\\(9 : 14\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 14\\). Wrote girls first, which gives the ratio of girls to boys, the opposite order to the question. Boys come first: \\(14 : 9\\).",
        "misconceptionId": "G7-RATIO:d1-A"
      },
      {
        "text": "\\(14 : 9\\)",
        "correct": true,
        "feedback": "Correct. The question names boys first and girls second, so write \\(14 : 9\\); \\(14\\) and \\(9\\) share no common factor, so it is already in simplest form."
      },
      {
        "text": "\\(14 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(14 : 5\\). Subtracted the two numbers \\((14 − 9 = 5)\\) and compared boys with the difference; the ratio of boys to girls uses \\(14\\) and \\(9\\): \\(14 : 9\\).",
        "misconceptionId": "G7-RATIO:d1-C"
      },
      {
        "text": "\\(14 : 23\\)",
        "correct": false,
        "feedback": "Chose \\(14 : 23\\). Added the two numbers \\((14 + 9 = 23)\\) and compared boys with the whole class; the ratio of boys to girls uses \\(14\\) and \\(9\\) themselves: \\(14 : 9\\).",
        "misconceptionId": "G7-RATIO:d1-D"
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d1-A",
        "description": "Chose \\(9 : 14\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Wrote girls first, which gives the ratio of girls to boys, the opposite order to the question.",
        "remediation": "Boys come first: \\(14 : 9\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d1-C",
        "description": "Chose \\(14 : 5\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted the two numbers \\((14 − 9 = 5)\\) and compared boys with the difference; the ratio of boys to girls uses \\(14\\) and \\(9\\): \\(14 : 9\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d1-D",
        "description": "Chose \\(14 : 23\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the two numbers \\((14 + 9 = 23)\\) and compared boys with the whole class; the ratio of boys to girls uses \\(14\\) and \\(9\\) themselves: \\(14 : 9\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Write \\(\\frac{7}{25}\\) as a percentage.",
    "options": [
      {
        "text": "\\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7\\%\\). Put a percent sign on the numerator, \\(7\\), and ignored the denominator \\(25\\). The fraction is \\(7\\) out of \\(25\\), and \\(7 ÷ 25 = 0.28\\), so \\(0.28 × 100 = 28\\).",
        "misconceptionId": "G7-PERCENT:d2-A"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Read the denominator \\(25\\) as \\(20\\) and scaled by \\(100 ÷ 20 = 5\\), so \\(7 × 5 = 35\\). The denominator is \\(25\\), and \\(100 ÷ 25 = 4\\), so \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-RATIO:d2-B"
      },
      {
        "text": "\\(2.8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2.8\\%\\). Moved the decimal point of \\(0.28\\) one place instead of two. \\(7 ÷ 25 = 0.28\\) and \\(0.28 × 100 = 28\\), so the percentage is \\(28\\%\\).",
        "misconceptionId": "G7-SHIFT10:d2-C"
      },
      {
        "text": "\\(28\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(100 ÷ 25 = 4\\), so \\(\\frac{7}{25} = \\frac{28}{100}\\), which is \\(28\\%\\)."
      }
    ],
    "backward": "Fractions, decimals and percentages with equivalent values, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d2-A",
        "description": "Chose \\(7\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Put a percent sign on the numerator, \\(7\\), and ignored the denominator \\(25\\).",
        "remediation": "The fraction is \\(7\\) out of \\(25\\), and \\(7 ÷ 25 = 0.28\\), so \\(0.28 × 100 = 28\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d2-B",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Read the denominator \\(25\\) as \\(20\\) and scaled by \\(100 ÷ 20 = 5\\), so \\(7 × 5 = 35\\).",
        "remediation": "The denominator is \\(25\\), and \\(100 ÷ 25 = 4\\), so \\(7 × 4 = 28\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d2-C",
        "description": "Chose \\(2.8\\%\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the decimal point of \\(0.28\\) one place instead of two.",
        "remediation": "\\(7 ÷ 25 = 0.28\\) and \\(0.28 × 100 = 28\\), so the percentage is \\(28\\%\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Share ₹ \\(84\\) in the ratio \\(4 : 3\\). What is the larger share?",
    "options": [
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Found one part, \\(84 ÷ 7 = 12\\), but gave the larger share only \\(3\\) parts, \\(3 × 12 = 36\\); the larger share is the term \\(4\\), so \\(4 × 12 = 48\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "₹ \\(63\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(63\\). Used \\(\\frac{3}{4}\\) of the amount as the larger share because \\(4 : 3\\) looked like a fraction, \\(84 ÷ 4 = 21\\) and \\(21 × 3 = 63\\); but sharing goes by parts, \\(4 + 3 = 7\\), one part is \\(84 ÷ 7 = 12\\) and the larger share is \\(4 × 12 = 48\\).",
        "misconceptionId": "G7-COMPARE:d3-B"
      },
      {
        "text": "₹ \\(48\\)",
        "correct": true,
        "feedback": "Correct. \\(4 + 3 = 7\\) parts, \\(84 ÷ 7 = 12\\) for one part, so the larger share is \\(4 × 12 = 48\\)."
      },
      {
        "text": "₹ \\(72\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(72\\). Took the smaller share to be a single part, \\(12\\), so the larger share seemed to be the rest, \\(84 − 12 = 72\\); the smaller share is \\(3\\) parts, \\(3 × 12 = 36\\), and the larger is \\(84 − 36 = 48\\).",
        "misconceptionId": "G7-COMPARE:d3-D"
      }
    ],
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found one part, \\(84 ÷ 7 = 12\\), but gave the larger share only \\(3\\) parts, \\(3 × 12 = 36\\); the larger share is the term \\(4\\), so \\(4 × 12 = 48\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-B",
        "description": "Chose ₹ \\(63\\)",
        "rootCause": "Values Not Actually Compared — Used \\(\\frac{3}{4}\\) of the amount as the larger share because \\(4 : 3\\) looked like a fraction, \\(84 ÷ 4 = 21\\) and \\(21 × 3 = 63\\); but sharing goes by parts, \\(4 + 3 = 7\\), one part is \\(84 ÷ 7 = 12\\) and the larger share is \\(4 × 12 = 48\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-D",
        "description": "Chose ₹ \\(72\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller share to be a single part, \\(12\\), so the larger share seemed to be the rest, \\(84 − 12 = 72\\); the smaller share is \\(3\\) parts, \\(3 × 12 = 36\\), and the larger is \\(84 − 36 = 48\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Increase \\(600\\) by \\(15\\%\\).",
    "options": [
      {
        "text": "\\(690\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of \\(600 = 600 × 0.15 = 90\\), so \\(600 + 90 = 690\\), or \\(600 × 1.15 = 690\\)."
      },
      {
        "text": "\\(615\\)",
        "correct": false,
        "feedback": "Chose \\(615\\). Added \\(15\\) itself to \\(600\\) instead of adding \\(15\\%\\) of \\(600\\). \\(15\\%\\) of \\(600\\) is \\(600 × 0.15 = 90\\), so the new amount is \\(600 + 90 = 690\\).",
        "misconceptionId": "G7-PERCENT:d4-B"
      },
      {
        "text": "\\(609\\)",
        "correct": false,
        "feedback": "Chose \\(609\\). Wrote \\(15\\%\\) as \\(0.015\\), moving the decimal point three places, so \\(600 × 0.015 = 9\\) and \\(600 + 9 = 609\\). Two places give \\(0.15\\): \\(600 × 0.15 = 90\\) and \\(600 + 90 = 690\\).",
        "misconceptionId": "G7-PERCENT:d4-C"
      },
      {
        "text": "\\(900\\)",
        "correct": false,
        "feedback": "Chose \\(900\\). Multiplied \\(600\\) by \\(1.5\\), reading \\(15\\%\\) as \\(1.5\\). But \\(15\\% = 0.15\\), so the multiplier is \\(1.15\\) and \\(600 × 1.15 = 690\\).",
        "misconceptionId": "G7-PERCENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers percentage increase and decrease; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d4-B",
        "description": "Chose \\(615\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(15\\) itself to \\(600\\) instead of adding \\(15\\%\\) of \\(600\\).",
        "remediation": "\\(15\\%\\) of \\(600\\) is \\(600 × 0.15 = 90\\), so the new amount is \\(600 + 90 = 690\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-C",
        "description": "Chose \\(609\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(15\\%\\) as \\(0.015\\), moving the decimal point three places, so \\(600 × 0.015 = 9\\) and \\(600 + 9 = 609\\).",
        "remediation": "Two places give \\(0.15\\): \\(600 × 0.15 = 90\\) and \\(600 + 90 = 690\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-D",
        "description": "Chose \\(900\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(600\\) by \\(1.5\\), reading \\(15\\%\\) as \\(1.5\\).",
        "remediation": "But \\(15\\% = 0.15\\), so the multiplier is \\(1.15\\) and \\(600 × 1.15 = 690\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "\\(6\\) pens cost ₹ \\(72\\). What do \\(11\\) pens cost?",
    "options": [
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Divided \\(72 ÷ 6 = 12\\) to find the price of one pen and stopped there. The question asks for \\(11\\) pens, so \\(12 × 11 = 132\\).",
        "misconceptionId": "G7-MULTISTEP:d5-A"
      },
      {
        "text": "₹ \\(77\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(77\\). Added \\(5\\) to \\(72\\) because \\(11\\) is \\(5\\) more pens than \\(6\\), giving \\(72 + 5 = 77\\). Each extra pen costs ₹ \\(12\\), not ₹ \\(1\\), so the \\(5\\) extra pens add \\(5 × 12 = 60\\) and \\(72 + 60 = 132\\).",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Split \\(11\\) into \\(10 + 1\\) and multiplied \\(12 × 10 = 120\\) for the \\(10\\), leaving out the last pen. That pen costs ₹ \\(12\\) more, so \\(120 + 12 = 132\\).",
        "misconceptionId": "G7-INCOMPLETE:d5-C"
      },
      {
        "text": "₹ \\(132\\)",
        "correct": true,
        "feedback": "Correct. One pen costs \\(72 ÷ 6 = 12\\), so \\(11\\) pens cost \\(12 × 11 = 132\\)."
      }
    ],
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:d5-A",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(72 ÷ 6 = 12\\) to find the price of one pen and stopped there.",
        "remediation": "The question asks for \\(11\\) pens, so \\(12 × 11 = 132\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose ₹ \\(77\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(5\\) to \\(72\\) because \\(11\\) is \\(5\\) more pens than \\(6\\), giving \\(72 + 5 = 77\\).",
        "remediation": "Each extra pen costs ₹ \\(12\\), not ₹ \\(1\\), so the \\(5\\) extra pens add \\(5 × 12 = 60\\) and \\(72 + 60 = 132\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d5-C",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Split \\(11\\) into \\(10 + 1\\) and multiplied \\(12 × 10 = 120\\) for the \\(10\\), leaving out the last pen.",
        "remediation": "That pen costs ₹ \\(12\\) more, so \\(120 + 12 = 132\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Cost price ₹ \\(1380\\), selling price ₹ \\(1620\\). Find the profit.",
    "options": [
      {
        "text": "₹ \\(340\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(340\\). Subtracted in columns but forgot to take \\(1\\) from the hundreds after borrowing for the tens: \\(12 − 8 = 4\\) and \\(6 − 3 = 3\\) give \\(340\\). After borrowing the hundreds are \\(5\\), so \\(5 − 3 = 2\\) and \\(1620 − 1380 = 240\\).",
        "misconceptionId": "G7-BORROW:d6-A"
      },
      {
        "text": "₹ \\(240\\)",
        "correct": true,
        "feedback": "Correct. Profit is selling price minus cost price: \\(1620 − 1380 = 240\\)."
      },
      {
        "text": "₹ \\(200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(200\\). Rounded both prices to the nearest hundred first, \\(1620\\) to \\(1600\\) and \\(1380\\) to \\(1400\\), so \\(1600 − 1400 = 200\\). The profit uses the exact prices: \\(1620 − 1380 = 240\\).",
        "misconceptionId": "G7-ROUND:d6-C"
      },
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). Subtracted the smaller digit from the larger in each column: \\(6 − 3 = 3\\) and \\(8 − 2 = 6\\) give \\(360\\). Borrowing properly gives \\(1620 − 1380 = 240\\).",
        "misconceptionId": "G7-BORROW:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BORROW:d6-A",
        "description": "Chose ₹ \\(340\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted in columns but forgot to take \\(1\\) from the hundreds after borrowing for the tens: \\(12 − 8 = 4\\) and \\(6 − 3 = 3\\) give \\(340\\).",
        "remediation": "After borrowing the hundreds are \\(5\\), so \\(5 − 3 = 2\\) and \\(1620 − 1380 = 240\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d6-C",
        "description": "Chose ₹ \\(200\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded both prices to the nearest hundred first, \\(1620\\) to \\(1600\\) and \\(1380\\) to \\(1400\\), so \\(1600 − 1400 = 200\\).",
        "remediation": "The profit uses the exact prices: \\(1620 − 1380 = 240\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d6-D",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column: \\(6 − 3 = 3\\) and \\(8 − 2 = 6\\) give \\(360\\).",
        "remediation": "Borrowing properly gives \\(1620 − 1380 = 240\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Write \\(30 : 42\\) in simplest form.",
    "options": [
      {
        "text": "\\(5 : 7\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) divides both terms: \\(30 ÷ 6 = 5\\) and \\(42 ÷ 6 = 7\\), and \\(5\\) and \\(7\\) share no common factor."
      },
      {
        "text": "\\(15 : 21\\)",
        "correct": false,
        "feedback": "Chose \\(15 : 21\\). Divided both terms by \\(2\\) (\\(30 ÷ 2 = 15\\) and \\(42 ÷ 2 = 21\\)) and stopped, but \\(15\\) and \\(21\\) still share the factor \\(3\\). Dividing by \\(6\\) gives \\(5 : 7\\).",
        "misconceptionId": "G7-RATIO:d7-B"
      },
      {
        "text": "\\(5 : 42\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 42\\). Divided only the first term by \\(6\\) \\((30 ÷ 6 = 5)\\) and left \\(42\\) unchanged, which changes the ratio. Both terms need dividing: \\(42 ÷ 6 = 7\\), giving \\(5 : 7\\).",
        "misconceptionId": "G7-RATIO:d7-C"
      },
      {
        "text": "\\(7 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 5\\). Divided both terms by \\(6\\) (\\(30 ÷ 6 = 5\\) and \\(42 ÷ 6 = 7\\)) but wrote the answer in the opposite order. The order stays as in the question: \\(5 : 7\\).",
        "misconceptionId": "G7-DECCOMPARE:d7-D"
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d7-B",
        "description": "Chose \\(15 : 21\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided both terms by \\(2\\) (\\(30 ÷ 2 = 15\\) and \\(42 ÷ 2 = 21\\)) and stopped, but \\(15\\) and \\(21\\) still share the factor \\(3\\).",
        "remediation": "Dividing by \\(6\\) gives \\(5 : 7\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d7-C",
        "description": "Chose \\(5 : 42\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the first term by \\(6\\) \\((30 ÷ 6 = 5)\\) and left \\(42\\) unchanged, which changes the ratio.",
        "remediation": "Both terms need dividing: \\(42 ÷ 6 = 7\\), giving \\(5 : 7\\)."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d7-D",
        "description": "Chose \\(7 : 5\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Divided both terms by \\(6\\) (\\(30 ÷ 6 = 5\\) and \\(42 ÷ 6 = 7\\)) but wrote the answer in the opposite order.",
        "remediation": "The order stays as in the question: \\(5 : 7\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Find \\(35\\%\\) of \\(840\\).",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Divided \\(840\\) by \\(35\\), \\(840 ÷ 35 = 24\\), instead of taking \\(35\\) hundredths of it. A percentage of \\(840\\) is \\(840 × 35 ÷ 100 = 294\\).",
        "misconceptionId": "G7-DECPLACE:d8-A"
      },
      {
        "text": "\\(257\\)",
        "correct": false,
        "feedback": "Chose \\(257\\). Found \\(30\\%\\) of \\(840\\), \\(840 × 30 ÷ 100 = 252\\), and then added \\(5\\) itself instead of \\(5\\%\\) of \\(840\\). That \\(5\\%\\) is \\(840 × 5 ÷ 100 = 42\\), and \\(252 + 42 = 294\\).",
        "misconceptionId": "G7-PERCENT:d8-B"
      },
      {
        "text": "\\(294\\)",
        "correct": true,
        "feedback": "Correct. \\(840 × 35 ÷ 100 = 294\\)."
      },
      {
        "text": "\\(2940\\)",
        "correct": false,
        "feedback": "Chose \\(2940\\). Read \\(35\\%\\) as \\(3.5\\) and multiplied, \\(840 × 3.5 = 2940\\). But \\(35\\%\\) is \\(0.35\\), and \\(840 × 0.35 = 294\\).",
        "misconceptionId": "G7-PERCENT:d8-D"
      }
    ],
    "backward": "Percentages of whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECPLACE:d8-A",
        "description": "Chose \\(24\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Divided \\(840\\) by \\(35\\), \\(840 ÷ 35 = 24\\), instead of taking \\(35\\) hundredths of it.",
        "remediation": "A percentage of \\(840\\) is \\(840 × 35 ÷ 100 = 294\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-B",
        "description": "Chose \\(257\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(30\\%\\) of \\(840\\), \\(840 × 30 ÷ 100 = 252\\), and then added \\(5\\) itself instead of \\(5\\%\\) of \\(840\\).",
        "remediation": "That \\(5\\%\\) is \\(840 × 5 ÷ 100 = 42\\), and \\(252 + 42 = 294\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-D",
        "description": "Chose \\(2940\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(35\\%\\) as \\(3.5\\) and multiplied, \\(840 × 3.5 = 2940\\).",
        "remediation": "But \\(35\\%\\) is \\(0.35\\), and \\(840 × 0.35 = 294\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Cut \\(72\\) m in the ratio \\(5 : 3\\). Find the shorter piece.",
    "options": [
      {
        "text": "\\(45\\) m",
        "correct": false,
        "feedback": "Chose \\(45\\) m. Gave the shorter piece the \\(5\\) parts of the larger term, \\(5 × 9 = 45\\), after finding one part \\(72 ÷ 8 = 9\\); the shorter piece has \\(3\\) parts, so \\(3 × 9 = 27\\).",
        "misconceptionId": "G7-DECCOMPARE:d9-A"
      },
      {
        "text": "\\(9\\) m",
        "correct": false,
        "feedback": "Chose \\(9\\) m. Stopped after dividing by the parts in all, \\(72 ÷ 8 = 9\\), and wrote \\(9\\) m; that is a single part, and the shorter piece is \\(3\\) parts, \\(3 × 9 = 27\\).",
        "misconceptionId": "G7-DECCOMPARE:d9-B"
      },
      {
        "text": "\\(27\\) m",
        "correct": true,
        "feedback": "Correct. \\(5 + 3 = 8\\) parts, \\(72 ÷ 8 = 9\\) m for one part, so the shorter piece is \\(3 × 9 = 27\\) m."
      },
      {
        "text": "\\(24\\) m",
        "correct": false,
        "feedback": "Chose \\(24\\) m. Shared the \\(72\\) m by \\(3\\) alone, \\(72 ÷ 3 = 24\\), as if the rope were cut into \\(3\\) parts; it is cut into \\(5 + 3 = 8\\) parts, so one part is \\(72 ÷ 8 = 9\\) m and \\(3 × 9 = 27\\).",
        "misconceptionId": "G7-RATIOPARTS:d9-D"
      }
    ],
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d9-A",
        "description": "Chose \\(45\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Gave the shorter piece the \\(5\\) parts of the larger term, \\(5 × 9 = 45\\), after finding one part \\(72 ÷ 8 = 9\\); the shorter piece has \\(3\\) parts, so \\(3 × 9 = 27\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d9-B",
        "description": "Chose \\(9\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Stopped after dividing by the parts in all, \\(72 ÷ 8 = 9\\), and wrote \\(9\\) m; that is a single part, and the shorter piece is \\(3\\) parts, \\(3 × 9 = 27\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d9-D",
        "description": "Chose \\(24\\) m",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Shared the \\(72\\) m by \\(3\\) alone, \\(72 ÷ 3 = 24\\), as if the rope were cut into \\(3\\) parts; it is cut into \\(5 + 3 = 8\\) parts, so one part is \\(72 ÷ 8 = 9\\) m and \\(3 × 9 = 27\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Decrease \\(800\\) by \\(20\\%\\).",
    "options": [
      {
        "text": "\\(512\\)",
        "correct": false,
        "feedback": "Chose \\(512\\). Took \\(20\\%\\) off \\(800\\) to get \\(640\\), then took \\(20\\%\\) off again: \\(640 × 0.8 = 512\\). The decrease is taken once: \\(800 − 160 = 640\\).",
        "misconceptionId": "G7-PERCENT:d10-A"
      },
      {
        "text": "\\(780\\)",
        "correct": false,
        "feedback": "Chose \\(780\\). Subtracted \\(20\\) itself from \\(800\\) instead of taking off \\(20\\%\\) of \\(800\\). \\(20\\%\\) of \\(800\\) is \\(800 × 0.2 = 160\\), so \\(800 − 160 = 640\\).",
        "misconceptionId": "G7-PERCENT:d10-B"
      },
      {
        "text": "\\(784\\)",
        "correct": false,
        "feedback": "Chose \\(784\\). Wrote \\(20\\%\\) as \\(0.02\\), moving the decimal point one place too far, so \\(800 × 0.02 = 16\\) and \\(800 − 16 = 784\\). \\(20\\%\\) is \\(0.2\\): \\(800 × 0.2 = 160\\) and \\(800 − 160 = 640\\).",
        "misconceptionId": "G7-PERCENT:d10-C"
      },
      {
        "text": "\\(640\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) of \\(800 = 800 × 0.2 = 160\\), so \\(800 − 160 = 640\\), or \\(800 × 0.8 = 640\\)."
      }
    ],
    "backward": "No Stage 7 source covers percentage increase and decrease; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d10-A",
        "description": "Chose \\(512\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off \\(800\\) to get \\(640\\), then took \\(20\\%\\) off again: \\(640 × 0.8 = 512\\).",
        "remediation": "The decrease is taken once: \\(800 − 160 = 640\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d10-B",
        "description": "Chose \\(780\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(20\\) itself from \\(800\\) instead of taking off \\(20\\%\\) of \\(800\\).",
        "remediation": "\\(20\\%\\) of \\(800\\) is \\(800 × 0.2 = 160\\), so \\(800 − 160 = 640\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d10-C",
        "description": "Chose \\(784\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(20\\%\\) as \\(0.02\\), moving the decimal point one place too far, so \\(800 × 0.02 = 16\\) and \\(800 − 16 = 784\\).",
        "remediation": "\\(20\\%\\) is \\(0.2\\): \\(800 × 0.2 = 160\\) and \\(800 − 160 = 640\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Bus: \\(105\\) km in \\(3\\) hours. How far in \\(5\\) hours?",
    "options": [
      {
        "text": "\\(35\\) km",
        "correct": false,
        "feedback": "Chose \\(35\\) km. Divided \\(105 ÷ 3 = 35\\) km for one hour and stopped before scaling up. Five hours is five times that: \\(35 × 5 = 175\\).",
        "misconceptionId": "G7-RATIO:d11-A"
      },
      {
        "text": "\\(175\\) km",
        "correct": true,
        "feedback": "Correct. In \\(1\\) hour it goes \\(105 ÷ 3 = 35\\) km, so in \\(5\\) hours it goes \\(35 × 5 = 175\\) km."
      },
      {
        "text": "\\(107\\) km",
        "correct": false,
        "feedback": "Chose \\(107\\) km. Added \\(2\\) to \\(105\\) because \\(5\\) hours is \\(2\\) more than \\(3\\) hours, giving \\(105 + 2 = 107\\). Each extra hour adds \\(35\\) km, so \\(2\\) more hours add \\(2 × 35 = 70\\) and \\(105 + 70 = 175\\).",
        "misconceptionId": "G7-WRONGOP:d11-C"
      },
      {
        "text": "\\(140\\) km",
        "correct": false,
        "feedback": "Chose \\(140\\) km. Added one hour's distance to the distance for \\(3\\) hours, \\(105 + 35 = 140\\). That is the distance for \\(4\\) hours; \\(5\\) hours need two more hours, \\(105 + 70 = 175\\).",
        "misconceptionId": "G7-UNITARY:d11-D"
      }
    ],
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d11-A",
        "description": "Chose \\(35\\) km",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(105 ÷ 3 = 35\\) km for one hour and stopped before scaling up.",
        "remediation": "Five hours is five times that: \\(35 × 5 = 175\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d11-C",
        "description": "Chose \\(107\\) km",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) to \\(105\\) because \\(5\\) hours is \\(2\\) more than \\(3\\) hours, giving \\(105 + 2 = 107\\).",
        "remediation": "Each extra hour adds \\(35\\) km, so \\(2\\) more hours add \\(2 × 35 = 70\\) and \\(105 + 70 = 175\\)."
      },
      {
        "misconceptionId": "G7-UNITARY:d11-D",
        "description": "Chose \\(140\\) km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added one hour's distance to the distance for \\(3\\) hours, \\(105 + 35 = 140\\).",
        "remediation": "That is the distance for \\(4\\) hours; \\(5\\) hours need two more hours, \\(105 + 70 = 175\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Marked price ₹ \\(4000\\), discount \\(8\\%\\). Find the discount.",
    "options": [
      {
        "text": "₹ \\(320\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) of \\(4000\\) is \\(4000 ÷ 100 = 40\\), and \\(8\\%\\) is \\(8 × 40 = 320\\)."
      },
      {
        "text": "₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(500\\). Divided the marked price by the percentage: \\(4000 ÷ 8 = 500\\). Taking \\(8\\%\\) means \\(8\\) hundredths of \\(4000\\), so \\(4000 × 8 ÷ 100 = 320\\).",
        "misconceptionId": "G7-PERCENT:d12-B"
      },
      {
        "text": "₹ \\(3680\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3680\\). Subtracted the discount from the marked price: \\(4000 − 320 = 3680\\). That is the price paid, and the discount itself is \\(4000 × 8 ÷ 100 = 320\\).",
        "misconceptionId": "G7-RATIOPARTS:d12-C"
      },
      {
        "text": "₹ \\(398\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(398\\). Found \\(10\\%\\) as \\(4000 ÷ 10 = 400\\) and took off \\(2\\) rupees for the extra \\(2\\%\\), but \\(2\\%\\) of \\(4000\\) is \\(80\\), not \\(2\\): \\(400 − 2 = 398\\). The right working is \\(400 − 80 = 320\\).",
        "misconceptionId": "G7-PERCENT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d12-B",
        "description": "Chose ₹ \\(500\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the marked price by the percentage: \\(4000 ÷ 8 = 500\\).",
        "remediation": "Taking \\(8\\%\\) means \\(8\\) hundredths of \\(4000\\), so \\(4000 × 8 ÷ 100 = 320\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d12-C",
        "description": "Chose ₹ \\(3680\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the discount from the marked price: \\(4000 − 320 = 3680\\).",
        "remediation": "That is the price paid, and the discount itself is \\(4000 × 8 ÷ 100 = 320\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d12-D",
        "description": "Chose ₹ \\(398\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) as \\(4000 ÷ 10 = 400\\) and took off \\(2\\) rupees for the extra \\(2\\%\\), but \\(2\\%\\) of \\(4000\\) is \\(80\\), not \\(2\\): \\(400 − 2 = 398\\).",
        "remediation": "The right working is \\(400 − 80 = 320\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "\\(8\\) red, \\(13\\) blue. Write the ratio of blue to red.",
    "options": [
      {
        "text": "\\(8 : 13\\)",
        "correct": false,
        "feedback": "Chose \\(8 : 13\\). Wrote the colours in the order they were listed, red first, but the question asks for blue to red, so blue comes first: \\(13 : 8\\).",
        "misconceptionId": "G7-RATIO:d13-A"
      },
      {
        "text": "\\(13 : 21\\)",
        "correct": false,
        "feedback": "Chose \\(13 : 21\\). Added the two numbers \\((8 + 13 = 21)\\) and compared blue with the total; blue to red uses \\(13\\) and \\(8\\) themselves: \\(13 : 8\\).",
        "misconceptionId": "G7-COMPARE:d13-B"
      },
      {
        "text": "\\(5 : 8\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 8\\). Subtracted the two numbers \\((13 − 8 = 5)\\) and compared the difference with red; blue to red uses \\(13\\) and \\(8\\): \\(13 : 8\\).",
        "misconceptionId": "G7-COMPARE:d13-C"
      },
      {
        "text": "\\(13 : 8\\)",
        "correct": true,
        "feedback": "Correct. Blue is named first and red second, so blue's \\(13\\) goes first and red's \\(8\\) goes second: \\(13 : 8\\), and \\(13\\) and \\(8\\) share no common factor."
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d13-A",
        "description": "Chose \\(8 : 13\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Wrote the colours in the order they were listed, red first, but the question asks for blue to red, so blue comes first: \\(13 : 8\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-COMPARE:d13-B",
        "description": "Chose \\(13 : 21\\)",
        "rootCause": "Values Not Actually Compared — Added the two numbers \\((8 + 13 = 21)\\) and compared blue with the total; blue to red uses \\(13\\) and \\(8\\) themselves: \\(13 : 8\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d13-C",
        "description": "Chose \\(5 : 8\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the two numbers \\((13 − 8 = 5)\\) and compared the difference with red; blue to red uses \\(13\\) and \\(8\\): \\(13 : 8\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Write \\(18\\%\\) as a fraction in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{18}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{18}{100}\\). Wrote \\(18\\%\\) as \\(18\\) hundredths and stopped, without dividing top and bottom by \\(2\\). Dividing both by \\(2\\) gives \\(\\frac{18}{100} = \\frac{9}{50}\\), which cannot be reduced further.",
        "misconceptionId": "G7-PERCENT:d14-A"
      },
      {
        "text": "\\(\\frac{9}{50}\\)",
        "correct": true,
        "feedback": "Correct. \\(18\\% = \\frac{18}{100}\\), and dividing top and bottom by \\(2\\) gives \\(\\frac{9}{50}\\)."
      },
      {
        "text": "\\(\\frac{18}{50}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{18}{50}\\). Divided only the denominator by \\(2\\), \\(100 ÷ 2 = 50\\), and left the numerator \\(18\\). Both terms must be divided: \\(18 ÷ 2 = 9\\) and \\(100 ÷ 2 = 50\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-C"
      },
      {
        "text": "\\(\\frac{9}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{5}\\). Put \\(18\\) over \\(10\\) instead of \\(100\\) and simplified, \\(18 ÷ 2 = 9\\) and \\(10 ÷ 2 = 5\\). A percentage is out of \\(100\\), so \\(\\frac{18}{100} = \\frac{9}{50}\\).",
        "misconceptionId": "G7-WRONGOP:d14-D"
      }
    ],
    "backward": "Fractions, decimals and percentages with equivalent values, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d14-A",
        "description": "Chose \\(\\frac{18}{100}\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(18\\%\\) as \\(18\\) hundredths and stopped, without dividing top and bottom by \\(2\\).",
        "remediation": "Dividing both by \\(2\\) gives \\(\\frac{18}{100} = \\frac{9}{50}\\), which cannot be reduced further."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-C",
        "description": "Chose \\(\\frac{18}{50}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the denominator by \\(2\\), \\(100 ÷ 2 = 50\\), and left the numerator \\(18\\).",
        "remediation": "Both terms must be divided: \\(18 ÷ 2 = 9\\) and \\(100 ÷ 2 = 50\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d14-D",
        "description": "Chose \\(\\frac{9}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Put \\(18\\) over \\(10\\) instead of \\(100\\) and simplified, \\(18 ÷ 2 = 9\\) and \\(10 ÷ 2 = 5\\).",
        "remediation": "A percentage is out of \\(100\\), so \\(\\frac{18}{100} = \\frac{9}{50}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Share ₹ \\(72\\) in \\(5 : 4\\). Give both shares, largest first.",
    "options": [
      {
        "text": "₹ \\(40\\); ₹ \\(32\\)",
        "correct": true,
        "feedback": "Correct. \\(5 + 4 = 9\\) parts, \\(72 ÷ 9 = 8\\) for one part, so the shares are \\(5 × 8 = 40\\) and \\(4 × 8 = 32\\)."
      },
      {
        "text": "₹ \\(32\\); ₹ \\(40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(32\\); ₹ \\(40\\). Matched the \\(4\\) parts to the first amount and the \\(5\\) parts to the second, so the order is reversed; one part is \\(72 ÷ 9 = 8\\), and the larger share \\(5 × 8 = 40\\) comes first.",
        "misconceptionId": "G7-DECCOMPARE:d15-B"
      },
      {
        "text": "₹ \\(36\\); ₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\); ₹ \\(36\\). Halved ₹ \\(72\\) and gave each person that amount, \\(72 ÷ 2 = 36\\), ignoring that \\(5\\) and \\(4\\) differ; the shares are \\(5 × 8 = 40\\) and \\(4 × 8 = 32\\) after \\(72 ÷ 9 = 8\\).",
        "misconceptionId": "G7-HALFDOUBLE:d15-C"
      },
      {
        "text": "₹ \\(18\\); ₹ \\(14.40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(18\\); ₹ \\(14.40\\). Divided ₹ \\(72\\) by each term in turn, \\(72 ÷ 4 = 18\\) and \\(72 ÷ 5 = 14.4\\), as if each term were the whole; the whole is \\(5 + 4 = 9\\) parts, \\(72 ÷ 9 = 8\\), and the shares are \\(5 × 8 = 40\\) and \\(4 × 8 = 32\\).",
        "misconceptionId": "G7-RATIOPARTS:d15-D"
      }
    ],
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d15-B",
        "description": "Chose ₹ \\(32\\); ₹ \\(40\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Matched the \\(4\\) parts to the first amount and the \\(5\\) parts to the second, so the order is reversed; one part is \\(72 ÷ 9 = 8\\), and the larger share \\(5 × 8 = 40\\) comes first.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-HALFDOUBLE:d15-C",
        "description": "Chose ₹ \\(36\\); ₹ \\(36\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved ₹ \\(72\\) and gave each person that amount, \\(72 ÷ 2 = 36\\), ignoring that \\(5\\) and \\(4\\) differ; the shares are \\(5 × 8 = 40\\) and \\(4 × 8 = 32\\) after \\(72 ÷ 9 = 8\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d15-D",
        "description": "Chose ₹ \\(18\\); ₹ \\(14.40\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided ₹ \\(72\\) by each term in turn, \\(72 ÷ 4 = 18\\) and \\(72 ÷ 5 = 14.4\\), as if each term were the whole; the whole is \\(5 + 4 = 9\\) parts, \\(72 ÷ 9 = 8\\), and the shares are \\(5 × 8 = 40\\) and \\(4 × 8 = 32\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Find the multiplier for +\\(17\\%\\).",
    "options": [
      {
        "text": "\\(1.7\\)",
        "correct": false,
        "feedback": "Chose \\(1.7\\). Moved the decimal point of \\(17\\) one place, giving \\(1.7\\), instead of two places, giving \\(0.17\\). Then the original \\(1\\) is kept: \\(1 + 0.17 = 1.17\\).",
        "misconceptionId": "G7-SHIFT10:d16-A"
      },
      {
        "text": "\\(117\\)",
        "correct": false,
        "feedback": "Chose \\(117\\). Added \\(17\\) to \\(100\\) to get \\(117\\) and did not divide by \\(100\\). \\(117\\%\\) is \\(117 ÷ 100 = 1.17\\).",
        "misconceptionId": "G7-PERCENT:d16-B"
      },
      {
        "text": "\\(1.17\\)",
        "correct": true,
        "feedback": "Correct. \\(17\\% = 0.17\\) and the original \\(1\\) stays, so the multiplier is \\(1 + 0.17 = 1.17\\)."
      },
      {
        "text": "\\(0.17\\)",
        "correct": false,
        "feedback": "Chose \\(0.17\\). Changed \\(17\\%\\) to \\(0.17\\) and stopped, leaving out the \\(1\\) that stands for the original amount. An increase keeps the whole amount and adds \\(0.17\\): \\(1 + 0.17 = 1.17\\).",
        "misconceptionId": "G7-PERCENT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers the multiplier for a percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d16-A",
        "description": "Chose \\(1.7\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the decimal point of \\(17\\) one place, giving \\(1.7\\), instead of two places, giving \\(0.17\\).",
        "remediation": "Then the original \\(1\\) is kept: \\(1 + 0.17 = 1.17\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d16-B",
        "description": "Chose \\(117\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(17\\) to \\(100\\) to get \\(117\\) and did not divide by \\(100\\).",
        "remediation": "\\(117\\%\\) is \\(117 ÷ 100 = 1.17\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d16-D",
        "description": "Chose \\(0.17\\)",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(17\\%\\) to \\(0.17\\) and stopped, leaving out the \\(1\\) that stands for the original amount.",
        "remediation": "An increase keeps the whole amount and adds \\(0.17\\): \\(1 + 0.17 = 1.17\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "\\(8\\) notebooks cost ₹ \\(96\\). What do \\(15\\) notebooks cost?",
    "options": [
      {
        "text": "₹ \\(192\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(192\\). Doubled \\(96\\) to get \\(96 × 2 = 192\\), treating \\(15\\) notebooks as \\(16\\), which is double the \\(8\\). That is the price of \\(16\\) notebooks; \\(15\\) cost \\(12 × 15 = 180\\).",
        "misconceptionId": "G7-HALFDOUBLE:d17-A"
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Multiplied the two counts, \\(8 × 15 = 120\\), and never used the price of ₹ \\(96\\). One notebook costs \\(96 ÷ 8 = 12\\), and \\(12 × 15 = 180\\).",
        "misconceptionId": "G7-RATIOPARTS:d17-B"
      },
      {
        "text": "₹ \\(103\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(103\\). Added \\(7\\) to \\(96\\) because \\(15\\) is \\(7\\) more than \\(8\\), giving \\(96 + 7 = 103\\). The \\(7\\) extra notebooks cost \\(7 × 12 = 84\\), and \\(96 + 84 = 180\\).",
        "misconceptionId": "G7-OTHER:d17-C"
      },
      {
        "text": "₹ \\(180\\)",
        "correct": true,
        "feedback": "Correct. One notebook costs \\(96 ÷ 8 = 12\\), so \\(15\\) notebooks cost \\(12 × 15 = 180\\)."
      }
    ],
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-HALFDOUBLE:d17-A",
        "description": "Chose ₹ \\(192\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(96\\) to get \\(96 × 2 = 192\\), treating \\(15\\) notebooks as \\(16\\), which is double the \\(8\\).",
        "remediation": "That is the price of \\(16\\) notebooks; \\(15\\) cost \\(12 × 15 = 180\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d17-B",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the two counts, \\(8 × 15 = 120\\), and never used the price of ₹ \\(96\\).",
        "remediation": "One notebook costs \\(96 ÷ 8 = 12\\), and \\(12 × 15 = 180\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d17-C",
        "description": "Chose ₹ \\(103\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(7\\) to \\(96\\) because \\(15\\) is \\(7\\) more than \\(8\\), giving \\(96 + 7 = 103\\).",
        "remediation": "The \\(7\\) extra notebooks cost \\(7 × 12 = 84\\), and \\(96 + 84 = 180\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Simple interest on ₹ \\(5000\\) at \\(6\\%\\) a year for \\(2\\) years?",
    "options": [
      {
        "text": "₹ \\(300\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(300\\). Found the interest for one year only: \\(5000 × 6 ÷ 100 = 300\\). The question asks for \\(2\\) years, so \\(300 × 2 = 600\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-A"
      },
      {
        "text": "₹ \\(5600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5600\\). Added the principal to the interest: \\(5000 + 600 = 5600\\). That is the amount, and the interest alone is \\(5000 × 6 × 2 ÷ 100 = 600\\).",
        "misconceptionId": "G7-PCTCHANGE:d18-B"
      },
      {
        "text": "₹ \\(600\\)",
        "correct": true,
        "feedback": "Correct. One year gives \\(5000 × 6 ÷ 100 = 300\\), and \\(2\\) years give \\(300 × 2 = 600\\)."
      },
      {
        "text": "₹ \\(618\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(618\\). Added the first year's interest to the principal and charged year \\(2\\) on \\(5300\\): \\(300 + 5300 × 6 ÷ 100 = 300 + 318 = 618\\). Simple interest is always on the original \\(5000\\), so each year adds \\(300\\).",
        "misconceptionId": "G7-PCTCHANGE:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d18-A",
        "description": "Chose ₹ \\(300\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the interest for one year only: \\(5000 × 6 ÷ 100 = 300\\).",
        "remediation": "The question asks for \\(2\\) years, so \\(300 × 2 = 600\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d18-B",
        "description": "Chose ₹ \\(5600\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added the principal to the interest: \\(5000 + 600 = 5600\\).",
        "remediation": "That is the amount, and the interest alone is \\(5000 × 6 × 2 ÷ 100 = 600\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d18-D",
        "description": "Chose ₹ \\(618\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added the first year's interest to the principal and charged year \\(2\\) on \\(5300\\): \\(300 + 5300 × 6 ÷ 100 = 300 + 318 = 618\\).",
        "remediation": "Simple interest is always on the original \\(5000\\), so each year adds \\(300\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Write \\(24 : 35\\) in simplest form.",
    "options": [
      {
        "text": "\\(8 : 35\\)",
        "correct": false,
        "feedback": "Chose \\(8 : 35\\). Divided only the first term by \\(3\\) \\((24 ÷ 3 = 8)\\) and left \\(35\\) unchanged, which changes the ratio. \\(3\\) does not divide \\(35\\), so the ratio stays \\(24 : 35\\).",
        "misconceptionId": "G7-RATIO:d19-A"
      },
      {
        "text": "\\(24 : 35\\)",
        "correct": true,
        "feedback": "Correct. \\(24 = 2 × 2 × 2 × 3\\) and \\(35 = 5 × 7\\) have no prime factor in common, so \\(24 : 35\\) cannot be simplified."
      },
      {
        "text": "\\(13 : 24\\)",
        "correct": false,
        "feedback": "Chose \\(13 : 24\\). Subtracted the difference \\(35 − 24 = 11\\) from both terms (\\(24 − 11 = 13\\) and \\(35 − 11 = 24\\)), but subtracting changes the ratio. No number above \\(1\\) divides both terms, so it stays \\(24 : 35\\).",
        "misconceptionId": "G7-RATIO:d19-C"
      },
      {
        "text": "\\(8 : 11\\)",
        "correct": false,
        "feedback": "Chose \\(8 : 11\\). Divided both terms by \\(3\\) and dropped the remainder (\\(24 ÷ 3 = 8\\), and \\(35 ÷ 3\\) is \\(11\\) remainder \\(2\\)), but \\(3\\) does not divide \\(35\\) exactly, so the ratio stays \\(24 : 35\\).",
        "misconceptionId": "G7-RATIO:d19-D"
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d19-A",
        "description": "Chose \\(8 : 35\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the first term by \\(3\\) \\((24 ÷ 3 = 8)\\) and left \\(35\\) unchanged, which changes the ratio.",
        "remediation": "\\(3\\) does not divide \\(35\\), so the ratio stays \\(24 : 35\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d19-C",
        "description": "Chose \\(13 : 24\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted the difference \\(35 − 24 = 11\\) from both terms (\\(24 − 11 = 13\\) and \\(35 − 11 = 24\\)), but subtracting changes the ratio.",
        "remediation": "No number above \\(1\\) divides both terms, so it stays \\(24 : 35\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d19-D",
        "description": "Chose \\(8 : 11\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided both terms by \\(3\\) and dropped the remainder (\\(24 ÷ 3 = 8\\), and \\(35 ÷ 3\\) is \\(11\\) remainder \\(2\\)), but \\(3\\) does not divide \\(35\\) exactly, so the ratio stays \\(24 : 35\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Find \\(48\\%\\) of \\(600\\).",
    "options": [
      {
        "text": "\\(288\\)",
        "correct": true,
        "feedback": "Correct. \\(600 × 48 ÷ 100 = 288\\)."
      },
      {
        "text": "\\(12.5\\)",
        "correct": false,
        "feedback": "Chose \\(12.5\\). Treated \\(48\\%\\) as a divisor and worked \\(600 ÷ 48 = 12.5\\), which shrinks \\(600\\) instead of taking \\(48\\) parts in every \\(100\\). The right working is \\(600 × 48 ÷ 100 = 288\\).",
        "misconceptionId": "G7-PERCENT:d20-B"
      },
      {
        "text": "\\(312\\)",
        "correct": false,
        "feedback": "Chose \\(312\\). Found \\(52\\%\\) of \\(600\\), the part left over, since \\(100\\% − 48\\% = 52\\%\\) and \\(600 × 52 ÷ 100 = 312\\). The question asks for \\(48\\%\\), and \\(600 × 48 ÷ 100 = 288\\).",
        "misconceptionId": "G7-PERCENT:d20-C"
      },
      {
        "text": "\\(2880\\)",
        "correct": false,
        "feedback": "Chose \\(2880\\). Turned \\(48\\%\\) into \\(4.8\\) and multiplied, \\(600 × 4.8 = 2880\\), which is more than \\(600\\) itself. But \\(48\\%\\) is \\(0.48\\), and \\(600 × 0.48 = 288\\).",
        "misconceptionId": "G7-PERCENT:d20-D"
      }
    ],
    "backward": "Percentages of whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d20-B",
        "description": "Chose \\(12.5\\)",
        "rootCause": "Percentage Read as a Plain Number — Treated \\(48\\%\\) as a divisor and worked \\(600 ÷ 48 = 12.5\\), which shrinks \\(600\\) instead of taking \\(48\\) parts in every \\(100\\).",
        "remediation": "The right working is \\(600 × 48 ÷ 100 = 288\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-C",
        "description": "Chose \\(312\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(52\\%\\) of \\(600\\), the part left over, since \\(100\\% − 48\\% = 52\\%\\) and \\(600 × 52 ÷ 100 = 312\\).",
        "remediation": "The question asks for \\(48\\%\\), and \\(600 × 48 ÷ 100 = 288\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-D",
        "description": "Chose \\(2880\\)",
        "rootCause": "Percentage Read as a Plain Number — Turned \\(48\\%\\) into \\(4.8\\) and multiplied, \\(600 × 4.8 = 2880\\), which is more than \\(600\\) itself.",
        "remediation": "But \\(48\\%\\) is \\(0.48\\), and \\(600 × 0.48 = 288\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "First share \\(21\\) in the ratio \\(3 : 4\\). Find the whole.",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Found one part, \\(21 ÷ 3 = 7\\), and multiplied by \\(4\\), \\(4 × 7 = 28\\), which is only the second share; the whole is both shares, \\(21 + 28 = 49\\).",
        "misconceptionId": "G7-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Doubled the first share, \\(21 + 21 = 42\\), as if both shares were equal; the ratio \\(3 : 4\\) gives the second share more, \\(4 × 7 = 28\\), so the whole is \\(21 + 28 = 49\\).",
        "misconceptionId": "G7-RATIO:d21-B"
      },
      {
        "text": "\\(49\\)",
        "correct": true,
        "feedback": "Correct. \\(21 ÷ 3 = 7\\) for one part, and \\(3 + 4 = 7\\) parts in all, so the whole is \\(7 × 7 = 49\\)."
      },
      {
        "text": "\\(147\\)",
        "correct": false,
        "feedback": "Chose \\(147\\). Multiplied the first share by the \\(7\\) parts in all, \\(21 × 7 = 147\\); the \\(21\\) is only \\(3\\) of those parts, so one part is \\(21 ÷ 3 = 7\\) and the whole is \\(7 × 7 = 49\\).",
        "misconceptionId": "G7-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d21-A",
        "description": "Chose \\(28\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found one part, \\(21 ÷ 3 = 7\\), and multiplied by \\(4\\), \\(4 × 7 = 28\\), which is only the second share; the whole is both shares, \\(21 + 28 = 49\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIO:d21-B",
        "description": "Chose \\(42\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Doubled the first share, \\(21 + 21 = 42\\), as if both shares were equal; the ratio \\(3 : 4\\) gives the second share more, \\(4 × 7 = 28\\), so the whole is \\(21 + 28 = 49\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d21-D",
        "description": "Chose \\(147\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the first share by the \\(7\\) parts in all, \\(21 × 7 = 147\\); the \\(21\\) is only \\(3\\) of those parts, so one part is \\(21 ÷ 3 = 7\\) and the whole is \\(7 × 7 = 49\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Find the percentage change from \\(200\\) to \\(230\\).",
    "options": [
      {
        "text": "\\(13\\%\\)",
        "correct": false,
        "feedback": "Chose \\(13\\%\\). Divided the change by the new value: \\(30 ÷ 230\\) is about \\(0.13\\). The change is divided by the original \\(200\\): \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:d22-A"
      },
      {
        "text": "\\(87\\%\\)",
        "correct": false,
        "feedback": "Chose \\(87\\%\\). Divided the old value by the new, \\(200 ÷ 230\\), which is about \\(0.87\\), and read that as the change. That is \\(200\\) as a fraction of \\(230\\), not the change; the change is \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:d22-B"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Subtracted \\(230 − 200 = 30\\) and wrote the \\(30\\) as a percentage without dividing by \\(200\\). The change is compared with the original: \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\).",
        "misconceptionId": "G7-PERCENT:d22-C"
      },
      {
        "text": "\\(15\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(230 − 200 = 30\\) and \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\)."
      }
    ],
    "backward": "No Stage 7 source covers percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PCTCHANGE:d22-A",
        "description": "Chose \\(13\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the change by the new value: \\(30 ÷ 230\\) is about \\(0.13\\).",
        "remediation": "The change is divided by the original \\(200\\): \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d22-B",
        "description": "Chose \\(87\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the old value by the new, \\(200 ÷ 230\\), which is about \\(0.87\\), and read that as the change.",
        "remediation": "That is \\(200\\) as a fraction of \\(230\\), not the change; the change is \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d22-C",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(230 − 200 = 30\\) and wrote the \\(30\\) as a percentage without dividing by \\(200\\).",
        "remediation": "The change is compared with the original: \\(30 ÷ 200 = 0.15\\), which is \\(15\\%\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Hours \\(4\\); \\(6\\); \\(9\\) have pay ₹ \\(60\\); ₹ \\(90\\); ☐, in direct proportion.",
    "options": [
      {
        "text": "₹ \\(135\\)",
        "correct": true,
        "feedback": "Correct. Pay for \\(1\\) hour is \\(60 ÷ 4 = 15\\), so \\(9\\) hours pay \\(15 × 9 = 135\\); the check \\(90 ÷ 6 = 15\\) agrees."
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Repeated the last rise in pay, \\(90 − 60 = 30\\), giving \\(90 + 30 = 120\\). That rise was for \\(2\\) hours; the next step is \\(3\\) hours, which adds \\(3 × 15 = 45\\), so \\(90 + 45 = 135\\).",
        "misconceptionId": "G7-WRONGOP:d23-B"
      },
      {
        "text": "₹ \\(810\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(810\\). Multiplied \\(90 × 9 = 810\\), the pay for \\(6\\) hours times \\(9\\), without dividing by the \\(6\\) hours. Dividing first, \\(90 ÷ 6 = 15\\), and \\(15 × 9 = 135\\).",
        "misconceptionId": "G7-INCOMPLETE:d23-C"
      },
      {
        "text": "₹ \\(93\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(93\\). Added \\(3\\) to \\(90\\) because \\(9\\) hours is \\(3\\) more than \\(6\\), giving \\(90 + 3 = 93\\). Each hour is paid ₹ \\(15\\), so \\(3\\) more hours add \\(3 × 15 = 45\\) and \\(90 + 45 = 135\\).",
        "misconceptionId": "G7-OTHER:d23-D"
      }
    ],
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d23-B",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Wrong Operation Substituted — Repeated the last rise in pay, \\(90 − 60 = 30\\), giving \\(90 + 30 = 120\\).",
        "remediation": "That rise was for \\(2\\) hours; the next step is \\(3\\) hours, which adds \\(3 × 15 = 45\\), so \\(90 + 45 = 135\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-C",
        "description": "Chose ₹ \\(810\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(90 × 9 = 810\\), the pay for \\(6\\) hours times \\(9\\), without dividing by the \\(6\\) hours.",
        "remediation": "Dividing first, \\(90 ÷ 6 = 15\\), and \\(15 × 9 = 135\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d23-D",
        "description": "Chose ₹ \\(93\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(3\\) to \\(90\\) because \\(9\\) hours is \\(3\\) more than \\(6\\), giving \\(90 + 3 = 93\\).",
        "remediation": "Each hour is paid ₹ \\(15\\), so \\(3\\) more hours add \\(3 × 15 = 45\\) and \\(90 + 45 = 135\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Cost price ₹ \\(800\\), selling price ₹ \\(704\\). Find the loss percentage.",
    "options": [
      {
        "text": "\\(88\\%\\)",
        "correct": false,
        "feedback": "Chose \\(88\\%\\). Divided the selling price by the cost price: \\(704 ÷ 800 × 100 = 88\\). That is the price as a percentage of the cost, and the loss is \\(100 − 88 = 12\\).",
        "misconceptionId": "G7-PCTCHANGE:d24-A"
      },
      {
        "text": "\\(12\\%\\)",
        "correct": true,
        "feedback": "Correct. The loss is \\(800 − 704 = 96\\), and \\(96 ÷ 800 × 100 = 12\\), so the loss is \\(12\\%\\) of the cost price."
      },
      {
        "text": "\\(96\\%\\)",
        "correct": false,
        "feedback": "Chose \\(96\\%\\). Wrote the loss in rupees as a percentage: \\(800 − 704 = 96\\). A percentage compares the loss with the cost: \\(96 ÷ 800 × 100 = 12\\).",
        "misconceptionId": "G7-PERCENT:d24-C"
      },
      {
        "text": "\\(13\\%\\)",
        "correct": false,
        "feedback": "Chose \\(13\\%\\). Subtracted \\(704\\) from \\(800\\) by taking the smaller digit from the larger in each column: \\(8 − 7 = 1\\) and \\(4 − 0 = 4\\) give \\(104\\), and \\(104 ÷ 800 × 100 = 13\\). The loss is \\(800 − 704 = 96\\), so \\(96 ÷ 800 × 100 = 12\\).",
        "misconceptionId": "G7-BORROW:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PCTCHANGE:d24-A",
        "description": "Chose \\(88\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the selling price by the cost price: \\(704 ÷ 800 × 100 = 88\\).",
        "remediation": "That is the price as a percentage of the cost, and the loss is \\(100 − 88 = 12\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d24-C",
        "description": "Chose \\(96\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the loss in rupees as a percentage: \\(800 − 704 = 96\\).",
        "remediation": "A percentage compares the loss with the cost: \\(96 ÷ 800 × 100 = 12\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d24-D",
        "description": "Chose \\(13\\%\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(704\\) from \\(800\\) by taking the smaller digit from the larger in each column: \\(8 − 7 = 1\\) and \\(4 − 0 = 4\\) give \\(104\\), and \\(104 ÷ 800 × 100 = 13\\).",
        "remediation": "The loss is \\(800 − 704 = 96\\), so \\(96 ÷ 800 × 100 = 12\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Write the ratio of \\(32\\) boys to \\(45\\) girls in simplest form.",
    "options": [
      {
        "text": "\\(45 : 32\\)",
        "correct": false,
        "feedback": "Chose \\(45 : 32\\). Wrote girls first, which gives the ratio of girls to boys; the question names boys first: \\(32 : 45\\).",
        "misconceptionId": "G7-RATIO:r1-A"
      },
      {
        "text": "\\(13 : 45\\)",
        "correct": false,
        "feedback": "Chose \\(13 : 45\\). Subtracted \\(45 − 32 = 13\\) and used it in place of the boys' \\(32\\); the ratio keeps both original numbers: \\(32 : 45\\), which cannot be simplified.",
        "misconceptionId": "G7-RATIO:r1-B"
      },
      {
        "text": "\\(16 : 45\\)",
        "correct": false,
        "feedback": "Chose \\(16 : 45\\). Divided only the first term by \\(2\\) \\((32 ÷ 2 = 16)\\) and left \\(45\\) unchanged; \\(45\\) is odd, so \\(2\\) does not divide both terms and the ratio stays \\(32 : 45\\).",
        "misconceptionId": "G7-RATIO:r1-C"
      },
      {
        "text": "\\(32 : 45\\)",
        "correct": true,
        "feedback": "Correct. \\(32 = 2 × 2 × 2 × 2 × 2\\) and \\(45 = 3 × 3 × 5\\) have no prime factor in common, so \\(32 : 45\\) is already in simplest form."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising a ratio already in simplest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r1-A",
        "description": "Chose \\(45 : 32\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Wrote girls first, which gives the ratio of girls to boys; the question names boys first: \\(32 : 45\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:r1-B",
        "description": "Chose \\(13 : 45\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(45 − 32 = 13\\) and used it in place of the boys' \\(32\\); the ratio keeps both original numbers: \\(32 : 45\\), which cannot be simplified.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:r1-C",
        "description": "Chose \\(16 : 45\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the first term by \\(2\\) \\((32 ÷ 2 = 16)\\) and left \\(45\\) unchanged; \\(45\\) is odd, so \\(2\\) does not divide both terms and the ratio stays \\(32 : 45\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A \\(700\\) ml jug is \\(56\\%\\) full. How many ml?",
    "options": [
      {
        "text": "\\(308\\) ml",
        "correct": false,
        "feedback": "Chose \\(308\\) ml. Worked out the empty part, since \\(100\\% − 56\\% = 44\\%\\) and \\(700 × 44 ÷ 100 = 308\\). The jug is \\(56\\%\\) full, so \\(700 × 56 ÷ 100 = 392\\).",
        "misconceptionId": "G7-PERCENT:r2-A"
      },
      {
        "text": "\\(392\\) ml",
        "correct": true,
        "feedback": "Correct. \\(700 × 56 ÷ 100 = 392\\), so \\(392\\) ml."
      },
      {
        "text": "\\(356\\) ml",
        "correct": false,
        "feedback": "Chose \\(356\\) ml. Took half of \\(700\\) for \\(50\\%\\), which is \\(350\\), then added a bare \\(6\\) in place of \\(6\\%\\) of \\(700\\). That \\(6\\%\\) is \\(700 × 6 ÷ 100 = 42\\), and \\(350 + 42 = 392\\).",
        "misconceptionId": "G7-PERCENT:r2-C"
      },
      {
        "text": "\\(39.2\\) ml",
        "correct": false,
        "feedback": "Chose \\(39.2\\) ml. Used \\(0.056\\) for \\(56\\%\\) and multiplied, \\(700 × 0.056 = 39.2\\). The decimal for \\(56\\%\\) is \\(0.56\\), and \\(700 × 0.56 = 392\\).",
        "misconceptionId": "G7-PERCENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a percentage of a quantity.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r2-A",
        "description": "Chose \\(308\\) ml",
        "rootCause": "Percentage Read as a Plain Number — Worked out the empty part, since \\(100\\% − 56\\% = 44\\%\\) and \\(700 × 44 ÷ 100 = 308\\).",
        "remediation": "The jug is \\(56\\%\\) full, so \\(700 × 56 ÷ 100 = 392\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-C",
        "description": "Chose \\(356\\) ml",
        "rootCause": "Percentage Read as a Plain Number — Took half of \\(700\\) for \\(50\\%\\), which is \\(350\\), then added a bare \\(6\\) in place of \\(6\\%\\) of \\(700\\).",
        "remediation": "That \\(6\\%\\) is \\(700 × 6 ÷ 100 = 42\\), and \\(350 + 42 = 392\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-D",
        "description": "Chose \\(39.2\\) ml",
        "rootCause": "Percentage Read as a Plain Number — Used \\(0.056\\) for \\(56\\%\\) and multiplied, \\(700 × 0.056 = 39.2\\).",
        "remediation": "The decimal for \\(56\\%\\) is \\(0.56\\), and \\(700 × 0.56 = 392\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Pieces \\(2 : 5\\); the shorter is \\(18\\) cm. Find the total length.",
    "options": [
      {
        "text": "\\(63\\) cm",
        "correct": true,
        "feedback": "Correct. \\(18 ÷ 2 = 9\\) cm for one part, and \\(2 + 5 = 7\\) parts in all, so the total is \\(7 × 9 = 63\\) cm."
      },
      {
        "text": "\\(45\\) cm",
        "correct": false,
        "feedback": "Chose \\(45\\) cm. Found one part, \\(18 ÷ 2 = 9\\), and gave the longer piece, \\(5 × 9 = 45\\); the total length adds the shorter piece too, \\(18 + 45 = 63\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-B"
      },
      {
        "text": "\\(54\\) cm",
        "correct": false,
        "feedback": "Chose \\(54\\) cm. Multiplied the shorter piece by \\(3\\), the gap between the terms \\(5 − 2 = 3\\), \\(18 × 3 = 54\\); the pieces are counted in parts of \\(18 ÷ 2 = 9\\) cm, and \\(2 + 5 = 7\\) parts make \\(7 × 9 = 63\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-C"
      },
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Added the larger term to the shorter piece, \\(18 + 5 = 23\\), treating the \\(5\\) as centimetres; the \\(18\\) cm is \\(2\\) parts of \\(9\\) cm each, so all \\(2 + 5 = 7\\) parts make \\(7 × 9 = 63\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the whole from one share in a two-part ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r3-B",
        "description": "Chose \\(45\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Found one part, \\(18 ÷ 2 = 9\\), and gave the longer piece, \\(5 × 9 = 45\\); the total length adds the shorter piece too, \\(18 + 45 = 63\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-C",
        "description": "Chose \\(54\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Multiplied the shorter piece by \\(3\\), the gap between the terms \\(5 − 2 = 3\\), \\(18 × 3 = 54\\); the pieces are counted in parts of \\(18 ÷ 2 = 9\\) cm, and \\(2 + 5 = 7\\) parts make \\(7 × 9 = 63\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-D",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Added the larger term to the shorter piece, \\(18 + 5 = 23\\), treating the \\(5\\) as centimetres; the \\(18\\) cm is \\(2\\) parts of \\(9\\) cm each, so all \\(2 + 5 = 7\\) parts make \\(7 × 9 = 63\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Price rises from ₹ \\(500\\) to ₹ \\(545\\). Find the percentage change.",
    "options": [
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Subtracted \\(545 − 500 = 45\\) and wrote \\(45\\) as the percentage without dividing by \\(500\\). \\(45 ÷ 500 = 0.09\\), which is \\(9\\%\\).",
        "misconceptionId": "G7-PERCENT:r4-A"
      },
      {
        "text": "\\(11\\%\\)",
        "correct": false,
        "feedback": "Chose \\(11\\%\\). Divided the old price by the change: \\(500 ÷ 45\\) is about \\(11.1\\), so wrote \\(11\\%\\). The change goes on top: \\(45 ÷ 500 = 0.09\\), which is \\(9\\%\\).",
        "misconceptionId": "G7-PERCENT:r4-B"
      },
      {
        "text": "\\(9\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(545 − 500 = 45\\) and \\(45 ÷ 500 = 0.09\\), which is \\(9\\%\\)."
      },
      {
        "text": "\\(90\\%\\)",
        "correct": false,
        "feedback": "Chose \\(90\\%\\). Divided \\(45\\) by \\(500\\) to get \\(0.09\\), then wrote \\(0.09\\) as \\(90\\%\\), moving the decimal point one place instead of two. \\(0.09\\) is \\(9\\%\\).",
        "misconceptionId": "G7-PERCENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for percentage change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r4-A",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(545 − 500 = 45\\) and wrote \\(45\\) as the percentage without dividing by \\(500\\).",
        "remediation": "\\(45 ÷ 500 = 0.09\\), which is \\(9\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r4-B",
        "description": "Chose \\(11\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the old price by the change: \\(500 ÷ 45\\) is about \\(11.1\\), so wrote \\(11\\%\\).",
        "remediation": "The change goes on top: \\(45 ÷ 500 = 0.09\\), which is \\(9\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r4-D",
        "description": "Chose \\(90\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(45\\) by \\(500\\) to get \\(0.09\\), then wrote \\(0.09\\) as \\(90\\%\\), moving the decimal point one place instead of two.",
        "remediation": "\\(0.09\\) is \\(9\\%\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Steady saving: \\(3\\) weeks ₹ \\(27\\); \\(7\\) weeks ₹ \\(63\\); \\(10\\) weeks ☐.",
    "options": [
      {
        "text": "₹ \\(72\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(72\\). Added one week's savings to the total for \\(7\\) weeks, \\(63 + 9 = 72\\), as if the next entry were \\(8\\) weeks. Reaching \\(10\\) weeks takes \\(3\\) more weeks: \\(63 + 27 = 90\\).",
        "misconceptionId": "G7-OTHER:r5-A"
      },
      {
        "text": "₹ \\(90\\)",
        "correct": true,
        "feedback": "Correct. Savings in \\(1\\) week are \\(27 ÷ 3 = 9\\), so \\(10\\) weeks give \\(9 × 10 = 90\\); the check \\(63 ÷ 7 = 9\\) agrees."
      },
      {
        "text": "₹ \\(9\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(9\\). Divided \\(27 ÷ 3 = 9\\) to get one week's savings and wrote that as the answer. The question is for \\(10\\) weeks, so \\(9 × 10 = 90\\).",
        "misconceptionId": "G7-OTHER:r5-C"
      },
      {
        "text": "₹ \\(99\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(99\\). Took the rise from \\(3\\) weeks to \\(7\\) weeks, \\(63 − 27 = 36\\), and added it again, \\(63 + 36 = 99\\). That rise covers \\(4\\) weeks; \\(3\\) more weeks add only \\(3 × 9 = 27\\), so \\(63 + 27 = 90\\).",
        "misconceptionId": "G7-WORKBACK:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing value in a table of direct proportion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r5-A",
        "description": "Chose ₹ \\(72\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added one week's savings to the total for \\(7\\) weeks, \\(63 + 9 = 72\\), as if the next entry were \\(8\\) weeks.",
        "remediation": "Reaching \\(10\\) weeks takes \\(3\\) more weeks: \\(63 + 27 = 90\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r5-C",
        "description": "Chose ₹ \\(9\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided \\(27 ÷ 3 = 9\\) to get one week's savings and wrote that as the answer.",
        "remediation": "The question is for \\(10\\) weeks, so \\(9 × 10 = 90\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:r5-D",
        "description": "Chose ₹ \\(99\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Took the rise from \\(3\\) weeks to \\(7\\) weeks, \\(63 − 27 = 36\\), and added it again, \\(63 + 36 = 99\\).",
        "remediation": "That rise covers \\(4\\) weeks; \\(3\\) more weeks add only \\(3 × 9 = 27\\), so \\(63 + 27 = 90\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Lamp bought for ₹ \\(500\\), sold for ₹ \\(410\\). Loss percentage?",
    "options": [
      {
        "text": "\\(22\\%\\)",
        "correct": false,
        "feedback": "Chose \\(22\\%\\). Divided the loss by the selling price instead of the cost price: \\(500 − 410 = 90\\), and \\(90 ÷ 410\\) is about \\(0.22\\), so \\(22\\%\\). The loss is a share of the cost: \\(90 ÷ 500 × 100 = 18\\).",
        "misconceptionId": "G7-PERCENT:r6-A"
      },
      {
        "text": "\\(82\\%\\)",
        "correct": false,
        "feedback": "Chose \\(82\\%\\). Found what percentage the selling price is of the cost: \\(410 ÷ 500 × 100 = 82\\). The loss is the rest of the \\(100\\%\\), so \\(100 − 82 = 18\\).",
        "misconceptionId": "G7-PERCENT:r6-B"
      },
      {
        "text": "\\(9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(9\\%\\). Simplified \\(90 ÷ 500\\) to \\(\\frac{9}{50}\\) and read the numerator \\(9\\) as the percentage. Over \\(100\\) the fraction is \\(\\frac{9}{50} = \\frac{18}{100}\\), so \\(90 ÷ 500 × 100 = 18\\).",
        "misconceptionId": "G7-PERCENT:r6-C"
      },
      {
        "text": "\\(18\\%\\)",
        "correct": true,
        "feedback": "Correct. The loss is \\(500 − 410 = 90\\), and \\(90 ÷ 500 × 100 = 18\\), so the loss is \\(18\\%\\) of the cost price."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a loss percentage from the cost and selling prices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r6-A",
        "description": "Chose \\(22\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the loss by the selling price instead of the cost price: \\(500 − 410 = 90\\), and \\(90 ÷ 410\\) is about \\(0.22\\), so \\(22\\%\\).",
        "remediation": "The loss is a share of the cost: \\(90 ÷ 500 × 100 = 18\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-B",
        "description": "Chose \\(82\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found what percentage the selling price is of the cost: \\(410 ÷ 500 × 100 = 82\\).",
        "remediation": "The loss is the rest of the \\(100\\%\\), so \\(100 − 82 = 18\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-C",
        "description": "Chose \\(9\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Simplified \\(90 ÷ 500\\) to \\(\\frac{9}{50}\\) and read the numerator \\(9\\) as the percentage.",
        "remediation": "Over \\(100\\) the fraction is \\(\\frac{9}{50} = \\frac{18}{100}\\), so \\(90 ÷ 500 × 100 = 18\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Milk \\(15\\), juice \\(9\\), water \\(28\\). Ratio of water to milk?",
    "options": [
      {
        "text": "\\(28 : 24\\)",
        "correct": false,
        "feedback": "Chose \\(28 : 24\\). Added milk and juice \\((15 + 9 = 24)\\) and compared water with both together; the ratio of water to milk uses only the milk's \\(15\\): \\(28 : 15\\).",
        "misconceptionId": "G7-RATIO:r7-A"
      },
      {
        "text": "\\(15 : 28\\)",
        "correct": false,
        "feedback": "Chose \\(15 : 28\\). Wrote milk first, which is the opposite order to the question; water comes first: \\(28 : 15\\).",
        "misconceptionId": "G7-DECCOMPARE:r7-B"
      },
      {
        "text": "\\(28 : 15\\)",
        "correct": true,
        "feedback": "Correct. Water is named first and milk second, so take water's \\(28\\) and milk's \\(15\\) and ignore the juice: \\(28 : 15\\), and \\(28\\) and \\(15\\) share no common factor."
      },
      {
        "text": "\\(28 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(28 : 9\\). Paired water with the juice's \\(9\\) in place of the milk's \\(15\\); the second term must be the milk: \\(28 : 15\\).",
        "misconceptionId": "G7-RATIOPARTS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a ratio in the order asked.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r7-A",
        "description": "Chose \\(28 : 24\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added milk and juice \\((15 + 9 = 24)\\) and compared water with both together; the ratio of water to milk uses only the milk's \\(15\\): \\(28 : 15\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r7-B",
        "description": "Chose \\(15 : 28\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Wrote milk first, which is the opposite order to the question; water comes first: \\(28 : 15\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r7-D",
        "description": "Chose \\(28 : 9\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Paired water with the juice's \\(9\\) in place of the milk's \\(15\\); the second term must be the milk: \\(28 : 15\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Write \\(0.36\\) as a percentage.",
    "options": [
      {
        "text": "\\(36\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(0.36 × 100 = 36\\), so \\(36\\%\\)."
      },
      {
        "text": "\\(3.6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3.6\\%\\). Moved the decimal point one place instead of two. \\(0.36 × 100 = 36\\), so the percentage is \\(36\\%\\).",
        "misconceptionId": "G7-SHIFT10:r8-B"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Read only the tenths digit \\(3\\) of \\(0.36\\) and wrote \\(3\\) tenths as \\(30\\%\\). The \\(6\\) hundredths count too, and \\(0.36 × 100 = 36\\).",
        "misconceptionId": "G7-PERCENT:r8-C"
      },
      {
        "text": "\\(6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(6\\%\\). Read only the hundredths digit \\(6\\) of \\(0.36\\) and wrote \\(6\\) hundredths as \\(6\\%\\). All the digits count, and \\(0.36 × 100 = 36\\).",
        "misconceptionId": "G7-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a fraction as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:r8-B",
        "description": "Chose \\(3.6\\%\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the decimal point one place instead of two.",
        "remediation": "\\(0.36 × 100 = 36\\), so the percentage is \\(36\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r8-C",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read only the tenths digit \\(3\\) of \\(0.36\\) and wrote \\(3\\) tenths as \\(30\\%\\).",
        "remediation": "The \\(6\\) hundredths count too, and \\(0.36 × 100 = 36\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r8-D",
        "description": "Chose \\(6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read only the hundredths digit \\(6\\) of \\(0.36\\) and wrote \\(6\\) hundredths as \\(6\\%\\).",
        "remediation": "All the digits count, and \\(0.36 × 100 = 36\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Split \\(75\\) g in the ratio \\(2 : 3\\). Find the larger part.",
    "options": [
      {
        "text": "\\(72\\) g",
        "correct": false,
        "feedback": "Chose \\(72\\) g. Subtracted the larger term from the amount, \\(75 − 3 = 72\\), mixing a count of parts with grams; one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "misconceptionId": "G7-COMPARE:r9-A"
      },
      {
        "text": "\\(50\\) g",
        "correct": false,
        "feedback": "Chose \\(50\\) g. Treated \\(2 : 3\\) as the fraction \\(\\frac{2}{3}\\) and multiplied the amount by it, \\(75 ÷ 3 = 25\\) and \\(25 × 2 = 50\\); the terms are parts of the whole, \\(2 + 3 = 5\\), so one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "misconceptionId": "G7-COMPARE:r9-B"
      },
      {
        "text": "\\(45\\) g",
        "correct": true,
        "feedback": "Correct. \\(2 + 3 = 5\\) parts, \\(75 ÷ 5 = 15\\) g for one part, so the larger part is \\(3 × 15 = 45\\) g."
      },
      {
        "text": "\\(37.5\\) g",
        "correct": false,
        "feedback": "Chose \\(37.5\\) g. Split the \\(75\\) g into two equal halves, \\(75 ÷ 2 = 37.5\\), without using the \\(2\\) and \\(3\\) at all; one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "misconceptionId": "G7-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the larger share of an amount in a two-part ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r9-A",
        "description": "Chose \\(72\\) g",
        "rootCause": "Values Not Actually Compared — Subtracted the larger term from the amount, \\(75 − 3 = 72\\), mixing a count of parts with grams; one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:r9-B",
        "description": "Chose \\(50\\) g",
        "rootCause": "Values Not Actually Compared — Treated \\(2 : 3\\) as the fraction \\(\\frac{2}{3}\\) and multiplied the amount by it, \\(75 ÷ 3 = 25\\) and \\(25 × 2 = 50\\); the terms are parts of the whole, \\(2 + 3 = 5\\), so one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-D",
        "description": "Chose \\(37.5\\) g",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Split the \\(75\\) g into two equal halves, \\(75 ÷ 2 = 37.5\\), without using the \\(2\\) and \\(3\\) at all; one part is \\(75 ÷ 5 = 15\\) and the larger part is \\(3 × 15 = 45\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A ₹ \\(900\\) bag rises in price by \\(6\\%\\). Find the new price.",
    "options": [
      {
        "text": "₹ \\(5400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5400\\). Multiplied \\(900\\) by \\(6\\) without turning \\(6\\%\\) into \\(0.06\\), so \\(900 × 6 = 5400\\). \\(6\\%\\) is \\(0.06\\): \\(900 × 0.06 = 54\\) and \\(900 + 54 = 954\\).",
        "misconceptionId": "G7-PERCENT:r10-A"
      },
      {
        "text": "₹ \\(954\\)",
        "correct": true,
        "feedback": "Correct. \\(900 × 0.06 = 54\\), so \\(900 + 54 = 954\\), or \\(900 × 1.06 = 954\\)."
      },
      {
        "text": "₹ \\(1050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1050\\). Divided \\(900\\) by \\(6\\) to get \\(150\\), instead of multiplying by \\(0.06\\), then added it: \\(900 + 150 = 1050\\). \\(6\\%\\) of \\(900\\) is \\(900 × 0.06 = 54\\), so \\(900 + 54 = 954\\).",
        "misconceptionId": "G7-SHIFT10:r10-C"
      },
      {
        "text": "₹ \\(906\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(906\\). Added \\(6\\) itself to \\(900\\) instead of adding \\(6\\%\\) of \\(900\\). \\(6\\%\\) of \\(900\\) is \\(900 × 0.06 = 54\\), so \\(900 + 54 = 954\\).",
        "misconceptionId": "G7-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for increasing an amount by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r10-A",
        "description": "Chose ₹ \\(5400\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(900\\) by \\(6\\) without turning \\(6\\%\\) into \\(0.06\\), so \\(900 × 6 = 5400\\).",
        "remediation": "\\(6\\%\\) is \\(0.06\\): \\(900 × 0.06 = 54\\) and \\(900 + 54 = 954\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r10-C",
        "description": "Chose ₹ \\(1050\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(900\\) by \\(6\\) to get \\(150\\), instead of multiplying by \\(0.06\\), then added it: \\(900 + 150 = 1050\\).",
        "remediation": "\\(6\\%\\) of \\(900\\) is \\(900 × 0.06 = 54\\), so \\(900 + 54 = 954\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r10-D",
        "description": "Chose ₹ \\(906\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(6\\) itself to \\(900\\) instead of adding \\(6\\%\\) of \\(900\\).",
        "remediation": "\\(6\\%\\) of \\(900\\) is \\(900 × 0.06 = 54\\), so \\(900 + 54 = 954\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Cloth: ₹ \\(88\\) for \\(8\\) m. Price of \\(10\\) m?",
    "options": [
      {
        "text": "₹ \\(880\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(880\\). Multiplied \\(88 × 10 = 880\\) and did not divide by the \\(8\\) m that ₹ \\(88\\) buys. Dividing first, \\(88 ÷ 8 = 11\\), and \\(11 × 10 = 110\\).",
        "misconceptionId": "G7-OTHER:r11-A"
      },
      {
        "text": "₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(90\\). Added \\(2\\) to \\(88\\) because \\(10\\) m is \\(2\\) m more than \\(8\\) m, giving \\(88 + 2 = 90\\). Each extra metre costs ₹ \\(11\\), so \\(2\\) m add \\(2 × 11 = 22\\) and \\(88 + 22 = 110\\).",
        "misconceptionId": "G7-OTHER:r11-B"
      },
      {
        "text": "₹ \\(22\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(22\\). Priced only the \\(2\\) m beyond the first \\(8\\) m, \\(2 × 11 = 22\\), and left out the \\(8\\) m already paid for. The \\(10\\) m cost \\(88 + 22 = 110\\).",
        "misconceptionId": "G7-INCOMPLETE:r11-C"
      },
      {
        "text": "₹ \\(110\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) m costs \\(88 ÷ 8 = 11\\), so \\(10\\) m cost \\(11 × 10 = 110\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the unitary method.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r11-A",
        "description": "Chose ₹ \\(880\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(88 × 10 = 880\\) and did not divide by the \\(8\\) m that ₹ \\(88\\) buys.",
        "remediation": "Dividing first, \\(88 ÷ 8 = 11\\), and \\(11 × 10 = 110\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r11-B",
        "description": "Chose ₹ \\(90\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(2\\) to \\(88\\) because \\(10\\) m is \\(2\\) m more than \\(8\\) m, giving \\(88 + 2 = 90\\).",
        "remediation": "Each extra metre costs ₹ \\(11\\), so \\(2\\) m add \\(2 × 11 = 22\\) and \\(88 + 22 = 110\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-C",
        "description": "Chose ₹ \\(22\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Priced only the \\(2\\) m beyond the first \\(8\\) m, \\(2 × 11 = 22\\), and left out the \\(8\\) m already paid for.",
        "remediation": "The \\(10\\) m cost \\(88 + 22 = 110\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Sold for ₹ \\(3120\\) after buying at ₹ \\(2860\\). Find the profit.",
    "options": [
      {
        "text": "₹ \\(260\\)",
        "correct": true,
        "feedback": "Correct. Profit is selling price minus cost price: \\(3120 − 2860 = 260\\)."
      },
      {
        "text": "₹ \\(320\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(320\\). Dropped the \\(60\\) from \\(2860\\) and used \\(2800\\): \\(3120 − 2800 = 320\\). The cost is \\(2860\\), so the profit is \\(3120 − 2860 = 260\\).",
        "misconceptionId": "G7-OTHER:r12-B"
      },
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). Borrowed \\(1\\) ten for the tens column but left the hundreds unreduced: \\(12 − 6 = 6\\) and \\(11 − 8 = 3\\) give \\(360\\). Reducing the hundreds first, \\(3120 − 2860 = 260\\).",
        "misconceptionId": "G7-BORROW:r12-C"
      },
      {
        "text": "₹ \\(3120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3120\\). Gave the selling price as the profit, but ₹ \\(3120\\) is what the item sold for. The profit takes off the cost: \\(3120 − 2860 = 260\\).",
        "misconceptionId": "G7-PCTCHANGE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the profit in rupees from the cost and selling prices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r12-B",
        "description": "Chose ₹ \\(320\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Dropped the \\(60\\) from \\(2860\\) and used \\(2800\\): \\(3120 − 2800 = 320\\).",
        "remediation": "The cost is \\(2860\\), so the profit is \\(3120 − 2860 = 260\\)."
      },
      {
        "misconceptionId": "G7-BORROW:r12-C",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Borrowing Error in Subtraction — Borrowed \\(1\\) ten for the tens column but left the hundreds unreduced: \\(12 − 6 = 6\\) and \\(11 − 8 = 3\\) give \\(360\\).",
        "remediation": "Reducing the hundreds first, \\(3120 − 2860 = 260\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:r12-D",
        "description": "Chose ₹ \\(3120\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Gave the selling price as the profit, but ₹ \\(3120\\) is what the item sold for.",
        "remediation": "The profit takes off the cost: \\(3120 − 2860 = 260\\)."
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
  title: "Ratio, Proportion and Percentages — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Writing, simplifying and comparing ratios, sharing in a ratio, the unitary method, direct proportion, rate and scale, percentages, percentage increase, decrease and the multiplier, and profit, loss, discount and simple interest — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: ratios and equivalent ratios, sharing an amount in a ratio, proportion and rates, percentages, percentage increase and decrease, profit, loss, discount and simple interest, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a ratio is written with a colon, like 3 : 2, a percentage with a % sign, like 15%, a fraction with a slash, like 3/4, and money in rupees, like ₹ 45. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
