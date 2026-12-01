// Accuracy, Percentages and Growth — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-accuracy-percentages-growth-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch4AccuracyPercentagesGrowthL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-4-accuracy-percentages-growth";
const CHAPTER_NAME = "Accuracy, Percentages and Growth";
const LEVEL = 1;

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
    "question": "Write \\(3.848\\) correct to \\(1\\) decimal place.",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It is correct to the nearest whole number, which is one place too few."
      },
      {
        "text": "\\(3.9\\)",
        "correct": false,
        "feedback": "Chose \\(3.9\\). It rounds up, but the next digit is \\(4\\), which is less than \\(5\\), so the last digit stays the same."
      },
      {
        "text": "\\(3.8\\)",
        "correct": true,
        "feedback": "Correct. The digit after the first decimal place is \\(4\\), so the number rounds to \\(3.8\\)."
      },
      {
        "text": "\\(3.85\\)",
        "correct": false,
        "feedback": "Chose \\(3.85\\). It is correct to \\(2\\) decimal places. The question asks for \\(1\\) decimal place."
      }
    ],
    "retryHint": "Underline the last digit you keep. Look only at the digit right after it: \\(5\\) or more raises the underlined digit by \\(1\\), anything smaller leaves it.",
    "backward": "Rounding to decimal places, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the same rule gives the upper and lower bounds of a rounded measurement."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "What is \\(12\\%\\) of \\(60\\) cm?",
    "options": [
      {
        "text": "\\(5\\) cm",
        "correct": false,
        "feedback": "Chose \\(5\\) cm. It divides the amount by \\(12\\) instead of finding \\(12\\) out of every \\(100\\)."
      },
      {
        "text": "\\(720\\) cm",
        "correct": false,
        "feedback": "Chose \\(720\\) cm. It multiplies by the percentage but never divides by \\(100\\)."
      },
      {
        "text": "\\(52.8\\) cm",
        "correct": false,
        "feedback": "Chose \\(52.8\\) cm. It is the amount left after taking \\(12\\%\\) away, not \\(12\\%\\) of the amount."
      },
      {
        "text": "\\(7.2\\) cm",
        "correct": true,
        "feedback": "Correct. \\(12\\%\\) is \\(12\\) out of every \\(100\\), so \\(12\\%\\) of \\(60 = 60 × 12 ÷ 100 = 7.2\\)."
      }
    ],
    "retryHint": "Turn the percentage into a fraction over \\(100\\), or build it from \\(10\\%\\) and \\(1\\%\\). Then take that part of the amount.",
    "backward": "Percentage of an amount, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find a percentage of an amount and then add or subtract it."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Express \\(80\\,000\\,000\\) in standard form.",
    "options": [
      {
        "text": "\\(0.8 × 10^{8}\\)",
        "correct": false,
        "feedback": "Chose \\(0.8 × 10^{8}\\). It moves the point one place too many, so the number in front is less than \\(1\\). The number in front must be at least \\(1\\) and less than \\(10\\)."
      },
      {
        "text": "\\(80 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(80 × 10^{6}\\). It moves the point one place too few, so the number in front is \\(10\\) or more. The number in front must be at least \\(1\\) and less than \\(10\\)."
      },
      {
        "text": "\\(8 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(8 × 10^{6}\\). It has one zero too few. \\(80\\,000\\,000\\) has \\(7\\) digits after the first, so the power is \\(7\\)."
      },
      {
        "text": "\\(8 × 10^{7}\\)",
        "correct": true,
        "feedback": "Correct. The point moves \\(7\\) places to the left to make \\(8\\), so \\(80\\,000\\,000 = 8 × 10^{7}\\)."
      }
    ],
    "retryHint": "Move the decimal point until exactly one non-zero digit is in front of it. Count how many places you moved: that count is the power of \\(10\\).",
    "backward": "Powers of \\(10\\) and place value, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you multiply and divide numbers once they are in standard form."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After an \\(8\\%\\) increase, the price of a rug is ₹\\(1080\\). What was the price before the increase?",
    "options": [
      {
        "text": "₹\\(993.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(993.60\\). It takes \\(8\\%\\) off the new amount. The \\(8\\%\\) was added to the original, so \\(1080\\) is \\(100\\% + 8\\% = 108\\%\\) of the original."
      },
      {
        "text": "₹\\(1072\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1072\\). It subtracts \\(8\\) from the new amount. The increase is \\(8\\%\\) of the original, not \\(8\\) itself."
      },
      {
        "text": "₹\\(1000\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(108\\%\\) of the old price, so the old price is ₹\\(1080 ÷ 1.08 =\\) ₹\\(1000\\)."
      },
      {
        "text": "₹\\(1166.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1166.40\\). It adds a further \\(8\\%\\) to the new amount. The original is smaller than the new amount."
      }
    ],
    "retryHint": "The new amount is the original multiplied by \\(100\\%\\) plus the increase. Write that as a decimal and divide the new amount by it.",
    "backward": "Increasing by a percentage, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you undo a discount to find the price before it."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The mass of a toolbox is \\(42\\) kg, correct to the nearest kilogram. What is the lower bound of this measurement?",
    "options": [
      {
        "text": "\\(42\\) kg",
        "correct": false,
        "feedback": "Chose \\(42\\) kg. It is the measurement itself, not its lower bound."
      },
      {
        "text": "\\(42.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(42.5\\) kg. It is the upper bound, not the lower bound."
      },
      {
        "text": "\\(41.95\\) kg",
        "correct": false,
        "feedback": "Chose \\(41.95\\) kg. It takes off only \\(0.05\\). Half the rounding unit, \\(0.5\\), must come off."
      },
      {
        "text": "\\(41.5\\) kg",
        "correct": true,
        "feedback": "Correct. The rounding unit is \\(1\\), so half of it is \\(0.5\\). The lower bound is \\(42 − 0.5 = 41.5\\) kg."
      }
    ],
    "retryHint": "Find the rounding unit first, such as \\(1\\) or \\(0.1\\). Halve it, then subtract that half from the measurement.",
    "backward": "Rounding to a given accuracy, earlier in this chapter.",
    "forward": "Later in this chapter you combine lower bounds to bound a sum, a difference, a product and a quotient."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(14\\,091\\) to \\(3\\) significant figures.",
    "options": [
      {
        "text": "\\(14\\,100\\)",
        "correct": true,
        "feedback": "Correct. The first \\(3\\) significant figures are \\(140\\). The next digit is \\(9\\), so the figures become \\(141\\) followed by zeros to keep the place value: \\(14\\,100\\)."
      },
      {
        "text": "\\(14\\,090\\)",
        "correct": false,
        "feedback": "Chose \\(14\\,090\\). It is correct to \\(4\\) significant figures. The question asks for \\(3\\)."
      },
      {
        "text": "\\(141\\)",
        "correct": false,
        "feedback": "Chose \\(141\\). It has the right figures but the wrong size. The zeros must stay to keep the place value."
      },
      {
        "text": "\\(14\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(14\\,000\\). It cuts the number off after \\(3\\) significant figures without rounding. The next digit means the last figure must go up."
      }
    ],
    "retryHint": "Count digits from the first non-zero digit on the left. Keep that many, look at the next one to decide, then fill any remaining places with zeros.",
    "backward": "Significant figures, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter large numbers rounded to significant figures are written in standard form."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Write \\(17\\) cm as a percentage of \\(20\\) cm.",
    "options": [
      {
        "text": "\\(850\\%\\)",
        "correct": false,
        "feedback": "Chose \\(850\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\)."
      },
      {
        "text": "\\(17\\%\\)",
        "correct": false,
        "feedback": "Chose \\(17\\%\\). It is the number \\(17\\) with a percent sign. It must be compared with the whole, \\(20\\)."
      },
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). It is the percentage of the whole that is left over, not the percentage that \\(17\\) makes."
      },
      {
        "text": "\\(85\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(17\\) out of \\(20\\) is \\(17 ÷ 20 = 0.85\\), and \\(0.85 × 100 = 85\\%\\)."
      }
    ],
    "retryHint": "Write the part over the whole as a fraction. Then multiply the fraction by \\(100\\) to turn it into a percentage.",
    "backward": "One amount as a percentage of another, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find a percentage change by comparing with the original."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(5\\%\\) increase, the price of a backpack is ₹\\(420\\). Which calculation gives the price before the increase?",
    "options": [
      {
        "text": "\\(420 × 0.95\\)",
        "correct": false,
        "feedback": "Chose \\(420 × 0.95\\). It multiplies by the multiplier for the opposite change. Going back from the new amount means dividing by \\(1.05\\)."
      },
      {
        "text": "\\(420 × 1.05\\)",
        "correct": false,
        "feedback": "Chose \\(420 × 1.05\\). It multiplies by \\(1.05\\). That would apply the \\(5\\%\\) increase again instead of undoing it."
      },
      {
        "text": "\\(420 ÷ 0.95\\)",
        "correct": false,
        "feedback": "Chose \\(420 ÷ 0.95\\). It divides by the multiplier for the opposite change. The new amount is \\(105\\%\\) of the original, so divide by \\(1.05\\)."
      },
      {
        "text": "\\(420 ÷ 1.05\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(1.05\\) times the old price, so the old price is the new price divided by \\(1.05\\): \\(420 ÷ 1.05\\)."
      }
    ],
    "retryHint": "Ask what the given amount stands for. If it is the amount after the change, divide by the multiplier to get back to the original; if it is the original, multiply.",
    "backward": "Which calculation undoes an increase, earlier in this chapter.",
    "forward": "Later in this chapter you use the right calculation in a reverse percentage."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(2212\\) to the nearest \\(10\\).",
    "options": [
      {
        "text": "\\(2210\\)",
        "correct": true,
        "feedback": "Correct. Look at the digit after the tens place. It is less than \\(5\\), so round down: \\(2210\\)."
      },
      {
        "text": "\\(2220\\)",
        "correct": false,
        "feedback": "Chose \\(2220\\). It rounds up, but the last digit is \\(2\\), which is less than \\(5\\)."
      },
      {
        "text": "\\(2200\\)",
        "correct": false,
        "feedback": "Chose \\(2200\\). It rounds to the nearest \\(100\\), which is one place too few."
      },
      {
        "text": "\\(221\\)",
        "correct": false,
        "feedback": "Chose \\(221\\). It drops the digits instead of keeping them as zeros. The place value must stay: \\(2210\\) not \\(221\\)."
      }
    ],
    "backward": "Rounding to the nearest \\(10\\), \\(100\\) or \\(1000\\), from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the nearest \\(10\\) or \\(100\\) becomes the rounding unit for a lower and upper bound."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "What is \\(17.5\\%\\) of \\(1200\\) kg?",
    "options": [
      {
        "text": "\\(21\\,000\\) kg",
        "correct": false,
        "feedback": "Chose \\(21\\,000\\) kg. It multiplies by the percentage but never divides by \\(100\\)."
      },
      {
        "text": "\\(1410\\) kg",
        "correct": false,
        "feedback": "Chose \\(1410\\) kg. It is the amount after adding \\(17.5\\%\\) on, not \\(17.5\\%\\) of the amount."
      },
      {
        "text": "\\(210\\) kg",
        "correct": true,
        "feedback": "Correct. \\(17.5\\%\\) of \\(1200 = 1200 × 17.5 ÷ 100 = 210\\)."
      },
      {
        "text": "\\(990\\) kg",
        "correct": false,
        "feedback": "Chose \\(990\\) kg. It is the amount left after taking \\(17.5\\%\\) away, not \\(17.5\\%\\) of the amount."
      }
    ],
    "backward": "Percentages of decimal amounts, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you take percentages of prices that are not round numbers."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Express \\(0.003\\) in standard form.",
    "options": [
      {
        "text": "\\(3 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 10^{3}\\). It has a positive power, which would be a large number. A number less than \\(1\\) has a negative power of \\(10\\)."
      },
      {
        "text": "\\(3 × 10^{−3}\\)",
        "correct": true,
        "feedback": "Correct. The point moves \\(3\\) places to the right to make \\(3\\), so the power is negative: \\(0.003 = 3 × 10^{−3}\\)."
      },
      {
        "text": "\\(3 × 10^{−4}\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 10^{−4}\\). It counts one place too many. Count the places the point moves to the right to reach \\(3\\): \\(3\\)."
      },
      {
        "text": "\\(3 × 10^{−2}\\)",
        "correct": false,
        "feedback": "Chose \\(3 × 10^{−2}\\). It counts one place too few. Count the places the point moves to the right to reach \\(3\\): \\(3\\)."
      }
    ],
    "backward": "Negative powers of \\(10\\), from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter very small measurements such as a length in metres are compared in standard form."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A kettle costs ₹\\(1770\\) including GST at \\(18\\%\\). What is the price before GST is added?",
    "options": [
      {
        "text": "₹\\(1500\\)",
        "correct": true,
        "feedback": "Correct. The price including GST is \\(118\\%\\) of the price before GST, so the price before GST is ₹\\(1770 ÷ 1.18 =\\) ₹\\(1500\\)."
      },
      {
        "text": "₹\\(2088.60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2088.60\\). It adds \\(18\\%\\) again. The price before GST is smaller than the total."
      },
      {
        "text": "₹\\(1752\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1752\\). It subtracts \\(18\\) rupees. The GST is \\(18\\%\\) of the price before GST."
      },
      {
        "text": "₹\\(1451.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1451.40\\). It takes \\(18\\%\\) off the price including GST. The GST is \\(18\\%\\) of the price before GST, not of the total."
      }
    ],
    "backward": "GST and a percentage increase, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you reverse a profit to find a cost price."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The length of a ribbon is \\(4.35\\) cm, correct to \\(2\\) decimal places. If \\(x\\) is the exact measurement in cm, which inequality shows the possible values of \\(x\\)?",
    "options": [
      {
        "text": "\\(4.34 ≤ x &lt; 4.36\\)",
        "correct": false,
        "feedback": "Chose \\(4.34 ≤ x &lt; 4.36\\). It uses a whole unit, \\(0.01\\), either side of the measurement instead of half a unit."
      },
      {
        "text": "\\(4.345 &lt; x ≤ 4.355\\)",
        "correct": false,
        "feedback": "Chose \\(4.345 &lt; x ≤ 4.355\\). It has the signs the wrong way round. The lower bound is included and the upper bound is not."
      },
      {
        "text": "\\(4.349 ≤ x &lt; 4.351\\)",
        "correct": false,
        "feedback": "Chose \\(4.349 ≤ x &lt; 4.351\\). It uses \\(0.001\\) either side instead of half a unit, \\(0.005\\)."
      },
      {
        "text": "\\(4.345 ≤ x &lt; 4.355\\)",
        "correct": true,
        "feedback": "Correct. Half of the rounding unit \\(0.01\\) is \\(0.005\\), so the range runs from \\(4.35 − 0.005 = 4.345\\) up to, but not including, \\(4.35 + 0.005 = 4.355\\). So \\(4.345 ≤ x &lt; 4.355\\)."
      }
    ],
    "backward": "The idea of half a rounding unit, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you write the range of a length before working out an area from it."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Asha invests ₹\\(4000\\) at \\(7\\%\\) simple interest per year for \\(4\\) years. How much interest is earned?",
    "options": [
      {
        "text": "₹\\(5120\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5120\\). It is the total amount at the end, which includes the money invested. The interest is the extra part."
      },
      {
        "text": "₹\\(1120\\)",
        "correct": true,
        "feedback": "Correct. Each year the interest is \\(7\\%\\) of \\(4000 = 280\\). Over \\(4\\) years it is \\(280 × 4 =\\) ₹\\(1120\\)."
      },
      {
        "text": "₹\\(11\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(11\\,200\\). It divides by \\(10\\) instead of \\(100\\)."
      },
      {
        "text": "₹\\(280\\)",
        "correct": false,
        "feedback": "Chose ₹\\(280\\). It is the interest for one year only. It must be multiplied by the number of years, \\(4\\)."
      }
    ],
    "backward": "Percentage of an amount, earlier in this chapter.",
    "forward": "Later in this chapter you compare simple interest with compound interest."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(0.0001108\\) to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(0.0001\\)",
        "correct": true,
        "feedback": "Correct. Significant figures start at the first non-zero digit. The first \\(1\\) significant figure is \\(1\\), and the next digit, \\(1\\), decides the rounding: \\(0.0001\\)."
      },
      {
        "text": "\\(0.00011\\)",
        "correct": false,
        "feedback": "Chose \\(0.00011\\). It is correct to \\(2\\) significant figures. The question asks for \\(1\\)."
      },
      {
        "text": "\\(0.001\\)",
        "correct": false,
        "feedback": "Chose \\(0.001\\). It has the right figures but the wrong place value. The zeros after the decimal point must stay."
      },
      {
        "text": "\\(0.0\\)",
        "correct": false,
        "feedback": "Chose \\(0.0\\). It rounds to \\(1\\) decimal place, not \\(1\\) significant figure. Significant figures start at the first non-zero digit."
      }
    ],
    "backward": "Significant figures of small decimals, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter small numbers rounded to significant figures are written in standard form with a negative power."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Write \\(45\\%\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{9}{20}\\)",
        "correct": true,
        "feedback": "Correct. \\(45\\%\\) means \\(45\\) out of \\(100\\). Dividing top and bottom by \\(5\\) gives \\(\\frac{9}{20}\\)."
      },
      {
        "text": "\\(\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{2}\\). It divides by \\(10\\) instead of by \\(100\\)."
      },
      {
        "text": "\\(\\frac{45}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{45}{100}\\). It is the right fraction but it is not in its simplest form."
      },
      {
        "text": "\\(\\frac{20}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{9}\\). It turns the fraction upside down."
      }
    ],
    "backward": "Converting percentages to fractions, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you turn a part and a whole into a percentage change."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Write \\(8.7 × 10^{3}\\) as an ordinary number.",
    "options": [
      {
        "text": "\\(26.1\\)",
        "correct": false,
        "feedback": "Chose \\(26.1\\). It multiplies the number in front by the power, \\(3\\), instead of moving the point."
      },
      {
        "text": "\\(8700\\)",
        "correct": true,
        "feedback": "Correct. The power \\(3\\) means the point moves \\(3\\) places to the right, so \\(8.7 × 10^{3} = 8700\\)."
      },
      {
        "text": "\\(870\\)",
        "correct": false,
        "feedback": "Chose \\(870\\). It has one zero too few. Move the point the number of places shown by the power."
      },
      {
        "text": "\\(0.0087\\)",
        "correct": false,
        "feedback": "Chose \\(0.0087\\). It has the point moved the wrong way. A positive power makes the number larger."
      }
    ],
    "backward": "Writing a number in full from standard form, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you convert between units of volume and capacity by shifting powers of \\(10\\)."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(12\\%\\) reduction, the price of a desk lamp is ₹\\(1056\\). Which calculation gives the price before the reduction?",
    "options": [
      {
        "text": "\\(1056 × 0.88\\)",
        "correct": false,
        "feedback": "Chose \\(1056 × 0.88\\). It multiplies by \\(0.88\\). That would apply the \\(12\\%\\) decrease again instead of undoing it."
      },
      {
        "text": "\\(1056 ÷ 1.12\\)",
        "correct": false,
        "feedback": "Chose \\(1056 ÷ 1.12\\). It divides by the multiplier for the opposite change. The new amount is \\(88\\%\\) of the original, so divide by \\(0.88\\)."
      },
      {
        "text": "\\(1056 × 1.12\\)",
        "correct": false,
        "feedback": "Chose \\(1056 × 1.12\\). It multiplies by the multiplier for the opposite change. Going back from the new amount means dividing by \\(0.88\\)."
      },
      {
        "text": "\\(1056 ÷ 0.88\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(0.88\\) times the old price, so the old price is the new price divided by \\(0.88\\): \\(1056 ÷ 0.88\\)."
      }
    ],
    "backward": "Finding the original amount after a percentage change, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you reverse a discount to find the original price."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The thickness of a book is \\(5.25\\) cm, correct to \\(2\\) decimal places. Which of these could be the exact measurement?",
    "options": [
      {
        "text": "\\(5.246\\) cm",
        "correct": true,
        "feedback": "Correct. The exact measurement lies from \\(5.245\\) up to, but not including, \\(5.255\\). \\(5.246\\) is in that range, so it rounds to \\(5.25\\)."
      },
      {
        "text": "\\(5.256\\) cm",
        "correct": false,
        "feedback": "Chose \\(5.256\\) cm. It is above the upper bound \\(5.255\\), so it rounds to \\(5.26\\), not to \\(5.25\\)."
      },
      {
        "text": "\\(5.255\\) cm",
        "correct": false,
        "feedback": "Chose \\(5.255\\) cm. It is not possible. The upper bound itself rounds up to \\(5.26\\), not to \\(5.25\\)."
      },
      {
        "text": "\\(5.26\\) cm",
        "correct": false,
        "feedback": "Chose \\(5.26\\) cm. It is the next value up at this accuracy, not a value that rounds to \\(5.25\\)."
      }
    ],
    "backward": "Inequalities and intervals, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you test candidate values against both ends of an interval."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Sana puts ₹\\(12\\,000\\) in an account that pays \\(6\\%\\) simple interest per year. How much is in the account after \\(3\\) years?",
    "options": [
      {
        "text": "₹\\(14\\,160\\)",
        "correct": true,
        "feedback": "Correct. The interest is ₹\\(12\\,000 × 6 × 3 ÷ 100 =\\) ₹\\(2160\\), so the total is ₹\\(12\\,000 +\\) ₹\\(2160 =\\) ₹\\(14\\,160\\)."
      },
      {
        "text": "₹\\(33\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(33\\,600\\). It divides by \\(10\\) instead of \\(100\\) when finding the interest."
      },
      {
        "text": "₹\\(2160\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2160\\). It is only the interest. The amount in the account includes the money first put in."
      },
      {
        "text": "₹\\(12\\,720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12\\,720\\). It adds the interest for one year only. There are \\(3\\) years of interest."
      }
    ],
    "backward": "Simple interest and the total amount, earlier in this chapter.",
    "forward": "Later in this chapter you compare the total amount under simple and compound interest."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Estimate \\(3.91 × 58.6\\) by rounding each number to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(236\\)",
        "correct": false,
        "feedback": "Chose \\(236\\). It rounds to the nearest whole number, not to \\(1\\) significant figure. \\(58.6\\) rounds to \\(60\\) to \\(1\\) significant figure."
      },
      {
        "text": "\\(240\\)",
        "correct": true,
        "feedback": "Correct. \\(3.91 ≈ 4\\) and \\(58.6 ≈ 60\\), so the estimate is \\(4 × 60 = 240\\)."
      },
      {
        "text": "\\(234.4\\)",
        "correct": false,
        "feedback": "Chose \\(234.4\\). It rounds only \\(3.91\\) to \\(1\\) significant figure. \\(58.6\\) must be rounded too."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It has the wrong place value. Rounding to \\(1\\) significant figure keeps the size: \\(58.6\\) becomes \\(60\\), not \\(6\\)."
      }
    ],
    "backward": "Estimating a product by rounding to \\(1\\) significant figure, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 16) you estimate an area before working it out exactly, to check its size."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Increase ₹\\(400\\) by \\(12\\%\\).",
    "options": [
      {
        "text": "₹\\(352\\)",
        "correct": false,
        "feedback": "Chose ₹\\(352\\). It takes the percentage off. The question asks for an increase."
      },
      {
        "text": "₹\\(412\\)",
        "correct": false,
        "feedback": "Chose ₹\\(412\\). It adds \\(12\\) to the amount instead of \\(12\\%\\) of it."
      },
      {
        "text": "₹\\(448\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\%\\) of \\(400\\) is \\(48\\), and \\(400 + 48 = 448\\)."
      },
      {
        "text": "₹\\(48\\)",
        "correct": false,
        "feedback": "Chose ₹\\(48\\). It is only the increase, \\(12\\%\\) of \\(400\\). The amount itself must be added."
      }
    ],
    "backward": "Increasing by a percentage, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you use a multiplier to increase in a single step."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Which of these is a correct standard form number?",
    "options": [
      {
        "text": "\\(0.053 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(0.053 × 10^{7}\\). It has a number less than \\(0.1\\) in front of the power. Moving the point two places to the right and taking \\(2\\) off the power puts it in standard form."
      },
      {
        "text": "\\(5.3 × 10^{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(5.3 × 10^{5}\\) has \\(5.3\\) in front of the power, which is at least \\(1\\) and less than \\(10\\), so it is in standard form."
      },
      {
        "text": "\\(530 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(530 × 10^{3}\\). It has \\(100\\) or more in front of the power. Moving the point two places to the left and adding \\(2\\) to the power puts it in standard form."
      },
      {
        "text": "\\(53 × 10^{4}\\)",
        "correct": false,
        "feedback": "Chose \\(53 × 10^{4}\\). It has \\(10\\) or more in front of the power. Moving the point one place to the left and adding \\(1\\) to the power puts it in standard form."
      }
    ],
    "backward": "The rule for a standard form number, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you write the answers to calculations in standard form."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "The price of a ticket is increased by \\(10\\%\\) and then increased by a further \\(5\\%\\). What is the overall percentage increase?",
    "options": [
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). It adds \\(10\\%\\) and \\(5\\%\\). The second increase is on the new, larger amount, so the total is more than \\(15\\%\\)."
      },
      {
        "text": "\\(115.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(115.5\\%\\). It is the final amount as a percentage of the start, \\(115.5\\%\\). The increase is the part over \\(100\\%\\)."
      },
      {
        "text": "\\(15.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.1 × 1.05 = 1.155\\), so the overall increase is \\(15.5\\%\\)."
      },
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). It uses only the second increase. Both increases count, and the second one is taken on the new, larger amount."
      }
    ],
    "backward": "Increasing by a percentage, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you combine two percentage changes into one multiplier."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A cycle trail is \\(6.2\\) km long, correct to \\(1\\) decimal place. A walking trail is \\(9.1\\) km long, correct to \\(1\\) decimal place. Work out the upper bound of their total length.",
    "options": [
      {
        "text": "\\(15.4\\) km",
        "correct": true,
        "feedback": "Correct. The upper bound of the total is the sum of the upper bounds: \\(6.25 + 9.15 = 15.4\\) km."
      },
      {
        "text": "\\(15.2\\) km",
        "correct": false,
        "feedback": "Chose \\(15.2\\) km. It adds the lower bounds. The upper bound of a total uses the upper bounds."
      },
      {
        "text": "\\(15.3\\) km",
        "correct": false,
        "feedback": "Chose \\(15.3\\) km. It adds the measurements as given, with no bounds."
      },
      {
        "text": "\\(15.5\\) km",
        "correct": false,
        "feedback": "Chose \\(15.5\\) km. It adds a whole rounding unit to each measurement instead of half a unit."
      }
    ],
    "backward": "Upper bounds, earlier in this chapter.",
    "forward": "Later in this chapter you use bounds to find the largest possible difference."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Meera invests ₹\\(25\\,000\\) at \\(8\\%\\) compound interest per year. How much is the investment worth after \\(3\\) years?",
    "options": [
      {
        "text": "₹\\(31\\,492.80\\)",
        "correct": true,
        "feedback": "Correct. Each year the amount is multiplied by \\(1.08\\). After \\(3\\) years it is ₹\\(25\\,000 × 1.08^{3} =\\) ₹\\(31\\,492.80\\)."
      },
      {
        "text": "₹\\(31\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(31\\,000\\). It is the simple interest amount. With compound interest the interest is added to the amount each year before the next year is worked out."
      },
      {
        "text": "₹\\(29\\,160\\)",
        "correct": false,
        "feedback": "Chose ₹\\(29\\,160\\). It uses only \\(2\\) years of growth."
      },
      {
        "text": "₹\\(6492.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6492.80\\). It is the interest earned. The question asks for the total amount, so the money first invested must be added."
      }
    ],
    "backward": "The multiplier and repeated percentage change, earlier in this chapter.",
    "forward": "Later in this chapter you find the interest by subtracting the original amount."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Which of these numbers is \\(930\\) when rounded to \\(2\\) significant figures?",
    "options": [
      {
        "text": "\\(937\\)",
        "correct": false,
        "feedback": "Chose \\(937\\). It rounds to \\(940\\) to \\(2\\) significant figures, not \\(930\\). The third figure is \\(7\\)."
      },
      {
        "text": "\\(936\\)",
        "correct": false,
        "feedback": "Chose \\(936\\). It rounds to \\(940\\) to \\(2\\) significant figures, not \\(930\\). The third figure is \\(6\\)."
      },
      {
        "text": "\\(932\\)",
        "correct": true,
        "feedback": "Correct. \\(932\\) has third figure \\(2\\), so it rounds to \\(930\\)."
      },
      {
        "text": "\\(939\\)",
        "correct": false,
        "feedback": "Chose \\(939\\). It rounds to \\(940\\) to \\(2\\) significant figures, not \\(930\\). The third figure is \\(9\\)."
      }
    ],
    "backward": "Significant figures and rounding, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a given number of significant figures."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Lakshmi scored \\(43\\) marks out of \\(50\\) in a test. What is this as a percentage?",
    "options": [
      {
        "text": "\\(860\\%\\)",
        "correct": false,
        "feedback": "Chose \\(860\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\)."
      },
      {
        "text": "\\(86\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(43 ÷ 50 = 0.86\\), and \\(0.86 × 100 = 86\\%\\), so Lakshmi scored \\(86\\%\\)."
      },
      {
        "text": "\\(14\\%\\)",
        "correct": false,
        "feedback": "Chose \\(14\\%\\). It is the percentage of the whole that is left over, not the percentage that \\(43\\) makes."
      },
      {
        "text": "\\(43\\%\\)",
        "correct": false,
        "feedback": "Chose \\(43\\%\\). It is the number \\(43\\) with a percent sign. It must be compared with the whole, \\(50\\)."
      }
    ],
    "backward": "Percentages in context, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you compare percentages from different totals."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Which of these numbers is the largest: \\(7.7 × 10^{6}\\); \\(7 × 10^{5}\\); \\(3.8 × 10^{7}\\); \\(2.8 × 10^{7}\\)?",
    "options": [
      {
        "text": "\\(2.8 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2.8 × 10^{7}\\). It has the same power of \\(10\\) as \\(3.8 × 10^{7}\\), so the numbers in front decide, and \\(2.8\\) is less than \\(3.8\\)."
      },
      {
        "text": "\\(7.7 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(7.7 × 10^{6}\\). It has the biggest number in front, but the power of \\(10\\) decides the size first. Compare the powers, then the numbers in front."
      },
      {
        "text": "\\(3.8 × 10^{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(3.8 × 10^{7}\\) is the largest. The power of \\(10\\) decides the size before the number in front does, so compare the powers first."
      },
      {
        "text": "\\(7 × 10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 10^{5}\\). It has a different power of \\(10\\) from \\(3.8 × 10^{7}\\), and the power decides the size first: it makes this number the smaller of the two."
      }
    ],
    "backward": "Comparing numbers written with powers of \\(10\\), from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 25) you put data values in order before finding medians and quartiles."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "Meera sells a clock for ₹\\(144\\) and makes a profit of \\(20\\%\\) on the cost price. What was the cost price?",
    "options": [
      {
        "text": "₹\\(115.20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(115.20\\). It takes \\(20\\%\\) off the selling price. The profit is \\(20\\%\\) of the cost price, not of the selling price."
      },
      {
        "text": "₹\\(120\\)",
        "correct": true,
        "feedback": "Correct. The selling price is \\(120\\%\\) of the cost price, so the cost price is ₹\\(144 ÷ 1.2 =\\) ₹\\(120\\)."
      },
      {
        "text": "₹\\(124\\)",
        "correct": false,
        "feedback": "Chose ₹\\(124\\). It subtracts \\(20\\) rupees. The profit is \\(20\\%\\) of the cost price."
      },
      {
        "text": "₹\\(180\\)",
        "correct": false,
        "feedback": "Chose ₹\\(180\\). It divides by \\(80\\%\\). The selling price is \\(120\\%\\) of the cost price."
      }
    ],
    "backward": "Percentage profit, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find the cost price after two changes of price."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The mass of a cow is \\(880\\) kg, correct to the nearest \\(10\\) kilograms. What is the greatest possible difference, in kg, between the exact measurement and \\(880\\)?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It is the whole rounding unit, the width of the interval. The exact value is in the middle of it, so it can be at most half of \\(10\\) away."
      },
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). It halves \\(1\\), the place after the rounding unit. That place decides the rounding, but the error is half of the unit itself, \\(10\\)."
      },
      {
        "text": "\\(885\\)",
        "correct": false,
        "feedback": "Chose \\(885\\). It is the upper bound, \\(885\\). The question asks how far the exact value can be from \\(880\\), which is the upper bound minus \\(880\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The rounding unit is \\(10\\), so the exact value can be at most half of that, \\(5\\), away from \\(880\\)."
      }
    ],
    "backward": "Half the rounding unit, earlier in this chapter.",
    "forward": "In a later chapter the greatest possible error is used to say how many figures an answer can fairly be given to."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(10\\,000\\) earns ₹\\(2000\\) simple interest in \\(2\\) years. What is the rate of interest per year?",
    "options": [
      {
        "text": "\\(1000\\%\\)",
        "correct": false,
        "feedback": "Chose \\(1000\\%\\). It is the interest each year in rupees, not a percentage of the amount invested."
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). It is the interest over all \\(2\\) years as a percentage of ₹\\(10\\,000\\). The rate is per year, so divide by \\(2\\)."
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). It multiplies by \\(2\\) instead of dividing. The interest over \\(2\\) years is more than one year of interest."
      },
      {
        "text": "\\(10\\%\\)",
        "correct": true,
        "feedback": "Correct. The interest each year is ₹\\(2000 ÷ 2 =\\) ₹\\(1000\\), and \\(1000 ÷ 10\\,000 × 100 = 10\\%\\)."
      }
    ],
    "backward": "Rearranging a formula, from Chapter 3 (Ch3).",
    "forward": "Later in this chapter you find a compound rate from an initial and a final amount."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Which of these numbers is \\(900\\) when rounded to \\(2\\) significant figures?",
    "options": [
      {
        "text": "\\(894\\)",
        "correct": false,
        "feedback": "Chose \\(894\\). It rounds to \\(890\\) to \\(2\\) significant figures, not \\(900\\). The third figure is \\(4\\)."
      },
      {
        "text": "\\(897\\)",
        "correct": true,
        "feedback": "Correct. \\(897\\) has third figure \\(7\\), so it rounds to \\(900\\)."
      },
      {
        "text": "\\(893\\)",
        "correct": false,
        "feedback": "Chose \\(893\\). It rounds to \\(890\\) to \\(2\\) significant figures, not \\(900\\). The third figure is \\(3\\)."
      },
      {
        "text": "\\(891\\)",
        "correct": false,
        "feedback": "Chose \\(891\\). It rounds to \\(890\\) to \\(2\\) significant figures, not \\(900\\). The third figure is \\(1\\)."
      }
    ],
    "backward": "Checking a rounded value to significant figures, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 24) you round averages and other statistics to a given number of significant figures."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(0.0005829\\) to \\(1\\) significant figure.",
    "options": [
      {
        "text": "\\(0.00058\\)",
        "correct": false,
        "feedback": "Chose \\(0.00058\\). It is correct to \\(2\\) significant figures. The question asks for \\(1\\)."
      },
      {
        "text": "\\(0.0005\\)",
        "correct": false,
        "feedback": "Chose \\(0.0005\\). It cuts the number off after the significant figures without rounding."
      },
      {
        "text": "\\(0.0006\\)",
        "correct": true,
        "feedback": "Correct. Significant figures start at the first non-zero digit. The first \\(1\\) significant figure is \\(5\\), and the next digit, \\(8\\), decides the rounding: \\(0.0006\\)."
      },
      {
        "text": "\\(0.006\\)",
        "correct": false,
        "feedback": "Chose \\(0.006\\). It has the right figures but the wrong place value. The zeros after the decimal point must stay."
      }
    ],
    "backward": "Place value after the decimal point, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you write small numbers like this in standard form."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Which of these numbers is the largest: \\(6 × 10^{7}\\); \\(2.4 × 10^{7}\\); \\(8.1 × 10^{6}\\); \\(7.8 × 10^{6}\\)?",
    "options": [
      {
        "text": "\\(2.4 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2.4 × 10^{7}\\). It has the same power of \\(10\\) as \\(6 × 10^{7}\\), so the numbers in front decide, and \\(2.4\\) is less than \\(6\\)."
      },
      {
        "text": "\\(8.1 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(8.1 × 10^{6}\\). It has the biggest number in front, but the power of \\(10\\) decides the size first. Compare the powers, then the numbers in front."
      },
      {
        "text": "\\(7.8 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(7.8 × 10^{6}\\). It has a different power of \\(10\\) from \\(6 × 10^{7}\\), and the power decides the size first: it makes this number the smaller of the two."
      },
      {
        "text": "\\(6 × 10^{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 10^{7}\\) is the largest. The power of \\(10\\) decides the size before the number in front does, so compare the powers first."
      }
    ],
    "backward": "Comparing numbers written with powers of \\(10\\), from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 25) you put data values in order before finding medians and quartiles."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Write \\(5 × 10^{7}\\) as an ordinary number.",
    "options": [
      {
        "text": "\\(50\\,000\\,000\\)",
        "correct": true,
        "feedback": "Correct. The power \\(7\\) means the point moves \\(7\\) places to the right, so \\(5 × 10^{7} = 50\\,000\\,000\\)."
      },
      {
        "text": "\\(500\\,000\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(500\\,000\\,000\\). It has one zero too many. Move the point the number of places shown by the power."
      },
      {
        "text": "\\(0.0000005\\)",
        "correct": false,
        "feedback": "Chose \\(0.0000005\\). It has the point moved the wrong way. A positive power makes the number larger."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). It multiplies the number in front by the power, \\(7\\), instead of moving the point."
      }
    ],
    "backward": "Powers of \\(10\\) as place value, from Stage 9 (S9-Ch1).",
    "forward": "Later in this chapter you convert a result back to an ordinary number to check that it is sensible."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The length of a plank is \\(6.89\\) m, correct to \\(2\\) decimal places. Which of these could be the exact measurement?",
    "options": [
      {
        "text": "\\(6.9\\) m",
        "correct": false,
        "feedback": "Chose \\(6.9\\) m. It is the next value up at this accuracy, not a value that rounds to \\(6.89\\)."
      },
      {
        "text": "\\(6.893\\) m",
        "correct": true,
        "feedback": "Correct. The exact measurement lies from \\(6.885\\) up to, but not including, \\(6.895\\). \\(6.893\\) is in that range, so it rounds to \\(6.89\\)."
      },
      {
        "text": "\\(6.895\\) m",
        "correct": false,
        "feedback": "Chose \\(6.895\\) m. It is not possible. The upper bound itself rounds up to \\(6.9\\), not to \\(6.89\\)."
      },
      {
        "text": "\\(6.896\\) m",
        "correct": false,
        "feedback": "Chose \\(6.896\\) m. It is above the upper bound \\(6.895\\), so it rounds to \\(6.9\\), not to \\(6.89\\)."
      }
    ],
    "backward": "Inequalities and intervals, from Stage 9 (S9-Ch4).",
    "forward": "Later in this chapter you test candidate values against both ends of an interval."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A rope is \\(3.3\\) m long, correct to \\(1\\) decimal place. A pole is \\(7.7\\) m long, correct to \\(1\\) decimal place. Work out the upper bound of their total length.",
    "options": [
      {
        "text": "\\(10.9\\) m",
        "correct": false,
        "feedback": "Chose \\(10.9\\) m. It adds the lower bounds. The upper bound of a total uses the upper bounds."
      },
      {
        "text": "\\(11.1\\) m",
        "correct": true,
        "feedback": "Correct. The upper bound of the total is the sum of the upper bounds: \\(3.35 + 7.75 = 11.1\\) m."
      },
      {
        "text": "\\(11\\) m",
        "correct": false,
        "feedback": "Chose \\(11\\) m. It uses the upper bound of one measurement and the lower bound of the other."
      },
      {
        "text": "\\(11.2\\) m",
        "correct": false,
        "feedback": "Chose \\(11.2\\) m. It adds a whole rounding unit to each measurement instead of half a unit."
      }
    ],
    "backward": "Upper bounds, earlier in this chapter.",
    "forward": "Later in this chapter you use bounds to find the largest possible difference."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Farhan scored \\(22\\) marks out of \\(40\\) in a test. What is this as a percentage?",
    "options": [
      {
        "text": "\\(22\\%\\)",
        "correct": false,
        "feedback": "Chose \\(22\\%\\). It is the number \\(22\\) with a percent sign. It must be compared with the whole, \\(40\\)."
      },
      {
        "text": "\\(5.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5.5\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(10\\)."
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). It is the percentage of the whole that is left over, not the percentage that \\(22\\) makes."
      },
      {
        "text": "\\(55\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(22 ÷ 40 = 0.55\\), and \\(0.55 × 100 = 55\\%\\), so Farhan scored \\(55\\%\\)."
      }
    ],
    "backward": "Part over whole in real contexts, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find how much a percentage of a total comes to."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Write \\(72\\%\\) as a fraction in its simplest form.",
    "options": [
      {
        "text": "\\(\\frac{72}{100}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{72}{100}\\). It is the right fraction but it is not in its simplest form."
      },
      {
        "text": "\\(\\frac{36}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{36}{5}\\). It divides by \\(10\\) instead of by \\(100\\)."
      },
      {
        "text": "\\(\\frac{18}{25}\\)",
        "correct": true,
        "feedback": "Correct. \\(72\\%\\) means \\(72\\) out of \\(100\\). Dividing top and bottom by \\(4\\) gives \\(\\frac{18}{25}\\)."
      },
      {
        "text": "\\(\\frac{1}{72}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{72}\\). It puts the percentage in the bottom of the fraction instead of over \\(100\\)."
      }
    ],
    "backward": "Converting percentages to fractions, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you turn a part and a whole into a percentage change."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "Nisha sells a bench for ₹\\(325\\) and makes a profit of \\(30\\%\\) on the cost price. What was the cost price?",
    "options": [
      {
        "text": "₹\\(250\\)",
        "correct": true,
        "feedback": "Correct. The selling price is \\(130\\%\\) of the cost price, so the cost price is ₹\\(325 ÷ 1.3 =\\) ₹\\(250\\)."
      },
      {
        "text": "₹\\(295\\)",
        "correct": false,
        "feedback": "Chose ₹\\(295\\). It subtracts \\(30\\) rupees. The profit is \\(30\\%\\) of the cost price."
      },
      {
        "text": "₹\\(422.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(422.50\\). It adds more to the selling price. The cost price is less than the selling price."
      },
      {
        "text": "₹\\(227.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(227.50\\). It takes \\(30\\%\\) off the selling price. The profit is \\(30\\%\\) of the cost price, not of the selling price."
      }
    ],
    "backward": "Selling price and profit, earlier in this chapter.",
    "forward": "Later in this chapter you reverse a percentage increase and a percentage decrease applied one after the other."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(25\\%\\) reduction, the price of a water bottle is ₹\\(600\\). Which calculation gives the price before the reduction?",
    "options": [
      {
        "text": "\\(600 × 1.25\\)",
        "correct": false,
        "feedback": "Chose \\(600 × 1.25\\). It multiplies by the multiplier for the opposite change. Going back from the new amount means dividing by \\(0.75\\)."
      },
      {
        "text": "\\(600 ÷ 0.75\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(0.75\\) times the old price, so the old price is the new price divided by \\(0.75\\): \\(600 ÷ 0.75\\)."
      },
      {
        "text": "\\(600 ÷ 1.25\\)",
        "correct": false,
        "feedback": "Chose \\(600 ÷ 1.25\\). It divides by the multiplier for the opposite change. The new amount is \\(75\\%\\) of the original, so divide by \\(0.75\\)."
      },
      {
        "text": "\\(600 × 0.75\\)",
        "correct": false,
        "feedback": "Chose \\(600 × 0.75\\). It multiplies by \\(0.75\\). That would apply the \\(25\\%\\) decrease again instead of undoing it."
      }
    ],
    "backward": "A decrease and its reverse, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you undo a scaling by dividing by the same multiplier."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Nisha invests ₹\\(6000\\) at \\(8\\%\\) compound interest per year. How much is the investment worth after \\(2\\) years?",
    "options": [
      {
        "text": "₹\\(998.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(998.40\\). It is the interest earned. The question asks for the total amount, so the money first invested must be added."
      },
      {
        "text": "₹\\(6960\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6960\\). It is the simple interest amount. With compound interest the interest is added to the amount each year before the next year is worked out."
      },
      {
        "text": "₹\\(6998.40\\)",
        "correct": true,
        "feedback": "Correct. Each year the amount is multiplied by \\(1.08\\). After \\(2\\) years it is ₹\\(6000 × 1.08^{2} =\\) ₹\\(6998.40\\)."
      },
      {
        "text": "₹\\(6480\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6480\\). It uses only \\(1\\) year of growth."
      }
    ],
    "backward": "Powers and repeated multiplication, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same formula for population growth."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(12\\,000\\) earns ₹\\(1440\\) simple interest in \\(3\\) years. What is the rate of interest per year?",
    "options": [
      {
        "text": "\\(36\\%\\)",
        "correct": false,
        "feedback": "Chose \\(36\\%\\). It multiplies by \\(3\\) instead of dividing. The interest over \\(3\\) years is more than one year of interest."
      },
      {
        "text": "\\(0.04\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.04\\%\\). It is a decimal. It must be multiplied by \\(100\\) to give a percentage."
      },
      {
        "text": "\\(4\\%\\)",
        "correct": true,
        "feedback": "Correct. The interest each year is ₹\\(1440 ÷ 3 =\\) ₹\\(480\\), and \\(480 ÷ 12\\,000 × 100 = 4\\%\\)."
      },
      {
        "text": "\\(12\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12\\%\\). It is the interest over all \\(3\\) years as a percentage of ₹\\(12\\,000\\). The rate is per year, so divide by \\(3\\)."
      }
    ],
    "backward": "Rearranging a formula, from Chapter 3 (Ch3).",
    "forward": "In a later chapter you find a growth rate from a starting value and a final value."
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
  title: "Accuracy, Percentages and Growth — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Rounding and estimation, standard form, bounds, percentage change, reverse percentages, and interest, growth and decay — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It is a check on how secure your skills already are with: rounding and estimating, standard form, upper and lower bounds, percentages and percentage change, reverse percentages and repeated percentage changes, and simple and compound interest. No calculator is needed: the numbers are chosen so that the working fits on paper. For each question, ask yourself first what is being asked, and write the calculation before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
