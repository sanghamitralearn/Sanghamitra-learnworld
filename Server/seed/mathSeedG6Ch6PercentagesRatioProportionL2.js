// Percentages, Ratio and Proportion — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-percentages-ratio-proportion-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch6PercentagesRatioProportionL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-6-percentages-ratio-proportion";
const CHAPTER_NAME = "Percentages, Ratio and Proportion";
const LEVEL = 2;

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
    "question": "A class of \\(100\\) pupils has \\(64\\) present. What percentage is present?",
    "options": [
      {
        "text": "\\(36\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(36\\%\\) of the class. Counted the pupils who are absent, \\(100 − 64 = 36\\), instead of those present. The \\(64\\) present out of \\(100\\) are \\(64\\%\\).",
        "misconceptionId": "G6-WRONGOP:w1-A"
      },
      {
        "text": "\\(6.4\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(6.4\\%\\) of the class. Divided \\(64\\) by \\(10\\), as if percent meant out of \\(10\\). Percent means out of \\(100\\), so \\(64\\) out of \\(100\\) is \\(64\\%\\).",
        "misconceptionId": "G6-PERCENT:w1-B"
      },
      {
        "text": "\\(64\\%\\) of the class",
        "correct": true,
        "feedback": "Correct. \\(64\\) present out of \\(100\\) pupils is \\(64\\) in every \\(100\\), which is \\(64\\%\\)."
      },
      {
        "text": "\\(0.64\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(0.64\\%\\) of the class. Turned \\(\\frac{64}{100}\\) into the decimal \\(0.64\\) and then kept a percent sign. \\(64\\) out of \\(100\\) is already \\(64\\%\\).",
        "misconceptionId": "G6-PERCENT:w1-D"
      }
    ],
    "retryHint": "Compare the number present with the \\(100\\) pupils in the whole class, not with any other number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w1-A",
        "description": "Chose \\(36\\%\\) of the class",
        "rootCause": "Wrong Operation Substituted — Counted the pupils who are absent, \\(100 − 64 = 36\\), instead of those present.",
        "remediation": "The \\(64\\) present out of \\(100\\) are \\(64\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w1-B",
        "description": "Chose \\(6.4\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(64\\) by \\(10\\), as if percent meant out of \\(10\\).",
        "remediation": "Percent means out of \\(100\\), so \\(64\\) out of \\(100\\) is \\(64\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w1-D",
        "description": "Chose \\(0.64\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Turned \\(\\frac{64}{100}\\) into the decimal \\(0.64\\) and then kept a percent sign.",
        "remediation": "\\(64\\) out of \\(100\\) is already \\(64\\%\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "The ratio \\(3 : 2\\) shares \\(45\\) pencils. Each part is worth how many pencils?",
    "options": [
      {
        "text": "\\(9\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(3 + 2 = 5\\) equal parts, and \\(45 ÷ 5 = 9\\)."
      },
      {
        "text": "\\(5\\) pencils",
        "correct": false,
        "feedback": "Chose \\(5\\) pencils. Added the two terms and read the sum as pencils: \\(3 + 2 = 5\\). That is the number of parts; each part is \\(45 ÷ 5 = 9\\).",
        "misconceptionId": "G6-RATIOPARTS:w2-B"
      },
      {
        "text": "\\(15\\) pencils",
        "correct": false,
        "feedback": "Chose \\(15\\) pencils. Divided by the \\(3\\) only, not by all the parts: \\(45 ÷ 3 = 15\\). The parts total \\(3 + 2 = 5\\), so \\(45 ÷ 5 = 9\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(18\\) pencils",
        "correct": false,
        "feedback": "Chose \\(18\\) pencils. Multiplied one part by the \\(2\\), which gives the smaller share: \\(9 × 2 = 18\\). A part is \\(45 ÷ 5 = 9\\).",
        "misconceptionId": "G6-COMPARE:w2-D"
      }
    ],
    "retryHint": "Add the two terms to count the equal parts, then split the pencils over them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w2-B",
        "description": "Chose \\(5\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as pencils: \\(3 + 2 = 5\\).",
        "remediation": "That is the number of parts; each part is \\(45 ÷ 5 = 9\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose \\(15\\) pencils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided by the \\(3\\) only, not by all the parts: \\(45 ÷ 3 = 15\\).",
        "remediation": "The parts total \\(3 + 2 = 5\\), so \\(45 ÷ 5 = 9\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:w2-D",
        "description": "Chose \\(18\\) pencils",
        "rootCause": "Values Not Actually Compared — Multiplied one part by the \\(2\\), which gives the smaller share: \\(9 × 2 = 18\\).",
        "remediation": "A part is \\(45 ÷ 5 = 9\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A can holds \\(38\\) litres of oil. \\(50\\%\\) is used. How many litres?",
    "options": [
      {
        "text": "\\(0.38\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.38\\) litres. Divided by \\(100\\): \\(38 ÷ 100 = 0.38\\), but \\(50\\%\\) is one half, so divide by \\(2\\).",
        "misconceptionId": "G6-PERCENT:w3-A"
      },
      {
        "text": "\\(3.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.8\\) litres. Divided by \\(10\\): \\(38 ÷ 10 = 3.8\\), but that is \\(10\\%\\), and \\(50\\%\\) is one half.",
        "misconceptionId": "G6-PERCENT:w3-B"
      },
      {
        "text": "\\(7.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.6\\) litres. Divided by \\(5\\): \\(38 ÷ 5 = 7.6\\), but that is \\(20\\%\\), and \\(50\\%\\) is one half.",
        "misconceptionId": "G6-PERCENT:w3-C"
      },
      {
        "text": "\\(19\\) litres",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) is one half: \\(38 ÷ 2 = 19\\)."
      }
    ],
    "retryHint": "Think of what fraction of the whole is \\(50\\) in every \\(100\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w3-A",
        "description": "Chose \\(0.38\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(38 ÷ 100 = 0.38\\), but \\(50\\%\\) is one half, so divide by \\(2\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-B",
        "description": "Chose \\(3.8\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(10\\): \\(38 ÷ 10 = 3.8\\), but that is \\(10\\%\\), and \\(50\\%\\) is one half.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-C",
        "description": "Chose \\(7.6\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\): \\(38 ÷ 5 = 7.6\\), but that is \\(20\\%\\), and \\(50\\%\\) is one half.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Meera reads \\(150\\) pages in \\(5\\) hours. How many pages per hour?",
    "options": [
      {
        "text": "\\(750\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(750\\) pages per hour. Multiplied \\(150\\) by \\(5\\): \\(150 × 5 = 750\\). One hour is a fifth of \\(5\\) hours, so \\(150 ÷ 5 = 30\\) pages per hour.",
        "misconceptionId": "G6-UNITARY:w4-A"
      },
      {
        "text": "\\(30\\) pages per hour",
        "correct": true,
        "feedback": "Correct. One hour is a fifth of \\(5\\) hours, so divide: \\(150 ÷ 5 = 30\\) pages per hour."
      },
      {
        "text": "\\(3\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(3\\) pages per hour. Divided \\(15\\) by \\(5\\) and ignored the zero in \\(150\\). \\(150 ÷ 5 = 30\\) pages per hour.",
        "misconceptionId": "G6-DECCOMPARE:w4-C"
      },
      {
        "text": "\\(75\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(75\\) pages per hour. Halved the pages, \\(150 ÷ 2 = 75\\), instead of dividing by the \\(5\\) hours. \\(150 ÷ 5 = 30\\) pages per hour.",
        "misconceptionId": "G6-HALFDOUBLE:w4-D"
      }
    ],
    "retryHint": "Ask how many pages fit in one of the \\(5\\) equal hours, then divide.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:w4-A",
        "description": "Chose \\(750\\) pages per hour",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Multiplied \\(150\\) by \\(5\\): \\(150 × 5 = 750\\).",
        "remediation": "One hour is a fifth of \\(5\\) hours, so \\(150 ÷ 5 = 30\\) pages per hour."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w4-C",
        "description": "Chose \\(3\\) pages per hour",
        "rootCause": "Decimals Compared as Whole Numbers — Divided \\(15\\) by \\(5\\) and ignored the zero in \\(150\\).",
        "remediation": "\\(150 ÷ 5 = 30\\) pages per hour."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w4-D",
        "description": "Chose \\(75\\) pages per hour",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the pages, \\(150 ÷ 2 = 75\\), instead of dividing by the \\(5\\) hours.",
        "remediation": "\\(150 ÷ 5 = 30\\) pages per hour."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A class has \\(14\\) girls and \\(9\\) boys. Write girls to boys.",
    "options": [
      {
        "text": "\\(9 : 14\\) (girls to boys)",
        "correct": false,
        "feedback": "Chose \\(9 : 14\\) (girls to boys). Wrote the boys first because the count \\(9\\) is mentioned last and read backwards. Girls come first in girls to boys, so it is \\(14 : 9\\).",
        "misconceptionId": "G6-RATIOORDER:w5-A"
      },
      {
        "text": "\\(14 : 23\\) (girls to boys)",
        "correct": false,
        "feedback": "Chose \\(14 : 23\\) (girls to boys). Added the counts, \\(14 + 9 = 23\\), and used the total as the boys term. The second term is the \\(9\\) boys, so it is \\(14 : 9\\).",
        "misconceptionId": "G6-RATIOPARTS:w5-B"
      },
      {
        "text": "\\(5 : 9\\) (girls to boys)",
        "correct": false,
        "feedback": "Chose \\(5 : 9\\) (girls to boys). Subtracted the counts, \\(14 − 9 = 5\\), and used the difference as the girls term. The first term is the \\(14\\) girls, so it is \\(14 : 9\\).",
        "misconceptionId": "G6-RATIOPARTS:w5-C"
      },
      {
        "text": "\\(14 : 9\\) (girls to boys)",
        "correct": true,
        "feedback": "Correct. Girls are named first, so write the \\(14\\) girls then the \\(9\\) boys: \\(14 : 9\\)."
      }
    ],
    "retryHint": "Decide which quantity the question names first and put its number first; do not add or subtract the counts.",
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:w5-A",
        "description": "Chose \\(9 : 14\\) (girls to boys)",
        "rootCause": "Ratio Written in the Wrong Order — Wrote the boys first because the count \\(9\\) is mentioned last and read backwards.",
        "remediation": "Girls come first in girls to boys, so it is \\(14 : 9\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w5-B",
        "description": "Chose \\(14 : 23\\) (girls to boys)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the counts, \\(14 + 9 = 23\\), and used the total as the boys term.",
        "remediation": "The second term is the \\(9\\) boys, so it is \\(14 : 9\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w5-C",
        "description": "Chose \\(5 : 9\\) (girls to boys)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the counts, \\(14 − 9 = 5\\), and used the difference as the girls term.",
        "remediation": "The first term is the \\(14\\) girls, so it is \\(14 : 9\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A bag costs ₹\\(240\\). What is the price after a \\(25\\%\\) discount?",
    "options": [
      {
        "text": "₹\\(215\\)",
        "correct": false,
        "feedback": "Chose ₹\\(215\\). Subtracted \\(25\\) as rupees, \\(240 − 25 = 215\\); \\(25\\%\\) of \\(240\\) is \\(240 ÷ 4 = 60\\), and \\(240 − 60 = 180\\).",
        "misconceptionId": "G6-PERCENT:w6-A"
      },
      {
        "text": "₹\\(60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(60\\). Took \\(25\\%\\) of \\(240\\), \\(240 ÷ 4 = 60\\), and gave the discount as the price; the price is what is left, \\(240 − 60 = 180\\).",
        "misconceptionId": "G6-PERCENT:w6-B"
      },
      {
        "text": "₹\\(180\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of ₹\\(240\\) is \\(240 ÷ 4 = 60\\), then \\(240 − 60 = 180\\)."
      },
      {
        "text": "₹\\(192\\)",
        "correct": false,
        "feedback": "Chose ₹\\(192\\). Took \\(25\\%\\) as ÷ \\(5\\), \\(240 ÷ 5 = 48\\), and subtracted, \\(240 − 48 = 192\\); \\(25\\%\\) is ÷ \\(4\\), \\(240 ÷ 4 = 60\\), and \\(240 − 60 = 180\\).",
        "misconceptionId": "G6-PERCENT:w6-D"
      }
    ],
    "retryHint": "Find one quarter of the price first, then decide whether to add it or take it away.",
    "backward": "Solving simple word problems involving percentages, such as finding discounted prices, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w6-A",
        "description": "Chose ₹\\(215\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(25\\) as rupees, \\(240 − 25 = 215\\); \\(25\\%\\) of \\(240\\) is \\(240 ÷ 4 = 60\\), and \\(240 − 60 = 180\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w6-B",
        "description": "Chose ₹\\(60\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of \\(240\\), \\(240 ÷ 4 = 60\\), and gave the discount as the price; the price is what is left, \\(240 − 60 = 180\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w6-D",
        "description": "Chose ₹\\(192\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) as ÷ \\(5\\), \\(240 ÷ 5 = 48\\), and subtracted, \\(240 − 48 = 192\\); \\(25\\%\\) is ÷ \\(4\\), \\(240 ÷ 4 = 60\\), and \\(240 − 60 = 180\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(10\\%\\) of ₹\\(250\\).",
    "options": [
      {
        "text": "₹\\(25\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is a tenth: \\(250 ÷ 10 = 25\\)."
      },
      {
        "text": "₹\\(240\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240\\). Subtracted \\(10\\) from \\(250\\): \\(250 − 10 = 240\\), but a percentage is a share, not a number to take away.",
        "misconceptionId": "G6-PERCENT:w7-B"
      },
      {
        "text": "₹\\(2.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2.50\\). Divided by \\(100\\): \\(250 ÷ 100 = 2.5\\), but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "misconceptionId": "G6-PERCENT:w7-C"
      },
      {
        "text": "₹\\(10\\)",
        "correct": false,
        "feedback": "Chose ₹\\(10\\). Took \\(10\\%\\) to mean ₹\\(10\\) and ignored the ₹\\(250\\), but \\(10\\%\\) is a tenth of the amount.",
        "misconceptionId": "G6-PERCENT:w7-D"
      }
    ],
    "retryHint": "A tenth is one part when the amount is shared into \\(10\\) equal parts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w7-B",
        "description": "Chose ₹\\(240\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(10\\) from \\(250\\): \\(250 − 10 = 240\\), but a percentage is a share, not a number to take away.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w7-C",
        "description": "Chose ₹\\(2.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(250 ÷ 100 = 2.5\\), but \\(10\\%\\) is a tenth, so divide by \\(10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w7-D",
        "description": "Chose ₹\\(10\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) to mean ₹\\(10\\) and ignored the ₹\\(250\\), but \\(10\\%\\) is a tenth of the amount.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(1\\) kg of grapes costs ₹\\(20\\); \\(2\\) kg cost ₹\\(40\\). What do \\(3\\) kg cost?",
    "options": [
      {
        "text": "₹\\(43\\) for \\(3\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(43\\) for \\(3\\) kg. Added the \\(3\\) kg to the cost of \\(2\\) kg: \\(40 + 3 = 43\\). Each kg adds ₹\\(20\\), so \\(40 + 20 =\\) ₹\\(60\\).",
        "misconceptionId": "G6-WRONGOP:w8-A"
      },
      {
        "text": "₹\\(60\\) for \\(3\\) kg",
        "correct": true,
        "feedback": "Correct. Each kg adds ₹\\(20\\) to the cost, so \\(3\\) kg cost \\(20 × 3 =\\) ₹\\(60\\)."
      },
      {
        "text": "₹\\(23\\) for \\(3\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(23\\) for \\(3\\) kg. Added the \\(3\\) kg to the ₹\\(20\\): \\(20 + 3 = 23\\). Each kg costs ₹\\(20\\), so \\(3\\) kg cost \\(20 × 3 =\\) ₹\\(60\\).",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "₹\\(80\\) for \\(3\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(80\\) for \\(3\\) kg. Doubled the cost of \\(2\\) kg: \\(40 × 2 = 80\\). The cost of \\(3\\) kg is \\(3\\) times the cost of \\(1\\) kg: \\(20 × 3 =\\) ₹\\(60\\).",
        "misconceptionId": "G6-HALFDOUBLE:w8-D"
      }
    ],
    "retryHint": "Find what \\(1\\) kg costs in the table, then count \\(3\\) of them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-A",
        "description": "Chose ₹\\(43\\) for \\(3\\) kg",
        "rootCause": "Wrong Operation Substituted — Added the \\(3\\) kg to the cost of \\(2\\) kg: \\(40 + 3 = 43\\).",
        "remediation": "Each kg adds ₹\\(20\\), so \\(40 + 20 =\\) ₹\\(60\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose ₹\\(23\\) for \\(3\\) kg",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(3\\) kg to the ₹\\(20\\): \\(20 + 3 = 23\\).",
        "remediation": "Each kg costs ₹\\(20\\), so \\(3\\) kg cost \\(20 × 3 =\\) ₹\\(60\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:w8-D",
        "description": "Chose ₹\\(80\\) for \\(3\\) kg",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the cost of \\(2\\) kg: \\(40 × 2 = 80\\).",
        "remediation": "The cost of \\(3\\) kg is \\(3\\) times the cost of \\(1\\) kg: \\(20 × 3 =\\) ₹\\(60\\)."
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
    "question": "A grid has \\(0.45\\) shaded, then \\(0.2\\) more is shaded. What percentage is shaded?",
    "options": [
      {
        "text": "\\(47\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(47\\%\\) of the grid. Read \\(0.2\\) as \\(2\\%\\) and added \\(45\\% + 2\\% = 47\\%\\). \\(0.2\\) is \\(20\\) hundredths, so \\(45\\% + 20\\% = 65\\%\\).",
        "misconceptionId": "G6-PERCENT:d1-A"
      },
      {
        "text": "\\(0.65\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(0.65\\%\\) of the grid. Added \\(0.45 + 0.2 = 0.65\\) and kept the sign instead of changing to hundredths. \\(0.65\\) is \\(65\\) hundredths, so \\(65\\%\\).",
        "misconceptionId": "G6-DECPLACE:d1-B"
      },
      {
        "text": "\\(65\\%\\) of the grid",
        "correct": true,
        "feedback": "Correct. \\(0.45 + 0.2 = 0.65\\), which is \\(65\\) hundredths, so \\(65\\%\\) of the grid is shaded."
      },
      {
        "text": "\\(20\\%\\) of the grid",
        "correct": false,
        "feedback": "Chose \\(20\\%\\) of the grid. Wrote only the extra \\(0.2\\) as a percentage and left out the \\(0.45\\) already shaded. \\(0.45 + 0.2 = 0.65\\), which is \\(65\\%\\).",
        "misconceptionId": "G6-PERCENT:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d1-A",
        "description": "Chose \\(47\\%\\) of the grid",
        "rootCause": "Percentage Read as a Plain Number — Read \\(0.2\\) as \\(2\\%\\) and added \\(45\\% + 2\\% = 47\\%\\).",
        "remediation": "\\(0.2\\) is \\(20\\) hundredths, so \\(45\\% + 20\\% = 65\\%\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-B",
        "description": "Chose \\(0.65\\%\\) of the grid",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added \\(0.45 + 0.2 = 0.65\\) and kept the sign instead of changing to hundredths.",
        "remediation": "\\(0.65\\) is \\(65\\) hundredths, so \\(65\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d1-D",
        "description": "Chose \\(20\\%\\) of the grid",
        "rootCause": "Percentage Read as a Plain Number — Wrote only the extra \\(0.2\\) as a percentage and left out the \\(0.45\\) already shaded.",
        "remediation": "\\(0.45 + 0.2 = 0.65\\), which is \\(65\\%\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share \\(72\\) marbles in the ratio \\(5 : 4\\). How many marbles is the larger share?",
    "options": [
      {
        "text": "\\(32\\) marbles",
        "correct": false,
        "feedback": "Chose \\(32\\) marbles. Multiplied one part by the \\(4\\), the smaller term: \\(8 × 4 = 32\\). The larger share has \\(5\\) parts: \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-COMPARE:d2-A"
      },
      {
        "text": "\\(40\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(5 + 4 = 9\\) parts, one part is \\(72 ÷ 9 = 8\\), and the larger share is \\(8 × 5 = 40\\)."
      },
      {
        "text": "\\(18\\) marbles",
        "correct": false,
        "feedback": "Chose \\(18\\) marbles. Divided the total by the smaller term only: \\(72 ÷ 4 = 18\\). The parts total \\(5 + 4 = 9\\), so a part is \\(72 ÷ 9 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(67\\) marbles",
        "correct": false,
        "feedback": "Chose \\(67\\) marbles. Subtracted the \\(5\\) from the total: \\(72 − 5 = 67\\). A term is a number of parts, so the share is \\(8 × 5 = 40\\).",
        "misconceptionId": "G6-RATIOPARTS:d2-D"
      }
    ],
    "backward": "Relating finding fractions to division and using fractions as operators, from Stage 6, extended here beyond fractions to ratio shares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d2-A",
        "description": "Chose \\(32\\) marbles",
        "rootCause": "Values Not Actually Compared — Multiplied one part by the \\(4\\), the smaller term: \\(8 × 4 = 32\\).",
        "remediation": "The larger share has \\(5\\) parts: \\(8 × 5 = 40\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(18\\) marbles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the total by the smaller term only: \\(72 ÷ 4 = 18\\).",
        "remediation": "The parts total \\(5 + 4 = 9\\), so a part is \\(72 ÷ 9 = 8\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d2-D",
        "description": "Chose \\(67\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the \\(5\\) from the total: \\(72 − 5 = 67\\).",
        "remediation": "A term is a number of parts, so the share is \\(8 × 5 = 40\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A shirt costs ₹\\(70\\). What is the price after a \\(20\\%\\) discount?",
    "options": [
      {
        "text": "₹\\(14\\)",
        "correct": false,
        "feedback": "Chose ₹\\(14\\). Gave the discount: \\(70 ÷ 10 = 7\\) and \\(7 × 2 = 14\\), but the question asks for the price after it.",
        "misconceptionId": "G6-WRONGQ:d3-A"
      },
      {
        "text": "₹\\(63\\)",
        "correct": false,
        "feedback": "Chose ₹\\(63\\). Took only \\(10\\%\\) off: \\(70 ÷ 10 = 7\\) and \\(70 − 7 = 63\\), but \\(20\\%\\) is two lots of \\(10\\%\\).",
        "misconceptionId": "G6-PERCENT:d3-B"
      },
      {
        "text": "₹\\(50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(50\\). Took ₹\\(20\\) off instead of \\(20\\%\\): \\(70 − 20 = 50\\), but \\(20\\%\\) of ₹\\(70\\) is not ₹\\(20\\).",
        "misconceptionId": "G6-PERCENT:d3-C"
      },
      {
        "text": "₹\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is \\(70 ÷ 10 = 7\\), so \\(20\\%\\) is \\(7 × 2 = 14\\) and the price is \\(70 − 14 = 56\\)."
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d3-A",
        "description": "Chose ₹\\(14\\)",
        "rootCause": "Wrong Value Reported — Gave the discount: \\(70 ÷ 10 = 7\\) and \\(7 × 2 = 14\\), but the question asks for the price after it.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-B",
        "description": "Chose ₹\\(63\\)",
        "rootCause": "Percentage Read as a Plain Number — Took only \\(10\\%\\) off: \\(70 ÷ 10 = 7\\) and \\(70 − 7 = 63\\), but \\(20\\%\\) is two lots of \\(10\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-C",
        "description": "Chose ₹\\(50\\)",
        "rootCause": "Percentage Read as a Plain Number — Took ₹\\(20\\) off instead of \\(20\\%\\): \\(70 − 20 = 50\\), but \\(20\\%\\) of ₹\\(70\\) is not ₹\\(20\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(4\\) kg of rice cost ₹\\(240\\). Find the cost of \\(6\\) kg.",
    "options": [
      {
        "text": "₹\\(360\\) for \\(6\\) kg",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg costs \\(240 ÷ 4 = 60\\), so \\(6\\) kg cost \\(60 × 6 =\\) ₹\\(360\\)."
      },
      {
        "text": "₹\\(480\\) for \\(6\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(480\\) for \\(6\\) kg. Doubled the cost, \\(240 × 2 = 480\\), though \\(6\\) kg is not double \\(4\\) kg. \\(1\\) kg costs \\(240 ÷ 4 = 60\\), so \\(6\\) kg cost \\(60 × 6 =\\) ₹\\(360\\).",
        "misconceptionId": "G6-HALFDOUBLE:d4-B"
      },
      {
        "text": "₹\\(242\\) for \\(6\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(242\\) for \\(6\\) kg. Added the \\(2\\) extra kg to the cost as if each cost ₹\\(1\\): \\(240 + 2 = 242\\). Each kg costs ₹\\(60\\), so \\(6\\) kg cost \\(60 × 6 =\\) ₹\\(360\\).",
        "misconceptionId": "G6-UNITARY:d4-C"
      },
      {
        "text": "₹\\(60\\) for \\(6\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(60\\) for \\(6\\) kg. Found the cost of \\(1\\) kg, \\(240 ÷ 4 = 60\\), and stopped before multiplying by \\(6\\). \\(60 × 6 =\\) ₹\\(360\\).",
        "misconceptionId": "G6-MULTISTEP:d4-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d4-B",
        "description": "Chose ₹\\(480\\) for \\(6\\) kg",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the cost, \\(240 × 2 = 480\\), though \\(6\\) kg is not double \\(4\\) kg.",
        "remediation": "\\(1\\) kg costs \\(240 ÷ 4 = 60\\), so \\(6\\) kg cost \\(60 × 6 =\\) ₹\\(360\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:d4-C",
        "description": "Chose ₹\\(242\\) for \\(6\\) kg",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(2\\) extra kg to the cost as if each cost ₹\\(1\\): \\(240 + 2 = 242\\).",
        "remediation": "Each kg costs ₹\\(60\\), so \\(6\\) kg cost \\(60 × 6 =\\) ₹\\(360\\)."
      },
      {
        "misconceptionId": "G6-MULTISTEP:d4-D",
        "description": "Chose ₹\\(60\\) for \\(6\\) kg",
        "rootCause": "Multi-Step Problem Stopped Early — Found the cost of \\(1\\) kg, \\(240 ÷ 4 = 60\\), and stopped before multiplying by \\(6\\).",
        "remediation": "\\(60 × 6 =\\) ₹\\(360\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A class of \\(30\\) has \\(12\\) boys. Write boys to girls, simplest form.",
    "options": [
      {
        "text": "\\(2 : 5\\) (boys to girls)",
        "correct": false,
        "feedback": "Chose \\(2 : 5\\) (boys to girls). Used the whole class, \\(30\\), as the girls term, so \\(12 : 30\\) became \\(2 : 5\\). The girls are the rest: \\(30 − 12 = 18\\), and \\(12 : 18\\) simplifies to \\(2 : 3\\).",
        "misconceptionId": "G6-RATIOPARTS:d5-A"
      },
      {
        "text": "\\(3 : 2\\) (boys to girls)",
        "correct": false,
        "feedback": "Chose \\(3 : 2\\) (boys to girls). Found the girls, \\(30 − 12 = 18\\), and simplified by \\(6\\) correctly, but wrote the girls first. Boys come first in boys to girls, so it is \\(2 : 3\\).",
        "misconceptionId": "G6-RATIOORDER:d5-B"
      },
      {
        "text": "\\(2 : 3\\) (boys to girls)",
        "correct": true,
        "feedback": "Correct. Girls = \\(30 − 12 = 18\\), so boys to girls is \\(12 : 18\\), and dividing both terms by \\(6\\) gives \\(2 : 3\\)."
      },
      {
        "text": "\\(6 : 12\\) (boys to girls)",
        "correct": false,
        "feedback": "Chose \\(6 : 12\\) (boys to girls). Found the girls, \\(18\\), then subtracted \\(6\\) from each term, \\(12 − 6 = 6\\) and \\(18 − 6 = 12\\), to simplify. Dividing keeps a ratio: \\(12 ÷ 6 = 2\\) and \\(18 ÷ 6 = 3\\).",
        "misconceptionId": "G6-RATIOPARTS:d5-D"
      }
    ],
    "backward": "Reducing fractions to their simplest form, from Stage 6, extended here beyond fractions to ratios.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d5-A",
        "description": "Chose \\(2 : 5\\) (boys to girls)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Used the whole class, \\(30\\), as the girls term, so \\(12 : 30\\) became \\(2 : 5\\).",
        "remediation": "The girls are the rest: \\(30 − 12 = 18\\), and \\(12 : 18\\) simplifies to \\(2 : 3\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:d5-B",
        "description": "Chose \\(3 : 2\\) (boys to girls)",
        "rootCause": "Ratio Written in the Wrong Order — Found the girls, \\(30 − 12 = 18\\), and simplified by \\(6\\) correctly, but wrote the girls first.",
        "remediation": "Boys come first in boys to girls, so it is \\(2 : 3\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d5-D",
        "description": "Chose \\(6 : 12\\) (boys to girls)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the girls, \\(18\\), then subtracted \\(6\\) from each term, \\(12 − 6 = 6\\) and \\(18 − 6 = 12\\), to simplify.",
        "remediation": "Dividing keeps a ratio: \\(12 ÷ 6 = 2\\) and \\(18 ÷ 6 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Juice to water is \\(1 : 3\\) in \\(800\\) ml. Juice, in litres?",
    "options": [
      {
        "text": "\\(0.6\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(0.6\\) litres of juice. Gave the water's three parts, \\(3 × 200 = 600\\) ml = \\(0.6\\) litres; juice is the \\(1\\) part, \\(200\\) ml = \\(0.2\\) litres.",
        "misconceptionId": "G6-RATIOPARTS:d6-A"
      },
      {
        "text": "\\(2\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(2\\) litres of juice. Changed \\(200\\) ml to litres with ÷ \\(100\\), \\(200 ÷ 100 = 2\\); a litre is \\(1000\\) ml, so \\(200 ÷ 1000 = 0.2\\).",
        "misconceptionId": "G6-UNITCONV:d6-B"
      },
      {
        "text": "\\(0.4\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(0.4\\) litres of juice. Divided by the \\(2\\) liquids, \\(800 ÷ 2 = 400\\) ml = \\(0.4\\) litres, instead of the \\(4\\) parts; \\(1 + 3 = 4\\), and \\(800 ÷ 4 = 200\\) ml.",
        "misconceptionId": "G6-WRONGOP:d6-C"
      },
      {
        "text": "\\(0.2\\) litres of juice",
        "correct": true,
        "feedback": "Correct. Parts in all: \\(1 + 3 = 4\\); juice is \\(800 ÷ 4 = 200\\) ml, and \\(200 ÷ 1000 = 0.2\\) litres."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d6-A",
        "description": "Chose \\(0.6\\) litres of juice",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the water's three parts, \\(3 × 200 = 600\\) ml = \\(0.6\\) litres; juice is the \\(1\\) part, \\(200\\) ml = \\(0.2\\) litres.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-UNITCONV:d6-B",
        "description": "Chose \\(2\\) litres of juice",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Changed \\(200\\) ml to litres with ÷ \\(100\\), \\(200 ÷ 100 = 2\\); a litre is \\(1000\\) ml, so \\(200 ÷ 1000 = 0.2\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-WRONGOP:d6-C",
        "description": "Chose \\(0.4\\) litres of juice",
        "rootCause": "Wrong Operation Substituted — Divided by the \\(2\\) liquids, \\(800 ÷ 2 = 400\\) ml = \\(0.4\\) litres, instead of the \\(4\\) parts; \\(1 + 3 = 4\\), and \\(800 ÷ 4 = 200\\) ml.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A tank is \\(30\\%\\) full; add another \\(\\frac{1}{20}\\). Give the total as a decimal.",
    "options": [
      {
        "text": "\\(0.35\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{20} = \\frac{5}{100} = 5\\%\\), and \\(30\\% + 5\\% = 35\\%\\), which is \\(35 ÷ 100 = 0.35\\)."
      },
      {
        "text": "\\(0.08\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.08\\) of the tank. Wrote \\(30\\%\\) as \\(0.03\\), dividing by \\(1000\\), and added \\(0.03 + 0.05 = 0.08\\). \\(30\\%\\) is \\(0.3\\), so \\(0.3 + 0.05 = 0.35\\).",
        "misconceptionId": "G6-PERCENT:d7-B"
      },
      {
        "text": "\\(0.31\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.31\\) of the tank. Read \\(\\frac{1}{20}\\) as \\(1\\%\\) and added \\(30\\% + 1\\% = 31\\%\\). \\(\\frac{1}{20}\\) is \\(\\frac{5}{100}\\), so \\(30\\% + 5\\% = 35\\%\\), which is \\(0.35\\).",
        "misconceptionId": "G6-PERCENT:d7-C"
      },
      {
        "text": "\\(0.8\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.8\\) of the tank. Read \\(\\frac{1}{20}\\) as \\(0.5\\) and added \\(0.3 + 0.5 = 0.8\\). \\(\\frac{1}{20}\\) is \\(0.05\\), so \\(0.3 + 0.05 = 0.35\\).",
        "misconceptionId": "G6-OTHER:d7-D"
      }
    ],
    "backward": "Recognising equivalence between fractions, from Stage 6, extended here to percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d7-B",
        "description": "Chose \\(0.08\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(30\\%\\) as \\(0.03\\), dividing by \\(1000\\), and added \\(0.03 + 0.05 = 0.08\\).",
        "remediation": "\\(30\\%\\) is \\(0.3\\), so \\(0.3 + 0.05 = 0.35\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-C",
        "description": "Chose \\(0.31\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{1}{20}\\) as \\(1\\%\\) and added \\(30\\% + 1\\% = 31\\%\\).",
        "remediation": "\\(\\frac{1}{20}\\) is \\(\\frac{5}{100}\\), so \\(30\\% + 5\\% = 35\\%\\), which is \\(0.35\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d7-D",
        "description": "Chose \\(0.8\\) of the tank",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(\\frac{1}{20}\\) as \\(0.5\\) and added \\(0.3 + 0.5 = 0.8\\).",
        "remediation": "\\(\\frac{1}{20}\\) is \\(0.05\\), so \\(0.3 + 0.05 = 0.35\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Stickers are shared \\(4 : 7\\). The first share is \\(20\\). How many is the second?",
    "options": [
      {
        "text": "\\(55\\) stickers",
        "correct": false,
        "feedback": "Chose \\(55\\) stickers. Added the two shares and gave the total: \\(20 + 35 = 55\\). The question asks for the second share alone: \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-A"
      },
      {
        "text": "\\(35\\) stickers",
        "correct": true,
        "feedback": "Correct. \\(4\\) parts are \\(20\\), so a part is \\(20 ÷ 4 = 5\\) and the second share is \\(5 × 7 = 35\\)."
      },
      {
        "text": "\\(140\\) stickers",
        "correct": false,
        "feedback": "Chose \\(140\\) stickers. Multiplied the first share by the second term: \\(20 × 7 = 140\\). The first share is \\(4\\) parts, so a part is \\(20 ÷ 4 = 5\\) and the second share is \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-C"
      },
      {
        "text": "\\(27\\) stickers",
        "correct": false,
        "feedback": "Chose \\(27\\) stickers. Added the second term to the first share: \\(20 + 7 = 27\\). A term counts parts; each part is \\(20 ÷ 4 = 5\\), so \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:d8-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d8-A",
        "description": "Chose \\(55\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two shares and gave the total: \\(20 + 35 = 55\\).",
        "remediation": "The question asks for the second share alone: \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d8-C",
        "description": "Chose \\(140\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the first share by the second term: \\(20 × 7 = 140\\).",
        "remediation": "The first share is \\(4\\) parts, so a part is \\(20 ÷ 4 = 5\\) and the second share is \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d8-D",
        "description": "Chose \\(27\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the second term to the first share: \\(20 + 7 = 27\\).",
        "remediation": "A term counts parts; each part is \\(20 ÷ 4 = 5\\), so \\(5 × 7 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(25\\%\\) of the perimeter of a \\(16\\) m by \\(24\\) m rectangle.",
    "options": [
      {
        "text": "\\(20\\) m",
        "correct": true,
        "feedback": "Correct. The perimeter is \\(16 + 24 = 40\\) and \\(40 × 2 = 80\\) m, and \\(25\\%\\) is a quarter: \\(80 ÷ 4 = 20\\)."
      },
      {
        "text": "\\(80\\) m",
        "correct": false,
        "feedback": "Chose \\(80\\) m. Found the perimeter and stopped: \\(16 + 24 = 40\\) and \\(40 × 2 = 80\\), but \\(80\\) m is the whole edge, not \\(25\\%\\) of it.",
        "misconceptionId": "G6-PERCENT:d9-B"
      },
      {
        "text": "\\(6\\) m",
        "correct": false,
        "feedback": "Chose \\(6\\) m. Took \\(25\\%\\) of the longer side only: \\(24 ÷ 4 = 6\\), but the percentage is of the whole perimeter.",
        "misconceptionId": "G6-PERCENT:d9-C"
      },
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Added only two sides for the perimeter: \\(16 + 24 = 40\\) and \\(40 ÷ 4 = 10\\), but a rectangle has four sides.",
        "misconceptionId": "G6-DECALIGN:d9-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d9-B",
        "description": "Chose \\(80\\) m",
        "rootCause": "Percentage Read as a Plain Number — Found the perimeter and stopped: \\(16 + 24 = 40\\) and \\(40 × 2 = 80\\), but \\(80\\) m is the whole edge, not \\(25\\%\\) of it.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-C",
        "description": "Chose \\(6\\) m",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the longer side only: \\(24 ÷ 4 = 6\\), but the percentage is of the whole perimeter.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-DECALIGN:d9-D",
        "description": "Chose \\(10\\) m",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added only two sides for the perimeter: \\(16 + 24 = 40\\) and \\(40 ÷ 4 = 10\\), but a rectangle has four sides.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Pages read: \\(3\\) hours \\(36\\) pages, \\(5\\) hours \\(60\\) pages, \\(8\\) hours ?",
    "options": [
      {
        "text": "\\(12\\) pages",
        "correct": false,
        "feedback": "Chose \\(12\\) pages. Found the pages in \\(1\\) hour, \\(36 ÷ 3 = 12\\), and stopped before multiplying by \\(8\\). \\(12 × 8 = 96\\) pages.",
        "misconceptionId": "G6-UNITARY:d10-A"
      },
      {
        "text": "\\(96\\) pages",
        "correct": true,
        "feedback": "Correct. \\(36 ÷ 3 = 12\\) pages in \\(1\\) hour, so \\(8\\) hours give \\(12 × 8 = 96\\) pages."
      },
      {
        "text": "\\(63\\) pages",
        "correct": false,
        "feedback": "Chose \\(63\\) pages. Added the \\(3\\) extra hours to the \\(60\\) pages: \\(60 + 3 = 63\\), as if the table were additive. \\(1\\) hour is \\(12\\) pages, so \\(12 × 8 = 96\\) pages.",
        "misconceptionId": "G6-UNITARY:d10-C"
      },
      {
        "text": "\\(480\\) pages",
        "correct": false,
        "feedback": "Chose \\(480\\) pages. Multiplied the \\(60\\) pages by \\(8\\) hours: \\(60 × 8 = 480\\), though \\(60\\) pages is for \\(5\\) hours. \\(12 × 8 = 96\\) pages.",
        "misconceptionId": "G6-UNITARY:d10-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:d10-A",
        "description": "Chose \\(12\\) pages",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Found the pages in \\(1\\) hour, \\(36 ÷ 3 = 12\\), and stopped before multiplying by \\(8\\).",
        "remediation": "\\(12 × 8 = 96\\) pages."
      },
      {
        "misconceptionId": "G6-UNITARY:d10-C",
        "description": "Chose \\(63\\) pages",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(3\\) extra hours to the \\(60\\) pages: \\(60 + 3 = 63\\), as if the table were additive.",
        "remediation": "\\(1\\) hour is \\(12\\) pages, so \\(12 × 8 = 96\\) pages."
      },
      {
        "misconceptionId": "G6-UNITARY:d10-D",
        "description": "Chose \\(480\\) pages",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Multiplied the \\(60\\) pages by \\(8\\) hours: \\(60 × 8 = 480\\), though \\(60\\) pages is for \\(5\\) hours.",
        "remediation": "\\(12 × 8 = 96\\) pages."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A mix has \\(20\\) red and \\(35\\) blue. Write red to blue, simplest form.",
    "options": [
      {
        "text": "\\(7 : 4\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(7 : 4\\) (red to blue). Divided both terms by \\(5\\) but wrote the blue first. Red comes first in red to blue, so it is \\(4 : 7\\).",
        "misconceptionId": "G6-RATIOORDER:d11-A"
      },
      {
        "text": "\\(15 : 30\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(15 : 30\\) (red to blue). Subtracted \\(5\\) from each term, \\(20 − 5 = 15\\) and \\(35 − 5 = 30\\), instead of dividing. Equal ratios come from dividing: \\(20 ÷ 5 = 4\\) and \\(35 ÷ 5 = 7\\).",
        "misconceptionId": "G6-OPSWAP:d11-B"
      },
      {
        "text": "\\(4 : 35\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(4 : 35\\) (red to blue). Divided only the red term by \\(5\\), \\(20 ÷ 5 = 4\\), and left the \\(35\\). Both terms are divided, so \\(35 ÷ 5 = 7\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(4 : 7\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. The biggest number dividing \\(20\\) and \\(35\\) is \\(5\\), and \\(20 ÷ 5 = 4\\) and \\(35 ÷ 5 = 7\\), so \\(4 : 7\\)."
      }
    ],
    "backward": "Reducing fractions to their simplest form, from Stage 6, extended here beyond fractions to ratios.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:d11-A",
        "description": "Chose \\(7 : 4\\) (red to blue)",
        "rootCause": "Ratio Written in the Wrong Order — Divided both terms by \\(5\\) but wrote the blue first.",
        "remediation": "Red comes first in red to blue, so it is \\(4 : 7\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d11-B",
        "description": "Chose \\(15 : 30\\) (red to blue)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(5\\) from each term, \\(20 − 5 = 15\\) and \\(35 − 5 = 30\\), instead of dividing.",
        "remediation": "Equal ratios come from dividing: \\(20 ÷ 5 = 4\\) and \\(35 ÷ 5 = 7\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose \\(4 : 35\\) (red to blue)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the red term by \\(5\\), \\(20 ÷ 5 = 4\\), and left the \\(35\\).",
        "remediation": "Both terms are divided, so \\(35 ÷ 5 = 7\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Save \\(25\\%\\) of ₹\\(480\\); share the rest among \\(4\\). Each gets?",
    "options": [
      {
        "text": "₹\\(30\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(30\\) each. Shared the saving, \\(120 ÷ 4 = 30\\), instead of the rest; the rest is \\(480 − 120 = 360\\), and \\(360 ÷ 4 = 90\\).",
        "misconceptionId": "G6-WRONGOP:d12-A"
      },
      {
        "text": "₹\\(96\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(96\\) each. Took \\(25\\%\\) as ÷ \\(5\\), \\(480 ÷ 5 = 96\\), and kept the rest, \\(480 − 96 = 384\\), then \\(384 ÷ 4 = 96\\); \\(25\\%\\) is ÷ \\(4\\), \\(480 ÷ 4 = 120\\), and \\(360 ÷ 4 = 90\\).",
        "misconceptionId": "G6-PERCENT:d12-B"
      },
      {
        "text": "₹\\(90\\) each",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of ₹\\(480\\) is \\(480 ÷ 4 = 120\\); the rest is \\(480 − 120 = 360\\); then \\(360 ÷ 4 = 90\\)."
      },
      {
        "text": "₹\\(113.75\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(113.75\\) each. Took off \\(25\\) as rupees, \\(480 − 25 = 455\\), then shared, \\(455 ÷ 4 = 113.75\\); \\(25\\%\\) of \\(480\\) is \\(120\\), \\(480 − 120 = 360\\), and \\(360 ÷ 4 = 90\\).",
        "misconceptionId": "G6-PERCENT:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d12-A",
        "description": "Chose ₹\\(30\\) each",
        "rootCause": "Wrong Operation Substituted — Shared the saving, \\(120 ÷ 4 = 30\\), instead of the rest; the rest is \\(480 − 120 = 360\\), and \\(360 ÷ 4 = 90\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-B",
        "description": "Chose ₹\\(96\\) each",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) as ÷ \\(5\\), \\(480 ÷ 5 = 96\\), and kept the rest, \\(480 − 96 = 384\\), then \\(384 ÷ 4 = 96\\); \\(25\\%\\) is ÷ \\(4\\), \\(480 ÷ 4 = 120\\), and \\(360 ÷ 4 = 90\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-D",
        "description": "Chose ₹\\(113.75\\) each",
        "rootCause": "Percentage Read as a Plain Number — Took off \\(25\\) as rupees, \\(480 − 25 = 455\\), then shared, \\(455 ÷ 4 = 113.75\\); \\(25\\%\\) of \\(480\\) is \\(120\\), \\(480 − 120 = 360\\), and \\(360 ÷ 4 = 90\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "How much more is \\(\\frac{3}{4}\\) of a test than \\(70\\%\\) of it?",
    "options": [
      {
        "text": "\\(36\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(36\\%\\) of the test. Read \\(\\frac{3}{4}\\) as \\(34\\%\\) and found \\(70\\% − 34\\% = 36\\%\\). \\(\\frac{3}{4}\\) is \\(75\\%\\), so \\(75\\% − 70\\% = 5\\%\\).",
        "misconceptionId": "G6-PERCENT:d13-A"
      },
      {
        "text": "\\(75\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(75\\%\\) of the test. Changed \\(\\frac{3}{4}\\) to \\(75\\%\\) and stopped without taking away the \\(70\\%\\). The difference is \\(75\\% − 70\\% = 5\\%\\).",
        "misconceptionId": "G6-PERCENT:d13-B"
      },
      {
        "text": "\\(0.05\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.05\\%\\) of the test. Subtracted \\(0.75 − 0.7 = 0.05\\) and then kept the percent sign. The difference \\(0.05\\) is \\(5\\) hundredths, which is \\(5\\%\\).",
        "misconceptionId": "G6-PERCENT:d13-C"
      },
      {
        "text": "\\(5\\%\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = \\frac{75}{100} = 75\\%\\), and \\(75\\% − 70\\% = 5\\%\\)."
      }
    ],
    "backward": "Recognising equivalence between fractions, from Stage 6, extended here to percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d13-A",
        "description": "Chose \\(36\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{3}{4}\\) as \\(34\\%\\) and found \\(70\\% − 34\\% = 36\\%\\).",
        "remediation": "\\(\\frac{3}{4}\\) is \\(75\\%\\), so \\(75\\% − 70\\% = 5\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d13-B",
        "description": "Chose \\(75\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(\\frac{3}{4}\\) to \\(75\\%\\) and stopped without taking away the \\(70\\%\\).",
        "remediation": "The difference is \\(75\\% − 70\\% = 5\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d13-C",
        "description": "Chose \\(0.05\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(0.75 − 0.7 = 0.05\\) and then kept the percent sign.",
        "remediation": "The difference \\(0.05\\) is \\(5\\) hundredths, which is \\(5\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share ₹\\(8.40\\) in the ratio \\(3 : 4\\). How much is the larger share?",
    "options": [
      {
        "text": "₹\\(3.60\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(3.60\\) (larger share). Gave the smaller share, \\(3\\) parts of \\(1.20\\): \\(1.20 × 3 = 3.60\\). The larger share is \\(4\\) parts: \\(1.20 × 4 = 4.80\\).",
        "misconceptionId": "G6-COMPARE:d14-A"
      },
      {
        "text": "₹\\(2.10\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(2.10\\) (larger share). Divided by the \\(4\\) only, not by all \\(7\\) parts: \\(8.40 ÷ 4 = 2.10\\). One part is \\(8.40 ÷ 7 = 1.20\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-B"
      },
      {
        "text": "₹\\(4.80\\) (larger share)",
        "correct": true,
        "feedback": "Correct. \\(7\\) parts, so a part is \\(8.40 ÷ 7 = 1.20\\) and \\(4\\) parts are \\(1.20 × 4 = 4.80\\)."
      },
      {
        "text": "₹\\(4.20\\) (larger share)",
        "correct": false,
        "feedback": "Chose ₹\\(4.20\\) (larger share). Halved the money as if the shares were equal: \\(8.40 ÷ 2 = 4.20\\). The larger share is \\(4\\) of \\(7\\) parts: \\(1.20 × 4 = 4.80\\).",
        "misconceptionId": "G6-HALFDOUBLE:d14-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d14-A",
        "description": "Chose ₹\\(3.60\\) (larger share)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share, \\(3\\) parts of \\(1.20\\): \\(1.20 × 3 = 3.60\\).",
        "remediation": "The larger share is \\(4\\) parts: \\(1.20 × 4 = 4.80\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-B",
        "description": "Chose ₹\\(2.10\\) (larger share)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided by the \\(4\\) only, not by all \\(7\\) parts: \\(8.40 ÷ 4 = 2.10\\).",
        "remediation": "One part is \\(8.40 ÷ 7 = 1.20\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d14-D",
        "description": "Chose ₹\\(4.20\\) (larger share)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the money as if the shares were equal: \\(8.40 ÷ 2 = 4.20\\).",
        "remediation": "The larger share is \\(4\\) of \\(7\\) parts: \\(1.20 × 4 = 4.80\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "\\(25\\%\\) of ₹\\(360\\) is shared equally by \\(3\\) children. How many rupees each?",
    "options": [
      {
        "text": "₹\\(30\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter: \\(360 ÷ 4 = 90\\), shared by \\(3\\): \\(90 ÷ 3 = 30\\)."
      },
      {
        "text": "₹\\(90\\)",
        "correct": false,
        "feedback": "Chose ₹\\(90\\). Gave the \\(25\\%\\) amount: \\(360 ÷ 4 = 90\\), but that must still be shared among the \\(3\\) children.",
        "misconceptionId": "G6-PERCENT:d15-B"
      },
      {
        "text": "₹\\(24\\)",
        "correct": false,
        "feedback": "Chose ₹\\(24\\). Divided by \\(5\\) for \\(25\\%\\): \\(360 ÷ 5 = 72\\) and \\(72 ÷ 3 = 24\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "misconceptionId": "G6-PERCENT:d15-C"
      },
      {
        "text": "₹\\(120\\)",
        "correct": false,
        "feedback": "Chose ₹\\(120\\). Shared the whole amount among \\(3\\): \\(360 ÷ 3 = 120\\), but only \\(25\\%\\) of it is shared.",
        "misconceptionId": "G6-PERCENT:d15-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d15-B",
        "description": "Chose ₹\\(90\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the \\(25\\%\\) amount: \\(360 ÷ 4 = 90\\), but that must still be shared among the \\(3\\) children.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-C",
        "description": "Chose ₹\\(24\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\) for \\(25\\%\\): \\(360 ÷ 5 = 72\\) and \\(72 ÷ 3 = 24\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-D",
        "description": "Chose ₹\\(120\\)",
        "rootCause": "Percentage Read as a Plain Number — Shared the whole amount among \\(3\\): \\(360 ÷ 3 = 120\\), but only \\(25\\%\\) of it is shared.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(12\\) pages in \\(15\\) minutes. Find the pages per hour.",
    "options": [
      {
        "text": "\\(0.8\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(0.8\\) pages per hour. Divided \\(12\\) by \\(15\\) and called it pages per hour, but that is pages per minute: \\(12 ÷ 15 = 0.8\\). \\(15\\) minutes is \\(0.25\\) hour, so \\(12 ÷ 0.25 = 48\\).",
        "misconceptionId": "G6-UNITARY:d16-A"
      },
      {
        "text": "\\(48\\) pages per hour",
        "correct": true,
        "feedback": "Correct. \\(15\\) minutes is a quarter of an hour, \\(0.25\\), so divide: \\(12 ÷ 0.25 = 48\\) pages per hour."
      },
      {
        "text": "\\(80\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(80\\) pages per hour. Wrote \\(15\\) minutes as \\(0.15\\) hour: \\(12 ÷ 0.15 = 80\\). \\(15\\) minutes is a quarter of an hour, \\(0.25\\), so \\(12 ÷ 0.25 = 48\\).",
        "misconceptionId": "G6-UNITCONV:d16-C"
      },
      {
        "text": "\\(24\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(24\\) pages per hour. Took \\(15\\) minutes as half an hour: \\(12 ÷ 0.5 = 24\\). \\(15\\) minutes is \\(0.25\\) hour, so \\(12 ÷ 0.25 = 48\\) pages per hour.",
        "misconceptionId": "G6-UNITCONV:d16-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:d16-A",
        "description": "Chose \\(0.8\\) pages per hour",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Divided \\(12\\) by \\(15\\) and called it pages per hour, but that is pages per minute: \\(12 ÷ 15 = 0.8\\).",
        "remediation": "\\(15\\) minutes is \\(0.25\\) hour, so \\(12 ÷ 0.25 = 48\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d16-C",
        "description": "Chose \\(80\\) pages per hour",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(15\\) minutes as \\(0.15\\) hour: \\(12 ÷ 0.15 = 80\\).",
        "remediation": "\\(15\\) minutes is a quarter of an hour, \\(0.25\\), so \\(12 ÷ 0.25 = 48\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d16-D",
        "description": "Chose \\(24\\) pages per hour",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took \\(15\\) minutes as half an hour: \\(12 ÷ 0.5 = 24\\).",
        "remediation": "\\(15\\) minutes is \\(0.25\\) hour, so \\(12 ÷ 0.25 = 48\\) pages per hour."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Red ribbon is \\(60\\) cm, blue is \\(2\\) m. Red to blue, simplest form?",
    "options": [
      {
        "text": "\\(30 : 1\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(30 : 1\\) (red to blue). Divided \\(60\\) by \\(2\\) without changing the metres to centimetres first. \\(2\\) m is \\(200\\) cm, and \\(60\\) and \\(200\\) both divide by \\(20\\), giving \\(3 : 10\\).",
        "misconceptionId": "G6-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(3 : 5\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\) (red to blue). Took \\(2\\) m as \\(100\\) cm, so \\(60\\) and \\(100\\) divided by \\(20\\) gave \\(3\\) and \\(5\\). \\(1\\) m is \\(100\\) cm, so \\(2\\) m is \\(200\\) cm, and \\(60\\) and \\(200\\) divided by \\(20\\) give \\(3 : 10\\).",
        "misconceptionId": "G6-UNITCONV:d17-B"
      },
      {
        "text": "\\(10 : 3\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(10 : 3\\) (red to blue). Converted correctly and divided by \\(20\\), but wrote the blue first. Red comes first in red to blue, so it is \\(3 : 10\\).",
        "misconceptionId": "G6-RATIOORDER:d17-C"
      },
      {
        "text": "\\(3 : 10\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. \\(2\\) \\(m = 200\\) cm, and \\(60\\) cm and \\(200\\) cm both divide by \\(20\\), so the ratio is \\(3 : 10\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d17-A",
        "description": "Chose \\(30 : 1\\) (red to blue)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(60\\) by \\(2\\) without changing the metres to centimetres first.",
        "remediation": "\\(2\\) m is \\(200\\) cm, and \\(60\\) and \\(200\\) both divide by \\(20\\), giving \\(3 : 10\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d17-B",
        "description": "Chose \\(3 : 5\\) (red to blue)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took \\(2\\) m as \\(100\\) cm, so \\(60\\) and \\(100\\) divided by \\(20\\) gave \\(3\\) and \\(5\\).",
        "remediation": "\\(1\\) m is \\(100\\) cm, so \\(2\\) m is \\(200\\) cm, and \\(60\\) and \\(200\\) divided by \\(20\\) give \\(3 : 10\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:d17-C",
        "description": "Chose \\(10 : 3\\) (red to blue)",
        "rootCause": "Ratio Written in the Wrong Order — Converted correctly and divided by \\(20\\), but wrote the blue first.",
        "remediation": "Red comes first in red to blue, so it is \\(3 : 10\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Red to blue is \\(12 : 8\\). What percentage of the marbles are red?",
    "options": [
      {
        "text": "\\(40\\%\\) are red",
        "correct": false,
        "feedback": "Chose \\(40\\%\\) are red. Used the blue term, \\(8 ÷ 20 = 0.4\\), which is \\(40\\%\\); red is \\(12 ÷ 20 = 0.6 = 60\\%\\).",
        "misconceptionId": "G6-PERCENT:d18-A"
      },
      {
        "text": "\\(60\\%\\) are red",
        "correct": true,
        "feedback": "Correct. The whole is \\(12 + 8 = 20\\); red is \\(12 ÷ 20 = 0.6\\), which is \\(60\\%\\)."
      },
      {
        "text": "\\(20\\%\\) are red",
        "correct": false,
        "feedback": "Chose \\(20\\%\\) are red. Simplified to \\(3 : 2\\) and gave one of the \\(5\\) parts as the red share, \\(100 ÷ 5 = 20\\); red has \\(3\\) parts, \\(3 × 20 = 60\\).",
        "misconceptionId": "G6-RATIOPARTS:d18-C"
      },
      {
        "text": "\\(6\\%\\) are red",
        "correct": false,
        "feedback": "Chose \\(6\\%\\) are red. Divided \\(12 ÷ 20 = 0.6\\) and wrote it as \\(6\\%\\); \\(0.6\\) is six tenths, which is \\(60\\%\\).",
        "misconceptionId": "G6-PERCENT:d18-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d18-A",
        "description": "Chose \\(40\\%\\) are red",
        "rootCause": "Percentage Read as a Plain Number — Used the blue term, \\(8 ÷ 20 = 0.4\\), which is \\(40\\%\\); red is \\(12 ÷ 20 = 0.6 = 60\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d18-C",
        "description": "Chose \\(20\\%\\) are red",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Simplified to \\(3 : 2\\) and gave one of the \\(5\\) parts as the red share, \\(100 ÷ 5 = 20\\); red has \\(3\\) parts, \\(3 × 20 = 60\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-PERCENT:d18-D",
        "description": "Chose \\(6\\%\\) are red",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(12 ÷ 20 = 0.6\\) and wrote it as \\(6\\%\\); \\(0.6\\) is six tenths, which is \\(60\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Write \\(35\\%\\) of a test as a fraction in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{7}{20}\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(35\\% = \\frac{35}{100}\\); dividing top and bottom by \\(5\\) gives \\(\\frac{7}{20}\\)."
      },
      {
        "text": "\\(\\frac{7}{10}\\) of the test",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\) of the test. Divided \\(35\\) by \\(5\\) but \\(100\\) by \\(10\\), so the two terms were not divided alike. Divide both by \\(5\\): \\(35 ÷ 5 = 7\\) and \\(100 ÷ 5 = 20\\), so \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-RATIOPARTS:d19-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the test",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the test. Split the digits of \\(35\\) into \\(3\\) over \\(5\\) and ignored the \\(100\\). \\(35\\%\\) is \\(\\frac{35}{100}\\), and dividing top and bottom by \\(5\\) gives \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(\\frac{7}{100}\\) of the test",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{100}\\) of the test. Divided only the top, \\(35 ÷ 5 = 7\\), and left the \\(100\\) alone. Both terms must be divided by \\(5\\), which gives \\(\\frac{7}{20}\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Reducing fractions to their simplest form, from Stage 6, extended here beyond halves, quarters, fifths and tenths.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d19-B",
        "description": "Chose \\(\\frac{7}{10}\\) of the test",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided \\(35\\) by \\(5\\) but \\(100\\) by \\(10\\), so the two terms were not divided alike.",
        "remediation": "Divide both by \\(5\\): \\(35 ÷ 5 = 7\\) and \\(100 ÷ 5 = 20\\), so \\(\\frac{7}{20}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-C",
        "description": "Chose \\(\\frac{3}{5}\\) of the test",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Split the digits of \\(35\\) into \\(3\\) over \\(5\\) and ignored the \\(100\\).",
        "remediation": "\\(35\\%\\) is \\(\\frac{35}{100}\\), and dividing top and bottom by \\(5\\) gives \\(\\frac{7}{20}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-D",
        "description": "Chose \\(\\frac{7}{100}\\) of the test",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top, \\(35 ÷ 5 = 7\\), and left the \\(100\\) alone.",
        "remediation": "Both terms must be divided by \\(5\\), which gives \\(\\frac{7}{20}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Pencils are shared \\(7 : 5\\). The larger share is \\(63\\). Smaller share?",
    "options": [
      {
        "text": "\\(9\\) pencils",
        "correct": false,
        "feedback": "Chose \\(9\\) pencils. Divided the share by its term and gave that as the smaller share: \\(63 ÷ 7 = 9\\). The smaller share is \\(5\\) parts: \\(9 × 5 = 45\\).",
        "misconceptionId": "G6-COMPARE:d20-A"
      },
      {
        "text": "\\(56\\) pencils",
        "correct": false,
        "feedback": "Chose \\(56\\) pencils. Subtracted the larger term from the share: \\(63 − 7 = 56\\). A term counts parts, so the share is \\(9 × 5 = 45\\).",
        "misconceptionId": "G6-COMPARE:d20-B"
      },
      {
        "text": "\\(45\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(7\\) parts are \\(63\\), so a part is \\(63 ÷ 7 = 9\\) and \\(5\\) parts are \\(9 × 5 = 45\\)."
      },
      {
        "text": "\\(35\\) pencils",
        "correct": false,
        "feedback": "Chose \\(35\\) pencils. Multiplied the two terms: \\(7 × 5 = 35\\). The \\(7\\) parts make \\(63\\), so a part is \\(9\\) and the smaller share is \\(9 × 5 = 45\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d20-A",
        "description": "Chose \\(9\\) pencils",
        "rootCause": "Values Not Actually Compared — Divided the share by its term and gave that as the smaller share: \\(63 ÷ 7 = 9\\).",
        "remediation": "The smaller share is \\(5\\) parts: \\(9 × 5 = 45\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d20-B",
        "description": "Chose \\(56\\) pencils",
        "rootCause": "Values Not Actually Compared — Subtracted the larger term from the share: \\(63 − 7 = 56\\).",
        "remediation": "A term counts parts, so the share is \\(9 × 5 = 45\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d20-D",
        "description": "Chose \\(35\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the two terms: \\(7 × 5 = 35\\).",
        "remediation": "The \\(7\\) parts make \\(63\\), so a part is \\(9\\) and the smaller share is \\(9 × 5 = 45\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Find \\(15\\%\\) of ₹\\(180\\).",
    "options": [
      {
        "text": "₹\\(18\\)",
        "correct": false,
        "feedback": "Chose ₹\\(18\\). Stopped after \\(10\\%\\): \\(180 ÷ 10 = 18\\), but \\(15\\%\\) needs another \\(5\\%\\) on top.",
        "misconceptionId": "G6-PERCENT:d21-A"
      },
      {
        "text": "₹\\(1.80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1.80\\). Divided by \\(100\\): \\(180 ÷ 100 = 1.8\\), which is only \\(1\\%\\), but \\(15\\%\\) is fifteen of those.",
        "misconceptionId": "G6-PERCENT:d21-B"
      },
      {
        "text": "₹\\(36\\)",
        "correct": false,
        "feedback": "Chose ₹\\(36\\). Added \\(10\\%\\) twice: \\(18 + 18 = 36\\), but the second part of \\(15\\%\\) is \\(5\\%\\), half of \\(10\\%\\).",
        "misconceptionId": "G6-PERCENT:d21-C"
      },
      {
        "text": "₹\\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is \\(180 ÷ 10 = 18\\), \\(5\\%\\) is \\(18 ÷ 2 = 9\\), so \\(15\\%\\) is \\(18 + 9 = 27\\)."
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6, extended here beyond simple percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d21-A",
        "description": "Chose ₹\\(18\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped after \\(10\\%\\): \\(180 ÷ 10 = 18\\), but \\(15\\%\\) needs another \\(5\\%\\) on top.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-B",
        "description": "Chose ₹\\(1.80\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\): \\(180 ÷ 100 = 1.8\\), which is only \\(1\\%\\), but \\(15\\%\\) is fifteen of those.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-C",
        "description": "Chose ₹\\(36\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(10\\%\\) twice: \\(18 + 18 = 36\\), but the second part of \\(15\\%\\) is \\(5\\%\\), half of \\(10\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Which mix matches rice to water of \\(4\\) cups to \\(6\\) cups?",
    "options": [
      {
        "text": "\\(10\\) cups of rice to \\(12\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(10\\) cups of rice to \\(12\\) cups of water. Added \\(6\\) to both numbers, \\(4 + 6 = 10\\) and \\(6 + 6 = 12\\), which keeps the gap but changes the ratio. \\(4 : 6\\) is \\(2 : 3\\), and \\(10 : 12\\) is \\(5 : 6\\).",
        "misconceptionId": "G6-RATIO:d22-A"
      },
      {
        "text": "\\(15\\) cups of rice to \\(10\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(15\\) cups of rice to \\(10\\) cups of water. Swapped the order, so \\(15 : 10\\) is \\(3 : 2\\), not \\(2 : 3\\). The rice is the smaller number: \\(4 : 6\\) is \\(2 : 3\\).",
        "misconceptionId": "G6-RATIOORDER:d22-B"
      },
      {
        "text": "\\(10\\) cups of rice to \\(15\\) cups of water",
        "correct": true,
        "feedback": "Correct. \\(4 : 6\\) divides by \\(2\\) to give \\(2 : 3\\), and \\(10 : 15\\) divides by \\(5\\) to give \\(2 : 3\\)."
      },
      {
        "text": "\\(8\\) cups of rice to \\(18\\) cups of water",
        "correct": false,
        "feedback": "Chose \\(8\\) cups of rice to \\(18\\) cups of water. Doubled the rice, \\(4 × 2 = 8\\), but trebled the water, \\(6 × 3 = 18\\). The ratio \\(8 : 18\\) is \\(4 : 9\\), not \\(2 : 3\\).",
        "misconceptionId": "G6-HALFDOUBLE:d22-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d22-A",
        "description": "Chose \\(10\\) cups of rice to \\(12\\) cups of water",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(6\\) to both numbers, \\(4 + 6 = 10\\) and \\(6 + 6 = 12\\), which keeps the gap but changes the ratio.",
        "remediation": "\\(4 : 6\\) is \\(2 : 3\\), and \\(10 : 12\\) is \\(5 : 6\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:d22-B",
        "description": "Chose \\(15\\) cups of rice to \\(10\\) cups of water",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the order, so \\(15 : 10\\) is \\(3 : 2\\), not \\(2 : 3\\).",
        "remediation": "The rice is the smaller number: \\(4 : 6\\) is \\(2 : 3\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d22-D",
        "description": "Chose \\(8\\) cups of rice to \\(18\\) cups of water",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the rice, \\(4 × 2 = 8\\), but trebled the water, \\(6 × 3 = 18\\).",
        "remediation": "The ratio \\(8 : 18\\) is \\(4 : 9\\), not \\(2 : 3\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Blue is \\(1\\) m, red is \\(45\\) cm. Red to blue, simplest form?",
    "options": [
      {
        "text": "\\(9 : 20\\) (red to blue)",
        "correct": true,
        "feedback": "Correct. \\(1\\) \\(m = 100\\) cm, red is first, and \\(45\\) and \\(100\\) both divide by \\(5\\): \\(45 ÷ 5 = 9\\) and \\(100 ÷ 5 = 20\\), so \\(9 : 20\\)."
      },
      {
        "text": "\\(20 : 9\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(20 : 9\\) (red to blue). Converted correctly and divided by \\(5\\), but wrote the blue first. Red comes first in red to blue, so it is \\(9 : 20\\).",
        "misconceptionId": "G6-RATIOORDER:d23-B"
      },
      {
        "text": "\\(9 : 2\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(9 : 2\\) (red to blue). Took \\(1\\) m as \\(10\\) cm, so \\(45\\) and \\(10\\) divided by \\(5\\) gave \\(9\\) and \\(2\\). \\(1\\) m is \\(100\\) cm, so \\(45\\) and \\(100\\) divided by \\(5\\) give \\(9 : 20\\).",
        "misconceptionId": "G6-UNITCONV:d23-C"
      },
      {
        "text": "\\(45 : 1\\) (red to blue)",
        "correct": false,
        "feedback": "Chose \\(45 : 1\\) (red to blue). Wrote \\(45\\) and \\(1\\) as they stand, without changing the metre to centimetres. \\(1\\) m is \\(100\\) cm, and \\(45\\) and \\(100\\) both divide by \\(5\\), giving \\(9 : 20\\).",
        "misconceptionId": "G6-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:d23-B",
        "description": "Chose \\(20 : 9\\) (red to blue)",
        "rootCause": "Ratio Written in the Wrong Order — Converted correctly and divided by \\(5\\), but wrote the blue first.",
        "remediation": "Red comes first in red to blue, so it is \\(9 : 20\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d23-C",
        "description": "Chose \\(9 : 2\\) (red to blue)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took \\(1\\) m as \\(10\\) cm, so \\(45\\) and \\(10\\) divided by \\(5\\) gave \\(9\\) and \\(2\\).",
        "remediation": "\\(1\\) m is \\(100\\) cm, so \\(45\\) and \\(100\\) divided by \\(5\\) give \\(9 : 20\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d23-D",
        "description": "Chose \\(45 : 1\\) (red to blue)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote \\(45\\) and \\(1\\) as they stand, without changing the metre to centimetres.",
        "remediation": "\\(1\\) m is \\(100\\) cm, and \\(45\\) and \\(100\\) both divide by \\(5\\), giving \\(9 : 20\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "\\(15\\%\\) of ₹\\(80\\): \\(10\\%\\) is ₹\\(8\\), \\(5\\%\\) is ₹\\(2\\), total ₹\\(10\\). First wrong step?",
    "options": [
      {
        "text": "\\(10\\%\\) is ₹\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\) is ₹\\(8\\). Divided by \\(100\\) and doubted the ₹\\(8\\), \\(80 ÷ 100 = 0.8\\); \\(10\\%\\) is one tenth, \\(80 ÷ 10 = 8\\), so this step is right.",
        "misconceptionId": "G6-PERCENT:d24-A"
      },
      {
        "text": "\\(5\\%\\) is ₹\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) is half of \\(10\\%\\), \\(8 ÷ 2 = 4\\), not ₹\\(2\\); so the total should be \\(8 + 4 = 12\\)."
      },
      {
        "text": "the total is ₹\\(10\\)",
        "correct": false,
        "feedback": "Chose the total is ₹\\(10\\). Added \\(8 + 4 = 12\\) as the right total and blamed the last line; \\(8 + 2 = 10\\) does add up, the slip is \\(5\\%\\), which is \\(80 ÷ 20 = 4\\).",
        "misconceptionId": "G6-PERCENT:d24-C"
      },
      {
        "text": "none of the steps",
        "correct": false,
        "feedback": "Chose none of the steps. Accepted \\(5\\%\\) as ₹\\(2\\) because \\(8 ÷ 4 = 2\\), a quarter of \\(10\\%\\); \\(5\\%\\) is half of \\(10\\%\\), \\(8 ÷ 2 = 4\\).",
        "misconceptionId": "G6-PERCENT:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d24-A",
        "description": "Chose \\(10\\%\\) is ₹\\(8\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(100\\) and doubted the ₹\\(8\\), \\(80 ÷ 100 = 0.8\\); \\(10\\%\\) is one tenth, \\(80 ÷ 10 = 8\\), so this step is right.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d24-C",
        "description": "Chose the total is ₹\\(10\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(8 + 4 = 12\\) as the right total and blamed the last line; \\(8 + 2 = 10\\) does add up, the slip is \\(5\\%\\), which is \\(80 ÷ 20 = 4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d24-D",
        "description": "Chose none of the steps",
        "rootCause": "Percentage Read as a Plain Number — Accepted \\(5\\%\\) as ₹\\(2\\) because \\(8 ÷ 4 = 2\\), a quarter of \\(10\\%\\); \\(5\\%\\) is half of \\(10\\%\\), \\(8 ÷ 2 = 4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "\\(15\\%\\) of a class walk. What fraction walk, in simplest form?",
    "options": [
      {
        "text": "\\(\\frac{15}{20}\\) of the class",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{20}\\) of the class. Divided only the bottom of \\(\\frac{15}{100}\\) by \\(5\\) and left the top alone. Both terms must be divided by \\(5\\), so \\(\\frac{15}{100}\\) becomes \\(\\frac{3}{20}\\).",
        "misconceptionId": "G6-INCOMPLETE:r1-A"
      },
      {
        "text": "\\(\\frac{3}{20}\\) of the class",
        "correct": true,
        "feedback": "Correct. \\(15\\% = \\frac{15}{100}\\); dividing top and bottom by \\(5\\) gives \\(15 ÷ 5 = 3\\) and \\(100 ÷ 5 = 20\\), so \\(\\frac{3}{20}\\)."
      },
      {
        "text": "\\(\\frac{1}{5}\\) of the class",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\) of the class. Used the digits \\(1\\) and \\(5\\) of \\(15\\) as the top and bottom of a fraction. \\(15\\%\\) is \\(\\frac{15}{100}\\), which simplifies to \\(\\frac{3}{20}\\).",
        "misconceptionId": "G6-PERCENT:r1-C"
      },
      {
        "text": "\\(\\frac{20}{3}\\) of the class",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{3}\\) of the class. Divided both terms by \\(5\\) to reach \\(\\frac{3}{20}\\) and then turned it upside down. Fewer than the whole class walk, so the fraction is \\(\\frac{3}{20}\\).",
        "misconceptionId": "G6-RATIOORDER:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a percentage as a fraction in simplest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r1-A",
        "description": "Chose \\(\\frac{15}{20}\\) of the class",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the bottom of \\(\\frac{15}{100}\\) by \\(5\\) and left the top alone.",
        "remediation": "Both terms must be divided by \\(5\\), so \\(\\frac{15}{100}\\) becomes \\(\\frac{3}{20}\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r1-C",
        "description": "Chose \\(\\frac{1}{5}\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Used the digits \\(1\\) and \\(5\\) of \\(15\\) as the top and bottom of a fraction.",
        "remediation": "\\(15\\%\\) is \\(\\frac{15}{100}\\), which simplifies to \\(\\frac{3}{20}\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:r1-D",
        "description": "Chose \\(\\frac{20}{3}\\) of the class",
        "rootCause": "Ratio Written in the Wrong Order — Divided both terms by \\(5\\) to reach \\(\\frac{3}{20}\\) and then turned it upside down.",
        "remediation": "Fewer than the whole class walk, so the fraction is \\(\\frac{3}{20}\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Anu and Biju share money \\(8 : 3\\). Anu gets ₹\\(72\\). What does Biju get?",
    "options": [
      {
        "text": "₹\\(9\\) (Biju's share)",
        "correct": false,
        "feedback": "Chose ₹\\(9\\) (Biju's share). Divided Anu's money by her term and gave that: \\(72 ÷ 8 = 9\\). Biju has \\(3\\) parts: \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-A"
      },
      {
        "text": "₹\\(24\\) (Biju's share)",
        "correct": false,
        "feedback": "Chose ₹\\(24\\) (Biju's share). Divided Anu's money by Biju's term: \\(72 ÷ 3 = 24\\). A part is \\(72 ÷ 8 = 9\\), so Biju gets \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-B"
      },
      {
        "text": "₹\\(99\\) (Biju's share)",
        "correct": false,
        "feedback": "Chose ₹\\(99\\) (Biju's share). Added Anu's and Biju's money to give the whole: \\(72 + 27 = 99\\). Only Biju's share is asked: \\(9 × 3 = 27\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-C"
      },
      {
        "text": "₹\\(27\\) (Biju's share)",
        "correct": true,
        "feedback": "Correct. \\(8\\) parts are \\(72\\), so a part is \\(72 ÷ 8 = 9\\) and Biju's \\(3\\) parts are \\(9 × 3 = 27\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the other share from one share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r2-A",
        "description": "Chose ₹\\(9\\) (Biju's share)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided Anu's money by her term and gave that: \\(72 ÷ 8 = 9\\).",
        "remediation": "Biju has \\(3\\) parts: \\(9 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r2-B",
        "description": "Chose ₹\\(24\\) (Biju's share)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided Anu's money by Biju's term: \\(72 ÷ 3 = 24\\).",
        "remediation": "A part is \\(72 ÷ 8 = 9\\), so Biju gets \\(9 × 3 = 27\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-C",
        "description": "Chose ₹\\(99\\) (Biju's share)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added Anu's and Biju's money to give the whole: \\(72 + 27 = 99\\).",
        "remediation": "Only Biju's share is asked: \\(9 × 3 = 27\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A \\(140\\) litre drum is \\(15\\%\\) full. How many litres?",
    "options": [
      {
        "text": "\\(119\\) litres",
        "correct": false,
        "feedback": "Chose \\(119\\) litres. Subtracted the full part from the drum: \\(140 − 21 = 119\\), but that is the empty part.",
        "misconceptionId": "G6-RATIOPARTS:r3-A"
      },
      {
        "text": "\\(28\\) litres",
        "correct": false,
        "feedback": "Chose \\(28\\) litres. Doubled \\(10\\%\\) to make \\(15\\%\\): \\(14 + 14 = 28\\), but \\(15\\%\\) is \\(10\\%\\) plus only a half of \\(10\\%\\).",
        "misconceptionId": "G6-PERCENT:r3-B"
      },
      {
        "text": "\\(21\\) litres",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is \\(140 ÷ 10 = 14\\), \\(5\\%\\) is \\(14 ÷ 2 = 7\\), so \\(15\\%\\) is \\(14 + 7 = 21\\)."
      },
      {
        "text": "\\(15.4\\) litres",
        "correct": false,
        "feedback": "Chose \\(15.4\\) litres. Added \\(1\\%\\) to \\(10\\%\\): \\(14 + 1.4 = 15.4\\), but the second part of \\(15\\%\\) is \\(5\\%\\), which is \\(14 ÷ 2 = 7\\).",
        "misconceptionId": "G6-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for building \\(15\\%\\) from \\(10\\%\\) and \\(5\\%\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r3-A",
        "description": "Chose \\(119\\) litres",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the full part from the drum: \\(140 − 21 = 119\\), but that is the empty part.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-B",
        "description": "Chose \\(28\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Doubled \\(10\\%\\) to make \\(15\\%\\): \\(14 + 14 = 28\\), but \\(15\\%\\) is \\(10\\%\\) plus only a half of \\(10\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-D",
        "description": "Chose \\(15.4\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Added \\(1\\%\\) to \\(10\\%\\): \\(14 + 1.4 = 15.4\\), but the second part of \\(15\\%\\) is \\(5\\%\\), which is \\(14 ÷ 2 = 7\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Which reads at the same rate as \\(6\\) pages in \\(4\\) hours?",
    "options": [
      {
        "text": "\\(15\\) pages in \\(10\\) hours",
        "correct": true,
        "feedback": "Correct. \\(6 : 4\\) divides by \\(2\\) to give \\(3 : 2\\), and \\(15 : 10\\) divides by \\(5\\) to give \\(3 : 2\\)."
      },
      {
        "text": "\\(4\\) pages in \\(6\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) pages in \\(6\\) hours. Swapped the pages and the hours, so \\(4 : 6\\) is \\(2 : 3\\), not \\(3 : 2\\). The pages are the larger number: \\(6 : 4\\) is \\(3 : 2\\).",
        "misconceptionId": "G6-RATIOORDER:r4-B"
      },
      {
        "text": "\\(9\\) pages in \\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(9\\) pages in \\(4\\) hours. Multiplied the pages by \\(1.5\\), \\(6 × 1.5 = 9\\), but left the hours at \\(4\\). Both numbers must grow together: \\(9 : 4\\) is not \\(3 : 2\\).",
        "misconceptionId": "G6-UNITARY:r4-C"
      },
      {
        "text": "\\(12\\) pages in \\(10\\) hours",
        "correct": false,
        "feedback": "Chose \\(12\\) pages in \\(10\\) hours. Kept the difference of \\(2\\) between the numbers, \\(6 − 4 = 2\\) and \\(12 − 10 = 2\\), instead of the ratio. \\(6 : 4\\) is \\(3 : 2\\), but \\(12 : 10\\) is \\(6 : 5\\).",
        "misconceptionId": "G6-RATIO:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for matching a ratio of rice to water.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:r4-B",
        "description": "Chose \\(4\\) pages in \\(6\\) hours",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the pages and the hours, so \\(4 : 6\\) is \\(2 : 3\\), not \\(3 : 2\\).",
        "remediation": "The pages are the larger number: \\(6 : 4\\) is \\(3 : 2\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:r4-C",
        "description": "Chose \\(9\\) pages in \\(4\\) hours",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Multiplied the pages by \\(1.5\\), \\(6 × 1.5 = 9\\), but left the hours at \\(4\\).",
        "remediation": "Both numbers must grow together: \\(9 : 4\\) is not \\(3 : 2\\)."
      },
      {
        "misconceptionId": "G6-RATIO:r4-D",
        "description": "Chose \\(12\\) pages in \\(10\\) hours",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Kept the difference of \\(2\\) between the numbers, \\(6 − 4 = 2\\) and \\(12 − 10 = 2\\), instead of the ratio.",
        "remediation": "\\(6 : 4\\) is \\(3 : 2\\), but \\(12 : 10\\) is \\(6 : 5\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Flour is \\(1\\) kg, sugar is \\(700\\) g. Sugar to flour, simplest form?",
    "options": [
      {
        "text": "\\(10 : 7\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(10 : 7\\) (sugar to flour). Followed the order the sentence lists the amounts, flour then sugar, after converting correctly. The question asks sugar to flour, so the terms go \\(7 : 10\\).",
        "misconceptionId": "G6-RATIOORDER:r5-A"
      },
      {
        "text": "\\(7 : 10\\) (sugar to flour)",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg = \\(1000\\) g, and \\(700\\) and \\(1000\\) both divide by \\(100\\): \\(700 ÷ 100 = 7\\) and \\(1000 ÷ 100 = 10\\), so \\(7 : 10\\)."
      },
      {
        "text": "\\(7 : 1\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(7 : 1\\) (sugar to flour). Read \\(700\\) g as \\(7\\) kg, so the pair looked like \\(7\\) kg to \\(1\\) kg. \\(700\\) g is less than \\(1\\) kg: \\(1\\) kg = \\(1000\\) g, and \\(700 : 1000 = 7 : 10\\).",
        "misconceptionId": "G6-OTHER:r5-C"
      },
      {
        "text": "\\(7 : 3\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(7 : 3\\) (sugar to flour). Subtracted to find how much more flour than sugar, \\(1000 − 700 = 300\\), and used that as the flour term, so \\(700 : 300\\) became \\(7 : 3\\). The flour is the whole \\(1000\\): \\(700 : 1000 = 7 : 10\\).",
        "misconceptionId": "G6-RATIOPARTS:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for converting to one unit and keeping the asked order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOORDER:r5-A",
        "description": "Chose \\(10 : 7\\) (sugar to flour)",
        "rootCause": "Ratio Written in the Wrong Order — Followed the order the sentence lists the amounts, flour then sugar, after converting correctly.",
        "remediation": "The question asks sugar to flour, so the terms go \\(7 : 10\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r5-C",
        "description": "Chose \\(7 : 1\\) (sugar to flour)",
        "rootCause": "Not Yet Grouped (Grade 6) — Read \\(700\\) g as \\(7\\) kg, so the pair looked like \\(7\\) kg to \\(1\\) kg.",
        "remediation": "\\(700\\) g is less than \\(1\\) kg: \\(1\\) kg = \\(1000\\) g, and \\(700 : 1000 = 7 : 10\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r5-D",
        "description": "Chose \\(7 : 3\\) (sugar to flour)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted to find how much more flour than sugar, \\(1000 − 700 = 300\\), and used that as the flour term, so \\(700 : 300\\) became \\(7 : 3\\).",
        "remediation": "The flour is the whole \\(1000\\): \\(700 : 1000 = 7 : 10\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A worked answer finds \\(35\\%\\) of \\(60\\) kg. Which step goes wrong first?",
    "options": [
      {
        "text": "\\(5\\%\\) is \\(6 ÷ 5 = 1.2\\) kg",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) is half of \\(10\\%\\), \\(6 ÷ 2 = 3\\), not \\(6 ÷ 5 = 1.2\\); so \\(35\\%\\) is \\(18 + 3 = 21\\)."
      },
      {
        "text": "\\(30\\%\\) is \\(3 × 6 = 18\\) kg",
        "correct": false,
        "feedback": "Chose \\(30\\%\\) is \\(3 × 6 = 18\\) kg. Built \\(30\\%\\) as \\(10\\% + 10\\%\\), \\(6 + 6 = 12\\), and doubted the \\(18\\); \\(30\\%\\) is three tenths, \\(3 × 6 = 18\\), so this line is right.",
        "misconceptionId": "G6-PERCENT:r6-B"
      },
      {
        "text": "\\(10\\%\\) of \\(60\\) is \\(6\\) kg",
        "correct": false,
        "feedback": "Chose \\(10\\%\\) of \\(60\\) is \\(6\\) kg. Took \\(10\\%\\) as a fifth, \\(60 ÷ 5 = 12\\), and doubted the \\(6\\); \\(10\\%\\) is one tenth, \\(60 ÷ 10 = 6\\), so this line is right.",
        "misconceptionId": "G6-PERCENT:r6-C"
      },
      {
        "text": "\\(35\\%\\) is \\(18 + 1.2 = 19.2\\) kg",
        "correct": false,
        "feedback": "Chose \\(35\\%\\) is \\(18 + 1.2 = 19.2\\) kg. Expected the last piece to be a whole \\(10\\%\\), \\(18 + 6 = 24\\), and rejected \\(19.2\\); the sum follows from the line above, and the first slip is \\(5\\%\\), \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-PERCENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a percentage build.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r6-B",
        "description": "Chose \\(30\\%\\) is \\(3 × 6 = 18\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Built \\(30\\%\\) as \\(10\\% + 10\\%\\), \\(6 + 6 = 12\\), and doubted the \\(18\\); \\(30\\%\\) is three tenths, \\(3 × 6 = 18\\), so this line is right.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r6-C",
        "description": "Chose \\(10\\%\\) of \\(60\\) is \\(6\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) as a fifth, \\(60 ÷ 5 = 12\\), and doubted the \\(6\\); \\(10\\%\\) is one tenth, \\(60 ÷ 10 = 6\\), so this line is right.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r6-D",
        "description": "Chose \\(35\\%\\) is \\(18 + 1.2 = 19.2\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Expected the last piece to be a whole \\(10\\%\\), \\(18 + 6 = 24\\), and rejected \\(19.2\\); the sum follows from the line above, and the first slip is \\(5\\%\\), \\(6 ÷ 2 = 3\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A test is \\(40\\%\\) marked; mark another \\(\\frac{1}{4}\\). Give the total as a decimal.",
    "options": [
      {
        "text": "\\(0.29\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.29\\) of the test. Changed \\(40\\%\\) to \\(0.04\\) by dividing by \\(1000\\), then added \\(0.04 + 0.25 = 0.29\\). \\(40\\%\\) is \\(0.4\\), so \\(0.4 + 0.25 = 0.65\\).",
        "misconceptionId": "G6-PERCENT:r7-A"
      },
      {
        "text": "\\(0.44\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.44\\) of the test. Read \\(\\frac{1}{4}\\) as \\(4\\%\\) by using the bottom number and added \\(0.4 + 0.04 = 0.44\\). \\(\\frac{1}{4}\\) is \\(0.25\\), so \\(0.4 + 0.25 = 0.65\\).",
        "misconceptionId": "G6-PERCENT:r7-B"
      },
      {
        "text": "\\(0.1\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.1\\) of the test. Multiplied \\(0.4 × 0.25 = 0.1\\) instead of adding the two parts. Adding gives \\(0.4 + 0.25 = 0.65\\).",
        "misconceptionId": "G6-OPSWAP:r7-C"
      },
      {
        "text": "\\(0.65\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4} = \\frac{25}{100} = 25\\%\\), and \\(40\\% + 25\\% = 65\\%\\), which is \\(65 ÷ 100 = 0.65\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a fraction to a percentage and writing the total as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r7-A",
        "description": "Chose \\(0.29\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(40\\%\\) to \\(0.04\\) by dividing by \\(1000\\), then added \\(0.04 + 0.25 = 0.29\\).",
        "remediation": "\\(40\\%\\) is \\(0.4\\), so \\(0.4 + 0.25 = 0.65\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r7-B",
        "description": "Chose \\(0.44\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{1}{4}\\) as \\(4\\%\\) by using the bottom number and added \\(0.4 + 0.04 = 0.44\\).",
        "remediation": "\\(\\frac{1}{4}\\) is \\(0.25\\), so \\(0.4 + 0.25 = 0.65\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r7-C",
        "description": "Chose \\(0.1\\) of the test",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(0.4 × 0.25 = 0.1\\) instead of adding the two parts.",
        "remediation": "Adding gives \\(0.4 + 0.25 = 0.65\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Tara and Uma share marbles \\(3 : 8\\). Tara has \\(21\\). Uma has?",
    "options": [
      {
        "text": "\\(77\\) marbles",
        "correct": false,
        "feedback": "Chose \\(77\\) marbles. Added Tara's and Uma's marbles to give the whole: \\(21 + 56 = 77\\). Only Uma's share is asked: \\(7 × 8 = 56\\).",
        "misconceptionId": "G6-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(7\\) marbles",
        "correct": false,
        "feedback": "Chose \\(7\\) marbles. Divided Tara's marbles by her term and gave that as Uma's share: \\(21 ÷ 3 = 7\\). Uma has \\(8\\) parts: \\(7 × 8 = 56\\).",
        "misconceptionId": "G6-RATIOPARTS:r8-B"
      },
      {
        "text": "\\(56\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(3\\) parts are \\(21\\), so a part is \\(21 ÷ 3 = 7\\) and Uma's \\(8\\) parts are \\(7 × 8 = 56\\)."
      },
      {
        "text": "\\(63\\) marbles",
        "correct": false,
        "feedback": "Chose \\(63\\) marbles. Multiplied Tara's marbles by her own term: \\(21 × 3 = 63\\). Her \\(3\\) parts are \\(21\\), so a part is \\(7\\) and Uma has \\(7 × 8 = 56\\).",
        "misconceptionId": "G6-RATIOPARTS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the other share from one share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r8-A",
        "description": "Chose \\(77\\) marbles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added Tara's and Uma's marbles to give the whole: \\(21 + 56 = 77\\).",
        "remediation": "Only Uma's share is asked: \\(7 × 8 = 56\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r8-B",
        "description": "Chose \\(7\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided Tara's marbles by her term and gave that as Uma's share: \\(21 ÷ 3 = 7\\).",
        "remediation": "Uma has \\(8\\) parts: \\(7 × 8 = 56\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r8-D",
        "description": "Chose \\(63\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied Tara's marbles by her own term: \\(21 × 3 = 63\\).",
        "remediation": "Her \\(3\\) parts are \\(21\\), so a part is \\(7\\) and Uma has \\(7 × 8 = 56\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A \\(12\\) m by \\(18\\) m field: \\(25\\%\\) of its edge is fenced. Length?",
    "options": [
      {
        "text": "\\(54\\) m",
        "correct": false,
        "feedback": "Chose \\(54\\) m. Used the area, \\(12 × 18 = 216\\), and found a quarter, \\(216 ÷ 4 = 54\\), but the edge is the perimeter, \\(60\\) m.",
        "misconceptionId": "G6-OTHER:r9-A"
      },
      {
        "text": "\\(30\\) m",
        "correct": false,
        "feedback": "Chose \\(30\\) m. Took half of the perimeter, \\(60 ÷ 2 = 30\\), but \\(25\\%\\) is a quarter, \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G6-PERCENT:r9-B"
      },
      {
        "text": "\\(7.5\\) m",
        "correct": false,
        "feedback": "Chose \\(7.5\\) m. Added only two sides for the perimeter: \\(12 + 18 = 30\\) and \\(30 ÷ 4 = 7.5\\), but a rectangle has four sides.",
        "misconceptionId": "G6-DECALIGN:r9-C"
      },
      {
        "text": "\\(15\\) m",
        "correct": true,
        "feedback": "Correct. The perimeter is \\(12 + 18 = 30\\) and \\(30 × 2 = 60\\) m, and \\(25\\%\\) is a quarter: \\(60 ÷ 4 = 15\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage of a perimeter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r9-A",
        "description": "Chose \\(54\\) m",
        "rootCause": "Not Yet Grouped (Grade 6) — Used the area, \\(12 × 18 = 216\\), and found a quarter, \\(216 ÷ 4 = 54\\), but the edge is the perimeter, \\(60\\) m.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-PERCENT:r9-B",
        "description": "Chose \\(30\\) m",
        "rootCause": "Percentage Read as a Plain Number — Took half of the perimeter, \\(60 ÷ 2 = 30\\), but \\(25\\%\\) is a quarter, \\(60 ÷ 4 = 15\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-DECALIGN:r9-C",
        "description": "Chose \\(7.5\\) m",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added only two sides for the perimeter: \\(12 + 18 = 30\\) and \\(30 ÷ 4 = 7.5\\), but a rectangle has four sides.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(2\\) litres go \\(30\\) km, \\(5\\) litres go \\(75\\) km, \\(9\\) litres go ?",
    "options": [
      {
        "text": "\\(79\\) km",
        "correct": false,
        "feedback": "Chose \\(79\\) km. Added the \\(4\\) extra litres to the \\(75\\) km: \\(75 + 4 = 79\\), as if the table were additive. \\(1\\) litre goes \\(30 ÷ 2 = 15\\) km, so \\(15 × 9 = 135\\) km.",
        "misconceptionId": "G6-UNITARY:r10-A"
      },
      {
        "text": "\\(105\\) km",
        "correct": false,
        "feedback": "Chose \\(105\\) km. Added the two known distances, \\(30 + 75 = 105\\), instead of using the rate. \\(1\\) litre goes \\(30 ÷ 2 = 15\\) km, so \\(9\\) litres go \\(15 × 9 = 135\\) km.",
        "misconceptionId": "G6-WRONGOP:r10-B"
      },
      {
        "text": "\\(135\\) km",
        "correct": true,
        "feedback": "Correct. \\(30 ÷ 2 = 15\\) km for \\(1\\) litre, so \\(9\\) litres go \\(15 × 9 = 135\\) km."
      },
      {
        "text": "\\(45\\) km",
        "correct": false,
        "feedback": "Chose \\(45\\) km. Subtracted the two distances, \\(75 − 30 = 45\\), which is the distance for the \\(3\\) litres between the rows. \\(15 × 9 = 135\\) km.",
        "misconceptionId": "G6-RATIO:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a table of pages and hours.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:r10-A",
        "description": "Chose \\(79\\) km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(4\\) extra litres to the \\(75\\) km: \\(75 + 4 = 79\\), as if the table were additive.",
        "remediation": "\\(1\\) litre goes \\(30 ÷ 2 = 15\\) km, so \\(15 × 9 = 135\\) km."
      },
      {
        "misconceptionId": "G6-WRONGOP:r10-B",
        "description": "Chose \\(105\\) km",
        "rootCause": "Wrong Operation Substituted — Added the two known distances, \\(30 + 75 = 105\\), instead of using the rate.",
        "remediation": "\\(1\\) litre goes \\(30 ÷ 2 = 15\\) km, so \\(9\\) litres go \\(15 × 9 = 135\\) km."
      },
      {
        "misconceptionId": "G6-RATIO:r10-D",
        "description": "Chose \\(45\\) km",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted the two distances, \\(75 − 30 = 45\\), which is the distance for the \\(3\\) litres between the rows.",
        "remediation": "\\(15 × 9 = 135\\) km."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A shelter has \\(16\\) cats and \\(40\\) dogs. Cats to dogs, simplest form?",
    "options": [
      {
        "text": "\\(5 : 2\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(5 : 2\\) (cats to dogs). Reduced \\(16 : 40\\) correctly and then turned the result round. The cats stay first, so it is \\(2 : 5\\).",
        "misconceptionId": "G6-ROUND:r11-A"
      },
      {
        "text": "\\(2 : 5\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. The biggest number dividing \\(16\\) and \\(40\\) is \\(8\\), and \\(16 ÷ 8 = 2\\) and \\(40 ÷ 8 = 5\\), so \\(2 : 5\\)."
      },
      {
        "text": "\\(2 : 8\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(2 : 8\\) (cats to dogs). Divided \\(16\\) by \\(8\\) to get \\(2\\), then wrote the shared factor, \\(8\\), as the dogs term. The dogs term is divided too: \\(40 ÷ 8 = 5\\).",
        "misconceptionId": "G6-RATIO:r11-C"
      },
      {
        "text": "\\(2 : 3\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\) (cats to dogs). Found how many more dogs than cats, \\(40 − 16 = 24\\), and used that for the dogs term, so \\(16 : 24\\) became \\(2 : 3\\). The dogs term is the \\(40\\) itself: \\(16 : 40 = 2 : 5\\).",
        "misconceptionId": "G6-RATIOPARTS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying a ratio by its biggest common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r11-A",
        "description": "Chose \\(5 : 2\\) (cats to dogs)",
        "rootCause": "Rounding or Significant Figures Error — Reduced \\(16 : 40\\) correctly and then turned the result round.",
        "remediation": "The cats stay first, so it is \\(2 : 5\\)."
      },
      {
        "misconceptionId": "G6-RATIO:r11-C",
        "description": "Chose \\(2 : 8\\) (cats to dogs)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(16\\) by \\(8\\) to get \\(2\\), then wrote the shared factor, \\(8\\), as the dogs term.",
        "remediation": "The dogs term is divided too: \\(40 ÷ 8 = 5\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r11-D",
        "description": "Chose \\(2 : 3\\) (cats to dogs)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found how many more dogs than cats, \\(40 − 16 = 24\\), and used that for the dogs term, so \\(16 : 24\\) became \\(2 : 3\\).",
        "remediation": "The dogs term is the \\(40\\) itself: \\(16 : 40 = 2 : 5\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A \\(150\\) cm ribbon loses \\(40\\%\\); the rest makes \\(5\\) equal pieces. Each?",
    "options": [
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. \\(40\\%\\) of \\(150\\) is \\(2 × 30 = 60\\) cm; the rest is \\(150 − 60 = 90\\); then \\(90 ÷ 5 = 18\\)."
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Left out the cut and shared the whole ribbon, \\(150 ÷ 5 = 30\\); the rest is \\(150 − 60 = 90\\), and \\(90 ÷ 5 = 18\\).",
        "misconceptionId": "G6-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(22.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(22.5\\) cm. Took \\(40\\%\\) as a quarter, \\(150 ÷ 4 = 37.5\\), and kept the rest, \\(150 − 37.5 = 112.5\\), then \\(112.5 ÷ 5 = 22.5\\); \\(40\\%\\) of \\(150\\) is \\(60\\), and \\(90 ÷ 5 = 18\\).",
        "misconceptionId": "G6-PERCENT:r12-C"
      },
      {
        "text": "\\(12\\) cm",
        "correct": false,
        "feedback": "Chose \\(12\\) cm. Shared the part cut off, \\(60 ÷ 5 = 12\\), instead of the rest; the rest is \\(150 − 60 = 90\\), and \\(90 ÷ 5 = 18\\).",
        "misconceptionId": "G6-WRONGOP:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a percentage off, then sharing the rest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r12-B",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the cut and shared the whole ribbon, \\(150 ÷ 5 = 30\\); the rest is \\(150 − 60 = 90\\), and \\(90 ÷ 5 = 18\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PERCENT:r12-C",
        "description": "Chose \\(22.5\\) cm",
        "rootCause": "Percentage Read as a Plain Number — Took \\(40\\%\\) as a quarter, \\(150 ÷ 4 = 37.5\\), and kept the rest, \\(150 − 37.5 = 112.5\\), then \\(112.5 ÷ 5 = 22.5\\); \\(40\\%\\) of \\(150\\) is \\(60\\), and \\(90 ÷ 5 = 18\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-WRONGOP:r12-D",
        "description": "Chose \\(12\\) cm",
        "rootCause": "Wrong Operation Substituted — Shared the part cut off, \\(60 ÷ 5 = 12\\), instead of the rest; the rest is \\(150 − 60 = 90\\), and \\(90 ÷ 5 = 18\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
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
  title: "Percentages, Ratio and Proportion — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Percent meaning and equivalence, percentages of quantities, ratio meaning, simplifying and comparing, dividing in a ratio, proportion and the unitary method, and mixed multi-step problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with bigger numbers and more questions that need two steps. It is untimed. Write your working on paper before you choose. A percentage is written like 45% and a ratio like 2 : 3, read “2 to 3”.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
