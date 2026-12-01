// Accuracy, Percentages and Growth — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-accuracy-percentages-growth-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch4AccuracyPercentagesGrowthL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-4-accuracy-percentages-growth";
const CHAPTER_NAME = "Accuracy, Percentages and Growth";
const LEVEL = 3;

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
    "question": "A spreadsheet works out the mean of five \\(400\\) m lap times as \\(62.6877\\) seconds. Round this to \\(2\\) decimal places.",
    "options": [
      {
        "text": "\\(62.68\\) seconds",
        "correct": false,
        "feedback": "Chose \\(62.68\\) seconds. It cuts the number off after \\(2\\) decimal places without rounding. The next digit is \\(7\\), so the last digit must go up by \\(1\\)."
      },
      {
        "text": "\\(62.688\\) seconds",
        "correct": false,
        "feedback": "Chose \\(62.688\\) seconds. It is correct to \\(3\\) decimal places. The question asks for \\(2\\) decimal places."
      },
      {
        "text": "\\(62.7\\) seconds",
        "correct": false,
        "feedback": "Chose \\(62.7\\) seconds. It is correct to \\(1\\) decimal place, which is one place too few."
      },
      {
        "text": "\\(62.69\\) seconds",
        "correct": true,
        "feedback": "Correct. The digit after the second decimal place is \\(7\\), so the value is \\(62.69\\) seconds."
      }
    ],
    "retryHint": "Underline the last decimal place you keep. Look only at the digit just after it: \\(5\\) or more rounds up. Write every place the question asks for, even a final zero.",
    "backward": "Rounding to decimal places, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter you decide how many decimal places an answer deserves."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Sana buys a phone for ₹\\(800\\) and sells it for ₹\\(480\\). What is the percentage loss?",
    "options": [
      {
        "text": "\\(400\\%\\)",
        "correct": false,
        "feedback": "Chose \\(400\\%\\). It has the decimal point one place out. Multiply the decimal by \\(100\\), not by \\(1000\\)."
      },
      {
        "text": "\\(40\\%\\)",
        "correct": true,
        "feedback": "Correct. The loss is ₹\\(800 −\\) ₹\\(480 =\\) ₹\\(320\\). As a percentage of the cost price, \\(320 ÷ 800 × 100 = 40\\%\\)."
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). It is the selling price as a percentage of the cost price. The loss is what is taken away from \\(100\\%\\)."
      },
      {
        "text": "\\(320\\%\\)",
        "correct": false,
        "feedback": "Chose \\(320\\%\\). It is the loss, ₹\\(320\\), written with a percent sign. It must be divided by the cost price and multiplied by \\(100\\)."
      }
    ],
    "retryHint": "Find the loss by subtracting the selling price from the cost price. Then write that loss over the cost price and multiply by \\(100\\).",
    "backward": "Percentage loss, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find a percentage change from an original amount and a new amount."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "Work out \\(3.1 × 10^{5} + 2.9 × 10^{5}\\). Give your answer in standard form.",
    "options": [
      {
        "text": "\\(8.99 × 10^{5}\\)",
        "correct": false,
        "feedback": "Chose \\(8.99 × 10^{5}\\). It multiplies the numbers in front. For an addition, add them."
      },
      {
        "text": "\\(6 × 10^{5}\\)",
        "correct": true,
        "feedback": "Correct. The powers are the same, so add the numbers in front: \\(3.1 + 2.9 = 6\\). The answer is \\(6 × 10^{5}\\)."
      },
      {
        "text": "\\(6 × 10^{6}\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 10^{6}\\). It increases the power. The numbers in front add to less than \\(10\\), so the power stays the same."
      },
      {
        "text": "\\(6 × 10^{10}\\)",
        "correct": false,
        "feedback": "Chose \\(6 × 10^{10}\\). It adds the powers of \\(10\\). When the powers are the same, keep the power and add the numbers in front."
      }
    ],
    "retryHint": "The powers are the same, so write the numbers in front inside a bracket and add them. Then multiply the result by the common power of \\(10\\).",
    "backward": "Adding numbers with the same power of \\(10\\), from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter (Chapter 17) you add volumes given in different units, which is the same as matching powers of \\(10\\) first."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(12\\%\\) reduction, the price of a pressure cooker is ₹\\(704\\). Which calculation gives the price before the reduction?",
    "options": [
      {
        "text": "\\(704 ÷ 0.88\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(0.88\\) times the old price, so the old price is the new price divided by \\(0.88\\): \\(704 ÷ 0.88\\)."
      },
      {
        "text": "\\(704 ÷ 1.12\\)",
        "correct": false,
        "feedback": "Chose \\(704 ÷ 1.12\\). It divides by the multiplier for the opposite change. The new amount is \\(88\\%\\) of the original, so divide by \\(0.88\\)."
      },
      {
        "text": "\\(704 × 1.12\\)",
        "correct": false,
        "feedback": "Chose \\(704 × 1.12\\). It multiplies by the multiplier for the opposite change. Going back from the new amount means dividing by \\(0.88\\)."
      },
      {
        "text": "\\(704 × 0.88\\)",
        "correct": false,
        "feedback": "Chose \\(704 × 0.88\\). It multiplies by \\(0.88\\). That would apply the \\(12\\%\\) decrease again instead of undoing it."
      }
    ],
    "retryHint": "Ask what the given amount stands for: the original, or the amount after the decrease. Then decide whether the multiplier takes you from the given amount to the other amount, or the other way round.",
    "backward": "Dividing by a multiplier below \\(1\\), earlier in this chapter.",
    "forward": "In a later chapter (Chapter 5) you decide whether to multiply or divide by a scale factor."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "The mass of a cow is \\(710\\) kg, correct to the nearest \\(10\\) kilograms. What is the lower bound of this measurement?",
    "options": [
      {
        "text": "\\(709.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(709.5\\) kg. It takes off only \\(0.5\\). Half the rounding unit, \\(5\\), must come off."
      },
      {
        "text": "\\(710\\) kg",
        "correct": false,
        "feedback": "Chose \\(710\\) kg. It is the measurement itself, not its lower bound."
      },
      {
        "text": "\\(705\\) kg",
        "correct": true,
        "feedback": "Correct. The rounding unit is \\(10\\), so half of it is \\(5\\). The lower bound is \\(710 − 5 = 705\\) kg."
      },
      {
        "text": "\\(700\\) kg",
        "correct": false,
        "feedback": "Chose \\(700\\) kg. It takes off a whole unit, \\(10\\), instead of half a unit."
      }
    ],
    "retryHint": "The rounding unit is the number after the word nearest. Halve it and subtract it from the rounded value.",
    "backward": "Rounding to the nearest \\(10\\) or \\(100\\), earlier in this chapter.",
    "forward": "Later in this chapter you use lower bounds to find the smallest possible difference."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "Suresh invests ₹\\(6000\\) at \\(5\\%\\) compound interest per year. How much is the investment worth after \\(3\\) years?",
    "options": [
      {
        "text": "₹\\(6615\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6615\\). It uses only \\(2\\) years of growth."
      },
      {
        "text": "₹\\(6945.75\\)",
        "correct": true,
        "feedback": "Correct. Each year the amount is multiplied by \\(1.05\\). After \\(3\\) years it is ₹\\(6000 × 1.05^{3} =\\) ₹\\(6945.75\\)."
      },
      {
        "text": "₹\\(6900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6900\\). It is the simple interest amount. With compound interest the interest is added to the amount each year before the next year is worked out."
      },
      {
        "text": "₹\\(945.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(945.75\\). It is the interest earned. The question asks for the total amount, so the money first invested must be added."
      }
    ],
    "retryHint": "The multiplier is \\(1\\) plus the rate as a decimal. Raise it to the power of the number of years, then multiply by the original amount.",
    "backward": "Powers and repeated multiplication, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same formula for population growth."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Round \\(0.0003428\\) to \\(2\\) significant figures.",
    "options": [
      {
        "text": "\\(0.0034\\)",
        "correct": false,
        "feedback": "Chose \\(0.0034\\). It has the right figures but the wrong place value. The zeros after the decimal point must stay."
      },
      {
        "text": "\\(0.00\\)",
        "correct": false,
        "feedback": "Chose \\(0.00\\). It rounds to \\(2\\) decimal places, not \\(2\\) significant figures. Significant figures start at the first non-zero digit."
      },
      {
        "text": "\\(0.00034\\)",
        "correct": true,
        "feedback": "Correct. Significant figures start at the first non-zero digit. The first \\(2\\) significant figures are \\(34\\), and the next digit, \\(2\\), decides the rounding: \\(0.00034\\)."
      },
      {
        "text": "\\(0.000343\\)",
        "correct": false,
        "feedback": "Chose \\(0.000343\\). It is correct to \\(3\\) significant figures. The question asks for \\(2\\)."
      }
    ],
    "retryHint": "Zeros at the start of a decimal are not significant. Begin counting at the first non-zero digit.",
    "backward": "Place value after the decimal point, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you write small numbers like this in standard form."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "By what single number should an amount be multiplied to decrease it by \\(5\\%\\)?",
    "options": [
      {
        "text": "\\(0.95\\)",
        "correct": true,
        "feedback": "Correct. The original amount is \\(100\\% = 1\\) and the decrease is \\(5\\% = 0.05\\), so the multiplier is \\(1 − 0.05 = 0.95\\)."
      },
      {
        "text": "\\(1.05\\)",
        "correct": false,
        "feedback": "Chose \\(1.05\\). It is the multiplier for an increase."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). It is the percentage as a number. The multiplier is a decimal near \\(1\\)."
      },
      {
        "text": "\\(0.995\\)",
        "correct": false,
        "feedback": "Chose \\(0.995\\). It is \\(0.5\\%\\) less, not \\(5\\%\\) less."
      }
    ],
    "retryHint": "Take the percentage decrease away from \\(100\\). Then divide what is left by \\(100\\) to get the multiplier.",
    "backward": "Decimals and percentages, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the multiplier is raised to a power for repeated decreases."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Bottles of juice cost ₹\\(18\\) each. Meera has ₹\\(125\\). What is the largest number of bottles of juice Meera can buy?",
    "options": [
      {
        "text": "\\(6.94\\) bottles of juice",
        "correct": false,
        "feedback": "Chose \\(6.94\\) bottles of juice. It gives a decimal. You can only buy a whole number of items."
      },
      {
        "text": "\\(7\\) bottles of juice",
        "correct": false,
        "feedback": "Chose \\(7\\) bottles of juice. It rounds \\(6.94\\) up to \\(7\\). That many would cost more than the money available, so round down."
      },
      {
        "text": "\\(6\\) bottles of juice",
        "correct": true,
        "feedback": "Correct. \\(125 ÷ 18 = 6.94\\) to \\(2\\) decimal places, so Meera can pay for \\(6\\) bottles of juice and has a little money left over. You cannot buy part of an item, so round down."
      },
      {
        "text": "\\(17\\) bottles of juice",
        "correct": false,
        "feedback": "Chose \\(17\\) bottles of juice. It gives the money left over, ₹\\(17\\), as the number of bottles of juice. \\(125 ÷ 18\\) is \\(6\\) remainder \\(17\\)."
      }
    ],
    "backward": "Rounding in real situations, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter (Chapter 5) you decide whether to round up or down in rate and proportion problems."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "In a school club, \\(50\\%\\) of the \\(30\\) boys and \\(60\\%\\) of the \\(20\\) girls play a musical instrument. What percentage of all the pupils in the club play a musical instrument?",
    "options": [
      {
        "text": "\\(54\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) of \\(30 = 15\\) boys and \\(60\\%\\) of \\(20 = 12\\) girls, \\(27\\) pupils in all. \\(27 ÷ 50 × 100 = 54\\%\\)."
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). It averages the two percentages. There are more boys, so their percentage counts for more. Find the numbers of pupils first."
      },
      {
        "text": "\\(27\\%\\)",
        "correct": false,
        "feedback": "Chose \\(27\\%\\). It is the number of pupils, \\(27\\), written with a percent sign. Divide it by all \\(50\\) pupils and multiply by \\(100\\)."
      },
      {
        "text": "\\(110\\%\\)",
        "correct": false,
        "feedback": "Chose \\(110\\%\\). It adds the two percentages. They are percentages of different groups, so they cannot be added."
      }
    ],
    "backward": "Percentages of an amount, from Stage 9 (S9-Ch3).",
    "forward": "In a later chapter you find a combined percentage like this from data in a table."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "When a number n is multiplied by \\(4 × 10^{4}\\), the answer is \\(1.8 × 10^{6}\\). What is n, in standard form?",
    "options": [
      {
        "text": "\\(4.5 × 10^{−3}\\)",
        "correct": false,
        "feedback": "Chose \\(4.5 × 10^{−3}\\). It subtracts the powers the wrong way round. Dividing by \\(4 × 10^{4}\\) means taking its power away from the power of the answer."
      },
      {
        "text": "\\(4.5 × 10^{1}\\)",
        "correct": true,
        "feedback": "Correct. n = \\((1.8 × 10^{6}) ÷ (4 × 10^{4})\\). \\(1.8 ÷ 4 = 0.45\\) and the power is \\(6 − 4 = 2\\), so n = \\(0.45 × 10^{2} = 4.5 × 10^{1}\\)."
      },
      {
        "text": "\\(7.2 × 10^{10}\\)",
        "correct": false,
        "feedback": "Chose \\(7.2 × 10^{10}\\). It multiplies by \\(4 × 10^{4}\\). To find n, divide by it."
      },
      {
        "text": "\\(4.5 × 10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4.5 × 10^{2}\\). It writes \\(1.8 ÷ 4 = 0.45\\) as \\(4.5\\) but keeps the power \\(2\\). Moving the point one place right makes the power \\(1\\) smaller."
      }
    ],
    "backward": "Dividing powers of \\(10\\) by subtracting the powers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter you solve equations by dividing both sides, as you divided by the multiplier here."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A price is increased by \\(25\\%\\) and then decreased by \\(50\\%\\). It is now ₹\\(62.50\\). What was the original price?",
    "options": [
      {
        "text": "₹\\(125\\)",
        "correct": false,
        "feedback": "Chose ₹\\(125\\). It undoes only the second change. The first change must be undone as well."
      },
      {
        "text": "₹\\(50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(50\\). It undoes only the first change. The second change must be undone as well."
      },
      {
        "text": "₹\\(100\\)",
        "correct": true,
        "feedback": "Correct. The overall multiplier is \\(1.25 × 0.5 = 0.625\\), so the original price is ₹\\(62.50 ÷ 0.625 =\\) ₹\\(100\\)."
      },
      {
        "text": "₹\\(40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(40\\). It divides by the first multiplier twice. The second change has its own multiplier."
      }
    ],
    "backward": "Two percentage changes and the multiplier, earlier in this chapter.",
    "forward": "Later in this chapter you reverse growth over several years to find the starting amount."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A fence is \\(22\\) m long, correct to the nearest metre. A wall is \\(3.3\\) m long, correct to \\(1\\) decimal place. Work out the lower bound of how much longer the first is than the second.",
    "options": [
      {
        "text": "\\(18.7\\) m",
        "correct": false,
        "feedback": "Chose \\(18.7\\) m. It subtracts the measurements as given, with no bounds."
      },
      {
        "text": "\\(18.15\\) m",
        "correct": true,
        "feedback": "Correct. The smallest difference is the smallest first value take away the largest second value: \\(21.5 − 3.35 = 18.15\\) m."
      },
      {
        "text": "\\(18.25\\) m",
        "correct": false,
        "feedback": "Chose \\(18.25\\) m. It uses the lower bound of both. To make a difference as small as possible, take the largest possible value away from the smallest."
      },
      {
        "text": "\\(19.25\\) m",
        "correct": false,
        "feedback": "Chose \\(19.25\\) m. It is the upper bound of the difference, not the lower bound."
      }
    ],
    "backward": "Upper and lower bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find the least possible length of a shape from rounded measurements."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(10\\,000\\) grows to ₹\\(14\\,400\\) in \\(2\\) years with compound interest at a fixed rate per year. What is the rate per year?",
    "options": [
      {
        "text": "\\(144\\%\\)",
        "correct": false,
        "feedback": "Chose \\(144\\%\\). It is the final amount as a percentage of the start. The \\(2\\)-year multiplier is \\(1.44\\); take its square root to find one year."
      },
      {
        "text": "\\(44\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44\\%\\). It is the total increase over the \\(2\\) years, \\(14\\,400 − 10\\,000 = 4400\\), as a percentage of \\(10\\,000\\). The rate is per year, with growth on the growth."
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The amount is multiplied by the same number each year. \\(14\\,400 ÷ 10\\,000 = 1.44\\), which is \\(1.2^{2}\\), so the yearly multiplier is \\(1.2\\) and the rate is \\(20\\%\\)."
      },
      {
        "text": "\\(22\\%\\)",
        "correct": false,
        "feedback": "Chose \\(22\\%\\). It divides the total increase by \\(2\\). With compound interest the second year grows by the same percentage, so the two growths are not equal in rupees."
      }
    ],
    "backward": "Square roots of a multiplier, from Chapter 1 (Ch1).",
    "forward": "In a later chapter (Chapter 7) you find the common ratio of a growing pattern in the same way."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "A rectangle measures \\(5.07\\) cm by \\(5.28\\) cm. Nisha rounds both lengths to \\(1\\) decimal place, multiplies them, and rounds the area to \\(1\\) decimal place. Ravi multiplies the exact lengths and then rounds the area to \\(1\\) decimal place. How much bigger is Nisha's area than Ravi's?",
    "options": [
      {
        "text": "\\(27.0\\) cm²",
        "correct": false,
        "feedback": "Chose \\(27.0\\) cm². It is the rounded-first area itself, not how much bigger it is than the other answer."
      },
      {
        "text": "\\(0\\) cm²",
        "correct": false,
        "feedback": "Chose \\(0\\) cm². It assumes that rounding before multiplying makes no difference. Both lengths were rounded up, so the area grew."
      },
      {
        "text": "\\(0.2604\\) cm²",
        "correct": false,
        "feedback": "Chose \\(0.2604\\) cm². It is the gap between the two areas before either is rounded. Both answers are rounded to \\(1\\) decimal place first, then compared."
      },
      {
        "text": "\\(0.2\\) cm²",
        "correct": true,
        "feedback": "Correct. Exact: \\(5.07 × 5.28 = 26.7696\\), which rounds to \\(26.8\\). Rounded first: \\(5.1 × 5.3 = 27.03\\), which rounds to \\(27.0\\). The difference is \\(27.0 − 26.8 = 0.2\\) cm². Rounding early makes an answer less accurate."
      }
    ],
    "backward": "Rounding to decimal places, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you see how far a rounded measurement can be from the true value."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A \\(600\\) g bag of trail mix is \\(16\\%\\) nuts by mass. How many grams of nuts must be added so that the mix becomes \\(30\\%\\) nuts?",
    "options": [
      {
        "text": "\\(120\\) g",
        "correct": true,
        "feedback": "Correct. The bag has \\(504\\) g that is not nuts, and adding nuts does not change it. In the new mix that part must be \\(70\\%\\), so the new total is \\(504 ÷ 0.7 = 720\\) g. Add \\(720 − 600 = 120\\) g of nuts."
      },
      {
        "text": "\\(84\\) g",
        "correct": false,
        "feedback": "Chose \\(84\\) g. It adds \\(14\\%\\) of the original \\(600\\) g. Adding nuts makes the bag heavier, so the new total is more than \\(600\\) g."
      },
      {
        "text": "\\(14\\) g",
        "correct": false,
        "feedback": "Chose \\(14\\) g. It uses the change in the percentage as a number of grams."
      },
      {
        "text": "\\(180\\) g",
        "correct": false,
        "feedback": "Chose \\(180\\) g. It is \\(30\\%\\) of \\(600\\) g, the nuts a \\(600\\) g bag would need. Some nuts are already in the bag, and the bag gets heavier."
      }
    ],
    "backward": "Forming and solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you set up equations from mixtures and rates in the same way."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A computer does \\(8 × 10^{8}\\) calculations each second. How many minutes does it take to do \\(2.4 × 10^{12}\\) calculations?",
    "options": [
      {
        "text": "\\(50\\) minutes",
        "correct": true,
        "feedback": "Correct. Time = calculations ÷ rate = \\((2.4 × 10^{12}) ÷ (8 × 10^{8}) = 3 × 10^{3}\\) seconds = \\(3000\\) seconds. \\(3000 ÷ 60 = 50\\), so it takes \\(50\\) minutes."
      },
      {
        "text": "\\(3000\\) minutes",
        "correct": false,
        "feedback": "Chose \\(3000\\) minutes. It is the time in seconds. There are \\(60\\) seconds in a minute, so divide by \\(60\\)."
      },
      {
        "text": "\\(30\\) minutes",
        "correct": false,
        "feedback": "Chose \\(30\\) minutes. It divides the seconds by \\(100\\). A minute has \\(60\\) seconds, not \\(100\\)."
      },
      {
        "text": "\\(180\\,000\\) minutes",
        "correct": false,
        "feedback": "Chose \\(180\\,000\\) minutes. It multiplies the seconds by \\(60\\). To change seconds into minutes, divide by \\(60\\)."
      }
    ],
    "backward": "Dividing numbers in standard form, earlier in this chapter.",
    "forward": "Later in this chapter you divide a total by a rate again, with bounds on both numbers."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(50\\%\\) increase a price is ₹\\(150\\). A learner works out the price before the increase. Step 1: New price as a percentage of the original = \\(100\\% + 50\\% = 150\\%\\); Step 2: \\(1\\%\\) of the original price = \\(150 ÷ 150 = 1\\); Step 3: Original price = \\(1 × 100 = 100\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it multiplies \\(1\\%\\) by \\(100\\) to find \\(100\\%\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides \\(150\\) by \\(150\\) to find \\(1\\%\\) of the original price."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it writes the new price as \\(100\\% + 50\\% = 150\\%\\) of the original."
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) writes the new price as \\(100\\% + 50\\% = 150\\%\\) of the original; step \\(2\\) divides \\(150\\) by \\(150\\) to find \\(1\\%\\) of the original price; step \\(3\\) multiplies \\(1\\%\\) by \\(100\\) to find \\(100\\%\\)."
      }
    ],
    "backward": "Reverse percentages, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 11) you check that each step of an argument follows from the one before."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A rectangular garden has sides of \\(34\\) m, correct to the nearest metre, and \\(59\\) m, correct to the nearest metre. Work out the upper bound of its area.",
    "options": [
      {
        "text": "\\(1959.75\\) m²",
        "correct": false,
        "feedback": "Chose \\(1959.75\\) m². It multiplies the lower bounds. The upper bound of an area uses the upper bounds."
      },
      {
        "text": "\\(2052.75\\) m²",
        "correct": true,
        "feedback": "Correct. The largest area uses the largest possible value of each side: \\(34.5 × 59.5 = 2052.75\\) m²."
      },
      {
        "text": "\\(2018.25\\) m²",
        "correct": false,
        "feedback": "Chose \\(2018.25\\) m². It uses the upper bound of one side and the lower bound of the other."
      },
      {
        "text": "\\(2006\\) m²",
        "correct": false,
        "feedback": "Chose \\(2006\\) m². It multiplies the measurements as given, with no bounds."
      }
    ],
    "backward": "Upper bounds and multiplication, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find the bounds of areas of circles and compound shapes."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(5000\\) is invested for \\(2\\) years at \\(20\\%\\) per year, once with simple interest and once with compound interest. Which statement is correct?",
    "options": [
      {
        "text": "Compound interest gives ₹\\(400\\) more than simple interest",
        "correct": false,
        "feedback": "Chose \"Compound interest gives ₹\\(400\\) more than simple interest\". It counts interest on interest in both years. In the first year both methods earn the same; only the second year earns interest on interest, ₹\\(200\\)."
      },
      {
        "text": "They give exactly the same interest",
        "correct": false,
        "feedback": "Chose \"They give exactly the same interest\". It says the interest is equal. After the first year the amounts being earned on are different."
      },
      {
        "text": "Simple interest gives ₹\\(200\\) more than compound interest",
        "correct": false,
        "feedback": "Chose \"Simple interest gives ₹\\(200\\) more than compound interest\". It has the methods the wrong way round. With compound interest the second year earns interest on the first year interest, so it gives more."
      },
      {
        "text": "Compound interest gives ₹\\(200\\) more than simple interest",
        "correct": true,
        "feedback": "Correct. Simple interest is ₹\\(2000\\). Compound interest is ₹\\(2200\\). The difference is ₹\\(200\\), with compound interest the greater."
      }
    ],
    "backward": "Simple and compound interest, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 7) you compare sequences that grow by adding the same amount with ones that grow by the same multiplier."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Estimate \\((0.0283 × 5140) ÷ 0.471\\) by rounding each number to \\(1\\) significant figure. Give your estimate in standard form.",
    "options": [
      {
        "text": "\\(3 × 10^{2}\\)",
        "correct": true,
        "feedback": "Correct. To \\(1\\) significant figure the numbers are \\(0.03\\), \\(5000\\) and \\(0.5\\). \\(0.03 × 5000 = 150\\), and \\(150 ÷ 0.5 = 300\\), which is \\(3 × 10^{2}\\)."
      },
      {
        "text": "\\(7.5 × 10^{1}\\)",
        "correct": false,
        "feedback": "Chose \\(7.5 × 10^{1}\\). It multiplies by \\(0.5\\) instead of dividing by it."
      },
      {
        "text": "\\(3.75 × 10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3.75 × 10^{2}\\). It cuts \\(0.471\\) down to \\(0.4\\) instead of rounding it. The next digit is \\(5\\) or more, so it rounds up to \\(0.5\\)."
      },
      {
        "text": "\\(2 × 10^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 10^{2}\\). It cuts \\(0.0283\\) down to \\(0.02\\) instead of rounding it. The next digit is \\(5\\) or more, so it rounds up to \\(0.03\\)."
      }
    ],
    "backward": "Rounding to \\(1\\) significant figure and standard form, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 17) you estimate a volume first to check that an exact answer has the right size."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Meera measures the length of a cushion as \\(40\\) cm, correct to the nearest centimetre. What is the largest possible percentage error in this measurement?",
    "options": [
      {
        "text": "\\(1.23\\%\\)",
        "correct": false,
        "feedback": "Chose \\(1.23\\%\\). It divides \\(0.5\\) by the upper bound, \\(40.5\\) cm, which gives about \\(1.23\\%\\). The percentage error compares the error with the measured length, \\(40\\) cm."
      },
      {
        "text": "\\(0.0125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.0125\\%\\). It is \\(0.5 ÷ 40\\), the error as a fraction of the length. Multiply by \\(100\\) to make it a percentage."
      },
      {
        "text": "\\(1.25\\%\\)",
        "correct": true,
        "feedback": "Correct. The largest error is half the unit, \\(0.5\\) cm. As a percentage of the measured length: \\(0.5 ÷ 40 × 100 = 1.25\\%\\)."
      },
      {
        "text": "\\(0.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\%\\). It is the largest error in centimetres, written with a percent sign. Compare it with the length."
      }
    ],
    "backward": "The largest error of a rounded measurement, earlier in this chapter.",
    "forward": "In a later chapter you judge how accurate an answer is from the accuracy of its measurements."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "The population of a country is \\(1.8 × 10^{7}\\). \\(25\\%\\) of the people live in its capital city. How many people live in the capital? Give your answer in standard form.",
    "options": [
      {
        "text": "\\(1.35 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1.35 × 10^{7}\\). It is the number of people who do not live in the capital."
      },
      {
        "text": "\\(2.25 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2.25 × 10^{7}\\). It adds \\(25\\%\\) on to the population. The question asks for \\(25\\%\\) of it, not the population after an increase."
      },
      {
        "text": "\\(4.5 × 10^{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is \\(0.25\\) as a decimal. Multiply: \\(1.8 × 0.25 = 0.45\\), so the answer is \\(0.45 × 10^{7}\\), which is \\(4.5 × 10^{6}\\) in standard form."
      },
      {
        "text": "\\(4.5 × 10^{7}\\)",
        "correct": false,
        "feedback": "Chose \\(4.5 × 10^{7}\\). It uses \\(2.5\\) as the decimal for \\(25\\%\\). Divide by \\(100\\), not by \\(10\\)."
      }
    ],
    "backward": "Percentages of an amount, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter a percentage of a large amount comes back in compound growth."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "Karthik spends \\(30\\%\\) of his savings on a phone, and then \\(25\\%\\) of what is left on a bag. He has ₹\\(6300\\) left. How much did he have at the start?",
    "options": [
      {
        "text": "₹\\(12\\,000\\)",
        "correct": true,
        "feedback": "Correct. What is left is \\(0.7 × 0.75 = 0.525\\) of the savings. \\(6300 ÷ 0.525 = 12\\,000\\), so he started with ₹\\(12\\,000\\)."
      },
      {
        "text": "₹\\(10\\,237.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(10\\,237.50\\). It adds \\(30\\%\\) and then \\(25\\%\\) back on to ₹\\(6300\\). Each percentage was of a bigger amount, so divide by the multipliers instead."
      },
      {
        "text": "₹\\(8400\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8400\\). It undoes only the bag. The phone must be undone as well: divide by \\(0.7\\) too."
      },
      {
        "text": "₹\\(14\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(14\\,000\\). It takes \\(55\\%\\) off in one go. The \\(25\\%\\) is a percentage of what is left after the phone, not of the savings."
      }
    ],
    "backward": "Reverse percentages, earlier in this chapter.",
    "forward": "Later in this chapter you undo several years of growth or loss in the same way."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "Each brick has mass \\(3.1\\) kg, correct to \\(1\\) decimal place. \\(10\\) of these bricks are packed together. Work out the greatest possible total mass of the \\(10\\) bricks.",
    "options": [
      {
        "text": "\\(30.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(30.5\\) kg. It multiplies the lower bound. The greatest total uses the upper bound of each item."
      },
      {
        "text": "\\(31.5\\) kg",
        "correct": true,
        "feedback": "Correct. The greatest mass of one brick is \\(3.15\\) kg, so \\(10\\) of them have a total of \\(10 × 3.15 = 31.5\\) kg."
      },
      {
        "text": "\\(31.05\\) kg",
        "correct": false,
        "feedback": "Chose \\(31.05\\) kg. It adds half a unit once to the total instead of to each of the \\(10\\) items."
      },
      {
        "text": "\\(31\\) kg",
        "correct": false,
        "feedback": "Chose \\(31\\) kg. It multiplies the given mass, with no bounds."
      }
    ],
    "backward": "Upper bounds in context, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you decide whether a shape still fits once the bounds of its measurements are allowed for."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(40\\,000\\) is invested at \\(20\\%\\) compound interest per year. A learner works out the amount after \\(2\\) years. Step 1: Yearly multiplier = \\(1 + 20 ÷ 100 = 1.2\\); Step 2: Multiplier for \\(2\\) years = \\(1.2^{2} = 1.44\\); Step 3: Amount after \\(2\\) years = \\(40\\,000 + 2 × 8000 = 56\\,000\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 3 is wrong: it adds \\(2\\) years of simple interest and does not use the \\(2\\)-year multiplier from Step 2. The amount is \\(40\\,000 × 1.44 = 57\\,600\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it squares the yearly multiplier for \\(2\\) years."
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: it adds \\(2\\) years of simple interest and does not use the \\(2\\)-year multiplier from Step 2. The amount is \\(40\\,000 × 1.44 = 57\\,600\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it turns \\(20\\%\\) into the multiplier \\(1.2\\)."
      }
    ],
    "backward": "The compound interest multiplier and power, earlier in this chapter.",
    "forward": "In a later chapter you check each line of a longer calculation for the first slip."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "To estimate \\(5.8 ÷ 7.2\\), Meera works out \\(6 ÷ 7\\). Is this estimate an overestimate or an underestimate of the true value?",
    "options": [
      {
        "text": "It could be either; there is no way to tell",
        "correct": false,
        "feedback": "Chose \"It could be either; there is no way to tell\". Here both changes push the same way: the top went up and the bottom went down, so the quotient must get bigger."
      },
      {
        "text": "An underestimate",
        "correct": false,
        "feedback": "Chose \"An underestimate\". The top number was rounded up, which makes the quotient bigger, and the bottom number was rounded down, which also makes it bigger."
      },
      {
        "text": "Exactly equal to the true value",
        "correct": false,
        "feedback": "Chose \"Exactly equal to the true value\". Rounding changes the numbers, so the estimate is not exact here."
      },
      {
        "text": "An overestimate",
        "correct": true,
        "feedback": "Correct. The estimate is an overestimate: the top number was rounded up and the bottom number was rounded down, and both changes make the quotient bigger."
      }
    ],
    "backward": "How rounding changes a quotient, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you find bounds of a product or a quotient by choosing each number at its largest or smallest."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "In January a shop sold \\(160\\) phones. In February its sales rose by \\(60\\%\\). In March the shop sold \\(160\\) phones again. By what percentage did sales fall from February to March?",
    "options": [
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). It undoes the rise with the same percentage. The fall is a percentage of February's sales, \\(256\\), which is bigger than \\(160\\)."
      },
      {
        "text": "\\(62.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(62.5\\%\\). It is March's sales as a percentage of February's. The fall is the part below \\(100\\%\\)."
      },
      {
        "text": "\\(96\\%\\)",
        "correct": false,
        "feedback": "Chose \\(96\\%\\). It is the fall in the number of phones, \\(96\\), written with a percent sign. Divide it by February's sales."
      },
      {
        "text": "\\(37.5\\%\\)",
        "correct": true,
        "feedback": "Correct. February: \\(160 + 96 = 256\\) phones. The fall is \\(96\\) phones. \\(96 ÷ 256 × 100 = 37.5\\%\\)."
      }
    ],
    "backward": "Percentage change, earlier in this chapter.",
    "forward": "Later in this chapter you see why a rise and a fall of the same percentage do not cancel."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A virus is \\(1.5 × 10^{−7}\\) m long and a bacterium is \\(1.9 × 10^{−6}\\) m long. How many times longer than the virus is the bacterium? Give your answer to \\(2\\) significant figures.",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. Divide bacterium by virus. The numbers in front give \\(1.9 ÷ 1.5\\), about \\(1.267\\), and the powers give \\(10^{1}\\), so the bacterium is about \\(12.67\\) times as long: \\(13\\) to \\(2\\) significant figures."
      },
      {
        "text": "\\(0.079\\)",
        "correct": false,
        "feedback": "Chose \\(0.079\\). It divides the wrong way round. How many times longer the bacterium is means bacterium ÷ virus."
      },
      {
        "text": "\\(1.3\\)",
        "correct": false,
        "feedback": "Chose \\(1.3\\). It divides \\(1.9\\) by \\(1.5\\) but leaves out the powers of \\(10\\). \\(10^{−6} ÷ 10^{−7} = 10^{1}\\), so the answer is \\(10\\) times bigger."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It rounds both lengths to \\(1\\) significant figure before dividing. Round only the final answer."
      }
    ],
    "backward": "Dividing numbers in standard form, earlier in this chapter.",
    "forward": "In a later chapter you compare the sizes of very large and very small quantities in the same way."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A school bag costs ₹\\(400\\). Shop A takes \\(20\\%\\) off and then a further \\(10\\%\\) off the new price. Shop B takes \\(30\\%\\) off the original price. Which shop is cheaper, and by how much?",
    "options": [
      {
        "text": "Shop A, by ₹\\(8\\)",
        "correct": false,
        "feedback": "Chose \"Shop A, by ₹\\(8\\)\". It has the right difference but the wrong shop. Shop A's second discount is taken from a smaller price, so Shop A takes off less in total."
      },
      {
        "text": "Shop B, by ₹\\(40\\)",
        "correct": false,
        "feedback": "Chose \"Shop B, by ₹\\(40\\)\". It leaves out Shop A's second discount. Shop A also takes \\(10\\%\\) off ₹\\(320\\)."
      },
      {
        "text": "Shop B, by ₹\\(8\\)",
        "correct": true,
        "feedback": "Correct. Shop A: ₹\\(400 × 0.8 × 0.9 =\\) ₹\\(288\\). Shop B: ₹\\(400 × 0.7 =\\) ₹\\(280\\). Shop B is cheaper by ₹\\(288 −\\) ₹\\(280 =\\) ₹\\(8\\)."
      },
      {
        "text": "They cost the same",
        "correct": false,
        "feedback": "Chose \"They cost the same\". It adds the two discounts to \\(30\\%\\). Shop A's \\(10\\%\\) is taken from a smaller price, so it takes off less."
      }
    ],
    "backward": "Successive percentage changes, earlier in this chapter.",
    "forward": "Later in this chapter compound interest repeats this: each year's percentage is taken from a new amount."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "Two measurements in cm are \\(620\\) and \\(140\\), each correct to the nearest \\(10\\) centimetres. A learner finds the upper bound of the difference, the first measurement minus the second. Step 1: Upper bound of \\(620 = 630\\); Step 2: Lower bound of \\(140 = 135\\); Step 3: Upper bound of the difference = \\(630 − 135 = 495\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: half of the rounding unit \\(10\\) is \\(5\\), so the upper bound of \\(620\\) is \\(620 + 5 = 625\\), not \\(630\\)."
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: half of the rounding unit \\(10\\) is \\(5\\), so the upper bound of \\(620\\) is \\(620 + 5 = 625\\), not \\(630\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it takes the smallest second value from the largest first value."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes half of the rounding unit, \\(5\\), off \\(140\\)."
      }
    ],
    "backward": "Bounds of a sum or a difference, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 11) you check that each step of an argument follows from the one before."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "A culture of \\(500\\) cells grows by \\(50\\%\\) each hour. After how many whole hours will there first be more than \\(1500\\) cells?",
    "options": [
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. It counts one hour too many. The amount is already more than \\(1500\\) after \\(3\\) hours."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. It adds \\(50\\%\\) of the starting amount each hour, which is simple growth. Each hour's \\(50\\%\\) is taken from the new, bigger amount."
      },
      {
        "text": "\\(3\\) hours",
        "correct": true,
        "feedback": "Correct. Multiply by \\(1.5\\) each hour. After \\(2\\) hours: about \\(1125\\), not yet more than \\(1500\\). After \\(3\\) hours: about \\(1688\\), which is more. So the answer is \\(3\\) hours."
      },
      {
        "text": "\\(2\\) hours",
        "correct": false,
        "feedback": "Chose \\(2\\) hours. It stops one hour early. After \\(2\\) hours the amount is about \\(1125\\), which is still not more than \\(1500\\)."
      }
    ],
    "backward": "Compound interest, earlier in this chapter.",
    "forward": "In a later chapter you meet sequences that grow by the same multiplier each step."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "A rectangle measures \\(1.28\\) cm by \\(6.07\\) cm. Nisha rounds both lengths to \\(1\\) decimal place, multiplies them, and rounds the area to \\(1\\) decimal place. Ravi multiplies the exact lengths and then rounds the area to \\(1\\) decimal place. How much bigger is Nisha's area than Ravi's?",
    "options": [
      {
        "text": "\\(0.1604\\) cm²",
        "correct": false,
        "feedback": "Chose \\(0.1604\\) cm². It is the gap between the two areas before either is rounded. Both answers are rounded to \\(1\\) decimal place first, then compared."
      },
      {
        "text": "\\(0.1\\) cm²",
        "correct": true,
        "feedback": "Correct. Exact: \\(1.28 × 6.07 = 7.7696\\), which rounds to \\(7.8\\). Rounded first: \\(1.3 × 6.1 = 7.93\\), which rounds to \\(7.9\\). The difference is \\(7.9 − 7.8 = 0.1\\) cm². Rounding early makes an answer less accurate."
      },
      {
        "text": "\\(0\\) cm²",
        "correct": false,
        "feedback": "Chose \\(0\\) cm². It assumes that rounding before multiplying makes no difference. Both lengths were rounded up, so the area grew."
      },
      {
        "text": "\\(7.9\\) cm²",
        "correct": false,
        "feedback": "Chose \\(7.9\\) cm². It is the rounded-first area itself, not how much bigger it is than the other answer."
      }
    ],
    "backward": "Rounding to decimal places, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter you see how far a rounded measurement can be from the true value."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Rounding and estimation",
    "question": "Estimate \\((0.0676 × 3650) ÷ 0.211\\) by rounding each number to \\(1\\) significant figure. Give your estimate in standard form.",
    "options": [
      {
        "text": "\\(1.05 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1.05 × 10^{3}\\). It cuts \\(3650\\) down to \\(3000\\) instead of rounding it. The next digit is \\(5\\) or more, so it rounds up to \\(4000\\)."
      },
      {
        "text": "\\(1.2 × 10^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1.2 × 10^{3}\\). It cuts \\(0.0676\\) down to \\(0.06\\) instead of rounding it. The next digit is \\(5\\) or more, so it rounds up to \\(0.07\\)."
      },
      {
        "text": "\\(5.6 × 10^{1}\\)",
        "correct": false,
        "feedback": "Chose \\(5.6 × 10^{1}\\). It multiplies by \\(0.2\\) instead of dividing by it."
      },
      {
        "text": "\\(1.4 × 10^{3}\\)",
        "correct": true,
        "feedback": "Correct. To \\(1\\) significant figure the numbers are \\(0.07\\), \\(4000\\) and \\(0.2\\). \\(0.07 × 4000 = 280\\), and \\(280 ÷ 0.2 = 1400\\), which is \\(1.4 × 10^{3}\\)."
      }
    ],
    "backward": "Rounding to \\(1\\) significant figure and standard form, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 17) you estimate a volume first to check that an exact answer has the right size."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A virus is \\(4.5 × 10^{−7}\\) m long and a bacterium is \\(4 × 10^{−6}\\) m long. How many times longer than the virus is the bacterium? Give your answer to \\(2\\) significant figures.",
    "options": [
      {
        "text": "\\(0.11\\)",
        "correct": false,
        "feedback": "Chose \\(0.11\\). It divides the wrong way round. How many times longer the bacterium is means bacterium ÷ virus."
      },
      {
        "text": "\\(8.9\\)",
        "correct": true,
        "feedback": "Correct. Divide bacterium by virus. The numbers in front give \\(4 ÷ 4.5\\), about \\(0.8889\\), and the powers give \\(10^{1}\\), so the bacterium is about \\(8.889\\) times as long: \\(8.9\\) to \\(2\\) significant figures."
      },
      {
        "text": "\\(8.0\\)",
        "correct": false,
        "feedback": "Chose \\(8.0\\). It rounds both lengths to \\(1\\) significant figure before dividing. Round only the final answer."
      },
      {
        "text": "\\(0.89\\)",
        "correct": false,
        "feedback": "Chose \\(0.89\\). It divides \\(4\\) by \\(4.5\\) but leaves out the powers of \\(10\\). \\(10^{−6} ÷ 10^{−7} = 10^{1}\\), so the answer is \\(10\\) times bigger."
      }
    ],
    "backward": "Dividing numbers in standard form, earlier in this chapter.",
    "forward": "In a later chapter you compare the sizes of very large and very small quantities in the same way."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Standard form",
    "question": "A computer does \\(8 × 10^{8}\\) calculations each second. How many minutes does it take to do \\(1.2 × 10^{12}\\) calculations?",
    "options": [
      {
        "text": "\\(90\\,000\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\,000\\) minutes. It multiplies the seconds by \\(60\\). To change seconds into minutes, divide by \\(60\\)."
      },
      {
        "text": "\\(15\\) minutes",
        "correct": false,
        "feedback": "Chose \\(15\\) minutes. It divides the seconds by \\(100\\). A minute has \\(60\\) seconds, not \\(100\\)."
      },
      {
        "text": "\\(1500\\) minutes",
        "correct": false,
        "feedback": "Chose \\(1500\\) minutes. It is the time in seconds. There are \\(60\\) seconds in a minute, so divide by \\(60\\)."
      },
      {
        "text": "\\(25\\) minutes",
        "correct": true,
        "feedback": "Correct. Time = calculations ÷ rate = \\((1.2 × 10^{12}) ÷ (8 × 10^{8}) = 1.5 × 10^{3}\\) seconds = \\(1500\\) seconds. \\(1500 ÷ 60 = 25\\), so it takes \\(25\\) minutes."
      }
    ],
    "backward": "Dividing numbers in standard form, earlier in this chapter.",
    "forward": "Later in this chapter you divide a total by a rate again, with bounds on both numbers."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "Two measurements in cm are \\(300\\) and \\(210\\), each correct to the nearest \\(10\\) centimetres. A learner finds the upper bound of the difference, the first measurement minus the second. Step 1: Upper bound of \\(300 = 310\\); Step 2: Lower bound of \\(210 = 205\\); Step 3: Upper bound of the difference = \\(310 − 205 = 105\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: half of the rounding unit \\(10\\) is \\(5\\), so the upper bound of \\(300\\) is \\(300 + 5 = 305\\), not \\(310\\). This is the first line that does not follow from the line before it."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it takes the smallest second value from the largest first value."
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose \"There is no mistake\". Step 1 is wrong: half of the rounding unit \\(10\\) is \\(5\\), so the upper bound of \\(300\\) is \\(300 + 5 = 305\\), not \\(310\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it takes half of the rounding unit, \\(5\\), off \\(210\\)."
      }
    ],
    "backward": "Bounds of a calculation, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 11) you check that each step of an argument follows from the one before."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Bounds and limits of accuracy",
    "question": "A red ribbon is \\(34\\) cm long, correct to the nearest centimetre. A blue ribbon is \\(9.4\\) cm long, correct to \\(1\\) decimal place. Work out the lower bound of how much longer the first is than the second.",
    "options": [
      {
        "text": "\\(24.15\\) cm",
        "correct": false,
        "feedback": "Chose \\(24.15\\) cm. It uses the lower bound of both. To make a difference as small as possible, take the largest possible value away from the smallest."
      },
      {
        "text": "\\(25.05\\) cm",
        "correct": false,
        "feedback": "Chose \\(25.05\\) cm. It uses the upper bound of both. To make a difference as small as possible, take the largest possible value away from the smallest."
      },
      {
        "text": "\\(24.6\\) cm",
        "correct": false,
        "feedback": "Chose \\(24.6\\) cm. It subtracts the measurements as given, with no bounds."
      },
      {
        "text": "\\(24.05\\) cm",
        "correct": true,
        "feedback": "Correct. The smallest difference is the smallest first value take away the largest second value: \\(33.5 − 9.45 = 24.05\\) cm."
      }
    ],
    "backward": "Upper and lower bounds, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 16) you find the least possible length of a shape from rounded measurements."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "A \\(600\\) g bag of trail mix is \\(30\\%\\) raisins by mass. How many grams of raisins must be added so that the mix becomes \\(40\\%\\) raisins?",
    "options": [
      {
        "text": "\\(10\\) g",
        "correct": false,
        "feedback": "Chose \\(10\\) g. It uses the change in the percentage as a number of grams."
      },
      {
        "text": "\\(240\\) g",
        "correct": false,
        "feedback": "Chose \\(240\\) g. It is \\(40\\%\\) of \\(600\\) g, the raisins a \\(600\\) g bag would need. Some raisins are already in the bag, and the bag gets heavier."
      },
      {
        "text": "\\(60\\) g",
        "correct": false,
        "feedback": "Chose \\(60\\) g. It adds \\(10\\%\\) of the original \\(600\\) g. Adding raisins makes the bag heavier, so the new total is more than \\(600\\) g."
      },
      {
        "text": "\\(100\\) g",
        "correct": true,
        "feedback": "Correct. The bag has \\(420\\) g that is not raisins, and adding raisins does not change it. In the new mix that part must be \\(60\\%\\), so the new total is \\(420 ÷ 0.6 = 700\\) g. Add \\(700 − 600 = 100\\) g of raisins."
      }
    ],
    "backward": "Forming and solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter you set up equations from mixtures and rates in the same way."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages and percentage change",
    "question": "Meera measures the length of a pencil case as \\(20\\) cm, correct to the nearest centimetre. What is the largest possible percentage error in this measurement?",
    "options": [
      {
        "text": "\\(2.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The largest error is half the unit, \\(0.5\\) cm. As a percentage of the measured length: \\(0.5 ÷ 20 × 100 = 2.5\\%\\)."
      },
      {
        "text": "\\(2.44\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2.44\\%\\). It divides \\(0.5\\) by the upper bound, \\(20.5\\) cm, which gives about \\(2.44\\%\\). The percentage error compares the error with the measured length, \\(20\\) cm."
      },
      {
        "text": "\\(0.025\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.025\\%\\). It is \\(0.5 ÷ 20\\), the error as a fraction of the length. Multiply by \\(100\\) to make it a percentage."
      },
      {
        "text": "\\(0.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\%\\). It is the largest error in centimetres, written with a percent sign. Compare it with the length."
      }
    ],
    "backward": "The largest error of a rounded measurement, earlier in this chapter.",
    "forward": "In a later chapter you judge how accurate an answer is from the accuracy of its measurements."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "A jacket costs ₹\\(1500\\). Shop A takes \\(20\\%\\) off and then a further \\(10\\%\\) off the new price. Shop B takes \\(30\\%\\) off the original price. Which shop is cheaper, and by how much?",
    "options": [
      {
        "text": "Shop B, by ₹\\(150\\)",
        "correct": false,
        "feedback": "Chose \"Shop B, by ₹\\(150\\)\". It leaves out Shop A's second discount. Shop A also takes \\(10\\%\\) off ₹\\(1200\\)."
      },
      {
        "text": "They cost the same",
        "correct": false,
        "feedback": "Chose \"They cost the same\". It adds the two discounts to \\(30\\%\\). Shop A's \\(10\\%\\) is taken from a smaller price, so it takes off less."
      },
      {
        "text": "Shop A, by ₹\\(30\\)",
        "correct": false,
        "feedback": "Chose \"Shop A, by ₹\\(30\\)\". It has the right difference but the wrong shop. Shop A's second discount is taken from a smaller price, so Shop A takes off less in total."
      },
      {
        "text": "Shop B, by ₹\\(30\\)",
        "correct": true,
        "feedback": "Correct. Shop A: ₹\\(1500 × 0.8 × 0.9 =\\) ₹\\(1080\\). Shop B: ₹\\(1500 × 0.7 =\\) ₹\\(1050\\). Shop B is cheaper by ₹\\(1080 −\\) ₹\\(1050 =\\) ₹\\(30\\)."
      }
    ],
    "backward": "Successive percentage changes, earlier in this chapter.",
    "forward": "Later in this chapter compound interest repeats this: each year's percentage is taken from a new amount."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Reverse percentages and successive changes",
    "question": "After a \\(10\\%\\) increase a price is ₹\\(990\\). A learner works out the price before the increase. Step 1: New price as a percentage of the original = \\(100\\% + 10\\% = 110\\%\\); Step 2: \\(1\\%\\) of the original price = \\(990 ÷ 110 = 9\\); Step 3: Original price = \\(9 × 100 = 900\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose \"Step 2\". Step 2 is correct: it divides \\(990\\) by \\(110\\) to find \\(1\\%\\) of the original price."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose \"Step 1\". Step 1 is correct: it writes the new price as \\(100\\% + 10\\% = 110\\%\\) of the original."
      },
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) writes the new price as \\(100\\% + 10\\% = 110\\%\\) of the original; step \\(2\\) divides \\(990\\) by \\(110\\) to find \\(1\\%\\) of the original price; step \\(3\\) multiplies \\(1\\%\\) by \\(100\\) to find \\(100\\%\\)."
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose \"Step 3\". Step 3 is correct: it multiplies \\(1\\%\\) by \\(100\\) to find \\(100\\%\\)."
      }
    ],
    "backward": "Reverse percentages, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 11) you check that each step of an argument follows from the one before."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "A culture of \\(1000\\) cells grows by \\(50\\%\\) each hour. After how many whole hours will there first be more than \\(4000\\) cells?",
    "options": [
      {
        "text": "\\(7\\) hours",
        "correct": false,
        "feedback": "Chose \\(7\\) hours. It adds \\(50\\%\\) of the starting amount each hour, which is simple growth. Each hour's \\(50\\%\\) is taken from the new, bigger amount."
      },
      {
        "text": "\\(4\\) hours",
        "correct": true,
        "feedback": "Correct. Multiply by \\(1.5\\) each hour. After \\(3\\) hours: about \\(3375\\), not yet more than \\(4000\\). After \\(4\\) hours: about \\(5063\\), which is more. So the answer is \\(4\\) hours."
      },
      {
        "text": "\\(3\\) hours",
        "correct": false,
        "feedback": "Chose \\(3\\) hours. It stops one hour early. After \\(3\\) hours the amount is about \\(3375\\), which is still not more than \\(4000\\)."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. It counts one hour too many. The amount is already more than \\(4000\\) after \\(4\\) hours."
      }
    ],
    "backward": "Compound interest, earlier in this chapter.",
    "forward": "In a later chapter you meet sequences that grow by the same multiplier each step."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Interest, growth and decay",
    "question": "₹\\(8000\\) is invested for \\(2\\) years at \\(10\\%\\) per year, once with simple interest and once with compound interest. Which statement is correct?",
    "options": [
      {
        "text": "Compound interest gives ₹\\(80\\) more than simple interest",
        "correct": true,
        "feedback": "Correct. Simple interest is ₹\\(1600\\). Compound interest is ₹\\(1680\\). The difference is ₹\\(80\\), with compound interest the greater."
      },
      {
        "text": "Simple interest gives ₹\\(80\\) more than compound interest",
        "correct": false,
        "feedback": "Chose \"Simple interest gives ₹\\(80\\) more than compound interest\". It has the methods the wrong way round. With compound interest the second year earns interest on the first year interest, so it gives more."
      },
      {
        "text": "They give exactly the same interest",
        "correct": false,
        "feedback": "Chose \"They give exactly the same interest\". It says the interest is equal. After the first year the amounts being earned on are different."
      },
      {
        "text": "Compound interest gives ₹\\(160\\) more than simple interest",
        "correct": false,
        "feedback": "Chose \"Compound interest gives ₹\\(160\\) more than simple interest\". It counts interest on interest in both years. In the first year both methods earn the same; only the second year earns interest on interest, ₹\\(80\\)."
      }
    ],
    "backward": "Simple and compound interest, earlier in this chapter.",
    "forward": "In a later chapter (Chapter 7) you compare sequences that grow by adding the same amount with ones that grow by the same multiplier."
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
  title: "Accuracy, Percentages and Growth — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Rounding and estimation, standard form, bounds, percentage change, reverse percentages, and interest, growth and decay — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This diagnostic mixes the ideas. A percentage question may need a reverse step first, and an interest question may be easier if you spot the repeated multiplier. Before you calculate, decide what the question is really asking and which topics it needs, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. If you get stuck, ask which amount is the original and which is the new one.</p><p>Some questions show a learner's working: look for the first line that is not true. You will meet all six topics, mixed together, and some items need two of them at once.</p>",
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
