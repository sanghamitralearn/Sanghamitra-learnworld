// Ratio, Proportion and Percentages — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-ratio-proportion-percentages-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch4RatioProportionPercentagesL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-4-ratio-proportion-percentages";
const CHAPTER_NAME = "Ratio, Proportion and Percentages";
const LEVEL = 4;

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
    "tier": "C",
    "question": "Which ratio equals the ratio of \\(3\\) kg to \\(600\\) g?",
    "options": [
      {
        "text": "\\(5 : 1\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) kg = \\(3000\\) g, so the ratio is \\(3000 : 600\\); divide both terms by \\(600\\): \\(3000 ÷ 600 = 5\\) and \\(600 ÷ 600 = 1\\)."
      },
      {
        "text": "\\(1 : 200\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 200\\). Simplified the numbers \\(3\\) and \\(600\\) as they stand (\\(3 ÷ 3 = 1\\) and \\(600 ÷ 3 = 200\\)), forgetting that kilograms and grams are different units; in grams \\(3\\) kg = \\(3000\\) g, so \\(3000 : 600 = 5 : 1\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(1 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 5\\). Converted and simplified correctly to \\(5 : 1\\) but wrote the grams term first; the ratio of \\(3\\) kg to \\(600\\) g starts with the kilograms: \\(5 : 1\\).",
        "misconceptionId": "G7-RATIO:w1-C"
      },
      {
        "text": "\\(1 : 20\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 20\\). Took \\(1\\) kg as \\(10\\) g, so \\(3\\) kg became \\(30\\) g and \\(30 : 600\\) simplified to \\(1 : 20\\), but \\(1\\) kg = \\(1000\\) g, so \\(3\\) kg = \\(3000\\) g and \\(3000 : 600 = 5 : 1\\).",
        "misconceptionId": "G7-OTHER:w1-D"
      }
    ],
    "retryHint": "Change both amounts to the same unit first, then divide both terms by the same number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w1-B",
        "description": "Chose \\(1 : 200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Simplified the numbers \\(3\\) and \\(600\\) as they stand (\\(3 ÷ 3 = 1\\) and \\(600 ÷ 3 = 200\\)), forgetting that kilograms and grams are different units; in grams \\(3\\) kg = \\(3000\\) g, so \\(3000 : 600 = 5 : 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIO:w1-C",
        "description": "Chose \\(1 : 5\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted and simplified correctly to \\(5 : 1\\) but wrote the grams term first; the ratio of \\(3\\) kg to \\(600\\) g starts with the kilograms: \\(5 : 1\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-OTHER:w1-D",
        "description": "Chose \\(1 : 20\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(1\\) kg as \\(10\\) g, so \\(3\\) kg became \\(30\\) g and \\(30 : 600\\) simplified to \\(1 : 20\\), but \\(1\\) kg = \\(1000\\) g, so \\(3\\) kg = \\(3000\\) g and \\(3000 : 600 = 5 : 1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "tier": "H",
    "question": "Ria has \\(125\\%\\) of \\(280\\) stamps, then loses \\(0.5\\%\\) of \\(2000\\). How many stamps now?",
    "options": [
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). Added the two amounts, \\(350 + 10 = 360\\), instead of taking the second away. Ria loses the stamps, so \\(350 − 10 = 340\\).",
        "misconceptionId": "G7-WRONGOP:w2-A"
      },
      {
        "text": "\\(340\\)",
        "correct": true,
        "feedback": "Correct. \\(125\\%\\) of \\(280 = 280 × 1.25 = 350\\) and \\(0.5\\%\\) of \\(2000 = 2000 ÷ 200 = 10\\), so \\(350 − 10 = 340\\)."
      },
      {
        "text": "\\(250\\)",
        "correct": false,
        "feedback": "Chose \\(250\\). Read \\(0.5\\%\\) as \\(5\\%\\), so she loses \\(5\\%\\) of \\(2000 = 100\\) and \\(350 − 100 = 250\\). But \\(0.5\\%\\) of \\(2000\\) is \\(2000 ÷ 200 = 10\\).",
        "misconceptionId": "G7-PERCENT:w2-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Read \\(125\\%\\) as \\(25\\%\\), so she has \\(25\\%\\) of \\(280 = 70\\) and \\(70 − 10 = 60\\). But \\(125\\%\\) of \\(280\\) is \\(280 × 1.25 = 350\\).",
        "misconceptionId": "G7-PERCENT:w2-D"
      }
    ],
    "retryHint": "Find each amount on its own first, then decide whether to add or to take away.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w2-A",
        "description": "Chose \\(360\\)",
        "rootCause": "Wrong Operation Substituted — Added the two amounts, \\(350 + 10 = 360\\), instead of taking the second away.",
        "remediation": "Ria loses the stamps, so \\(350 − 10 = 340\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-C",
        "description": "Chose \\(250\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(0.5\\%\\) as \\(5\\%\\), so she loses \\(5\\%\\) of \\(2000 = 100\\) and \\(350 − 100 = 250\\).",
        "remediation": "But \\(0.5\\%\\) of \\(2000\\) is \\(2000 ÷ 200 = 10\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(125\\%\\) as \\(25\\%\\), so she has \\(25\\%\\) of \\(280 = 70\\) and \\(70 − 10 = 60\\).",
        "remediation": "But \\(125\\%\\) of \\(280\\) is \\(280 × 1.25 = 350\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "tier": "H",
    "question": "A and B share \\(143\\) in \\(9 : 4\\). How much more does A get?",
    "options": [
      {
        "text": "\\(99\\)",
        "correct": false,
        "feedback": "Chose \\(99\\). Stopped at A's share, \\(9 × 11 = 99\\), after finding one part \\(143 ÷ 13 = 11\\); the question asks how much more than B, so \\(99 − 44 = 55\\).",
        "misconceptionId": "G7-WRONGQ:w3-A"
      },
      {
        "text": "\\(44\\)",
        "correct": false,
        "feedback": "Chose \\(44\\). Gave B's share, \\(4 × 11 = 44\\), as the answer after finding one part \\(143 ÷ 13 = 11\\); the amount A gets more is \\(99 − 44 = 55\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-B"
      },
      {
        "text": "\\(55\\)",
        "correct": true,
        "feedback": "Correct. \\(9 + 4 = 13\\) parts, \\(143 ÷ 13 = 11\\) for one part, so A gets \\(9 × 11 = 99\\), B gets \\(4 × 11 = 44\\), and \\(99 − 44 = 55\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Subtracted the terms, \\(9 − 4 = 5\\), and reported \\(5\\) as the gap; the terms only count parts, and a part is worth \\(143 ÷ 13 = 11\\), so A gets \\(5 × 11 = 55\\) more.",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Find each share separately from the value of one part, then compare the two shares.",
    "backward": "No Stage 7 source covers comparing two shares by their difference; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:w3-A",
        "description": "Chose \\(99\\)",
        "rootCause": "Wrong Value Reported — Stopped at A's share, \\(9 × 11 = 99\\), after finding one part \\(143 ÷ 13 = 11\\); the question asks how much more than B, so \\(99 − 44 = 55\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w3-B",
        "description": "Chose \\(44\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave B's share, \\(4 × 11 = 44\\), as the answer after finding one part \\(143 ÷ 13 = 11\\); the amount A gets more is \\(99 − 44 = 55\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the terms, \\(9 − 4 = 5\\), and reported \\(5\\) as the gap; the terms only count parts, and a part is worth \\(143 ÷ 13 = 11\\), so A gets \\(5 × 11 = 55\\) more.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "H",
    "question": "Scarf: ₹ \\(500\\) to ₹ \\(450\\). Coat: ₹ \\(2000\\) to ₹ \\(1900\\). Which statement is true?",
    "options": [
      {
        "text": "The scarf fell by more rupees, but the coat fell by the larger percentage",
        "correct": false,
        "feedback": "Chose The scarf fell by more rupees, but the coat fell by the larger percentage. Swapped the two comparisons after working them out. The rupee falls are \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), so the coat fell more; the percentages are \\(50 ÷ 500 = 0.1\\) and \\(100 ÷ 2000 = 0.05\\), so the scarf fell more.",
        "misconceptionId": "G7-RATIOORDER:w4-A"
      },
      {
        "text": "The coat fell by more rupees and by the larger percentage",
        "correct": false,
        "feedback": "Chose The coat fell by more rupees and by the larger percentage. Compared the rupee falls, \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), and let the larger rupee fall decide the percentage too. The percentages are \\(100 ÷ 2000 = 0.05\\), which is \\(5\\%\\), and \\(50 ÷ 500 = 0.1\\), which is \\(10\\%\\), so the scarf's is larger.",
        "misconceptionId": "G7-PERCENT:w4-B"
      },
      {
        "text": "The scarf fell by more rupees and by the larger percentage",
        "correct": false,
        "feedback": "Chose The scarf fell by more rupees and by the larger percentage. Found the percentages, \\(50 ÷ 500 = 0.1\\), which is \\(10\\%\\), and \\(100 ÷ 2000 = 0.05\\), which is \\(5\\%\\), and let the larger percentage decide the rupee fall too. The rupee falls are \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), so the coat's is larger.",
        "misconceptionId": "G7-PERCENT:w4-C"
      },
      {
        "text": "The coat fell by more rupees, but the scarf fell by the larger percentage",
        "correct": true,
        "feedback": "Correct. The falls are \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), so the coat fell by more rupees. The percentages are \\(50 ÷ 500 = 0.1\\), which is \\(10\\%\\), and \\(100 ÷ 2000 = 0.05\\), which is \\(5\\%\\), so the scarf fell by more."
      }
    ],
    "retryHint": "Work out each fall in rupees first, then each fall as a part of its own starting price.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOORDER:w4-A",
        "description": "Chose The scarf fell by more rupees, but the coat fell by the larger percentage",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the two comparisons after working them out.",
        "remediation": "The rupee falls are \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), so the coat fell more; the percentages are \\(50 ÷ 500 = 0.1\\) and \\(100 ÷ 2000 = 0.05\\), so the scarf fell more."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-B",
        "description": "Chose The coat fell by more rupees and by the larger percentage",
        "rootCause": "Percentage Read as a Plain Number — Compared the rupee falls, \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), and let the larger rupee fall decide the percentage too.",
        "remediation": "The percentages are \\(100 ÷ 2000 = 0.05\\), which is \\(5\\%\\), and \\(50 ÷ 500 = 0.1\\), which is \\(10\\%\\), so the scarf's is larger."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-C",
        "description": "Chose The scarf fell by more rupees and by the larger percentage",
        "rootCause": "Percentage Read as a Plain Number — Found the percentages, \\(50 ÷ 500 = 0.1\\), which is \\(10\\%\\), and \\(100 ÷ 2000 = 0.05\\), which is \\(5\\%\\), and let the larger percentage decide the rupee fall too.",
        "remediation": "The rupee falls are \\(500 − 450 = 50\\) and \\(2000 − 1900 = 100\\), so the coat's is larger."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "tier": "H",
    "question": "Sweets cost ₹ \\(18\\) for each \\(100\\) g. Which line is first wrong for \\(700\\) g? Line \\(1\\): \\(700 ÷ 100 = 7\\). Line \\(2\\): \\(18 + 7 = 25\\). Line \\(3\\): The price is ₹ \\(25\\).",
    "options": [
      {
        "text": "Line \\(1\\), where \\(700 ÷ 100 = 7\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\), where \\(700 ÷ 100 = 7\\). Expected to multiply \\(700\\) by \\(100\\) to count the portions, so blamed the division. Counting \\(100\\) g portions in \\(700\\) g means dividing, and \\(700 ÷ 100 = 7\\).",
        "misconceptionId": "G7-COUNT:w5-A"
      },
      {
        "text": "Line \\(3\\), where the price is ₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\), where the price is ₹ \\(25\\). Judged the last line by the size of ₹ \\(25\\), which looked too small for \\(700\\) g. That line only repeats Line \\(2\\), whose addition \\(18 + 7 = 25\\) should be \\(18 × 7 = 126\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-B"
      },
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Checked \\(700 ÷ 100 = 7\\) and \\(18 + 7 = 25\\) as sums and found both true. Seven portions at ₹ \\(18\\) each need multiplying: \\(18 × 7 = 126\\).",
        "misconceptionId": "G7-OTHER:w5-C"
      },
      {
        "text": "Line \\(2\\), where \\(18 + 7 = 25\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right: \\(700\\) g is \\(700 ÷ 100 = 7\\) lots of \\(100\\) g. Line \\(2\\) adds where it should multiply: \\(18 × 7 = 126\\), not \\(18 + 7 = 25\\)."
      }
    ],
    "retryHint": "Check what each line does to the price of one portion, not only whether the sum is true.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w5-A",
        "description": "Chose Line \\(1\\), where \\(700 ÷ 100 = 7\\)",
        "rootCause": "Counting Off-By-One — Expected to multiply \\(700\\) by \\(100\\) to count the portions, so blamed the division.",
        "remediation": "Counting \\(100\\) g portions in \\(700\\) g means dividing, and \\(700 ÷ 100 = 7\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w5-B",
        "description": "Chose Line \\(3\\), where the price is ₹ \\(25\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Judged the last line by the size of ₹ \\(25\\), which looked too small for \\(700\\) g.",
        "remediation": "That line only repeats Line \\(2\\), whose addition \\(18 + 7 = 25\\) should be \\(18 × 7 = 126\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w5-C",
        "description": "Chose No line is wrong",
        "rootCause": "Not Yet Grouped (Grade 7) — Checked \\(700 ÷ 100 = 7\\) and \\(18 + 7 = 25\\) as sums and found both true.",
        "remediation": "Seven portions at ₹ \\(18\\) each need multiplying: \\(18 × 7 = 126\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "tier": "H",
    "question": "₹ \\(4000\\) becomes ₹ \\(4960\\) at \\(6\\%\\) simple interest. How many years?",
    "options": [
      {
        "text": "\\(40\\) years",
        "correct": false,
        "feedback": "Chose \\(40\\) years. Found one year's interest as \\(4000 × 6 ÷ 1000 = 24\\) by dividing by \\(1000\\), then \\(960 ÷ 24 = 40\\). One year's interest is \\(4000 × 6 ÷ 100 = 240\\), so \\(960 ÷ 240 = 4\\).",
        "misconceptionId": "G7-PCTCHANGE:w6-A"
      },
      {
        "text": "\\(4\\) years",
        "correct": true,
        "feedback": "Correct. The interest is \\(4960 − 4000 = 960\\); one year gives \\(4000 × 6 ÷ 100 = 240\\), so \\(960 ÷ 240 = 4\\) years."
      },
      {
        "text": "\\(6\\) years",
        "correct": false,
        "feedback": "Chose \\(6\\) years. Took the \\(6\\) in \"\\(6\\%\\)\" as the number of years. The years come from dividing the interest by one year's interest: \\(960 ÷ 240 = 4\\).",
        "misconceptionId": "G7-PERCENT:w6-C"
      },
      {
        "text": "\\(24\\) years",
        "correct": false,
        "feedback": "Chose \\(24\\) years. Divided the interest by the principal, \\(960 ÷ 4000 = 0.24\\), and read the \\(24\\) as years. One year's interest is \\(4000 × 6 ÷ 100 = 240\\), so \\(960 ÷ 240 = 4\\).",
        "misconceptionId": "G7-PCTCHANGE:w6-D"
      }
    ],
    "retryHint": "Find the interest first, then one year's interest, and see how many of those make up the interest.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PCTCHANGE:w6-A",
        "description": "Chose \\(40\\) years",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Found one year's interest as \\(4000 × 6 ÷ 1000 = 24\\) by dividing by \\(1000\\), then \\(960 ÷ 24 = 40\\).",
        "remediation": "One year's interest is \\(4000 × 6 ÷ 100 = 240\\), so \\(960 ÷ 240 = 4\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w6-C",
        "description": "Chose \\(6\\) years",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(6\\) in \"\\(6\\%\\)\" as the number of years.",
        "remediation": "The years come from dividing the interest by one year's interest: \\(960 ÷ 240 = 4\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:w6-D",
        "description": "Chose \\(24\\) years",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the interest by the principal, \\(960 ÷ 4000 = 0.24\\), and read the \\(24\\) as years.",
        "remediation": "One year's interest is \\(4000 × 6 ÷ 100 = 240\\), so \\(960 ÷ 240 = 4\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "tier": "H",
    "question": "Pens to pencils \\(3 : 4\\); pencils to erasers \\(8 : 5\\). Find the three-part ratio.",
    "options": [
      {
        "text": "\\(6 : 8 : 5\\)",
        "correct": true,
        "feedback": "Correct. Pencils are \\(4\\) in the first ratio and \\(8\\) in the second, so double \\(3 : 4\\) to \\(6 : 8\\) (\\(3 × 2 = 6\\) and \\(4 × 2 = 8\\)); then pens : pencils : erasers = \\(6 : 8 : 5\\)."
      },
      {
        "text": "\\(3 : 8 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 8 : 5\\). Replaced the \\(4\\) by \\(8\\) but left the pens at \\(3\\), so pens to pencils is no longer \\(3 : 4\\); doubling both terms of \\(3 : 4\\) gives \\(6 : 8\\).",
        "misconceptionId": "G7-DECCOMPARE:w7-B"
      },
      {
        "text": "\\(3 : 4 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 4 : 5\\). Joined the first ratio to the last term \\(5\\) without making the pencil terms match, but pencils are \\(4\\) in one ratio and \\(8\\) in the other, so \\(3 : 4\\) must become \\(6 : 8\\).",
        "misconceptionId": "G7-RATIO:w7-C"
      },
      {
        "text": "\\(5 : 8 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 8 : 6\\). Built the three-part ratio from the other end, erasers first, but the question names pens first: \\(6 : 8 : 5\\).",
        "misconceptionId": "G7-RATIO:w7-D"
      }
    ],
    "retryHint": "Find what the pencil term of the first ratio must be multiplied by to match the second ratio, and scale both terms of that ratio.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:w7-B",
        "description": "Chose \\(3 : 8 : 5\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Replaced the \\(4\\) by \\(8\\) but left the pens at \\(3\\), so pens to pencils is no longer \\(3 : 4\\); doubling both terms of \\(3 : 4\\) gives \\(6 : 8\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-RATIO:w7-C",
        "description": "Chose \\(3 : 4 : 5\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Joined the first ratio to the last term \\(5\\) without making the pencil terms match, but pencils are \\(4\\) in one ratio and \\(8\\) in the other, so \\(3 : 4\\) must become \\(6 : 8\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:w7-D",
        "description": "Chose \\(5 : 8 : 6\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Built the three-part ratio from the other end, erasers first, but the question names pens first: \\(6 : 8 : 5\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "H",
    "question": "₹ \\(4000\\) is cut by \\(20\\%\\), then raised by \\(20\\%\\). Compared with ₹ \\(4000\\), the result is",
    "options": [
      {
        "text": "Above ₹ \\(4000\\), at ₹ \\(4800\\)",
        "correct": false,
        "feedback": "Chose Above ₹ \\(4000\\), at ₹ \\(4800\\). Raised the price first, \\(4000 × 120 ÷ 100 = 4800\\), and never applied the cut. The cut comes first: \\(4000 × 80 ÷ 100 = 3200\\), then \\(3200 × 120 ÷ 100 = 3840\\).",
        "misconceptionId": "G7-RATIOORDER:w8-A"
      },
      {
        "text": "Equal to ₹ \\(4000\\), at ₹ \\(4000\\)",
        "correct": false,
        "feedback": "Chose Equal to ₹ \\(4000\\), at ₹ \\(4000\\). Took the second \\(20\\%\\) of the original \\(4000\\): \\(4000 × 20 ÷ 100 = 800\\), so \\(3200 + 800 = 4000\\). The rise is \\(20\\%\\) of the cut price \\(3200\\), which is \\(3200 × 20 ÷ 100 = 640\\), so \\(3200 + 640 = 3840\\).",
        "misconceptionId": "G7-PERCENT:w8-B"
      },
      {
        "text": "Below ₹ \\(4000\\), at ₹ \\(3840\\)",
        "correct": true,
        "feedback": "Correct. After the cut the price is \\(4000 × 80 ÷ 100 = 3200\\), and the rise is \\(3200 × 20 ÷ 100 = 640\\), so \\(3200 + 640 = 3840\\), which is below \\(4000\\)."
      },
      {
        "text": "Below ₹ \\(4000\\), at ₹ \\(3200\\)",
        "correct": false,
        "feedback": "Chose Below ₹ \\(4000\\), at ₹ \\(3200\\). Applied the cut, \\(4000 × 80 ÷ 100 = 3200\\), and left out the rise. The \\(20\\%\\) rise is \\(3200 × 20 ÷ 100 = 640\\), so \\(3200 + 640 = 3840\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Work out the price after the first change, then apply the second change to that new price.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOORDER:w8-A",
        "description": "Chose Above ₹ \\(4000\\), at ₹ \\(4800\\)",
        "rootCause": "Ratio Written in the Wrong Order — Raised the price first, \\(4000 × 120 ÷ 100 = 4800\\), and never applied the cut.",
        "remediation": "The cut comes first: \\(4000 × 80 ÷ 100 = 3200\\), then \\(3200 × 120 ÷ 100 = 3840\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w8-B",
        "description": "Chose Equal to ₹ \\(4000\\), at ₹ \\(4000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the second \\(20\\%\\) of the original \\(4000\\): \\(4000 × 20 ÷ 100 = 800\\), so \\(3200 + 800 = 4000\\).",
        "remediation": "The rise is \\(20\\%\\) of the cut price \\(3200\\), which is \\(3200 × 20 ÷ 100 = 640\\), so \\(3200 + 640 = 3840\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose Below ₹ \\(4000\\), at ₹ \\(3200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the cut, \\(4000 × 80 ÷ 100 = 3200\\), and left out the rise.",
        "remediation": "The \\(20\\%\\) rise is \\(3200 × 20 ÷ 100 = 640\\), so \\(3200 + 640 = 3840\\)."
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
    "tier": "S",
    "question": "Write \\(56 : 72 : 40\\) in simplest form.",
    "options": [
      {
        "text": "\\(28 : 36 : 20\\)",
        "correct": false,
        "feedback": "Chose \\(28 : 36 : 20\\). Divided all three terms by \\(2\\) (\\(56 ÷ 2 = 28\\), \\(72 ÷ 2 = 36\\) and \\(40 ÷ 2 = 20\\)) and stopped, but \\(28\\), \\(36\\) and \\(20\\) still share the factor \\(4\\). Dividing by \\(8\\) gives \\(7 : 9 : 5\\).",
        "misconceptionId": "G7-RATIO:d1-A"
      },
      {
        "text": "\\(7 : 72 : 40\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 72 : 40\\). Divided only the first term by \\(8\\) \\((56 ÷ 8 = 7)\\) and left the other two unchanged, which changes the ratio. Every term needs dividing: \\(72 ÷ 8 = 9\\) and \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G7-RATIO:d1-B"
      },
      {
        "text": "\\(7 : 9 : 40\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 9 : 40\\). Divided the first two terms by \\(8\\) (\\(56 ÷ 8 = 7\\) and \\(72 ÷ 8 = 9\\)) and forgot the third; \\(40 ÷ 8 = 5\\), so the ratio is \\(7 : 9 : 5\\).",
        "misconceptionId": "G7-RATIO:d1-C"
      },
      {
        "text": "\\(7 : 9 : 5\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) divides all three terms: \\(56 ÷ 8 = 7\\), \\(72 ÷ 8 = 9\\) and \\(40 ÷ 8 = 5\\), and \\(7\\), \\(9\\) and \\(5\\) share no common factor."
      }
    ],
    "backward": "No Stage 7 source covers simplifying a ratio of three terms; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d1-A",
        "description": "Chose \\(28 : 36 : 20\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided all three terms by \\(2\\) (\\(56 ÷ 2 = 28\\), \\(72 ÷ 2 = 36\\) and \\(40 ÷ 2 = 20\\)) and stopped, but \\(28\\), \\(36\\) and \\(20\\) still share the factor \\(4\\).",
        "remediation": "Dividing by \\(8\\) gives \\(7 : 9 : 5\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d1-B",
        "description": "Chose \\(7 : 72 : 40\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the first term by \\(8\\) \\((56 ÷ 8 = 7)\\) and left the other two unchanged, which changes the ratio.",
        "remediation": "Every term needs dividing: \\(72 ÷ 8 = 9\\) and \\(40 ÷ 8 = 5\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d1-C",
        "description": "Chose \\(7 : 9 : 40\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided the first two terms by \\(8\\) (\\(56 ÷ 8 = 7\\) and \\(72 ÷ 8 = 9\\)) and forgot the third; \\(40 ÷ 8 = 5\\), so the ratio is \\(7 : 9 : 5\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "tier": "S",
    "question": "Find \\(175\\%\\) of \\(240\\).",
    "options": [
      {
        "text": "\\(420\\)",
        "correct": true,
        "feedback": "Correct. \\(175\\% = 1.75\\), and \\(240 × 1.75 = 420\\)."
      },
      {
        "text": "\\(4200\\)",
        "correct": false,
        "feedback": "Chose \\(4200\\). Wrote \\(175\\%\\) as \\(17.5\\) and multiplied, \\(240 × 17.5 = 4200\\). But \\(175\\%\\) is \\(1.75\\), and \\(240 × 1.75 = 420\\).",
        "misconceptionId": "G7-PERCENT:d2-B"
      },
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). Used only the \\(75\\) of \\(175\\%\\), \\(240 × 0.75 = 180\\), and left out the whole \\(100\\%\\). \\(175\\%\\) is \\(100\\% + 75\\%\\), so \\(240 + 180 = 420\\).",
        "misconceptionId": "G7-PERCENT:d2-C"
      },
      {
        "text": "\\(315\\)",
        "correct": false,
        "feedback": "Chose \\(315\\). Added \\(75\\) itself to \\(240\\), \\(240 + 75 = 315\\), instead of adding \\(75\\%\\) of \\(240\\). That \\(75\\%\\) is \\(180\\), so \\(240 + 180 = 420\\).",
        "misconceptionId": "G7-PERCENT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers percentages above \\(100\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d2-B",
        "description": "Chose \\(4200\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(175\\%\\) as \\(17.5\\) and multiplied, \\(240 × 17.5 = 4200\\).",
        "remediation": "But \\(175\\%\\) is \\(1.75\\), and \\(240 × 1.75 = 420\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-C",
        "description": "Chose \\(180\\)",
        "rootCause": "Percentage Read as a Plain Number — Used only the \\(75\\) of \\(175\\%\\), \\(240 × 0.75 = 180\\), and left out the whole \\(100\\%\\).",
        "remediation": "\\(175\\%\\) is \\(100\\% + 75\\%\\), so \\(240 + 180 = 420\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-D",
        "description": "Chose \\(315\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(75\\) itself to \\(240\\), \\(240 + 75 = 315\\), instead of adding \\(75\\%\\) of \\(240\\).",
        "remediation": "That \\(75\\%\\) is \\(180\\), so \\(240 + 180 = 420\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "tier": "T",
    "question": "Largest share exceeds smallest by \\(18\\) in \\(2 : 3 : 5\\). Which step is first wrong? Step 1: \\(5 − 3 = 2\\) parts are \\(18\\). Step 2: \\(18 ÷ 2 = 9\\) for one part. Step 3: \\(2 + 3 + 5 = 10\\) parts in all. Step 4: \\(10 × 9 = 90\\) is the total.",
    "options": [
      {
        "text": "Step 2: \\(18 ÷ 2 = 9\\) for one part",
        "correct": false,
        "feedback": "Chose Step 2: \\(18 ÷ 2 = 9\\) for one part. Checked the division, \\(2 × 9 = 18\\), and found it fine; Step 2 only follows from the count in Step 1, which is where the slip is.",
        "misconceptionId": "G7-STEP:d3-A"
      },
      {
        "text": "Step 1: \\(5 − 3 = 2\\) parts are \\(18\\)",
        "correct": true,
        "feedback": "Correct. The gap between the largest and smallest terms is \\(5 − 2 = 3\\), not \\(5 − 3 = 2\\), so Step 1 is the first wrong step; then \\(18 ÷ 3 = 6\\) for one part and \\(10 × 6 = 60\\) in all."
      },
      {
        "text": "Step 3: \\(2 + 3 + 5 = 10\\) parts in all",
        "correct": false,
        "feedback": "Chose Step 3: \\(2 + 3 + 5 = 10\\) parts in all. Re-added the terms and doubted the sum; \\(2 + 3 + 5 = 10\\) is right, and the slip is earlier, in the gap used at Step 1.",
        "misconceptionId": "G7-STEP:d3-C"
      },
      {
        "text": "Step 4: \\(10 × 9 = 90\\) is the total",
        "correct": false,
        "feedback": "Chose Step 4: \\(10 × 9 = 90\\) is the total. Blamed the last multiplication; \\(10 × 9 = 90\\) is right for the numbers it was given, and the wrong one part, \\(9\\), came from Step 1.",
        "misconceptionId": "G7-STEP:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in sharing; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d3-A",
        "description": "Chose Step 2: \\(18 ÷ 2 = 9\\) for one part",
        "rootCause": "Error Location Misidentified — Checked the division, \\(2 × 9 = 18\\), and found it fine; Step 2 only follows from the count in Step 1, which is where the slip is.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d3-C",
        "description": "Chose Step 3: \\(2 + 3 + 5 = 10\\) parts in all",
        "rootCause": "Error Location Misidentified — Re-added the terms and doubted the sum; \\(2 + 3 + 5 = 10\\) is right, and the slip is earlier, in the gap used at Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d3-D",
        "description": "Chose Step 4: \\(10 × 9 = 90\\) is the total",
        "rootCause": "Error Location Misidentified — Blamed the last multiplication; \\(10 × 9 = 90\\) is right for the numbers it was given, and the wrong one part, \\(9\\), came from Step 1.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "H",
    "question": "₹ \\(800\\) falls by \\(12.5\\%\\), then rises by \\(12.5\\%\\). Find the final price.",
    "options": [
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Took \\(12.5\\%\\) off, \\(800 × 0.875 = 700\\), and stopped before the rise. The rise follows: \\(700 × 1.125 = 787.5\\).",
        "misconceptionId": "G7-PERCENT:d4-A"
      },
      {
        "text": "₹ \\(712.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(712.50\\). Added \\(12.5\\) itself to \\(700\\) instead of \\(12.5\\%\\) of \\(700\\): \\(700 + 12.5 = 712.5\\). \\(12.5\\%\\) of \\(700\\) is \\(700 × 0.125 = 87.5\\), so \\(700 + 87.5 = 787.50\\).",
        "misconceptionId": "G7-PERCENT:d4-B"
      },
      {
        "text": "₹ \\(787.50\\)",
        "correct": true,
        "feedback": "Correct. The fall gives \\(800 × 0.875 = 700\\) and the rise gives \\(700 × 1.125 = 787.5\\). The price does not return to \\(800\\)."
      },
      {
        "text": "₹ \\(800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(800\\). Assumed the rise of \\(12.5\\%\\) cancels the fall of \\(12.5\\%\\), so the price returns to \\(800\\). The rise is of the lower price \\(700\\), not of \\(800\\): \\(700 × 0.125 = 87.5\\), so \\(700 + 87.5 = 787.50\\).",
        "misconceptionId": "G7-PERCENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers a decrease followed by an increase; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d4-A",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(12.5\\%\\) off, \\(800 × 0.875 = 700\\), and stopped before the rise.",
        "remediation": "The rise follows: \\(700 × 1.125 = 787.5\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-B",
        "description": "Chose ₹ \\(712.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(12.5\\) itself to \\(700\\) instead of \\(12.5\\%\\) of \\(700\\): \\(700 + 12.5 = 712.5\\).",
        "remediation": "\\(12.5\\%\\) of \\(700\\) is \\(700 × 0.125 = 87.5\\), so \\(700 + 87.5 = 787.50\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-D",
        "description": "Chose ₹ \\(800\\)",
        "rootCause": "Percentage Read as a Plain Number — Assumed the rise of \\(12.5\\%\\) cancels the fall of \\(12.5\\%\\), so the price returns to \\(800\\).",
        "remediation": "The rise is of the lower price \\(700\\), not of \\(800\\): \\(700 × 0.125 = 87.5\\), so \\(700 + 87.5 = 787.50\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "tier": "C",
    "question": "Pens bought: \\(2\\); \\(5\\); \\(9\\). Which list of costs is in direct proportion?",
    "options": [
      {
        "text": "₹ \\(30\\); ₹ \\(75\\); ₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\); ₹ \\(75\\); ₹ \\(120\\). Divided only the first two rows, \\(30 ÷ 2 = 15\\) and \\(75 ÷ 5 = 15\\), and stopped. The third row breaks it: \\(9\\) pens at ₹ \\(15\\) would cost \\(9 × 15 = 135\\), not \\(120\\).",
        "misconceptionId": "G7-RATIO:d5-A"
      },
      {
        "text": "₹ \\(30\\); ₹ \\(75\\); ₹ \\(135\\)",
        "correct": true,
        "feedback": "Correct. \\(30 ÷ 2 = 15\\), \\(75 ÷ 5 = 15\\) and \\(135 ÷ 9 = 15\\), the same cost per pen in every row."
      },
      {
        "text": "₹ \\(30\\); ₹ \\(78\\); ₹ \\(135\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\); ₹ \\(78\\); ₹ \\(135\\). Divided the first and last rows, \\(30 ÷ 2 = 15\\) and \\(135 ÷ 9 = 15\\), and skipped the middle row. \\(5\\) pens at ₹ \\(15\\) would cost \\(5 × 15 = 75\\), not \\(78\\).",
        "misconceptionId": "G7-RATIO:d5-C"
      },
      {
        "text": "₹ \\(30\\); ₹ \\(70\\); ₹ \\(110\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\); ₹ \\(70\\); ₹ \\(110\\). Subtracted \\(70 − 30 = 40\\) and \\(110 − 70 = 40\\) and took the equal rises as proportion. The pens rise by \\(3\\) and then \\(4\\), so equal rises in cost cannot be proportional; \\(70 ÷ 5 = 14\\) but \\(30 ÷ 2 = 15\\).",
        "misconceptionId": "G7-OTHER:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between ratio and direct proportion; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d5-A",
        "description": "Chose ₹ \\(30\\); ₹ \\(75\\); ₹ \\(120\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the first two rows, \\(30 ÷ 2 = 15\\) and \\(75 ÷ 5 = 15\\), and stopped.",
        "remediation": "The third row breaks it: \\(9\\) pens at ₹ \\(15\\) would cost \\(9 × 15 = 135\\), not \\(120\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d5-C",
        "description": "Chose ₹ \\(30\\); ₹ \\(78\\); ₹ \\(135\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided the first and last rows, \\(30 ÷ 2 = 15\\) and \\(135 ÷ 9 = 15\\), and skipped the middle row.",
        "remediation": "\\(5\\) pens at ₹ \\(15\\) would cost \\(5 × 15 = 75\\), not \\(78\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d5-D",
        "description": "Chose ₹ \\(30\\); ₹ \\(70\\); ₹ \\(110\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted \\(70 − 30 = 40\\) and \\(110 − 70 = 40\\) and took the equal rises as proportion.",
        "remediation": "The pens rise by \\(3\\) and then \\(4\\), so equal rises in cost cannot be proportional; \\(70 ÷ 5 = 14\\) but \\(30 ÷ 2 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "tier": "T",
    "question": "Sold for ₹ \\(3400\\) at a \\(15\\%\\) loss. Find the cost price.",
    "options": [
      {
        "text": "₹ \\(3910\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3910\\). Added \\(15\\%\\) of the selling price: \\(3400 × 15 ÷ 100 = 510\\), and \\(3400 + 510 = 3910\\). The loss is \\(15\\%\\) of the cost, so \\(3400\\) is \\(85\\%\\) of it: \\(3400 ÷ 85 × 100 = 4000\\).",
        "misconceptionId": "G7-PERCENT:d6-A"
      },
      {
        "text": "₹ \\(3415\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3415\\). Added the percentage to the selling price as if it were rupees: \\(3400 + 15 = 3415\\). The cost is found from \\(85\\%\\): \\(3400 ÷ 85 × 100 = 4000\\).",
        "misconceptionId": "G7-PERCENT:d6-B"
      },
      {
        "text": "₹ \\(5100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5100\\). Wrote \\(15\\%\\) as \\(1.5\\) and multiplied: \\(3400 × 1.5 = 5100\\). A \\(15\\%\\) loss means the price is \\(0.85\\) of the cost, so the cost is \\(3400 ÷ 0.85 = 4000\\).",
        "misconceptionId": "G7-PERCENT:d6-C"
      },
      {
        "text": "₹ \\(4000\\)",
        "correct": true,
        "feedback": "Correct. A \\(15\\%\\) loss leaves \\(85\\%\\) of the cost: \\(3400 ÷ 85 = 40\\) for \\(1\\%\\), and \\(40 × 100 = 4000\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d6-A",
        "description": "Chose ₹ \\(3910\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(15\\%\\) of the selling price: \\(3400 × 15 ÷ 100 = 510\\), and \\(3400 + 510 = 3910\\).",
        "remediation": "The loss is \\(15\\%\\) of the cost, so \\(3400\\) is \\(85\\%\\) of it: \\(3400 ÷ 85 × 100 = 4000\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d6-B",
        "description": "Chose ₹ \\(3415\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the percentage to the selling price as if it were rupees: \\(3400 + 15 = 3415\\).",
        "remediation": "The cost is found from \\(85\\%\\): \\(3400 ÷ 85 × 100 = 4000\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d6-C",
        "description": "Chose ₹ \\(5100\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(15\\%\\) as \\(1.5\\) and multiplied: \\(3400 × 1.5 = 5100\\).",
        "remediation": "A \\(15\\%\\) loss means the price is \\(0.85\\) of the cost, so the cost is \\(3400 ÷ 0.85 = 4000\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "tier": "S",
    "question": "Write the ratio of \\(45\\) min to \\(2\\) h in simplest form.",
    "options": [
      {
        "text": "\\(3 : 8\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) \\(h = 120\\) min, so the ratio is \\(45 : 120\\); divide both terms by \\(15\\): \\(45 ÷ 15 = 3\\) and \\(120 ÷ 15 = 8\\)."
      },
      {
        "text": "\\(9 : 40\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 40\\). Took \\(1\\) h as \\(100\\) min, so \\(2\\) h became \\(200\\) min and \\(45 : 200\\) simplified to \\(9 : 40\\), but \\(1\\) \\(h = 60\\) min, so \\(2\\) \\(h = 120\\) min and \\(45 : 120 = 3 : 8\\).",
        "misconceptionId": "G7-OTHER:d7-B"
      },
      {
        "text": "\\(45 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(45 : 2\\). Wrote the numbers as given without converting, but minutes and hours are different units. In minutes \\(2\\) \\(h = 120\\) min, so \\(45 : 120 = 3 : 8\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(8 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(8 : 3\\). Converted to \\(45 : 120\\) and simplified to \\(3 : 8\\) but wrote the hours term first; the ratio of \\(45\\) min to \\(2\\) h starts with the minutes: \\(3 : 8\\).",
        "misconceptionId": "G7-RATIO:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a ratio of quantities in different units; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d7-B",
        "description": "Chose \\(9 : 40\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Took \\(1\\) h as \\(100\\) min, so \\(2\\) h became \\(200\\) min and \\(45 : 200\\) simplified to \\(9 : 40\\), but \\(1\\) \\(h = 60\\) min, so \\(2\\) \\(h = 120\\) min and \\(45 : 120 = 3 : 8\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-C",
        "description": "Chose \\(45 : 2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the numbers as given without converting, but minutes and hours are different units.",
        "remediation": "In minutes \\(2\\) \\(h = 120\\) min, so \\(45 : 120 = 3 : 8\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d7-D",
        "description": "Chose \\(8 : 3\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted to \\(45 : 120\\) and simplified to \\(3 : 8\\) but wrote the hours term first; the ratio of \\(45\\) min to \\(2\\) h starts with the minutes: \\(3 : 8\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "tier": "C",
    "question": "Find \\(24\\%\\) of \\(1.5\\) kg, in g.",
    "options": [
      {
        "text": "\\(0.36\\) g",
        "correct": false,
        "feedback": "Chose \\(0.36\\) g. Found \\(24\\%\\) of \\(1.5\\), \\(1.5 × 0.24 = 0.36\\), and wrote it in grams without changing units. That \\(0.36\\) is in kg, and \\(0.36 × 1000 = 360\\) g.",
        "misconceptionId": "G7-PERCENT:d8-A"
      },
      {
        "text": "\\(62.5\\) g",
        "correct": false,
        "feedback": "Chose \\(62.5\\) g. Used \\(24\\) as a divisor, \\(1500 ÷ 24 = 62.5\\), which splits \\(1500\\) into \\(24\\) groups rather than finding \\(24\\) in every \\(100\\). The right working is \\(1500 × 24 ÷ 100 = 360\\).",
        "misconceptionId": "G7-PERCENT:d8-B"
      },
      {
        "text": "\\(360\\) g",
        "correct": true,
        "feedback": "Correct. \\(1.5\\) kg = \\(1500\\) g, and \\(1500 × 24 ÷ 100 = 360\\) g."
      },
      {
        "text": "\\(304\\) g",
        "correct": false,
        "feedback": "Chose \\(304\\) g. Took \\(20\\%\\) of \\(1500\\) \\(g = 300\\) g and then tacked on a plain \\(4\\) g for the last \\(4\\%\\). That \\(4\\%\\) is \\(1500 × 4 ÷ 100 = 60\\), and \\(300 + 60 = 360\\).",
        "misconceptionId": "G7-PERCENT:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers a percentage of a quantity that needs a unit change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d8-A",
        "description": "Chose \\(0.36\\) g",
        "rootCause": "Percentage Read as a Plain Number — Found \\(24\\%\\) of \\(1.5\\), \\(1.5 × 0.24 = 0.36\\), and wrote it in grams without changing units.",
        "remediation": "That \\(0.36\\) is in kg, and \\(0.36 × 1000 = 360\\) g."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-B",
        "description": "Chose \\(62.5\\) g",
        "rootCause": "Percentage Read as a Plain Number — Used \\(24\\) as a divisor, \\(1500 ÷ 24 = 62.5\\), which splits \\(1500\\) into \\(24\\) groups rather than finding \\(24\\) in every \\(100\\).",
        "remediation": "The right working is \\(1500 × 24 ÷ 100 = 360\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-D",
        "description": "Chose \\(304\\) g",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) of \\(1500\\) \\(g = 300\\) g and then tacked on a plain \\(4\\) g for the last \\(4\\%\\).",
        "remediation": "That \\(4\\%\\) is \\(1500 × 4 ÷ 100 = 60\\), and \\(300 + 60 = 360\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "tier": "H",
    "question": "Shares \\(52\\); \\(78\\); ☐ make \\(169\\). Which ratio, in lowest terms?",
    "options": [
      {
        "text": "\\(3 : 6 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 6 : 4\\). Found the third share, \\(169 − 52 − 78 = 39\\), and divided all three by \\(13\\), but listed the shares in reverse order, \\(39\\), \\(78\\), \\(52\\), giving \\(3 : 6 : 4\\); the order given is \\(52\\), \\(78\\), \\(39\\), so it is \\(4 : 6 : 3\\).",
        "misconceptionId": "G7-DECCOMPARE:d9-A"
      },
      {
        "text": "\\(4 : 6 : 3\\)",
        "correct": true,
        "feedback": "Correct. The third share is \\(169 − 52 − 78 = 39\\), and \\(13\\) divides all three: \\(52 ÷ 13 = 4\\), \\(78 ÷ 13 = 6\\), \\(39 ÷ 13 = 3\\)."
      },
      {
        "text": "\\(4 : 6 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(4 : 6 : 9\\). Took only the first share from the total, \\(169 − 52 = 117\\), as the third share; with \\(52 ÷ 13 = 4\\) and \\(78 ÷ 13 = 6\\) the third came out \\(117 ÷ 13 = 9\\), but the second share \\(78\\) must also come off, \\(169 − 52 − 78 = 39\\) and \\(39 ÷ 13 = 3\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(4 : 6 : 13\\)",
        "correct": false,
        "feedback": "Chose \\(4 : 6 : 13\\). Used the total \\(169\\) as the third share, so the shares \\(52\\), \\(78\\) and \\(169\\) divided by \\(13\\) give \\(4\\), \\(6\\) and \\(13\\); the third share is what remains, \\(169 − 52 − 78 = 39\\), and \\(39 ÷ 13 = 3\\).",
        "misconceptionId": "G7-RATIOPARTS:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a ratio from the shares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d9-A",
        "description": "Chose \\(3 : 6 : 4\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Found the third share, \\(169 − 52 − 78 = 39\\), and divided all three by \\(13\\), but listed the shares in reverse order, \\(39\\), \\(78\\), \\(52\\), giving \\(3 : 6 : 4\\); the order given is \\(52\\), \\(78\\), \\(39\\), so it is \\(4 : 6 : 3\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-C",
        "description": "Chose \\(4 : 6 : 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the first share from the total, \\(169 − 52 = 117\\), as the third share; with \\(52 ÷ 13 = 4\\) and \\(78 ÷ 13 = 6\\) the third came out \\(117 ÷ 13 = 9\\), but the second share \\(78\\) must also come off, \\(169 − 52 − 78 = 39\\) and \\(39 ÷ 13 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d9-D",
        "description": "Chose \\(4 : 6 : 13\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Used the total \\(169\\) as the third share, so the shares \\(52\\), \\(78\\) and \\(169\\) divided by \\(13\\) give \\(4\\), \\(6\\) and \\(13\\); the third share is what remains, \\(169 − 52 − 78 = 39\\), and \\(39 ÷ 13 = 3\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "T",
    "question": "Which step is first wrong? A \\(25\\%\\) rise gives ₹ \\(900\\). Find the original: Step 1: The new price is \\(125\\%\\) of the original. Step 2: The rise is \\(25\\%\\) of \\(900 = 225\\). Step 3: \\(900 − 225 = 675\\). Step 4: So the original price was ₹ \\(675\\).",
    "options": [
      {
        "text": "Step 2: The rise is \\(25\\%\\) of \\(900 = 225\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right, but Step 2 takes \\(25\\%\\) of the new price \\(900\\) as the rise, which is false. The \\(900\\) is \\(125\\%\\) of the original, so the original is \\(900 ÷ 1.25 = 720\\) and the rise is \\(720 × 0.25 = 180\\), not \\(225\\)."
      },
      {
        "text": "Step 4: So the original price was ₹ \\(675\\)",
        "correct": false,
        "feedback": "Chose Step 4: So the original price was ₹ \\(675\\). Judged the conclusion against the working and blamed it. The \\(675\\) follows from Step 3; the original is \\(900 ÷ 1.25 = 720\\), and the error began in Step 2.",
        "misconceptionId": "G7-STEP:d10-B"
      },
      {
        "text": "Step 3: \\(900 − 225 = 675\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(900 − 225 = 675\\). Re-did the subtraction: \\(900 − 225 = 675\\) is true arithmetic. It is wrong only because the \\(225\\) from Step 2 is the wrong amount, so Step 3 is not the first wrong step.",
        "misconceptionId": "G7-ARITH:d10-C"
      },
      {
        "text": "Step 1: The new price is \\(125\\%\\) of the original",
        "correct": false,
        "feedback": "Chose Step 1: The new price is \\(125\\%\\) of the original. Doubted writing the new price as \\(125\\%\\). A \\(25\\%\\) rise adds \\(25\\%\\) to the original \\(100\\%\\), so the new price is \\(125\\%\\) of the original, and Step 1 is right.",
        "misconceptionId": "G7-PERCENT:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers a reverse percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d10-B",
        "description": "Chose Step 4: So the original price was ₹ \\(675\\)",
        "rootCause": "Error Location Misidentified — Judged the conclusion against the working and blamed it.",
        "remediation": "The \\(675\\) follows from Step 3; the original is \\(900 ÷ 1.25 = 720\\), and the error began in Step 2."
      },
      {
        "misconceptionId": "G7-ARITH:d10-C",
        "description": "Chose Step 3: \\(900 − 225 = 675\\)",
        "rootCause": "Computation Error — Re-did the subtraction: \\(900 − 225 = 675\\) is true arithmetic.",
        "remediation": "It is wrong only because the \\(225\\) from Step 2 is the wrong amount, so Step 3 is not the first wrong step."
      },
      {
        "misconceptionId": "G7-PERCENT:d10-D",
        "description": "Chose Step 1: The new price is \\(125\\%\\) of the original",
        "rootCause": "Percentage Read as a Plain Number — Doubted writing the new price as \\(125\\%\\).",
        "remediation": "A \\(25\\%\\) rise adds \\(25\\%\\) to the original \\(100\\%\\), so the new price is \\(125\\%\\) of the original, and Step 1 is right."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "tier": "C",
    "question": "\\(5\\) kg cost ₹ \\(90\\) more than \\(2\\) kg. What do \\(5\\) kg cost?",
    "options": [
      {
        "text": "₹ \\(225\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(225\\). Divided \\(90 ÷ 2 = 45\\), using the \\(2\\) kg as the weight the ₹ \\(90\\) pays for, then \\(45 × 5 = 225\\). The ₹ \\(90\\) pays for the \\(3\\) kg difference, \\(5 − 2 = 3\\), so \\(1\\) kg costs \\(90 ÷ 3 = 30\\).",
        "misconceptionId": "G7-UNITARY:d11-A"
      },
      {
        "text": "₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(120\\). Added one kilogram's price to the ₹ \\(90\\) difference, \\(90 + 30 = 120\\), as if \\(5\\) kg were \\(1\\) kg more than \\(3\\) kg. The \\(3\\) kg cost \\(90\\), and \\(2\\) more kg add \\(2 × 30 = 60\\), so \\(90 + 60 = 150\\).",
        "misconceptionId": "G7-UNITCONV:d11-B"
      },
      {
        "text": "₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(90\\). Read the ₹ \\(90\\) as the cost of the \\(5\\) kg and gave it back as the answer. It is only the extra cost over \\(2\\) kg; \\(5\\) kg cost \\(30 × 5 = 150\\).",
        "misconceptionId": "G7-WORKBACK:d11-C"
      },
      {
        "text": "₹ \\(150\\)",
        "correct": true,
        "feedback": "Correct. \\(5 − 2 = 3\\) kg cost ₹ \\(90\\) more, so \\(1\\) kg costs \\(90 ÷ 3 = 30\\), and \\(5\\) kg cost \\(30 × 5 = 150\\)."
      }
    ],
    "backward": "No Stage 7 source covers a quantity given by comparison; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITARY:d11-A",
        "description": "Chose ₹ \\(225\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Divided \\(90 ÷ 2 = 45\\), using the \\(2\\) kg as the weight the ₹ \\(90\\) pays for, then \\(45 × 5 = 225\\).",
        "remediation": "The ₹ \\(90\\) pays for the \\(3\\) kg difference, \\(5 − 2 = 3\\), so \\(1\\) kg costs \\(90 ÷ 3 = 30\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:d11-B",
        "description": "Chose ₹ \\(120\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Added one kilogram's price to the ₹ \\(90\\) difference, \\(90 + 30 = 120\\), as if \\(5\\) kg were \\(1\\) kg more than \\(3\\) kg.",
        "remediation": "The \\(3\\) kg cost \\(90\\), and \\(2\\) more kg add \\(2 × 30 = 60\\), so \\(90 + 60 = 150\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:d11-C",
        "description": "Chose ₹ \\(90\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Read the ₹ \\(90\\) as the cost of the \\(5\\) kg and gave it back as the answer.",
        "remediation": "It is only the extra cost over \\(2\\) kg; \\(5\\) kg cost \\(30 × 5 = 150\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "tier": "S",
    "question": "Simple interest on ₹ \\(7000\\) at \\(6\\%\\) a year for \\(2\\frac{1}{2}\\) years?",
    "options": [
      {
        "text": "₹ \\(840\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(840\\). Counted \\(2\\) years and dropped the half year: \\(7000 × 6 ÷ 100 = 420\\), and \\(420 × 2 = 840\\). The half year adds \\(420 ÷ 2 = 210\\), so \\(840 + 210 = 1050\\).",
        "misconceptionId": "G7-COUNT:d12-A"
      },
      {
        "text": "₹ \\(1260\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1260\\). Rounded the time up to \\(3\\) years: \\(420 × 3 = 1260\\). The time is \\(2\\) years and half a year, \\(420 × 2 + 420 ÷ 2 = 840 + 210 = 1050\\).",
        "misconceptionId": "G7-ROUND:d12-B"
      },
      {
        "text": "₹ \\(1050\\)",
        "correct": true,
        "feedback": "Correct. One year's interest is \\(7000 × 6 ÷ 100 = 420\\), and \\(2\\frac{1}{2}\\) years is \\(\\frac{5}{2}\\) of a year: \\(420 × 5 ÷ 2 = 1050\\)."
      },
      {
        "text": "₹ \\(8050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8050\\). Added the principal to the interest: \\(7000 + 1050 = 8050\\). The question asks for the interest only, \\(420 × 5 ÷ 2 = 1050\\).",
        "misconceptionId": "G7-PCTCHANGE:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d12-A",
        "description": "Chose ₹ \\(840\\)",
        "rootCause": "Counting Off-By-One — Counted \\(2\\) years and dropped the half year: \\(7000 × 6 ÷ 100 = 420\\), and \\(420 × 2 = 840\\).",
        "remediation": "The half year adds \\(420 ÷ 2 = 210\\), so \\(840 + 210 = 1050\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d12-B",
        "description": "Chose ₹ \\(1260\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the time up to \\(3\\) years: \\(420 × 3 = 1260\\).",
        "remediation": "The time is \\(2\\) years and half a year, \\(420 × 2 + 420 ÷ 2 = 840 + 210 = 1050\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d12-D",
        "description": "Chose ₹ \\(8050\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added the principal to the interest: \\(7000 + 1050 = 8050\\).",
        "remediation": "The question asks for the interest only, \\(420 × 5 ÷ 2 = 1050\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "tier": "H",
    "question": "Rice \\(2\\) kg, flour \\(500\\) g; flour to sugar \\(5 : 3\\). Rice to sugar?",
    "options": [
      {
        "text": "\\(2 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\). Took the rice's \\(2\\) and the sugar's \\(3\\) as the answer, ignoring that \\(2\\) kg and \\(500\\) g are in different units and that the flour terms do not match; in grams, rice to flour is \\(2000 : 500 = 4 : 1\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(4 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(4 : 3\\). Converted correctly to \\(2000 : 500 = 4 : 1\\) but then took the outer numbers \\(4\\) and \\(3\\); flour is \\(1\\) in the first ratio and \\(5\\) in the second, so scale \\(4 : 1\\) by \\(5\\) to \\(20 : 5\\) before linking.",
        "misconceptionId": "G7-RATIO:d13-B"
      },
      {
        "text": "\\(20 : 3\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) kg = \\(2000\\) g, so rice to flour is \\(2000 : 500 = 4 : 1\\); scale it by \\(5\\) (\\(4 × 5 = 20\\) and \\(1 × 5 = 5\\)) so the flour matches \\(5 : 3\\), giving rice to sugar \\(20 : 3\\)."
      },
      {
        "text": "\\(9 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 4\\). Added the matching terms (\\(4 + 5 = 9\\) and \\(1 + 3 = 4\\)) of \\(4 : 1\\) and \\(5 : 3\\), but linking ratios needs equal flour terms, which scaling gives and adding does not.",
        "misconceptionId": "G7-RATIO:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers chaining two ratios after a unit conversion; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(2 : 3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the rice's \\(2\\) and the sugar's \\(3\\) as the answer, ignoring that \\(2\\) kg and \\(500\\) g are in different units and that the flour terms do not match; in grams, rice to flour is \\(2000 : 500 = 4 : 1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIO:d13-B",
        "description": "Chose \\(4 : 3\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted correctly to \\(2000 : 500 = 4 : 1\\) but then took the outer numbers \\(4\\) and \\(3\\); flour is \\(1\\) in the first ratio and \\(5\\) in the second, so scale \\(4 : 1\\) by \\(5\\) to \\(20 : 5\\) before linking.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d13-D",
        "description": "Chose \\(9 : 4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the matching terms (\\(4 + 5 = 9\\) and \\(1 + 3 = 4\\)) of \\(4 : 1\\) and \\(5 : 3\\), but linking ratios needs equal flour terms, which scaling gives and adding does not.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages",
    "tier": "T",
    "question": "Which step is first wrong? Find \\(125\\%\\) of \\(320\\). Step 1: \\(125\\% = 125 ÷ 100 = 1.25\\). Step 2: \\(320 × 1.25 = 400\\). Step 3: \\(400 + 320 = 720\\). Step 4: So \\(125\\%\\) of \\(320\\) is \\(720\\).",
    "options": [
      {
        "text": "Step 3: \\(400 + 320 = 720\\)",
        "correct": true,
        "feedback": "Correct. The multiplier \\(1.25\\) already includes the original \\(320\\), so \\(320 × 1.25 = 400\\) is the answer. Step 3 adds \\(320\\) a second time: \\(400 + 320 = 720\\)."
      },
      {
        "text": "Step 1: \\(125\\% = 125 ÷ 100 = 1.25\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(125\\% = 125 ÷ 100 = 1.25\\). Re-did the conversion and doubted it. But \\(125 ÷ 100 = 1.25\\) is right, a number above \\(1\\) because \\(125\\%\\) is more than the whole.",
        "misconceptionId": "G7-STEP:d14-B"
      },
      {
        "text": "Step 2: \\(320 × 1.25 = 400\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(320 × 1.25 = 400\\). Re-did the product and doubted it. But \\(320 × 1 = 320\\) and \\(320 × 0.25 = 80\\), and \\(320 + 80 = 400\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 4: So \\(125\\%\\) of \\(320\\) is \\(720\\)",
        "correct": false,
        "feedback": "Chose Step 4: So \\(125\\%\\) of \\(320\\) is \\(720\\). Blamed the last line. But Step 4 only repeats Step 3; the slip is the extra + \\(320\\) in Step 3.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers percentages above \\(100\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-B",
        "description": "Chose Step 1: \\(125\\% = 125 ÷ 100 = 1.25\\)",
        "rootCause": "Error Location Misidentified — Re-did the conversion and doubted it.",
        "remediation": "But \\(125 ÷ 100 = 1.25\\) is right, a number above \\(1\\) because \\(125\\%\\) is more than the whole."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 2: \\(320 × 1.25 = 400\\)",
        "rootCause": "Error Location Misidentified — Re-did the product and doubted it.",
        "remediation": "But \\(320 × 1 = 320\\) and \\(320 × 0.25 = 80\\), and \\(320 + 80 = 400\\), so Step 2 is right."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose Step 4: So \\(125\\%\\) of \\(320\\) is \\(720\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line.",
        "remediation": "But Step 4 only repeats Step 3; the slip is the extra + \\(320\\) in Step 3."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "tier": "C",
    "question": "Shares \\(2 : 5 : 4\\). What fraction of the total is the two smaller shares together?",
    "options": [
      {
        "text": "\\(\\frac{9}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{11}\\). Added the two larger terms, \\(5 + 4 = 9\\), over the \\(11\\) parts; the two smaller shares are \\(2\\) and \\(4\\), so \\(2 + 4 = 6\\) and the fraction is \\(\\frac{6}{11}\\).",
        "misconceptionId": "G7-COMPARE:d15-A"
      },
      {
        "text": "\\(\\frac{2}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{11}\\). Used only the smallest term, \\(2\\), over the \\(11\\) parts and forgot the second smaller share; \\(2 + 4 = 6\\) parts, so the fraction is \\(\\frac{6}{11}\\).",
        "misconceptionId": "G7-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{9}\\). Put \\(6\\) over \\(9\\), the sum of the two larger terms, \\(5 + 4 = 9\\), instead of over all \\(2 + 5 + 4 = 11\\) parts; the fraction is \\(\\frac{6}{11}\\).",
        "misconceptionId": "G7-WRONGOP:d15-C"
      },
      {
        "text": "\\(\\frac{6}{11}\\)",
        "correct": true,
        "feedback": "Correct. The two smaller shares are \\(2\\) and \\(4\\) parts, \\(2 + 4 = 6\\), out of \\(2 + 5 + 4 = 11\\) parts in all, so \\(\\frac{6}{11}\\)."
      }
    ],
    "backward": "No Stage 7 source covers a fraction of the total from a three-part ratio; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d15-A",
        "description": "Chose \\(\\frac{9}{11}\\)",
        "rootCause": "Values Not Actually Compared — Added the two larger terms, \\(5 + 4 = 9\\), over the \\(11\\) parts; the two smaller shares are \\(2\\) and \\(4\\), so \\(2 + 4 = 6\\) and the fraction is \\(\\frac{6}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-B",
        "description": "Chose \\(\\frac{2}{11}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the smallest term, \\(2\\), over the \\(11\\) parts and forgot the second smaller share; \\(2 + 4 = 6\\) parts, so the fraction is \\(\\frac{6}{11}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-C",
        "description": "Chose \\(\\frac{6}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Put \\(6\\) over \\(9\\), the sum of the two larger terms, \\(5 + 4 = 9\\), instead of over all \\(2 + 5 + 4 = 11\\) parts; the fraction is \\(\\frac{6}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "S",
    "question": "Increase \\(960\\) by \\(2.5\\%\\).",
    "options": [
      {
        "text": "\\(962.5\\)",
        "correct": false,
        "feedback": "Chose \\(962.5\\). Added \\(2.5\\) itself to \\(960\\) instead of \\(2.5\\%\\) of \\(960\\). \\(2.5\\%\\) of \\(960\\) is \\(960 × 0.025 = 24\\), so \\(960 + 24 = 984\\).",
        "misconceptionId": "G7-PERCENT:d16-A"
      },
      {
        "text": "\\(984\\)",
        "correct": true,
        "feedback": "Correct. \\(960 × 0.025 = 24\\), so \\(960 + 24 = 984\\), or \\(960 × 1.025 = 984\\)."
      },
      {
        "text": "\\(1344\\)",
        "correct": false,
        "feedback": "Chose \\(1344\\). Divided \\(960\\) by \\(2.5\\) instead of finding \\(2.5\\%\\) of it: \\(960 ÷ 2.5 = 384\\), so \\(960 + 384 = 1344\\). \\(2.5\\%\\) is \\(0.025\\): \\(960 × 0.025 = 24\\) and \\(960 + 24 = 984\\).",
        "misconceptionId": "G7-PERCENT:d16-C"
      },
      {
        "text": "\\(1200\\)",
        "correct": false,
        "feedback": "Chose \\(1200\\). Wrote \\(2.5\\%\\) as \\(0.25\\), moving the decimal point one place too few, so \\(960 × 0.25 = 240\\) and \\(960 + 240 = 1200\\). \\(2.5\\%\\) is \\(0.025\\): \\(960 × 0.025 = 24\\) and \\(960 + 24 = 984\\).",
        "misconceptionId": "G7-PERCENT:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers percentage increase with a decimal percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d16-A",
        "description": "Chose \\(962.5\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(2.5\\) itself to \\(960\\) instead of \\(2.5\\%\\) of \\(960\\).",
        "remediation": "\\(2.5\\%\\) of \\(960\\) is \\(960 × 0.025 = 24\\), so \\(960 + 24 = 984\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d16-C",
        "description": "Chose \\(1344\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(960\\) by \\(2.5\\) instead of finding \\(2.5\\%\\) of it: \\(960 ÷ 2.5 = 384\\), so \\(960 + 384 = 1344\\).",
        "remediation": "\\(2.5\\%\\) is \\(0.025\\): \\(960 × 0.025 = 24\\) and \\(960 + 24 = 984\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d16-D",
        "description": "Chose \\(1200\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(2.5\\%\\) as \\(0.25\\), moving the decimal point one place too few, so \\(960 × 0.25 = 240\\) and \\(960 + 240 = 1200\\).",
        "remediation": "\\(2.5\\%\\) is \\(0.025\\): \\(960 × 0.025 = 24\\) and \\(960 + 24 = 984\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "tier": "H",
    "question": "Scale \\(1 : 500\\), path \\(6.4\\) cm. Which line is first wrong for the real length? Line \\(1\\): \\(6.4 × 500 = 3200\\) cm. Line \\(2\\): \\(3200 ÷ 1000 = 3.2\\) m. Line \\(3\\): The path is \\(3.2\\) m long.",
    "options": [
      {
        "text": "Line \\(2\\), where \\(3200 ÷ 1000 = 3.2\\) m",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right: \\(6.4 × 500 = 3200\\) cm. Line \\(2\\) divides by \\(1000\\), but \\(1\\) m is \\(100\\) cm, so \\(3200 ÷ 100 = 32\\) m."
      },
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Checked \\(6.4 × 500 = 3200\\) and \\(3200 ÷ 1000 = 3.2\\) as sums and found both true. The divisor is the fault, since centimetres to metres divides by \\(100\\): \\(3200 ÷ 100 = 32\\).",
        "misconceptionId": "G7-WRONGOP:d17-B"
      },
      {
        "text": "Line \\(1\\), where \\(6.4 × 500 = 3200\\) cm",
        "correct": false,
        "feedback": "Chose Line \\(1\\), where \\(6.4 × 500 = 3200\\) cm. Believed a scale of \\(1 : 500\\) means divide, so expected \\(6.4 ÷ 500\\) and rejected the multiplication. The map is smaller than the ground, so the real length is \\(6.4 × 500 = 3200\\) cm.",
        "misconceptionId": "G7-RATIO:d17-C"
      },
      {
        "text": "Line \\(3\\), where the path is \\(3.2\\) m long",
        "correct": false,
        "feedback": "Chose Line \\(3\\), where the path is \\(3.2\\) m long. Judged the last line by its size, as \\(3.2\\) m seemed short for a path drawn \\(6.4\\) cm long. That line only repeats Line \\(2\\); the fault is the unit change in Line \\(2\\), where \\(3200 ÷ 100 = 32\\) m.",
        "misconceptionId": "G7-DECALIGN:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a map-scale calculation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d17-B",
        "description": "Chose No line is wrong",
        "rootCause": "Wrong Operation Substituted — Checked \\(6.4 × 500 = 3200\\) and \\(3200 ÷ 1000 = 3.2\\) as sums and found both true.",
        "remediation": "The divisor is the fault, since centimetres to metres divides by \\(100\\): \\(3200 ÷ 100 = 32\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d17-C",
        "description": "Chose Line \\(1\\), where \\(6.4 × 500 = 3200\\) cm",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Believed a scale of \\(1 : 500\\) means divide, so expected \\(6.4 ÷ 500\\) and rejected the multiplication.",
        "remediation": "The map is smaller than the ground, so the real length is \\(6.4 × 500 = 3200\\) cm."
      },
      {
        "misconceptionId": "G7-DECALIGN:d17-D",
        "description": "Chose Line \\(3\\), where the path is \\(3.2\\) m long",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Judged the last line by its size, as \\(3.2\\) m seemed short for a path drawn \\(6.4\\) cm long.",
        "remediation": "That line only repeats Line \\(2\\); the fault is the unit change in Line \\(2\\), where \\(3200 ÷ 100 = 32\\) m."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "tier": "H",
    "question": "Cost ₹ \\(2000\\), marked up \\(80\\%\\), then sold at \\(30\\%\\) off the marked price. Profit percentage?",
    "options": [
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Subtracted the percentages: \\(80 − 30 = 50\\). The \\(30\\%\\) off is taken from the marked price \\(3600\\), not the cost: \\(3600 × 30 ÷ 100 = 1080\\), so the selling price is \\(3600 − 1080 = 2520\\), and the profit is \\(520 ÷ 2000 × 100 = 26\\).",
        "misconceptionId": "G7-PERCENT:d18-A"
      },
      {
        "text": "\\(31\\%\\)",
        "correct": false,
        "feedback": "Chose \\(31\\%\\). Subtracted \\(1080\\) from \\(3600\\) and forgot to reduce the hundreds after borrowing: \\(2620\\) instead of \\(2520\\), so \\(620 ÷ 2000 × 100 = 31\\). Correctly, \\(3600 − 1080 = 2520\\), the profit is \\(520\\), and \\(520 ÷ 2000 × 100 = 26\\).",
        "misconceptionId": "G7-BORROW:d18-B"
      },
      {
        "text": "\\(26\\%\\)",
        "correct": true,
        "feedback": "Correct. The marked price is \\(2000 × 180 ÷ 100 = 3600\\); the discount is \\(3600 × 30 ÷ 100 = 1080\\), so the selling price is \\(3600 − 1080 = 2520\\), and the profit is \\(520 ÷ 2000 × 100 = 26\\)."
      },
      {
        "text": "\\(110\\%\\)",
        "correct": false,
        "feedback": "Chose \\(110\\%\\). Added the percentages: \\(80 + 30 = 110\\). The discount lowers the marked price: \\(3600 − 1080 = 2520\\), and the profit is \\(520 ÷ 2000 × 100 = 26\\).",
        "misconceptionId": "G7-PERCENT:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d18-A",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentages: \\(80 − 30 = 50\\).",
        "remediation": "The \\(30\\%\\) off is taken from the marked price \\(3600\\), not the cost: \\(3600 × 30 ÷ 100 = 1080\\), so the selling price is \\(3600 − 1080 = 2520\\), and the profit is \\(520 ÷ 2000 × 100 = 26\\)."
      },
      {
        "misconceptionId": "G7-BORROW:d18-B",
        "description": "Chose \\(31\\%\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(1080\\) from \\(3600\\) and forgot to reduce the hundreds after borrowing: \\(2620\\) instead of \\(2520\\), so \\(620 ÷ 2000 × 100 = 31\\).",
        "remediation": "Correctly, \\(3600 − 1080 = 2520\\), the profit is \\(520\\), and \\(520 ÷ 2000 × 100 = 26\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d18-D",
        "description": "Chose \\(110\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the percentages: \\(80 + 30 = 110\\).",
        "remediation": "The discount lowers the marked price: \\(3600 − 1080 = 2520\\), and the profit is \\(520 ÷ 2000 × 100 = 26\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "tier": "H",
    "question": "Rohan, Sana, Tia share stickers \\(2 : 5 : 6\\). Tia has \\(48\\) more than Rohan, then gives him \\(7\\). How many has Rohan now?",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Worked out Rohan's share as \\(24\\), then took \\(7\\) away, \\(24 − 7 = 17\\), as if Rohan were the giver; he receives the stickers, so \\(24 + 7 = 31\\).",
        "misconceptionId": "G7-RATIOPARTS:d19-A"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Divided \\(48\\) by \\(6\\), Tia's term, \\(48 ÷ 6 = 8\\), instead of by the gap \\(6 − 2 = 4\\); then \\(2 × 8 = 16\\) and \\(16 + 7 = 23\\), but \\(48 ÷ 4 = 12\\), \\(2 × 12 = 24\\) and \\(24 + 7 = 31\\).",
        "misconceptionId": "G7-WRONGOP:d19-B"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Found Rohan's share, \\(48 ÷ 4 = 12\\) for one part and \\(2 × 12 = 24\\), but left out the \\(7\\) stickers Tia gives him; \\(24 + 7 = 31\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. \\(6 − 2 = 4\\) parts are \\(48\\), so one part is \\(48 ÷ 4 = 12\\) and Rohan's share is \\(2 × 12 = 24\\); after Tia gives \\(7\\), \\(24 + 7 = 31\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding a share from the difference of two shares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:d19-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Worked out Rohan's share as \\(24\\), then took \\(7\\) away, \\(24 − 7 = 17\\), as if Rohan were the giver; he receives the stickers, so \\(24 + 7 = 31\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-WRONGOP:d19-B",
        "description": "Chose \\(23\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(48\\) by \\(6\\), Tia's term, \\(48 ÷ 6 = 8\\), instead of by the gap \\(6 − 2 = 4\\); then \\(2 × 8 = 16\\) and \\(16 + 7 = 23\\), but \\(48 ÷ 4 = 12\\), \\(2 × 12 = 24\\) and \\(24 + 7 = 31\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Rohan's share, \\(48 ÷ 4 = 12\\) for one part and \\(2 × 12 = 24\\), but left out the \\(7\\) stickers Tia gives him; \\(24 + 7 = 31\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "tier": "H",
    "question": "Bag one rose \\(10\\%\\) to ₹ \\(880\\). Bag two fell \\(20\\%\\) to ₹ \\(880\\). Bag two first cost what percentage more than bag one?",
    "options": [
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Subtracted the percentages, \\(20 − 10 = 10\\), without working back to the original prices. The originals are \\(880 ÷ 1.1 = 800\\) and \\(880 ÷ 0.8 = 1100\\), and \\(300 ÷ 800 = 0.375\\), which is \\(37.5\\%\\).",
        "misconceptionId": "G7-PERCENT:d20-A"
      },
      {
        "text": "\\(37.5\\%\\)",
        "correct": true,
        "feedback": "Correct. Bag one: \\(880 ÷ 1.1 = 800\\). Bag two: \\(880 ÷ 0.8 = 1100\\). The difference is \\(1100 − 800 = 300\\), and \\(300 ÷ 800 = 0.375\\), which is \\(37.5\\%\\)."
      },
      {
        "text": "\\(32\\%\\)",
        "correct": false,
        "feedback": "Chose \\(32\\%\\). Undid the \\(20\\%\\) fall by adding \\(20\\%\\): \\(880 × 1.2 = 1056\\), so took bag two as \\(1056\\) against \\(800\\), and \\(1056 − 800 = 256\\) with \\(256 ÷ 800 = 0.32\\). A fall is undone by dividing by \\(0.8\\): \\(880 ÷ 0.8 = 1100\\).",
        "misconceptionId": "G7-PERCENT:d20-C"
      },
      {
        "text": "\\(27.3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(27.3\\%\\). Divided the difference by the larger original, \\(300 ÷ 1100 × 100\\) is about \\(27.3\\%\\), instead of by bag one's \\(800\\). The originals are \\(880 ÷ 1.1 = 800\\) and \\(880 ÷ 0.8 = 1100\\), and \\(300 ÷ 800 = 0.375\\), which is \\(37.5\\%\\).",
        "misconceptionId": "G7-PERCENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers a reverse percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d20-A",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentages, \\(20 − 10 = 10\\), without working back to the original prices.",
        "remediation": "The originals are \\(880 ÷ 1.1 = 800\\) and \\(880 ÷ 0.8 = 1100\\), and \\(300 ÷ 800 = 0.375\\), which is \\(37.5\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-C",
        "description": "Chose \\(32\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Undid the \\(20\\%\\) fall by adding \\(20\\%\\): \\(880 × 1.2 = 1056\\), so took bag two as \\(1056\\) against \\(800\\), and \\(1056 − 800 = 256\\) with \\(256 ÷ 800 = 0.32\\).",
        "remediation": "A fall is undone by dividing by \\(0.8\\): \\(880 ÷ 0.8 = 1100\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-D",
        "description": "Chose \\(27.3\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the difference by the larger original, \\(300 ÷ 1100 × 100\\) is about \\(27.3\\%\\), instead of by bag one's \\(800\\).",
        "remediation": "The originals are \\(880 ÷ 1.1 = 800\\) and \\(880 ÷ 0.8 = 1100\\), and \\(300 ÷ 800 = 0.375\\), which is \\(37.5\\%\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A \\(1 : 25\\) model of a \\(3.6\\) m car. Which line is first wrong? Line \\(1\\): \\(3.6\\) \\(m = 36\\) cm. Line \\(2\\): \\(36 ÷ 25 = 1.44\\) cm. Line \\(3\\): The model is \\(1.44\\) cm long.",
    "options": [
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Checked \\(36 ÷ 25 = 1.44\\) as a sum and found it true. The first line is the fault, though: \\(1\\) m is \\(100\\) cm, so \\(3.6\\) \\(m = 360\\) cm, not \\(36\\) cm.",
        "misconceptionId": "G7-UNITCONV:r1-A"
      },
      {
        "text": "Line \\(3\\), where the model is \\(1.44\\) cm long",
        "correct": false,
        "feedback": "Chose Line \\(3\\), where the model is \\(1.44\\) cm long. Blamed the unit in the last line because the car was given in metres. The last line only repeats Line \\(2\\), and cm is the right unit; the fault is the \\(36\\) cm in Line \\(1\\), since \\(3.6\\) \\(m = 360\\) cm.",
        "misconceptionId": "G7-UNITCONV:r1-B"
      },
      {
        "text": "Line \\(1\\), where \\(3.6\\) \\(m = 36\\) cm",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) changes metres to centimetres with the wrong factor: \\(1\\) m is \\(100\\) cm, so \\(3.6\\) \\(m = 360\\) cm, not \\(36\\) cm, and the model is \\(360 ÷ 25 = 14.4\\) cm."
      },
      {
        "text": "Line \\(2\\), where \\(36 ÷ 25 = 1.44\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\), where \\(36 ÷ 25 = 1.44\\). Expected a model scale to multiply, so blamed \\(36 ÷ 25\\) and wanted \\(36 × 25\\). A model is smaller than the car, so dividing is right: \\(360 ÷ 25 = 14.4\\).",
        "misconceptionId": "G7-RATIO:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a scale calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:r1-A",
        "description": "Chose No line is wrong",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Checked \\(36 ÷ 25 = 1.44\\) as a sum and found it true.",
        "remediation": "The first line is the fault, though: \\(1\\) m is \\(100\\) cm, so \\(3.6\\) \\(m = 360\\) cm, not \\(36\\) cm."
      },
      {
        "misconceptionId": "G7-UNITCONV:r1-B",
        "description": "Chose Line \\(3\\), where the model is \\(1.44\\) cm long",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Blamed the unit in the last line because the car was given in metres.",
        "remediation": "The last line only repeats Line \\(2\\), and cm is the right unit; the fault is the \\(36\\) cm in Line \\(1\\), since \\(3.6\\) \\(m = 360\\) cm."
      },
      {
        "misconceptionId": "G7-RATIO:r1-D",
        "description": "Chose Line \\(2\\), where \\(36 ÷ 25 = 1.44\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Expected a model scale to multiply, so blamed \\(36 ÷ 25\\) and wanted \\(36 × 25\\).",
        "remediation": "A model is smaller than the car, so dividing is right: \\(360 ÷ 25 = 14.4\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A bag costing ₹ \\(2500\\) is priced \\(60\\%\\) above cost, then \\(5\\%\\) off. Profit percentage?",
    "options": [
      {
        "text": "\\(32.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(32.5\\%\\). Divided the profit by the marked price instead of the cost: \\(1300 ÷ 4000 × 100 = 32.5\\). The profit is a percentage of the cost price: \\(1300 ÷ 2500 × 100 = 52\\).",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). Subtracted the percentages: \\(60 − 5 = 55\\). The \\(5\\%\\) off is of the marked price \\(4000\\), so the selling price is \\(3800\\), the profit is \\(1300\\), and \\(1300 ÷ 2500 × 100 = 52\\).",
        "misconceptionId": "G7-PERCENT:r2-B"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(8\\%\\). Gave the discount as a percentage of the cost: \\(200 ÷ 2500 × 100 = 8\\). The profit is the selling price less the cost, \\(3800 − 2500 = 1300\\), and \\(1300 ÷ 2500 × 100 = 52\\).",
        "misconceptionId": "G7-PERCENT:r2-C"
      },
      {
        "text": "\\(52\\%\\)",
        "correct": true,
        "feedback": "Correct. The marked price is \\(2500 × 160 ÷ 100 = 4000\\); the discount is \\(4000 × 5 ÷ 100 = 200\\), so the selling price is \\(4000 − 200 = 3800\\), the profit is \\(3800 − 2500 = 1300\\), and \\(1300 ÷ 2500 × 100 = 52\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a profit percentage after a mark-up and a discount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose \\(32.5\\%\\)",
        "rootCause": "Wrong Operation Substituted — Divided the profit by the marked price instead of the cost: \\(1300 ÷ 4000 × 100 = 32.5\\).",
        "remediation": "The profit is a percentage of the cost price: \\(1300 ÷ 2500 × 100 = 52\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-B",
        "description": "Chose \\(55\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentages: \\(60 − 5 = 55\\).",
        "remediation": "The \\(5\\%\\) off is of the marked price \\(4000\\), so the selling price is \\(3800\\), the profit is \\(1300\\), and \\(1300 ÷ 2500 × 100 = 52\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-C",
        "description": "Chose \\(8\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the discount as a percentage of the cost: \\(200 ÷ 2500 × 100 = 8\\).",
        "remediation": "The profit is the selling price less the cost, \\(3800 − 2500 = 1300\\), and \\(1300 ÷ 2500 × 100 = 52\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Anil, Bela, Cyrus share money \\(3 : 4 : 7\\). Cyrus has ₹ \\(36\\) more than Anil, then pays him ₹ \\(6\\). How much has Anil now?",
    "options": [
      {
        "text": "₹ \\(33\\)",
        "correct": true,
        "feedback": "Correct. \\(7 − 3 = 4\\) parts are \\(36\\), so one part is \\(36 ÷ 4 = 9\\) and Anil's share is \\(3 × 9 = 27\\); after Cyrus pays ₹ \\(6\\), \\(27 + 6 = 33\\)."
      },
      {
        "text": "₹ \\(27\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\). Stopped at Anil's share before the payment, \\(3 × 9 = 27\\), so the ₹ \\(6\\) never reached him; with it, \\(27 + 6 = 33\\).",
        "misconceptionId": "G7-RATIOPARTS:r3-B"
      },
      {
        "text": "₹ \\(114\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(114\\). Used the gap \\(4 − 3 = 1\\) instead of \\(7 − 3 = 4\\), so \\(36 ÷ 1 = 36\\) for one part; \\(3 × 36 = 108\\) and \\(108 + 6 = 114\\), but \\(36 ÷ 4 = 9\\), \\(3 × 9 = 27\\) and \\(27 + 6 = 33\\).",
        "misconceptionId": "G7-WRONGOP:r3-C"
      },
      {
        "text": "₹ \\(57\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(57\\). Found Cyrus's share, \\(7 × 9 = 63\\), and took off the ₹ \\(6\\) he pays, \\(63 − 6 = 57\\); the question asks for Anil, whose share is \\(3 × 9 = 27\\) plus ₹ \\(6\\), which is \\(33\\).",
        "misconceptionId": "G7-WRONGQ:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a share after a transfer, from a difference of shares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r3-B",
        "description": "Chose ₹ \\(27\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Stopped at Anil's share before the payment, \\(3 × 9 = 27\\), so the ₹ \\(6\\) never reached him; with it, \\(27 + 6 = 33\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-WRONGOP:r3-C",
        "description": "Chose ₹ \\(114\\)",
        "rootCause": "Wrong Operation Substituted — Used the gap \\(4 − 3 = 1\\) instead of \\(7 − 3 = 4\\), so \\(36 ÷ 1 = 36\\) for one part; \\(3 × 36 = 108\\) and \\(108 + 6 = 114\\), but \\(36 ÷ 4 = 9\\), \\(3 × 9 = 27\\) and \\(27 + 6 = 33\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGQ:r3-D",
        "description": "Chose ₹ \\(57\\)",
        "rootCause": "Wrong Value Reported — Found Cyrus's share, \\(7 × 9 = 63\\), and took off the ₹ \\(6\\) he pays, \\(63 − 6 = 57\\); the question asks for Anil, whose share is \\(3 × 9 = 27\\) plus ₹ \\(6\\), which is \\(33\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Jars \\(3 : 4 : 7\\); fullest exceeds emptiest by \\(12\\) ml. Which step is first wrong? Step 1: \\(7 − 3 = 4\\) parts are \\(12\\) ml. Step 2: \\(12 ÷ 4 = 3\\) ml for one part. Step 3: \\(3 + 4 + 7 = 14\\) parts in all. Step 4: The total is \\(12 + 14 = 26\\) ml.",
    "options": [
      {
        "text": "Step 1: \\(7 − 3 = 4\\) parts are \\(12\\) ml",
        "correct": false,
        "feedback": "Chose Step 1: \\(7 − 3 = 4\\) parts are \\(12\\) ml. Questioned the gap used; the fullest jar is \\(7\\) and the emptiest is \\(3\\), so \\(7 − 3 = 4\\) is the right gap and Step 1 is correct.",
        "misconceptionId": "G7-STEP:r4-A"
      },
      {
        "text": "Step 4: The total is \\(12 + 14 = 26\\) ml",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) to \\(3\\) are right: one part is \\(3\\) ml and there are \\(14\\) parts. Step 4 adds the \\(12\\) ml gap to the \\(14\\) parts, \\(12 + 14 = 26\\), which mixes ml with a count; the total is \\(14 × 3 = 42\\) ml."
      },
      {
        "text": "Step 3: \\(3 + 4 + 7 = 14\\) parts in all",
        "correct": false,
        "feedback": "Chose Step 3: \\(3 + 4 + 7 = 14\\) parts in all. Re-added the terms and doubted the sum; \\(3 + 4 + 7 = 14\\) is right, so Step 3 stands.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "Step 2: \\(12 ÷ 4 = 3\\) ml for one part",
        "correct": false,
        "feedback": "Chose Step 2: \\(12 ÷ 4 = 3\\) ml for one part. Checked \\(4 × 3 = 12\\) and still doubted the division; \\(12 ÷ 4 = 3\\) is right, so Step 2 stands.",
        "misconceptionId": "G7-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in sharing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-A",
        "description": "Chose Step 1: \\(7 − 3 = 4\\) parts are \\(12\\) ml",
        "rootCause": "Error Location Misidentified — Questioned the gap used; the fullest jar is \\(7\\) and the emptiest is \\(3\\), so \\(7 − 3 = 4\\) is the right gap and Step 1 is correct.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: \\(3 + 4 + 7 = 14\\) parts in all",
        "rootCause": "Error Location Misidentified — Re-added the terms and doubted the sum; \\(3 + 4 + 7 = 14\\) is right, so Step 3 stands.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r4-D",
        "description": "Chose Step 2: \\(12 ÷ 4 = 3\\) ml for one part",
        "rootCause": "Error Location Misidentified — Checked \\(4 × 3 = 12\\) and still doubted the division; \\(12 ÷ 4 = 3\\) is right, so Step 2 stands.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "\\(640\\) fish: the number falls by \\(40\\%\\), then rises by \\(50\\%\\). How many now?",
    "options": [
      {
        "text": "\\(704\\)",
        "correct": false,
        "feedback": "Chose \\(704\\). Took the \\(50\\%\\) rise from the original \\(640\\) instead of from the reduced number: \\(384 + 320 = 704\\). The rise is of what is left, \\(384\\): \\(384 × 0.5 = 192\\), so \\(384 + 192 = 576\\).",
        "misconceptionId": "G7-PERCENT:r5-A"
      },
      {
        "text": "\\(960\\)",
        "correct": false,
        "feedback": "Chose \\(960\\). Multiplied \\(640\\) by \\(1.5\\) for the rise and ignored the fall: \\(640 × 1.5 = 960\\). The fall comes first: \\(640 × 0.6 = 384\\), then \\(384 × 1.5 = 576\\).",
        "misconceptionId": "G7-INCOMPLETE:r5-B"
      },
      {
        "text": "\\(384\\)",
        "correct": false,
        "feedback": "Chose \\(384\\). Took \\(40\\%\\) off, \\(640 × 0.6 = 384\\), and stopped before the rise. The rise follows: \\(384 × 1.5 = 576\\).",
        "misconceptionId": "G7-PERCENT:r5-C"
      },
      {
        "text": "\\(576\\)",
        "correct": true,
        "feedback": "Correct. The fall gives \\(640 × 0.6 = 384\\) and the rise gives \\(384 × 1.5 = 576\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fall followed by a rise.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r5-A",
        "description": "Chose \\(704\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(50\\%\\) rise from the original \\(640\\) instead of from the reduced number: \\(384 + 320 = 704\\).",
        "remediation": "The rise is of what is left, \\(384\\): \\(384 × 0.5 = 192\\), so \\(384 + 192 = 576\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r5-B",
        "description": "Chose \\(960\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(640\\) by \\(1.5\\) for the rise and ignored the fall: \\(640 × 1.5 = 960\\).",
        "remediation": "The fall comes first: \\(640 × 0.6 = 384\\), then \\(384 × 1.5 = 576\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r5-C",
        "description": "Chose \\(384\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(40\\%\\) off, \\(640 × 0.6 = 384\\), and stopped before the rise.",
        "remediation": "The rise follows: \\(384 × 1.5 = 576\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "After a \\(20\\%\\) loss a radio sells for ₹ \\(2800\\). What did it cost?",
    "options": [
      {
        "text": "₹ \\(4200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4200\\). Scaled \\(80\\) parts up to \\(120\\) instead of \\(100\\): \\(2800 ÷ 80 × 120 = 4200\\). The cost is \\(100\\) parts: \\(2800 ÷ 80 × 100 = 3500\\).",
        "misconceptionId": "G7-RATIO:r6-A"
      },
      {
        "text": "₹ \\(3500\\)",
        "correct": true,
        "feedback": "Correct. A \\(20\\%\\) loss leaves \\(80\\%\\) of the cost: \\(2800 ÷ 80 = 35\\) for \\(1\\%\\), and \\(35 × 100 = 3500\\)."
      },
      {
        "text": "₹ \\(3360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3360\\). Added \\(20\\%\\) of the selling price: \\(2800 × 20 ÷ 100 = 560\\), and \\(2800 + 560 = 3360\\). The \\(20\\%\\) is of the cost, so \\(2800\\) is \\(80\\%\\) of it: \\(2800 ÷ 80 × 100 = 3500\\).",
        "misconceptionId": "G7-PERCENT:r6-C"
      },
      {
        "text": "₹ \\(3920\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3920\\). Added the \\(20\\%\\) loss twice: \\(2800 + 560 + 560 = 3920\\). The cost is one amount with \\(20\\%\\) off it giving \\(2800\\): \\(2800 ÷ 80 × 100 = 3500\\).",
        "misconceptionId": "G7-PERCENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the cost price from the selling price and a loss percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r6-A",
        "description": "Chose ₹ \\(4200\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled \\(80\\) parts up to \\(120\\) instead of \\(100\\): \\(2800 ÷ 80 × 120 = 4200\\).",
        "remediation": "The cost is \\(100\\) parts: \\(2800 ÷ 80 × 100 = 3500\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-C",
        "description": "Chose ₹ \\(3360\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\%\\) of the selling price: \\(2800 × 20 ÷ 100 = 560\\), and \\(2800 + 560 = 3360\\).",
        "remediation": "The \\(20\\%\\) is of the cost, so \\(2800\\) is \\(80\\%\\) of it: \\(2800 ÷ 80 × 100 = 3500\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-D",
        "description": "Chose ₹ \\(3920\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the \\(20\\%\\) loss twice: \\(2800 + 560 + 560 = 3920\\).",
        "remediation": "The cost is one amount with \\(20\\%\\) off it giving \\(2800\\): \\(2800 ÷ 80 × 100 = 3500\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "₹ \\(273\\) is split three ways; shares ₹ \\(63\\); ₹ \\(84\\); the rest. Ratio in lowest terms?",
    "options": [
      {
        "text": "\\(3 : 4 : 6\\)",
        "correct": true,
        "feedback": "Correct. The rest is \\(273 − 63 − 84 = 126\\), and \\(21\\) divides all three: \\(63 ÷ 21 = 3\\), \\(84 ÷ 21 = 4\\), \\(126 ÷ 21 = 6\\)."
      },
      {
        "text": "\\(3 : 4 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 4 : 1\\). Took the rest as the gap between the two named shares, \\(84 − 63 = 21\\), so with \\(63 ÷ 21 = 3\\) and \\(84 ÷ 21 = 4\\) the third came out \\(21 ÷ 21 = 1\\); but the rest is what remains of the total, \\(273 − 63 − 84 = 126\\), and \\(126 ÷ 21 = 6\\).",
        "misconceptionId": "G7-RATIOPARTS:r7-B"
      },
      {
        "text": "\\(21 : 28 : 42\\)",
        "correct": false,
        "feedback": "Chose \\(21 : 28 : 42\\). Found the rest, \\(273 − 63 − 84 = 126\\), and divided each share by \\(3\\) only, \\(63 ÷ 3 = 21\\), \\(84 ÷ 3 = 28\\) and \\(126 ÷ 3 = 42\\); these still share the factor \\(7\\), and dividing by \\(21\\) gives \\(3 : 4 : 6\\).",
        "misconceptionId": "G7-RATIO:r7-C"
      },
      {
        "text": "\\(3 : 4 : 10\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 4 : 10\\). Left the second share inside the rest, \\(273 − 63 = 210\\), so the rest looked like \\(210 ÷ 21 = 10\\) beside \\(63 ÷ 21 = 3\\) and \\(84 ÷ 21 = 4\\); the rest is what is left after both named shares, \\(273 − 63 − 84 = 126\\), and \\(126 ÷ 21 = 6\\).",
        "misconceptionId": "G7-RATIOPARTS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a ratio from shares with one share missing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r7-B",
        "description": "Chose \\(3 : 4 : 1\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the rest as the gap between the two named shares, \\(84 − 63 = 21\\), so with \\(63 ÷ 21 = 3\\) and \\(84 ÷ 21 = 4\\) the third came out \\(21 ÷ 21 = 1\\); but the rest is what remains of the total, \\(273 − 63 − 84 = 126\\), and \\(126 ÷ 21 = 6\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIO:r7-C",
        "description": "Chose \\(21 : 28 : 42\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found the rest, \\(273 − 63 − 84 = 126\\), and divided each share by \\(3\\) only, \\(63 ÷ 3 = 21\\), \\(84 ÷ 3 = 28\\) and \\(126 ÷ 3 = 42\\); these still share the factor \\(7\\), and dividing by \\(21\\) gives \\(3 : 4 : 6\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r7-D",
        "description": "Chose \\(3 : 4 : 10\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Left the second share inside the rest, \\(273 − 63 = 210\\), so the rest looked like \\(210 ÷ 21 = 10\\) beside \\(63 ÷ 21 = 3\\) and \\(84 ÷ 21 = 4\\); the rest is what is left after both named shares, \\(273 − 63 − 84 = 126\\), and \\(126 ÷ 21 = 6\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Which step is first wrong? A \\(35\\%\\) fall leaves \\(520\\) g. Find the original: Step 1: The new mass is \\(65\\%\\) of the original. Step 2: \\(1\\%\\) of the original is \\(520 ÷ 65 = 8\\). Step 3: The original is \\(8 × 35 = 280\\). Step 4: So the original mass was \\(280\\) g.",
    "options": [
      {
        "text": "Step 1: The new mass is \\(65\\%\\) of the original",
        "correct": false,
        "feedback": "Chose Step 1: The new mass is \\(65\\%\\) of the original. Doubted calling the new mass \\(65\\%\\). A \\(35\\%\\) fall leaves \\(100\\% − 35\\% = 65\\%\\) of the original, so Step 1 is right.",
        "misconceptionId": "G7-PERCENT:r8-A"
      },
      {
        "text": "Step 4: So the original mass was \\(280\\) g",
        "correct": false,
        "feedback": "Chose Step 4: So the original mass was \\(280\\) g. Judged the conclusion because \\(280\\) g is less than \\(520\\) g and blamed it. It follows from Step 3; the error began there, where \\(8 × 35\\) was used instead of \\(8 × 100 = 800\\).",
        "misconceptionId": "G7-STEP:r8-B"
      },
      {
        "text": "Step 3: The original is \\(8 × 35 = 280\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right: \\(520\\) g is \\(65\\%\\) and \\(1\\%\\) is \\(8\\) g. Step 3 multiplies by \\(35\\), but the original is \\(100\\%\\), so \\(8 × 100 = 800\\); \\(280\\) g is also less than the \\(520\\) g left, which cannot be the original after a fall."
      },
      {
        "text": "Step 2: \\(1\\%\\) of the original is \\(520 ÷ 65 = 8\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(1\\%\\) of the original is \\(520 ÷ 65 = 8\\). Re-did the division: \\(65 × 8 = 520\\), so \\(520 ÷ 65 = 8\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a reverse percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r8-A",
        "description": "Chose Step 1: The new mass is \\(65\\%\\) of the original",
        "rootCause": "Percentage Read as a Plain Number — Doubted calling the new mass \\(65\\%\\).",
        "remediation": "A \\(35\\%\\) fall leaves \\(100\\% − 35\\% = 65\\%\\) of the original, so Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:r8-B",
        "description": "Chose Step 4: So the original mass was \\(280\\) g",
        "rootCause": "Error Location Misidentified — Judged the conclusion because \\(280\\) g is less than \\(520\\) g and blamed it.",
        "remediation": "It follows from Step 3; the error began there, where \\(8 × 35\\) was used instead of \\(8 × 100 = 800\\)."
      },
      {
        "misconceptionId": "G7-STEP:r8-D",
        "description": "Chose Step 2: \\(1\\%\\) of the original is \\(520 ÷ 65 = 8\\)",
        "rootCause": "Error Location Misidentified — Re-did the division: \\(65 × 8 = 520\\), so \\(520 ÷ 65 = 8\\) and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Rope \\(3\\) m, ribbon \\(60\\) cm; ribbon to string \\(4 : 7\\). Rope to string?",
    "options": [
      {
        "text": "\\(2 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(2 : 7\\). Took \\(1\\) m as \\(10\\) cm, so \\(3\\) m became \\(30\\) cm and rope to ribbon was \\(30 : 60 = 1 : 2\\); scaled by \\(2\\) to make the ribbon \\(4\\) \\((1 × 2 = 2)\\), giving \\(2 : 7\\); but \\(1\\) \\(m = 100\\) cm, so \\(3\\) \\(m = 300\\) cm.",
        "misconceptionId": "G7-RATIO:r9-A"
      },
      {
        "text": "\\(20 : 7\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) \\(m = 300\\) cm, so rope to ribbon is \\(300 : 60 = 5 : 1\\); scale it by \\(4\\) (\\(5 × 4 = 20\\) and \\(1 × 4 = 4\\)) so the ribbon matches \\(4 : 7\\), giving rope to string \\(20 : 7\\)."
      },
      {
        "text": "\\(7 : 20\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 20\\). Linked the ratios correctly but wrote string first; the question names the rope first, so the answer is \\(20 : 7\\).",
        "misconceptionId": "G7-RATIO:r9-C"
      },
      {
        "text": "\\(5 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 7\\). Converted correctly to \\(300 : 60 = 5 : 1\\) but then took the outer numbers \\(5\\) and \\(7\\); ribbon is \\(1\\) in the first ratio and \\(4\\) in the second, so scale \\(5 : 1\\) by \\(4\\) to \\(20 : 4\\) before linking.",
        "misconceptionId": "G7-RATIO:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for chaining two ratios after a unit conversion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r9-A",
        "description": "Chose \\(2 : 7\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(1\\) m as \\(10\\) cm, so \\(3\\) m became \\(30\\) cm and rope to ribbon was \\(30 : 60 = 1 : 2\\); scaled by \\(2\\) to make the ribbon \\(4\\) \\((1 × 2 = 2)\\), giving \\(2 : 7\\); but \\(1\\) \\(m = 100\\) cm, so \\(3\\) \\(m = 300\\) cm.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:r9-C",
        "description": "Chose \\(7 : 20\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Linked the ratios correctly but wrote string first; the question names the rope first, so the answer is \\(20 : 7\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:r9-D",
        "description": "Chose \\(5 : 7\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted correctly to \\(300 : 60 = 5 : 1\\) but then took the outer numbers \\(5\\) and \\(7\\); ribbon is \\(1\\) in the first ratio and \\(4\\) in the second, so scale \\(5 : 1\\) by \\(4\\) to \\(20 : 4\\) before linking.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Which step is first wrong? Find \\(0.5\\%\\) of \\(6000\\). Step 1: \\(0.5\\%\\) means \\(0.5\\) out of \\(10\\). Step 2: \\(0.5 ÷ 10 = 0.05\\). Step 3: \\(6000 × 0.05 = 300\\). Step 4: So \\(0.5\\%\\) of \\(6000\\) is \\(300\\).",
    "options": [
      {
        "text": "Step 2: \\(0.5 ÷ 10 = 0.05\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(0.5 ÷ 10 = 0.05\\). Multiplied \\(0.05\\) back by \\(10\\) to test the division, and \\(0.05 × 10 = 0.5\\), so Step 2 is right for the number it was given.",
        "misconceptionId": "G7-STEP:r10-A"
      },
      {
        "text": "Step 3: \\(6000 × 0.05 = 300\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(6000 × 0.05 = 300\\). Worked \\(6000 × 0.05\\) again and got \\(300\\) each time, so the product is right. The \\(0.05\\) it uses is the problem, and that comes from Step 1.",
        "misconceptionId": "G7-WORKBACK:r10-B"
      },
      {
        "text": "Step 1: \\(0.5\\%\\) means \\(0.5\\) out of \\(10\\)",
        "correct": true,
        "feedback": "Correct. A percentage is out of \\(100\\), not \\(10\\), so \\(0.5\\% = 0.5 ÷ 100 = 0.005\\). Then \\(6000 × 0.005 = 30\\)."
      },
      {
        "text": "Step 4: So \\(0.5\\%\\) of \\(6000\\) is \\(300\\)",
        "correct": false,
        "feedback": "Chose Step 4: So \\(0.5\\%\\) of \\(6000\\) is \\(300\\). Blamed the last line because \\(300\\) looks large for such a small percentage. Step 4 only repeats Step 3; the slip is earlier, in Step 1.",
        "misconceptionId": "G7-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a percentage calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r10-A",
        "description": "Chose Step 2: \\(0.5 ÷ 10 = 0.05\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(0.05\\) back by \\(10\\) to test the division, and \\(0.05 × 10 = 0.5\\), so Step 2 is right for the number it was given.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-WORKBACK:r10-B",
        "description": "Chose Step 3: \\(6000 × 0.05 = 300\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked \\(6000 × 0.05\\) again and got \\(300\\) each time, so the product is right.",
        "remediation": "The \\(0.05\\) it uses is the problem, and that comes from Step 1."
      },
      {
        "misconceptionId": "G7-PERCENT:r10-D",
        "description": "Chose Step 4: So \\(0.5\\%\\) of \\(6000\\) is \\(300\\)",
        "rootCause": "Percentage Read as a Plain Number — Blamed the last line because \\(300\\) looks large for such a small percentage.",
        "remediation": "Step 4 only repeats Step 3; the slip is earlier, in Step 1."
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
  title: "Ratio, Proportion and Percentages — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 25-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every ratio, proportion and percentages cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 25 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
