// Accuracy, Percentages and Growth — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-accuracy-percentages-growth-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch4AccuracyPercentagesGrowthL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-4-accuracy-percentages-growth";
const CHAPTER_NAME = "Accuracy, Percentages and Growth";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Rounding and estimation",
  "C2": "Standard form",
  "C3": "Bounds and limits of accuracy",
  "C4": "Percentages and percentage change",
  "C5": "Reverse percentages and successive changes",
  "C6": "Interest, growth and decay"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "S",
    "question": "Round \\(3313\\) to the nearest \\(10\\).",
    "options": [
      {
        "text": "\\(331\\)",
        "correct": false,
        "feedback": "Chose \\(331\\). It drops the digits instead of keeping them as zeros. The place value must stay: \\(3310\\) not \\(331\\).",
        "misconceptionId": "G9-WRONGOP:w1-A"
      },
      {
        "text": "\\(3300\\)",
        "correct": false,
        "feedback": "Chose \\(3300\\). It rounds to the nearest \\(100\\), which is one place too few.",
        "misconceptionId": "G9-ROUND:w1-B"
      },
      {
        "text": "\\(3310\\)",
        "correct": true,
        "feedback": "Correct. Look at the digit after the tens place. It is less than \\(5\\), so round down: \\(3310\\)."
      },
      {
        "text": "\\(3320\\)",
        "correct": false,
        "feedback": "Chose \\(3320\\). It rounds up, but the last digit is \\(3\\), which is less than \\(5\\).",
        "misconceptionId": "G9-ROUND:w1-D"
      }
    ],
    "retryHint": "Name the place you are rounding to. Look at the digit just to its right. Then write zeros in every place after the rounded one.",
    "backward": "Place value and rounding, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a sensible accuracy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w1-A",
        "description": "Chose \\(331\\)",
        "rootCause": "Wrong Operation Substituted — It drops the digits instead of keeping them as zeros.",
        "remediation": "The place value must stay: \\(3310\\) not \\(331\\)."
      },
      {
        "misconceptionId": "G9-ROUND:w1-B",
        "description": "Chose \\(3300\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to the nearest \\(100\\), which is one place too few.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-ROUND:w1-D",
        "description": "Chose \\(3320\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds up, but the last digit is \\(3\\), which is less than \\(5\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "S",
    "question": "Increase \\(140\\) cm by \\(35\\%\\).",
    "options": [
      {
        "text": "\\(49\\) cm",
        "correct": false,
        "feedback": "Chose \\(49\\) cm. It is only the increase, \\(35\\%\\) of \\(140\\). The amount itself must be added.",
        "misconceptionId": "G9-MULTIPLIER:w2-A"
      },
      {
        "text": "\\(189\\) cm",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) of \\(140\\) is \\(49\\), and \\(140 + 49 = 189\\)."
      },
      {
        "text": "\\(175\\) cm",
        "correct": false,
        "feedback": "Chose \\(175\\) cm. It adds \\(35\\) to the amount instead of \\(35\\%\\) of it.",
        "misconceptionId": "G9-MULTIPLIER:w2-C"
      },
      {
        "text": "\\(91\\) cm",
        "correct": false,
        "feedback": "Chose \\(91\\) cm. It takes the percentage off. The question asks for an increase.",
        "misconceptionId": "G9-WRONGQ:w2-D"
      }
    ],
    "retryHint": "Find that percentage of the original amount. Then add it on to the original.",
    "backward": "Finding the amount after an increase, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you work out percentages of a total from a table of data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w2-A",
        "description": "Chose \\(49\\) cm",
        "rootCause": "Percentage Multiplier Misapplied — It is only the increase, \\(35\\%\\) of \\(140\\).",
        "remediation": "The amount itself must be added."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w2-C",
        "description": "Chose \\(175\\) cm",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(35\\) to the amount instead of \\(35\\%\\) of it.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-WRONGQ:w2-D",
        "description": "Chose \\(91\\) cm",
        "rootCause": "Wrong Value Reported — It takes the percentage off.",
        "remediation": "The question asks for an increase."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "tier": "S",
    "question": "Write \\(8 × 10^{4}\\) as an ordinary number.",
    "options": [
      {
        "text": "\\(80\\,000\\)",
        "correct": true,
        "feedback": "Correct. The power \\(4\\) means the point moves \\(4\\) places to the right, so \\(8 × 10^{4} = 80\\,000\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It multiplies the number in front by the power, \\(4\\), instead of moving the point.",
        "misconceptionId": "G9-INDEX:w3-B"
      },
      {
        "text": "\\(800\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(800\\,000\\). It has one zero too many. Move the point the number of places shown by the power.",
        "misconceptionId": "G9-INDEX:w3-C"
      },
      {
        "text": "\\(0.0008\\)",
        "correct": false,
        "feedback": "Chose \\(0.0008\\). It has the point moved the wrong way. A positive power makes the number larger.",
        "misconceptionId": "G9-INDEX:w3-D"
      }
    ],
    "retryHint": "The power tells you how many places to move the decimal point. A positive power moves it right, so fill any gaps with zeros.",
    "backward": "Powers of \\(10\\) as place value, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you work with very large and very small volumes and capacities in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w3-B",
        "description": "Chose \\(32\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the number in front by the power, \\(4\\), instead of moving the point.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-INDEX:w3-C",
        "description": "Chose \\(800\\,000\\)",
        "rootCause": "Exponent Rule Confused — It has one zero too many.",
        "remediation": "Move the point the number of places shown by the power."
      },
      {
        "misconceptionId": "G9-INDEX:w3-D",
        "description": "Chose \\(0.0008\\)",
        "rootCause": "Exponent Rule Confused — It has the point moved the wrong way.",
        "remediation": "A positive power makes the number larger."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "tier": "S",
    "question": "The price of a ticket is increased by \\(50\\%\\) and then increased by a further \\(25\\%\\). What is the overall percentage increase?",
    "options": [
      {
        "text": "\\(125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(125\\%\\). It multiplies the percentages and divides by \\(10\\).",
        "misconceptionId": "G9-MULTIPLIER:w4-A"
      },
      {
        "text": "\\(187.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(187.5\\%\\). It is the final amount as a percentage of the start, \\(187.5\\%\\). The increase is the part over \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:w4-B"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). It adds \\(50\\%\\) and \\(25\\%\\). The second increase is on the new, larger amount, so the total is more than \\(75\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:w4-C"
      },
      {
        "text": "\\(87.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.5 × 1.25 = 1.875\\), so the overall increase is \\(87.5\\%\\)."
      }
    ],
    "retryHint": "Write each increase as a multiplier. Apply them one after the other, because the second change is taken on the new amount.",
    "backward": "Successive increases, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you scale quantities up and down with multipliers in proportion problems.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w4-A",
        "description": "Chose \\(125\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It multiplies the percentages and divides by \\(10\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-WRONGQ:w4-B",
        "description": "Chose \\(187.5\\%\\)",
        "rootCause": "Wrong Value Reported — It is the final amount as a percentage of the start, \\(187.5\\%\\).",
        "remediation": "The increase is the part over \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w4-C",
        "description": "Chose \\(75\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(50\\%\\) and \\(25\\%\\).",
        "remediation": "The second increase is on the new, larger amount, so the total is more than \\(75\\%\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "tier": "S",
    "question": "The mass of a motorbike with its load is \\(210\\) kg, correct to the nearest \\(10\\) kilograms. What is the upper bound of this measurement?",
    "options": [
      {
        "text": "\\(210\\) kg",
        "correct": false,
        "feedback": "Chose \\(210\\) kg. It is the measurement itself, not its upper bound.",
        "misconceptionId": "G9-WRONGQ:w5-A"
      },
      {
        "text": "\\(215\\) kg",
        "correct": true,
        "feedback": "Correct. The rounding unit is \\(10\\), so half of it is \\(5\\). The upper bound is \\(210 + 5 = 215\\) kg."
      },
      {
        "text": "\\(205\\) kg",
        "correct": false,
        "feedback": "Chose \\(205\\) kg. It is the lower bound, not the upper bound.",
        "misconceptionId": "G9-WRONGQ:w5-C"
      },
      {
        "text": "\\(210.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(210.5\\) kg. It adds only \\(0.5\\). Half the rounding unit, \\(5\\), must be added.",
        "misconceptionId": "G9-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "The rounding unit is the number after the word nearest. Halve it and add it to the rounded value.",
    "backward": "Rounding to the nearest \\(10\\) or \\(100\\), earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find bounds of perimeters and areas of compound shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w5-A",
        "description": "Chose \\(210\\) kg",
        "rootCause": "Wrong Value Reported — It is the measurement itself, not its upper bound.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-C",
        "description": "Chose \\(205\\) kg",
        "rootCause": "Wrong Value Reported — It is the lower bound, not the upper bound.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w5-D",
        "description": "Chose \\(210.5\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds only \\(0.5\\).",
        "remediation": "Half the rounding unit, \\(5\\), must be added."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "tier": "S",
    "question": "Asha puts ₹\\(6000\\) in an account that pays \\(2\\%\\) simple interest per year. How much is in the account after \\(2\\) years?",
    "options": [
      {
        "text": "₹\\(6242.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6242.40\\). It is the compound amount. Simple interest is the same amount each year.",
        "misconceptionId": "G9-GROWTH:w6-A"
      },
      {
        "text": "₹\\(6240\\)",
        "correct": true,
        "feedback": "Correct. The interest is ₹\\(6000 × 2 × 2 ÷ 100 =\\) ₹\\(240\\), so the total is ₹\\(6000 +\\) ₹\\(240 =\\) ₹\\(6240\\)."
      },
      {
        "text": "₹\\(6120\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6120\\). It adds the interest for one year only. There are \\(2\\) years of interest.",
        "misconceptionId": "G9-GROWTH:w6-C"
      },
      {
        "text": "₹\\(8400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8400\\). It divides by \\(10\\) instead of \\(100\\) when finding the interest.",
        "misconceptionId": "G9-GROWTH:w6-D"
      }
    ],
    "retryHint": "Find the interest for one year first. Multiply it by the number of years, then add it to the original sum.",
    "backward": "Adding interest to the principal, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 7) you meet sequences that grow by the same amount or by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GROWTH:w6-A",
        "description": "Chose ₹\\(6242.40\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the compound amount.",
        "remediation": "Simple interest is the same amount each year."
      },
      {
        "misconceptionId": "G9-GROWTH:w6-C",
        "description": "Chose ₹\\(6120\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It adds the interest for one year only.",
        "remediation": "There are \\(2\\) years of interest."
      },
      {
        "misconceptionId": "G9-GROWTH:w6-D",
        "description": "Chose ₹\\(8400\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It divides by \\(10\\) instead of \\(100\\) when finding the interest.",
        "remediation": "Rising values use a multiplier above 1, falling values below 1; compound interest multiplies once per year."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "S",
    "question": "Which of these numbers is \\(8.0\\) when rounded to \\(1\\) decimal place?",
    "options": [
      {
        "text": "\\(7.91\\)",
        "correct": false,
        "feedback": "Chose \\(7.91\\). It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\). The second decimal place is \\(1\\).",
        "misconceptionId": "G9-ROUND:w7-A"
      },
      {
        "text": "\\(7.93\\)",
        "correct": false,
        "feedback": "Chose \\(7.93\\). It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\). The second decimal place is \\(3\\).",
        "misconceptionId": "G9-ROUND:w7-B"
      },
      {
        "text": "\\(7.94\\)",
        "correct": false,
        "feedback": "Chose \\(7.94\\). It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\). The second decimal place is \\(4\\).",
        "misconceptionId": "G9-ROUND:w7-C"
      },
      {
        "text": "\\(8.02\\)",
        "correct": true,
        "feedback": "Correct. \\(8.02\\) has second decimal place \\(2\\), so it rounds to \\(8.0\\)."
      }
    ],
    "retryHint": "Round the number yourself first: look at the digit just after the place you keep. Then find the option that matches your answer digit by digit.",
    "backward": "Checking a rounded value, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 25) you estimate values read from graphs and round them sensibly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:w7-A",
        "description": "Chose \\(7.91\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\).",
        "remediation": "The second decimal place is \\(1\\)."
      },
      {
        "misconceptionId": "G9-ROUND:w7-B",
        "description": "Chose \\(7.93\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\).",
        "remediation": "The second decimal place is \\(3\\)."
      },
      {
        "misconceptionId": "G9-ROUND:w7-C",
        "description": "Chose \\(7.94\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds to \\(7.9\\) to \\(1\\) decimal place, not \\(8.0\\).",
        "remediation": "The second decimal place is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "S",
    "question": "Decrease ₹\\(140\\) by \\(10\\%\\).",
    "options": [
      {
        "text": "₹\\(130\\)",
        "correct": false,
        "feedback": "Chose ₹\\(130\\). It takes \\(10\\) off the amount instead of \\(10\\%\\) of it.",
        "misconceptionId": "G9-MULTIPLIER:w8-A"
      },
      {
        "text": "₹\\(138.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(138.60\\). It takes off \\(1\\%\\) instead of \\(10\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:w8-B"
      },
      {
        "text": "₹\\(154\\)",
        "correct": false,
        "feedback": "Chose ₹\\(154\\). It adds the percentage on. The question asks for a decrease.",
        "misconceptionId": "G9-WRONGOP:w8-C"
      },
      {
        "text": "₹\\(126\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) of \\(140\\) is \\(14\\), and \\(140 − 14 = 126\\)."
      }
    ],
    "retryHint": "Find the decrease as a percentage of the original amount. Then subtract it from the original.",
    "backward": "Finding the amount after a decrease, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 23) you write probabilities as percentages and compare them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w8-A",
        "description": "Chose ₹\\(130\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(10\\) off the amount instead of \\(10\\%\\) of it.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w8-B",
        "description": "Chose ₹\\(138.60\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes off \\(1\\%\\) instead of \\(10\\%\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-C",
        "description": "Chose ₹\\(154\\)",
        "rootCause": "Wrong Operation Substituted — It adds the percentage on.",
        "remediation": "The question asks for a decrease."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "T",
    "question": "Round \\(27.7973\\) to \\(2\\) decimal places.",
    "options": [
      {
        "text": "\\(27.70\\)",
        "correct": false,
        "feedback": "Chose \\(27.70\\). It turns the \\(9\\) into \\(0\\) without carrying \\(1\\) into the tenths. Carrying gives \\(27.80\\).",
        "misconceptionId": "G9-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(27.79\\)",
        "correct": false,
        "feedback": "Chose \\(27.79\\). It cuts the number off after \\(2\\) decimal places. The next digit is at least \\(5\\), so it must round up.",
        "misconceptionId": "G9-ROUND:d1-B"
      },
      {
        "text": "\\(27.80\\)",
        "correct": true,
        "feedback": "Correct. The digit after the second decimal place is \\(7\\), so round up. \\(9 + 1 = 10\\) carries into the tenths, and the answer is \\(27.80\\)."
      },
      {
        "text": "\\(27.797\\)",
        "correct": false,
        "feedback": "Chose \\(27.797\\). It is correct to \\(3\\) decimal places. The question asks for \\(2\\).",
        "misconceptionId": "G9-ROUND:d1-D"
      }
    ],
    "backward": "Keeping a zero as a placeholder when rounding, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a sensible accuracy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d1-A",
        "description": "Chose \\(27.70\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It turns the \\(9\\) into \\(0\\) without carrying \\(1\\) into the tenths.",
        "remediation": "Carrying gives \\(27.80\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d1-B",
        "description": "Chose \\(27.79\\)",
        "rootCause": "Rounding or Significant Figures Error — It cuts the number off after \\(2\\) decimal places.",
        "remediation": "The next digit is at least \\(5\\), so it must round up."
      },
      {
        "misconceptionId": "G9-ROUND:d1-D",
        "description": "Chose \\(27.797\\)",
        "rootCause": "Rounding or Significant Figures Error — It is correct to \\(3\\) decimal places.",
        "remediation": "The question asks for \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "C",
    "question": "Nisha earns ₹\\(20\\,000\\) a month and Farhan earns ₹\\(16\\,000\\) a month. Farhan earns what percentage less than Nisha?",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). It is the difference as a percentage of Farhan, the smaller amount. When comparing with Nisha, the difference is divided by the amount that Nisha has.",
        "misconceptionId": "G9-WRONGQ:d2-A"
      },
      {
        "text": "\\(2\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(10\\).",
        "misconceptionId": "G9-DECIMAL:d2-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(4000\\). Compared with Nisha, \\(4000 ÷ 20\\,000 × 100 = 20\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). It is the smaller amount as a percentage of the larger one. The percentage less is what is taken from \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:d2-D"
      }
    ],
    "backward": "Percentage comparison and the base, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you work out percentages of a total from a table of data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d2-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Wrong Value Reported — It is the difference as a percentage of Farhan, the smaller amount.",
        "remediation": "When comparing with Nisha, the difference is divided by the amount that Nisha has."
      },
      {
        "misconceptionId": "G9-DECIMAL:d2-B",
        "description": "Chose \\(2\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(10\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d2-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Value Reported — It is the smaller amount as a percentage of the larger one.",
        "remediation": "The percentage less is what is taken from \\(100\\%\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "tier": "T",
    "question": "Work out \\(5 × 10^{4} + 5.2 × 10^{4}\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(1.02 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1.02 × 10^{3}\\). It moves the power the wrong way. Dividing the front by \\(10\\) means the power goes up by \\(1\\).",
        "misconceptionId": "G9-INDEX:d3-A"
      },
      {
        "text": "\\(1.02 × 10^{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 + 5.2 = 10.2\\), which is \\(10\\) or more, so write \\(10.2 × 10^{4} = 1.02 × 10^{5}\\)."
      },
      {
        "text": "\\(1.02 × 10^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1.02 × 10^{4}\\). It changes the number in front but not the power. Dividing the front by \\(10\\) means the power must go up by \\(1\\).",
        "misconceptionId": "G9-INDEX:d3-C"
      },
      {
        "text": "\\(10.2 × 10^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(10.2 × 10^{4}\\). It is not in standard form. The number in front is \\(10\\) or more, so divide it by \\(10\\) and add \\(1\\) to the power.",
        "misconceptionId": "G9-STDFORM:d3-D"
      }
    ],
    "backward": "Adding numbers with the same power, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 5) you divide quantities in standard form to find rates such as speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d3-A",
        "description": "Chose \\(1.02 × 10^{3}\\)",
        "rootCause": "Exponent Rule Confused — It moves the power the wrong way.",
        "remediation": "Dividing the front by \\(10\\) means the power goes up by \\(1\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d3-C",
        "description": "Chose \\(1.02 × 10^{4}\\)",
        "rootCause": "Exponent Rule Confused — It changes the number in front but not the power.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\)."
      },
      {
        "misconceptionId": "G9-STDFORM:d3-D",
        "description": "Chose \\(10.2 × 10^{4}\\)",
        "rootCause": "Standard Form Power-of-Ten Shift — It is not in standard form.",
        "remediation": "The number in front is \\(10\\) or more, so divide it by \\(10\\) and add \\(1\\) to the power."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "tier": "T",
    "question": "The number of visitors to a museum is cut by \\(30\\%\\) and later increased by \\(30\\%\\). What is the overall change?",
    "options": [
      {
        "text": "A \\(9\\%\\) decrease",
        "correct": true,
        "feedback": "Correct. Multiply the multipliers: \\(0.7 × 1.3 = 0.91\\). That is \\(91\\%\\) of the start, so a \\(9\\%\\) decrease."
      },
      {
        "text": "A \\(91\\%\\) decrease",
        "correct": false,
        "feedback": "Chose A \\(91\\%\\) decrease. It reads the multiplier \\(0.91\\) as the size of the decrease. \\(91\\%\\) is what is left; the decrease is \\(100\\% − 91\\% = 9\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:d4-B"
      },
      {
        "text": "A \\(9\\%\\) increase",
        "correct": false,
        "feedback": "Chose A \\(9\\%\\) increase. It has the right size but the wrong direction. The overall multiplier \\(0.7 × 1.3 = 0.91\\) is less than \\(1\\).",
        "misconceptionId": "G9-WRONGQ:d4-C"
      },
      {
        "text": "No overall change",
        "correct": false,
        "feedback": "Chose \"No overall change\". It assumes the rise undoes the cut. The \\(30\\%\\) rise is taken from the smaller, cut amount, so it adds back less.",
        "misconceptionId": "G9-REARRANGE:d4-D"
      }
    ],
    "backward": "Successive percentage changes, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you work backwards from a scaled amount to the original by dividing by the multiplier.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d4-B",
        "description": "Chose A \\(91\\%\\) decrease",
        "rootCause": "Percentage Multiplier Misapplied — It reads the multiplier \\(0.91\\) as the size of the decrease.",
        "remediation": "\\(91\\%\\) is what is left; the decrease is \\(100\\% − 91\\% = 9\\%\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d4-C",
        "description": "Chose A \\(9\\%\\) increase",
        "rootCause": "Wrong Value Reported — It has the right size but the wrong direction.",
        "remediation": "The overall multiplier \\(0.7 × 1.3 = 0.91\\) is less than \\(1\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:d4-D",
        "description": "Chose No overall change",
        "rootCause": "Inverse Operations Applied in Wrong Order — It assumes the rise undoes the cut.",
        "remediation": "The \\(30\\%\\) rise is taken from the smaller, cut amount, so it adds back less."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "tier": "T",
    "question": "The length of a river bank is \\(1.62\\) km, correct to \\(2\\) decimal places. Its lower bound is \\(1.615\\) km and its upper bound is \\(1.625\\) km. Pooja says: \"The upper bound is a possible exact value.\" Vikram says: \"The lower bound is a possible exact value.\" Who is correct?",
    "options": [
      {
        "text": "Only Pooja",
        "correct": false,
        "feedback": "Chose \"Only Pooja\". It has the learners the wrong way round. Pooja says the upper bound is possible, but exactly \\(1.625\\) would round up to \\(1.63\\), not to \\(1.62\\).",
        "misconceptionId": "G9-ROUND:d5-A"
      },
      {
        "text": "Only Vikram",
        "correct": true,
        "feedback": "Correct. \\(1.615\\) rounds up to \\(1.62\\), so the lower bound is possible. \\(1.625\\) rounds up to \\(1.63\\), so the upper bound is not possible. Only Vikram is correct."
      },
      {
        "text": "Both are correct",
        "correct": false,
        "feedback": "Chose \"Both are correct\". It accepts the upper bound as well. Exactly \\(1.625\\) would round up to \\(1.63\\), not to \\(1.62\\), so it is not possible.",
        "misconceptionId": "G9-BOUNDS:d5-C"
      },
      {
        "text": "Neither is correct",
        "correct": false,
        "feedback": "Chose \"Neither is correct\". It rejects the lower bound. Exactly \\(1.615\\) rounds up to \\(1.62\\), so the lower bound is possible.",
        "misconceptionId": "G9-BOUNDS:d5-D"
      }
    ],
    "backward": "The interval of values that round to a number, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 17) you find bounds of volumes worked out from rounded lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d5-A",
        "description": "Chose Only Pooja",
        "rootCause": "Rounding or Significant Figures Error — It has the learners the wrong way round.",
        "remediation": "Pooja says the upper bound is possible, but exactly \\(1.625\\) would round up to \\(1.63\\), not to \\(1.62\\)."
      },
      {
        "misconceptionId": "G9-BOUNDS:d5-C",
        "description": "Chose Both are correct",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It accepts the upper bound as well.",
        "remediation": "Exactly \\(1.625\\) would round up to \\(1.63\\), not to \\(1.62\\), so it is not possible."
      },
      {
        "misconceptionId": "G9-BOUNDS:d5-D",
        "description": "Chose Neither is correct",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It rejects the lower bound.",
        "remediation": "Exactly \\(1.615\\) rounds up to \\(1.62\\), so the lower bound is possible."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "tier": "T",
    "question": "The price of a plot of land falls by \\(25\\%\\) each year for \\(2\\) years. What is the overall percentage decrease over the \\(2\\) years?",
    "options": [
      {
        "text": "\\(43.75\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(0.75^{2} = 0.5625\\), so the overall decrease is \\(43.75\\%\\)."
      },
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). It is the change in one year only. The change happens \\(2\\) times, each on the new amount.",
        "misconceptionId": "G9-WRONGQ:d6-B"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). It adds the \\(25\\%\\) \\(2\\) times. Each change is on the new amount, so the overall change is less than \\(50\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:d6-C"
      },
      {
        "text": "\\(56.25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(56.25\\%\\). It is the final amount as a percentage of the start, \\(56.25\\%\\). The change is the difference from \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:d6-D"
      }
    ],
    "backward": "Overall percentage change after several years, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 9) you draw graphs of quantities that grow by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d6-B",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Wrong Value Reported — It is the change in one year only.",
        "remediation": "The change happens \\(2\\) times, each on the new amount."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d6-C",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the \\(25\\%\\) \\(2\\) times.",
        "remediation": "Each change is on the new amount, so the overall change is less than \\(50\\%\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d6-D",
        "description": "Chose \\(56.25\\%\\)",
        "rootCause": "Wrong Value Reported — It is the final amount as a percentage of the start, \\(56.25\\%\\).",
        "remediation": "The change is the difference from \\(100\\%\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "C",
    "question": "Each table can seat \\(45\\) guests. How many tables are needed for \\(325\\) guests?",
    "options": [
      {
        "text": "\\(10\\) tables",
        "correct": false,
        "feedback": "Chose \\(10\\) tables. It gives the remainder. \\(325 ÷ 45\\) is \\(7\\) remainder \\(10\\): \\(10\\) guests are left, and they need one more table.",
        "misconceptionId": "G9-FACTORTHM:d7-A"
      },
      {
        "text": "\\(8\\) tables",
        "correct": true,
        "feedback": "Correct. \\(325 ÷ 45 = 7.22\\) to \\(2\\) decimal places. Even a little extra needs one more table, so round up to \\(8\\)."
      },
      {
        "text": "\\(7.22\\) tables",
        "correct": false,
        "feedback": "Chose \\(7.22\\) tables. It gives a decimal. You cannot use part of a table.",
        "misconceptionId": "G9-RATIO:d7-C"
      },
      {
        "text": "\\(7\\) tables",
        "correct": false,
        "feedback": "Chose \\(7\\) tables. It rounds down. \\(7\\) tables seat \\(315\\) guests, which is not enough for \\(325\\).",
        "misconceptionId": "G9-ROUND:d7-D"
      }
    ],
    "backward": "Rounding up when there is not enough, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 25) you estimate values read from graphs and round them sensibly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FACTORTHM:d7-A",
        "description": "Chose \\(10\\) tables",
        "rootCause": "Factor Theorem Not Verified — It gives the remainder.",
        "remediation": "\\(325 ÷ 45\\) is \\(7\\) remainder \\(10\\): \\(10\\) guests are left, and they need one more table."
      },
      {
        "misconceptionId": "G9-RATIO:d7-C",
        "description": "Chose \\(7.22\\) tables",
        "rootCause": "Ratio Parts or Order Mixed Up — It gives a decimal.",
        "remediation": "You cannot use part of a table."
      },
      {
        "misconceptionId": "G9-ROUND:d7-D",
        "description": "Chose \\(7\\) tables",
        "rootCause": "Rounding or Significant Figures Error — It rounds down.",
        "remediation": "\\(7\\) tables seat \\(315\\) guests, which is not enough for \\(325\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "S",
    "question": "A mixer costs ₹\\(4000\\) before tax. GST of \\(18\\%\\) is added. What is the total price?",
    "options": [
      {
        "text": "₹\\(3280\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3280\\). It takes the tax off. Tax is added to the price.",
        "misconceptionId": "G9-OTHER:d8-A"
      },
      {
        "text": "₹\\(720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(720\\). It is only the tax, \\(18\\%\\) of ₹\\(4000\\). The question asks for the total.",
        "misconceptionId": "G9-MULTIPLIER:d8-B"
      },
      {
        "text": "₹\\(4720\\)",
        "correct": true,
        "feedback": "Correct. The tax is \\(18\\%\\) of \\(4000 = 720\\), so the total is ₹\\(4000 +\\) ₹\\(720 =\\) ₹\\(4720\\)."
      },
      {
        "text": "₹\\(4072\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4072\\). It adds \\(1.8\\%\\) instead of \\(18\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:d8-D"
      }
    ],
    "backward": "GST and a percentage increase, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 23) you write probabilities as percentages and compare them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d8-A",
        "description": "Chose ₹\\(3280\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It takes the tax off.",
        "remediation": "Tax is added to the price."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d8-B",
        "description": "Chose ₹\\(720\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is only the tax, \\(18\\%\\) of ₹\\(4000\\).",
        "remediation": "The question asks for the total."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d8-D",
        "description": "Chose ₹\\(4072\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(1.8\\%\\) instead of \\(18\\%\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Standard form",
    "tier": "C",
    "question": "How many times larger is \\(9.6 × 10^{8}\\) than \\(4 × 10^{3}\\)? Give your answer in standard form.",
    "options": [
      {
        "text": "\\(2.4 × 10^{11}\\)",
        "correct": false,
        "feedback": "Chose \\(2.4 × 10^{11}\\). It adds the powers. To find how many times larger, divide, and subtract the powers.",
        "misconceptionId": "G9-INDEX:d9-A"
      },
      {
        "text": "\\(38.4 × 10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(38.4 × 10^{5}\\). It multiplies the numbers in front. To find how many times larger, divide.",
        "misconceptionId": "G9-WRONGOP:d9-B"
      },
      {
        "text": "\\(2.4 × 10^{5}\\)",
        "correct": true,
        "feedback": "Correct. Divide: \\(9.6 ÷ 4 = 2.4\\) and \\(8 − 3 = 5\\), so it is \\(2.4 × 10^{5}\\) times larger."
      },
      {
        "text": "\\(2.4 × 10^{−5}\\)",
        "correct": false,
        "feedback": "Chose \\(2.4 × 10^{−5}\\). It subtracts the powers the wrong way round. The larger number is \\(9.6 × 10^{8}\\), so the power is \\(8 − 3\\).",
        "misconceptionId": "G9-ROUND:d9-D"
      }
    ],
    "backward": "How many times larger, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you work with very large and very small volumes and capacities in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d9-A",
        "description": "Chose \\(2.4 × 10^{11}\\)",
        "rootCause": "Exponent Rule Confused — It adds the powers.",
        "remediation": "To find how many times larger, divide, and subtract the powers."
      },
      {
        "misconceptionId": "G9-WRONGOP:d9-B",
        "description": "Chose \\(38.4 × 10^{5}\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the numbers in front.",
        "remediation": "To find how many times larger, divide."
      },
      {
        "misconceptionId": "G9-ROUND:d9-D",
        "description": "Chose \\(2.4 × 10^{−5}\\)",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the powers the wrong way round.",
        "remediation": "The larger number is \\(9.6 × 10^{8}\\), so the power is \\(8 − 3\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "tier": "C",
    "question": "Which single multiplier gives an increase of \\(5\\%\\) followed by a decrease of \\(20\\%\\)?",
    "options": [
      {
        "text": "\\(0.84\\)",
        "correct": true,
        "feedback": "Correct. An increase of \\(5\\%\\) is × \\(1.05\\) and a decrease of \\(20\\%\\) is × \\(0.8\\). \\(1.05 × 0.8 = 0.84\\)."
      },
      {
        "text": "\\(1.26\\)",
        "correct": false,
        "feedback": "Chose \\(1.26\\). It uses \\(1.2\\) for the decrease. A \\(20\\%\\) decrease has multiplier \\(0.8\\).",
        "misconceptionId": "G9-MULTIPLIER:d10-B"
      },
      {
        "text": "\\(0.85\\)",
        "correct": false,
        "feedback": "Chose \\(0.85\\). It adds the percentages: +\\(5\\%\\) and \\(−20\\%\\) make \\(−15\\%\\). The decrease is taken from the increased amount, so multiply the multipliers.",
        "misconceptionId": "G9-MULTIPLIER:d10-C"
      },
      {
        "text": "\\(1.14\\)",
        "correct": false,
        "feedback": "Chose \\(1.14\\). It swaps the changes: it decreases by \\(5\\%\\) and increases by \\(20\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:d10-D"
      }
    ],
    "backward": "Multipliers for percentage change, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you scale quantities up and down with multipliers in proportion problems.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d10-B",
        "description": "Chose \\(1.26\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses \\(1.2\\) for the decrease.",
        "remediation": "A \\(20\\%\\) decrease has multiplier \\(0.8\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d10-C",
        "description": "Chose \\(0.85\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the percentages: +\\(5\\%\\) and \\(−20\\%\\) make \\(−15\\%\\).",
        "remediation": "The decrease is taken from the increased amount, so multiply the multipliers."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d10-D",
        "description": "Chose \\(1.14\\)",
        "rootCause": "Percentage Multiplier Misapplied — It swaps the changes: it decreases by \\(5\\%\\) and increases by \\(20\\%\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "tier": "C",
    "question": "A square photo has sides of \\(14\\) cm, correct to the nearest centimetre. What is the lower bound of its area?",
    "options": [
      {
        "text": "\\(169\\) cm²",
        "correct": false,
        "feedback": "Chose \\(169\\) cm². It uses \\(13\\) cm as the lower bound of the side. A length correct to the nearest centimetre can be at most \\(0.5\\) cm less.",
        "misconceptionId": "G9-BOUNDS:d11-A"
      },
      {
        "text": "\\(189\\) cm²",
        "correct": false,
        "feedback": "Chose \\(189\\) cm². It uses the lower bound for only one side. Both sides are at their smallest for the lower bound.",
        "misconceptionId": "G9-BOUNDS:d11-B"
      },
      {
        "text": "\\(195.5\\) cm²",
        "correct": false,
        "feedback": "Chose \\(195.5\\) cm². It takes \\(0.5\\) away from the area \\(196\\) cm². Take \\(0.5\\) cm from the side, then square.",
        "misconceptionId": "G9-AREA:d11-C"
      },
      {
        "text": "\\(182.25\\) cm²",
        "correct": true,
        "feedback": "Correct. The lower bound of the side is \\(14 − 0.5 = 13.5\\) cm. Area: \\(13.5 × 13.5 = 182.25\\) cm²."
      }
    ],
    "backward": "Upper and lower bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find bounds of perimeters and areas of compound shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d11-A",
        "description": "Chose \\(169\\) cm²",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses \\(13\\) cm as the lower bound of the side.",
        "remediation": "A length correct to the nearest centimetre can be at most \\(0.5\\) cm less."
      },
      {
        "misconceptionId": "G9-BOUNDS:d11-B",
        "description": "Chose \\(189\\) cm²",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bound for only one side.",
        "remediation": "Both sides are at their smallest for the lower bound."
      },
      {
        "misconceptionId": "G9-AREA:d11-C",
        "description": "Chose \\(195.5\\) cm²",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It takes \\(0.5\\) away from the area \\(196\\) cm².",
        "remediation": "Take \\(0.5\\) cm from the side, then square."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "tier": "C",
    "question": "The number of followers of a school page grows by \\(10\\%\\) each day. By what percentage has it grown altogether after \\(2\\) days?",
    "options": [
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). It is the growth in one day only.",
        "misconceptionId": "G9-WRONGQ:d12-A"
      },
      {
        "text": "\\(21\\%\\)",
        "correct": true,
        "feedback": "Correct. Multiplier: \\(1.1^{2} = 1.21\\). That is \\(121\\%\\) of the start, so it has grown by \\(21\\%\\)."
      },
      {
        "text": "\\(121\\%\\)",
        "correct": false,
        "feedback": "Chose \\(121\\%\\). It is the new size as a percentage of the start. The growth is the part above \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:d12-C"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). It adds \\(10\\%\\) for each day. Each day's growth is taken from the bigger amount, so multiply: \\(1.1^{2}\\).",
        "misconceptionId": "G9-MULTIPLIER:d12-D"
      }
    ],
    "backward": "Compound growth multipliers, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 7) you meet sequences that grow by the same amount or by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d12-A",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Wrong Value Reported — It is the growth in one day only.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-C",
        "description": "Chose \\(121\\%\\)",
        "rootCause": "Wrong Value Reported — It is the new size as a percentage of the start.",
        "remediation": "The growth is the part above \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d12-D",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(10\\%\\) for each day.",
        "remediation": "Each day's growth is taken from the bigger amount, so multiply: \\(1.1^{2}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "S",
    "question": "Estimate \\(28.2 ÷ 1.86\\) by rounding each number to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). It rounds \\(1.86\\) to \\(0.2\\) instead of \\(2\\). One significant figure keeps the place value of the first digit.",
        "misconceptionId": "G9-ROUND:d13-A"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(28.2 ≈ 30\\) and \\(1.86 ≈ 2\\), so the estimate is \\(30 ÷ 2 = 15\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It subtracts the rounded numbers. The question is a division.",
        "misconceptionId": "G9-ROUND:d13-C"
      },
      {
        "text": "\\(14.1\\)",
        "correct": false,
        "feedback": "Chose \\(14.1\\). It rounds only the divisor. The dividend \\(28.2\\) must also be rounded to \\(1\\) significant figure.",
        "misconceptionId": "G9-FACTORTHM:d13-D"
      }
    ],
    "backward": "Rounding before dividing, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a sensible accuracy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d13-A",
        "description": "Chose \\(150\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(1.86\\) to \\(0.2\\) instead of \\(2\\).",
        "remediation": "One significant figure keeps the place value of the first digit."
      },
      {
        "misconceptionId": "G9-ROUND:d13-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the rounded numbers.",
        "remediation": "The question is a division."
      },
      {
        "misconceptionId": "G9-FACTORTHM:d13-D",
        "description": "Chose \\(14.1\\)",
        "rootCause": "Factor Theorem Not Verified — It rounds only the divisor.",
        "remediation": "The dividend \\(28.2\\) must also be rounded to \\(1\\) significant figure."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "S",
    "question": "In a group of \\(800\\) visitors, \\(24\\%\\) arrive by train. How many visitors do not arrive by train?",
    "options": [
      {
        "text": "\\(608\\)",
        "correct": true,
        "feedback": "Correct. \\(24\\%\\) of \\(800\\) is \\(192\\), so \\(800 − 192 = 608\\) do not arrive by train."
      },
      {
        "text": "\\(992\\)",
        "correct": false,
        "feedback": "Chose \\(992\\). It adds the \\(24\\%\\) instead of taking it away.",
        "misconceptionId": "G9-OPSWAP:d14-B"
      },
      {
        "text": "\\(1920\\)",
        "correct": false,
        "feedback": "Chose \\(1920\\). It finds \\(24\\%\\) of \\(800\\) by dividing by \\(10\\) instead of \\(100\\).",
        "misconceptionId": "G9-MULTIPLIER:d14-C"
      },
      {
        "text": "\\(776\\)",
        "correct": false,
        "feedback": "Chose \\(776\\). It takes \\(24\\) off \\(800\\) instead of \\(24\\%\\) of \\(800\\).",
        "misconceptionId": "G9-MULTIPLIER:d14-D"
      }
    ],
    "backward": "Percentage of an amount and what is left, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you work out percentages of a total from a table of data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d14-B",
        "description": "Chose \\(992\\)",
        "rootCause": "Wrong Operation Substituted — It adds the \\(24\\%\\) instead of taking it away.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d14-C",
        "description": "Chose \\(1920\\)",
        "rootCause": "Percentage Multiplier Misapplied — It finds \\(24\\%\\) of \\(800\\) by dividing by \\(10\\) instead of \\(100\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d14-D",
        "description": "Chose \\(776\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(24\\) off \\(800\\) instead of \\(24\\%\\) of \\(800\\).",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Standard form",
    "tier": "C",
    "question": "Light travels at \\(3 × 10^{5}\\) km per second. A star is about \\(9 × 10^{13}\\) km from Earth. How long does the light take to arrive? Give your answer in standard form.",
    "options": [
      {
        "text": "\\(3 × 10^{18}\\) seconds",
        "correct": false,
        "feedback": "Chose \\(3 × 10^{18}\\) seconds. It adds the powers. A time is a distance divided by a speed, so subtract the powers.",
        "misconceptionId": "G9-INDEX:d15-A"
      },
      {
        "text": "\\(2.7 × 10^{19}\\) seconds",
        "correct": false,
        "feedback": "Chose \\(2.7 × 10^{19}\\) seconds. It multiplies the distance and the speed. Time is distance divided by speed.",
        "misconceptionId": "G9-RATE:d15-B"
      },
      {
        "text": "\\(3 × 10^{8}\\) seconds",
        "correct": true,
        "feedback": "Correct. time = distance ÷ speed = \\((9 × 10^{13}) ÷ (3 × 10^{5})\\), and \\(9 ÷ 3 = 3\\) with powers \\(13 − 5 = 8\\). The time is \\(3 × 10^{8}\\) seconds, which is about \\(9.5\\) years."
      },
      {
        "text": "\\(3 × 10^{−8}\\) seconds",
        "correct": false,
        "feedback": "Chose \\(3 × 10^{−8}\\) seconds. It subtracts the powers the wrong way round. Take the power of the speed away from the power of the distance.",
        "misconceptionId": "G9-ROUND:d15-D"
      }
    ],
    "backward": "Dividing in standard form, from Chapter 1 (Ch1).",
    "forward": "In a later chapter (Chapter 5) you divide quantities in standard form to find rates such as speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d15-A",
        "description": "Chose \\(3 × 10^{18}\\) seconds",
        "rootCause": "Exponent Rule Confused — It adds the powers.",
        "remediation": "A time is a distance divided by a speed, so subtract the powers."
      },
      {
        "misconceptionId": "G9-RATE:d15-B",
        "description": "Chose \\(2.7 × 10^{19}\\) seconds",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the distance and the speed.",
        "remediation": "Time is distance divided by speed."
      },
      {
        "misconceptionId": "G9-ROUND:d15-D",
        "description": "Chose \\(3 × 10^{−8}\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the powers the wrong way round.",
        "remediation": "Take the power of the speed away from the power of the distance."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "tier": "H",
    "question": "A price is increased by \\(10\\%\\) and then increased by \\(20\\%\\). It is now ₹\\(2640\\). What was the original price?",
    "options": [
      {
        "text": "₹\\(3484.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3484.80\\). It multiplies the final price by the overall multiplier. To go backwards, divide.",
        "misconceptionId": "G9-MULTIPLIER:d16-A"
      },
      {
        "text": "₹\\(2200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2200\\). It undoes only the second change. The first change must be undone as well.",
        "misconceptionId": "G9-REVERSE:d16-B"
      },
      {
        "text": "₹\\(2400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2400\\). It undoes only the first change. The second change must be undone as well.",
        "misconceptionId": "G9-REVERSE:d16-C"
      },
      {
        "text": "₹\\(2000\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.1 × 1.2 = 1.32\\), so the original price is ₹\\(2640 ÷ 1.32 =\\) ₹\\(2000\\)."
      }
    ],
    "backward": "Reversing a repeated change, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you work backwards from a scaled amount to the original by dividing by the multiplier.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d16-A",
        "description": "Chose ₹\\(3484.80\\)",
        "rootCause": "Percentage Multiplier Misapplied — It multiplies the final price by the overall multiplier.",
        "remediation": "To go backwards, divide."
      },
      {
        "misconceptionId": "G9-REVERSE:d16-B",
        "description": "Chose ₹\\(2200\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the second change.",
        "remediation": "The first change must be undone as well."
      },
      {
        "misconceptionId": "G9-REVERSE:d16-C",
        "description": "Chose ₹\\(2400\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the first change.",
        "remediation": "The second change must be undone as well."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "tier": "H",
    "question": "A ferry travels \\(70\\) kilometres, correct to the nearest \\(10\\) kilometres, in \\(2\\) hours, correct to the nearest hour. Work out the greatest possible average speed in kilometres per hour.",
    "options": [
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). It is the least possible speed, found with the smallest distance and the greatest time.",
        "misconceptionId": "G9-RATE:d17-A"
      },
      {
        "text": "\\(50\\)",
        "correct": true,
        "feedback": "Correct. The greatest speed uses the greatest distance and the least time: \\(75 ÷ 1.5 = 50\\) kilometres per hour."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It uses the greatest time. A speed is largest when the time is as small as possible.",
        "misconceptionId": "G9-COMPARE:d17-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). It divides the numbers as given, with no bounds.",
        "misconceptionId": "G9-BOUNDS:d17-D"
      }
    ],
    "backward": "Speed as distance over time, with formulae (Ch3).",
    "forward": "In a later chapter (Chapter 17) you find bounds of volumes worked out from rounded lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d17-A",
        "description": "Chose \\(26\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It is the least possible speed, found with the smallest distance and the greatest time.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-COMPARE:d17-C",
        "description": "Chose \\(30\\)",
        "rootCause": "Values Not Actually Compared — It uses the greatest time.",
        "remediation": "A speed is largest when the time is as small as possible."
      },
      {
        "misconceptionId": "G9-BOUNDS:d17-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It divides the numbers as given, with no bounds.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "tier": "H",
    "question": "Meera invests some money at \\(15\\%\\) compound interest per year. After \\(2\\) years it is worth ₹\\(52\\,900\\). How much was invested at the start?",
    "options": [
      {
        "text": "₹\\(40\\,000\\)",
        "correct": true,
        "feedback": "Correct. Each year the amount is multiplied by \\(1.15\\), so working back means dividing by \\(1.15\\) once for each of the \\(2\\) years. That takes ₹\\(52\\,900\\) back to ₹\\(40\\,000\\)."
      },
      {
        "text": "₹\\(37\\,030\\)",
        "correct": false,
        "feedback": "Chose ₹\\(37\\,030\\). It takes \\(2\\) lots of \\(15\\%\\) of the final amount off. The interest was earned on the smaller earlier amounts.",
        "misconceptionId": "G9-MULTIPLIER:d18-B"
      },
      {
        "text": "₹\\(38\\,220.25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(38\\,220.25\\). It takes \\(15\\%\\) off in each of the \\(2\\) years. Each year the interest was \\(15\\%\\) of the smaller earlier amount, so taking \\(15\\%\\) of the larger amount takes off too much.",
        "misconceptionId": "G9-MULTIPLIER:d18-C"
      },
      {
        "text": "₹\\(46\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(46\\,000\\). It divides by \\(1.15\\) once. The amount was multiplied by \\(1.15\\) in each of the \\(2\\) years, so it must be divided \\(2\\) times.",
        "misconceptionId": "G9-WRONGOP:d18-D"
      }
    ],
    "backward": "The multiplier and reverse percentages, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 9) you draw graphs of quantities that grow by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d18-B",
        "description": "Chose ₹\\(37\\,030\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(2\\) lots of \\(15\\%\\) of the final amount off.",
        "remediation": "The interest was earned on the smaller earlier amounts."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d18-C",
        "description": "Chose ₹\\(38\\,220.25\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(15\\%\\) off in each of the \\(2\\) years.",
        "remediation": "Each year the interest was \\(15\\%\\) of the smaller earlier amount, so taking \\(15\\%\\) of the larger amount takes off too much."
      },
      {
        "misconceptionId": "G9-WRONGOP:d18-D",
        "description": "Chose ₹\\(46\\,000\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(1.15\\) once.",
        "remediation": "The amount was multiplied by \\(1.15\\) in each of the \\(2\\) years, so it must be divided \\(2\\) times."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "tier": "H",
    "question": "To estimate \\(8.9 ÷ 67\\), Sana works out \\(9 ÷ 70\\). Both numbers were rounded up. Using the actual values, is this estimate an overestimate or an underestimate of the true value?",
    "options": [
      {
        "text": "It could be either; there is no way to tell",
        "correct": false,
        "feedback": "Chose \"It could be either; there is no way to tell\". Comparing how much each number changed does decide it here.",
        "misconceptionId": "G9-OTHER:d19-A"
      },
      {
        "text": "Exactly equal to the true value",
        "correct": false,
        "feedback": "Chose \"Exactly equal to the true value\". Rounding changes the numbers, so the estimate is not exact here.",
        "misconceptionId": "G9-ROUND:d19-B"
      },
      {
        "text": "An overestimate",
        "correct": false,
        "feedback": "Chose \"An overestimate\". Rounding both numbers the same way pulls the quotient in opposite directions, so the larger fraction change decides: the bottom number changed more.",
        "misconceptionId": "G9-ROUND:d19-C"
      },
      {
        "text": "An underestimate",
        "correct": true,
        "feedback": "Correct. The estimate is an underestimate: the bottom number changed by the larger fraction of its size, and that change decides the direction."
      }
    ],
    "backward": "Rounding each number and seeing the effect on a calculation, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 25) you estimate values read from graphs and round them sensibly.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d19-A",
        "description": "Chose It could be either; there is no way to tell",
        "rootCause": "Not Yet Grouped (Grade 9) — Comparing how much each number changed does decide it here.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-ROUND:d19-B",
        "description": "Chose Exactly equal to the true value",
        "rootCause": "Rounding or Significant Figures Error — Rounding changes the numbers, so the estimate is not exact here.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-ROUND:d19-C",
        "description": "Chose An overestimate",
        "rootCause": "Rounding or Significant Figures Error — Rounding both numbers the same way pulls the quotient in opposite directions, so the larger fraction change decides: the bottom number changed more.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "tier": "T",
    "question": "A savings rate rises from \\(8\\%\\) to \\(10\\%\\). Which statement is correct?",
    "options": [
      {
        "text": "It rose by \\(10\\) percentage points, which is a \\(25\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(10\\) percentage points, which is a \\(25\\%\\) increase\". It uses the new rate, \\(10\\%\\), as the rise. The rise is the difference between the two rates.",
        "misconceptionId": "G9-MULTIPLIER:d20-A"
      },
      {
        "text": "It rose by \\(2\\) percentage points, which is a \\(20\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(2\\) percentage points, which is a \\(20\\%\\) increase\". It divides by the new rate. A percentage increase compares the change with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:d20-B"
      },
      {
        "text": "It rose by \\(25\\) percentage points, which is a \\(2\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(25\\) percentage points, which is a \\(2\\%\\) increase\". It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:d20-C"
      },
      {
        "text": "It rose by \\(2\\) percentage points, which is a \\(25\\%\\) increase",
        "correct": true,
        "feedback": "Correct. The rise is \\(10 − 8 = 2\\) percentage points. Compared with the old rate, \\(2 ÷ 8 × 100 = 25\\%\\)."
      }
    ],
    "backward": "Percentages and the difference of two percentages, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 23) you write probabilities as percentages and compare them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d20-A",
        "description": "Chose It rose by \\(10\\) percentage points, which is a \\(25\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(25\\%\\) increase\".",
        "remediation": "It uses the new rate, \\(10\\%\\), as the rise. The rise is the difference between the two rates."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d20-B",
        "description": "Chose It rose by \\(2\\) percentage points, which is a \\(20\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(20\\%\\) increase\".",
        "remediation": "It divides by the new rate. A percentage increase compares the change with the old rate."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d20-C",
        "description": "Chose It rose by \\(25\\) percentage points, which is a \\(2\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(2\\%\\) increase\".",
        "remediation": "It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(21.5977\\) to \\(2\\) decimal places.",
    "options": [
      {
        "text": "\\(21.60\\)",
        "correct": true,
        "feedback": "Correct. The digit after the second decimal place is \\(7\\), so round up. \\(9 + 1 = 10\\) carries into the tenths, and the answer is \\(21.60\\)."
      },
      {
        "text": "\\(21.598\\)",
        "correct": false,
        "feedback": "Chose \\(21.598\\). It is correct to \\(3\\) decimal places. The question asks for \\(2\\).",
        "misconceptionId": "G9-ROUND:r1-B"
      },
      {
        "text": "\\(21.50\\)",
        "correct": false,
        "feedback": "Chose \\(21.50\\). It turns the \\(9\\) into \\(0\\) without carrying \\(1\\) into the tenths. Carrying gives \\(21.60\\).",
        "misconceptionId": "G9-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(21.59\\)",
        "correct": false,
        "feedback": "Chose \\(21.59\\). It cuts the number off after \\(2\\) decimal places. The next digit is at least \\(5\\), so it must round up.",
        "misconceptionId": "G9-ROUND:r1-D"
      }
    ],
    "backward": "Writing a decimal to a given number of places, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a sensible accuracy.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r1-B",
        "description": "Chose \\(21.598\\)",
        "rootCause": "Rounding or Significant Figures Error — It is correct to \\(3\\) decimal places.",
        "remediation": "The question asks for \\(2\\)."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:r1-C",
        "description": "Chose \\(21.50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It turns the \\(9\\) into \\(0\\) without carrying \\(1\\) into the tenths.",
        "remediation": "Carrying gives \\(21.60\\)."
      },
      {
        "misconceptionId": "G9-ROUND:r1-D",
        "description": "Chose \\(21.59\\)",
        "rootCause": "Rounding or Significant Figures Error — It cuts the number off after \\(2\\) decimal places.",
        "remediation": "The next digit is at least \\(5\\), so it must round up."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\(7.7 × 10^{−4} + 5.1 × 10^{−4}\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(1.28 × 10^{−5}\\)",
        "correct": false,
        "feedback": "Chose \\(1.28 × 10^{−5}\\). It moves the power the wrong way. Dividing the front by \\(10\\) means the power goes up by \\(1\\).",
        "misconceptionId": "G9-INDEX:r2-A"
      },
      {
        "text": "\\(1.28 × 10^{−4}\\)",
        "correct": false,
        "feedback": "Chose \\(1.28 × 10^{−4}\\). It changes the number in front but not the power. Dividing the front by \\(10\\) means the power must go up by \\(1\\).",
        "misconceptionId": "G9-INDEX:r2-B"
      },
      {
        "text": "\\(1.28 × 10^{−3}\\)",
        "correct": true,
        "feedback": "Correct. \\(7.7 + 5.1 = 12.8\\), which is \\(10\\) or more, so write \\(12.8 × 10^{−4} = 1.28 × 10^{−3}\\)."
      },
      {
        "text": "\\(12.8 × 10^{−4}\\)",
        "correct": false,
        "feedback": "Chose \\(12.8 × 10^{−4}\\). It is not in standard form. The number in front is \\(10\\) or more, so divide it by \\(10\\) and add \\(1\\) to the power.",
        "misconceptionId": "G9-STDFORM:r2-D"
      }
    ],
    "backward": "Adding numbers with the same power, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you work with very large and very small volumes and capacities in standard form.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r2-A",
        "description": "Chose \\(1.28 × 10^{−5}\\)",
        "rootCause": "Exponent Rule Confused — It moves the power the wrong way.",
        "remediation": "Dividing the front by \\(10\\) means the power goes up by \\(1\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r2-B",
        "description": "Chose \\(1.28 × 10^{−4}\\)",
        "rootCause": "Exponent Rule Confused — It changes the number in front but not the power.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\)."
      },
      {
        "misconceptionId": "G9-STDFORM:r2-D",
        "description": "Chose \\(12.8 × 10^{−4}\\)",
        "rootCause": "Standard Form Power-of-Ten Shift — It is not in standard form.",
        "remediation": "The number in front is \\(10\\) or more, so divide it by \\(10\\) and add \\(1\\) to the power."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A space probe travels at \\(2 × 10^{4}\\) km per hour. How long does it take to travel \\(7 × 10^{8}\\) km? Give your answer in standard form.",
    "options": [
      {
        "text": "\\(3.5 × 10^{4}\\) hours",
        "correct": true,
        "feedback": "Correct. time = distance ÷ speed = \\((7 × 10^{8}) ÷ (2 × 10^{4})\\), and \\(7 ÷ 2 = 3.5\\) with powers \\(8 − 4 = 4\\). The time is \\(3.5 × 10^{4}\\) hours."
      },
      {
        "text": "\\(3.5 × 10^{12}\\) hours",
        "correct": false,
        "feedback": "Chose \\(3.5 × 10^{12}\\) hours. It adds the powers. A time is the distance divided by the speed, so subtract the powers.",
        "misconceptionId": "G9-INDEX:r3-B"
      },
      {
        "text": "\\(14 × 10^{12}\\) hours",
        "correct": false,
        "feedback": "Chose \\(14 × 10^{12}\\) hours. It multiplies the distance and the speed. The time is the distance divided by the speed.",
        "misconceptionId": "G9-RATE:r3-C"
      },
      {
        "text": "\\(3.5 × 10^{−4}\\) hours",
        "correct": false,
        "feedback": "Chose \\(3.5 × 10^{−4}\\) hours. It subtracts the powers the wrong way round. Take the power of the speed away from the power of the distance.",
        "misconceptionId": "G9-ROUND:r3-D"
      }
    ],
    "backward": "Dividing in standard form, from Chapter 1 (Ch1).",
    "forward": "In a later chapter (Chapter 5) you divide quantities in standard form to find rates such as speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r3-B",
        "description": "Chose \\(3.5 × 10^{12}\\) hours",
        "rootCause": "Exponent Rule Confused — It adds the powers.",
        "remediation": "A time is the distance divided by the speed, so subtract the powers."
      },
      {
        "misconceptionId": "G9-RATE:r3-C",
        "description": "Chose \\(14 × 10^{12}\\) hours",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the distance and the speed.",
        "remediation": "The time is the distance divided by the speed."
      },
      {
        "misconceptionId": "G9-ROUND:r3-D",
        "description": "Chose \\(3.5 × 10^{−4}\\) hours",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the powers the wrong way round.",
        "remediation": "Take the power of the speed away from the power of the distance."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The length of a cycle route is \\(27\\) km, correct to the nearest kilometre. Its lower bound is \\(26.5\\) km and its upper bound is \\(27.5\\) km. Lakshmi says: \"The upper bound is a possible exact value.\" Divya says: \"The lower bound is a possible exact value.\" Who is correct?",
    "options": [
      {
        "text": "Neither is correct",
        "correct": false,
        "feedback": "Chose \"Neither is correct\". It rejects the lower bound. Exactly \\(26.5\\) rounds up to \\(27\\), so the lower bound is possible.",
        "misconceptionId": "G9-BOUNDS:r4-A"
      },
      {
        "text": "Both are correct",
        "correct": false,
        "feedback": "Chose \"Both are correct\". It accepts the upper bound as well. Exactly \\(27.5\\) would round up to \\(28\\), not to \\(27\\), so it is not possible.",
        "misconceptionId": "G9-BOUNDS:r4-B"
      },
      {
        "text": "Only Divya",
        "correct": true,
        "feedback": "Correct. \\(26.5\\) rounds up to \\(27\\), so the lower bound is possible. \\(27.5\\) rounds up to \\(28\\), so the upper bound is not possible. Only Divya is correct."
      },
      {
        "text": "Only Lakshmi",
        "correct": false,
        "feedback": "Chose \"Only Lakshmi\". It has the learners the wrong way round. Lakshmi says the upper bound is possible, but exactly \\(27.5\\) would round up to \\(28\\), not to \\(27\\).",
        "misconceptionId": "G9-ROUND:r4-D"
      }
    ],
    "backward": "The meaning of less than and less than or equal to, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter (Chapter 16) you find bounds of perimeters and areas of compound shapes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:r4-A",
        "description": "Chose Neither is correct",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It rejects the lower bound.",
        "remediation": "Exactly \\(26.5\\) rounds up to \\(27\\), so the lower bound is possible."
      },
      {
        "misconceptionId": "G9-BOUNDS:r4-B",
        "description": "Chose Both are correct",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It accepts the upper bound as well.",
        "remediation": "Exactly \\(27.5\\) would round up to \\(28\\), not to \\(27\\), so it is not possible."
      },
      {
        "misconceptionId": "G9-ROUND:r4-D",
        "description": "Chose Only Lakshmi",
        "rootCause": "Rounding or Significant Figures Error — It has the learners the wrong way round.",
        "remediation": "Lakshmi says the upper bound is possible, but exactly \\(27.5\\) would round up to \\(28\\), not to \\(27\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A square tile has sides of \\(8\\) cm, correct to the nearest centimetre. What is the lower bound of its area?",
    "options": [
      {
        "text": "\\(60\\) cm²",
        "correct": false,
        "feedback": "Chose \\(60\\) cm². It uses the lower bound for only one side. Both sides are at their smallest for the lower bound.",
        "misconceptionId": "G9-BOUNDS:r5-A"
      },
      {
        "text": "\\(56.25\\) cm²",
        "correct": true,
        "feedback": "Correct. The lower bound of the side is \\(8 − 0.5 = 7.5\\) cm. Area: \\(7.5 × 7.5 = 56.25\\) cm²."
      },
      {
        "text": "\\(49\\) cm²",
        "correct": false,
        "feedback": "Chose \\(49\\) cm². It uses \\(7\\) cm as the lower bound of the side. A length correct to the nearest centimetre can be at most \\(0.5\\) cm less.",
        "misconceptionId": "G9-BOUNDS:r5-C"
      },
      {
        "text": "\\(63.5\\) cm²",
        "correct": false,
        "feedback": "Chose \\(63.5\\) cm². It takes \\(0.5\\) away from the area \\(64\\) cm². Take \\(0.5\\) cm from the side, then square.",
        "misconceptionId": "G9-AREA:r5-D"
      }
    ],
    "backward": "Upper and lower bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 17) you find bounds of volumes worked out from rounded lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:r5-A",
        "description": "Chose \\(60\\) cm²",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bound for only one side.",
        "remediation": "Both sides are at their smallest for the lower bound."
      },
      {
        "misconceptionId": "G9-BOUNDS:r5-C",
        "description": "Chose \\(49\\) cm²",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses \\(7\\) cm as the lower bound of the side.",
        "remediation": "A length correct to the nearest centimetre can be at most \\(0.5\\) cm less."
      },
      {
        "misconceptionId": "G9-AREA:r5-D",
        "description": "Chose \\(63.5\\) cm²",
        "rootCause": "Area Under a Graph Taken as the Wrong Shape — It takes \\(0.5\\) away from the area \\(64\\) cm².",
        "remediation": "Take \\(0.5\\) cm from the side, then square."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A savings rate rises from \\(10\\%\\) to \\(20\\%\\). Which statement is correct?",
    "options": [
      {
        "text": "It rose by \\(10\\) percentage points, which is a \\(100\\%\\) increase",
        "correct": true,
        "feedback": "Correct. The rise is \\(20 − 10 = 10\\) percentage points. Compared with the old rate, \\(10 ÷ 10 × 100 = 100\\%\\)."
      },
      {
        "text": "It rose by \\(10\\) percentage points, which is a \\(50\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(10\\) percentage points, which is a \\(50\\%\\) increase\". It divides by the new rate. A percentage increase compares the change with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:r6-B"
      },
      {
        "text": "It rose by \\(100\\) percentage points, which is a \\(10\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(100\\) percentage points, which is a \\(10\\%\\) increase\". It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:r6-C"
      },
      {
        "text": "It rose by \\(20\\) percentage points, which is a \\(100\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(20\\) percentage points, which is a \\(100\\%\\) increase\". It uses the new rate, \\(20\\%\\), as the rise. The rise is the difference between the two rates.",
        "misconceptionId": "G9-MULTIPLIER:r6-D"
      }
    ],
    "backward": "Percentages and the difference of two percentages, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 24) you work out percentages of a total from a table of data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r6-B",
        "description": "Chose It rose by \\(10\\) percentage points, which is a \\(50\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(50\\%\\) increase\".",
        "remediation": "It divides by the new rate. A percentage increase compares the change with the old rate."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r6-C",
        "description": "Chose It rose by \\(100\\) percentage points, which is a \\(10\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(10\\%\\) increase\".",
        "remediation": "It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r6-D",
        "description": "Chose It rose by \\(20\\) percentage points, which is a \\(100\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(100\\%\\) increase\".",
        "remediation": "It uses the new rate, \\(20\\%\\), as the rise. The rise is the difference between the two rates."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "The rent of a flat is cut by \\(40\\%\\) and later increased by \\(40\\%\\). What is the overall change?",
    "options": [
      {
        "text": "An \\(84\\%\\) decrease",
        "correct": false,
        "feedback": "Chose \"An \\(84\\%\\) decrease\". It reads the multiplier \\(0.84\\) as the size of the decrease. \\(84\\%\\) is what is left; the decrease is \\(100\\% − 84\\% = 16\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:r7-A"
      },
      {
        "text": "No overall change",
        "correct": false,
        "feedback": "Chose \"No overall change\". It assumes the rise undoes the cut. The \\(40\\%\\) rise is taken from the smaller, cut amount, so it adds back less.",
        "misconceptionId": "G9-REARRANGE:r7-B"
      },
      {
        "text": "A \\(16\\%\\) increase",
        "correct": false,
        "feedback": "Chose A \\(16\\%\\) increase. It has the right size but the wrong direction. The overall multiplier \\(0.6 × 1.4 = 0.84\\) is less than \\(1\\).",
        "misconceptionId": "G9-WRONGQ:r7-C"
      },
      {
        "text": "A \\(16\\%\\) decrease",
        "correct": true,
        "feedback": "Correct. Multiply the multipliers: \\(0.6 × 1.4 = 0.84\\). That is \\(84\\%\\) of the start, so a \\(16\\%\\) decrease."
      }
    ],
    "backward": "Successive percentage changes, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you scale quantities up and down with multipliers in proportion problems.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r7-A",
        "description": "Chose An \\(84\\%\\) decrease",
        "rootCause": "Percentage Multiplier Misapplied — It reads the multiplier \\(0.84\\) as the size of the decrease.",
        "remediation": "\\(84\\%\\) is what is left; the decrease is \\(100\\% − 84\\% = 16\\%\\)."
      },
      {
        "misconceptionId": "G9-REARRANGE:r7-B",
        "description": "Chose No overall change",
        "rootCause": "Inverse Operations Applied in Wrong Order — It assumes the rise undoes the cut.",
        "remediation": "The \\(40\\%\\) rise is taken from the smaller, cut amount, so it adds back less."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-C",
        "description": "Chose A \\(16\\%\\) increase",
        "rootCause": "Wrong Value Reported — It has the right size but the wrong direction.",
        "remediation": "The overall multiplier \\(0.6 × 1.4 = 0.84\\) is less than \\(1\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A price is increased by \\(50\\%\\) and then decreased by \\(25\\%\\). It is now ₹\\(900\\). What was the original price?",
    "options": [
      {
        "text": "₹\\(800\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.5 × 0.75 = 1.125\\), so the original price is ₹\\(900 ÷ 1.125 =\\) ₹\\(800\\)."
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It undoes only the first change. The second change must be undone as well.",
        "misconceptionId": "G9-REVERSE:r8-B"
      },
      {
        "text": "₹\\(400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(400\\). It divides by the first multiplier twice. The second change has its own multiplier.",
        "misconceptionId": "G9-MULTIPLIER:r8-C"
      },
      {
        "text": "₹\\(720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(720\\). It adds the two percentages to make one change. The multipliers must be multiplied.",
        "misconceptionId": "G9-WRONGOP:r8-D"
      }
    ],
    "backward": "Reversing a repeated change, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you work backwards from a scaled amount to the original by dividing by the multiplier.",
    "misconceptions": [
      {
        "misconceptionId": "G9-REVERSE:r8-B",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Percentage Taken of the New Amount Instead of the Original — It undoes only the first change.",
        "remediation": "The second change must be undone as well."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r8-C",
        "description": "Chose ₹\\(400\\)",
        "rootCause": "Percentage Multiplier Misapplied — It divides by the first multiplier twice.",
        "remediation": "The second change has its own multiplier."
      },
      {
        "misconceptionId": "G9-WRONGOP:r8-D",
        "description": "Chose ₹\\(720\\)",
        "rootCause": "Wrong Operation Substituted — It adds the two percentages to make one change.",
        "remediation": "The multipliers must be multiplied."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Vikram invests some money at \\(10\\%\\) compound interest per year. After \\(2\\) years it is worth ₹\\(4840\\). How much was invested at the start?",
    "options": [
      {
        "text": "₹\\(4400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(4400\\). It divides by \\(1.1\\) once. The amount was multiplied by \\(1.1\\) in each of the \\(2\\) years, so it must be divided \\(2\\) times.",
        "misconceptionId": "G9-WRONGOP:r9-A"
      },
      {
        "text": "₹\\(3920.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3920.40\\). It takes \\(10\\%\\) off in each of the \\(2\\) years. Each year the interest was \\(10\\%\\) of the smaller earlier amount, so taking \\(10\\%\\) of the larger amount takes off too much.",
        "misconceptionId": "G9-MULTIPLIER:r9-B"
      },
      {
        "text": "₹\\(3872\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3872\\). It takes \\(2\\) lots of \\(10\\%\\) of the final amount off. The interest was earned on the smaller earlier amounts.",
        "misconceptionId": "G9-MULTIPLIER:r9-C"
      },
      {
        "text": "₹\\(4000\\)",
        "correct": true,
        "feedback": "Correct. Each year the amount is multiplied by \\(1.1\\), so working back means dividing by \\(1.1\\) once for each of the \\(2\\) years. That takes ₹\\(4840\\) back to ₹\\(4000\\)."
      }
    ],
    "backward": "Repeated multiplication, from Chapter 1 (Ch1).",
    "forward": "In a later chapter (Chapter 7) you meet sequences that grow by the same amount or by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r9-A",
        "description": "Chose ₹\\(4400\\)",
        "rootCause": "Wrong Operation Substituted — It divides by \\(1.1\\) once.",
        "remediation": "The amount was multiplied by \\(1.1\\) in each of the \\(2\\) years, so it must be divided \\(2\\) times."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r9-B",
        "description": "Chose ₹\\(3920.40\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(10\\%\\) off in each of the \\(2\\) years.",
        "remediation": "Each year the interest was \\(10\\%\\) of the smaller earlier amount, so taking \\(10\\%\\) of the larger amount takes off too much."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r9-C",
        "description": "Chose ₹\\(3872\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(2\\) lots of \\(10\\%\\) of the final amount off.",
        "remediation": "The interest was earned on the smaller earlier amounts."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "The number of fish in a lake falls by \\(10\\%\\) each year for \\(2\\) years. What is the overall percentage decrease over the \\(2\\) years?",
    "options": [
      {
        "text": "\\(81\\%\\)",
        "correct": false,
        "feedback": "Chose \\(81\\%\\). It is the final amount as a percentage of the start, \\(81\\%\\). The change is the difference from \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:r10-A"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). It adds the \\(10\\%\\) \\(2\\) times. Each change is on the new amount, so the overall change is less than \\(20\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:r10-B"
      },
      {
        "text": "\\(19\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(0.9^{2} = 0.81\\), so the overall decrease is \\(19\\%\\)."
      },
      {
        "text": "\\(190\\%\\)",
        "correct": false,
        "feedback": "Chose \\(190\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\).",
        "misconceptionId": "G9-DECIMAL:r10-D"
      }
    ],
    "backward": "Compound growth as one multiplier, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 9) you draw graphs of quantities that grow by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r10-A",
        "description": "Chose \\(81\\%\\)",
        "rootCause": "Wrong Value Reported — It is the final amount as a percentage of the start, \\(81\\%\\).",
        "remediation": "The change is the difference from \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:r10-B",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the \\(10\\%\\) \\(2\\) times.",
        "remediation": "Each change is on the new amount, so the overall change is less than \\(20\\%\\)."
      },
      {
        "misconceptionId": "G9-DECIMAL:r10-D",
        "description": "Chose \\(190\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(1000\\)."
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
  title: "Accuracy, Percentages and Growth — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every accuracy, percentages and growth cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic is timed: you have 25 minutes for its 20 questions, about 75 seconds each, so strategy matters. The re-check questions after it are not timed. Move quickly on the one-step questions. Slow down on traps, which look easy but hide a common pitfall: a percentage taken from the wrong amount, which end of a bound is included, a power of 10 that is out by one, a percentage points question that asks about a change in a rate, a cut and a rise of the same percentage that do not cancel. The challenge questions come near the end, so keep about 8 minutes for them. If an earlier question is eating your time, make your best choice and move on. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue.</p>",
  timedSeconds: 1500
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
