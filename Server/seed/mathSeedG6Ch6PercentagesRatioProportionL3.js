// Percentages, Ratio and Proportion — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-percentages-ratio-proportion-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch6PercentagesRatioProportionL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-6-percentages-ratio-proportion";
const CHAPTER_NAME = "Percentages, Ratio and Proportion";
const LEVEL = 3;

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
    "question": "Add \\(0.3\\) and \\(0.45\\) of a test, then write the total as a percentage.",
    "options": [
      {
        "text": "\\(48\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(48\\%\\) of the test. Treated \\(0.3\\) as \\(3\\%\\), so the sum was \\(3\\% + 45\\% = 48\\%\\). \\(0.3\\) is \\(30\\) hundredths, so \\(30\\% + 45\\% = 75\\%\\).",
        "misconceptionId": "G6-PERCENT:w1-A"
      },
      {
        "text": "\\(0.75\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.75\\%\\) of the test. Added \\(0.3 + 0.45 = 0.75\\), then put a percent sign straight on it without converting. \\(0.75\\) is \\(75\\) hundredths, so \\(75\\%\\).",
        "misconceptionId": "G6-PERCENT:w1-B"
      },
      {
        "text": "\\(75\\%\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(0.3 + 0.45 = 0.75\\), which is \\(75\\) hundredths, so \\(75\\%\\)."
      },
      {
        "text": "\\(25\\%\\) of the test",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) of the test. Found the part left over, \\(1 − 0.75 = 0.25\\), instead of the total asked for. The total \\(0.75\\) is \\(75\\%\\).",
        "misconceptionId": "G6-WRONGOP:w1-D"
      }
    ],
    "retryHint": "Add the two decimals first, lining up the points, then write the total in hundredths.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w1-A",
        "description": "Chose \\(48\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Treated \\(0.3\\) as \\(3\\%\\), so the sum was \\(3\\% + 45\\% = 48\\%\\).",
        "remediation": "\\(0.3\\) is \\(30\\) hundredths, so \\(30\\% + 45\\% = 75\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:w1-B",
        "description": "Chose \\(0.75\\%\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Added \\(0.3 + 0.45 = 0.75\\), then put a percent sign straight on it without converting.",
        "remediation": "\\(0.75\\) is \\(75\\) hundredths, so \\(75\\%\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w1-D",
        "description": "Chose \\(25\\%\\) of the test",
        "rootCause": "Wrong Operation Substituted — Found the part left over, \\(1 − 0.75 = 0.25\\), instead of the total asked for.",
        "remediation": "The total \\(0.75\\) is \\(75\\%\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "The ratio \\(5 : 7\\) splits \\(60\\) pencils. How many does the \\(7\\) get?",
    "options": [
      {
        "text": "\\(25\\) pencils",
        "correct": false,
        "feedback": "Chose \\(25\\) pencils. Gave the \\(5\\) its share, \\(5\\) parts of \\(5\\): \\(5 × 5 = 25\\). The \\(7\\) gets \\(7\\) parts: \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:w2-A"
      },
      {
        "text": "\\(12\\) pencils",
        "correct": false,
        "feedback": "Chose \\(12\\) pencils. Added the two terms and read the sum as pencils: \\(5 + 7 = 12\\). A part is \\(60 ÷ 12 = 5\\), so the \\(7\\) gets \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:w2-B"
      },
      {
        "text": "\\(53\\) pencils",
        "correct": false,
        "feedback": "Chose \\(53\\) pencils. Subtracted the \\(7\\) from the total: \\(60 − 7 = 53\\). A term counts parts, so the \\(7\\) gets \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:w2-C"
      },
      {
        "text": "\\(35\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(5 + 7 = 12\\) parts, a part is \\(60 ÷ 12 = 5\\), and \\(7\\) parts are \\(5 × 7 = 35\\)."
      }
    ],
    "retryHint": "Add the terms to count parts, divide the pencils by that count, then take the \\(7\\) parts.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w2-A",
        "description": "Chose \\(25\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the \\(5\\) its share, \\(5\\) parts of \\(5\\): \\(5 × 5 = 25\\).",
        "remediation": "The \\(7\\) gets \\(7\\) parts: \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w2-B",
        "description": "Chose \\(12\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two terms and read the sum as pencils: \\(5 + 7 = 12\\).",
        "remediation": "A part is \\(60 ÷ 12 = 5\\), so the \\(7\\) gets \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:w2-C",
        "description": "Chose \\(53\\) pencils",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the \\(7\\) from the total: \\(60 − 7 = 53\\).",
        "remediation": "A term counts parts, so the \\(7\\) gets \\(5 × 7 = 35\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A drum holds \\(60\\) litres. \\(20\\%\\) leaks out. How many litres leak?",
    "options": [
      {
        "text": "\\(12\\) litres",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is \\(60 ÷ 10 = 6\\), and \\(20\\%\\) is \\(6 × 2 = 12\\)."
      },
      {
        "text": "\\(6\\) litres",
        "correct": false,
        "feedback": "Chose \\(6\\) litres. Stopped after \\(10\\%\\): \\(60 ÷ 10 = 6\\), but \\(20\\%\\) is two lots of \\(10\\%\\).",
        "misconceptionId": "G6-PERCENT:w3-B"
      },
      {
        "text": "\\(3\\) litres",
        "correct": false,
        "feedback": "Chose \\(3\\) litres. Divided by \\(20\\): \\(60 ÷ 20 = 3\\), but \\(20\\%\\) is \\(20\\) in every \\(100\\), not a share into \\(20\\) parts.",
        "misconceptionId": "G6-PERCENT:w3-C"
      },
      {
        "text": "\\(20\\) litres",
        "correct": false,
        "feedback": "Chose \\(20\\) litres. Took \\(20\\%\\) to mean \\(20\\) litres and ignored the \\(60\\) litres, but \\(20\\%\\) is a share of the drum.",
        "misconceptionId": "G6-PERCENT:w3-D"
      }
    ],
    "retryHint": "First find the amount for \\(10\\%\\), then think how many lots of \\(10\\%\\) make \\(20\\%\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w3-B",
        "description": "Chose \\(6\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Stopped after \\(10\\%\\): \\(60 ÷ 10 = 6\\), but \\(20\\%\\) is two lots of \\(10\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-C",
        "description": "Chose \\(3\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(20\\): \\(60 ÷ 20 = 3\\), but \\(20\\%\\) is \\(20\\) in every \\(100\\), not a share into \\(20\\) parts.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w3-D",
        "description": "Chose \\(20\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) to mean \\(20\\) litres and ignored the \\(60\\) litres, but \\(20\\%\\) is a share of the drum.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A van goes \\(84\\) km on \\(7\\) litres. How far on \\(10\\) litres?",
    "options": [
      {
        "text": "\\(58.8\\) km",
        "correct": false,
        "feedback": "Chose \\(58.8\\) km. Divided by \\(10\\) and then multiplied by \\(7\\), the wrong way round: \\(84 ÷ 10 = 8.4\\), and \\(8.4 × 7 = 58.8\\). Find \\(1\\) litre first: \\(84 ÷ 7 = 12\\), then \\(12 × 10 = 120\\) km.",
        "misconceptionId": "G6-ROUND:w4-A"
      },
      {
        "text": "\\(120\\) km",
        "correct": true,
        "feedback": "Correct. \\(1\\) litre gives \\(84 ÷ 7 = 12\\) km, so \\(10\\) litres give \\(12 × 10 = 120\\) km."
      },
      {
        "text": "\\(87\\) km",
        "correct": false,
        "feedback": "Chose \\(87\\) km. Added the \\(3\\) extra litres to the distance: \\(84 + 3 = 87\\). Each litre gives \\(12\\) km, so \\(10\\) litres give \\(12 × 10 = 120\\) km.",
        "misconceptionId": "G6-UNITARY:w4-C"
      },
      {
        "text": "\\(12\\) km",
        "correct": false,
        "feedback": "Chose \\(12\\) km. Found the distance for \\(1\\) litre, \\(84 ÷ 7 = 12\\), and stopped before multiplying by \\(10\\). \\(12 × 10 = 120\\) km.",
        "misconceptionId": "G6-UNITARY:w4-D"
      }
    ],
    "retryHint": "Find how far the van goes on \\(1\\) litre first, then use it for \\(10\\) litres.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w4-A",
        "description": "Chose \\(58.8\\) km",
        "rootCause": "Rounding or Significant Figures Error — Divided by \\(10\\) and then multiplied by \\(7\\), the wrong way round: \\(84 ÷ 10 = 8.4\\), and \\(8.4 × 7 = 58.8\\).",
        "remediation": "Find \\(1\\) litre first: \\(84 ÷ 7 = 12\\), then \\(12 × 10 = 120\\) km."
      },
      {
        "misconceptionId": "G6-UNITARY:w4-C",
        "description": "Chose \\(87\\) km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the \\(3\\) extra litres to the distance: \\(84 + 3 = 87\\).",
        "remediation": "Each litre gives \\(12\\) km, so \\(10\\) litres give \\(12 × 10 = 120\\) km."
      },
      {
        "misconceptionId": "G6-UNITARY:w4-D",
        "description": "Chose \\(12\\) km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Found the distance for \\(1\\) litre, \\(84 ÷ 7 = 12\\), and stopped before multiplying by \\(10\\).",
        "remediation": "\\(12 × 10 = 120\\) km."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A pen has \\(27\\) animals, \\(12\\) cats. Cats to dogs, simplest form?",
    "options": [
      {
        "text": "\\(4 : 9\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(4 : 9\\) (cats to dogs). Used all \\(27\\) animals as the dogs, so \\(12 : 27\\) became \\(4 : 9\\). The dogs are the rest: \\(27 − 12 = 15\\), and \\(12 : 15\\) simplifies to \\(4 : 5\\).",
        "misconceptionId": "G6-OTHER:w5-A"
      },
      {
        "text": "\\(5 : 4\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(5 : 4\\) (cats to dogs). Found the dogs, \\(15\\), and divided by \\(3\\) correctly, but wrote the dogs first. Cats come first, so it is \\(4 : 5\\).",
        "misconceptionId": "G6-RATIOORDER:w5-B"
      },
      {
        "text": "\\(4 : 5\\) (cats to dogs)",
        "correct": true,
        "feedback": "Correct. Dogs = \\(27 − 12 = 15\\), so cats to dogs is \\(12 : 15\\), and dividing both terms by \\(3\\) gives \\(4 : 5\\)."
      },
      {
        "text": "\\(4 : 15\\) (cats to dogs)",
        "correct": false,
        "feedback": "Chose \\(4 : 15\\) (cats to dogs). Divided only the cats term by \\(3\\), \\(12 ÷ 3 = 4\\), and left the \\(15\\). Both terms are divided, so \\(15 ÷ 3 = 5\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "First find the number of dogs by taking the cats from the total, then divide both terms by a common factor.",
    "backward": "Reducing fractions to their simplest form, from Stage 6, extended here beyond fractions to ratios.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w5-A",
        "description": "Chose \\(4 : 9\\) (cats to dogs)",
        "rootCause": "Not Yet Grouped (Grade 6) — Used all \\(27\\) animals as the dogs, so \\(12 : 27\\) became \\(4 : 9\\).",
        "remediation": "The dogs are the rest: \\(27 − 12 = 15\\), and \\(12 : 15\\) simplifies to \\(4 : 5\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:w5-B",
        "description": "Chose \\(5 : 4\\) (cats to dogs)",
        "rootCause": "Ratio Written in the Wrong Order — Found the dogs, \\(15\\), and divided by \\(3\\) correctly, but wrote the dogs first.",
        "remediation": "Cats come first, so it is \\(4 : 5\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-D",
        "description": "Chose \\(4 : 15\\) (cats to dogs)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the cats term by \\(3\\), \\(12 ÷ 3 = 4\\), and left the \\(15\\).",
        "remediation": "Both terms are divided, so \\(15 ÷ 3 = 5\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Make \\(0.9\\) litres of paint, blue to white \\(2 : 3\\). Blue, in ml?",
    "options": [
      {
        "text": "\\(540\\) ml",
        "correct": false,
        "feedback": "Chose \\(540\\) ml. Gave the white's three parts, \\(3 × 180 = 540\\); blue is the \\(2\\) parts, \\(2 × 180 = 360\\).",
        "misconceptionId": "G6-RATIOPARTS:w6-A"
      },
      {
        "text": "\\(0.36\\) ml",
        "correct": false,
        "feedback": "Chose \\(0.36\\) ml. Shared \\(0.9\\) without converting, \\(0.9 ÷ 5 = 0.18\\) and \\(2 × 0.18 = 0.36\\), and wrote ml after it; \\(0.36\\) is in litres, \\(0.36 × 1000 = 360\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(450\\) ml",
        "correct": false,
        "feedback": "Chose \\(450\\) ml. Divided by the \\(2\\) colours, \\(900 ÷ 2 = 450\\), instead of the \\(5\\) parts; \\(2 + 3 = 5\\), and \\(900 ÷ 5 = 180\\).",
        "misconceptionId": "G6-RATIO:w6-C"
      },
      {
        "text": "\\(360\\) ml",
        "correct": true,
        "feedback": "Correct. \\(0.9\\) litres is \\(0.9 × 1000 = 900\\) ml; one part is \\(900 ÷ 5 = 180\\), so blue is \\(2 × 180 = 360\\)."
      }
    ],
    "retryHint": "Change the litres to millilitres first, then split by the parts.",
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w6-A",
        "description": "Chose \\(540\\) ml",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the white's three parts, \\(3 × 180 = 540\\); blue is the \\(2\\) parts, \\(2 × 180 = 360\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-B",
        "description": "Chose \\(0.36\\) ml",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared \\(0.9\\) without converting, \\(0.9 ÷ 5 = 0.18\\) and \\(2 × 0.18 = 0.36\\), and wrote ml after it; \\(0.36\\) is in litres, \\(0.36 × 1000 = 360\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-RATIO:w6-C",
        "description": "Chose \\(450\\) ml",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided by the \\(2\\) colours, \\(900 ÷ 2 = 450\\), instead of the \\(5\\) parts; \\(2 + 3 = 5\\), and \\(900 ÷ 5 = 180\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "A mix has \\(12\\) sugar and \\(32\\) flour. Write sugar to flour, simplest form.",
    "options": [
      {
        "text": "\\(3 : 8\\) (sugar to flour)",
        "correct": true,
        "feedback": "Correct. The biggest number dividing \\(12\\) and \\(32\\) is \\(4\\), and \\(12 ÷ 4 = 3\\) and \\(32 ÷ 4 = 8\\), so \\(3 : 8\\)."
      },
      {
        "text": "\\(9 : 29\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(9 : 29\\) (sugar to flour). Subtracted \\(3\\) from each term, \\(12 − 3 = 9\\) and \\(32 − 3 = 29\\), to simplify. Dividing keeps a ratio: \\(12 ÷ 4 = 3\\) and \\(32 ÷ 4 = 8\\).",
        "misconceptionId": "G6-RATIOPARTS:w7-B"
      },
      {
        "text": "\\(3 : 32\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(3 : 32\\) (sugar to flour). Divided only the sugar term by \\(4\\), \\(12 ÷ 4 = 3\\), and left the \\(32\\). Both terms are divided, so \\(32 ÷ 4 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(8 : 3\\) (sugar to flour)",
        "correct": false,
        "feedback": "Chose \\(8 : 3\\) (sugar to flour). Divided both terms by \\(4\\) correctly but wrote the flour first. Sugar is named first, so it is \\(3 : 8\\).",
        "misconceptionId": "G6-RATIOORDER:w7-D"
      }
    ],
    "retryHint": "Find the biggest number that divides both terms exactly, then divide each term by it.",
    "backward": "Reducing fractions to their simplest form, from Stage 6, extended here beyond fractions to ratios.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:w7-B",
        "description": "Chose \\(9 : 29\\) (sugar to flour)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted \\(3\\) from each term, \\(12 − 3 = 9\\) and \\(32 − 3 = 29\\), to simplify.",
        "remediation": "Dividing keeps a ratio: \\(12 ÷ 4 = 3\\) and \\(32 ÷ 4 = 8\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-C",
        "description": "Chose \\(3 : 32\\) (sugar to flour)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the sugar term by \\(4\\), \\(12 ÷ 4 = 3\\), and left the \\(32\\).",
        "remediation": "Both terms are divided, so \\(32 ÷ 4 = 8\\)."
      },
      {
        "misconceptionId": "G6-RATIOORDER:w7-D",
        "description": "Chose \\(8 : 3\\) (sugar to flour)",
        "rootCause": "Ratio Written in the Wrong Order — Divided both terms by \\(4\\) correctly but wrote the flour first.",
        "remediation": "Sugar is named first, so it is \\(3 : 8\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Flour to sugar is \\(9 : 16\\). What percentage is flour?",
    "options": [
      {
        "text": "\\(64\\%\\) is flour",
        "correct": false,
        "feedback": "Chose \\(64\\%\\) is flour. Used the sugar term, \\(16 ÷ 25 = 0.64\\), which is \\(64\\%\\); flour is \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "misconceptionId": "G6-PERCENT:w8-A"
      },
      {
        "text": "\\(36\\%\\) is flour",
        "correct": true,
        "feedback": "Correct. The whole is \\(9 + 16 = 25\\); flour is \\(9 ÷ 25 = 0.36\\), which is \\(36\\%\\)."
      },
      {
        "text": "\\(9\\%\\) is flour",
        "correct": false,
        "feedback": "Chose \\(9\\%\\) is flour. Wrote the flour term as the percentage, \\(9\\) became \\(9\\%\\); the share is out of the whole, \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "misconceptionId": "G6-PERCENT:w8-C"
      },
      {
        "text": "\\(25\\%\\) is flour",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) is flour. Added the terms, \\(9 + 16 = 25\\), and wrote that as the percentage; flour is \\(9\\) of those \\(25\\), \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "misconceptionId": "G6-PERCENT:w8-D"
      }
    ],
    "retryHint": "Find the whole first, then write the flour part over it.",
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:w8-A",
        "description": "Chose \\(64\\%\\) is flour",
        "rootCause": "Percentage Read as a Plain Number — Used the sugar term, \\(16 ÷ 25 = 0.64\\), which is \\(64\\%\\); flour is \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w8-C",
        "description": "Chose \\(9\\%\\) is flour",
        "rootCause": "Percentage Read as a Plain Number — Wrote the flour term as the percentage, \\(9\\) became \\(9\\%\\); the share is out of the whole, \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:w8-D",
        "description": "Chose \\(25\\%\\) is flour",
        "rootCause": "Percentage Read as a Plain Number — Added the terms, \\(9 + 16 = 25\\), and wrote that as the percentage; flour is \\(9\\) of those \\(25\\), \\(9 ÷ 25 = 0.36 = 36\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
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
    "question": "Tanks: A \\(0.7\\) full, B \\(\\frac{3}{4}\\) full, C \\(72\\%\\) empty. List them fullest first.",
    "options": [
      {
        "text": "C, B, A",
        "correct": false,
        "feedback": "Chose C, B, A. Compared the bare numbers \\(0.7\\), \\(0.75\\) and \\(72\\) and ignored the word empty. In percentages the tanks are \\(70\\%\\), \\(75\\%\\) and \\(28\\%\\) full.",
        "misconceptionId": "G6-INCOMPLETE:d1-A"
      },
      {
        "text": "B, A, C",
        "correct": true,
        "feedback": "Correct. Full: \\(A = 0.7 = 70\\%\\), \\(B = \\frac{3}{4} = 75\\%\\), C = \\(100\\% − 72\\% = 28\\%\\). Fullest first is \\(75\\%\\), \\(70\\%\\), \\(28\\%\\), so B, A, C."
      },
      {
        "text": "C, A, B",
        "correct": false,
        "feedback": "Chose C, A, B. Listed the tanks least full first, \\(28\\%\\), \\(70\\%\\), \\(75\\%\\). The question asks for fullest first.",
        "misconceptionId": "G6-PERCENT:d1-C"
      },
      {
        "text": "B, C, A",
        "correct": false,
        "feedback": "Chose B, C, A. Took \\(72\\%\\) empty as \\(72\\%\\) full and listed \\(75\\%\\), \\(72\\%\\), \\(70\\%\\). Tank C is \\(100 − 72 = 28\\%\\) full, so it comes last.",
        "misconceptionId": "G6-PERCENT:d1-D"
      }
    ],
    "backward": "The equivalence between decimal and fraction forms, from Stage 6, extended here to percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d1-A",
        "description": "Chose C, B, A",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the bare numbers \\(0.7\\), \\(0.75\\) and \\(72\\) and ignored the word empty.",
        "remediation": "In percentages the tanks are \\(70\\%\\), \\(75\\%\\) and \\(28\\%\\) full."
      },
      {
        "misconceptionId": "G6-PERCENT:d1-C",
        "description": "Chose C, A, B",
        "rootCause": "Percentage Read as a Plain Number — Listed the tanks least full first, \\(28\\%\\), \\(70\\%\\), \\(75\\%\\).",
        "remediation": "The question asks for fullest first."
      },
      {
        "misconceptionId": "G6-PERCENT:d1-D",
        "description": "Chose B, C, A",
        "rootCause": "Percentage Read as a Plain Number — Took \\(72\\%\\) empty as \\(72\\%\\) full and listed \\(75\\%\\), \\(72\\%\\), \\(70\\%\\).",
        "remediation": "Tank C is \\(100 − 72 = 28\\%\\) full, so it comes last."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share ₹\\(6.30\\) in the ratio \\(4 : 5\\). How many paise is the smaller share?",
    "options": [
      {
        "text": "\\(280\\) paise",
        "correct": true,
        "feedback": "Correct. ₹\\(6.30\\) is \\(630\\) paise, \\(4 + 5 = 9\\) parts, a part is \\(630 ÷ 9 = 70\\), and \\(4\\) parts are \\(70 × 4 = 280\\)."
      },
      {
        "text": "\\(28\\) paise",
        "correct": false,
        "feedback": "Chose \\(28\\) paise. Turned ₹\\(2.80\\) into paise by multiplying by \\(10\\): \\(2.8 × 10 = 28\\). There are \\(100\\) paise in a rupee: \\(2.8 × 100 = 280\\).",
        "misconceptionId": "G6-UNITCONV:d2-B"
      },
      {
        "text": "\\(315\\) paise",
        "correct": false,
        "feedback": "Chose \\(315\\) paise. Halved the money as if the shares were equal: \\(630 ÷ 2 = 315\\). The shares are \\(4\\) and \\(5\\) parts: \\(630 ÷ 9 = 70\\), then \\(70 × 4 = 280\\).",
        "misconceptionId": "G6-HALFDOUBLE:d2-C"
      },
      {
        "text": "\\(350\\) paise",
        "correct": false,
        "feedback": "Chose \\(350\\) paise. Gave the larger share, \\(5\\) parts of \\(70\\) paise: \\(70 × 5 = 350\\). The smaller share is \\(4\\) parts: \\(70 × 4 = 280\\).",
        "misconceptionId": "G6-COMPARE:d2-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "Later in this chapter a ratio share is written as a percentage of the whole.",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:d2-B",
        "description": "Chose \\(28\\) paise",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Turned ₹\\(2.80\\) into paise by multiplying by \\(10\\): \\(2.8 × 10 = 28\\).",
        "remediation": "There are \\(100\\) paise in a rupee: \\(2.8 × 100 = 280\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d2-C",
        "description": "Chose \\(315\\) paise",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the money as if the shares were equal: \\(630 ÷ 2 = 315\\).",
        "remediation": "The shares are \\(4\\) and \\(5\\) parts: \\(630 ÷ 9 = 70\\), then \\(70 × 4 = 280\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d2-D",
        "description": "Chose \\(350\\) paise",
        "rootCause": "Values Not Actually Compared — Gave the larger share, \\(5\\) parts of \\(70\\) paise: \\(70 × 5 = 350\\).",
        "remediation": "The smaller share is \\(4\\) parts: \\(70 × 4 = 280\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A ₹\\(400\\) bag is \\(25\\%\\) off at shop A and ₹\\(90\\) off at shop B. Which shop is cheaper, and by how much?",
    "options": [
      {
        "text": "Shop B, by ₹\\(10\\)",
        "correct": false,
        "feedback": "Chose Shop B, by ₹\\(10\\). Divided by \\(5\\) for \\(25\\%\\): \\(400 ÷ 5 = 80\\), which is less than ₹\\(90\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "misconceptionId": "G6-PERCENT:d3-A"
      },
      {
        "text": "Shop B, by ₹\\(65\\)",
        "correct": false,
        "feedback": "Chose Shop B, by ₹\\(65\\). Took \\(25\\%\\) to mean ₹\\(25\\) off: \\(90 − 25 = 65\\), but \\(25\\%\\) of ₹\\(400\\) is a quarter of the price.",
        "misconceptionId": "G6-PERCENT:d3-B"
      },
      {
        "text": "Shop A, by ₹\\(100\\)",
        "correct": false,
        "feedback": "Chose Shop A, by ₹\\(100\\). Gave the \\(25\\%\\) discount, \\(400 ÷ 4 = 100\\), as the gap, but shop B also takes ₹\\(90\\) off, so the gap is \\(100 − 90\\).",
        "misconceptionId": "G6-PERCENT:d3-C"
      },
      {
        "text": "Shop A, by ₹\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of \\(400\\) is \\(400 ÷ 4 = 100\\), so shop A charges \\(400 − 100 = 300\\); shop B charges \\(400 − 90 = 310\\); the gap is \\(310 − 300 = 10\\)."
      }
    ],
    "backward": "Solving simple word problems involving percentages, such as finding discounted prices, from Stage 6, extended here beyond one discounted price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d3-A",
        "description": "Chose Shop B, by ₹\\(10\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(5\\) for \\(25\\%\\): \\(400 ÷ 5 = 80\\), which is less than ₹\\(90\\), but \\(25\\%\\) is a quarter, so divide by \\(4\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-B",
        "description": "Chose Shop B, by ₹\\(65\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) to mean ₹\\(25\\) off: \\(90 − 25 = 65\\), but \\(25\\%\\) of ₹\\(400\\) is a quarter of the price.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d3-C",
        "description": "Chose Shop A, by ₹\\(100\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the \\(25\\%\\) discount, \\(400 ÷ 4 = 100\\), as the gap, but shop B also takes ₹\\(90\\) off, so the gap is \\(100 − 90\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "\\(6\\) kg cost ₹\\(84\\). Find the price of \\(9\\) kg after a \\(10\\%\\) discount.",
    "options": [
      {
        "text": "₹\\(126\\) for \\(9\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(126\\) for \\(9\\) kg. Found the cost of \\(9\\) kg, \\(14 × 9 = 126\\), and forgot to take off the discount. \\(10\\%\\) of \\(126\\) is \\(12.60\\), so \\(126 − 12.60 =\\) ₹\\(113.40\\).",
        "misconceptionId": "G6-RATIOPARTS:d4-A"
      },
      {
        "text": "₹\\(12.60\\) for \\(9\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(12.60\\) for \\(9\\) kg. Found \\(10\\%\\) of the \\(9\\) kg cost, \\(126 ÷ 10 = 12.60\\), and gave the discount as the price. The price is what is left: \\(126 − 12.60 =\\) ₹\\(113.40\\).",
        "misconceptionId": "G6-PERCENT:d4-B"
      },
      {
        "text": "₹\\(113.40\\) for \\(9\\) kg",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg costs \\(84 ÷ 6 = 14\\), so \\(9\\) kg cost \\(14 × 9 = 126\\); \\(10\\%\\) off is \\(126 ÷ 10 = 12.60\\), so \\(126 − 12.60 =\\) ₹\\(113.40\\)."
      },
      {
        "text": "₹\\(117.60\\) for \\(9\\) kg",
        "correct": false,
        "feedback": "Chose ₹\\(117.60\\) for \\(9\\) kg. Took \\(10\\%\\) of the \\(6\\) kg price, \\(84 ÷ 10 = 8.40\\), instead of \\(10\\%\\) of the \\(9\\) kg price, and subtracted it: \\(126 − 8.40 = 117.60\\). The right discount is \\(126 ÷ 10 = 12.60\\).",
        "misconceptionId": "G6-PERCENT:d4-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d4-A",
        "description": "Chose ₹\\(126\\) for \\(9\\) kg",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the cost of \\(9\\) kg, \\(14 × 9 = 126\\), and forgot to take off the discount.",
        "remediation": "\\(10\\%\\) of \\(126\\) is \\(12.60\\), so \\(126 − 12.60 =\\) ₹\\(113.40\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d4-B",
        "description": "Chose ₹\\(12.60\\) for \\(9\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) of the \\(9\\) kg cost, \\(126 ÷ 10 = 12.60\\), and gave the discount as the price.",
        "remediation": "The price is what is left: \\(126 − 12.60 =\\) ₹\\(113.40\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d4-D",
        "description": "Chose ₹\\(117.60\\) for \\(9\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the \\(6\\) kg price, \\(84 ÷ 10 = 8.40\\), instead of \\(10\\%\\) of the \\(9\\) kg price, and subtracted it: \\(126 − 8.40 = 117.60\\).",
        "remediation": "The right discount is \\(126 ÷ 10 = 12.60\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Which mix has the most sugar for its flour?",
    "options": [
      {
        "text": "\\(250\\) g sugar, \\(0.9\\) kg flour",
        "correct": false,
        "feedback": "Chose \\(250\\) g sugar, \\(0.9\\) kg flour. Picked the mix with the most sugar, \\(250\\) g, without setting it against its flour. \\(\\frac{250}{900} = \\frac{5}{18} = \\frac{100}{360}\\), which is less than \\(\\frac{150}{500} = \\frac{3}{10} = \\frac{108}{360}\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(90\\) g sugar, \\(0.4\\) kg flour",
        "correct": false,
        "feedback": "Chose \\(90\\) g sugar, \\(0.4\\) kg flour. Picked the mix with the least flour, \\(0.4\\) kg, without setting it against its sugar. \\(\\frac{90}{400} = \\frac{9}{40} = \\frac{81}{360}\\), which is less than \\(\\frac{108}{360}\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(150\\) g sugar, \\(0.5\\) kg flour",
        "correct": true,
        "feedback": "Correct. Change kg to g and write sugar over flour: \\(\\frac{150}{500} = \\frac{3}{10} = \\frac{108}{360}\\), \\(\\frac{100}{600} = \\frac{1}{6} = \\frac{60}{360}\\), \\(\\frac{90}{400} = \\frac{9}{40} = \\frac{81}{360}\\), \\(\\frac{250}{900} = \\frac{5}{18} = \\frac{100}{360}\\). The largest is \\(150\\) g to \\(0.5\\) kg."
      },
      {
        "text": "\\(100\\) g sugar, \\(0.6\\) kg flour",
        "correct": false,
        "feedback": "Chose \\(100\\) g sugar, \\(0.6\\) kg flour. Ranked the fractions but took the smallest, \\(\\frac{100}{600} = \\frac{1}{6} = \\frac{60}{360}\\), instead of the largest. The largest is \\(\\frac{3}{10} = \\frac{108}{360}\\).",
        "misconceptionId": "G6-WRONGOP:d5-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d5-A",
        "description": "Chose \\(250\\) g sugar, \\(0.9\\) kg flour",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the mix with the most sugar, \\(250\\) g, without setting it against its flour.",
        "remediation": "\\(\\frac{250}{900} = \\frac{5}{18} = \\frac{100}{360}\\), which is less than \\(\\frac{150}{500} = \\frac{3}{10} = \\frac{108}{360}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-B",
        "description": "Chose \\(90\\) g sugar, \\(0.4\\) kg flour",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the mix with the least flour, \\(0.4\\) kg, without setting it against its sugar.",
        "remediation": "\\(\\frac{90}{400} = \\frac{9}{40} = \\frac{81}{360}\\), which is less than \\(\\frac{108}{360}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d5-D",
        "description": "Chose \\(100\\) g sugar, \\(0.6\\) kg flour",
        "rootCause": "Wrong Operation Substituted — Ranked the fractions but took the smallest, \\(\\frac{100}{600} = \\frac{1}{6} = \\frac{60}{360}\\), instead of the largest.",
        "remediation": "The largest is \\(\\frac{3}{10} = \\frac{108}{360}\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "A ₹\\(360\\) bill gets a \\(15\\%\\) discount, then \\(3\\) friends split it. Each pays?",
    "options": [
      {
        "text": "₹\\(102\\) each",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of ₹\\(360\\) is \\(36 + 18 = 54\\); the bill is \\(360 − 54 = 306\\), then \\(306 ÷ 3 = 102\\)."
      },
      {
        "text": "₹\\(115\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(115\\) each. Took off \\(15\\) as rupees, \\(360 − 15 = 345\\), then split, \\(345 ÷ 3 = 115\\); \\(15\\%\\) of \\(360\\) is \\(36 + 18 = 54\\), and \\(306 ÷ 3 = 102\\).",
        "misconceptionId": "G6-PERCENT:d6-B"
      },
      {
        "text": "₹\\(18\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(18\\) each. Split the discount, \\(54 ÷ 3 = 18\\), instead of the new bill; the bill is \\(360 − 54 = 306\\), and \\(306 ÷ 3 = 102\\).",
        "misconceptionId": "G6-WRONGOP:d6-C"
      },
      {
        "text": "₹\\(96\\) each",
        "correct": false,
        "feedback": "Chose ₹\\(96\\) each. Built \\(15\\%\\) as \\(10\\% + 10\\%\\), \\(36 + 36 = 72\\), and took that off, \\(360 − 72 = 288\\), then \\(288 ÷ 3 = 96\\); \\(15\\%\\) is \\(10\\% + 5\\%\\), \\(36 + 18 = 54\\), and \\(306 ÷ 3 = 102\\).",
        "misconceptionId": "G6-PERCENT:d6-D"
      }
    ],
    "backward": "Solving simple word problems involving percentages, such as finding discounted prices, from Stage 6, extended here beyond a single step to sharing the new price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d6-B",
        "description": "Chose ₹\\(115\\) each",
        "rootCause": "Percentage Read as a Plain Number — Took off \\(15\\) as rupees, \\(360 − 15 = 345\\), then split, \\(345 ÷ 3 = 115\\); \\(15\\%\\) of \\(360\\) is \\(36 + 18 = 54\\), and \\(306 ÷ 3 = 102\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-WRONGOP:d6-C",
        "description": "Chose ₹\\(18\\) each",
        "rootCause": "Wrong Operation Substituted — Split the discount, \\(54 ÷ 3 = 18\\), instead of the new bill; the bill is \\(360 − 54 = 306\\), and \\(306 ÷ 3 = 102\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-PERCENT:d6-D",
        "description": "Chose ₹\\(96\\) each",
        "rootCause": "Percentage Read as a Plain Number — Built \\(15\\%\\) as \\(10\\% + 10\\%\\), \\(36 + 36 = 72\\), and took that off, \\(360 − 72 = 288\\), then \\(288 ÷ 3 = 96\\); \\(15\\%\\) is \\(10\\% + 5\\%\\), \\(36 + 18 = 54\\), and \\(306 ÷ 3 = 102\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Ria scored \\(\\frac{4}{5}\\) of a test, plus a bonus worth \\(70\\%\\) of the test. Write her total as a decimal.",
    "options": [
      {
        "text": "\\(1.15\\) of the test",
        "correct": false,
        "feedback": "Chose \\(1.15\\) of the test. Read \\(\\frac{4}{5}\\) as \\(45\\%\\) by joining the digits and added \\(0.45 + 0.7 = 1.15\\). \\(\\frac{4}{5}\\) is \\(80\\%\\), so \\(80\\% + 70\\% = 150\\%\\), which is \\(1.5\\).",
        "misconceptionId": "G6-PERCENT:d7-A"
      },
      {
        "text": "\\(1.5\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(\\frac{4}{5} = \\frac{80}{100} = 80\\%\\), and \\(80\\% + 70\\% = 150\\%\\), which is \\(150 ÷ 100 = 1.5\\)."
      },
      {
        "text": "\\(0.87\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.87\\) of the test. Turned \\(70\\%\\) into \\(0.07\\) by dividing by \\(1000\\), then summed \\(0.8 + 0.07 = 0.87\\). \\(70\\%\\) is \\(0.7\\), so \\(0.8 + 0.7 = 1.5\\).",
        "misconceptionId": "G6-PERCENT:d7-C"
      },
      {
        "text": "\\(1.0\\) of the test",
        "correct": false,
        "feedback": "Chose \\(1.0\\) of the test. Capped the total at one whole test, as if a score could not pass the whole. With the bonus, \\(80\\% + 70\\% = 150\\%\\), which is \\(1.5\\).",
        "misconceptionId": "G6-PERCENT:d7-D"
      }
    ],
    "backward": "Understanding percentage as parts in every \\(100\\) and expressing simple fractions as percentages, from Stage 6, extended here beyond \\(100\\%\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d7-A",
        "description": "Chose \\(1.15\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{4}{5}\\) as \\(45\\%\\) by joining the digits and added \\(0.45 + 0.7 = 1.15\\).",
        "remediation": "\\(\\frac{4}{5}\\) is \\(80\\%\\), so \\(80\\% + 70\\% = 150\\%\\), which is \\(1.5\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-C",
        "description": "Chose \\(0.87\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Turned \\(70\\%\\) into \\(0.07\\) by dividing by \\(1000\\), then summed \\(0.8 + 0.07 = 0.87\\).",
        "remediation": "\\(70\\%\\) is \\(0.7\\), so \\(0.8 + 0.7 = 1.5\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d7-D",
        "description": "Chose \\(1.0\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Capped the total at one whole test, as if a score could not pass the whole.",
        "remediation": "With the bonus, \\(80\\% + 70\\% = 150\\%\\), which is \\(1.5\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share \\(132\\) marbles \\(5 : 6\\). The larger share is split equally among \\(4\\). Each gets?",
    "options": [
      {
        "text": "\\(33\\) marbles",
        "correct": false,
        "feedback": "Chose \\(33\\) marbles. Split the whole \\(132\\) among the \\(4\\) children and skipped the ratio: \\(132 ÷ 4 = 33\\). The larger share is \\(12 × 6 = 72\\), so each gets \\(72 ÷ 4 = 18\\).",
        "misconceptionId": "G6-RATIO:d8-A"
      },
      {
        "text": "\\(15\\) marbles",
        "correct": false,
        "feedback": "Chose \\(15\\) marbles. Split the smaller share among the \\(4\\): \\(12 × 5 = 60\\), then \\(60 ÷ 4 = 15\\). The larger share is \\(12 × 6 = 72\\), so each gets \\(72 ÷ 4 = 18\\).",
        "misconceptionId": "G6-COMPARE:d8-B"
      },
      {
        "text": "\\(36\\) marbles",
        "correct": false,
        "feedback": "Chose \\(36\\) marbles. Halved the larger share instead of splitting it \\(4\\) ways: \\(72 ÷ 2 = 36\\). Four children: \\(72 ÷ 4 = 18\\).",
        "misconceptionId": "G6-HALFDOUBLE:d8-C"
      },
      {
        "text": "\\(18\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(5 + 6 = 11\\) parts, a part is \\(132 ÷ 11 = 12\\), the larger share is \\(12 × 6 = 72\\), and each gets \\(72 ÷ 4 = 18\\)."
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d8-A",
        "description": "Chose \\(33\\) marbles",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Split the whole \\(132\\) among the \\(4\\) children and skipped the ratio: \\(132 ÷ 4 = 33\\).",
        "remediation": "The larger share is \\(12 × 6 = 72\\), so each gets \\(72 ÷ 4 = 18\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d8-B",
        "description": "Chose \\(15\\) marbles",
        "rootCause": "Values Not Actually Compared — Split the smaller share among the \\(4\\): \\(12 × 5 = 60\\), then \\(60 ÷ 4 = 15\\).",
        "remediation": "The larger share is \\(12 × 6 = 72\\), so each gets \\(72 ÷ 4 = 18\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d8-C",
        "description": "Chose \\(36\\) marbles",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the larger share instead of splitting it \\(4\\) ways: \\(72 ÷ 2 = 36\\).",
        "remediation": "Four children: \\(72 ÷ 4 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "How many rupees more is \\(40\\%\\) of ₹\\(250\\) than \\(30\\%\\) of ₹\\(320\\)?",
    "options": [
      {
        "text": "₹\\(10\\)",
        "correct": false,
        "feedback": "Chose ₹\\(10\\). Subtracted the percentages: \\(40 − 30 = 10\\), but they are percentages of different amounts, ₹\\(250\\) and ₹\\(320\\).",
        "misconceptionId": "G6-PERCENT:d9-A"
      },
      {
        "text": "₹\\(70\\)",
        "correct": false,
        "feedback": "Chose ₹\\(70\\). Subtracted the two amounts: \\(320 − 250 = 70\\), but each percentage must be found first.",
        "misconceptionId": "G6-PERCENT:d9-B"
      },
      {
        "text": "₹\\(196\\)",
        "correct": false,
        "feedback": "Chose ₹\\(196\\). Added the two parts: \\(100 + 96 = 196\\), but how many more needs the difference.",
        "misconceptionId": "G6-RATIOPARTS:d9-C"
      },
      {
        "text": "₹\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(40\\%\\) of \\(250\\) is \\(250 ÷ 10 = 25\\) and \\(25 × 4 = 100\\); \\(30\\%\\) of \\(320\\) is \\(320 ÷ 10 = 32\\) and \\(32 × 3 = 96\\); \\(100 − 96 = 4\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d9-A",
        "description": "Chose ₹\\(10\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentages: \\(40 − 30 = 10\\), but they are percentages of different amounts, ₹\\(250\\) and ₹\\(320\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d9-B",
        "description": "Chose ₹\\(70\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the two amounts: \\(320 − 250 = 70\\), but each percentage must be found first.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d9-C",
        "description": "Chose ₹\\(196\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two parts: \\(100 + 96 = 196\\), but how many more needs the difference.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A \\(2\\) kg pack costs ₹\\(90\\), a \\(5\\) kg pack ₹\\(210\\). Saving on \\(10\\) kg?",
    "options": [
      {
        "text": "₹\\(3\\) saved",
        "correct": false,
        "feedback": "Chose ₹\\(3\\) saved. Found the two prices per kg, \\(90 ÷ 2 = 45\\) and \\(210 ÷ 5 = 42\\), and gave their difference, \\(45 − 42 = 3\\), without scaling to \\(10\\) kg. \\(3 × 10 = 30\\).",
        "misconceptionId": "G6-RATIO:d10-A"
      },
      {
        "text": "₹\\(120\\) saved",
        "correct": false,
        "feedback": "Chose ₹\\(120\\) saved. Subtracted the two pack prices, \\(210 − 90 = 120\\), though the packs hold different weights. Per kg the difference is \\(45 − 42 = 3\\), and for \\(10\\) kg it is \\(3 × 10 = 30\\).",
        "misconceptionId": "G6-UNITARY:d10-B"
      },
      {
        "text": "₹\\(30\\) saved",
        "correct": true,
        "feedback": "Correct. \\(90 ÷ 2 = 45\\) per kg and \\(210 ÷ 5 = 42\\) per kg, so \\(10\\) kg saves \\(3 × 10 =\\) ₹\\(30\\)."
      },
      {
        "text": "₹\\(15\\) saved",
        "correct": false,
        "feedback": "Chose ₹\\(15\\) saved. Multiplied the ₹\\(3\\) difference per kg by \\(5\\), the size of the bigger pack, instead of by the \\(10\\) kg bought. \\(3 × 10 = 30\\).",
        "misconceptionId": "G6-WRONGOP:d10-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d10-A",
        "description": "Chose ₹\\(3\\) saved",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found the two prices per kg, \\(90 ÷ 2 = 45\\) and \\(210 ÷ 5 = 42\\), and gave their difference, \\(45 − 42 = 3\\), without scaling to \\(10\\) kg.",
        "remediation": "\\(3 × 10 = 30\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:d10-B",
        "description": "Chose ₹\\(120\\) saved",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Subtracted the two pack prices, \\(210 − 90 = 120\\), though the packs hold different weights.",
        "remediation": "Per kg the difference is \\(45 − 42 = 3\\), and for \\(10\\) kg it is \\(3 × 10 = 30\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-D",
        "description": "Chose ₹\\(15\\) saved",
        "rootCause": "Wrong Operation Substituted — Multiplied the ₹\\(3\\) difference per kg by \\(5\\), the size of the bigger pack, instead of by the \\(10\\) kg bought.",
        "remediation": "\\(3 × 10 = 30\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Boys to girls is \\(3 : 17\\). What percentage of the class are girls?",
    "options": [
      {
        "text": "\\(85\\%\\) of the class are girls",
        "correct": true,
        "feedback": "Correct. The class is \\(3 + 17 = 20\\) parts, girls are \\(17\\) of them, and \\(\\frac{17}{20} = \\frac{85}{100} = 85\\%\\)."
      },
      {
        "text": "\\(17\\%\\) of the class are girls",
        "correct": false,
        "feedback": "Chose \\(17\\%\\) of the class are girls. Wrote the girls' term, \\(17\\), straight as a percentage. A percentage is out of \\(100\\), but the class is \\(20\\) parts: \\(\\frac{17}{20} = \\frac{85}{100}\\).",
        "misconceptionId": "G6-PERCENT:d11-B"
      },
      {
        "text": "\\(20\\%\\) of the class are girls",
        "correct": false,
        "feedback": "Chose \\(20\\%\\) of the class are girls. Added the terms, \\(3 + 17 = 20\\), and gave the total as the percentage. The total is only the denominator: girls are \\(\\frac{17}{20} = \\frac{85}{100}\\).",
        "misconceptionId": "G6-PERCENT:d11-C"
      },
      {
        "text": "\\(15\\%\\) of the class are girls",
        "correct": false,
        "feedback": "Chose \\(15\\%\\) of the class are girls. Took the boys' share, \\(\\frac{3}{20} = \\frac{15}{100}\\), instead of the girls'. Girls are \\(17\\) of the \\(20\\) parts, and \\(\\frac{17}{20} = \\frac{85}{100}\\).",
        "misconceptionId": "G6-WRONGOP:d11-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "Later in this chapter the same fraction of the total is used to share an amount in a ratio.",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d11-B",
        "description": "Chose \\(17\\%\\) of the class are girls",
        "rootCause": "Percentage Read as a Plain Number — Wrote the girls' term, \\(17\\), straight as a percentage.",
        "remediation": "A percentage is out of \\(100\\), but the class is \\(20\\) parts: \\(\\frac{17}{20} = \\frac{85}{100}\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d11-C",
        "description": "Chose \\(20\\%\\) of the class are girls",
        "rootCause": "Percentage Read as a Plain Number — Added the terms, \\(3 + 17 = 20\\), and gave the total as the percentage.",
        "remediation": "The total is only the denominator: girls are \\(\\frac{17}{20} = \\frac{85}{100}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d11-D",
        "description": "Chose \\(15\\%\\) of the class are girls",
        "rootCause": "Wrong Operation Substituted — Took the boys' share, \\(\\frac{3}{20} = \\frac{15}{100}\\), instead of the girls'.",
        "remediation": "Girls are \\(17\\) of the \\(20\\) parts, and \\(\\frac{17}{20} = \\frac{85}{100}\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Boys to girls \\(3 : 5\\) among \\(64\\); \\(25\\%\\) of girls walk. First wrong step?",
    "options": [
      {
        "text": "Step 1: each part is \\(64 ÷ 8 = 8\\)",
        "correct": false,
        "feedback": "Chose Step 1. Divided by the \\(2\\) terms instead, \\(64 ÷ 2 = 32\\); the parts in all are \\(3 + 5 = 8\\), so \\(64 ÷ 8 = 8\\) is right.",
        "misconceptionId": "G6-WRONGOP:d12-A"
      },
      {
        "text": "Step 3: \\(25\\%\\) of \\(40\\) is \\(40 ÷ 2 = 20\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter, \\(40 ÷ 4 = 10\\); dividing by \\(2\\) gives \\(50\\%\\)."
      },
      {
        "text": "Step 2: the girls are \\(5 × 8 = 40\\)",
        "correct": false,
        "feedback": "Chose Step 2. Counted the girls as \\(1\\) part, \\(1 × 8 = 8\\); the girls' term is \\(5\\), so \\(5 × 8 = 40\\) is right.",
        "misconceptionId": "G6-COUNT:d12-C"
      },
      {
        "text": "Step 4: girls who do not walk are \\(40 − 20 = 20\\)",
        "correct": false,
        "feedback": "Chose Step 4. Blamed the last line because \\(20\\) looks too many; \\(40 − 20 = 20\\) follows from the line above, and the first slip is \\(25\\%\\) of \\(40 = 40 ÷ 4 = 10\\).",
        "misconceptionId": "G6-PERCENT:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d12-A",
        "description": "Chose Step 1: each part is \\(64 ÷ 8 = 8\\)",
        "rootCause": "Wrong Operation Substituted — Divided by the \\(2\\) terms instead, \\(64 ÷ 2 = 32\\); the parts in all are \\(3 + 5 = 8\\), so \\(64 ÷ 8 = 8\\) is right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COUNT:d12-C",
        "description": "Chose Step 2: the girls are \\(5 × 8 = 40\\)",
        "rootCause": "Counting Off-By-One — Counted the girls as \\(1\\) part, \\(1 × 8 = 8\\); the girls' term is \\(5\\), so \\(5 × 8 = 40\\) is right.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-PERCENT:d12-D",
        "description": "Chose Step 4: girls who do not walk are \\(40 − 20 = 20\\)",
        "rootCause": "Percentage Read as a Plain Number — Blamed the last line because \\(20\\) looks too many; \\(40 − 20 = 20\\) follows from the line above, and the first slip is \\(25\\%\\) of \\(40 = 40 ÷ 4 = 10\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "A class: \\(0.35\\) walk, \\(\\frac{2}{5}\\) cycle, the rest ride. What percentage ride?",
    "options": [
      {
        "text": "\\(75\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(75\\%\\) of the class. Added \\(35\\% + 40\\% = 75\\%\\) for those who walk or cycle and stopped there. The rest is \\(100\\% − 75\\% = 25\\%\\).",
        "misconceptionId": "G6-PERCENT:d13-A"
      },
      {
        "text": "\\(63\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(63\\%\\) of the class. Read \\(\\frac{2}{5}\\) as \\(2\\%\\) and found \\(100 − 35 − 2 = 63\\). \\(\\frac{2}{5}\\) is \\(40\\%\\), so the rest is \\(100 − 35 − 40 = 25\\%\\).",
        "misconceptionId": "G6-PERCENT:d13-B"
      },
      {
        "text": "\\(25\\%\\) of the class",
        "correct": true,
        "feedback": "Correct. \\(0.35 = 35\\%\\) and \\(\\frac{2}{5} = 40\\%\\), so \\(35\\% + 40\\% = 75\\%\\) walk or cycle. The rest is \\(100\\% − 75\\% = 25\\%\\). (fw: later in this chapter, finding a percentage of an amount uses these same forms.)"
      },
      {
        "text": "\\(60\\%\\) of the class",
        "correct": false,
        "feedback": "Chose \\(60\\%\\) of the class. Took away only the cyclists, \\(100 − 40 = 60\\), and left out the \\(0.35\\) who walk. The rest is \\(100 − 35 − 40 = 25\\%\\).",
        "misconceptionId": "G6-DECALIGN:d13-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d13-A",
        "description": "Chose \\(75\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Added \\(35\\% + 40\\% = 75\\%\\) for those who walk or cycle and stopped there.",
        "remediation": "The rest is \\(100\\% − 75\\% = 25\\%\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d13-B",
        "description": "Chose \\(63\\%\\) of the class",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{2}{5}\\) as \\(2\\%\\) and found \\(100 − 35 − 2 = 63\\).",
        "remediation": "\\(\\frac{2}{5}\\) is \\(40\\%\\), so the rest is \\(100 − 35 − 40 = 25\\%\\)."
      },
      {
        "misconceptionId": "G6-DECALIGN:d13-D",
        "description": "Chose \\(60\\%\\) of the class",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took away only the cyclists, \\(100 − 40 = 60\\), and left out the \\(0.35\\) who walk.",
        "remediation": "The rest is \\(100 − 35 − 40 = 25\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "\\(91\\) shared \\(4 : 9\\). Ali divides by \\(13\\), multiplies by \\(4\\), for the larger. Error?",
    "options": [
      {
        "text": "He should have divided by \\(9\\), the larger term, not \\(13\\).",
        "correct": false,
        "feedback": "Chose dividing by \\(9\\) instead. Took the larger term as the number of equal parts. The parts are \\(4 + 9 = 13\\), so dividing by \\(13\\) is right: \\(91 ÷ 13 = 7\\).",
        "misconceptionId": "G6-COMPARE:d14-A"
      },
      {
        "text": "He should have multiplied by \\(9\\), the larger term.",
        "correct": true,
        "feedback": "Correct. A part is \\(91 ÷ 13 = 7\\); the larger share is \\(9\\) parts: \\(7 × 9 = 63\\). Multiplying by \\(4\\) gives the smaller share: \\(7 × 4 = 28\\)."
      },
      {
        "text": "He should have multiplied by \\(13\\), the number of parts.",
        "correct": false,
        "feedback": "Chose multiplying by \\(13\\) instead. Multiplied one part by all the parts, which rebuilds the whole: \\(7 × 13 = 91\\). A share is only its own parts: \\(7 × 9 = 63\\).",
        "misconceptionId": "G6-RATIOPARTS:d14-C"
      },
      {
        "text": "Nothing is wrong with his working.",
        "correct": false,
        "feedback": "Chose that nothing is wrong. Dividing by \\(13\\) is right: \\(91 ÷ 13 = 7\\). But \\(7 × 4 = 28\\) is the smaller share, and the larger is \\(7 × 9 = 63\\).",
        "misconceptionId": "G6-WRONGOP:d14-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d14-A",
        "description": "Chose He should have divided by \\(9\\), the larger term, not \\(13\\).",
        "rootCause": "Values Not Actually Compared — Took the larger term as the number of equal parts.",
        "remediation": "The parts are \\(4 + 9 = 13\\), so dividing by \\(13\\) is right: \\(91 ÷ 13 = 7\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d14-C",
        "description": "Chose He should have multiplied by \\(13\\), the number of parts.",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied one part by all the parts, which rebuilds the whole: \\(7 × 13 = 91\\).",
        "remediation": "A share is only its own parts: \\(7 × 9 = 63\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d14-D",
        "description": "Chose Nothing is wrong with his working.",
        "rootCause": "Wrong Operation Substituted — Dividing by \\(13\\) is right: \\(91 ÷ 13 = 7\\).",
        "remediation": "But \\(7 × 4 = 28\\) is the smaller share, and the larger is \\(7 × 9 = 63\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A square garden has side \\(20\\) m. Its fence is \\(35\\%\\) red and \\(45\\%\\) blue. How many metres of fence are unpainted?",
    "options": [
      {
        "text": "\\(16\\) m",
        "correct": true,
        "feedback": "Correct. The perimeter is \\(20 × 4 = 80\\) m; red and blue make \\(35 + 45 = 80\\%\\), so \\(100 − 80 = 20\\%\\) is unpainted, and \\(80 ÷ 5 = 16\\)."
      },
      {
        "text": "\\(44\\) m",
        "correct": false,
        "feedback": "Chose \\(44\\) m. Subtracted only the blue part: \\(45\\%\\) of \\(80\\) is \\(36\\) and \\(80 − 36 = 44\\), but the red part must come off too.",
        "misconceptionId": "G6-PERCENT:d15-B"
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. Used only two sides for the perimeter: \\(20 + 20 = 40\\) and \\(20\\%\\) of \\(40\\) is \\(8\\), but a square has four sides.",
        "misconceptionId": "G6-PERCENT:d15-C"
      },
      {
        "text": "\\(64\\) m",
        "correct": false,
        "feedback": "Chose \\(64\\) m. Found the painted fence instead: \\(35 + 45 = 80\\) and \\(80\\%\\) of \\(80\\) is \\(64\\), but the question asks for the unpainted part.",
        "misconceptionId": "G6-PERCENT:d15-D"
      }
    ],
    "backward": "Finding simple percentages of shapes and whole numbers, from Stage 6, extended here beyond simple percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d15-B",
        "description": "Chose \\(44\\) m",
        "rootCause": "Percentage Read as a Plain Number — Subtracted only the blue part: \\(45\\%\\) of \\(80\\) is \\(36\\) and \\(80 − 36 = 44\\), but the red part must come off too.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-C",
        "description": "Chose \\(8\\) m",
        "rootCause": "Percentage Read as a Plain Number — Used only two sides for the perimeter: \\(20 + 20 = 40\\) and \\(20\\%\\) of \\(40\\) is \\(8\\), but a square has four sides.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d15-D",
        "description": "Chose \\(64\\) m",
        "rootCause": "Percentage Read as a Plain Number — Found the painted fence instead: \\(35 + 45 = 80\\) and \\(80\\%\\) of \\(80\\) is \\(64\\), but the question asks for the unpainted part.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Ben: \\(6\\) kg cost ₹\\(72\\), so \\(9\\) kg cost ₹\\(100\\). Right, and why?",
    "options": [
      {
        "text": "Yes, because \\(9\\) kg costs more than \\(6\\) kg",
        "correct": false,
        "feedback": "Chose Yes because \\(9\\) kg costs more than \\(6\\) kg. Checked only that the cost rises with the weight. At a steady price, \\(72 ÷ 6 = 12\\) for \\(1\\) kg, so \\(9\\) kg cost \\(12 × 9 = 108\\), not \\(100\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-A"
      },
      {
        "text": "Yes, because \\(6\\) and \\(9\\) are both multiples of \\(3\\)",
        "correct": false,
        "feedback": "Chose Yes because \\(6\\) and \\(9\\) are both multiples of \\(3\\). Looked for a pattern in the weights, not at the price per kg. \\(72 ÷ 6 = 12\\), and \\(12 × 9 = 108\\), not \\(100\\).",
        "misconceptionId": "G6-UNITARY:d16-B"
      },
      {
        "text": "No, because \\(9\\) is not double \\(6\\)",
        "correct": false,
        "feedback": "Chose No because \\(9\\) is not double \\(6\\). Thought proportion works only for doubles, so the verdict is right but the reason is not. \\(9\\) kg is \\(1.5\\) times \\(6\\) kg, so the cost would be \\(72 × 1.5 = 108\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-C"
      },
      {
        "text": "No, because the price of \\(1\\) kg times \\(9\\) does not give ₹\\(100\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg costs \\(72 ÷ 6 = 12\\), so \\(9\\) kg would cost \\(12 × 9 = 108\\), not \\(100\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d16-A",
        "description": "Chose Yes, because \\(9\\) kg costs more than \\(6\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that the cost rises with the weight.",
        "remediation": "At a steady price, \\(72 ÷ 6 = 12\\) for \\(1\\) kg, so \\(9\\) kg cost \\(12 × 9 = 108\\), not \\(100\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:d16-B",
        "description": "Chose Yes, because \\(6\\) and \\(9\\) are both multiples of \\(3\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Looked for a pattern in the weights, not at the price per kg.",
        "remediation": "\\(72 ÷ 6 = 12\\), and \\(12 × 9 = 108\\), not \\(100\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d16-C",
        "description": "Chose No, because \\(9\\) is not double \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought proportion works only for doubles, so the verdict is right but the reason is not.",
        "remediation": "\\(9\\) kg is \\(1.5\\) times \\(6\\) kg, so the cost would be \\(72 × 1.5 = 108\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Sugar to flour is \\(6 : 15\\). With \\(14\\) g sugar, how much flour?",
    "options": [
      {
        "text": "\\(35\\) g of flour",
        "correct": true,
        "feedback": "Correct. \\(6 : 15\\) simplifies to \\(2 : 5\\), \\(14 ÷ 2 = 7\\), so the flour is \\(5 × 7 = 35\\) g."
      },
      {
        "text": "\\(7\\) g of flour",
        "correct": false,
        "feedback": "Chose \\(7\\) g of flour. Simplified \\(6 : 15\\) to \\(2 : 5\\) and found the scale, \\(14 ÷ 2 = 7\\), then stopped. The scale still multiplies the flour term: \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIO:d17-B"
      },
      {
        "text": "\\(23\\) g of flour",
        "correct": false,
        "feedback": "Chose \\(23\\) g of flour. Found how many more grams of sugar, \\(14 − 6 = 8\\), and added that to the flour term, \\(15 + 8 = 23\\). Scaling multiplies: \\(6 : 15\\) is \\(2 : 5\\), \\(14 ÷ 2 = 7\\), and \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIOPARTS:d17-C"
      },
      {
        "text": "\\(42\\) g of flour",
        "correct": false,
        "feedback": "Chose \\(42\\) g of flour. Found the scale from the simplified ratio, \\(14 ÷ 2 = 7\\), but multiplied it by the old sugar term, \\(6 × 7 = 42\\). The flour term of \\(2 : 5\\) is \\(5\\), so \\(5 × 7 = 35\\).",
        "misconceptionId": "G6-RATIO:d17-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:d17-B",
        "description": "Chose \\(7\\) g of flour",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Simplified \\(6 : 15\\) to \\(2 : 5\\) and found the scale, \\(14 ÷ 2 = 7\\), then stopped.",
        "remediation": "The scale still multiplies the flour term: \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d17-C",
        "description": "Chose \\(23\\) g of flour",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found how many more grams of sugar, \\(14 − 6 = 8\\), and added that to the flour term, \\(15 + 8 = 23\\).",
        "remediation": "Scaling multiplies: \\(6 : 15\\) is \\(2 : 5\\), \\(14 ÷ 2 = 7\\), and \\(5 × 7 = 35\\)."
      },
      {
        "misconceptionId": "G6-RATIO:d17-D",
        "description": "Chose \\(42\\) g of flour",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found the scale from the simplified ratio, \\(14 ÷ 2 = 7\\), but multiplied it by the old sugar term, \\(6 × 7 = 42\\).",
        "remediation": "The flour term of \\(2 : 5\\) is \\(5\\), so \\(5 × 7 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Sugar to flour is \\(2 : 5\\); flour is \\(300\\) g heavier. Total, in kg?",
    "options": [
      {
        "text": "\\(700\\) kg altogether",
        "correct": false,
        "feedback": "Chose \\(700\\) kg altogether. Worked in grams, \\(300 ÷ 3 = 100\\) a part and \\(7 × 100 = 700\\), then labelled it kg; \\(700 ÷ 1000 = 0.7\\).",
        "misconceptionId": "G6-RATIOPARTS:d18-A"
      },
      {
        "text": "\\(0.1\\) kg altogether",
        "correct": false,
        "feedback": "Chose \\(0.1\\) kg altogether. Found one part, \\(300 ÷ 3 = 100\\) \\(g = 0.1\\) kg, and stopped; the whole is \\(7\\) parts, \\(7 × 100 = 700\\) \\(g = 0.7\\) kg.",
        "misconceptionId": "G6-RATIOPARTS:d18-B"
      },
      {
        "text": "\\(0.5\\) kg altogether",
        "correct": false,
        "feedback": "Chose \\(0.5\\) kg altogether. Found the flour only, \\(5 × 100 = 500\\) \\(g = 0.5\\) kg; the total adds the sugar, \\(2 × 100 = 200\\), and \\(500 + 200 = 700\\) \\(g = 0.7\\) kg.",
        "misconceptionId": "G6-INCOMPLETE:d18-C"
      },
      {
        "text": "\\(0.7\\) kg altogether",
        "correct": true,
        "feedback": "Correct. The gap is \\(5 − 2 = 3\\) parts = \\(300\\) g, so a part is \\(300 ÷ 3 = 100\\) g; \\(7\\) parts are \\(7 × 100 = 700\\) \\(g = 0.7\\) kg."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems to working back from a difference.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:d18-A",
        "description": "Chose \\(700\\) kg altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Worked in grams, \\(300 ÷ 3 = 100\\) a part and \\(7 × 100 = 700\\), then labelled it kg; \\(700 ÷ 1000 = 0.7\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d18-B",
        "description": "Chose \\(0.1\\) kg altogether",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found one part, \\(300 ÷ 3 = 100\\) \\(g = 0.1\\) kg, and stopped; the whole is \\(7\\) parts, \\(7 × 100 = 700\\) \\(g = 0.7\\) kg.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-C",
        "description": "Chose \\(0.5\\) kg altogether",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the flour only, \\(5 × 100 = 500\\) \\(g = 0.5\\) kg; the total adds the sugar, \\(2 × 100 = 200\\), and \\(500 + 200 = 700\\) \\(g = 0.7\\) kg.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Write \\(10\\) times \\(0.5\\%\\) of a tank as a decimal.",
    "options": [
      {
        "text": "\\(5\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(5\\) of the tank. Multiplied \\(0.5 × 10 = 5\\) and then dropped the percent sign. The \\(5\\%\\) is \\(5 ÷ 100 = 0.05\\).",
        "misconceptionId": "G6-PERCENT:d19-A"
      },
      {
        "text": "\\(0.05\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(10 × 0.5\\% = 5\\%\\), and \\(5\\%\\) is \\(5 ÷ 100 = 0.05\\)."
      },
      {
        "text": "\\(0.105\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.105\\) of the tank. Added \\(10 + 0.5 = 10.5\\) instead of multiplying, and wrote \\(10.5\\%\\) as \\(0.105\\). Multiplying gives \\(0.5 × 10 = 5\\%\\), which is \\(0.05\\).",
        "misconceptionId": "G6-PERCENT:d19-C"
      },
      {
        "text": "\\(0.005\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.005\\) of the tank. Changed \\(0.5\\%\\) to \\(0.005\\) and forgot to multiply by \\(10\\). Ten times \\(0.005\\) is \\(0.05\\).",
        "misconceptionId": "G6-PERCENT:d19-D"
      }
    ],
    "backward": "Understanding percentage as parts in every \\(100\\) and expressing simple fractions as percentages, from Stage 6, extended here to a percentage below \\(1\\%\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d19-A",
        "description": "Chose \\(5\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(0.5 × 10 = 5\\) and then dropped the percent sign.",
        "remediation": "The \\(5\\%\\) is \\(5 ÷ 100 = 0.05\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-C",
        "description": "Chose \\(0.105\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Added \\(10 + 0.5 = 10.5\\) instead of multiplying, and wrote \\(10.5\\%\\) as \\(0.105\\).",
        "remediation": "Multiplying gives \\(0.5 × 10 = 5\\%\\), which is \\(0.05\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d19-D",
        "description": "Chose \\(0.005\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(0.5\\%\\) to \\(0.005\\) and forgot to multiply by \\(10\\).",
        "remediation": "Ten times \\(0.005\\) is \\(0.05\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Marbles are shared \\(5 : 8\\). The shares differ by \\(21\\). How many marbles in all?",
    "options": [
      {
        "text": "\\(56\\) marbles",
        "correct": false,
        "feedback": "Chose \\(56\\) marbles. Gave the larger share instead of the total: \\(21 ÷ 3 = 7\\), then \\(7 × 8 = 56\\). The total adds both shares: \\(35 + 56 = 91\\).",
        "misconceptionId": "G6-WRONGOP:d20-A"
      },
      {
        "text": "\\(273\\) marbles",
        "correct": false,
        "feedback": "Chose \\(273\\) marbles. Multiplied the difference by all the parts: \\(21 × 13 = 273\\). The \\(21\\) is only \\(3\\) parts, so a part is \\(21 ÷ 3 = 7\\) and the total is \\(7 × 13 = 91\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-B"
      },
      {
        "text": "\\(91\\) marbles",
        "correct": true,
        "feedback": "Correct. The shares differ by \\(8 − 5 = 3\\) parts, so a part is \\(21 ÷ 3 = 7\\); all \\(5 + 8 = 13\\) parts are \\(7 × 13 = 91\\)."
      },
      {
        "text": "\\(34\\) marbles",
        "correct": false,
        "feedback": "Chose \\(34\\) marbles. Added the \\(13\\) parts to the difference: \\(21 + 13 = 34\\). Parts are not marbles: a part is \\(7\\), so the total is \\(7 × 13 = 91\\).",
        "misconceptionId": "G6-RATIOPARTS:d20-D"
      }
    ],
    "backward": "Solving simple word problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d20-A",
        "description": "Chose \\(56\\) marbles",
        "rootCause": "Wrong Operation Substituted — Gave the larger share instead of the total: \\(21 ÷ 3 = 7\\), then \\(7 × 8 = 56\\).",
        "remediation": "The total adds both shares: \\(35 + 56 = 91\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d20-B",
        "description": "Chose \\(273\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the difference by all the parts: \\(21 × 13 = 273\\).",
        "remediation": "The \\(21\\) is only \\(3\\) parts, so a part is \\(21 ÷ 3 = 7\\) and the total is \\(7 × 13 = 91\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:d20-D",
        "description": "Chose \\(34\\) marbles",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the \\(13\\) parts to the difference: \\(21 + 13 = 34\\).",
        "remediation": "Parts are not marbles: a part is \\(7\\), so the total is \\(7 × 13 = 91\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "A drum holds \\(40\\) litres; a tank holds \\(150\\%\\) as much. \\(25\\%\\) of the tank is used. Litres left?",
    "options": [
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Gave the amount used, \\(60 ÷ 4 = 15\\), but the question asks for the litres left.",
        "misconceptionId": "G6-WRONGQ:d21-A"
      },
      {
        "text": "\\(45\\) litres",
        "correct": true,
        "feedback": "Correct. \\(150\\%\\) of \\(40\\) is \\(40 ÷ 2 = 20\\) and \\(40 + 20 = 60\\); \\(25\\%\\) of \\(60\\) is \\(60 ÷ 4 = 15\\); \\(60 − 15 = 45\\)."
      },
      {
        "text": "\\(30\\) litres",
        "correct": false,
        "feedback": "Chose \\(30\\) litres. Capped \\(150\\%\\) at the whole drum and took \\(25\\%\\) off it: \\(40 ÷ 4 = 10\\) and \\(40 − 10 = 30\\), but the tank holds \\(150\\%\\) of the drum.",
        "misconceptionId": "G6-PERCENT:d21-C"
      },
      {
        "text": "\\(60\\) litres",
        "correct": false,
        "feedback": "Chose \\(60\\) litres. Stopped after finding the tank: \\(40 ÷ 2 = 20\\) and \\(40 + 20 = 60\\), but \\(25\\%\\) of it is used and must come off.",
        "misconceptionId": "G6-PERCENT:d21-D"
      }
    ],
    "backward": "Understanding percentage as parts in every \\(100\\) and expressing simple fractions as percentages, from Stage 6, extended here beyond \\(100\\%\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d21-A",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Wrong Value Reported — Gave the amount used, \\(60 ÷ 4 = 15\\), but the question asks for the litres left.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-C",
        "description": "Chose \\(30\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Capped \\(150\\%\\) at the whole drum and took \\(25\\%\\) off it: \\(40 ÷ 4 = 10\\) and \\(40 − 10 = 30\\), but the tank holds \\(150\\%\\) of the drum.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d21-D",
        "description": "Chose \\(60\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Stopped after finding the tank: \\(40 ÷ 2 = 20\\) and \\(40 + 20 = 60\\), but \\(25\\%\\) of it is used and must come off.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Scooter: \\(105\\) km on \\(3\\) litres, then \\(90\\) km on \\(2\\). Overall km per litre?",
    "options": [
      {
        "text": "\\(39\\) km per litre",
        "correct": true,
        "feedback": "Correct. The total is \\(105 + 90 = 195\\) km on \\(3 + 2 = 5\\) litres, so \\(195 ÷ 5 = 39\\) km per litre."
      },
      {
        "text": "\\(97.5\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(97.5\\) km per litre. Added the distances, \\(105 + 90 = 195\\), and divided by the \\(2\\) trips: \\(195 ÷ 2 = 97.5\\). Divide by the total litres, \\(3 + 2 = 5\\): \\(195 ÷ 5 = 39\\).",
        "misconceptionId": "G6-UNITARY:d22-B"
      },
      {
        "text": "\\(40\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(40\\) km per litre. Found each rate, \\(105 ÷ 3 = 35\\) and \\(90 ÷ 2 = 45\\), and averaged them: \\((35 + 45) ÷ 2 = 40\\). The trips use different litres, so \\(195 ÷ 5 = 39\\).",
        "misconceptionId": "G6-UNITARY:d22-C"
      },
      {
        "text": "\\(195\\) km per litre",
        "correct": false,
        "feedback": "Chose \\(195\\) km per litre. Added the distances, \\(105 + 90 = 195\\), and gave that as the rate without dividing by the \\(5\\) litres. \\(195 ÷ 5 = 39\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITARY:d22-B",
        "description": "Chose \\(97.5\\) km per litre",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the distances, \\(105 + 90 = 195\\), and divided by the \\(2\\) trips: \\(195 ÷ 2 = 97.5\\).",
        "remediation": "Divide by the total litres, \\(3 + 2 = 5\\): \\(195 ÷ 5 = 39\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:d22-C",
        "description": "Chose \\(40\\) km per litre",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Found each rate, \\(105 ÷ 3 = 35\\) and \\(90 ÷ 2 = 45\\), and averaged them: \\((35 + 45) ÷ 2 = 40\\).",
        "remediation": "The trips use different litres, so \\(195 ÷ 5 = 39\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-D",
        "description": "Chose \\(195\\) km per litre",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the distances, \\(105 + 90 = 195\\), and gave that as the rate without dividing by the \\(5\\) litres.",
        "remediation": "\\(195 ÷ 5 = 39\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Red is \\(0.3\\) m, blue is \\(20\\) cm. What percentage of the string is red?",
    "options": [
      {
        "text": "\\(30\\%\\) of the string is red",
        "correct": false,
        "feedback": "Chose \\(30\\%\\) of the string is red. Changed \\(0.3\\) m to \\(30\\) cm and then read the \\(30\\) itself as the percentage. The whole string is \\(30 + 20 = 50\\) cm, and \\(\\frac{30}{50} = \\frac{60}{100}\\).",
        "misconceptionId": "G6-PERCENT:d23-A"
      },
      {
        "text": "\\(40\\%\\) of the string is red",
        "correct": false,
        "feedback": "Chose \\(40\\%\\) of the string is red. Found the blue's share, \\(\\frac{20}{50} = \\frac{40}{100}\\), instead of the red's. Red is \\(30\\) of the \\(50\\) cm, and \\(\\frac{30}{50} = \\frac{60}{100}\\).",
        "misconceptionId": "G6-WRONGOP:d23-B"
      },
      {
        "text": "\\(60\\%\\) of the string is red",
        "correct": true,
        "feedback": "Correct. \\(0.3\\) \\(m = 30\\) cm, the string is \\(30 + 20 = 50\\) cm, and the red is \\(\\frac{30}{50} = \\frac{60}{100} = 60\\%\\)."
      },
      {
        "text": "\\(50\\%\\) of the string is red",
        "correct": false,
        "feedback": "Chose \\(50\\%\\) of the string is red. Added the lengths, \\(30 + 20 = 50\\), and gave the total as the percentage. The total is the denominator: \\(\\frac{30}{50} = \\frac{60}{100}\\).",
        "misconceptionId": "G6-PERCENT:d23-D"
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:d23-A",
        "description": "Chose \\(30\\%\\) of the string is red",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(0.3\\) m to \\(30\\) cm and then read the \\(30\\) itself as the percentage.",
        "remediation": "The whole string is \\(30 + 20 = 50\\) cm, and \\(\\frac{30}{50} = \\frac{60}{100}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-B",
        "description": "Chose \\(40\\%\\) of the string is red",
        "rootCause": "Wrong Operation Substituted — Found the blue's share, \\(\\frac{20}{50} = \\frac{40}{100}\\), instead of the red's.",
        "remediation": "Red is \\(30\\) of the \\(50\\) cm, and \\(\\frac{30}{50} = \\frac{60}{100}\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:d23-D",
        "description": "Chose \\(50\\%\\) of the string is red",
        "rootCause": "Percentage Read as a Plain Number — Added the lengths, \\(30 + 20 = 50\\), and gave the total as the percentage.",
        "remediation": "The total is the denominator: \\(\\frac{30}{50} = \\frac{60}{100}\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Share \\(50\\) sweets \\(2 : 3\\), then find \\(10\\%\\) of the larger share. Which method works?",
    "options": [
      {
        "text": "Split \\(50\\) into \\(5\\) equal parts, take \\(2\\) parts, then find a tenth of that",
        "correct": false,
        "feedback": "Chose the method taking \\(2\\) parts. Took the smaller share, \\(2 × 10 = 20\\), and its tenth, \\(20 ÷ 10 = 2\\); the larger share is \\(3 × 10 = 30\\), and \\(30 ÷ 10 = 3\\).",
        "misconceptionId": "G6-DECPLACE:d24-A"
      },
      {
        "text": "Find a tenth of \\(50\\), then take \\(3\\) parts of that",
        "correct": false,
        "feedback": "Chose the method starting with a tenth of \\(50\\). Found \\(10\\%\\) of the whole first, \\(50 ÷ 10 = 5\\), then \\(3 × 5 = 15\\); the \\(10\\%\\) belongs to the larger share, \\(30 ÷ 10 = 3\\).",
        "misconceptionId": "G6-PERCENT:d24-B"
      },
      {
        "text": "Split \\(50\\) into \\(5\\) equal parts, take \\(3\\) parts, then find a hundredth of that",
        "correct": false,
        "feedback": "Chose the method ending with a hundredth. Took \\(10\\%\\) as a hundredth, \\(30 ÷ 100 = 0.3\\), after the right shares; \\(10\\%\\) is a tenth, \\(30 ÷ 10 = 3\\).",
        "misconceptionId": "G6-PERCENT:d24-C"
      },
      {
        "text": "Split \\(50\\) into \\(5\\) equal parts, take \\(3\\) parts, then find a tenth of that",
        "correct": true,
        "feedback": "Correct. The \\(5\\) parts give \\(50 ÷ 5 = 10\\) each, the larger share is \\(3 × 10 = 30\\), and a tenth of it is \\(30 ÷ 10 = 3\\)."
      }
    ],
    "backward": "Solving simple problems involving ratio and direct proportion, from Stage 6, extended here beyond simple ratio problems to a share followed by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d24-A",
        "description": "Chose Split \\(50\\) into \\(5\\) equal parts, take \\(2\\) parts, then find a tenth of that",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the smaller share, \\(2 × 10 = 20\\), and its tenth, \\(20 ÷ 10 = 2\\); the larger share is \\(3 × 10 = 30\\), and \\(30 ÷ 10 = 3\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-PERCENT:d24-B",
        "description": "Chose Find a tenth of \\(50\\), then take \\(3\\) parts of that",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) of the whole first, \\(50 ÷ 10 = 5\\), then \\(3 × 5 = 15\\); the \\(10\\%\\) belongs to the larger share, \\(30 ÷ 10 = 3\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:d24-C",
        "description": "Chose Split \\(50\\) into \\(5\\) equal parts, take \\(3\\) parts, then find a hundredth of that",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) as a hundredth, \\(30 ÷ 100 = 0.3\\), after the right shares; \\(10\\%\\) is a tenth, \\(30 ÷ 10 = 3\\).",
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
    "question": "Four pupils each marked \\(0.5\\%\\) of a test. Write the total marked as a decimal.",
    "options": [
      {
        "text": "\\(0.2\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.2\\) of the test. Wrote \\(0.5\\%\\) as \\(0.05\\), dividing by \\(10\\), and multiplied \\(4 × 0.05 = 0.2\\). \\(0.5\\%\\) is \\(0.005\\), so \\(4 × 0.005 = 0.02\\).",
        "misconceptionId": "G6-PERCENT:r1-A"
      },
      {
        "text": "\\(0.04\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.04\\) of the test. Used the \\(4\\) as the percentage, \\(4\\%\\), and ignored the \\(0.5\\). Four lots of \\(0.5\\%\\) make \\(4 × 0.5 = 2\\%\\), which is \\(0.02\\).",
        "misconceptionId": "G6-PERCENT:r1-B"
      },
      {
        "text": "\\(0.045\\) of the test",
        "correct": false,
        "feedback": "Chose \\(0.045\\) of the test. Summed \\(4 + 0.5 = 4.5\\) rather than multiplying, then wrote \\(4.5\\%\\) as \\(0.045\\). Multiplying gives \\(4 × 0.5 = 2\\%\\), which is \\(0.02\\).",
        "misconceptionId": "G6-PERCENT:r1-C"
      },
      {
        "text": "\\(0.02\\) of the test",
        "correct": true,
        "feedback": "Correct. \\(4 × 0.5\\% = 2\\%\\), and \\(2\\%\\) is \\(2 ÷ 100 = 0.02\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling a percentage under \\(1\\%\\) and writing it as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r1-A",
        "description": "Chose \\(0.2\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(0.5\\%\\) as \\(0.05\\), dividing by \\(10\\), and multiplied \\(4 × 0.05 = 0.2\\).",
        "remediation": "\\(0.5\\%\\) is \\(0.005\\), so \\(4 × 0.005 = 0.02\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r1-B",
        "description": "Chose \\(0.04\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Used the \\(4\\) as the percentage, \\(4\\%\\), and ignored the \\(0.5\\).",
        "remediation": "Four lots of \\(0.5\\%\\) make \\(4 × 0.5 = 2\\%\\), which is \\(0.02\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r1-C",
        "description": "Chose \\(0.045\\) of the test",
        "rootCause": "Percentage Read as a Plain Number — Summed \\(4 + 0.5 = 4.5\\) rather than multiplying, then wrote \\(4.5\\%\\) as \\(0.045\\).",
        "remediation": "Multiplying gives \\(4 × 0.5 = 2\\%\\), which is \\(0.02\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Ravi's stickers to Mina's are \\(7 : 4\\), and he has \\(15\\) more. Total?",
    "options": [
      {
        "text": "\\(20\\) stickers",
        "correct": false,
        "feedback": "Chose \\(20\\) stickers. Gave Mina's share instead of the total: \\(15 ÷ 3 = 5\\), then \\(5 × 4 = 20\\). The total adds both shares: \\(35 + 20 = 55\\).",
        "misconceptionId": "G6-WRONGOP:r2-A"
      },
      {
        "text": "\\(55\\) stickers",
        "correct": true,
        "feedback": "Correct. The gap is \\(7 − 4 = 3\\) parts and \\(3\\) parts are \\(15\\), so a part is \\(15 ÷ 3 = 5\\); all \\(7 + 4 = 11\\) parts are \\(5 × 11 = 55\\)."
      },
      {
        "text": "\\(35\\) stickers",
        "correct": false,
        "feedback": "Chose \\(35\\) stickers. Gave Ravi's share instead of the total: \\(5 × 7 = 35\\). The total adds Mina's too: \\(35 + 20 = 55\\).",
        "misconceptionId": "G6-WRONGOP:r2-C"
      },
      {
        "text": "\\(33\\) stickers",
        "correct": false,
        "feedback": "Chose \\(33\\) stickers. Took the \\(3\\) gap parts as one part and multiplied: \\(3 × 11 = 33\\). The \\(15\\) stickers are \\(3\\) parts, so a part is \\(15 ÷ 3 = 5\\) and the total is \\(5 × 11 = 55\\).",
        "misconceptionId": "G6-RATIOPARTS:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a total from the difference of two shares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r2-A",
        "description": "Chose \\(20\\) stickers",
        "rootCause": "Wrong Operation Substituted — Gave Mina's share instead of the total: \\(15 ÷ 3 = 5\\), then \\(5 × 4 = 20\\).",
        "remediation": "The total adds both shares: \\(35 + 20 = 55\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r2-C",
        "description": "Chose \\(35\\) stickers",
        "rootCause": "Wrong Operation Substituted — Gave Ravi's share instead of the total: \\(5 × 7 = 35\\).",
        "remediation": "The total adds Mina's too: \\(35 + 20 = 55\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r2-D",
        "description": "Chose \\(33\\) stickers",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the \\(3\\) gap parts as one part and multiplied: \\(3 × 11 = 33\\).",
        "remediation": "The \\(15\\) stickers are \\(3\\) parts, so a part is \\(15 ÷ 3 = 5\\) and the total is \\(5 × 11 = 55\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Rita has ₹\\(80\\). Sam has \\(200\\%\\) as much, then gets \\(25\\%\\) more. How many rupees does Sam have now?",
    "options": [
      {
        "text": "₹\\(160\\)",
        "correct": false,
        "feedback": "Chose ₹\\(160\\). Stopped after finding Sam's first amount, \\(200\\%\\) of \\(80 = 80 × 2 = 160\\), but he then gets \\(25\\%\\) more of that.",
        "misconceptionId": "G6-PERCENT:r3-A"
      },
      {
        "text": "₹\\(180\\)",
        "correct": false,
        "feedback": "Chose ₹\\(180\\). Took \\(25\\%\\) of Rita's ₹\\(80\\), \\(80 ÷ 4 = 20\\), and added it to \\(160\\); the \\(25\\%\\) is of Sam's ₹\\(160\\), \\(160 ÷ 4 = 40\\).",
        "misconceptionId": "G6-PERCENT:r3-B"
      },
      {
        "text": "₹\\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(200\\%\\) of \\(80\\) is \\(80 × 2 = 160\\); \\(25\\%\\) of \\(160\\) is \\(160 ÷ 4 = 40\\); \\(160 + 40 = 200\\)."
      },
      {
        "text": "₹\\(120\\)",
        "correct": false,
        "feedback": "Chose ₹\\(120\\). Took the \\(25\\%\\) off, \\(160 − 40 = 120\\), instead of adding it; \"more\" means the amount goes up.",
        "misconceptionId": "G6-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage over \\(100\\%\\) followed by a second percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PERCENT:r3-A",
        "description": "Chose ₹\\(160\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped after finding Sam's first amount, \\(200\\%\\) of \\(80 = 80 × 2 = 160\\), but he then gets \\(25\\%\\) more of that.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-B",
        "description": "Chose ₹\\(180\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of Rita's ₹\\(80\\), \\(80 ÷ 4 = 20\\), and added it to \\(160\\); the \\(25\\%\\) is of Sam's ₹\\(160\\), \\(160 ÷ 4 = 40\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-PERCENT:r3-D",
        "description": "Chose ₹\\(120\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(25\\%\\) off, \\(160 − 40 = 120\\), instead of adding it; \"more\" means the amount goes up.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "Asha: \\(70\\) pages in \\(2\\) hours, then \\(90\\) pages in \\(3\\). Overall pages per hour?",
    "options": [
      {
        "text": "\\(32\\) pages per hour",
        "correct": true,
        "feedback": "Correct. The total is \\(70 + 90 = 160\\) pages in \\(2 + 3 = 5\\) hours, so \\(160 ÷ 5 = 32\\) pages per hour."
      },
      {
        "text": "\\(65\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(65\\) pages per hour. Added the two rates, \\(35 + 30 = 65\\), instead of finding one overall rate. Total pages over total hours: \\(160 ÷ 5 = 32\\).",
        "misconceptionId": "G6-WRONGOP:r4-B"
      },
      {
        "text": "\\(32.5\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(32.5\\) pages per hour. Found each rate, \\(70 ÷ 2 = 35\\) and \\(90 ÷ 3 = 30\\), and averaged them: \\((35 + 30) ÷ 2 = 32.5\\). The sessions differ in hours, so \\(160 ÷ 5 = 32\\).",
        "misconceptionId": "G6-UNITARY:r4-C"
      },
      {
        "text": "\\(80\\) pages per hour",
        "correct": false,
        "feedback": "Chose \\(80\\) pages per hour. Divided the total pages by the \\(2\\) hours of the first session: \\(160 ÷ 2 = 80\\). The total time is \\(2 + 3 = 5\\) hours, so \\(160 ÷ 5 = 32\\).",
        "misconceptionId": "G6-UNITARY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an overall km per litre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r4-B",
        "description": "Chose \\(65\\) pages per hour",
        "rootCause": "Wrong Operation Substituted — Added the two rates, \\(35 + 30 = 65\\), instead of finding one overall rate.",
        "remediation": "Total pages over total hours: \\(160 ÷ 5 = 32\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:r4-C",
        "description": "Chose \\(32.5\\) pages per hour",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Found each rate, \\(70 ÷ 2 = 35\\) and \\(90 ÷ 3 = 30\\), and averaged them: \\((35 + 30) ÷ 2 = 32.5\\).",
        "remediation": "The sessions differ in hours, so \\(160 ÷ 5 = 32\\)."
      },
      {
        "misconceptionId": "G6-UNITARY:r4-D",
        "description": "Chose \\(80\\) pages per hour",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Divided the total pages by the \\(2\\) hours of the first session: \\(160 ÷ 2 = 80\\).",
        "remediation": "The total time is \\(2 + 3 = 5\\) hours, so \\(160 ÷ 5 = 32\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Sugar is \\(0.1\\) kg, flour is \\(400\\) g. What percentage of the mix is sugar?",
    "options": [
      {
        "text": "\\(20\\%\\) of the mix is sugar",
        "correct": true,
        "feedback": "Correct. \\(0.1\\) kg = \\(100\\) g, the mix is \\(100 + 400 = 500\\) g, and the sugar is \\(\\frac{100}{500} = \\frac{20}{100} = 20\\%\\)."
      },
      {
        "text": "\\(75\\%\\) of the mix is sugar",
        "correct": false,
        "feedback": "Chose \\(75\\%\\) of the mix is sugar. Took the sugar from the flour, \\(400 − 100 = 300\\), and gave that as a share of the flour, \\(\\frac{300}{400} = \\frac{75}{100}\\). Sugar itself is \\(100\\) of \\(500\\) g: \\(\\frac{100}{500} = \\frac{20}{100}\\).",
        "misconceptionId": "G6-RATIOPARTS:r5-B"
      },
      {
        "text": "\\(80\\%\\) of the mix is sugar",
        "correct": false,
        "feedback": "Chose \\(80\\%\\) of the mix is sugar. Gave the flour's share, \\(\\frac{400}{500} = \\frac{80}{100}\\), as if it were the sugar's. Sugar is the other part: \\(\\frac{100}{500} = \\frac{20}{100}\\).",
        "misconceptionId": "G6-RATIOPARTS:r5-C"
      },
      {
        "text": "\\(25\\%\\) of the mix is sugar",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) of the mix is sugar. Compared the sugar with the flour alone, \\(\\frac{100}{400} = \\frac{25}{100}\\), and left the sugar out of the whole. The mix is \\(100 + 400 = 500\\) g, so \\(\\frac{100}{500} = \\frac{20}{100}\\).",
        "misconceptionId": "G6-COMPARE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage of the whole from quantities in two units.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r5-B",
        "description": "Chose \\(75\\%\\) of the mix is sugar",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the sugar from the flour, \\(400 − 100 = 300\\), and gave that as a share of the flour, \\(\\frac{300}{400} = \\frac{75}{100}\\).",
        "remediation": "Sugar itself is \\(100\\) of \\(500\\) g: \\(\\frac{100}{500} = \\frac{20}{100}\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r5-C",
        "description": "Chose \\(80\\%\\) of the mix is sugar",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the flour's share, \\(\\frac{400}{500} = \\frac{80}{100}\\), as if it were the sugar's.",
        "remediation": "Sugar is the other part: \\(\\frac{100}{500} = \\frac{20}{100}\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:r5-D",
        "description": "Chose \\(25\\%\\) of the mix is sugar",
        "rootCause": "Values Not Actually Compared — Compared the sugar with the flour alone, \\(\\frac{100}{400} = \\frac{25}{100}\\), and left the sugar out of the whole.",
        "remediation": "The mix is \\(100 + 400 = 500\\) g, so \\(\\frac{100}{500} = \\frac{20}{100}\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Take \\(40\\%\\) of \\(90\\), then share that \\(4 : 5\\). Which method finds the smaller share?",
    "options": [
      {
        "text": "Take \\(40\\%\\) of \\(90\\), split that into \\(4\\) equal parts",
        "correct": false,
        "feedback": "Chose the method splitting into \\(4\\) equal parts. Used the \\(4\\) from the ratio as the number of parts, \\(36 ÷ 4 = 9\\); the ratio \\(4 : 5\\) makes \\(4 + 5 = 9\\) parts, \\(36 ÷ 9 = 4\\), and the smaller share is \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-RATIO:r6-A"
      },
      {
        "text": "Take \\(40\\%\\) of \\(90\\), split that into \\(9\\) equal parts, take \\(4\\) parts",
        "correct": true,
        "feedback": "Correct. \\(40\\%\\) of \\(90\\) is \\(36\\); the \\(9\\) parts give \\(36 ÷ 9 = 4\\) each; the smaller share is \\(4 × 4 = 16\\)."
      },
      {
        "text": "Split \\(90\\) into \\(9\\) equal parts, then take \\(4\\) parts",
        "correct": false,
        "feedback": "Chose the method with no percentage. Found the smaller share of all \\(90\\), \\(4 × 10 = 40\\), and never took \\(40\\%\\); \\(40\\%\\) of \\(90\\) is \\(36\\), then \\(36 ÷ 9 = 4\\) and \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-PERCENT:r6-C"
      },
      {
        "text": "Take \\(40\\%\\) of \\(90\\), split that into \\(9\\) equal parts, take \\(5\\) parts",
        "correct": false,
        "feedback": "Chose the method taking \\(5\\) parts. Took the larger share, \\(5 × 4 = 20\\); the smaller share is \\(4 × 4 = 16\\).",
        "misconceptionId": "G6-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a method for a percentage and a share.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:r6-A",
        "description": "Chose Take \\(40\\%\\) of \\(90\\), split that into \\(4\\) equal parts",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Used the \\(4\\) from the ratio as the number of parts, \\(36 ÷ 4 = 9\\); the ratio \\(4 : 5\\) makes \\(4 + 5 = 9\\) parts, \\(36 ÷ 9 = 4\\), and the smaller share is \\(4 × 4 = 16\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G6-PERCENT:r6-C",
        "description": "Chose Split \\(90\\) into \\(9\\) equal parts, then take \\(4\\) parts",
        "rootCause": "Percentage Read as a Plain Number — Found the smaller share of all \\(90\\), \\(4 × 10 = 40\\), and never took \\(40\\%\\); \\(40\\%\\) of \\(90\\) is \\(36\\), then \\(36 ÷ 9 = 4\\) and \\(4 × 4 = 16\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-COMPARE:r6-D",
        "description": "Chose Take \\(40\\%\\) of \\(90\\), split that into \\(9\\) equal parts, take \\(5\\) parts",
        "rootCause": "Values Not Actually Compared — Took the larger share, \\(5 × 4 = 20\\); the smaller share is \\(4 × 4 = 16\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent: meaning and equivalence",
    "question": "Ali pours \\(\\frac{3}{4}\\) of a tank; Bea pours \\(60\\%\\) of one. Total, as a decimal?",
    "options": [
      {
        "text": "\\(0.45\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.45\\) of the tank. Multiplied \\(0.75 × 0.6 = 0.45\\) instead of adding the two amounts. Adding gives \\(0.75 + 0.6 = 1.35\\).",
        "misconceptionId": "G6-OPSWAP:r7-A"
      },
      {
        "text": "\\(0.63\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(0.63\\) of the tank. Used the \\(3\\) on top of \\(\\frac{3}{4}\\) as \\(3\\%\\) and added \\(3\\% + 60\\% = 63\\%\\). \\(\\frac{3}{4}\\) is \\(0.75\\), so \\(0.75 + 0.6 = 1.35\\).",
        "misconceptionId": "G6-PERCENT:r7-B"
      },
      {
        "text": "\\(1.35\\) of the tank",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = 0.75\\) and \\(60\\% = 0.6\\), so \\(0.75 + 0.6 = 1.35\\) of the tank."
      },
      {
        "text": "\\(1.0\\) of the tank",
        "correct": false,
        "feedback": "Chose \\(1.0\\) of the tank. Capped the total at one whole tank, as if no more could be poured. The amounts are \\(0.75\\) and \\(0.6\\), and \\(0.75 + 0.6 = 1.35\\).",
        "misconceptionId": "G6-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a fraction to a percentage beyond one whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r7-A",
        "description": "Chose \\(0.45\\) of the tank",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(0.75 × 0.6 = 0.45\\) instead of adding the two amounts.",
        "remediation": "Adding gives \\(0.75 + 0.6 = 1.35\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r7-B",
        "description": "Chose \\(0.63\\) of the tank",
        "rootCause": "Percentage Read as a Plain Number — Used the \\(3\\) on top of \\(\\frac{3}{4}\\) as \\(3\\%\\) and added \\(3\\% + 60\\% = 63\\%\\).",
        "remediation": "\\(\\frac{3}{4}\\) is \\(0.75\\), so \\(0.75 + 0.6 = 1.35\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r7-D",
        "description": "Chose \\(1.0\\) of the tank",
        "rootCause": "Not Yet Grouped (Grade 6) — Capped the total at one whole tank, as if no more could be poured.",
        "remediation": "The amounts are \\(0.75\\) and \\(0.6\\), and \\(0.75 + 0.6 = 1.35\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Dividing in a given ratio",
    "question": "Share \\(108\\) pencils \\(5 : 4\\). The smaller share is split equally among \\(6\\). Each gets?",
    "options": [
      {
        "text": "\\(18\\) pencils",
        "correct": false,
        "feedback": "Chose \\(18\\) pencils. Split the whole \\(108\\) among the \\(6\\) children and skipped the ratio: \\(108 ÷ 6 = 18\\). The smaller share is \\(12 × 4 = 48\\), so each gets \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G6-RATIO:r8-A"
      },
      {
        "text": "\\(12\\) pencils",
        "correct": false,
        "feedback": "Chose \\(12\\) pencils. Divided the smaller share by its ratio term, \\(4\\), not by the \\(6\\) children: \\(48 ÷ 4 = 12\\). Six children: \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G6-RATIO:r8-B"
      },
      {
        "text": "\\(42\\) pencils",
        "correct": false,
        "feedback": "Chose \\(42\\) pencils. Subtracted the \\(6\\) children from the smaller share: \\(48 − 6 = 42\\). Sharing equally is dividing: \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G6-COMPARE:r8-C"
      },
      {
        "text": "\\(8\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(5 + 4 = 9\\) parts, a part is \\(108 ÷ 9 = 12\\), the smaller share is \\(12 × 4 = 48\\), and each gets \\(48 ÷ 6 = 8\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing in a ratio and then sharing equally.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:r8-A",
        "description": "Chose \\(18\\) pencils",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Split the whole \\(108\\) among the \\(6\\) children and skipped the ratio: \\(108 ÷ 6 = 18\\).",
        "remediation": "The smaller share is \\(12 × 4 = 48\\), so each gets \\(48 ÷ 6 = 8\\)."
      },
      {
        "misconceptionId": "G6-RATIO:r8-B",
        "description": "Chose \\(12\\) pencils",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided the smaller share by its ratio term, \\(4\\), not by the \\(6\\) children: \\(48 ÷ 4 = 12\\).",
        "remediation": "Six children: \\(48 ÷ 6 = 8\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:r8-C",
        "description": "Chose \\(42\\) pencils",
        "rootCause": "Values Not Actually Compared — Subtracted the \\(6\\) children from the smaller share: \\(48 − 6 = 42\\).",
        "remediation": "Sharing equally is dividing: \\(48 ÷ 6 = 8\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Percentages of quantities and shapes",
    "question": "Mina has \\(45\\%\\) of \\(60\\) kg of rice; Raj has \\(20\\%\\) of \\(90\\) kg. How many kilograms more does Mina have?",
    "options": [
      {
        "text": "\\(9\\) kg",
        "correct": true,
        "feedback": "Correct. \\(45\\%\\) of \\(60\\) is \\(6 × 4 = 24\\) and \\(60 ÷ 20 = 3\\), so \\(24 + 3 = 27\\); \\(20\\%\\) of \\(90\\) is \\(9 × 2 = 18\\); \\(27 − 18 = 9\\)."
      },
      {
        "text": "\\(27\\) kg",
        "correct": false,
        "feedback": "Chose \\(27\\) kg. Worked out Mina's rice alone with \\(6 × 4 = 24\\), \\(60 ÷ 20 = 3\\) and \\(24 + 3 = 27\\), then stopped without removing Raj's share from it.",
        "misconceptionId": "G6-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(30\\) kg",
        "correct": false,
        "feedback": "Chose \\(30\\) kg. Compared the full sacks, \\(90 − 60 = 30\\), which is the gap between the starting weights, whereas the percentages shrink each sack to a different size first.",
        "misconceptionId": "G6-PERCENT:r9-C"
      },
      {
        "text": "\\(45\\) kg",
        "correct": false,
        "feedback": "Chose \\(45\\) kg. Totalled \\(27\\) kg and \\(18\\) kg, since \\(27 + 18 = 45\\); yet the question wants the gap between the two shares, which comes from taking one away from the other.",
        "misconceptionId": "G6-RATIOPARTS:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two percentages of different amounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-B",
        "description": "Chose \\(27\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out Mina's rice alone with \\(6 × 4 = 24\\), \\(60 ÷ 20 = 3\\) and \\(24 + 3 = 27\\), then stopped without removing Raj's share from it.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-PERCENT:r9-C",
        "description": "Chose \\(30\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Compared the full sacks, \\(90 − 60 = 30\\), which is the gap between the starting weights, whereas the percentages shrink each sack to a different size first.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r9-D",
        "description": "Chose \\(45\\) kg",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Totalled \\(27\\) kg and \\(18\\) kg, since \\(27 + 18 = 45\\); yet the question wants the gap between the two shares, which comes from taking one away from the other.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Proportion and the unitary method",
    "question": "A: \\(60\\) km on \\(4\\) litres. B: \\(98\\) km on \\(7\\). Saving on \\(420\\) km?",
    "options": [
      {
        "text": "\\(1\\) litre saved",
        "correct": false,
        "feedback": "Chose \\(1\\) litre saved. Found the two rates, \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), and gave their difference, \\(15 − 14 = 1\\), without scaling to \\(420\\) km. \\(420 ÷ 15 = 28\\) and \\(420 ÷ 14 = 30\\), so the saving is \\(2\\).",
        "misconceptionId": "G6-RATIO:r10-A"
      },
      {
        "text": "\\(28\\) litres saved",
        "correct": false,
        "feedback": "Chose \\(28\\) litres saved. Found the litres the better car needs, \\(420 ÷ 15 = 28\\), and gave that as the saving. The other car needs \\(420 ÷ 14 = 30\\), so the saving is \\(30 − 28 = 2\\).",
        "misconceptionId": "G6-OTHER:r10-B"
      },
      {
        "text": "\\(2\\) litres saved",
        "correct": true,
        "feedback": "Correct. \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\) km per litre, so \\(420\\) km needs \\(420 ÷ 15 = 28\\) litres or \\(420 ÷ 14 = 30\\) litres, a saving of \\(2\\) litres."
      },
      {
        "text": "\\(30\\) litres saved",
        "correct": false,
        "feedback": "Chose \\(30\\) litres saved. Found the litres the other car needs, \\(420 ÷ 14 = 30\\), and gave that as the saving. The better car needs \\(420 ÷ 15 = 28\\), so the saving is \\(30 − 28 = 2\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two packs by price per kilogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIO:r10-A",
        "description": "Chose \\(1\\) litre saved",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found the two rates, \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), and gave their difference, \\(15 − 14 = 1\\), without scaling to \\(420\\) km.",
        "remediation": "\\(420 ÷ 15 = 28\\) and \\(420 ÷ 14 = 30\\), so the saving is \\(2\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r10-B",
        "description": "Chose \\(28\\) litres saved",
        "rootCause": "Not Yet Grouped (Grade 6) — Found the litres the better car needs, \\(420 ÷ 15 = 28\\), and gave that as the saving.",
        "remediation": "The other car needs \\(420 ÷ 14 = 30\\), so the saving is \\(30 − 28 = 2\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(30\\) litres saved",
        "rootCause": "Not Yet Grouped (Grade 6) — Found the litres the other car needs, \\(420 ÷ 14 = 30\\), and gave that as the saving.",
        "remediation": "The better car needs \\(420 ÷ 15 = 28\\), so the saving is \\(30 − 28 = 2\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Ratio: meaning, simplifying and comparing",
    "question": "Red to blue is \\(1 : 4\\). What percentage of the beads are blue?",
    "options": [
      {
        "text": "\\(20\\%\\) of the beads are blue",
        "correct": false,
        "feedback": "Chose \\(20\\%\\) of the beads are blue. Gave the red's share, \\(\\frac{1}{5} = \\frac{20}{100}\\), instead of the blue's. Blue is \\(4\\) of the \\(5\\) parts, and \\(\\frac{4}{5} = \\frac{80}{100}\\).",
        "misconceptionId": "G6-WRONGOP:r11-A"
      },
      {
        "text": "\\(80\\%\\) of the beads are blue",
        "correct": true,
        "feedback": "Correct. The beads are \\(1 + 4 = 5\\) parts, blue is \\(4\\) of them, and \\(\\frac{4}{5} = \\frac{80}{100} = 80\\%\\)."
      },
      {
        "text": "\\(45\\%\\) of the beads are blue",
        "correct": false,
        "feedback": "Chose \\(45\\%\\) of the beads are blue. Put the digits of \\(\\frac{4}{5}\\) side by side to make \\(45\\). A fraction must be scaled to a denominator of \\(100\\): \\(\\frac{4}{5} = \\frac{80}{100}\\).",
        "misconceptionId": "G6-PERCENT:r11-C"
      },
      {
        "text": "\\(25\\%\\) of the beads are blue",
        "correct": false,
        "feedback": "Chose \\(25\\%\\) of the beads are blue. Set the red against the blue alone, \\(\\frac{1}{4} = \\frac{25}{100}\\), and called that the blue share. The whole is \\(1 + 4 = 5\\) parts, so blue is \\(\\frac{4}{5} = \\frac{80}{100}\\).",
        "misconceptionId": "G6-RATIOPARTS:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage of the whole from a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r11-A",
        "description": "Chose \\(20\\%\\) of the beads are blue",
        "rootCause": "Wrong Operation Substituted — Gave the red's share, \\(\\frac{1}{5} = \\frac{20}{100}\\), instead of the blue's.",
        "remediation": "Blue is \\(4\\) of the \\(5\\) parts, and \\(\\frac{4}{5} = \\frac{80}{100}\\)."
      },
      {
        "misconceptionId": "G6-PERCENT:r11-C",
        "description": "Chose \\(45\\%\\) of the beads are blue",
        "rootCause": "Percentage Read as a Plain Number — Put the digits of \\(\\frac{4}{5}\\) side by side to make \\(45\\).",
        "remediation": "A fraction must be scaled to a denominator of \\(100\\): \\(\\frac{4}{5} = \\frac{80}{100}\\)."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r11-D",
        "description": "Chose \\(25\\%\\) of the beads are blue",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Set the red against the blue alone, \\(\\frac{1}{4} = \\frac{25}{100}\\), and called that the blue share.",
        "remediation": "The whole is \\(1 + 4 = 5\\) parts, so blue is \\(\\frac{4}{5} = \\frac{80}{100}\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step percentage, ratio and proportion problems",
    "question": "Rice to dal \\(1 : 3\\) in \\(800\\) g; \\(10\\%\\) of dal spilled. First wrong step?",
    "options": [
      {
        "text": "Step 1: parts in all are \\(1 + 3 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 1. Multiplied the terms, \\(1 × 3 = 3\\), for the number of parts; parts add, so \\(1 + 3 = 4\\) is right.",
        "misconceptionId": "G6-RATIOPARTS:r12-A"
      },
      {
        "text": "Step 2: one part is \\(800 ÷ 4 = 200\\), so dal is \\(3 × 200 = 600\\) g",
        "correct": false,
        "feedback": "Chose Step 2. Added the term to the part, \\(200 + 3 = 203\\), and doubted the \\(600\\); dal is \\(3\\) parts, \\(3 × 200 = 600\\), which is right.",
        "misconceptionId": "G6-RATIOPARTS:r12-B"
      },
      {
        "text": "Step 4: dal left is \\(600 − 6 = 594\\) g",
        "correct": false,
        "feedback": "Chose Step 4. Added the spill, \\(600 + 6 = 606\\), and doubted the subtraction; spilled dal comes off, so \\(600 − 6 = 594\\) follows from the line above.",
        "misconceptionId": "G6-WORKBACK:r12-C"
      },
      {
        "text": "Step 3: \\(10\\%\\) of \\(600\\) is \\(600 ÷ 100 = 6\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is a tenth, \\(600 ÷ 10 = 60\\); dividing by \\(100\\) gives \\(1\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a ratio and percentage solution.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-RATIOPARTS:r12-A",
        "description": "Chose Step 1: parts in all are \\(1 + 3 = 4\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the terms, \\(1 × 3 = 3\\), for the number of parts; parts add, so \\(1 + 3 = 4\\) is right.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-RATIOPARTS:r12-B",
        "description": "Chose Step 2: one part is \\(800 ÷ 4 = 200\\), so dal is \\(3 × 200 = 600\\) g",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the term to the part, \\(200 + 3 = 203\\), and doubted the \\(600\\); dal is \\(3\\) parts, \\(3 × 200 = 600\\), which is right.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G6-WORKBACK:r12-C",
        "description": "Chose Step 4: dal left is \\(600 − 6 = 594\\) g",
        "rootCause": "Inverse Operation Not Used When Working Back — Added the spill, \\(600 + 6 = 606\\), and doubted the subtraction; spilled dal comes off, so \\(600 − 6 = 594\\) follows from the line above.",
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
  title: "Percentages, Ratio and Proportion — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Percent meaning and equivalence, percentages of quantities, ratio meaning, simplifying and comparing, dividing in a ratio, proportion and the unitary method, and mixed multi-step problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back to a missing number, deciding which method is better, finding the first wrong step in a worked solution, and checking an answer another way. Many questions join two ideas, so write your working before you choose. It is untimed. A percentage is written like 45% and a ratio like 2 : 3, read “2 to 3”.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
