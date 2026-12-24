// Percentages, Ratio and Proportion — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-percentages-ratio-proportion-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch6PercentagesRatioProportionL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-6-percentages-ratio-proportion";
const CHAPTER_NAME = "Percentages, Ratio and Proportion";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Percent: meaning and equivalence",
  "C2": "Percentages of quantities and shapes",
  "C3": "Ratio: meaning, simplifying and comparing",
  "C4": "Dividing in a given ratio",
  "C5": "Proportion and the unitary method",
  "C6": "Mixed and multi-step percentage, ratio and proportion problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "tier": "H",
    "question": "Tanks: P \\(0.4\\) full, Q \\(\\frac{3}{5}\\) full, R \\(65\\%\\) empty. Least full is how full?",
    "options": [
      {
        "text": "\\(35\\%\\) of the tank",
        "correct": true,
        "feedback": "Correct. P = \\(0.4 = 40\\%\\), Q = \\(\\frac{3}{5} = 60\\%\\) and R = \\(100\\% − 65\\% = 35\\%\\) full. The least full is \\(35\\%\\)."
      },
      {
        "text": "\\(65\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(65\\%\\) of the tank. Gave R's empty percentage as how full it is. R is \\(100\\% − 65\\% = 35\\%\\) full.",
        "misconceptionId": "G6-PERCENT:w1-B"
      },
      {
        "text": "\\(40\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(40\\%\\) of the tank. Took \\(65\\%\\) empty as \\(65\\%\\) full, so P at \\(0.4 = 40\\%\\) looked least. R is \\(100\\% − 65\\% = 35\\%\\) full, which is less.",
        "misconceptionId": "G6-PERCENT:w1-C"
      },
      {
        "text": "\\(60\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(60\\%\\) of the tank. Picked the fullest tank, Q at \\(\\frac{3}{5} = 60\\%\\), not the least full. The least full is R at \\(35\\%\\).",
        "misconceptionId": "G6-PERCENT:w1-D"
      }
    ],
    "retryHint": "Change each tank into how full it is, as a percentage, before comparing.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w1-B",
        "description": "Chose \\(65\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Gave R's empty percentage as how full it is.",
        "remediation": "R is \\(100\\% − 65\\% = 35\\%\\) full."
      },
      {
        "misconceptionId": "G6-PERCENT:w1-C",
        "description": "Chose \\(40\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Took \\(65\\%\\) empty as \\(65\\%\\) full, so P at \\(0.4 = 40\\%\\) looked least.",
        "remediation": "R is \\(100\\% − 65\\% = 35\\%\\) full, which is less."
      },
      {
        "misconceptionId": "G6-PERCENT:w1-D",
        "description": "Chose \\(60\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Picked the fullest tank, Q at \\(\\frac{3}{5} = 60\\%\\), not the least full.",
        "remediation": "The least full is R at \\(35\\%\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "H",
    "question": "Share \\(540\\) paise in the ratio \\(2 : 7\\). How many rupees is the larger share?",
    "options": [
      {
        "text": "₹\\(42\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(42\\) (larger share). Turned \\(420\\) paise into rupees by dividing by \\(10\\): \\(420 ÷ 10 = 42\\). A rupee is \\(100\\) paise: \\(420 ÷ 100 = 4.20\\).",
        "misconceptionId": "G6-UNITCONV:w2-A"
      },
      {
        "text": "₹\\(4.20\\) (larger share)",
        "correct": true,
        "feedback": "Correct. A part is \\(540 ÷ 9 = 60\\) paise, the larger share is \\(60 × 7 = 420\\) paise, and \\(420\\) paise is ₹\\(4.20\\)."
      },
      {
        "text": "₹\\(1.20\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(1.20\\) (larger share). Gave the smaller share, \\(2\\) parts of \\(60\\) paise: \\(60 × 2 = 120\\), which is ₹\\(1.20\\). The larger share is \\(60 × 7 = 420\\) paise.",
        "misconceptionId": "G6-COMPARE:w2-C"
      },
      {
        "text": "₹\\(2.70\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(2.70\\) (larger share). Halved the money as if the shares were equal: \\(540 ÷ 2 = 270\\) paise. The parts total \\(2 + 7 = 9\\): \\(540 ÷ 9 = 60\\), then \\(60 × 7 = 420\\).",
        "misconceptionId": "G6-HALFDOUBLE:w2-D"
      }
    ],
    "retryHint": "Add the terms, split the paise over the parts, take the larger share, then change paise to rupees.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:w2-A",
        "description": "Chose ₹\\(42\\) (larger share)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Turned \\(420\\) paise into rupees by dividing by \\(10\\): \\(420 ÷ 10 = 42\\).",
        "remediation": "A rupee is \\(100\\) paise: \\(420 ÷ 100 = 4.20\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-C",
        "description": "Chose ₹\\(1.20\\) (larger share)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share, \\(2\\) parts of \\(60\\) paise: \\(60 × 2 = 120\\), which is ₹\\(1.20\\).",
        "remediation": "The larger share is \\(60 × 7 = 420\\) paise."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w2-D",
        "description": "Chose ₹\\(2.70\\) (larger share)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the money as if the shares were equal: \\(540 ÷ 2 = 270\\) paise.",
        "remediation": "The parts total \\(2 + 7 = 9\\): \\(540 ÷ 9 = 60\\), then \\(60 × 7 = 420\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "tier": "S",
    "question": "A ₹\\(280\\) jacket is \\(25\\%\\) off. How many rupees is taken off?",
    "options": [
      {
        "text": "₹\\(210\\)",
        "correct": false,
        "feedback": "Chose ₹\\(210\\). Subtracted the discount from the price: \\(280 − 70 = 210\\), but that is the sale price, not the amount taken off.",
        "misconceptionId": "G6-WRONGQ:w3-A"
      },
      {
        "text": "₹\\(56\\)",
        "correct": false,
        "feedback": "Chose ₹\\(56\\). Divided by \\(5\\): \\(280 ÷ 5 = 56\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "misconceptionId": "G6-PERCENT:w3-B"
      },
      {
        "text": "₹\\(70\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter: \\(280 ÷ 4 = 70\\)."
      },
      {
        "text": "₹\\(25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(25\\). Took \\(25\\%\\) to mean ₹\\(25\\) and ignored the ₹\\(280\\), but \\(25\\%\\) is a quarter of the price.",
        "misconceptionId": "G6-PERCENT:w3-D"
      }
    ],
    "retryHint": "\\(25\\) in every \\(100\\) is the same as what fraction of the price?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w3-A",
        "description": "Chose ₹\\(210\\)",
        "rootCause": "Wrong Value Reported — Subtracted the discount from the price: \\(280 − 70 = 210\\), but that is the sale price, not the amount taken off.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-B",
        "description": "Chose ₹\\(56\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\): \\(280 ÷ 5 = 56\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-D",
        "description": "Chose ₹\\(25\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) to mean ₹\\(25\\) and ignored the ₹\\(280\\), but \\(25\\%\\) is a quarter of the price.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "tier": "H",
    "question": "\\(2\\) kg cost ₹\\(80\\). Find the cost of \\(5\\) kg after a \\(10\\%\\) discount.",
    "options": [
      {
        "text": "₹\\(200\\) for \\(5\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(200\\) for \\(5\\) kg. Found the cost of \\(5\\) kg, \\(40 × 5 = 200\\), and forgot to take off the discount. \\(10\\%\\) of \\(200\\) is \\(20\\), so \\(200 − 20 =\\) ₹\\(180\\).",
        "misconceptionId": "G6-RATIOPARTS:w4-A"
      },
      {
        "text": "₹\\(20\\) for \\(5\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(20\\) for \\(5\\) kg. Found \\(10\\%\\) of the \\(5\\) kg cost, \\(200 ÷ 10 = 20\\), and gave the discount as the price. The price is what is left: \\(200 − 20 =\\) ₹\\(180\\).",
        "misconceptionId": "G6-PERCENT:w4-B"
      },
      {
        "text": "₹\\(192\\) for \\(5\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(192\\) for \\(5\\) kg. Took \\(10\\%\\) of the \\(2\\) kg price, \\(80 ÷ 10 = 8\\), instead of \\(10\\%\\) of the \\(5\\) kg price, and subtracted it: \\(200 − 8 = 192\\). The right discount is \\(200 ÷ 10 = 20\\).",
        "misconceptionId": "G6-PERCENT:w4-C"
      },
      {
        "text": "₹\\(180\\) for \\(5\\) kg",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg costs \\(80 ÷ 2 = 40\\), so \\(5\\) kg cost \\(40 × 5 = 200\\); \\(10\\%\\) off is \\(200 ÷ 10 = 20\\), so \\(200 − 20 =\\) ₹\\(180\\)."
      }
    ],
    "retryHint": "Find the cost of \\(1\\) kg, then \\(5\\) kg, then take \\(10\\%\\) off that cost.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w4-A",
        "description": "Chose ₹\\(200\\) for \\(5\\) kg",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the cost of \\(5\\) kg, \\(40 × 5 = 200\\), and forgot to take off the discount.",
        "remediation": "\\(10\\%\\) of \\(200\\) is \\(20\\), so \\(200 − 20 =\\) ₹\\(180\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w4-B",
        "description": "Chose ₹\\(20\\) for \\(5\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) of the \\(5\\) kg cost, \\(200 ÷ 10 = 20\\), and gave the discount as the price.",
        "remediation": "The price is what is left: \\(200 − 20 =\\) ₹\\(180\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w4-C",
        "description": "Chose ₹\\(192\\) for \\(5\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the \\(2\\) kg price, \\(80 ÷ 10 = 8\\), instead of \\(10\\%\\) of the \\(5\\) kg price, and subtracted it: \\(200 − 8 = 192\\).",
        "remediation": "The right discount is \\(200 ÷ 10 = 20\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "tier": "H",
    "question": "Which pen has the most cats for its dogs?",
    "options": [
      {
        "text": "\\(9 : 12\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(9 : 12\\) (cats to dogs). Picked the ratio with the biggest terms without comparing the fractions. \\(\\frac{9}{12} = \\frac{18}{24}\\) but \\(\\frac{5}{6} = \\frac{20}{24}\\), so \\(5 : 6\\) is greater.",
        "misconceptionId": "G6-RATIO:w5-A"
      },
      {
        "text": "\\(2 : 3\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\) (cats to dogs). Picked the ratio with the smallest dogs term, \\(3\\), which looks like few dogs. \\(\\frac{2}{3} = \\frac{4}{6}\\), which is less than \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-RATIO:w5-B"
      },
      {
        "text": "\\(1 : 2\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(1 : 2\\) (cats to dogs). Picked the smallest fraction, \\(\\frac{1}{2} = \\frac{3}{6}\\), instead of the largest. The largest is \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-WRONGOP:w5-C"
      },
      {
        "text": "\\(5 : 6\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. Over \\(24\\), \\(\\frac{9}{12} = \\frac{18}{24}\\), \\(\\frac{2}{3} = \\frac{16}{24}\\), \\(\\frac{1}{2} = \\frac{12}{24}\\) and \\(\\frac{5}{6} = \\frac{20}{24}\\), so \\(5 : 6\\) is greatest."
      }
    ],
    "retryHint": "Write each ratio as a fraction, then give the fractions the same bottom number before comparing.",
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:w5-A",
        "description": "Chose \\(9 : 12\\) (cats to dogs)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Picked the ratio with the biggest terms without comparing the fractions.",
        "remediation": "\\(\\frac{9}{12} = \\frac{18}{24}\\) but \\(\\frac{5}{6} = \\frac{20}{24}\\), so \\(5 : 6\\) is greater."
      },
      {
        "misconceptionId": "G6-RATIO:w5-B",
        "description": "Chose \\(2 : 3\\) (cats to dogs)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Picked the ratio with the smallest dogs term, \\(3\\), which looks like few dogs.",
        "remediation": "\\(\\frac{2}{3} = \\frac{4}{6}\\), which is less than \\(\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-C",
        "description": "Chose \\(1 : 2\\) (cats to dogs)",
        "rootCause": "Wrong Operation Substituted — Picked the smallest fraction, \\(\\frac{1}{2} = \\frac{3}{6}\\), instead of the largest.",
        "remediation": "The largest is \\(\\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "tier": "H",
    "question": "Sell \\(35\\%\\) of \\(200\\) kg rice; pack the rest equally into \\(5\\) sacks. Each sack?",
    "options": [
      {
        "text": "\\(14\\) kg per sack",
        "correct": false,
        "feedback": "Chose \\(14\\) kg per sack. Packed the sold part, \\(70 ÷ 5 = 14\\), instead of the rest; the rest is \\(200 − 70 = 130\\), and \\(130 ÷ 5 = 26\\).",
        "misconceptionId": "G6-WRONGOP:w6-A"
      },
      {
        "text": "\\(26\\) kg per sack",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) of \\(200\\) is \\(70\\) kg sold; the rest is \\(200 − 70 = 130\\), then \\(130 ÷ 5 = 26\\)."
      },
      {
        "text": "\\(33\\) kg per sack",
        "correct": false,
        "feedback": "Chose \\(33\\) kg per sack. Took off \\(35\\) as kilograms, \\(200 − 35 = 165\\), then packed it, \\(165 ÷ 5 = 33\\); \\(35\\%\\) of \\(200\\) is \\(70\\), and \\(130 ÷ 5 = 26\\).",
        "misconceptionId": "G6-PERCENT:w6-C"
      },
      {
        "text": "\\(40\\) kg per sack",
        "correct": false,
        "feedback": "Chose \\(40\\) kg per sack. Packed all of the rice, \\(200 ÷ 5 = 40\\), without the sale; the rest is \\(200 − 70 = 130\\), and \\(130 ÷ 5 = 26\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "Find the sold amount, take it off, then share what is left.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w6-A",
        "description": "Chose \\(14\\) kg per sack",
        "rootCause": "Wrong Operation Substituted — Packed the sold part, \\(70 ÷ 5 = 14\\), instead of the rest; the rest is \\(200 − 70 = 130\\), and \\(130 ÷ 5 = 26\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PERCENT:w6-C",
        "description": "Chose \\(33\\) kg per sack",
        "rootCause": "Percentage Read as a Plain Number — Took off \\(35\\) as kilograms, \\(200 − 35 = 165\\), then packed it, \\(165 ÷ 5 = 33\\); \\(35\\%\\) of \\(200\\) is \\(70\\), and \\(130 ÷ 5 = 26\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose \\(40\\) kg per sack",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Packed all of the rice, \\(200 ÷ 5 = 40\\), without the sale; the rest is \\(200 − 70 = 130\\), and \\(130 ÷ 5 = 26\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "tier": "H",
    "question": "Add \\(\\frac{1}{2}\\) and \\(70\\%\\) of a tank. Write the total as a decimal.",
    "options": [
      {
        "text": "\\(1.2\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} = 0.5\\) and \\(70\\% = 0.7\\), so \\(0.5 + 0.7 = 1.2\\) of the tank."
      },
      {
        "text": "\\(0.57\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.57\\) of the tank. Took \\(70\\%\\) as \\(0.07\\), so the sum was \\(0.5 + 0.07 = 0.57\\). \\(70\\%\\) is \\(0.7\\), so \\(0.5 + 0.7 = 1.2\\).",
        "misconceptionId": "G6-PERCENT:w7-B"
      },
      {
        "text": "\\(0.72\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.72\\) of the tank. Took \\(\\frac{1}{2}\\) as \\(2\\%\\), so the sum was \\(0.02 + 0.7 = 0.72\\). \\(\\frac{1}{2}\\) is \\(0.5\\), so \\(0.5 + 0.7 = 1.2\\).",
        "misconceptionId": "G6-PERCENT:w7-C"
      },
      {
        "text": "\\(1.0\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(1.0\\) of the tank. Capped the total at one whole tank. The two amounts are \\(0.5\\) and \\(0.7\\), and \\(0.5 + 0.7 = 1.2\\).",
        "misconceptionId": "G6-OTHER:w7-D"
      }
    ],
    "retryHint": "Write each amount as a decimal first, then add them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w7-B",
        "description": "Chose \\(0.57\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Took \\(70\\%\\) as \\(0.07\\), so the sum was \\(0.5 + 0.07 = 0.57\\).",
        "remediation": "\\(70\\%\\) is \\(0.7\\), so \\(0.5 + 0.7 = 1.2\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w7-C",
        "description": "Chose \\(0.72\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Took \\(\\frac{1}{2}\\) as \\(2\\%\\), so the sum was \\(0.02 + 0.7 = 0.72\\).",
        "remediation": "\\(\\frac{1}{2}\\) is \\(0.5\\), so \\(0.5 + 0.7 = 1.2\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w7-D",
        "description": "Chose \\(1.0\\) of the tank",
        "rootCause": "Not Yet Grouped (Grade 6) — Capped the total at one whole tank.",
        "remediation": "The two amounts are \\(0.5\\) and \\(0.7\\), and \\(0.5 + 0.7 = 1.2\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "H",
    "question": "Squash to water is \\(3 : 8\\); water is \\(250\\) ml more. Total, in litres?",
    "options": [
      {
        "text": "\\(550\\) litres altogether",
        "correct": false,
        "feedback": "Chose \\(550\\) litres altogether. Worked in millilitres, \\(250 ÷ 5 = 50\\) a part and \\(11 × 50 = 550\\), then labelled it litres; \\(550 ÷ 1000 = 0.55\\).",
        "misconceptionId": "G6-RATIOPARTS:w8-A"
      },
      {
        "text": "\\(0.05\\) litres altogether",
        "correct": false,
        "feedback": "Chose \\(0.05\\) litres altogether. Gave one part, \\(250 ÷ 5 = 50\\) ml = \\(0.05\\) litres, as the total; the whole is \\(11\\) parts, \\(11 × 50 = 550\\) ml = \\(0.55\\) litres.",
        "misconceptionId": "G6-RATIOPARTS:w8-B"
      },
      {
        "text": "\\(0.55\\) litres altogether",
        "correct": true,
        "feedback": "Correct. The gap is \\(8 − 3 = 5\\) parts = \\(250\\) ml, so a part is \\(250 ÷ 5 = 50\\) ml; \\(11\\) parts are \\(11 × 50 = 550\\) ml = \\(0.55\\) litres."
      },
      {
        "text": "\\(0.4\\) litres altogether",
        "correct": false,
        "feedback": "Chose \\(0.4\\) litres altogether. Found the water only, \\(8 × 50 = 400\\) ml = \\(0.4\\) litres; the total adds the squash, \\(3 × 50 = 150\\), and \\(400 + 150 = 550\\) ml = \\(0.55\\) litres.",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find how many parts the difference stands for, then one part, then the whole.",
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems to working back from a difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w8-A",
        "description": "Chose \\(550\\) litres altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Worked in millilitres, \\(250 ÷ 5 = 50\\) a part and \\(11 × 50 = 550\\), then labelled it litres; \\(550 ÷ 1000 = 0.55\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w8-B",
        "description": "Chose \\(0.05\\) litres altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave one part, \\(250 ÷ 5 = 50\\) ml = \\(0.05\\) litres, as the total; the whole is \\(11\\) parts, \\(11 × 50 = 550\\) ml = \\(0.55\\) litres.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose \\(0.4\\) litres altogether",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the water only, \\(8 × 50 = 400\\) ml = \\(0.4\\) litres; the total adds the squash, \\(3 × 50 = 150\\), and \\(400 + 150 = 550\\) ml = \\(0.55\\) litres.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "tier": "S",
    "question": "Which two of \\(0.09\\), \\(\\frac{9}{10}\\) and \\(90\\%\\) are equal?",
    "options": [
      {
        "text": "\\(0.09\\) and \\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(0.09\\) and \\(\\frac{9}{10}\\). Read \\(0.09\\) as \\(9\\) tenths because both show a \\(9\\). \\(0.09\\) is \\(9\\) hundredths, \\(\\frac{9}{100}\\), not \\(\\frac{9}{10}\\).",
        "misconceptionId": "G6-DECPLACE:d1-A"
      },
      {
        "text": "\\(0.09\\) and \\(90\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.09\\) and \\(90\\%\\). Divided \\(90\\) by \\(1000\\) to get \\(0.09\\) instead of dividing by \\(100\\). \\(90\\%\\) is \\(90 ÷ 100 = 0.9\\), which is not \\(0.09\\).",
        "misconceptionId": "G6-OPSWAP:d1-B"
      },
      {
        "text": "All three are equal",
        "correct": false,
        "feedback": "Chose All three are equal. Matched the digit \\(9\\) in each and ignored its place. \\(0.09\\) is \\(9\\) hundredths, while the others are \\(0.9\\), so it differs.",
        "misconceptionId": "G6-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(\\frac{9}{10}\\) and \\(90\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{9}{10} = \\frac{90}{100} = 90\\%\\), while \\(0.09 = \\frac{9}{100}\\) is different, so \\(\\frac{9}{10}\\) and \\(90\\%\\) are equal."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d1-A",
        "description": "Chose \\(0.09\\) and \\(\\frac{9}{10}\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(0.09\\) as \\(9\\) tenths because both show a \\(9\\).",
        "remediation": "\\(0.09\\) is \\(9\\) hundredths, \\(\\frac{9}{100}\\), not \\(\\frac{9}{10}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d1-B",
        "description": "Chose \\(0.09\\) and \\(90\\%\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(90\\) by \\(1000\\) to get \\(0.09\\) instead of dividing by \\(100\\).",
        "remediation": "\\(90\\%\\) is \\(90 ÷ 100 = 0.9\\), which is not \\(0.09\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d1-C",
        "description": "Chose All three are equal",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the digit \\(9\\) in each and ignored its place.",
        "remediation": "\\(0.09\\) is \\(9\\) hundredths, while the others are \\(0.9\\), so it differs."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "S",
    "question": "Pencils are shared \\(1 : 6\\). The smaller share is \\(8\\). How many is the larger?",
    "options": [
      {
        "text": "\\(48\\) pencils",
        "correct": true,
        "feedback": "Correct. The smaller share is \\(1\\) part, \\(8\\), so the larger is \\(8 × 6 = 48\\)."
      },
      {
        "text": "\\(56\\) pencils",
        "correct": false,
        "feedback": "Chose \\(56\\) pencils. Multiplied the share by all the parts: \\(1 + 6 = 7\\), then \\(8 × 7 = 56\\). The larger share is only the \\(6\\) parts: \\(8 × 6 = 48\\).",
        "misconceptionId": "G6-RATIOPARTS:d2-B"
      },
      {
        "text": "\\(8\\) pencils",
        "correct": false,
        "feedback": "Chose \\(8\\) pencils. Gave the smaller share back unchanged. The larger share is \\(6\\) of those parts: \\(8 × 6 = 48\\).",
        "misconceptionId": "G6-COMPARE:d2-C"
      },
      {
        "text": "\\(14\\) pencils",
        "correct": false,
        "feedback": "Chose \\(14\\) pencils. Added the larger term to the smaller share: \\(8 + 6 = 14\\). The larger share is \\(6\\) times the \\(1\\) part: \\(8 × 6 = 48\\).",
        "misconceptionId": "G6-COMPARE:d2-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d2-B",
        "description": "Chose \\(56\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the share by all the parts: \\(1 + 6 = 7\\), then \\(8 × 7 = 56\\).",
        "remediation": "The larger share is only the \\(6\\) parts: \\(8 × 6 = 48\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d2-C",
        "description": "Chose \\(8\\) pencils",
        "rootCause": "Values Not Actually Compared — Gave the smaller share back unchanged.",
        "remediation": "The larger share is \\(6\\) of those parts: \\(8 × 6 = 48\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d2-D",
        "description": "Chose \\(14\\) pencils",
        "rootCause": "Values Not Actually Compared — Added the larger term to the smaller share: \\(8 + 6 = 14\\).",
        "remediation": "The larger share is \\(6\\) times the \\(1\\) part: \\(8 × 6 = 48\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "tier": "T",
    "question": "A ₹\\(600\\) bag has \\(30\\%\\) off. \\(25\\%\\) of the sale price is paid now. How many rupees remain?",
    "options": [
      {
        "text": "₹\\(270\\)",
        "correct": false,
        "feedback": "Chose ₹\\(270\\). Took \\(25\\%\\) of the original price: \\(600 ÷ 4 = 150\\) and \\(420 − 150 = 270\\), but the \\(25\\%\\) is of the sale price, ₹\\(420\\).",
        "misconceptionId": "G6-PERCENT:d3-A"
      },
      {
        "text": "₹\\(315\\)",
        "correct": true,
        "feedback": "Correct. \\(30\\%\\) of \\(600\\) is \\(600 ÷ 10 = 60\\) and \\(60 × 3 = 180\\), so the sale price is \\(600 − 180 = 420\\); \\(25\\%\\) of it is \\(420 ÷ 4 = 105\\); \\(420 − 105 = 315\\)."
      },
      {
        "text": "₹\\(420\\)",
        "correct": false,
        "feedback": "Chose ₹\\(420\\). Stopped at the sale price: \\(600 − 180 = 420\\), but \\(25\\%\\) of it is paid now and must come off.",
        "misconceptionId": "G6-PERCENT:d3-C"
      },
      {
        "text": "₹\\(105\\)",
        "correct": false,
        "feedback": "Chose ₹\\(105\\). Gave the amount paid now: \\(420 ÷ 4 = 105\\), but the question asks for what remains.",
        "misconceptionId": "G6-WRONGQ:d3-D"
      }
    ],
    "backward": "Solving simple word problems involving percentages, such as finding discounted prices, from Stage 6, extended here beyond a single discount step.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d3-A",
        "description": "Chose ₹\\(270\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the original price: \\(600 ÷ 4 = 150\\) and \\(420 − 150 = 270\\), but the \\(25\\%\\) is of the sale price, ₹\\(420\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-C",
        "description": "Chose ₹\\(420\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped at the sale price: \\(600 − 180 = 420\\), but \\(25\\%\\) of it is paid now and must come off.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-WRONGQ:d3-D",
        "description": "Chose ₹\\(105\\)",
        "rootCause": "Wrong Value Reported — Gave the amount paid now: \\(420 ÷ 4 = 105\\), but the question asks for what remains.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "tier": "H",
    "question": "A recipe for \\(4\\) uses \\(6\\) cups of flour. How many more cups for \\(10\\)?",
    "options": [
      {
        "text": "\\(2.4\\) more cups",
        "correct": false,
        "feedback": "Chose \\(2.4\\) more cups. Divided the \\(6\\) cups by \\(10\\) and multiplied by \\(4\\), the wrong way round: \\(6 ÷ 10 = 0.6\\), and \\(0.6 × 4 = 2.4\\). Each person needs \\(6 ÷ 4 = 1.5\\) cups, so \\(6\\) more people need \\(1.5 × 6 = 9\\) cups.",
        "misconceptionId": "G6-ROUND:d4-A"
      },
      {
        "text": "\\(6\\) more cups",
        "correct": false,
        "feedback": "Chose \\(6\\) more cups. Subtracted the people, \\(10 − 4 = 6\\), and gave that as cups. Each person needs \\(6 ÷ 4 = 1.5\\) cups, so \\(6\\) more people need \\(1.5 × 6 = 9\\) cups.",
        "misconceptionId": "G6-UNITARY:d4-B"
      },
      {
        "text": "\\(9\\) more cups",
        "correct": true,
        "feedback": "Correct. Each person needs \\(6 ÷ 4 = 1.5\\) cups, so \\(10 − 4 = 6\\) more people need \\(1.5 × 6 = 9\\) cups."
      },
      {
        "text": "\\(15\\) more cups",
        "correct": false,
        "feedback": "Chose \\(15\\) more cups. Found the cups for \\(10\\) people, \\(6 ÷ 4 = 1.5\\) and \\(1.5 × 10 = 15\\), and stopped without taking away the \\(6\\) cups already used. \\(15 − 6 = 9\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d4-A",
        "description": "Chose \\(2.4\\) more cups",
        "rootCause": "Rounding or Significant Figures Error — Divided the \\(6\\) cups by \\(10\\) and multiplied by \\(4\\), the wrong way round: \\(6 ÷ 10 = 0.6\\), and \\(0.6 × 4 = 2.4\\).",
        "remediation": "Each person needs \\(6 ÷ 4 = 1.5\\) cups, so \\(6\\) more people need \\(1.5 × 6 = 9\\) cups."
      },
      {
        "misconceptionId": "G6-UNITARY:d4-B",
        "description": "Chose \\(6\\) more cups",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the people, \\(10 − 4 = 6\\), and gave that as cups.",
        "remediation": "Each person needs \\(6 ÷ 4 = 1.5\\) cups, so \\(6\\) more people need \\(1.5 × 6 = 9\\) cups."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose \\(15\\) more cups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cups for \\(10\\) people, \\(6 ÷ 4 = 1.5\\) and \\(1.5 × 10 = 15\\), and stopped without taking away the \\(6\\) cups already used.",
        "remediation": "\\(15 − 6 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "tier": "C",
    "question": "Dogs to cats is \\(24 : 10\\). Write cats to dogs, simplest form.",
    "options": [
      {
        "text": "\\(12 : 5\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(12 : 5\\) (cats to dogs). Divided both terms by \\(2\\), \\(24 ÷ 2 = 12\\) and \\(10 ÷ 2 = 5\\), but left them in the order given. Cats must come first, so it is \\(5 : 12\\).",
        "misconceptionId": "G6-RATIOPARTS:d5-A"
      },
      {
        "text": "\\(5 : 12\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. Cats come first, so the ratio is \\(10 : 24\\), and dividing both terms by \\(2\\) gives \\(5 : 12\\)."
      },
      {
        "text": "\\(6 : 20\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(6 : 20\\) (cats to dogs). Subtracted \\(4\\) from each term, \\(24 − 4 = 20\\) and \\(10 − 4 = 6\\), then turned them round. Equal ratios come from dividing: \\(24 ÷ 2 = 12\\) and \\(10 ÷ 2 = 5\\).",
        "misconceptionId": "G6-ROUND:d5-C"
      },
      {
        "text": "\\(5 : 24\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(5 : 24\\) (cats to dogs). Turned the terms round and halved only the cats term, \\(10 ÷ 2 = 5\\), leaving the \\(24\\) as it was. Both terms are halved: \\(24 ÷ 2 = 12\\).",
        "misconceptionId": "G6-ROUND:d5-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d5-A",
        "description": "Chose \\(12 : 5\\) (cats to dogs)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided both terms by \\(2\\), \\(24 ÷ 2 = 12\\) and \\(10 ÷ 2 = 5\\), but left them in the order given.",
        "remediation": "Cats must come first, so it is \\(5 : 12\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d5-C",
        "description": "Chose \\(6 : 20\\) (cats to dogs)",
        "rootCause": "Rounding or Significant Figures Error — Subtracted \\(4\\) from each term, \\(24 − 4 = 20\\) and \\(10 − 4 = 6\\), then turned them round.",
        "remediation": "Equal ratios come from dividing: \\(24 ÷ 2 = 12\\) and \\(10 ÷ 2 = 5\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d5-D",
        "description": "Chose \\(5 : 24\\) (cats to dogs)",
        "rootCause": "Rounding or Significant Figures Error — Turned the terms round and halved only the cats term, \\(10 ÷ 2 = 5\\), leaving the \\(24\\) as it was.",
        "remediation": "Both terms are halved: \\(24 ÷ 2 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "tier": "T",
    "question": "\\(84\\) pupils, boys to girls \\(3 : 4\\). \\(75\\%\\) of girls wear glasses. How many?",
    "options": [
      {
        "text": "\\(63\\) pupils",
        "correct": false,
        "feedback": "Chose \\(63\\) pupils. Took \\(75\\%\\) of all \\(84\\) pupils, \\(84 ÷ 4 × 3 = 63\\), instead of the girls; the girls are \\(4 × 12 = 48\\), and \\(75\\%\\) of \\(48\\) is \\(36\\).",
        "misconceptionId": "G6-PERCENT:d6-A"
      },
      {
        "text": "\\(27\\) pupils",
        "correct": false,
        "feedback": "Chose \\(27\\) pupils. Took \\(75\\%\\) of the boys, \\(36 ÷ 4 × 3 = 27\\), instead of the girls; the girls are \\(4 × 12 = 48\\), and \\(48 ÷ 4 × 3 = 36\\).",
        "misconceptionId": "G6-PERCENT:d6-B"
      },
      {
        "text": "\\(48\\) pupils",
        "correct": false,
        "feedback": "Chose \\(48\\) pupils. Counted the girls, \\(4 × 12 = 48\\), and gave that as the answer without taking \\(75\\%\\); \\(48 ÷ 4 × 3 = 36\\).",
        "misconceptionId": "G6-PERCENT:d6-C"
      },
      {
        "text": "\\(36\\) pupils",
        "correct": true,
        "feedback": "Correct. One part is \\(84 ÷ 7 = 12\\), so the girls are \\(4 × 12 = 48\\); \\(75\\%\\) of \\(48\\) is \\(48 ÷ 4 × 3 = 36\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems to a percentage of one share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d6-A",
        "description": "Chose \\(63\\) pupils",
        "rootCause": "Percentage Read as a Plain Number — Took \\(75\\%\\) of all \\(84\\) pupils, \\(84 ÷ 4 × 3 = 63\\), instead of the girls; the girls are \\(4 × 12 = 48\\), and \\(75\\%\\) of \\(48\\) is \\(36\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d6-B",
        "description": "Chose \\(27\\) pupils",
        "rootCause": "Percentage Read as a Plain Number — Took \\(75\\%\\) of the boys, \\(36 ÷ 4 × 3 = 27\\), instead of the girls; the girls are \\(4 × 12 = 48\\), and \\(48 ÷ 4 × 3 = 36\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d6-C",
        "description": "Chose \\(48\\) pupils",
        "rootCause": "Percentage Read as a Plain Number — Counted the girls, \\(4 × 12 = 48\\), and gave that as the answer without taking \\(75\\%\\); \\(48 ÷ 4 × 3 = 36\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "tier": "S",
    "question": "Sam says \\(0.2\\) of a tank is \\(2\\%\\). What percentage is it?",
    "options": [
      {
        "text": "\\(20\\%\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(0.2\\) is \\(2\\) tenths, which is \\(20\\) hundredths, so \\(0.2\\) of the tank is \\(20\\%\\)."
      },
      {
        "text": "\\(0.2\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.2\\%\\) of the tank. Kept the digits \\(0.2\\) and added a percent sign without changing to hundredths. \\(0.2 = 0.20 = \\frac{20}{100}\\), so \\(20\\%\\).",
        "misconceptionId": "G6-PERCENT:d7-B"
      },
      {
        "text": "\\(2\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(2\\%\\) of the tank. Agreed with Sam by reading \\(0.2\\) as \\(2\\) hundredths. \\(0.2\\) is \\(2\\) tenths, which is \\(20\\) hundredths, so \\(20\\%\\).",
        "misconceptionId": "G6-DECPLACE:d7-C"
      },
      {
        "text": "\\(80\\%\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(80\\%\\) of the tank. Found the part left over, \\(1 − 0.2 = 0.8\\), and wrote that as \\(80\\%\\). The \\(0.2\\) asked about is \\(20\\%\\).",
        "misconceptionId": "G6-PERCENT:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d7-B",
        "description": "Chose \\(0.2\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Kept the digits \\(0.2\\) and added a percent sign without changing to hundredths.",
        "remediation": "\\(0.2 = 0.20 = \\frac{20}{100}\\), so \\(20\\%\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-C",
        "description": "Chose \\(2\\%\\) of the tank",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Agreed with Sam by reading \\(0.2\\) as \\(2\\) hundredths.",
        "remediation": "\\(0.2\\) is \\(2\\) tenths, which is \\(20\\) hundredths, so \\(20\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-D",
        "description": "Chose \\(80\\%\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Found the part left over, \\(1 − 0.2 = 0.8\\), and wrote that as \\(80\\%\\).",
        "remediation": "The \\(0.2\\) asked about is \\(20\\%\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "C",
    "question": "Share ₹\\(12.60\\) in the ratio \\(3 : 11\\). How much more is the larger share?",
    "options": [
      {
        "text": "₹\\(9.90\\) (the gap)",
        "correct": false,
        "feedback": "Chose ₹\\(9.90\\) (the gap). Gave the larger share, \\(11\\) parts of \\(0.90\\): \\(0.90 × 11 = 9.90\\). The gap is \\(11 − 3 = 8\\) parts: \\(0.90 × 8 = 7.20\\).",
        "misconceptionId": "G6-COMPARE:d8-A"
      },
      {
        "text": "₹\\(2.70\\) (the gap)",
        "correct": false,
        "feedback": "Chose ₹\\(2.70\\) (the gap). Gave the smaller share, \\(3\\) parts of \\(0.90\\): \\(0.90 × 3 = 2.70\\). The gap is \\(8\\) parts: \\(0.90 × 8 = 7.20\\).",
        "misconceptionId": "G6-COMPARE:d8-B"
      },
      {
        "text": "₹\\(7.20\\) (the gap)",
        "correct": true,
        "feedback": "Correct. \\(3 + 11 = 14\\) parts, a part is \\(12.60 ÷ 14 = 0.90\\), and the gap is \\(11 − 3 = 8\\) parts: \\(0.90 × 8 = 7.20\\)."
      },
      {
        "text": "₹\\(8\\) (the gap)",
        "correct": false,
        "feedback": "Chose ₹\\(8\\) (the gap). Took the difference of the terms as rupees: \\(11 − 3 = 8\\). Each part is \\(12.60 ÷ 14 = 0.90\\), so the gap is \\(0.90 × 8 = 7.20\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d8-A",
        "description": "Chose ₹\\(9.90\\) (the gap)",
        "rootCause": "Values Not Actually Compared — Gave the larger share, \\(11\\) parts of \\(0.90\\): \\(0.90 × 11 = 9.90\\).",
        "remediation": "The gap is \\(11 − 3 = 8\\) parts: \\(0.90 × 8 = 7.20\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d8-B",
        "description": "Chose ₹\\(2.70\\) (the gap)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share, \\(3\\) parts of \\(0.90\\): \\(0.90 × 3 = 2.70\\).",
        "remediation": "The gap is \\(8\\) parts: \\(0.90 × 8 = 7.20\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d8-D",
        "description": "Chose ₹\\(8\\) (the gap)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the difference of the terms as rupees: \\(11 − 3 = 8\\).",
        "remediation": "Each part is \\(12.60 ÷ 14 = 0.90\\), so the gap is \\(0.90 × 8 = 7.20\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "tier": "H",
    "question": "Tara says \\(25\\%\\) of \\(120\\) kg is \\(30\\) and \\(10\\%\\) is \\(10\\). Which is wrong?",
    "options": [
      {
        "text": "Only the \\(25\\%\\) amount",
        "correct": false,
        "feedback": "Chose Only the \\(25\\%\\) amount. Divided by \\(5\\) for \\(25\\%\\): \\(120 ÷ 5 = 24\\), so judged \\(30\\) wrong, but \\(25\\%\\) is a quarter: \\(120 ÷ 4 = 30\\), so that amount is right.",
        "misconceptionId": "G6-PERCENT:d9-A"
      },
      {
        "text": "Only the \\(10\\%\\) amount",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter: \\(120 ÷ 4 = 30\\), so that amount is right; \\(10\\%\\) is \\(120 ÷ 10 = 12\\), not \\(10\\), so the \\(10\\%\\) amount is wrong."
      },
      {
        "text": "Both amounts",
        "correct": false,
        "feedback": "Chose Both amounts. Divided by \\(5\\) for \\(25\\%\\) and by \\(100\\) for \\(10\\%\\): \\(120 ÷ 5 = 24\\) and \\(120 ÷ 100 = 1.2\\), but both methods are wrong, and \\(25\\%\\) really is \\(30\\).",
        "misconceptionId": "G6-PERCENT:d9-C"
      },
      {
        "text": "Neither amount",
        "correct": false,
        "feedback": "Chose Neither amount. Took \\(10\\%\\) of \\(100\\) instead of \\(120\\): \\(100 ÷ 10 = 10\\), which matches Tara, but \\(10\\%\\) of \\(120\\) is \\(120 ÷ 10 = 12\\).",
        "misconceptionId": "G6-PERCENT:d9-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d9-A",
        "description": "Chose Only the \\(25\\%\\) amount",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\) for \\(25\\%\\): \\(120 ÷ 5 = 24\\), so judged \\(30\\) wrong, but \\(25\\%\\) is a quarter: \\(120 ÷ 4 = 30\\), so that amount is right.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-C",
        "description": "Chose Both amounts",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\) for \\(25\\%\\) and by \\(100\\) for \\(10\\%\\): \\(120 ÷ 5 = 24\\) and \\(120 ÷ 100 = 1.2\\), but both methods are wrong, and \\(25\\%\\) really is \\(30\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-D",
        "description": "Chose Neither amount",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of \\(100\\) instead of \\(120\\): \\(100 ÷ 10 = 10\\), which matches Tara, but \\(10\\%\\) of \\(120\\) is \\(120 ÷ 10 = 12\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "tier": "T",
    "question": "A taxi charges ₹\\(10\\) plus ₹\\(20\\) per km. Is the fare direct proportion, and why?",
    "options": [
      {
        "text": "No, doubling the km does not double the fare, because of the ₹\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) km costs \\(10 + 20 = 30\\) and \\(2\\) km cost \\(10 + 40 = 50\\), which is not double \\(30\\)."
      },
      {
        "text": "Yes, the fare is always \\(20\\) times the km",
        "correct": false,
        "feedback": "Chose Yes because the fare is always \\(20\\) times the km. Left out the ₹\\(10\\) start charge: \\(1\\) km costs \\(10 + 20 = 30\\), not \\(20\\), and \\(2\\) km cost \\(10 + 40 = 50\\), not double \\(30\\).",
        "misconceptionId": "G6-INCOMPLETE:d10-B"
      },
      {
        "text": "Yes, the fare rises by the same ₹\\(20\\) every km",
        "correct": false,
        "feedback": "Chose Yes because the fare rises by the same ₹\\(20\\) every km. A steady rise is not enough: \\(1\\) km costs \\(10 + 20 = 30\\), and \\(2\\) km cost \\(10 + 40 = 50\\), which is not double \\(30\\).",
        "misconceptionId": "G6-UNITARY:d10-C"
      },
      {
        "text": "No, because ₹\\(10\\) is not a multiple of ₹\\(20\\)",
        "correct": false,
        "feedback": "Chose No because ₹\\(10\\) is not a multiple of ₹\\(20\\). Looked for a pattern in the prices, not at doubling. The reason is that \\(2\\) km cost \\(10 + 40 = 50\\), not double \\(30\\).",
        "misconceptionId": "G6-HALFDOUBLE:d10-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d10-B",
        "description": "Chose Yes, the fare is always \\(20\\) times the km",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the ₹\\(10\\) start charge: \\(1\\) km costs \\(10 + 20 = 30\\), not \\(20\\), and \\(2\\) km cost \\(10 + 40 = 50\\), not double \\(30\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNITARY:d10-C",
        "description": "Chose Yes, the fare rises by the same ₹\\(20\\) every km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — A steady rise is not enough: \\(1\\) km costs \\(10 + 20 = 30\\), and \\(2\\) km cost \\(10 + 40 = 50\\), which is not double \\(30\\).",
        "remediation": "Find the amount for one (one kg, one litre, one hour) by dividing, then multiply by how many you need."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d10-D",
        "description": "Chose No, because ₹\\(10\\) is not a multiple of ₹\\(20\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Looked for a pattern in the prices, not at doubling.",
        "remediation": "The reason is that \\(2\\) km cost \\(10 + 40 = 50\\), not double \\(30\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "tier": "C",
    "question": "Flour is \\(0.8\\) kg, sugar is \\(100\\) g. Flour to sugar, simplest form?",
    "options": [
      {
        "text": "\\(1 : 8\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(1 : 8\\) (flour to sugar). Converted correctly, \\(0.8\\) kg = \\(800\\) g and \\(800 ÷ 100 = 8\\), but wrote the sugar first. Flour is named first, so it is \\(8 : 1\\).",
        "misconceptionId": "G6-RATIOORDER:d11-A"
      },
      {
        "text": "\\(2 : 25\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(2 : 25\\) (flour to sugar). Read \\(0.8\\) kg as \\(8\\) g, dropping the point, so \\(8 : 100\\) divided by \\(4\\) gave \\(2\\) and \\(25\\). \\(0.8\\) kg is \\(800\\) g, so the ratio is \\(8 : 1\\).",
        "misconceptionId": "G6-DECPLACE:d11-B"
      },
      {
        "text": "\\(4 : 5\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(4 : 5\\) (flour to sugar). Took \\(1\\) kg as \\(100\\) g, so \\(0.8\\) kg was \\(80\\) g and \\(80 : 100\\) divided by \\(20\\) gave \\(4\\) and \\(5\\). \\(1\\) kg is \\(1000\\) g, so \\(0.8\\) kg = \\(800\\) g and the ratio is \\(8 : 1\\).",
        "misconceptionId": "G6-RATIO:d11-C"
      },
      {
        "text": "\\(8 : 1\\) (flour to sugar)",
        "correct": true,
        "feedback": "Correct. \\(0.8\\) kg = \\(800\\) g, and \\(800\\) and \\(100\\) both divide by \\(100\\): \\(800 ÷ 100 = 8\\) and \\(100 ÷ 100 = 1\\), so \\(8 : 1\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:d11-A",
        "description": "Chose \\(1 : 8\\) (flour to sugar)",
        "rootCause": "Ratio Written in the Wrong Order — Converted correctly, \\(0.8\\) kg = \\(800\\) g and \\(800 ÷ 100 = 8\\), but wrote the sugar first.",
        "remediation": "Flour is named first, so it is \\(8 : 1\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d11-B",
        "description": "Chose \\(2 : 25\\) (flour to sugar)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(0.8\\) kg as \\(8\\) g, dropping the point, so \\(8 : 100\\) divided by \\(4\\) gave \\(2\\) and \\(25\\).",
        "remediation": "\\(0.8\\) kg is \\(800\\) g, so the ratio is \\(8 : 1\\)."
      },
      {
        "misconceptionId": "G6-RATIO:d11-C",
        "description": "Chose \\(4 : 5\\) (flour to sugar)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(1\\) kg as \\(100\\) g, so \\(0.8\\) kg was \\(80\\) g and \\(80 : 100\\) divided by \\(20\\) gave \\(4\\) and \\(5\\).",
        "remediation": "\\(1\\) kg is \\(1000\\) g, so \\(0.8\\) kg = \\(800\\) g and the ratio is \\(8 : 1\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "tier": "S",
    "question": "Red to blue is \\(3 : 1\\). What percentage is red?",
    "options": [
      {
        "text": "\\(31\\%\\) is red",
        "correct": false,
        "feedback": "Chose \\(31\\%\\) is red. Put the two terms side by side as \\(3\\) and \\(1\\) and wrote \\(31\\%\\); red is \\(3\\) of the \\(4\\) parts, \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "misconceptionId": "G6-PERCENT:d12-A"
      },
      {
        "text": "\\(25\\%\\) is red",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) is red. Used the blue term, \\(1 ÷ 4 = 0.25\\), which is \\(25\\%\\); red is \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "misconceptionId": "G6-PERCENT:d12-B"
      },
      {
        "text": "\\(75\\%\\) is red",
        "correct": true,
        "feedback": "Correct. Parts in all: \\(3 + 1 = 4\\); red is \\(3 ÷ 4 = 0.75\\), which is \\(75\\%\\)."
      },
      {
        "text": "\\(300\\%\\) is red",
        "correct": false,
        "feedback": "Chose \\(300\\%\\) is red. Divided the terms, \\(3 ÷ 1 = 3\\), and wrote \\(300\\%\\); the share is out of the \\(4\\) parts, \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "misconceptionId": "G6-PERCENT:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d12-A",
        "description": "Chose \\(31\\%\\) is red",
        "rootCause": "Percentage Read as a Plain Number — Put the two terms side by side as \\(3\\) and \\(1\\) and wrote \\(31\\%\\); red is \\(3\\) of the \\(4\\) parts, \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-B",
        "description": "Chose \\(25\\%\\) is red",
        "rootCause": "Percentage Read as a Plain Number — Used the blue term, \\(1 ÷ 4 = 0.25\\), which is \\(25\\%\\); red is \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-D",
        "description": "Chose \\(300\\%\\) is red",
        "rootCause": "Percentage Read as a Plain Number — Divided the terms, \\(3 ÷ 1 = 3\\), and wrote \\(300\\%\\); the share is out of the \\(4\\) parts, \\(3 ÷ 4 = 0.75 = 75\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "tier": "H",
    "question": "Which is true of \\(12.5\\%\\), \\(\\frac{1}{8}\\) and \\(0.25\\)?",
    "options": [
      {
        "text": "\\(12.5\\%\\) is the smallest, and no two are equal.",
        "correct": false,
        "feedback": "Chose \\(12.5\\%\\) is the smallest, and no two are equal. Wrote \\(\\frac{1}{8}\\) as \\(0.18\\) by putting the \\(1\\) and the \\(8\\) after the point, so nothing matched. \\(\\frac{1}{8} = 1 ÷ 8 = 0.125\\), which equals \\(12.5\\%\\).",
        "misconceptionId": "G6-DECPLACE:d13-A"
      },
      {
        "text": "\\(12.5\\%\\) is the greatest of the three.",
        "correct": false,
        "feedback": "Chose \\(12.5\\%\\) is the greatest of the three. Compared the bare numbers \\(12.5\\), \\(0.125\\) and \\(0.25\\) and ignored the percent sign. \\(12.5\\%\\) is \\(0.125\\), which is less than \\(0.25\\).",
        "misconceptionId": "G6-PERCENT:d13-B"
      },
      {
        "text": "\\(12.5\\%\\) and \\(\\frac{1}{8}\\) are equal, and \\(0.25\\) is greater.",
        "correct": true,
        "feedback": "Correct. \\(12.5\\% = 12.5 ÷ 100 = 0.125\\) and \\(\\frac{1}{8} = 1 ÷ 8 = 0.125\\), so they are equal, and \\(0.25\\) is greater."
      },
      {
        "text": "\\(\\frac{1}{8}\\) and \\(0.25\\) are equal, and \\(12.5\\%\\) is smaller.",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) and \\(0.25\\) are equal, and \\(12.5\\%\\) is smaller. Halved the denominator \\(8\\) to \\(4\\), turning \\(\\frac{1}{8}\\) into \\(\\frac{1}{4}\\), which is \\(0.25\\). \\(\\frac{1}{8}\\) is \\(0.125\\), so it equals \\(12.5\\%\\).",
        "misconceptionId": "G6-HALFDOUBLE:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d13-A",
        "description": "Chose \\(12.5\\%\\) is the smallest, and no two are equal.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote \\(\\frac{1}{8}\\) as \\(0.18\\) by putting the \\(1\\) and the \\(8\\) after the point, so nothing matched.",
        "remediation": "\\(\\frac{1}{8} = 1 ÷ 8 = 0.125\\), which equals \\(12.5\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d13-B",
        "description": "Chose \\(12.5\\%\\) is the greatest of the three.",
        "rootCause": "Percentage Read as a Plain Number — Compared the bare numbers \\(12.5\\), \\(0.125\\) and \\(0.25\\) and ignored the percent sign.",
        "remediation": "\\(12.5\\%\\) is \\(0.125\\), which is less than \\(0.25\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d13-D",
        "description": "Chose \\(\\frac{1}{8}\\) and \\(0.25\\) are equal, and \\(12.5\\%\\) is smaller.",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the denominator \\(8\\) to \\(4\\), turning \\(\\frac{1}{8}\\) into \\(\\frac{1}{4}\\), which is \\(0.25\\).",
        "remediation": "\\(\\frac{1}{8}\\) is \\(0.125\\), so it equals \\(12.5\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "T",
    "question": "\\(90\\) pencils split \\(1 : 2\\); the larger part splits \\(3 : 7\\). Size of the \\(7\\)?",
    "options": [
      {
        "text": "\\(42\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(1 + 2 = 3\\) parts of \\(30\\) make the larger part \\(30 × 2 = 60\\); then \\(3 + 7 = 10\\) parts of \\(60 ÷ 10 = 6\\), so the \\(7\\) is \\(6 × 7 = 42\\)."
      },
      {
        "text": "\\(21\\) pencils",
        "correct": false,
        "feedback": "Chose \\(21\\) pencils. Split the smaller part, \\(30\\), in the second ratio: \\(30 ÷ 10 = 3\\), then \\(3 × 7 = 21\\). The larger part is \\(30 × 2 = 60\\), so a part is \\(60 ÷ 10 = 6\\).",
        "misconceptionId": "G6-RATIO:d14-B"
      },
      {
        "text": "\\(18\\) pencils",
        "correct": false,
        "feedback": "Chose \\(18\\) pencils. Gave the share for the \\(3\\), not the \\(7\\): \\(6 × 3 = 18\\). The \\(7\\) gets \\(6 × 7 = 42\\).",
        "misconceptionId": "G6-RATIOPARTS:d14-C"
      },
      {
        "text": "\\(63\\) pencils",
        "correct": false,
        "feedback": "Chose \\(63\\) pencils. Applied the second ratio to the whole \\(90\\): \\(90 ÷ 10 = 9\\), then \\(9 × 7 = 63\\). The second split is of the larger part, \\(60\\).",
        "misconceptionId": "G6-RATIO:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d14-B",
        "description": "Chose \\(21\\) pencils",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Split the smaller part, \\(30\\), in the second ratio: \\(30 ÷ 10 = 3\\), then \\(3 × 7 = 21\\).",
        "remediation": "The larger part is \\(30 × 2 = 60\\), so a part is \\(60 ÷ 10 = 6\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d14-C",
        "description": "Chose \\(18\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the share for the \\(3\\), not the \\(7\\): \\(6 × 3 = 18\\).",
        "remediation": "The \\(7\\) gets \\(6 × 7 = 42\\)."
      },
      {
        "misconceptionId": "G6-RATIO:d14-D",
        "description": "Chose \\(63\\) pencils",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Applied the second ratio to the whole \\(90\\): \\(90 ÷ 10 = 9\\), then \\(9 × 7 = 63\\).",
        "remediation": "The second split is of the larger part, \\(60\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "tier": "C",
    "question": "Find \\(0.5\\%\\) of ₹\\(180\\).",
    "options": [
      {
        "text": "₹\\(9\\)",
        "correct": false,
        "feedback": "Chose ₹\\(9\\). Read \\(0.5\\%\\) as \\(5\\%\\): \\(180 ÷ 20 = 9\\), but \\(0.5\\%\\) is ten times smaller than \\(5\\%\\).",
        "misconceptionId": "G6-PERCENT:d15-A"
      },
      {
        "text": "₹\\(1.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1.80\\). Stopped after \\(1\\%\\): \\(180 ÷ 100 = 1.8\\), but \\(0.5\\%\\) is only half of \\(1\\%\\).",
        "misconceptionId": "G6-PERCENT:d15-B"
      },
      {
        "text": "₹\\(0.18\\)",
        "correct": false,
        "feedback": "Chose ₹\\(0.18\\). Divided by \\(1000\\): \\(180 ÷ 1000 = 0.18\\), but \\(0.5\\%\\) is \\(5\\) in every \\(1000\\), so five of those.",
        "misconceptionId": "G6-PERCENT:d15-C"
      },
      {
        "text": "₹\\(0.90\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) is \\(180 ÷ 100 = 1.8\\), and \\(0.5\\%\\) is half of \\(1\\%\\): \\(1.8 ÷ 2 = 0.9\\)."
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6, extended here to a percentage below \\(1\\%\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d15-A",
        "description": "Chose ₹\\(9\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(0.5\\%\\) as \\(5\\%\\): \\(180 ÷ 20 = 9\\), but \\(0.5\\%\\) is ten times smaller than \\(5\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-B",
        "description": "Chose ₹\\(1.80\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped after \\(1\\%\\): \\(180 ÷ 100 = 1.8\\), but \\(0.5\\%\\) is only half of \\(1\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-C",
        "description": "Chose ₹\\(0.18\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(1000\\): \\(180 ÷ 1000 = 0.18\\), but \\(0.5\\%\\) is \\(5\\) in every \\(1000\\), so five of those.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "tier": "S",
    "question": "\\(3\\) cups of rice need \\(5\\) of water. Water for \\(12\\) cups of rice?",
    "options": [
      {
        "text": "\\(14\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(14\\) cups of water. Added the extra \\(9\\) cups of rice to the water: \\(5 + 9 = 14\\), instead of multiplying. \\(12\\) is \\(4\\) times \\(3\\), so the water is \\(5 × 4 = 20\\) cups.",
        "misconceptionId": "G6-SHIFT10:d16-A"
      },
      {
        "text": "\\(20\\) cups of water",
        "correct": true,
        "feedback": "Correct. \\(12\\) is \\(4\\) times \\(3\\), so the water is \\(4\\) times as much: \\(5 × 4 = 20\\) cups."
      },
      {
        "text": "\\(15\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(15\\) cups of water. Multiplied the water by the \\(3\\) cups of rice: \\(5 × 3 = 15\\), not by the \\(4\\) that takes \\(3\\) to \\(12\\). \\(5 × 4 = 20\\) cups.",
        "misconceptionId": "G6-UNITARY:d16-C"
      },
      {
        "text": "\\(7.2\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(7.2\\) cups of water. Multiplied \\(12\\) by \\(3\\) and divided by \\(5\\), the wrong way round: \\(12 × 3 = 36\\), and \\(36 ÷ 5 = 7.2\\). \\(12\\) is \\(4\\) times \\(3\\), so \\(5 × 4 = 20\\) cups.",
        "misconceptionId": "G6-ROUND:d16-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d16-A",
        "description": "Chose \\(14\\) cups of water",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the extra \\(9\\) cups of rice to the water: \\(5 + 9 = 14\\), instead of multiplying.",
        "remediation": "\\(12\\) is \\(4\\) times \\(3\\), so the water is \\(5 × 4 = 20\\) cups."
      },
      {
        "misconceptionId": "G6-UNITARY:d16-C",
        "description": "Chose \\(15\\) cups of water",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Multiplied the water by the \\(3\\) cups of rice: \\(5 × 3 = 15\\), not by the \\(4\\) that takes \\(3\\) to \\(12\\).",
        "remediation": "\\(5 × 4 = 20\\) cups."
      },
      {
        "misconceptionId": "G6-ROUND:d16-D",
        "description": "Chose \\(7.2\\) cups of water",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(12\\) by \\(3\\) and divided by \\(5\\), the wrong way round: \\(12 × 3 = 36\\), and \\(36 ÷ 5 = 7.2\\).",
        "remediation": "\\(12\\) is \\(4\\) times \\(3\\), so \\(5 × 4 = 20\\) cups."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "tier": "H",
    "question": "A \\(2\\) m ribbon: \\(60\\) cm is blue, the rest red. Write red to blue.",
    "options": [
      {
        "text": "\\(7 : 3\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. \\(2\\) \\(m = 200\\) cm, red = \\(200 − 60 = 140\\) cm, and \\(140 : 60\\) divides by \\(20\\) to give \\(7 : 3\\)."
      },
      {
        "text": "\\(3 : 10\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(3 : 10\\) (red to blue). Wrote the blue over the whole ribbon, \\(60 : 200 = 3 : 10\\), instead of the red over the blue. Red is the rest: \\(200 − 60 = 140\\), and \\(140 : 60 = 7 : 3\\).",
        "misconceptionId": "G6-WRONGOP:d17-B"
      },
      {
        "text": "\\(2 : 3\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\) (red to blue). Took \\(2\\) m as \\(100\\) cm, so red = \\(100 − 60 = 40\\) and \\(40 : 60 = 2 : 3\\). \\(2\\) m is \\(200\\) cm, so red = \\(140\\) and \\(140 : 60 = 7 : 3\\).",
        "misconceptionId": "G6-UNITCONV:d17-C"
      },
      {
        "text": "\\(3 : 7\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(3 : 7\\) (red to blue). Found red = \\(200 − 60 = 140\\) and wrote the blue first, \\(60 : 140 = 3 : 7\\). Red is named first in red to blue, so it is \\(140 : 60 = 7 : 3\\).",
        "misconceptionId": "G6-RATIOORDER:d17-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d17-B",
        "description": "Chose \\(3 : 10\\) (red to blue)",
        "rootCause": "Wrong Operation Substituted — Wrote the blue over the whole ribbon, \\(60 : 200 = 3 : 10\\), instead of the red over the blue.",
        "remediation": "Red is the rest: \\(200 − 60 = 140\\), and \\(140 : 60 = 7 : 3\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d17-C",
        "description": "Chose \\(2 : 3\\) (red to blue)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took \\(2\\) m as \\(100\\) cm, so red = \\(100 − 60 = 40\\) and \\(40 : 60 = 2 : 3\\).",
        "remediation": "\\(2\\) m is \\(200\\) cm, so red = \\(140\\) and \\(140 : 60 = 7 : 3\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:d17-D",
        "description": "Chose \\(3 : 7\\) (red to blue)",
        "rootCause": "Ratio Written in the Wrong Order — Found red = \\(200 − 60 = 140\\) and wrote the blue first, \\(60 : 140 = 3 : 7\\).",
        "remediation": "Red is named first in red to blue, so it is \\(140 : 60 = 7 : 3\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "tier": "H",
    "question": "Asha and Ben share stickers \\(3 : 5\\). Ben gives Asha \\(8\\), making them equal. Total?",
    "options": [
      {
        "text": "\\(32\\) stickers altogether",
        "correct": false,
        "feedback": "Chose \\(32\\) stickers altogether. Took the \\(8\\) as the whole gap, \\(8 ÷ 2 = 4\\) a part and \\(8 × 4 = 32\\); the gap is \\(8 + 8 = 16\\), so a part is \\(16 ÷ 2 = 8\\).",
        "misconceptionId": "G6-RATIOPARTS:d18-A"
      },
      {
        "text": "\\(128\\) stickers altogether",
        "correct": false,
        "feedback": "Chose \\(128\\) stickers altogether. Took the gap \\(16\\) as one part, \\(8 × 16 = 128\\); the gap is \\(2\\) parts, \\(16 ÷ 2 = 8\\) a part, and \\(8 × 8 = 64\\).",
        "misconceptionId": "G6-RATIOPARTS:d18-B"
      },
      {
        "text": "\\(64\\) stickers altogether",
        "correct": true,
        "feedback": "Correct. Ben gave \\(8\\), so the gap was \\(8 + 8 = 16\\); it is \\(5 − 3 = 2\\) parts, so a part is \\(16 ÷ 2 = 8\\), and \\(8 × 8 = 64\\)."
      },
      {
        "text": "\\(16\\) stickers altogether",
        "correct": false,
        "feedback": "Chose \\(16\\) stickers altogether. Gave the gap as the total, \\(8 + 8 = 16\\); the gap is \\(2\\) parts, so a part is \\(16 ÷ 2 = 8\\), and \\(8 × 8 = 64\\).",
        "misconceptionId": "G6-RATIOPARTS:d18-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems to working back from a transfer.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d18-A",
        "description": "Chose \\(32\\) stickers altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the \\(8\\) as the whole gap, \\(8 ÷ 2 = 4\\) a part and \\(8 × 4 = 32\\); the gap is \\(8 + 8 = 16\\), so a part is \\(16 ÷ 2 = 8\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d18-B",
        "description": "Chose \\(128\\) stickers altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the gap \\(16\\) as one part, \\(8 × 16 = 128\\); the gap is \\(2\\) parts, \\(16 ÷ 2 = 8\\) a part, and \\(8 × 8 = 64\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d18-D",
        "description": "Chose \\(16\\) stickers altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the gap as the total, \\(8 + 8 = 16\\); the gap is \\(2\\) parts, so a part is \\(16 ÷ 2 = 8\\), and \\(8 × 8 = 64\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "tier": "H",
    "question": "Is \\(30\\%\\) of ₹\\(250\\) more than \\(25\\%\\) of ₹\\(320\\), and why?",
    "options": [
      {
        "text": "Yes, because \\(30\\%\\) is more than \\(25\\%\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(30\\%\\) is more than \\(25\\%\\). Compared only the percentages, \\(30\\) and \\(25\\), but they are of different amounts: \\(30\\%\\) of ₹\\(250\\) is \\(75\\) and \\(25\\%\\) of ₹\\(320\\) is \\(80\\).",
        "misconceptionId": "G6-PERCENT:d19-A"
      },
      {
        "text": "No, because ₹\\(320\\) is more than ₹\\(250\\)",
        "correct": false,
        "feedback": "Chose No, because ₹\\(320\\) is more than ₹\\(250\\). Compared only the two amounts, ₹\\(320\\) and ₹\\(250\\), but each percentage must be found: \\(75\\) and \\(80\\).",
        "misconceptionId": "G6-PERCENT:d19-B"
      },
      {
        "text": "Yes, because ₹\\(75\\) is more than ₹\\(64\\)",
        "correct": false,
        "feedback": "Chose Yes, because ₹\\(75\\) is more than ₹\\(64\\). Divided \\(320\\) by \\(5\\) for \\(25\\%\\): \\(320 ÷ 5 = 64\\), but \\(25\\%\\) is a quarter, \\(320 ÷ 4 = 80\\), and \\(75\\) is less than \\(80\\).",
        "misconceptionId": "G6-PERCENT:d19-C"
      },
      {
        "text": "No, because ₹\\(75\\) is less than ₹\\(80\\)",
        "correct": true,
        "feedback": "Correct. \\(30\\%\\) of \\(250\\): \\(250 ÷ 10 = 25\\) and \\(25 × 3 = 75\\); \\(25\\%\\) of \\(320\\): \\(320 ÷ 4 = 80\\); so \\(75\\) is less than \\(80\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d19-A",
        "description": "Chose Yes, because \\(30\\%\\) is more than \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared only the percentages, \\(30\\) and \\(25\\), but they are of different amounts: \\(30\\%\\) of ₹\\(250\\) is \\(75\\) and \\(25\\%\\) of ₹\\(320\\) is \\(80\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-B",
        "description": "Chose No, because ₹\\(320\\) is more than ₹\\(250\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared only the two amounts, ₹\\(320\\) and ₹\\(250\\), but each percentage must be found: \\(75\\) and \\(80\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-C",
        "description": "Chose Yes, because ₹\\(75\\) is more than ₹\\(64\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(320\\) by \\(5\\) for \\(25\\%\\): \\(320 ÷ 5 = 64\\), but \\(25\\%\\) is a quarter, \\(320 ÷ 4 = 80\\), and \\(75\\) is less than \\(80\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "tier": "H",
    "question": "A: ₹\\(135\\) for \\(3\\) kg. B: ₹\\(260\\) for \\(5\\) kg. Difference in price per kg?",
    "options": [
      {
        "text": "₹\\(125\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(125\\) per kg. Subtracted the two total prices, \\(260 − 135 = 125\\), instead of comparing the price per kg. A is \\(135 ÷ 3 = 45\\) and B is \\(260 ÷ 5 = 52\\), so the difference is \\(7\\).",
        "misconceptionId": "G6-WRONGOP:d20-A"
      },
      {
        "text": "₹\\(7\\) per kg",
        "correct": true,
        "feedback": "Correct. A is \\(135 ÷ 3 = 45\\) per kg and B is \\(260 ÷ 5 = 52\\) per kg, so the difference is \\(52 − 45 =\\) ₹\\(7\\) per kg."
      },
      {
        "text": "₹\\(52\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(52\\) per kg. Found the price per kg of B, \\(260 ÷ 5 = 52\\), and stopped without A, \\(135 ÷ 3 = 45\\). The difference is \\(52 − 45 = 7\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-C"
      },
      {
        "text": "₹\\(2\\) per kg",
        "correct": false,
        "feedback": "Chose ₹\\(2\\) per kg. Subtracted the weights, \\(5 − 3 = 2\\), and gave that as rupees. A is \\(135 ÷ 3 = 45\\) per kg and B is \\(260 ÷ 5 = 52\\) per kg, so the difference is \\(52 − 45 = 7\\).",
        "misconceptionId": "G6-UNITARY:d20-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-A",
        "description": "Chose ₹\\(125\\) per kg",
        "rootCause": "Wrong Operation Substituted — Subtracted the two total prices, \\(260 − 135 = 125\\), instead of comparing the price per kg.",
        "remediation": "A is \\(135 ÷ 3 = 45\\) and B is \\(260 ÷ 5 = 52\\), so the difference is \\(7\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-C",
        "description": "Chose ₹\\(52\\) per kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the price per kg of B, \\(260 ÷ 5 = 52\\), and stopped without A, \\(135 ÷ 3 = 45\\).",
        "remediation": "The difference is \\(52 − 45 = 7\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:d20-D",
        "description": "Chose ₹\\(2\\) per kg",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the weights, \\(5 − 3 = 2\\), and gave that as rupees.",
        "remediation": "A is \\(135 ÷ 3 = 45\\) per kg and B is \\(260 ÷ 5 = 52\\) per kg, so the difference is \\(52 − 45 = 7\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A \\(0.6\\) kg bag: \\(250\\) g is sugar, the rest flour. Write flour to sugar.",
    "options": [
      {
        "text": "\\(5 : 7\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(5 : 7\\) (flour to sugar). Found flour = \\(600 − 250 = 350\\) but wrote the sugar first, \\(250 : 350 = 5 : 7\\). Flour is named first, so it is \\(350 : 250 = 7 : 5\\).",
        "misconceptionId": "G6-RATIOORDER:r1-A"
      },
      {
        "text": "\\(17 : 5\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(17 : 5\\) (flour to sugar). Added the sugar to the bag, \\(600 + 250 = 850\\), to get the flour, and \\(850 : 250 = 17 : 5\\). The rest means taking away: \\(600 − 250 = 350\\).",
        "misconceptionId": "G6-OTHER:r1-B"
      },
      {
        "text": "\\(7 : 5\\) (flour to sugar)",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) kg = \\(600\\) g, flour = \\(600 − 250 = 350\\) g, and \\(350 : 250\\) divides by \\(50\\) to give \\(7 : 5\\)."
      },
      {
        "text": "\\(12 : 5\\) (flour to sugar)",
        "correct": false,
        "feedback": "Chose \\(12 : 5\\) (flour to sugar). Used the whole bag as the flour, \\(600 : 250 = 12 : 5\\), without taking the sugar out. The flour is the rest, \\(600 − 250 = 350\\), so \\(350 : 250 = 7 : 5\\).",
        "misconceptionId": "G6-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the rest of a quantity in another unit before writing a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:r1-A",
        "description": "Chose \\(5 : 7\\) (flour to sugar)",
        "rootCause": "Ratio Written in the Wrong Order — Found flour = \\(600 − 250 = 350\\) but wrote the sugar first, \\(250 : 350 = 5 : 7\\).",
        "remediation": "Flour is named first, so it is \\(350 : 250 = 7 : 5\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r1-B",
        "description": "Chose \\(17 : 5\\) (flour to sugar)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the sugar to the bag, \\(600 + 250 = 850\\), to get the flour, and \\(850 : 250 = 17 : 5\\).",
        "remediation": "The rest means taking away: \\(600 − 250 = 350\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r1-D",
        "description": "Chose \\(12 : 5\\) (flour to sugar)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the whole bag as the flour, \\(600 : 250 = 12 : 5\\), without taking the sugar out.",
        "remediation": "The flour is the rest, \\(600 − 250 = 350\\), so \\(350 : 250 = 7 : 5\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Rani and Sam have money \\(4 : 9\\). Sam gives Rani ₹\\(15\\), making them equal. Total?",
    "options": [
      {
        "text": "₹\\(195\\) altogether",
        "correct": false,
        "feedback": "Chose ₹\\(195\\) altogether. Took the ₹\\(15\\) as one part, \\(13 × 15 = 195\\); the gap is \\(15 + 15 = 30\\), it is \\(5\\) parts, so a part is \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-A"
      },
      {
        "text": "₹\\(54\\) altogether",
        "correct": false,
        "feedback": "Chose ₹\\(54\\) altogether. Found Sam's money only, \\(9 × 6 = 54\\); the total adds Rani's, \\(4 × 6 = 24\\), and \\(54 + 24 = 78\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-B"
      },
      {
        "text": "₹\\(24\\) altogether",
        "correct": false,
        "feedback": "Chose ₹\\(24\\) altogether. Found Rani's money only, \\(4 × 6 = 24\\); the total adds Sam's, \\(9 × 6 = 54\\), and \\(24 + 54 = 78\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-C"
      },
      {
        "text": "₹\\(78\\) altogether",
        "correct": true,
        "feedback": "Correct. The gap is \\(15 + 15 = 30\\), which is \\(9 − 4 = 5\\) parts, so a part is \\(30 ÷ 5 = 6\\) and \\(13 × 6 = 78\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a transfer between two ratio shares to a total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r2-A",
        "description": "Chose ₹\\(195\\) altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the ₹\\(15\\) as one part, \\(13 × 15 = 195\\); the gap is \\(15 + 15 = 30\\), it is \\(5\\) parts, so a part is \\(30 ÷ 5 = 6\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-B",
        "description": "Chose ₹\\(54\\) altogether",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Sam's money only, \\(9 × 6 = 54\\); the total adds Rani's, \\(4 × 6 = 24\\), and \\(54 + 24 = 78\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-C",
        "description": "Chose ₹\\(24\\) altogether",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Rani's money only, \\(4 × 6 = 24\\); the total adds Sam's, \\(9 × 6 = 54\\), and \\(24 + 54 = 78\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Is \\(35\\%\\) of \\(120\\) kg more than \\(40\\%\\) of \\(90\\) kg, and why?",
    "options": [
      {
        "text": "Yes, because \\(42\\) kg is more than \\(36\\) kg",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) of \\(120\\): \\(120 ÷ 10 = 12\\) and \\(12 × 3.5 = 42\\); \\(40\\%\\) of \\(90\\): \\(90 ÷ 10 = 9\\) and \\(9 × 4 = 36\\); so \\(42\\) is more than \\(36\\)."
      },
      {
        "text": "No, because \\(40\\%\\) is more than \\(35\\%\\)",
        "correct": false,
        "feedback": "Chose No, because \\(40\\%\\) is more than \\(35\\%\\). Compared only the percentages, \\(40\\) and \\(35\\), but they are of different amounts: \\(35\\%\\) of \\(120\\) is \\(42\\) and \\(40\\%\\) of \\(90\\) is \\(36\\).",
        "misconceptionId": "G6-PERCENT:r3-B"
      },
      {
        "text": "No, because \\(35\\) kg is less than \\(40\\) kg",
        "correct": false,
        "feedback": "Chose No, because \\(35\\) kg is less than \\(40\\) kg. Took each percentage to mean kilograms, \\(35\\) kg and \\(40\\) kg, but \\(35\\%\\) of \\(120\\) is \\(42\\) kg and \\(40\\%\\) of \\(90\\) is \\(36\\) kg.",
        "misconceptionId": "G6-PERCENT:r3-C"
      },
      {
        "text": "Yes, because \\(85\\) kg is more than \\(50\\) kg",
        "correct": false,
        "feedback": "Chose Yes, because \\(85\\) kg is more than \\(50\\) kg. Subtracted the percentages from the amounts: \\(120 − 35 = 85\\) and \\(90 − 40 = 50\\), but a percentage is a share, not a number to take away.",
        "misconceptionId": "G6-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about two percentages of different amounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r3-B",
        "description": "Chose No, because \\(40\\%\\) is more than \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared only the percentages, \\(40\\) and \\(35\\), but they are of different amounts: \\(35\\%\\) of \\(120\\) is \\(42\\) and \\(40\\%\\) of \\(90\\) is \\(36\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-C",
        "description": "Chose No, because \\(35\\) kg is less than \\(40\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Took each percentage to mean kilograms, \\(35\\) kg and \\(40\\) kg, but \\(35\\%\\) of \\(120\\) is \\(42\\) kg and \\(40\\%\\) of \\(90\\) is \\(36\\) kg.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-D",
        "description": "Chose Yes, because \\(85\\) kg is more than \\(50\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentages from the amounts: \\(120 − 35 = 85\\) and \\(90 − 40 = 50\\), but a percentage is a share, not a number to take away.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A ₹\\(800\\) jacket has \\(25\\%\\) off. \\(15\\%\\) of the sale price is paid now. How many rupees remain?",
    "options": [
      {
        "text": "₹\\(585\\)",
        "correct": false,
        "feedback": "Chose ₹\\(585\\). Took \\(15\\) rupees off the sale price, \\(600 − 15 = 585\\), instead of \\(15\\%\\) of it; \\(15\\%\\) of \\(600\\) is \\(90\\) and \\(600 − 90 = 510\\).",
        "misconceptionId": "G6-PERCENT:r4-A"
      },
      {
        "text": "₹\\(510\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of \\(800\\) is \\(200\\), so the sale price is \\(800 − 200 = 600\\); \\(15\\%\\) of \\(600\\) is \\(90\\); \\(600 − 90 = 510\\)."
      },
      {
        "text": "₹\\(200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(200\\). Gave the discount, \\(25\\%\\) of \\(800 = 200\\), and stopped; the sale price is \\(800 − 200 = 600\\), \\(15\\%\\) of \\(600\\) is \\(90\\), and \\(600 − 90 = 510\\).",
        "misconceptionId": "G6-PERCENT:r4-C"
      },
      {
        "text": "₹\\(480\\)",
        "correct": false,
        "feedback": "Chose ₹\\(480\\). Took \\(15\\%\\) of the original price, \\(15\\%\\) of \\(800 = 120\\), and \\(600 − 120 = 480\\), but the \\(15\\%\\) is of the sale price, ₹\\(600\\).",
        "misconceptionId": "G6-PERCENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a percentage of a discounted price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r4-A",
        "description": "Chose ₹\\(585\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(15\\) rupees off the sale price, \\(600 − 15 = 585\\), instead of \\(15\\%\\) of it; \\(15\\%\\) of \\(600\\) is \\(90\\) and \\(600 − 90 = 510\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r4-C",
        "description": "Chose ₹\\(200\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the discount, \\(25\\%\\) of \\(800 = 200\\), and stopped; the sale price is \\(800 − 200 = 600\\), \\(15\\%\\) of \\(600\\) is \\(90\\), and \\(600 − 90 = 510\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r4-D",
        "description": "Chose ₹\\(480\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(15\\%\\) of the original price, \\(15\\%\\) of \\(800 = 120\\), and \\(600 − 120 = 480\\), but the \\(15\\%\\) is of the sale price, ₹\\(600\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A car used \\(8\\) litres for \\(96\\) km. How many more litres for \\(144\\) km?",
    "options": [
      {
        "text": "\\(12\\) more litres",
        "correct": false,
        "feedback": "Chose \\(12\\) more litres. Found the litres for \\(144\\) km, \\(144 ÷ 12 = 12\\), and stopped without taking away the \\(8\\) litres already used; \\(12 − 8 = 4\\).",
        "misconceptionId": "G6-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(18\\) more litres",
        "correct": false,
        "feedback": "Chose \\(18\\) more litres. Divided \\(144\\) by the \\(8\\) litres: \\(144 ÷ 8 = 18\\), instead of by the \\(12\\) km each litre gives; \\(144 ÷ 12 = 12\\) litres, and \\(12 − 8 = 4\\).",
        "misconceptionId": "G6-WRONGOP:r5-B"
      },
      {
        "text": "\\(48\\) more litres",
        "correct": false,
        "feedback": "Chose \\(48\\) more litres. Subtracted the distances, \\(144 − 96 = 48\\), and gave that as litres; \\(96 ÷ 8 = 12\\) km per litre, so \\(144\\) km needs \\(12\\) litres, and \\(12 − 8 = 4\\).",
        "misconceptionId": "G6-UNITARY:r5-C"
      },
      {
        "text": "\\(4\\) more litres",
        "correct": true,
        "feedback": "Correct. \\(96 ÷ 8 = 12\\) km per litre, so \\(144\\) km needs \\(144 ÷ 12 = 12\\) litres, and \\(12 − 8 = 4\\) more litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding extra cups for a bigger recipe.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r5-A",
        "description": "Chose \\(12\\) more litres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the litres for \\(144\\) km, \\(144 ÷ 12 = 12\\), and stopped without taking away the \\(8\\) litres already used; \\(12 − 8 = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r5-B",
        "description": "Chose \\(18\\) more litres",
        "rootCause": "Wrong Operation Substituted — Divided \\(144\\) by the \\(8\\) litres: \\(144 ÷ 8 = 18\\), instead of by the \\(12\\) km each litre gives; \\(144 ÷ 12 = 12\\) litres, and \\(12 − 8 = 4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-UNITARY:r5-C",
        "description": "Chose \\(48\\) more litres",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the distances, \\(144 − 96 = 48\\), and gave that as litres; \\(96 ÷ 8 = 12\\) km per litre, so \\(144\\) km needs \\(12\\) litres, and \\(12 − 8 = 4\\).",
        "remediation": "Find the amount for one (one kg, one litre, one hour) by dividing, then multiply by how many you need."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "\\(3\\) red tiles per \\(5\\) blue; \\(96\\) tiles; \\(25\\%\\) of blue crack. How many crack?",
    "options": [
      {
        "text": "\\(24\\) cracked",
        "correct": false,
        "feedback": "Chose \\(24\\) cracked. Took \\(25\\%\\) of all \\(96\\) tiles, \\(96 ÷ 4 = 24\\), instead of the blue; the blue are \\(5 × 12 = 60\\), and \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G6-PERCENT:r6-A"
      },
      {
        "text": "\\(15\\) cracked",
        "correct": true,
        "feedback": "Correct. One part is \\(96 ÷ 8 = 12\\), so the blue are \\(5 × 12 = 60\\); \\(25\\%\\) of \\(60\\) is \\(60 ÷ 4 = 15\\)."
      },
      {
        "text": "\\(12\\) cracked",
        "correct": false,
        "feedback": "Chose \\(12\\) cracked. Gave the value of one part, \\(96 ÷ 8 = 12\\), as the cracked tiles; the blue are \\(5 × 12 = 60\\), and \\(25\\%\\) of \\(60\\) is \\(15\\).",
        "misconceptionId": "G6-PERCENT:r6-C"
      },
      {
        "text": "\\(30\\) cracked",
        "correct": false,
        "feedback": "Chose \\(30\\) cracked. Took \\(25\\%\\) as a half, \\(60 ÷ 2 = 30\\); \\(25\\%\\) is a quarter, \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G6-PERCENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a percentage of one share of a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r6-A",
        "description": "Chose \\(24\\) cracked",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of all \\(96\\) tiles, \\(96 ÷ 4 = 24\\), instead of the blue; the blue are \\(5 × 12 = 60\\), and \\(60 ÷ 4 = 15\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r6-C",
        "description": "Chose \\(12\\) cracked",
        "rootCause": "Percentage Read as a Plain Number — Gave the value of one part, \\(96 ÷ 8 = 12\\), as the cracked tiles; the blue are \\(5 × 12 = 60\\), and \\(25\\%\\) of \\(60\\) is \\(15\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r6-D",
        "description": "Chose \\(30\\) cracked",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) as a half, \\(60 ÷ 2 = 30\\); \\(25\\%\\) is a quarter, \\(60 ÷ 4 = 15\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Dev says \\(50\\%\\) of ₹\\(90\\) is ₹\\(45\\) and \\(5\\%\\) is ₹\\(9\\). Which is wrong?",
    "options": [
      {
        "text": "Only the \\(5\\%\\) amount",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) is half: \\(90 ÷ 2 = 45\\), so that is right; \\(5\\%\\) is half of \\(10\\%\\): \\(90 ÷ 10 = 9\\) and \\(9 ÷ 2 = 4.5\\), not \\(9\\), so the \\(5\\%\\) amount is wrong."
      },
      {
        "text": "Only the \\(50\\%\\) amount",
        "correct": false,
        "feedback": "Chose Only the \\(50\\%\\) amount. Divided by \\(100\\) for \\(50\\%\\): \\(90 ÷ 100 = 0.9\\), so judged \\(45\\) wrong, but \\(50\\%\\) is half: \\(90 ÷ 2 = 45\\), so that amount is right.",
        "misconceptionId": "G6-PERCENT:r7-B"
      },
      {
        "text": "Both amounts",
        "correct": false,
        "feedback": "Chose Both amounts. Subtracted each percentage from \\(90\\): \\(90 − 50 = 40\\) and \\(90 − 5 = 85\\), which match neither claim, but a percentage is a share, and \\(50\\%\\) really is \\(45\\).",
        "misconceptionId": "G6-PERCENT:r7-C"
      },
      {
        "text": "Neither amount",
        "correct": false,
        "feedback": "Chose Neither amount. Took \\(5\\%\\) to mean \\(10\\%\\): \\(90 ÷ 10 = 9\\), which matches Dev, but \\(5\\%\\) is half of \\(10\\%\\), so \\(9 ÷ 2 = 4.5\\).",
        "misconceptionId": "G6-PERCENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the wrong amount in two percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r7-B",
        "description": "Chose Only the \\(50\\%\\) amount",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\) for \\(50\\%\\): \\(90 ÷ 100 = 0.9\\), so judged \\(45\\) wrong, but \\(50\\%\\) is half: \\(90 ÷ 2 = 45\\), so that amount is right.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r7-C",
        "description": "Chose Both amounts",
        "rootCause": "Percentage Read as a Plain Number — Subtracted each percentage from \\(90\\): \\(90 − 50 = 40\\) and \\(90 − 5 = 85\\), which match neither claim, but a percentage is a share, and \\(50\\%\\) really is \\(45\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r7-D",
        "description": "Chose Neither amount",
        "rootCause": "Percentage Read as a Plain Number — Took \\(5\\%\\) to mean \\(10\\%\\): \\(90 ÷ 10 = 9\\), which matches Dev, but \\(5\\%\\) is half of \\(10\\%\\), so \\(9 ÷ 2 = 4.5\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Gym: ₹\\(200\\) joining plus ₹\\(50\\) per visit. Direct proportion, and why?",
    "options": [
      {
        "text": "Yes, more visits always cost more",
        "correct": false,
        "feedback": "Chose Yes because more visits always cost more. Mistook rising for proportional: \\(1\\) visit costs \\(200 + 50 = 250\\) and \\(2\\) visits cost \\(200 + 100 = 300\\), which is not double \\(250\\).",
        "misconceptionId": "G6-OTHER:r8-A"
      },
      {
        "text": "No, any cost with two parts is never proportional",
        "correct": false,
        "feedback": "Chose No because any cost with two parts is never proportional. Gave a rule that is not true in general; the test is doubling, and \\(1\\) visit costs \\(250\\) while \\(2\\) visits cost \\(300\\), which is not double \\(250\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-B"
      },
      {
        "text": "No, doubling the visits does not double the cost, because of the ₹\\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) visit costs \\(200 + 50 = 250\\) and \\(2\\) visits cost \\(200 + 100 = 300\\), which is not double \\(250\\)."
      },
      {
        "text": "Yes, every visit costs the same ₹\\(50\\)",
        "correct": false,
        "feedback": "Chose Yes because every visit costs the same ₹\\(50\\). Left out the ₹\\(200\\) joining fee: \\(1\\) visit costs \\(250\\), not \\(50\\), and \\(2\\) visits cost \\(300\\), which is not double \\(250\\).",
        "misconceptionId": "G6-INCOMPLETE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fare with a start charge.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r8-A",
        "description": "Chose Yes, more visits always cost more",
        "rootCause": "Not Yet Grouped (Grade 6) — Mistook rising for proportional: \\(1\\) visit costs \\(200 + 50 = 250\\) and \\(2\\) visits cost \\(200 + 100 = 300\\), which is not double \\(250\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-B",
        "description": "Chose No, any cost with two parts is never proportional",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Gave a rule that is not true in general; the test is doubling, and \\(1\\) visit costs \\(250\\) while \\(2\\) visits cost \\(300\\), which is not double \\(250\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r8-D",
        "description": "Chose Yes, every visit costs the same ₹\\(50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the ₹\\(200\\) joining fee: \\(1\\) visit costs \\(250\\), not \\(50\\), and \\(2\\) visits cost \\(300\\), which is not double \\(250\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Tank A is \\(2.5\\%\\) full, B \\(\\frac{1}{40}\\) full, C \\(0.25\\) full. Which two match?",
    "options": [
      {
        "text": "A and C",
        "correct": false,
        "feedback": "Chose A and C. Divided \\(2.5\\) by \\(10\\) to get \\(0.25\\) instead of dividing by \\(100\\). \\(2.5 ÷ 100 = 0.025\\), which is not \\(0.25\\).",
        "misconceptionId": "G6-OPSWAP:r9-A"
      },
      {
        "text": "A and B",
        "correct": true,
        "feedback": "Correct. \\(2.5\\% = 2.5 ÷ 100 = 0.025\\) and \\(\\frac{1}{40} = 1 ÷ 40 = 0.025\\), while \\(0.25\\) is ten times larger, so A and B match."
      },
      {
        "text": "B and C",
        "correct": false,
        "feedback": "Chose B and C. Dropped the \\(0\\) from \\(\\frac{1}{40}\\) and read it as \\(\\frac{1}{4} = 0.25\\). \\(\\frac{1}{40}\\) is \\(0.025\\), which is not \\(0.25\\).",
        "misconceptionId": "G6-OTHER:r9-C"
      },
      {
        "text": "All three match",
        "correct": false,
        "feedback": "Chose All three match. Matched the digits \\(2\\) and \\(5\\) in each and ignored where the point sits. \\(0.25\\) is ten times \\(0.025\\), so C differs.",
        "misconceptionId": "G6-DECPLACE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which of three mixed forms are equal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r9-A",
        "description": "Chose A and C",
        "rootCause": "Wrong Operation Substituted — Divided \\(2.5\\) by \\(10\\) to get \\(0.25\\) instead of dividing by \\(100\\).",
        "remediation": "\\(2.5 ÷ 100 = 0.025\\), which is not \\(0.25\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r9-C",
        "description": "Chose B and C",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the \\(0\\) from \\(\\frac{1}{40}\\) and read it as \\(\\frac{1}{4} = 0.25\\).",
        "remediation": "\\(\\frac{1}{40}\\) is \\(0.025\\), which is not \\(0.25\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r9-D",
        "description": "Chose All three match",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Matched the digits \\(2\\) and \\(5\\) in each and ignored where the point sits.",
        "remediation": "\\(0.25\\) is ten times \\(0.025\\), so C differs."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "₹\\(150\\) splits \\(1 : 4\\); its smaller part splits \\(2 : 3\\). How much is the \\(3\\)?",
    "options": [
      {
        "text": "₹\\(90\\) (the \\(3\\))",
        "correct": false,
        "feedback": "Chose ₹\\(90\\) (the \\(3\\)). Read the \\(2 : 3\\) split as belonging to the full ₹\\(150\\), so five parts came to \\(150 ÷ 5 = 30\\) each, and three of them \\(30 × 3 = 90\\). Only the smaller part, ₹\\(30\\), is split again.",
        "misconceptionId": "G6-RATIOPARTS:r10-A"
      },
      {
        "text": "₹\\(72\\) (the \\(3\\))",
        "correct": false,
        "feedback": "Chose ₹\\(72\\) (the \\(3\\)). Picked the larger first-stage part, \\(120\\), for the second split: \\(120 ÷ 5 = 24\\) a part, then \\(24 × 3 = 72\\). The question says the smaller part, so the ₹\\(30\\) is cut into parts of \\(30 ÷ 5 = 6\\).",
        "misconceptionId": "G6-COMPARE:r10-B"
      },
      {
        "text": "₹\\(18\\) (the \\(3\\))",
        "correct": true,
        "feedback": "Correct. \\(1 + 4 = 5\\) parts of \\(150 ÷ 5 = 30\\) make the smaller part \\(30\\); then \\(2 + 3 = 5\\) parts of \\(30 ÷ 5 = 6\\), so the \\(3\\) is \\(6 × 3 = 18\\)."
      },
      {
        "text": "₹\\(30\\) (the \\(3\\))",
        "correct": false,
        "feedback": "Chose ₹\\(30\\) (the \\(3\\)). Handed back the smaller part from the first split without cutting it again: \\(150 ÷ 5 = 30\\). That ₹\\(30\\) is the whole of the \\(2 : 3\\) split, not the \\(3\\)'s share.",
        "misconceptionId": "G6-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a share again in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r10-A",
        "description": "Chose ₹\\(90\\) (the \\(3\\))",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Read the \\(2 : 3\\) split as belonging to the full ₹\\(150\\), so five parts came to \\(150 ÷ 5 = 30\\) each, and three of them \\(30 × 3 = 90\\).",
        "remediation": "Only the smaller part, ₹\\(30\\), is split again."
      },
      {
        "misconceptionId": "G6-COMPARE:r10-B",
        "description": "Chose ₹\\(72\\) (the \\(3\\))",
        "rootCause": "Values Not Actually Compared — Picked the larger first-stage part, \\(120\\), for the second split: \\(120 ÷ 5 = 24\\) a part, then \\(24 × 3 = 72\\).",
        "remediation": "The question says the smaller part, so the ₹\\(30\\) is cut into parts of \\(30 ÷ 5 = 6\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r10-D",
        "description": "Chose ₹\\(30\\) (the \\(3\\))",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Handed back the smaller part from the first split without cutting it again: \\(150 ÷ 5 = 30\\).",
        "remediation": "That ₹\\(30\\) is the whole of the \\(2 : 3\\) split, not the \\(3\\)'s share."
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
  title: "Percentages, Ratio and Proportion — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every percentages, ratio and proportion cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are longer questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
