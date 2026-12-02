// Accuracy, Percentages and Growth — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-accuracy-percentages-growth-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch4AccuracyPercentagesGrowthL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-4-accuracy-percentages-growth";
const CHAPTER_NAME = "Accuracy, Percentages and Growth";
const LEVEL = 2;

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
    "question": "Round \\(18.957\\) to \\(1\\) decimal place.",
    "options": [
      {
        "text": "\\(19.0\\)",
        "correct": true,
        "feedback": "Correct. The digit after the first decimal place is \\(5\\), so round up. Each \\(9\\) that rounds up becomes \\(0\\) and carries \\(1\\) into the place before it, giving \\(19.0\\)."
      },
      {
        "text": "\\(18.96\\)",
        "correct": false,
        "feedback": "Chose \\(18.96\\). It is correct to \\(2\\) decimal places. The question asks for \\(1\\) decimal place.",
        "misconceptionId": "G9-ROUND:w1-B"
      },
      {
        "text": "\\(18.9\\)",
        "correct": false,
        "feedback": "Chose \\(18.9\\). It cuts the number off after \\(1\\) decimal place. The digit after is \\(5\\), so it must round up.",
        "misconceptionId": "G9-ROUND:w1-C"
      },
      {
        "text": "\\(18.0\\)",
        "correct": false,
        "feedback": "Chose \\(18.0\\). It writes zeros but forgets to carry \\(1\\) into the units. Rounding up the \\(9\\)s gives \\(19\\), not \\(18\\).",
        "misconceptionId": "G9-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Look at the digit just after the last place you keep. If it is \\(5\\) or more, the last kept digit goes up by \\(1\\). When that digit is a \\(9\\), it becomes \\(0\\) and \\(1\\) is carried to the column on its left.",
    "backward": "Place value and carrying when a column reaches ten, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you round to significant figures, and a carried \\(9\\) works the same way there.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:w1-B",
        "description": "Chose \\(18.96\\)",
        "rootCause": "Rounding or Significant Figures Error — It is correct to \\(2\\) decimal places.",
        "remediation": "The question asks for \\(1\\) decimal place."
      },
      {
        "misconceptionId": "G9-ROUND:w1-C",
        "description": "Chose \\(18.9\\)",
        "rootCause": "Rounding or Significant Figures Error — It cuts the number off after \\(1\\) decimal place.",
        "remediation": "The digit after is \\(5\\), so it must round up."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w1-D",
        "description": "Chose \\(18.0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It writes zeros but forgets to carry \\(1\\) into the units.",
        "remediation": "Rounding up the \\(9\\)s gives \\(19\\), not \\(18\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Write \\(\\frac{8}{25}\\) as a percentage.",
    "options": [
      {
        "text": "\\(320\\%\\)",
        "correct": false,
        "feedback": "Chose \\(320\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\).",
        "misconceptionId": "G9-DECIMAL:w2-A"
      },
      {
        "text": "\\(32\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(8 ÷ 25 = 0.32\\), and \\(0.32 × 100 = 32\\%\\)."
      },
      {
        "text": "\\(312.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(312.5\\%\\). It turns the fraction upside down.",
        "misconceptionId": "G9-FRACTION:w2-C"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(8\\%\\). It is the top of the fraction with a percent sign. The fraction must be divided out and multiplied by \\(100\\).",
        "misconceptionId": "G9-WRONGQ:w2-D"
      }
    ],
    "retryHint": "Divide the top number by the bottom number to get a decimal. Multiply that decimal by \\(100\\) to write it as a percentage.",
    "backward": "Converting fractions to percentages, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you turn a ratio of two amounts into a percentage increase.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DECIMAL:w2-A",
        "description": "Chose \\(320\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(1000\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:w2-C",
        "description": "Chose \\(312.5\\%\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It turns the fraction upside down.",
        "remediation": "Over a common denominator, multiply each top by what its bottom was multiplied by; divide by a fraction by multiplying by its reciprocal."
      },
      {
        "misconceptionId": "G9-WRONGQ:w2-D",
        "description": "Chose \\(8\\%\\)",
        "rootCause": "Wrong Value Reported — It is the top of the fraction with a percent sign.",
        "remediation": "The fraction must be divided out and multiplied by \\(100\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\((1.2 × 10^{3}) × (2 × 10^{−3})\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(3.2 × 10^{0}\\)",
        "correct": false,
        "feedback": "Chose \\(3.2 × 10^{0}\\). It adds the numbers in front. They must be multiplied.",
        "misconceptionId": "G9-WRONGOP:w3-A"
      },
      {
        "text": "\\(2.4 × 10^{−9}\\)",
        "correct": false,
        "feedback": "Chose \\(2.4 × 10^{−9}\\). It multiplies the powers of \\(10\\). When you multiply powers of the same base you add the powers.",
        "misconceptionId": "G9-WRONGOP:w3-B"
      },
      {
        "text": "\\(2.4 × 10^{0}\\)",
        "correct": true,
        "feedback": "Correct. \\(1.2 × 2 = 2.4\\), and \\(3 + (−3) = 0\\), so the answer is \\(2.4 × 10^{0}\\)."
      },
      {
        "text": "\\(2.4 × 10^{1}\\)",
        "correct": false,
        "feedback": "Chose \\(2.4 × 10^{1}\\). It adds an extra \\(1\\) to the power. The numbers in front multiply to less than \\(10\\), so no adjustment is needed.",
        "misconceptionId": "G9-INDEX:w3-D"
      }
    ],
    "retryHint": "Multiply the front numbers. Separately, add the powers of \\(10\\). Then check the front number is still at least \\(1\\) and less than \\(10\\).",
    "backward": "Adding powers when multiplying, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter the same law is used to find the size of a total from a rate.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w3-A",
        "description": "Chose \\(3.2 × 10^{0}\\)",
        "rootCause": "Wrong Operation Substituted — It adds the numbers in front.",
        "remediation": "They must be multiplied."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-B",
        "description": "Chose \\(2.4 × 10^{−9}\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the powers of \\(10\\).",
        "remediation": "When you multiply powers of the same base you add the powers."
      },
      {
        "misconceptionId": "G9-INDEX:w3-D",
        "description": "Chose \\(2.4 × 10^{1}\\)",
        "rootCause": "Exponent Rule Confused — It adds an extra \\(1\\) to the power.",
        "remediation": "The numbers in front multiply to less than \\(10\\), so no adjustment is needed."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(50\\%\\) reduction, the sale price of a notebook is ₹\\(120\\). What was the price before the reduction?",
    "options": [
      {
        "text": "₹\\(240\\)",
        "correct": true,
        "feedback": "Correct. The sale price is \\(50\\%\\) of the old price, so the old price is ₹\\(120 ÷ 0.5 =\\) ₹\\(240\\)."
      },
      {
        "text": "₹\\(60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(60\\). It takes a further \\(50\\%\\) off the new amount. The original is larger than the new amount.",
        "misconceptionId": "G9-MULTIPLIER:w4-B"
      },
      {
        "text": "₹\\(180\\)",
        "correct": false,
        "feedback": "Chose ₹\\(180\\). It adds \\(50\\%\\) to the new amount. The new amount is \\(50\\%\\) of the original, so divide by \\(50\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:w4-C"
      },
      {
        "text": "₹\\(80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(80\\). It divides by \\(150\\%\\). The new amount is \\(50\\%\\) of the original, so divide by \\(50\\%\\).",
        "misconceptionId": "G9-MULTIPLIER:w4-D"
      }
    ],
    "retryHint": "The new amount is the original multiplied by \\(100\\%\\) minus the decrease. Write that as a decimal and divide the new amount by it.",
    "backward": "Percentage decrease and the multiplier, earlier in this chapter.",
    "forward": "Later in this chapter you reverse two successive changes in the right order.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w4-B",
        "description": "Chose ₹\\(60\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes a further \\(50\\%\\) off the new amount.",
        "remediation": "The original is larger than the new amount."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w4-C",
        "description": "Chose ₹\\(180\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(50\\%\\) to the new amount.",
        "remediation": "The new amount is \\(50\\%\\) of the original, so divide by \\(50\\%\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w4-D",
        "description": "Chose ₹\\(80\\)",
        "rootCause": "Percentage Multiplier Misapplied — It divides by \\(150\\%\\).",
        "remediation": "The new amount is \\(50\\%\\) of the original, so divide by \\(50\\%\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The mass of a bag of sugar is \\(4.81\\) kg, correct to \\(2\\) decimal places. What is the upper bound of this measurement?",
    "options": [
      {
        "text": "\\(4.8105\\) kg",
        "correct": false,
        "feedback": "Chose \\(4.8105\\) kg. It adds only \\(0.0005\\). Half the rounding unit, \\(0.005\\), must be added.",
        "misconceptionId": "G9-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(4.815\\) kg",
        "correct": true,
        "feedback": "Correct. The rounding unit is \\(0.01\\), so half of it is \\(0.005\\). The upper bound is \\(4.81 + 0.005 = 4.815\\) kg."
      },
      {
        "text": "\\(4.82\\) kg",
        "correct": false,
        "feedback": "Chose \\(4.82\\) kg. It adds a whole unit, \\(0.01\\), instead of half a unit.",
        "misconceptionId": "G9-BOUNDS:w5-C"
      },
      {
        "text": "\\(4.805\\) kg",
        "correct": false,
        "feedback": "Chose \\(4.805\\) kg. It is the lower bound, not the upper bound.",
        "misconceptionId": "G9-WRONGQ:w5-D"
      }
    ],
    "retryHint": "Find the rounding unit first, such as \\(1\\) or \\(0.1\\). Halve it, then add that half to the measurement.",
    "backward": "Half the rounding unit, earlier in this chapter.",
    "forward": "Later in this chapter an upper bound is the first step in bounding a quotient.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:w5-A",
        "description": "Chose \\(4.8105\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds only \\(0.0005\\).",
        "remediation": "Half the rounding unit, \\(0.005\\), must be added."
      },
      {
        "misconceptionId": "G9-BOUNDS:w5-C",
        "description": "Chose \\(4.82\\) kg",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It adds a whole unit, \\(0.01\\), instead of half a unit.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-WRONGQ:w5-D",
        "description": "Chose \\(4.805\\) kg",
        "rootCause": "Wrong Value Reported — It is the lower bound, not the upper bound.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(4000\\) earns ₹\\(720\\) simple interest in \\(3\\) years. What is the rate of interest per year?",
    "options": [
      {
        "text": "\\(6\\%\\)",
        "correct": true,
        "feedback": "Correct. The interest each year is ₹\\(720 ÷ 3 =\\) ₹\\(240\\), and \\(240 ÷ 4000 × 100 = 6\\%\\)."
      },
      {
        "text": "\\(0.06\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.06\\%\\). It is a decimal. It must be multiplied by \\(100\\) to give a percentage.",
        "misconceptionId": "G9-MULTIPLIER:w6-B"
      },
      {
        "text": "\\(18\\%\\)",
        "correct": false,
        "feedback": "Chose \\(18\\%\\). It is the interest over all \\(3\\) years as a percentage of ₹\\(4000\\). The rate is per year, so divide by \\(3\\).",
        "misconceptionId": "G9-GROWTH:w6-C"
      },
      {
        "text": "\\(54\\%\\)",
        "correct": false,
        "feedback": "Chose \\(54\\%\\). It multiplies by \\(3\\) instead of dividing. The interest over \\(3\\) years is more than one year of interest.",
        "misconceptionId": "G9-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Find the interest for one year by dividing the total interest by the number of years. Then write that as a percentage of the amount invested.",
    "backward": "Rearranging a formula, from Chapter 3 (Ch3).",
    "forward": "Later in this chapter you find a compound growth rate from a starting value and a final value.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w6-B",
        "description": "Chose \\(0.06\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is a decimal.",
        "remediation": "It must be multiplied by \\(100\\) to give a percentage."
      },
      {
        "misconceptionId": "G9-GROWTH:w6-C",
        "description": "Chose \\(18\\%\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the interest over all \\(3\\) years as a percentage of ₹\\(4000\\).",
        "remediation": "The rate is per year, so divide by \\(3\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:w6-D",
        "description": "Chose \\(54\\%\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(3\\) instead of dividing.",
        "remediation": "The interest over \\(3\\) years is more than one year of interest."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "By what single number should an amount be multiplied to increase it by \\(45\\%\\)?",
    "options": [
      {
        "text": "\\(0.55\\)",
        "correct": false,
        "feedback": "Chose \\(0.55\\). It is the multiplier for a decrease.",
        "misconceptionId": "G9-WRONGQ:w7-A"
      },
      {
        "text": "\\(1.45\\)",
        "correct": true,
        "feedback": "Correct. The original amount is \\(100\\% = 1\\) and the increase is \\(45\\% = 0.45\\), so the multiplier is \\(1 + 0.45 = 1.45\\)."
      },
      {
        "text": "\\(0.45\\)",
        "correct": false,
        "feedback": "Chose \\(0.45\\). It is \\(45\\%\\) as a decimal. That is the increase only; the original \\(100\\%\\) must be added.",
        "misconceptionId": "G9-MULTIPLIER:w7-C"
      },
      {
        "text": "\\(1.045\\)",
        "correct": false,
        "feedback": "Chose \\(1.045\\). It is \\(4.5\\%\\) more, not \\(45\\%\\) more.",
        "misconceptionId": "G9-MULTIPLIER:w7-D"
      }
    ],
    "retryHint": "Add the percentage increase to \\(100\\). Then divide that total by \\(100\\) to get the multiplier.",
    "backward": "Decimals and percentages, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the multiplier is raised to a power for repeated increases.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w7-A",
        "description": "Chose \\(0.55\\)",
        "rootCause": "Wrong Value Reported — It is the multiplier for a decrease.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w7-C",
        "description": "Chose \\(0.45\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is \\(45\\%\\) as a decimal.",
        "remediation": "That is the increase only; the original \\(100\\%\\) must be added."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w7-D",
        "description": "Chose \\(1.045\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is \\(4.5\\%\\) more, not \\(45\\%\\) more.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A quantity is increased by \\(20\\%\\) and then increased by \\(20\\%\\). By what single number is it multiplied overall?",
    "options": [
      {
        "text": "\\(1.4\\)",
        "correct": false,
        "feedback": "Chose \\(1.4\\). It adds the two percentage changes. The multipliers must be multiplied, not the percentages added.",
        "misconceptionId": "G9-MULTIPLIER:w8-A"
      },
      {
        "text": "\\(1.2\\)",
        "correct": false,
        "feedback": "Chose \\(1.2\\). It is only the multiplier for the second change. The first change must be included.",
        "misconceptionId": "G9-MULTIPLIER:w8-B"
      },
      {
        "text": "\\(2.4\\)",
        "correct": false,
        "feedback": "Chose \\(2.4\\). It adds the two multipliers. They must be multiplied.",
        "misconceptionId": "G9-MULTIPLIER:w8-C"
      },
      {
        "text": "\\(1.44\\)",
        "correct": true,
        "feedback": "Correct. The first change multiplies by \\(1.2\\) and the second by \\(1.2\\), so overall it is multiplied by \\(1.2 × 1.2 = 1.44\\)."
      }
    ],
    "retryHint": "Convert each percentage change into a multiplier first. Then multiply the two multipliers together.",
    "backward": "Finding a multiplier, earlier in this chapter.",
    "forward": "Later in this chapter you use the single multiplier for two changes to find an overall percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:w8-A",
        "description": "Chose \\(1.4\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the two percentage changes.",
        "remediation": "The multipliers must be multiplied, not the percentages added."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w8-B",
        "description": "Chose \\(1.2\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is only the multiplier for the second change.",
        "remediation": "The first change must be included."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:w8-C",
        "description": "Chose \\(2.4\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the two multipliers.",
        "remediation": "They must be multiplied."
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
    "question": "A stadium records \\(9500\\) spectators. A newspaper rounds this to the nearest \\(1000\\), using the rule that a number exactly half way rounds up. What number does the newspaper print?",
    "options": [
      {
        "text": "\\(10\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(9500\\) is exactly half way between \\(9000\\) and \\(10\\,000\\). By the rounding rule, half rounds up, so the answer is \\(10\\,000\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It drops the zeros. The place value must stay.",
        "misconceptionId": "G9-OTHER:d1-B"
      },
      {
        "text": "\\(9500\\)",
        "correct": false,
        "feedback": "Chose \\(9500\\). It leaves the number unchanged. It has not been rounded.",
        "misconceptionId": "G9-ROUND:d1-C"
      },
      {
        "text": "\\(9000\\)",
        "correct": false,
        "feedback": "Chose \\(9000\\). It rounds a number that ends in exactly half down. Half rounds up, to the larger value.",
        "misconceptionId": "G9-ROUND:d1-D"
      }
    ],
    "backward": "Rounding to a given place value, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter half of a rounding unit gives the greatest possible error.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d1-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It drops the zeros.",
        "remediation": "The place value must stay."
      },
      {
        "misconceptionId": "G9-ROUND:d1-C",
        "description": "Chose \\(9500\\)",
        "rootCause": "Rounding or Significant Figures Error — It leaves the number unchanged.",
        "remediation": "It has not been rounded."
      },
      {
        "misconceptionId": "G9-ROUND:d1-D",
        "description": "Chose \\(9000\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds a number that ends in exactly half down.",
        "remediation": "Half rounds up, to the larger value."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "The price of an item goes up from ₹\\(500\\) to ₹\\(875\\). Work out the percentage increase.",
    "options": [
      {
        "text": "\\(375\\%\\)",
        "correct": false,
        "feedback": "Chose \\(375\\%\\). It is the change, \\(375\\), written with a percent sign. It must be divided by the original value and multiplied by \\(100\\).",
        "misconceptionId": "G9-SIGN:d2-A"
      },
      {
        "text": "\\(7.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7.5\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(10\\).",
        "misconceptionId": "G9-DECIMAL:d2-B"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": true,
        "feedback": "Correct. The increase is \\(875 − 500 = 375\\). As a percentage of the original, \\(375 ÷ 500 × 100 = 75\\%\\)."
      },
      {
        "text": "\\(175\\%\\)",
        "correct": false,
        "feedback": "Chose \\(175\\%\\). It is the new value as a percentage of the original, \\(875\\) out of \\(500\\). The change is the part over \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:d2-D"
      }
    ],
    "backward": "Finding an increase as a fraction of the original, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the same method finds the percentage profit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:d2-A",
        "description": "Chose \\(375\\%\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the change, \\(375\\), written with a percent sign.",
        "remediation": "It must be divided by the original value and multiplied by \\(100\\)."
      },
      {
        "misconceptionId": "G9-DECIMAL:d2-B",
        "description": "Chose \\(7.5\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(10\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d2-D",
        "description": "Chose \\(175\\%\\)",
        "rootCause": "Wrong Value Reported — It is the new value as a percentage of the original, \\(875\\) out of \\(500\\).",
        "remediation": "The change is the part over \\(100\\%\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\((6 × 10^{6}) × (8 × 10^{6})\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(4.8 × 10^{11}\\)",
        "correct": false,
        "feedback": "Chose \\(4.8 × 10^{11}\\). It moves the power the wrong way. Dividing the front by \\(10\\) means the power must go up by \\(1\\), not down.",
        "misconceptionId": "G9-INDEX:d3-A"
      },
      {
        "text": "\\(4.8 × 10^{13}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 8 = 48\\) and the powers add to \\(12\\), so the product is \\(48 × 10^{12} = 4.8 × 10^{13}\\)."
      },
      {
        "text": "\\(4.8 × 10^{37}\\)",
        "correct": false,
        "feedback": "Chose \\(4.8 × 10^{37}\\). It multiplies the powers, \\(6 × 6\\). When multiplying, add the powers.",
        "misconceptionId": "G9-INDEX:d3-C"
      },
      {
        "text": "\\(4.8 × 10^{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4.8 × 10^{12}\\). It changes the number in front but not the power. Dividing the front by \\(10\\) means the power must go up by \\(1\\).",
        "misconceptionId": "G9-INDEX:d3-D"
      }
    ],
    "backward": "The laws of indices, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter the answer is often a big front number that has to be adjusted again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d3-A",
        "description": "Chose \\(4.8 × 10^{11}\\)",
        "rootCause": "Exponent Rule Confused — It moves the power the wrong way.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\), not down."
      },
      {
        "misconceptionId": "G9-INDEX:d3-C",
        "description": "Chose \\(4.8 × 10^{37}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the powers, \\(6 × 6\\).",
        "remediation": "When multiplying, add the powers."
      },
      {
        "misconceptionId": "G9-INDEX:d3-D",
        "description": "Chose \\(4.8 × 10^{12}\\)",
        "rootCause": "Exponent Rule Confused — It changes the number in front but not the power.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "The price of a flight increases by \\(25\\%\\) and then decreases by \\(10\\%\\). What is the overall change compared with the start?",
    "options": [
      {
        "text": "An increase of \\(12.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.25 × 0.9 = 1.125\\), which is a rise of \\(12.5\\%\\)."
      },
      {
        "text": "An increase of \\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \"An increase of \\(15\\%\\)\". It adds the two changes, +\\(25\\%\\) and \\(−10\\%\\). The second change is on a different amount, so it does not cancel the first.",
        "misconceptionId": "G9-MULTIPLIER:d4-B"
      },
      {
        "text": "A decrease of \\(12.5\\%\\)",
        "correct": false,
        "feedback": "Chose A decrease of \\(12.5\\%\\). It has the right size of change in the wrong direction.",
        "misconceptionId": "G9-MULTIPLIER:d4-C"
      },
      {
        "text": "A decrease of \\(10\\%\\)",
        "correct": false,
        "feedback": "Chose A decrease of \\(10\\%\\). It is only the second change. The first change must be included.",
        "misconceptionId": "G9-PARTIAL:d4-D"
      }
    ],
    "backward": "An increase followed by a decrease, earlier in this chapter.",
    "forward": "Later in this chapter you explain why an increase and a decrease of the same size do not cancel.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d4-B",
        "description": "Chose An increase of \\(15\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the two changes, +\\(25\\%\\) and \\(−10\\%\\).",
        "remediation": "The second change is on a different amount, so it does not cancel the first."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d4-C",
        "description": "Chose A decrease of \\(12.5\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It has the right size of change in the wrong direction.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-PARTIAL:d4-D",
        "description": "Chose A decrease of \\(10\\%\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is only the second change.",
        "remediation": "The first change must be included."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The mass of a loaded van is \\(3300\\) kg, correct to the nearest \\(100\\) kilograms. If \\(x\\) is the exact measurement in kg, which inequality shows the possible values of \\(x\\)?",
    "options": [
      {
        "text": "\\(3250 ≤ x &lt; 3350\\)",
        "correct": true,
        "feedback": "Correct. Half of the rounding unit \\(100\\) is \\(50\\), so the range runs from \\(3300 − 50 = 3250\\) up to, but not including, \\(3300 + 50 = 3350\\). So \\(3250 ≤ x &lt; 3350\\)."
      },
      {
        "text": "\\(3250 ≤ x ≤ 3350\\)",
        "correct": false,
        "feedback": "Chose \\(3250 ≤ x ≤ 3350\\). It includes the upper bound. A value equal to the upper bound would round up, so it is not included.",
        "misconceptionId": "G9-BOUNDS:d5-B"
      },
      {
        "text": "\\(3250 &lt; x ≤ 3350\\)",
        "correct": false,
        "feedback": "Chose \\(3250 &lt; x ≤ 3350\\). It has the signs the wrong way round. The lower bound is included and the upper bound is not.",
        "misconceptionId": "G9-ROUND:d5-C"
      },
      {
        "text": "\\(3200 ≤ x &lt; 3400\\)",
        "correct": false,
        "feedback": "Chose \\(3200 ≤ x &lt; 3400\\). It uses a whole unit, \\(100\\), either side of the measurement instead of half a unit.",
        "misconceptionId": "G9-BOUNDS:d5-D"
      }
    ],
    "backward": "Rounding to the nearest unit and the error interval, earlier in this chapter.",
    "forward": "Later in this chapter you use the interval to test whether a value could have been measured.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d5-B",
        "description": "Chose \\(3250 ≤ x ≤ 3350\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It includes the upper bound.",
        "remediation": "A value equal to the upper bound would round up, so it is not included."
      },
      {
        "misconceptionId": "G9-ROUND:d5-C",
        "description": "Chose \\(3250 &lt; x ≤ 3350\\)",
        "rootCause": "Rounding or Significant Figures Error — It has the signs the wrong way round.",
        "remediation": "The lower bound is included and the upper bound is not."
      },
      {
        "misconceptionId": "G9-BOUNDS:d5-D",
        "description": "Chose \\(3200 ≤ x &lt; 3400\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses a whole unit, \\(100\\), either side of the measurement instead of half a unit.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Imran invests ₹\\(10\\,000\\) at \\(8\\%\\) compound interest per year for \\(3\\) years. How much interest is earned?",
    "options": [
      {
        "text": "₹\\(12\\,597.12\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12\\,597.12\\). It is the total amount at the end. The interest is the amount minus the money first invested.",
        "misconceptionId": "G9-GROWTH:d6-A"
      },
      {
        "text": "₹\\(2400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2400\\). It is the simple interest. With compound interest the later years earn interest on interest too.",
        "misconceptionId": "G9-GROWTH:d6-B"
      },
      {
        "text": "₹\\(2597.12\\)",
        "correct": true,
        "feedback": "Correct. After \\(3\\) years the amount is ₹\\(10\\,000 × 1.08^{3} =\\) ₹\\(12\\,597.12\\). The interest is ₹\\(12\\,597.12 −\\) ₹\\(10\\,000 =\\) ₹\\(2597.12\\)."
      },
      {
        "text": "₹\\(22\\,400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(22\\,400\\). It multiplies the one-year amount by \\(3\\) and then takes away the ₹\\(10\\,000\\) invested. The growth multiplier must be raised to the power \\(3\\), not multiplied by \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d6-D"
      }
    ],
    "backward": "Compound interest as a final amount minus the original, earlier in this chapter.",
    "forward": "Later in this chapter you compare the interest under simple and compound interest.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GROWTH:d6-A",
        "description": "Chose ₹\\(12\\,597.12\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the total amount at the end.",
        "remediation": "The interest is the amount minus the money first invested."
      },
      {
        "misconceptionId": "G9-GROWTH:d6-B",
        "description": "Chose ₹\\(2400\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the simple interest.",
        "remediation": "With compound interest the later years earn interest on interest too."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-D",
        "description": "Chose ₹\\(22\\,400\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the one-year amount by \\(3\\) and then takes away the ₹\\(10\\,000\\) invested.",
        "remediation": "The growth multiplier must be raised to the power \\(3\\), not multiplied by \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "A road is \\(88\\,098\\) metres long. Give this number to \\(2\\) significant figures.",
    "options": [
      {
        "text": "\\(8800\\) m",
        "correct": false,
        "feedback": "Chose \\(8800\\) m. It has the right figures but the wrong place value. The zeros must stay.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(88\\,100\\) m",
        "correct": false,
        "feedback": "Chose \\(88\\,100\\) m. It is correct to \\(3\\) significant figures. The question asks for \\(2\\).",
        "misconceptionId": "G9-ROUND:d7-B"
      },
      {
        "text": "\\(90\\,000\\) m",
        "correct": false,
        "feedback": "Chose \\(90\\,000\\) m. It is correct to \\(1\\) significant figure, which is one too few.",
        "misconceptionId": "G9-ROUND:d7-C"
      },
      {
        "text": "\\(88\\,000\\) m",
        "correct": true,
        "feedback": "Correct. Keep \\(2\\) significant figures of \\(88\\,098\\) and look at the next digit, \\(0\\). The value is \\(88\\,000\\) m."
      }
    ],
    "backward": "Significant figures in measurements, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter the accuracy of a measurement controls the accuracy of anything calculated from it.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(8800\\) m",
        "rootCause": "Wrong Value Reported — It has the right figures but the wrong place value.",
        "remediation": "The zeros must stay."
      },
      {
        "misconceptionId": "G9-ROUND:d7-B",
        "description": "Chose \\(88\\,100\\) m",
        "rootCause": "Rounding or Significant Figures Error — It is correct to \\(3\\) significant figures.",
        "remediation": "The question asks for \\(2\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d7-C",
        "description": "Chose \\(90\\,000\\) m",
        "rootCause": "Rounding or Significant Figures Error — It is correct to \\(1\\) significant figure, which is one too few.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Vikram buys a cricket ball for ₹\\(60\\) and sells it for ₹\\(75\\). What is the percentage profit?",
    "options": [
      {
        "text": "\\(125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(125\\%\\). It is the selling price as a percentage of the cost price. The profit is only the part above \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:d8-A"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). It is the cost price as a percentage of the selling price: \\(60 ÷ 75 × 100 = 80\\%\\). Find the profit first and compare it with the cost price.",
        "misconceptionId": "G9-WRONGQ:d8-B"
      },
      {
        "text": "\\(250\\%\\)",
        "correct": false,
        "feedback": "Chose \\(250\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\).",
        "misconceptionId": "G9-DECIMAL:d8-C"
      },
      {
        "text": "\\(25\\%\\)",
        "correct": true,
        "feedback": "Correct. The profit is ₹\\(75 −\\) ₹\\(60 =\\) ₹\\(15\\). As a percentage of the cost price, \\(15 ÷ 60 × 100 = 25\\%\\)."
      }
    ],
    "backward": "Percentage profit, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you work backwards from a final amount to the original amount.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d8-A",
        "description": "Chose \\(125\\%\\)",
        "rootCause": "Wrong Value Reported — It is the selling price as a percentage of the cost price.",
        "remediation": "The profit is only the part above \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d8-B",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Value Reported — It is the cost price as a percentage of the selling price: \\(60 ÷ 75 × 100 = 80\\%\\).",
        "remediation": "Find the profit first and compare it with the cost price."
      },
      {
        "misconceptionId": "G9-DECIMAL:d8-C",
        "description": "Chose \\(250\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(1000\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\((5.6 × 10^{10}) ÷ (4 × 10^{2})\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(1.6 × 10^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1.6 × 10^{8}\\). It subtracts the numbers in front. They must be divided.",
        "misconceptionId": "G9-WRONGOP:d9-A"
      },
      {
        "text": "\\(1.4 × 10^{−8}\\)",
        "correct": false,
        "feedback": "Chose \\(1.4 × 10^{−8}\\). It subtracts the powers the wrong way round. Take the power of the bottom number away from the power of the top number.",
        "misconceptionId": "G9-ROUND:d9-B"
      },
      {
        "text": "\\(1.4 × 10^{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(5.6 ÷ 4 = 1.4\\), and \\(10 − 2 = 8\\), so the answer is \\(1.4 × 10^{8}\\)."
      },
      {
        "text": "\\(1.4 × 10^{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1.4 × 10^{12}\\). It adds the powers. When you divide powers of the same base you subtract the powers.",
        "misconceptionId": "G9-INDEX:d9-D"
      }
    ],
    "backward": "Dividing powers of the same base, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you divide standard-form quantities to find a time from a distance and a speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d9-A",
        "description": "Chose \\(1.6 × 10^{8}\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts the numbers in front.",
        "remediation": "They must be divided."
      },
      {
        "misconceptionId": "G9-ROUND:d9-B",
        "description": "Chose \\(1.4 × 10^{−8}\\)",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the powers the wrong way round.",
        "remediation": "Take the power of the bottom number away from the power of the top number."
      },
      {
        "misconceptionId": "G9-INDEX:d9-D",
        "description": "Chose \\(1.4 × 10^{12}\\)",
        "rootCause": "Exponent Rule Confused — It adds the powers.",
        "remediation": "When you divide powers of the same base you subtract the powers."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "Sana has ₹\\(2000\\). The amount is increased by \\(20\\%\\) and then decreased by \\(10\\%\\). What is the final amount?",
    "options": [
      {
        "text": "₹\\(1800\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1800\\). It applies only the second change.",
        "misconceptionId": "G9-PARTIAL:d10-A"
      },
      {
        "text": "₹\\(2160\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.2 × 0.9 = 1.08\\), so the final amount is ₹\\(2000 × 1.08 =\\) ₹\\(2160\\)."
      },
      {
        "text": "₹\\(2200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2200\\). It adds the two percentages to make one change of \\(10\\%\\). The second change is on the new amount.",
        "misconceptionId": "G9-MULTIPLIER:d10-C"
      },
      {
        "text": "₹\\(2400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2400\\). It applies only the first change.",
        "misconceptionId": "G9-PARTIAL:d10-D"
      }
    ],
    "backward": "Amounts after successive changes, earlier in this chapter.",
    "forward": "Later in this chapter you find the value after several years of growth.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PARTIAL:d10-A",
        "description": "Chose ₹\\(1800\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It applies only the second change.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d10-C",
        "description": "Chose ₹\\(2200\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the two percentages to make one change of \\(10\\%\\).",
        "remediation": "The second change is on the new amount."
      },
      {
        "misconceptionId": "G9-PARTIAL:d10-D",
        "description": "Chose ₹\\(2400\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It applies only the first change.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A bull has mass \\(410\\) kg, correct to the nearest \\(10\\) kilograms. A cow has mass \\(270\\) kg, correct to the nearest \\(10\\) kilograms. Work out the lower bound of their total mass.",
    "options": [
      {
        "text": "\\(680\\) kg",
        "correct": false,
        "feedback": "Chose \\(680\\) kg. It uses the lower bound of one measurement and the upper bound of the other.",
        "misconceptionId": "G9-BOUNDS:d11-A"
      },
      {
        "text": "\\(690\\) kg",
        "correct": false,
        "feedback": "Chose \\(690\\) kg. It adds the upper bounds. The lower bound of a total uses the lower bounds.",
        "misconceptionId": "G9-BOUNDS:d11-B"
      },
      {
        "text": "\\(670\\) kg",
        "correct": true,
        "feedback": "Correct. The lower bound of the total is the sum of the lower bounds: \\(405 + 265 = 670\\) kg."
      },
      {
        "text": "\\(660\\) kg",
        "correct": false,
        "feedback": "Chose \\(660\\) kg. It takes a whole rounding unit off each measurement instead of half a unit.",
        "misconceptionId": "G9-BOUNDS:d11-D"
      }
    ],
    "backward": "Lower bounds, earlier in this chapter.",
    "forward": "Later in this chapter you find the least possible total of several measurements.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d11-A",
        "description": "Chose \\(680\\) kg",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bound of one measurement and the upper bound of the other.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-BOUNDS:d11-B",
        "description": "Chose \\(690\\) kg",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It adds the upper bounds.",
        "remediation": "The lower bound of a total uses the lower bounds."
      },
      {
        "misconceptionId": "G9-BOUNDS:d11-D",
        "description": "Chose \\(660\\) kg",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It takes a whole rounding unit off each measurement instead of half a unit.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "A bicycle is bought for ₹\\(4000\\). Its value falls by \\(30\\%\\) each year. What is its value after \\(3\\) years?",
    "options": [
      {
        "text": "₹\\(8400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8400\\). It multiplies the one-year value by \\(3\\). The multiplier must be raised to the power \\(3\\).",
        "misconceptionId": "G9-WRONGOP:d12-A"
      },
      {
        "text": "₹\\(8788\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8788\\). It uses a growth multiplier. The value is falling.",
        "misconceptionId": "G9-MULTIPLIER:d12-B"
      },
      {
        "text": "₹\\(1372\\)",
        "correct": true,
        "feedback": "Correct. Each year the value is multiplied by \\(0.7\\). After \\(3\\) years it is ₹\\(4000 × 0.7^{3} =\\) ₹\\(1372\\)."
      },
      {
        "text": "₹\\(1960\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1960\\). It uses only \\(2\\) years of decay.",
        "misconceptionId": "G9-GROWTH:d12-D"
      }
    ],
    "backward": "Decreasing by a percentage repeatedly, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 7) you meet sequences that shrink by the same multiplier each step.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d12-A",
        "description": "Chose ₹\\(8400\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the one-year value by \\(3\\).",
        "remediation": "The multiplier must be raised to the power \\(3\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d12-B",
        "description": "Chose ₹\\(8788\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses a growth multiplier.",
        "remediation": "The value is falling."
      },
      {
        "misconceptionId": "G9-GROWTH:d12-D",
        "description": "Chose ₹\\(1960\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It uses only \\(2\\) years of decay.",
        "remediation": "Rising values use a multiplier above 1, falling values below 1; compound interest multiplies once per year."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Estimate \\((5.7 × 8.8) ÷ 0.42\\) by rounding each number to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(135\\)",
        "correct": true,
        "feedback": "Correct. \\(5.7 ≈ 6\\), \\(8.8 ≈ 9\\) and \\(0.42 ≈ 0.4\\), so the estimate is \\((6 × 9) ÷ 0.4 = 54 ÷ 0.4 = 135\\)."
      },
      {
        "text": "\\(21.6\\)",
        "correct": false,
        "feedback": "Chose \\(21.6\\). It multiplies by \\(0.4\\) instead of dividing by it.",
        "misconceptionId": "G9-OPSWAP:d13-B"
      },
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). It does not divide by \\(0.4\\) at all. The product \\(54\\) still has to be divided by \\(0.4\\).",
        "misconceptionId": "G9-OTHER:d13-C"
      },
      {
        "text": "\\(13.5\\)",
        "correct": false,
        "feedback": "Chose \\(13.5\\). It has the wrong place value. Dividing by a number less than \\(1\\) makes the answer bigger than the top line.",
        "misconceptionId": "G9-FRACTION:d13-D"
      }
    ],
    "backward": "Estimating a calculation by rounding to \\(1\\) significant figure, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you estimate a longer calculation by rounding every number before you work it out.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:d13-B",
        "description": "Chose \\(21.6\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(0.4\\) instead of dividing by it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d13-C",
        "description": "Chose \\(54\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It does not divide by \\(0.4\\) at all.",
        "remediation": "The product \\(54\\) still has to be divided by \\(0.4\\)."
      },
      {
        "misconceptionId": "G9-FRACTION:d13-D",
        "description": "Chose \\(13.5\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It has the wrong place value.",
        "remediation": "Dividing by a number less than \\(1\\) makes the answer bigger than the top line."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A value goes from \\(2000\\) to \\(800\\). A learner works out the percentage decrease. Step 1: Change = \\(2000 − 800 = 1200\\); Step 2: Change ÷ original = \\(1200 ÷ 2000 = 0.6\\); Step 3: Percentage decrease = \\(0.6 × 100 = 60\\%\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it multiplies the decimal by \\(100\\) to write it as a percentage.",
        "misconceptionId": "G9-STEP:d14-A"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) finds the change by subtracting the smaller value from the larger; step \\(2\\) divides the change by the original value, \\(2000\\); step \\(3\\) multiplies the decimal by \\(100\\) to write it as a percentage."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides the change by the original value, \\(2000\\).",
        "misconceptionId": "G9-STEP:d14-C"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it finds the change by subtracting the smaller value from the larger.",
        "misconceptionId": "G9-STEP:d14-D"
      }
    ],
    "backward": "Percentage change, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you check each line of a reverse percentage for the first slip.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d14-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it multiplies the decimal by \\(100\\) to write it as a percentage.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d14-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides the change by the original value, \\(2000\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d14-D",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it finds the change by subtracting the smaller value from the larger.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\(8 × 10^{8} + 8 × 10^{7}\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(16 × 10^{15}\\)",
        "correct": false,
        "feedback": "Chose \\(16 × 10^{15}\\). It adds the powers of \\(10\\). Powers are only added when numbers are multiplied.",
        "misconceptionId": "G9-WRONGOP:d15-A"
      },
      {
        "text": "\\(8.8 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(8.8 × 10^{7}\\). It has the right number in front but the smaller power. The larger number dominates the sum, so the answer keeps the larger power.",
        "misconceptionId": "G9-INDEX:d15-B"
      },
      {
        "text": "\\(16 × 10^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(16 × 10^{8}\\). It adds the numbers in front and ignores that the powers differ. First write both with the same power of \\(10\\).",
        "misconceptionId": "G9-INDEX:d15-C"
      },
      {
        "text": "\\(8.8 × 10^{8}\\)",
        "correct": true,
        "feedback": "Correct. Write \\(8 × 10^{7}\\) as \\(0.8 × 10^{8}\\). Then \\(8 + 0.8 = 8.8\\), so the answer is \\(8.8 × 10^{8}\\)."
      }
    ],
    "backward": "Matching powers before adding, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you add volumes and capacities given in different units.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d15-A",
        "description": "Chose \\(16 × 10^{15}\\)",
        "rootCause": "Wrong Operation Substituted — It adds the powers of \\(10\\).",
        "remediation": "Powers are only added when numbers are multiplied."
      },
      {
        "misconceptionId": "G9-INDEX:d15-B",
        "description": "Chose \\(8.8 × 10^{7}\\)",
        "rootCause": "Exponent Rule Confused — It has the right number in front but the smaller power.",
        "remediation": "The larger number dominates the sum, so the answer keeps the larger power."
      },
      {
        "misconceptionId": "G9-INDEX:d15-C",
        "description": "Chose \\(16 × 10^{8}\\)",
        "rootCause": "Exponent Rule Confused — It adds the numbers in front and ignores that the powers differ.",
        "remediation": "First write both with the same power of \\(10\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A bicycle helmet is priced at ₹\\(800\\). A shop takes \\(20\\%\\) off, and then takes a further \\(25\\%\\) off the reduced price. What is the final price?",
    "options": [
      {
        "text": "₹\\(480\\)",
        "correct": true,
        "feedback": "Correct. After the first reduction the price is ₹\\(640\\). A further \\(25\\%\\) off gives ₹\\(640 × 0.75 =\\) ₹\\(480\\)."
      },
      {
        "text": "₹\\(40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(40\\). It multiplies the two percentages of the original. Each reduction takes away from \\(100\\%\\).",
        "misconceptionId": "G9-WRONGOP:d16-B"
      },
      {
        "text": "₹\\(440\\)",
        "correct": false,
        "feedback": "Chose ₹\\(440\\). It takes \\(45\\%\\) off the original. The second \\(25\\%\\) is off the reduced price, not the original.",
        "misconceptionId": "G9-MULTIPLIER:d16-C"
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It applies only the second reduction.",
        "misconceptionId": "G9-PARTIAL:d16-D"
      }
    ],
    "backward": "Two discounts in a sale, earlier in this chapter.",
    "forward": "Later in this chapter you compare two discount schemes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d16-B",
        "description": "Chose ₹\\(40\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the two percentages of the original.",
        "remediation": "Each reduction takes away from \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d16-C",
        "description": "Chose ₹\\(440\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(45\\%\\) off the original.",
        "remediation": "The second \\(25\\%\\) is off the reduced price, not the original."
      },
      {
        "misconceptionId": "G9-PARTIAL:d16-D",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It applies only the second reduction.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A cycle trail is \\(50\\) km long, correct to the nearest kilometre. A walking trail is \\(7.5\\) km long, correct to \\(1\\) decimal place. Work out the upper bound of how much longer the first is than the second.",
    "options": [
      {
        "text": "\\(42.05\\) km",
        "correct": false,
        "feedback": "Chose \\(42.05\\) km. It uses the lower bound of both. To make a difference as large as possible, take the smallest possible value away from the largest.",
        "misconceptionId": "G9-BOUNDS:d17-A"
      },
      {
        "text": "\\(42.95\\) km",
        "correct": false,
        "feedback": "Chose \\(42.95\\) km. It uses the upper bound of both. To make a difference as large as possible, take the smallest possible value away from the largest.",
        "misconceptionId": "G9-BOUNDS:d17-B"
      },
      {
        "text": "\\(43.05\\) km",
        "correct": true,
        "feedback": "Correct. The largest difference is the largest first value take away the smallest second value: \\(50.5 − 7.45 = 43.05\\) km."
      },
      {
        "text": "\\(42.5\\) km",
        "correct": false,
        "feedback": "Chose \\(42.5\\) km. It subtracts the measurements as given, with no bounds.",
        "misconceptionId": "G9-BOUNDS:d17-D"
      }
    ],
    "backward": "Upper and lower bounds, earlier in this chapter.",
    "forward": "Later in this chapter you pair the right bounds when you subtract measurements.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d17-A",
        "description": "Chose \\(42.05\\) km",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bound of both.",
        "remediation": "To make a difference as large as possible, take the smallest possible value away from the largest."
      },
      {
        "misconceptionId": "G9-BOUNDS:d17-B",
        "description": "Chose \\(42.95\\) km",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the upper bound of both.",
        "remediation": "To make a difference as large as possible, take the smallest possible value away from the largest."
      },
      {
        "misconceptionId": "G9-BOUNDS:d17-D",
        "description": "Chose \\(42.5\\) km",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It subtracts the measurements as given, with no bounds.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(15\\,000\\) is invested at \\(3\\%\\) simple interest per year for \\(5\\) years. A learner works out the amount at the end. Step 1: Interest for one year = \\(15\\,000 × 3 ÷ 10 = 4500\\); Step 2: Interest for \\(5\\) years = \\(4500 × 5 = 22\\,500\\); Step 3: Amount at the end = \\(15\\,000 + 22\\,500 = 37\\,500\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it multiplies one year of interest by \\(5\\) years.",
        "misconceptionId": "G9-STEP:d18-A"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: a percentage means out of \\(100\\), so divide by \\(100\\), not by \\(10\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it adds the interest to the money invested.",
        "misconceptionId": "G9-STEP:d18-C"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: a percentage means out of \\(100\\), so divide by \\(100\\), not by \\(10\\).",
        "misconceptionId": "G9-STEP:d18-D"
      }
    ],
    "backward": "Simple interest and the amount, earlier in this chapter.",
    "forward": "Later in this chapter you compare the first slip in a simple and in a compound working.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d18-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it multiplies one year of interest by \\(5\\) years.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d18-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it adds the interest to the money invested.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d18-D",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: a percentage means out of \\(100\\), so divide by \\(100\\), not by \\(10\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "A canteen owner rounds every bill to the nearest ₹\\(10\\). Which of these bills would be written down as ₹\\(520\\)?",
    "options": [
      {
        "text": "₹\\(525\\)",
        "correct": false,
        "feedback": "Chose ₹\\(525\\). It is exactly halfway between ₹\\(520\\) and ₹\\(530\\). Halfway rounds up, so it is written as ₹\\(530\\).",
        "misconceptionId": "G9-ROUND:d19-A"
      },
      {
        "text": "₹\\(513\\)",
        "correct": false,
        "feedback": "Chose ₹\\(513\\). It always rounds up to the next ₹\\(10\\). ₹\\(513\\) is nearer ₹\\(510\\), so it rounds down to ₹\\(510\\).",
        "misconceptionId": "G9-ROUND:d19-B"
      },
      {
        "text": "₹\\(529\\)",
        "correct": false,
        "feedback": "Chose ₹\\(529\\). It cuts the bill down to ₹\\(520\\) instead of rounding it. The extra ₹\\(9\\) is more than half of ₹\\(10\\), so ₹\\(529\\) rounds up to ₹\\(530\\).",
        "misconceptionId": "G9-ROUND:d19-C"
      },
      {
        "text": "₹\\(523\\)",
        "correct": true,
        "feedback": "Correct. A bill is written as ₹\\(520\\) when it is at least ₹\\(515\\) and less than ₹\\(525\\). ₹\\(523\\) is in that range, so it rounds to ₹\\(520\\)."
      }
    ],
    "backward": "Rounding to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you decide which values could have been rounded to a recorded amount, using bounds.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d19-A",
        "description": "Chose ₹\\(525\\)",
        "rootCause": "Rounding or Significant Figures Error — It is exactly halfway between ₹\\(520\\) and ₹\\(530\\).",
        "remediation": "Halfway rounds up, so it is written as ₹\\(530\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d19-B",
        "description": "Chose ₹\\(513\\)",
        "rootCause": "Rounding or Significant Figures Error — It always rounds up to the next ₹\\(10\\).",
        "remediation": "₹\\(513\\) is nearer ₹\\(510\\), so it rounds down to ₹\\(510\\)."
      },
      {
        "misconceptionId": "G9-ROUND:d19-C",
        "description": "Chose ₹\\(529\\)",
        "rootCause": "Rounding or Significant Figures Error — It cuts the bill down to ₹\\(520\\) instead of rounding it.",
        "remediation": "The extra ₹\\(9\\) is more than half of ₹\\(10\\), so ₹\\(529\\) rounds up to ₹\\(530\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A savings rate rises from \\(4\\%\\) to \\(10\\%\\). Which statement is correct?",
    "options": [
      {
        "text": "It rose by \\(6\\) percentage points, which is a \\(150\\%\\) increase",
        "correct": true,
        "feedback": "Correct. The rise is \\(10 − 4 = 6\\) percentage points. Compared with the old rate, \\(6 ÷ 4 × 100 = 150\\%\\)."
      },
      {
        "text": "It rose by \\(150\\) percentage points, which is a \\(6\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(150\\) percentage points, which is a \\(6\\%\\) increase\". It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:d20-B"
      },
      {
        "text": "It rose by \\(10\\) percentage points, which is a \\(150\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(10\\) percentage points, which is a \\(150\\%\\) increase\". It uses the new rate, \\(10\\%\\), as the rise. The rise is the difference between the two rates.",
        "misconceptionId": "G9-MULTIPLIER:d20-C"
      },
      {
        "text": "It rose by \\(6\\) percentage points, which is a \\(60\\%\\) increase",
        "correct": false,
        "feedback": "Chose \"It rose by \\(6\\) percentage points, which is a \\(60\\%\\) increase\". It divides by the new rate. A percentage increase compares the change with the old rate.",
        "misconceptionId": "G9-MULTIPLIER:d20-D"
      }
    ],
    "backward": "Percentages and the difference of two percentages, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter you compare rates and proportions using percentage points.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d20-B",
        "description": "Chose It rose by \\(150\\) percentage points, which is a \\(6\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(6\\%\\) increase\".",
        "remediation": "It has the two ideas swapped. The simple difference is in percentage points; the percentage increase compares with the old rate."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d20-C",
        "description": "Chose It rose by \\(10\\) percentage points, which is a \\(150\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(150\\%\\) increase\".",
        "remediation": "It uses the new rate, \\(10\\%\\), as the rise. The rise is the difference between the two rates."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d20-D",
        "description": "Chose It rose by \\(6\\) percentage points, which is a \\(60\\%\\) increase",
        "rootCause": "Percentage Multiplier Misapplied — It is a \\(60\\%\\) increase\".",
        "remediation": "It divides by the new rate. A percentage increase compares the change with the old rate."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A learner multiplies two numbers in standard form. Step 1: \\((4 × 10^{2}) × (5 × 10^{4}) = 4 × 5 × 10^{2} × 10^{4}\\); Step 2: \\(4 × 5 × 10^{2} × 10^{4} = 20 × 10^{8}\\); Step 3: \\(20 × 10^{8} = 2 × 10^{9}\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it groups the numbers in front and the powers of \\(10\\) correctly.",
        "misconceptionId": "G9-STEP:d21-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 2 is wrong: \\(10^{2} × 10^{4} = 10^{6}\\), because the powers add, not multiply.",
        "misconceptionId": "G9-STEP:d21-B"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\(10^{2} × 10^{4} = 10^{6}\\), because the powers add, not multiply. This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it divides the number in front by \\(10\\) and raises the power by \\(1\\), which keeps the value of the line before.",
        "misconceptionId": "G9-STEP:d21-D"
      }
    ],
    "backward": "Multiplying numbers in standard form, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you check each line of a longer calculation for the first slip.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d21-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it groups the numbers in front and the powers of \\(10\\) correctly.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d21-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(10^{2} × 10^{4} = 10^{6}\\), because the powers add, not multiply.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d21-D",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it divides the number in front by \\(10\\) and raises the power by \\(1\\), which keeps the value of the line before.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A packet of tea leaves costs ₹\\(525\\) including GST at \\(5\\%\\). What is the price before GST is added?",
    "options": [
      {
        "text": "₹\\(500\\)",
        "correct": true,
        "feedback": "Correct. The price including GST is \\(105\\%\\) of the price before GST, so the price before GST is ₹\\(525 ÷ 1.05 =\\) ₹\\(500\\)."
      },
      {
        "text": "₹\\(520\\)",
        "correct": false,
        "feedback": "Chose ₹\\(520\\). It subtracts \\(5\\) rupees. The GST is \\(5\\%\\) of the price before GST.",
        "misconceptionId": "G9-WRONGOP:d22-B"
      },
      {
        "text": "₹\\(498.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(498.75\\). It takes \\(5\\%\\) off the price including GST. The GST is \\(5\\%\\) of the price before GST, not of the total.",
        "misconceptionId": "G9-MULTIPLIER:d22-C"
      },
      {
        "text": "₹\\(551.25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(551.25\\). It adds \\(5\\%\\) again. The price before GST is smaller than the total.",
        "misconceptionId": "G9-MULTIPLIER:d22-D"
      }
    ],
    "backward": "The price with tax as \\(100\\%\\) plus the rate, earlier in this chapter.",
    "forward": "Later in this chapter you reverse two changes in a row, working back from the final amount.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d22-B",
        "description": "Chose ₹\\(520\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(5\\) rupees.",
        "remediation": "The GST is \\(5\\%\\) of the price before GST."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d22-C",
        "description": "Chose ₹\\(498.75\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(5\\%\\) off the price including GST.",
        "remediation": "The GST is \\(5\\%\\) of the price before GST, not of the total."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d22-D",
        "description": "Chose ₹\\(551.25\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds \\(5\\%\\) again.",
        "remediation": "The price before GST is smaller than the total."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A rectangular tile has length \\(37\\) cm, correct to the nearest centimetre, and width \\(19\\) cm, correct to the nearest centimetre. Work out the upper bound of its perimeter.",
    "options": [
      {
        "text": "\\(110\\) cm",
        "correct": false,
        "feedback": "Chose \\(110\\) cm. It uses the lower bounds. The upper bound of the perimeter uses the upper bounds.",
        "misconceptionId": "G9-BOUNDS:d23-A"
      },
      {
        "text": "\\(112\\) cm",
        "correct": false,
        "feedback": "Chose \\(112\\) cm. It uses the measurements as given, with no bounds.",
        "misconceptionId": "G9-BOUNDS:d23-B"
      },
      {
        "text": "\\(57\\) cm",
        "correct": false,
        "feedback": "Chose \\(57\\) cm. It adds the upper bounds of the two sides but forgets that the perimeter has two lengths and two widths.",
        "misconceptionId": "G9-BOUNDS:d23-C"
      },
      {
        "text": "\\(114\\) cm",
        "correct": true,
        "feedback": "Correct. The largest perimeter is \\(2 × (37.5 + 19.5) = 114\\) cm."
      }
    ],
    "backward": "Adding upper bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find perimeters of compound shapes from rounded lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:d23-A",
        "description": "Chose \\(110\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bounds.",
        "remediation": "The upper bound of the perimeter uses the upper bounds."
      },
      {
        "misconceptionId": "G9-BOUNDS:d23-B",
        "description": "Chose \\(112\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the measurements as given, with no bounds.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-BOUNDS:d23-C",
        "description": "Chose \\(57\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It adds the upper bounds of the two sides but forgets that the perimeter has two lengths and two widths.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Money is invested at \\(4\\%\\) simple interest per year. After how many years will the interest earned equal the amount first invested?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It is the rate, not the number of years.",
        "misconceptionId": "G9-WRONGQ:d24-A"
      },
      {
        "text": "\\(12.5\\)",
        "correct": false,
        "feedback": "Chose \\(12.5\\). It finds the years for the interest to be half of the amount.",
        "misconceptionId": "G9-GROWTH:d24-B"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. Each year the interest is \\(4\\%\\) of the amount. The interest equals the amount when \\(4\\%\\) × years = \\(100\\%\\), so the number of years is \\(100 ÷ 4 = 25\\)."
      },
      {
        "text": "\\(0.04\\)",
        "correct": false,
        "feedback": "Chose \\(0.04\\). It writes the rate as a decimal, \\(0.04\\). The question asks for a number of years: how many lots of \\(4\\%\\) make \\(100\\%\\)?",
        "misconceptionId": "G9-RATE:d24-D"
      }
    ],
    "backward": "Interest over several years, earlier in this chapter.",
    "forward": "Later in this chapter you set a simple-interest total beside the compound-interest total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d24-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Value Reported — It is the rate, not the number of years.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-GROWTH:d24-B",
        "description": "Chose \\(12.5\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It finds the years for the interest to be half of the amount.",
        "remediation": "Rising values use a multiplier above 1, falling values below 1; compound interest multiplies once per year."
      },
      {
        "misconceptionId": "G9-RATE:d24-D",
        "description": "Chose \\(0.04\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It writes the rate as a decimal, \\(0.04\\).",
        "remediation": "The question asks for a number of years: how many lots of \\(4\\%\\) make \\(100\\%\\)?"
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
    "question": "Estimate \\((7.9 × 2.4) ÷ 0.43\\) by rounding each number to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It has the wrong place value. Dividing by a number less than \\(1\\) makes the answer bigger than the top line.",
        "misconceptionId": "G9-FRACTION:r1-A"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(7.9 ≈ 8\\), \\(2.4 ≈ 2\\) and \\(0.43 ≈ 0.4\\), so the estimate is \\((8 × 2) ÷ 0.4 = 16 ÷ 0.4 = 40\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It does not divide by \\(0.4\\) at all. The product \\(16\\) still has to be divided by \\(0.4\\).",
        "misconceptionId": "G9-OTHER:r1-C"
      },
      {
        "text": "\\(6.4\\)",
        "correct": false,
        "feedback": "Chose \\(6.4\\). It multiplies by \\(0.4\\) instead of dividing by it.",
        "misconceptionId": "G9-OPSWAP:r1-D"
      }
    ],
    "backward": "Estimating a calculation by rounding to \\(1\\) significant figure, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you estimate a longer calculation by rounding every number before you work it out.",
    "misconceptions": [
      {
        "misconceptionId": "G9-FRACTION:r1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Fraction Rule Misapplied (Denominators) — It has the wrong place value.",
        "remediation": "Dividing by a number less than \\(1\\) makes the answer bigger than the top line."
      },
      {
        "misconceptionId": "G9-OTHER:r1-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It does not divide by \\(0.4\\) at all.",
        "remediation": "The product \\(16\\) still has to be divided by \\(0.4\\)."
      },
      {
        "misconceptionId": "G9-OPSWAP:r1-D",
        "description": "Chose \\(6.4\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(0.4\\) instead of dividing by it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "A stadium records \\(2450\\) spectators. A newspaper rounds this to the nearest \\(100\\), using the rule that a number exactly half way rounds up. What number does the newspaper print?",
    "options": [
      {
        "text": "\\(2400\\)",
        "correct": false,
        "feedback": "Chose \\(2400\\). It rounds a number that ends in exactly half down. Half rounds up, to the larger value.",
        "misconceptionId": "G9-ROUND:r2-A"
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It drops the zeros. The place value must stay.",
        "misconceptionId": "G9-OTHER:r2-B"
      },
      {
        "text": "\\(2500\\)",
        "correct": true,
        "feedback": "Correct. \\(2450\\) is exactly half way between \\(2400\\) and \\(2500\\). By the rounding rule, half rounds up, so the answer is \\(2500\\)."
      },
      {
        "text": "\\(2450\\)",
        "correct": false,
        "feedback": "Chose \\(2450\\). It leaves the number unchanged. It has not been rounded.",
        "misconceptionId": "G9-ROUND:r2-D"
      }
    ],
    "backward": "Rounding to a given place value, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter half of a rounding unit gives the greatest possible error.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r2-A",
        "description": "Chose \\(2400\\)",
        "rootCause": "Rounding or Significant Figures Error — It rounds a number that ends in exactly half down.",
        "remediation": "Half rounds up, to the larger value."
      },
      {
        "misconceptionId": "G9-OTHER:r2-B",
        "description": "Chose \\(25\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It drops the zeros.",
        "remediation": "The place value must stay."
      },
      {
        "misconceptionId": "G9-ROUND:r2-D",
        "description": "Chose \\(2450\\)",
        "rootCause": "Rounding or Significant Figures Error — It leaves the number unchanged.",
        "remediation": "It has not been rounded."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\(4 × 10^{6} + 3 × 10^{5}\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(4.3 × 10^{6}\\)",
        "correct": true,
        "feedback": "Correct. Write \\(3 × 10^{5}\\) as \\(0.3 × 10^{6}\\). Then \\(4 + 0.3 = 4.3\\), so the answer is \\(4.3 × 10^{6}\\)."
      },
      {
        "text": "\\(7 × 10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 10^{5}\\). It adds the numbers in front and takes the smaller power. First write both with the same power of \\(10\\).",
        "misconceptionId": "G9-INDEX:r3-B"
      },
      {
        "text": "\\(7 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 10^{6}\\). It adds the numbers in front and ignores that the powers differ. First write both with the same power of \\(10\\).",
        "misconceptionId": "G9-INDEX:r3-C"
      },
      {
        "text": "\\(4.3 × 10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(4.3 × 10^{5}\\). It has the right number in front but the smaller power. The larger number dominates the sum, so the answer keeps the larger power.",
        "misconceptionId": "G9-INDEX:r3-D"
      }
    ],
    "backward": "Matching powers before adding, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you add volumes and capacities given in different units.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r3-B",
        "description": "Chose \\(7 × 10^{5}\\)",
        "rootCause": "Exponent Rule Confused — It adds the numbers in front and takes the smaller power.",
        "remediation": "First write both with the same power of \\(10\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r3-C",
        "description": "Chose \\(7 × 10^{6}\\)",
        "rootCause": "Exponent Rule Confused — It adds the numbers in front and ignores that the powers differ.",
        "remediation": "First write both with the same power of \\(10\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r3-D",
        "description": "Chose \\(4.3 × 10^{5}\\)",
        "rootCause": "Exponent Rule Confused — It has the right number in front but the smaller power.",
        "remediation": "The larger number dominates the sum, so the answer keeps the larger power."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\((9 × 10^{9}) × (8 × 10^{6})\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(7.2 × 10^{15}\\)",
        "correct": false,
        "feedback": "Chose \\(7.2 × 10^{15}\\). It changes the number in front but not the power. Dividing the front by \\(10\\) means the power must go up by \\(1\\).",
        "misconceptionId": "G9-INDEX:r4-A"
      },
      {
        "text": "\\(7.2 × 10^{14}\\)",
        "correct": false,
        "feedback": "Chose \\(7.2 × 10^{14}\\). It moves the power the wrong way. Dividing the front by \\(10\\) means the power must go up by \\(1\\), not down.",
        "misconceptionId": "G9-INDEX:r4-B"
      },
      {
        "text": "\\(7.2 × 10^{55}\\)",
        "correct": false,
        "feedback": "Chose \\(7.2 × 10^{55}\\). It multiplies the powers, \\(9 × 6\\). When multiplying, add the powers.",
        "misconceptionId": "G9-INDEX:r4-C"
      },
      {
        "text": "\\(7.2 × 10^{16}\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 8 = 72\\) and the powers add to \\(15\\), so the product is \\(72 × 10^{15} = 7.2 × 10^{16}\\)."
      }
    ],
    "backward": "The laws of indices, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter the answer is often a big front number that has to be adjusted again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r4-A",
        "description": "Chose \\(7.2 × 10^{15}\\)",
        "rootCause": "Exponent Rule Confused — It changes the number in front but not the power.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\)."
      },
      {
        "misconceptionId": "G9-INDEX:r4-B",
        "description": "Chose \\(7.2 × 10^{14}\\)",
        "rootCause": "Exponent Rule Confused — It moves the power the wrong way.",
        "remediation": "Dividing the front by \\(10\\) means the power must go up by \\(1\\), not down."
      },
      {
        "misconceptionId": "G9-INDEX:r4-C",
        "description": "Chose \\(7.2 × 10^{55}\\)",
        "rootCause": "Exponent Rule Confused — It multiplies the powers, \\(9 × 6\\).",
        "remediation": "When multiplying, add the powers."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The distance between two cities is \\(3200\\) km, correct to the nearest \\(100\\) kilometres. If \\(x\\) is the exact measurement in km, which inequality shows the possible values of \\(x\\)?",
    "options": [
      {
        "text": "\\(3150 &lt; x ≤ 3250\\)",
        "correct": false,
        "feedback": "Chose \\(3150 &lt; x ≤ 3250\\). It has the signs the wrong way round. The lower bound is included and the upper bound is not.",
        "misconceptionId": "G9-ROUND:r5-A"
      },
      {
        "text": "\\(3150 ≤ x &lt; 3250\\)",
        "correct": true,
        "feedback": "Correct. Half of the rounding unit \\(100\\) is \\(50\\), so the range runs from \\(3200 − 50 = 3150\\) up to, but not including, \\(3200 + 50 = 3250\\). So \\(3150 ≤ x &lt; 3250\\)."
      },
      {
        "text": "\\(3100 ≤ x &lt; 3300\\)",
        "correct": false,
        "feedback": "Chose \\(3100 ≤ x &lt; 3300\\). It uses a whole unit, \\(100\\), either side of the measurement instead of half a unit.",
        "misconceptionId": "G9-BOUNDS:r5-C"
      },
      {
        "text": "\\(3150 ≤ x ≤ 3250\\)",
        "correct": false,
        "feedback": "Chose \\(3150 ≤ x ≤ 3250\\). It includes the upper bound. A value equal to the upper bound would round up, so it is not included.",
        "misconceptionId": "G9-BOUNDS:r5-D"
      }
    ],
    "backward": "Rounding to the nearest unit and the error interval, earlier in this chapter.",
    "forward": "Later in this chapter you use the interval to test whether a value could have been measured.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r5-A",
        "description": "Chose \\(3150 &lt; x ≤ 3250\\)",
        "rootCause": "Rounding or Significant Figures Error — It has the signs the wrong way round.",
        "remediation": "The lower bound is included and the upper bound is not."
      },
      {
        "misconceptionId": "G9-BOUNDS:r5-C",
        "description": "Chose \\(3100 ≤ x &lt; 3300\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses a whole unit, \\(100\\), either side of the measurement instead of half a unit.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-BOUNDS:r5-D",
        "description": "Chose \\(3150 ≤ x ≤ 3250\\)",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It includes the upper bound.",
        "remediation": "A value equal to the upper bound would round up, so it is not included."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A rectangular sticker has length \\(34\\) cm, correct to the nearest centimetre, and width \\(15\\) cm, correct to the nearest centimetre. Work out the upper bound of its perimeter.",
    "options": [
      {
        "text": "\\(102\\) cm",
        "correct": false,
        "feedback": "Chose \\(102\\) cm. It adds a whole rounding unit to each side instead of half a unit.",
        "misconceptionId": "G9-BOUNDS:r6-A"
      },
      {
        "text": "\\(98\\) cm",
        "correct": false,
        "feedback": "Chose \\(98\\) cm. It uses the measurements as given, with no bounds.",
        "misconceptionId": "G9-BOUNDS:r6-B"
      },
      {
        "text": "\\(100\\) cm",
        "correct": true,
        "feedback": "Correct. The largest perimeter is \\(2 × (34.5 + 15.5) = 100\\) cm."
      },
      {
        "text": "\\(96\\) cm",
        "correct": false,
        "feedback": "Chose \\(96\\) cm. It uses the lower bounds. The upper bound of the perimeter uses the upper bounds.",
        "misconceptionId": "G9-BOUNDS:r6-D"
      }
    ],
    "backward": "Adding upper bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find perimeters of compound shapes from rounded lengths.",
    "misconceptions": [
      {
        "misconceptionId": "G9-BOUNDS:r6-A",
        "description": "Chose \\(102\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It adds a whole rounding unit to each side instead of half a unit.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-BOUNDS:r6-B",
        "description": "Chose \\(98\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the measurements as given, with no bounds.",
        "remediation": "Bounds are half the rounding unit either side; for a maximum or minimum, pick the bound of each value that pushes the answer that way."
      },
      {
        "misconceptionId": "G9-BOUNDS:r6-D",
        "description": "Chose \\(96\\) cm",
        "rootCause": "Bounds Misapplied (Upper/Lower Boundary) — It uses the lower bounds.",
        "remediation": "The upper bound of the perimeter uses the upper bounds."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A value goes from \\(80\\) to \\(112\\). A learner works out the percentage increase. Step 1: Change = \\(112 − 80 = 32\\); Step 2: Change ÷ original = \\(32 ÷ 80 = 0.4\\); Step 3: Percentage increase = \\(0.4 × 100 = 40\\%\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it finds the change by subtracting the smaller value from the larger.",
        "misconceptionId": "G9-STEP:r7-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides the change by the original value, \\(80\\).",
        "misconceptionId": "G9-STEP:r7-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it multiplies the decimal by \\(100\\) to write it as a percentage.",
        "misconceptionId": "G9-STEP:r7-C"
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) finds the change by subtracting the smaller value from the larger; step \\(2\\) divides the change by the original value, \\(80\\); step \\(3\\) multiplies the decimal by \\(100\\) to write it as a percentage."
      }
    ],
    "backward": "Percentage change, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you check each line of a reverse percentage for the first slip.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r7-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it finds the change by subtracting the smaller value from the larger.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides the change by the original value, \\(80\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it multiplies the decimal by \\(100\\) to write it as a percentage.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A value rises from \\(400\\) to \\(600\\). What is the percentage increase?",
    "options": [
      {
        "text": "\\(200\\%\\)",
        "correct": false,
        "feedback": "Chose \\(200\\%\\). It is the change, \\(200\\), written with a percent sign. It must be divided by the original value and multiplied by \\(100\\).",
        "misconceptionId": "G9-SIGN:r8-A"
      },
      {
        "text": "\\(150\\%\\)",
        "correct": false,
        "feedback": "Chose \\(150\\%\\). It is the new value as a percentage of the original, \\(600\\) out of \\(400\\). The change is the part over \\(100\\%\\).",
        "misconceptionId": "G9-WRONGQ:r8-B"
      },
      {
        "text": "\\(500\\%\\)",
        "correct": false,
        "feedback": "Chose \\(500\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\).",
        "misconceptionId": "G9-DECIMAL:r8-C"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": true,
        "feedback": "Correct. The increase is \\(600 − 400 = 200\\). As a percentage of the original, \\(200 ÷ 400 × 100 = 50\\%\\)."
      }
    ],
    "backward": "Finding an increase as a fraction of the original, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the same method finds the percentage profit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-SIGN:r8-A",
        "description": "Chose \\(200\\%\\)",
        "rootCause": "Sign Error (Negative Numbers) — It is the change, \\(200\\), written with a percent sign.",
        "remediation": "It must be divided by the original value and multiplied by \\(100\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r8-B",
        "description": "Chose \\(150\\%\\)",
        "rootCause": "Wrong Value Reported — It is the new value as a percentage of the original, \\(600\\) out of \\(400\\).",
        "remediation": "The change is the part over \\(100\\%\\)."
      },
      {
        "misconceptionId": "G9-DECIMAL:r8-C",
        "description": "Chose \\(500\\%\\)",
        "rootCause": "Decimal Point Shift — It has the decimal point one place out.",
        "remediation": "Multiply the decimal by \\(100\\), not by \\(1000\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A raincoat is priced at ₹\\(1000\\). A shop takes \\(10\\%\\) off, and then takes a further \\(20\\%\\) off the reduced price. What is the final price?",
    "options": [
      {
        "text": "₹\\(700\\)",
        "correct": false,
        "feedback": "Chose ₹\\(700\\). It takes \\(30\\%\\) off the original. The second \\(20\\%\\) is off the reduced price, not the original.",
        "misconceptionId": "G9-MULTIPLIER:r9-A"
      },
      {
        "text": "₹\\(720\\)",
        "correct": true,
        "feedback": "Correct. After the first reduction the price is ₹\\(900\\). A further \\(20\\%\\) off gives ₹\\(900 × 0.8 =\\) ₹\\(720\\)."
      },
      {
        "text": "₹\\(900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900\\). It applies only the first reduction.",
        "misconceptionId": "G9-PARTIAL:r9-C"
      },
      {
        "text": "₹\\(800\\)",
        "correct": false,
        "feedback": "Chose ₹\\(800\\). It applies only the second reduction.",
        "misconceptionId": "G9-PARTIAL:r9-D"
      }
    ],
    "backward": "A discount on a discount, earlier in this chapter.",
    "forward": "Later in this chapter you combine two percentage changes into one multiplier.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r9-A",
        "description": "Chose ₹\\(700\\)",
        "rootCause": "Percentage Multiplier Misapplied — It takes \\(30\\%\\) off the original.",
        "remediation": "The second \\(20\\%\\) is off the reduced price, not the original."
      },
      {
        "misconceptionId": "G9-PARTIAL:r9-C",
        "description": "Chose ₹\\(900\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It applies only the first reduction.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      },
      {
        "misconceptionId": "G9-PARTIAL:r9-D",
        "description": "Chose ₹\\(800\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It applies only the second reduction.",
        "remediation": "Whatever you do to an expression, do to every term of it: a minus in front of a bracket changes every sign inside."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "The number of visitors increases by \\(30\\%\\) and then decreases by \\(20\\%\\). What is the overall change compared with the start?",
    "options": [
      {
        "text": "An increase of \\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \"An increase of \\(10\\%\\)\". It adds the two changes, +\\(30\\%\\) and \\(−20\\%\\). The second change is on a different amount, so it does not cancel the first.",
        "misconceptionId": "G9-MULTIPLIER:r10-A"
      },
      {
        "text": "An increase of \\(4\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.3 × 0.8 = 1.04\\), which is a rise of \\(4\\%\\)."
      },
      {
        "text": "An increase of \\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \"An increase of \\(30\\%\\)\". It is only the first change. The second change must be included.",
        "misconceptionId": "G9-PARTIAL:r10-C"
      },
      {
        "text": "A decrease of \\(20\\%\\)",
        "correct": false,
        "feedback": "Chose A decrease of \\(20\\%\\). It is only the second change. The first change must be included.",
        "misconceptionId": "G9-PARTIAL:r10-D"
      }
    ],
    "backward": "The overall effect of mixed changes, earlier in this chapter.",
    "forward": "Later in this chapter you find the overall percentage change for a fall and a rise.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r10-A",
        "description": "Chose An increase of \\(10\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It adds the two changes, +\\(30\\%\\) and \\(−20\\%\\).",
        "remediation": "The second change is on a different amount, so it does not cancel the first."
      },
      {
        "misconceptionId": "G9-PARTIAL:r10-C",
        "description": "Chose An increase of \\(30\\%\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is only the first change.",
        "remediation": "The second change must be included."
      },
      {
        "misconceptionId": "G9-PARTIAL:r10-D",
        "description": "Chose A decrease of \\(20\\%\\)",
        "rootCause": "Partial Operation Applied (Brackets Not Respected) — It is only the second change.",
        "remediation": "The first change must be included."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "A machine is bought for ₹\\(8000\\). Its value falls by \\(15\\%\\) each year. What is its value after \\(3\\) years?",
    "options": [
      {
        "text": "₹\\(12\\,167\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12\\,167\\). It uses a growth multiplier. The value is falling.",
        "misconceptionId": "G9-MULTIPLIER:r11-A"
      },
      {
        "text": "₹\\(5780\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5780\\). It uses only \\(2\\) years of decay.",
        "misconceptionId": "G9-GROWTH:r11-B"
      },
      {
        "text": "₹\\(20\\,400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(20\\,400\\). It multiplies the one-year value by \\(3\\). The multiplier must be raised to the power \\(3\\).",
        "misconceptionId": "G9-WRONGOP:r11-C"
      },
      {
        "text": "₹\\(4913\\)",
        "correct": true,
        "feedback": "Correct. Each year the value is multiplied by \\(0.85\\). After \\(3\\) years it is ₹\\(8000 × 0.85^{3} =\\) ₹\\(4913\\)."
      }
    ],
    "backward": "Depreciation and the multiplier, earlier in this chapter.",
    "forward": "Later in this chapter you find the overall percentage fall.",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:r11-A",
        "description": "Chose ₹\\(12\\,167\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses a growth multiplier.",
        "remediation": "The value is falling."
      },
      {
        "misconceptionId": "G9-GROWTH:r11-B",
        "description": "Chose ₹\\(5780\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It uses only \\(2\\) years of decay.",
        "remediation": "Rising values use a multiplier above 1, falling values below 1; compound interest multiplies once per year."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-C",
        "description": "Chose ₹\\(20\\,400\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the one-year value by \\(3\\).",
        "remediation": "The multiplier must be raised to the power \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Pooja invests ₹\\(25\\,000\\) at \\(8\\%\\) compound interest per year for \\(3\\) years. How much interest is earned?",
    "options": [
      {
        "text": "₹\\(31\\,492.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(31\\,492.80\\). It is the total amount at the end. The interest is the amount minus the money first invested.",
        "misconceptionId": "G9-GROWTH:r12-A"
      },
      {
        "text": "₹\\(56\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(56\\,000\\). It multiplies the one-year amount by \\(3\\) and then takes away the ₹\\(25\\,000\\) invested. The growth multiplier must be raised to the power \\(3\\), not multiplied by \\(3\\).",
        "misconceptionId": "G9-WRONGOP:r12-B"
      },
      {
        "text": "₹\\(6000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6000\\). It is the simple interest. With compound interest the later years earn interest on interest too.",
        "misconceptionId": "G9-GROWTH:r12-C"
      },
      {
        "text": "₹\\(6492.80\\)",
        "correct": true,
        "feedback": "Correct. After \\(3\\) years the amount is ₹\\(25\\,000 × 1.08^{3} =\\) ₹\\(31\\,492.80\\). The interest is ₹\\(31\\,492.80 −\\) ₹\\(25\\,000 =\\) ₹\\(6492.80\\)."
      }
    ],
    "backward": "Repeated multipliers and the formula, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you find the difference between two interest schemes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GROWTH:r12-A",
        "description": "Chose ₹\\(31\\,492.80\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the total amount at the end.",
        "remediation": "The interest is the amount minus the money first invested."
      },
      {
        "misconceptionId": "G9-WRONGOP:r12-B",
        "description": "Chose ₹\\(56\\,000\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the one-year amount by \\(3\\) and then takes away the ₹\\(25\\,000\\) invested.",
        "remediation": "The growth multiplier must be raised to the power \\(3\\), not multiplied by \\(3\\)."
      },
      {
        "misconceptionId": "G9-GROWTH:r12-C",
        "description": "Chose ₹\\(6000\\)",
        "rootCause": "Growth and Decay Confused (Interest) — It is the simple interest.",
        "remediation": "With compound interest the later years earn interest on interest too."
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
  title: "Accuracy, Percentages and Growth — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Rounding and estimation, standard form, bounds, percentage change, reverse percentages, and interest, growth and decay — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, find the change and then the percentage, or find the bounds and then combine them. Write each step on paper before you choose. Some options come from using the right method on the wrong number, so check what each number in the question stands for. Some questions show a learner's working and ask for the first step that goes wrong. Every wrong option describes a common route, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
