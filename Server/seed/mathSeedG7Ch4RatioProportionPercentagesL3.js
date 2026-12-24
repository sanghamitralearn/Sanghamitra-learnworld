// Ratio, Proportion and Percentages — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-ratio-proportion-percentages-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch4RatioProportionPercentagesL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-4-ratio-proportion-percentages";
const CHAPTER_NAME = "Ratio, Proportion and Percentages";
const LEVEL = 3;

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
    "question": "Red to white is \\(5 : 3\\). If red is \\(15\\), white is ☐.",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the gap \\(15 − 5 = 10\\) to the white term \\((3 + 10 = 13)\\), but equal ratios come from multiplying both terms: \\(5 × 3 = 15\\), so \\(3 × 3 = 9\\).",
        "misconceptionId": "G7-RATIO:w1-A"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Added the white term to the red amount \\((15 + 3 = 18)\\), but white must be scaled the way red was: \\(5 × 3 = 15\\), so \\(3 × 3 = 9\\).",
        "misconceptionId": "G7-RATIO:w1-B"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Red went from \\(5\\) to \\(15\\), a factor of \\(15 ÷ 5 = 3\\), so white goes from \\(3\\) to \\(3 × 3 = 9\\)."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Multiplied the red amount by the white term \\((15 × 3 = 45)\\) instead of scaling the white term by the factor \\(3\\). Red went from \\(5\\) to \\(15\\), so white goes \\(3 × 3 = 9\\).",
        "misconceptionId": "G7-RATIO:w1-D"
      }
    ],
    "retryHint": "Find what \\(5\\) is multiplied by to give \\(15\\), then multiply the white term by the same number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:w1-A",
        "description": "Chose \\(13\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the gap \\(15 − 5 = 10\\) to the white term \\((3 + 10 = 13)\\), but equal ratios come from multiplying both terms: \\(5 × 3 = 15\\), so \\(3 × 3 = 9\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:w1-B",
        "description": "Chose \\(18\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the white term to the red amount \\((15 + 3 = 18)\\), but white must be scaled the way red was: \\(5 × 3 = 15\\), so \\(3 × 3 = 9\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:w1-D",
        "description": "Chose \\(45\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the red amount by the white term \\((15 × 3 = 45)\\) instead of scaling the white term by the factor \\(3\\).",
        "remediation": "Red went from \\(5\\) to \\(15\\), so white goes \\(3 × 3 = 9\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A shop sold \\(84\\) eggs, \\(28\\%\\) of its stock. How many eggs did it stock?",
    "options": [
      {
        "text": "\\(23.52\\)",
        "correct": false,
        "feedback": "Chose \\(23.52\\). Multiplied \\(84\\) by \\(28\\%\\), \\(84 × 0.28 = 23.52\\), as if \\(84\\) were the whole stock. The \\(84\\) eggs are the part, and \\(84 ÷ 28 × 100 = 300\\).",
        "misconceptionId": "G7-PERCENT:w2-A"
      },
      {
        "text": "\\(336\\)",
        "correct": false,
        "feedback": "Chose \\(336\\). Read \\(28\\%\\) as one quarter and multiplied by \\(4\\), \\(84 × 4 = 336\\). But \\(28\\%\\) is more than a quarter, so the stock is less: \\(84 ÷ 28 × 100 = 300\\).",
        "misconceptionId": "G7-PERCENT:w2-B"
      },
      {
        "text": "\\(112\\)",
        "correct": false,
        "feedback": "Chose \\(112\\). Piled the percentage on the eggs, \\(84 + 28 = 112\\), as if \\(28\\) were more eggs. The \\(28\\) means \\(28\\) in every \\(100\\), so \\(84 ÷ 28 = 3\\) and \\(3 × 100 = 300\\).",
        "misconceptionId": "G7-PERCENT:w2-C"
      },
      {
        "text": "\\(300\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) is \\(84 ÷ 28 = 3\\), so \\(100\\%\\) is \\(3 × 100 = 300\\)."
      }
    ],
    "retryHint": "Find what \\(1\\%\\) stands for by dividing the eggs sold by \\(28\\), then scale up to \\(100\\%\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w2-A",
        "description": "Chose \\(23.52\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(84\\) by \\(28\\%\\), \\(84 × 0.28 = 23.52\\), as if \\(84\\) were the whole stock.",
        "remediation": "The \\(84\\) eggs are the part, and \\(84 ÷ 28 × 100 = 300\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-B",
        "description": "Chose \\(336\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(28\\%\\) as one quarter and multiplied by \\(4\\), \\(84 × 4 = 336\\).",
        "remediation": "But \\(28\\%\\) is more than a quarter, so the stock is less: \\(84 ÷ 28 × 100 = 300\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-C",
        "description": "Chose \\(112\\)",
        "rootCause": "Percentage Read as a Plain Number — Piled the percentage on the eggs, \\(84 + 28 = 112\\), as if \\(28\\) were more eggs.",
        "remediation": "The \\(28\\) means \\(28\\) in every \\(100\\), so \\(84 ÷ 28 = 3\\) and \\(3 × 100 = 300\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Three friends pay ₹ \\(117\\) in the ratio \\(4 : 3 : 2\\). What does the first pay?",
    "options": [
      {
        "text": "₹ \\(52\\)",
        "correct": true,
        "feedback": "Correct. \\(4 + 3 + 2 = 9\\) parts, \\(117 ÷ 9 = 13\\) for one part, so the first pays \\(4 × 13 = 52\\)."
      },
      {
        "text": "₹ \\(91\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(91\\). Counted the second friend's \\(3\\) parts along with the first friend's \\(4\\), \\(4 + 3 = 7\\), so \\(7 × 13 = 91\\) after \\(117 ÷ 9 = 13\\); the first friend pays the term \\(4\\) alone, \\(4 × 13 = 52\\).",
        "misconceptionId": "G7-COUNT:w3-B"
      },
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Divided ₹ \\(117\\) by \\(3\\), the number of friends, \\(117 ÷ 3 = 39\\), as if all pay equally; the parts are \\(4 + 3 + 2 = 9\\) and one part is \\(117 ÷ 9 = 13\\), so the first pays \\(4 × 13 = 52\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-C"
      },
      {
        "text": "₹ \\(78\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(78\\). Included the third friend's term as well, \\(4 + 2 = 6\\), and gave \\(6 × 13 = 78\\) once \\(117 ÷ 9 = 13\\) was known; only the term \\(4\\) belongs to the first friend, so he pays \\(4 × 13 = 52\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Count the parts in all from the three terms, find one part, then use the first friend's term.",
    "backward": "No Stage 7 source covers sharing in a three-part ratio; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w3-B",
        "description": "Chose ₹ \\(91\\)",
        "rootCause": "Counting Off-By-One — Counted the second friend's \\(3\\) parts along with the first friend's \\(4\\), \\(4 + 3 = 7\\), so \\(7 × 13 = 91\\) after \\(117 ÷ 9 = 13\\); the first friend pays the term \\(4\\) alone, \\(4 × 13 = 52\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w3-C",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided ₹ \\(117\\) by \\(3\\), the number of friends, \\(117 ÷ 3 = 39\\), as if all pay equally; the parts are \\(4 + 3 + 2 = 9\\) and one part is \\(117 ÷ 9 = 13\\), so the first pays \\(4 × 13 = 52\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose ₹ \\(78\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Included the third friend's term as well, \\(4 + 2 = 6\\), and gave \\(6 × 13 = 78\\) once \\(117 ÷ 9 = 13\\) was known; only the term \\(4\\) belongs to the first friend, so he pays \\(4 × 13 = 52\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A village of \\(960\\) people loses \\(35\\%\\) of them. How many remain?",
    "options": [
      {
        "text": "\\(640\\)",
        "correct": false,
        "feedback": "Chose \\(640\\). Divided \\(960\\) by \\(3\\) and took off that third, \\(960 − 320 = 640\\), treating \\(35\\%\\) as one third. But \\(35\\%\\) is \\(35\\) out of \\(100\\): \\(960 × 0.35 = 336\\) and \\(960 − 336 = 624\\).",
        "misconceptionId": "G7-PERCENT:w4-A"
      },
      {
        "text": "\\(624\\)",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) of \\(960 = 960 × 0.35 = 336\\), so \\(960 − 336 = 624\\), or \\(960 × 0.65 = 624\\)."
      },
      {
        "text": "\\(925\\)",
        "correct": false,
        "feedback": "Chose \\(925\\). Subtracted \\(35\\) itself from \\(960\\) instead of taking off \\(35\\%\\) of \\(960\\). \\(35\\%\\) of \\(960\\) is \\(960 × 0.35 = 336\\), so \\(960 − 336 = 624\\).",
        "misconceptionId": "G7-PERCENT:w4-C"
      },
      {
        "text": "\\(288\\)",
        "correct": false,
        "feedback": "Chose \\(288\\). Subtracted the \\(336\\) twice: \\(960 − 336 − 336 = 288\\). The \\(35\\%\\) comes off once: \\(960 − 336 = 624\\).",
        "misconceptionId": "G7-DOUBLE:w4-D"
      }
    ],
    "retryHint": "Find \\(35\\%\\) of the village first, then decide whether to add it on or take it off.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w4-A",
        "description": "Chose \\(640\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(960\\) by \\(3\\) and took off that third, \\(960 − 320 = 640\\), treating \\(35\\%\\) as one third.",
        "remediation": "But \\(35\\%\\) is \\(35\\) out of \\(100\\): \\(960 × 0.35 = 336\\) and \\(960 − 336 = 624\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-C",
        "description": "Chose \\(925\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(35\\) itself from \\(960\\) instead of taking off \\(35\\%\\) of \\(960\\).",
        "remediation": "\\(35\\%\\) of \\(960\\) is \\(960 × 0.35 = 336\\), so \\(960 − 336 = 624\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w4-D",
        "description": "Chose \\(288\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the \\(336\\) twice: \\(960 − 336 − 336 = 288\\).",
        "remediation": "The \\(35\\%\\) comes off once: \\(960 − 336 = 624\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A pump gives \\(152\\) l in \\(8\\) minutes. How many litres in \\(6\\) minutes?",
    "options": [
      {
        "text": "\\(19\\) l",
        "correct": false,
        "feedback": "Chose \\(19\\) l. Divided \\(152 ÷ 8 = 19\\) for one minute and stopped there. Six minutes is six times that: \\(19 × 6 = 114\\).",
        "misconceptionId": "G7-MULTISTEP:w5-A"
      },
      {
        "text": "\\(912\\) l",
        "correct": false,
        "feedback": "Chose \\(912\\) l. Multiplied \\(152 × 6 = 912\\) and did not divide by the \\(8\\) minutes. Dividing first, \\(152 ÷ 8 = 19\\), and \\(19 × 6 = 114\\).",
        "misconceptionId": "G7-UNITCONV:w5-B"
      },
      {
        "text": "\\(114\\) l",
        "correct": true,
        "feedback": "Correct. \\(1\\) minute gives \\(152 ÷ 8 = 19\\) l, so \\(6\\) minutes give \\(19 × 6 = 114\\) l."
      },
      {
        "text": "\\(150\\) l",
        "correct": false,
        "feedback": "Chose \\(150\\) l. Subtracted \\(2\\) from \\(152\\) because \\(6\\) minutes is \\(2\\) less than \\(8\\) minutes, giving \\(152 − 2 = 150\\). Two minutes less takes away \\(2 × 19 = 38\\) l, and \\(152 − 38 = 114\\).",
        "misconceptionId": "G7-UNITCONV:w5-D"
      }
    ],
    "retryHint": "Find how much comes out in \\(1\\) minute first, then count up the minutes asked about.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:w5-A",
        "description": "Chose \\(19\\) l",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(152 ÷ 8 = 19\\) for one minute and stopped there.",
        "remediation": "Six minutes is six times that: \\(19 × 6 = 114\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:w5-B",
        "description": "Chose \\(912\\) l",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(152 × 6 = 912\\) and did not divide by the \\(8\\) minutes.",
        "remediation": "Dividing first, \\(152 ÷ 8 = 19\\), and \\(19 × 6 = 114\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:w5-D",
        "description": "Chose \\(150\\) l",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Subtracted \\(2\\) from \\(152\\) because \\(6\\) minutes is \\(2\\) less than \\(8\\) minutes, giving \\(152 − 2 = 150\\).",
        "remediation": "Two minutes less takes away \\(2 × 19 = 38\\) l, and \\(152 − 38 = 114\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A phone bought for ₹ \\(4800\\) is sold at a \\(5\\%\\) loss. Find the selling price.",
    "options": [
      {
        "text": "₹ \\(4795\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4795\\). Subtracted the percentage from the cost as if it were rupees: \\(4800 − 5 = 4795\\). The loss is \\(4800 × 5 ÷ 100 = 240\\), so \\(4800 − 240 = 4560\\).",
        "misconceptionId": "G7-PERCENT:w6-A"
      },
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). Found the loss, \\(4800 × 5 ÷ 100 = 240\\), and gave it as the selling price. The selling price is what remains: \\(4800 − 240 = 4560\\).",
        "misconceptionId": "G7-PCTCHANGE:w6-B"
      },
      {
        "text": "₹ \\(5040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5040\\). Added the loss to the cost, as for a gain: \\(4800 + 240 = 5040\\). A loss lowers the price: \\(4800 − 240 = 4560\\).",
        "misconceptionId": "G7-PCTCHANGE:w6-C"
      },
      {
        "text": "₹ \\(4560\\)",
        "correct": true,
        "feedback": "Correct. The loss is \\(4800 × 5 ÷ 100 = 240\\), so the selling price is \\(4800 − 240 = 4560\\)."
      }
    ],
    "retryHint": "Work out the loss in rupees first, then decide whether to add it or take it away.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w6-A",
        "description": "Chose ₹ \\(4795\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentage from the cost as if it were rupees: \\(4800 − 5 = 4795\\).",
        "remediation": "The loss is \\(4800 × 5 ÷ 100 = 240\\), so \\(4800 − 240 = 4560\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:w6-B",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Found the loss, \\(4800 × 5 ÷ 100 = 240\\), and gave it as the selling price.",
        "remediation": "The selling price is what remains: \\(4800 − 240 = 4560\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:w6-C",
        "description": "Chose ₹ \\(5040\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added the loss to the cost, as for a gain: \\(4800 + 240 = 5040\\).",
        "remediation": "A loss lowers the price: \\(4800 − 240 = 4560\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A: \\(4\\) l for ₹ \\(60\\). B: \\(7\\) l for ₹ \\(98\\). Which costs more per litre?",
    "options": [
      {
        "text": "Offer A, \\(4\\) l for ₹ \\(60\\)",
        "correct": true,
        "feedback": "Correct. A costs \\(60 ÷ 4 = 15\\) per litre and B costs \\(98 ÷ 7 = 14\\) per litre, so A costs more per litre."
      },
      {
        "text": "They cost the same per litre",
        "correct": false,
        "feedback": "Chose They cost the same per litre. Divided \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), then rounded both to the nearest \\(5\\), giving \\(15\\) each. The unit prices differ, and \\(15\\) is more than \\(14\\).",
        "misconceptionId": "G7-ROUND:w7-B"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Counted \\(4\\) l and \\(7\\) l and decided offers of different sizes cannot be compared. Dividing each price by its litres gives \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), so they can.",
        "misconceptionId": "G7-COMPARE:w7-C"
      },
      {
        "text": "Offer B, \\(7\\) l for ₹ \\(98\\)",
        "correct": false,
        "feedback": "Chose Offer B, \\(7\\) l for ₹ \\(98\\). Compared the pack prices \\(60\\) and \\(98\\) and took the larger as dearer. The offers differ in size, so compare one litre each: \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\).",
        "misconceptionId": "G7-COMPARE:w7-D"
      }
    ],
    "retryHint": "Work out what one litre costs at each offer, then compare those two prices.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:w7-B",
        "description": "Chose They cost the same per litre",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), then rounded both to the nearest \\(5\\), giving \\(15\\) each.",
        "remediation": "The unit prices differ, and \\(15\\) is more than \\(14\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w7-C",
        "description": "Chose They cannot be compared",
        "rootCause": "Values Not Actually Compared — Counted \\(4\\) l and \\(7\\) l and decided offers of different sizes cannot be compared.",
        "remediation": "Dividing each price by its litres gives \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\), so they can."
      },
      {
        "misconceptionId": "G7-COMPARE:w7-D",
        "description": "Chose Offer B, \\(7\\) l for ₹ \\(98\\)",
        "rootCause": "Values Not Actually Compared — Compared the pack prices \\(60\\) and \\(98\\) and took the larger as dearer.",
        "remediation": "The offers differ in size, so compare one litre each: \\(60 ÷ 4 = 15\\) and \\(98 ÷ 7 = 14\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Savings of ₹ \\(6000\\) earn \\(4\\%\\) simple interest a year. Total after \\(5\\) years?",
    "options": [
      {
        "text": "₹ \\(6540\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6540\\). Added the rate and the years, \\(4 + 5 = 9\\), and took \\(9\\%\\) of \\(6000\\) once: \\(6000 × 9 ÷ 100 = 540\\), so \\(6000 + 540 = 6540\\). Each year adds \\(6000 × 4 ÷ 100 = 240\\), so \\(5\\) years add \\(240 × 5 = 1200\\) and the total is \\(6000 + 1200 = 7200\\).",
        "misconceptionId": "G7-PERCENT:w8-A"
      },
      {
        "text": "₹ \\(7200\\)",
        "correct": true,
        "feedback": "Correct. One year's interest is \\(6000 × 4 ÷ 100 = 240\\), for \\(5\\) years \\(240 × 5 = 1200\\), and the total is \\(6000 + 1200 = 7200\\)."
      },
      {
        "text": "₹ \\(6240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6240\\). Added one year's interest to the savings: \\(6000 + 240 = 6240\\). Five years give \\(240 × 5 = 1200\\), so the total is \\(6000 + 1200 = 7200\\).",
        "misconceptionId": "G7-PCTCHANGE:w8-C"
      },
      {
        "text": "₹ \\(1200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1200\\). Found the interest for \\(5\\) years, \\(240 × 5 = 1200\\), and left out the savings. The total is \\(6000 + 1200 = 7200\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Find one year's interest first, then count the years, then decide whether the savings are included.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w8-A",
        "description": "Chose ₹ \\(6540\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the rate and the years, \\(4 + 5 = 9\\), and took \\(9\\%\\) of \\(6000\\) once: \\(6000 × 9 ÷ 100 = 540\\), so \\(6000 + 540 = 6540\\).",
        "remediation": "Each year adds \\(6000 × 4 ÷ 100 = 240\\), so \\(5\\) years add \\(240 × 5 = 1200\\) and the total is \\(6000 + 1200 = 7200\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:w8-C",
        "description": "Chose ₹ \\(6240\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added one year's interest to the savings: \\(6000 + 240 = 6240\\).",
        "remediation": "Five years give \\(240 × 5 = 1200\\), so the total is \\(6000 + 1200 = 7200\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-D",
        "description": "Chose ₹ \\(1200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the interest for \\(5\\) years, \\(240 × 5 = 1200\\), and left out the savings.",
        "remediation": "The total is \\(6000 + 1200 = 7200\\)."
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
    "question": "Which is not equal to the ratio of \\(1.2\\) kg to \\(800\\) g?",
    "options": [
      {
        "text": "\\(15 : 10\\)",
        "correct": false,
        "feedback": "Chose \\(15 : 10\\). Read \\(1.2\\) kg as \\(120\\) g and took the ratio as \\(120 : 800\\), which \\(15 : 10\\) does not match; but \\(1.2\\) kg = \\(1200\\) g, so the ratio is \\(1200 : 800 = 3 : 2\\), and \\(15 ÷ 5 = 3\\) and \\(10 ÷ 5 = 2\\) give \\(3 : 2\\) as well.",
        "misconceptionId": "G7-RATIO:d1-A"
      },
      {
        "text": "\\(12 : 9\\)",
        "correct": true,
        "feedback": "Correct. \\(1.2\\) kg = \\(1200\\) g, so the ratio is \\(1200 : 800 = 3 : 2\\) (both terms ÷ \\(400\\)). Here \\(12 ÷ 3 = 4\\) and \\(9 ÷ 3 = 3\\) give \\(4 : 3\\), which is a different ratio."
      },
      {
        "text": "\\(9 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 6\\). Compared \\(9 : 6\\) with \\(1.2 : 800\\) without converting the units, so it looked far off; but \\(1200 ÷ 400 = 3\\) and \\(800 ÷ 400 = 2\\) give \\(3 : 2\\), and \\(9 ÷ 3 = 3\\) and \\(6 ÷ 3 = 2\\) give \\(3 : 2\\) as well.",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(21 : 14\\)",
        "correct": false,
        "feedback": "Chose \\(21 : 14\\). Thought \\(14\\) was too small a second term for a first term of \\(21\\); but \\(21 ÷ 7 = 3\\) and \\(14 ÷ 7 = 2\\) give \\(3 : 2\\), the same as \\(1200 ÷ 400 = 3\\) and \\(800 ÷ 400 = 2\\).",
        "misconceptionId": "G7-RATIOPARTS:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers testing ratios of different units against a given ratio; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d1-A",
        "description": "Chose \\(15 : 10\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Read \\(1.2\\) kg as \\(120\\) g and took the ratio as \\(120 : 800\\), which \\(15 : 10\\) does not match; but \\(1.2\\) kg = \\(1200\\) g, so the ratio is \\(1200 : 800 = 3 : 2\\), and \\(15 ÷ 5 = 3\\) and \\(10 ÷ 5 = 2\\) give \\(3 : 2\\) as well.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose \\(9 : 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared \\(9 : 6\\) with \\(1.2 : 800\\) without converting the units, so it looked far off; but \\(1200 ÷ 400 = 3\\) and \\(800 ÷ 400 = 2\\) give \\(3 : 2\\), and \\(9 ÷ 3 = 3\\) and \\(6 ÷ 3 = 2\\) give \\(3 : 2\\) as well.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d1-D",
        "description": "Chose \\(21 : 14\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Thought \\(14\\) was too small a second term for a first term of \\(21\\); but \\(21 ÷ 7 = 3\\) and \\(14 ÷ 7 = 2\\) give \\(3 : 2\\), the same as \\(1200 ÷ 400 = 3\\) and \\(800 ÷ 400 = 2\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Find \\(150\\%\\) of \\(240 − 0.5\\%\\) of \\(2400\\).",
    "options": [
      {
        "text": "\\(348\\)",
        "correct": true,
        "feedback": "Correct. \\(150\\%\\) of \\(240 = 240 × 1.5 = 360\\) and \\(0.5\\%\\) of \\(2400 = 2400 ÷ 200 = 12\\), so \\(360 − 12 = 348\\)."
      },
      {
        "text": "\\(372\\)",
        "correct": false,
        "feedback": "Chose \\(372\\). Added the two parts, \\(360 + 12 = 372\\), instead of taking the second away. The sign is minus, so \\(360 − 12 = 348\\).",
        "misconceptionId": "G7-WRONGOP:d2-B"
      },
      {
        "text": "\\(240\\)",
        "correct": false,
        "feedback": "Chose \\(240\\). Read \\(0.5\\%\\) as \\(5\\%\\), so \\(5\\%\\) of \\(2400 = 120\\) and \\(360 − 120 = 240\\). But \\(0.5\\%\\) is half of \\(1\\%\\), \\(2400 ÷ 100 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(360 − 12 = 348\\).",
        "misconceptionId": "G7-PERCENT:d2-C"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Read \\(150\\%\\) as \\(15\\%\\), so \\(15\\%\\) of \\(240 = 36\\) and \\(36 − 12 = 24\\). But \\(150\\%\\) is \\(1.5\\) times the number, \\(240 × 1.5 = 360\\), and \\(360 − 12 = 348\\).",
        "misconceptionId": "G7-PERCENT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers percentages above \\(100\\) or below \\(1\\); new at Stage 8.",
    "forward": "Level 4 D2 uses a percentage above \\(100\\).",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d2-B",
        "description": "Chose \\(372\\)",
        "rootCause": "Wrong Operation Substituted — Added the two parts, \\(360 + 12 = 372\\), instead of taking the second away.",
        "remediation": "The sign is minus, so \\(360 − 12 = 348\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-C",
        "description": "Chose \\(240\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(0.5\\%\\) as \\(5\\%\\), so \\(5\\%\\) of \\(2400 = 120\\) and \\(360 − 120 = 240\\).",
        "remediation": "But \\(0.5\\%\\) is half of \\(1\\%\\), \\(2400 ÷ 100 = 24\\) and \\(24 ÷ 2 = 12\\), so \\(360 − 12 = 348\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(150\\%\\) as \\(15\\%\\), so \\(15\\%\\) of \\(240 = 36\\) and \\(36 − 12 = 24\\).",
        "remediation": "But \\(150\\%\\) is \\(1.5\\) times the number, \\(240 × 1.5 = 360\\), and \\(360 − 12 = 348\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "\\(165\\) is shared \\(7 : 3 : 5\\). How far apart are the largest and smallest shares?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Took the difference of the terms, \\(7 − 3 = 4\\), without turning parts into amounts; one part is \\(165 ÷ 15 = 11\\), so the gap is \\(4 × 11 = 44\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Stopped at the smallest share, \\(3 × 11 = 33\\), and gave it as the gap; the gap is largest minus smallest, \\(77 − 33 = 44\\).",
        "misconceptionId": "G7-RATIOPARTS:d3-B"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Found the shares \\(77\\), \\(33\\) and \\(55\\) correctly but took the middle share as the smallest, \\(77 − 55 = 22\\); the smallest share is \\(33\\), so the gap is \\(77 − 33 = 44\\).",
        "misconceptionId": "G7-RATIOPARTS:d3-C"
      },
      {
        "text": "\\(44\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 3 + 5 = 15\\) parts, \\(165 ÷ 15 = 11\\) for one part, so the largest is \\(7 × 11 = 77\\), the smallest is \\(3 × 11 = 33\\), and \\(77 − 33 = 44\\)."
      }
    ],
    "backward": "No Stage 7 source covers sharing in a three-part ratio; new at Stage 8.",
    "forward": "Level 4 D19 uses a difference of shares in a three-part ratio.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the difference of the terms, \\(7 − 3 = 4\\), without turning parts into amounts; one part is \\(165 ÷ 15 = 11\\), so the gap is \\(4 × 11 = 44\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d3-B",
        "description": "Chose \\(33\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Stopped at the smallest share, \\(3 × 11 = 33\\), and gave it as the gap; the gap is largest minus smallest, \\(77 − 33 = 44\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d3-C",
        "description": "Chose \\(22\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the shares \\(77\\), \\(33\\) and \\(55\\) correctly but took the middle share as the smallest, \\(77 − 55 = 22\\); the smallest share is \\(33\\), so the gap is \\(77 − 33 = 44\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Shirt: ₹ \\(200\\) to ₹ \\(260\\). Coat: ₹ \\(800\\) to ₹ \\(920\\). Which statement is true?",
    "options": [
      {
        "text": "The coat rose by more rupees and by the larger percentage",
        "correct": false,
        "feedback": "Chose The coat rose by more rupees and by the larger percentage. Compared the rupee rises, \\(920 − 800 = 120\\) and \\(260 − 200 = 60\\), and let the larger rupee rise decide the percentage too. The percentages are \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\), and \\(60 ÷ 200 = 0.3\\), which is \\(30\\%\\), so the shirt's is larger.",
        "misconceptionId": "G7-PERCENT:d4-A"
      },
      {
        "text": "The shirt rose by more rupees, but the coat rose by the larger percentage",
        "correct": false,
        "feedback": "Chose The shirt rose by more rupees, but the coat rose by the larger percentage. Swapped the two comparisons after working them out. The rupee rises are \\(260 − 200 = 60\\) and \\(920 − 800 = 120\\), so the coat rose more; the percentages are \\(60 ÷ 200 = 0.3\\) and \\(120 ÷ 800 = 0.15\\), so the shirt rose more.",
        "misconceptionId": "G7-RATIOORDER:d4-B"
      },
      {
        "text": "The coat rose by more rupees, but the shirt rose by the larger percentage",
        "correct": true,
        "feedback": "Correct. The rises are \\(260 − 200 = 60\\) and \\(920 − 800 = 120\\), so the coat rose by more rupees. The percentages are \\(60 ÷ 200 = 0.3\\), which is \\(30\\%\\), and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\), so the shirt rose by more."
      },
      {
        "text": "The shirt rose by more rupees and by the larger percentage",
        "correct": false,
        "feedback": "Chose The shirt rose by more rupees and by the larger percentage. Found the percentages, \\(60 ÷ 200 = 0.3\\), which is \\(30\\%\\), and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\), and let the larger percentage decide the rupee rise too. The rupee rises are \\(260 − 200 = 60\\) and \\(920 − 800 = 120\\), so the coat's is larger.",
        "misconceptionId": "G7-PERCENT:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers absolute change against percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d4-A",
        "description": "Chose The coat rose by more rupees and by the larger percentage",
        "rootCause": "Percentage Read as a Plain Number — Compared the rupee rises, \\(920 − 800 = 120\\) and \\(260 − 200 = 60\\), and let the larger rupee rise decide the percentage too.",
        "remediation": "The percentages are \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\), and \\(60 ÷ 200 = 0.3\\), which is \\(30\\%\\), so the shirt's is larger."
      },
      {
        "misconceptionId": "G7-RATIOORDER:d4-B",
        "description": "Chose The shirt rose by more rupees, but the coat rose by the larger percentage",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the two comparisons after working them out.",
        "remediation": "The rupee rises are \\(260 − 200 = 60\\) and \\(920 − 800 = 120\\), so the coat rose more; the percentages are \\(60 ÷ 200 = 0.3\\) and \\(120 ÷ 800 = 0.15\\), so the shirt rose more."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-D",
        "description": "Chose The shirt rose by more rupees and by the larger percentage",
        "rootCause": "Percentage Read as a Plain Number — Found the percentages, \\(60 ÷ 200 = 0.3\\), which is \\(30\\%\\), and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\), and let the larger percentage decide the rupee rise too.",
        "remediation": "The rupee rises are \\(260 − 200 = 60\\) and \\(920 − 800 = 120\\), so the coat's is larger."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A car goes \\(48\\) km each hour. Which line is first wrong for \\(45\\) minutes? Line \\(1\\): \\(45 ÷ 60 = 0.75\\) hours. Line \\(2\\): \\(48 ÷ 0.75 = 64\\) km. Line \\(3\\): The distance is \\(64\\) km.",
    "options": [
      {
        "text": "No line is wrong",
        "correct": false,
        "feedback": "Chose No line is wrong. Checked each line as arithmetic: \\(45 ÷ 60 = 0.75\\) and \\(48 ÷ 0.75 = 64\\) are both true sums. The operation in Line \\(2\\) is wrong, though, since distance is speed times time: \\(48 × 0.75 = 36\\).",
        "misconceptionId": "G7-ARITH:d5-A"
      },
      {
        "text": "Line \\(3\\), where the distance is \\(64\\) km",
        "correct": false,
        "feedback": "Chose Line \\(3\\), where the distance is \\(64\\) km. Compared \\(64\\) km with the \\(48\\) km covered in a whole hour and blamed the last line for being too large. Line \\(3\\) only repeats Line \\(2\\); the fault is earlier, where \\(48 ÷ 0.75\\) should be \\(48 × 0.75 = 36\\).",
        "misconceptionId": "G7-COMPARE:d5-B"
      },
      {
        "text": "Line \\(2\\), where \\(48 ÷ 0.75 = 64\\)",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) is right: \\(45\\) minutes is \\(45 ÷ 60 = 0.75\\) hours. Line \\(2\\) divides the speed by the time, but distance is speed times time, so it should be \\(48 × 0.75 = 36\\) km."
      },
      {
        "text": "Line \\(1\\), where \\(45 ÷ 60 = 0.75\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\), where \\(45 ÷ 60 = 0.75\\). Doubted \\(45 ÷ 60 = 0.75\\), expecting \\(45\\) minutes to be \\(0.45\\) hours. Dividing by \\(60\\) gives \\(0.75\\), because \\(0.75 × 60 = 45\\), so Line \\(1\\) is right.",
        "misconceptionId": "G7-UNITCONV:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a rate calculation; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ARITH:d5-A",
        "description": "Chose No line is wrong",
        "rootCause": "Computation Error — Checked each line as arithmetic: \\(45 ÷ 60 = 0.75\\) and \\(48 ÷ 0.75 = 64\\) are both true sums.",
        "remediation": "The operation in Line \\(2\\) is wrong, though, since distance is speed times time: \\(48 × 0.75 = 36\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d5-B",
        "description": "Chose Line \\(3\\), where the distance is \\(64\\) km",
        "rootCause": "Values Not Actually Compared — Compared \\(64\\) km with the \\(48\\) km covered in a whole hour and blamed the last line for being too large.",
        "remediation": "Line \\(3\\) only repeats Line \\(2\\); the fault is earlier, where \\(48 ÷ 0.75\\) should be \\(48 × 0.75 = 36\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:d5-D",
        "description": "Chose Line \\(1\\), where \\(45 ÷ 60 = 0.75\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Doubted \\(45 ÷ 60 = 0.75\\), expecting \\(45\\) minutes to be \\(0.45\\) hours.",
        "remediation": "Dividing by \\(60\\) gives \\(0.75\\), because \\(0.75 × 60 = 45\\), so Line \\(1\\) is right."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "₹ \\(5000\\) becomes ₹ \\(6200\\) in \\(4\\) years at simple interest. Find the yearly rate.",
    "options": [
      {
        "text": "\\(6\\%\\)",
        "correct": true,
        "feedback": "Correct. The interest is \\(6200 − 5000 = 1200\\), so one year gives \\(1200 ÷ 4 = 300\\), and the rate is \\(300 ÷ 5000 × 100 = 6\\)."
      },
      {
        "text": "\\(24\\%\\)",
        "correct": false,
        "feedback": "Chose \\(24\\%\\). Found the whole interest, \\(6200 − 5000 = 1200\\), and divided it by the principal: \\(1200 ÷ 5000 × 100 = 24\\). That is the rate for all \\(4\\) years together, so one year is \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-PCTCHANGE:d6-B"
      },
      {
        "text": "\\(31\\%\\)",
        "correct": false,
        "feedback": "Chose \\(31\\%\\). Divided the amount \\(6200\\) by \\(4\\) without taking off the principal: \\(6200 ÷ 4 = 1550\\), and \\(1550 ÷ 5000 × 100 = 31\\). The interest is only \\(6200 − 5000 = 1200\\), so one year gives \\(1200 ÷ 4 = 300\\), which is \\(6\\%\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Took the \\(4\\) from \"\\(4\\) years\" as the rate. The rate comes from the yearly interest: \\(1200 ÷ 4 = 300\\) and \\(300 ÷ 5000 × 100 = 6\\).",
        "misconceptionId": "G7-UNITARY:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "Level 4 D12 uses simple interest for a half year.",
    "misconceptions": [
      {
        "misconceptionId": "G7-PCTCHANGE:d6-B",
        "description": "Chose \\(24\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Found the whole interest, \\(6200 − 5000 = 1200\\), and divided it by the principal: \\(1200 ÷ 5000 × 100 = 24\\).",
        "remediation": "That is the rate for all \\(4\\) years together, so one year is \\(24 ÷ 4 = 6\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose \\(31\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the amount \\(6200\\) by \\(4\\) without taking off the principal: \\(6200 ÷ 4 = 1550\\), and \\(1550 ÷ 5000 × 100 = 31\\).",
        "remediation": "The interest is only \\(6200 − 5000 = 1200\\), so one year gives \\(1200 ÷ 4 = 300\\), which is \\(6\\%\\)."
      },
      {
        "misconceptionId": "G7-UNITARY:d6-D",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Took the \\(4\\) from \"\\(4\\) years\" as the rate.",
        "remediation": "The rate comes from the yearly interest: \\(1200 ÷ 4 = 300\\) and \\(300 ÷ 5000 × 100 = 6\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Cats to dogs \\(5 : 6\\); dogs to birds \\(8 : 9\\). Cats to birds?",
    "options": [
      {
        "text": "\\(5 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 9\\). Took the first term of the first ratio and the last term of the second, without making the dogs' terms \\(6\\) and \\(8\\) equal, so the \\(5\\) and the \\(9\\) are not on the same scale.",
        "misconceptionId": "G7-RATIO:d7-A"
      },
      {
        "text": "\\(20 : 27\\)",
        "correct": true,
        "feedback": "Correct. Make the dogs' term the same in both: \\(6 × 4 = 24\\) and \\(8 × 3 = 24\\), so cats to dogs is \\(20 : 24\\) and dogs to birds is \\(24 : 27\\), and cats to birds is \\(20 : 27\\)."
      },
      {
        "text": "\\(13 : 15\\)",
        "correct": false,
        "feedback": "Chose \\(13 : 15\\). Added the matching terms (\\(5 + 8 = 13\\) and \\(6 + 9 = 15\\)), but ratios link by scaling to a common middle term, not by adding.",
        "misconceptionId": "G7-RATIO:d7-C"
      },
      {
        "text": "\\(20 : 24\\)",
        "correct": false,
        "feedback": "Chose \\(20 : 24\\). Scaled the first ratio by \\(4\\) (\\(5 × 4 = 20\\) and \\(6 × 4 = 24\\)) and stopped, writing cats to dogs; the birds term is still needed: \\(9 × 3 = 27\\).",
        "misconceptionId": "G7-RATIO:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers linking two ratios through the middle term; new at Stage 8.",
    "forward": "Level 4 D13 links a chain of ratios after a unit conversion.",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d7-A",
        "description": "Chose \\(5 : 9\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took the first term of the first ratio and the last term of the second, without making the dogs' terms \\(6\\) and \\(8\\) equal, so the \\(5\\) and the \\(9\\) are not on the same scale.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d7-C",
        "description": "Chose \\(13 : 15\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the matching terms (\\(5 + 8 = 13\\) and \\(6 + 9 = 15\\)), but ratios link by scaling to a common middle term, not by adding.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d7-D",
        "description": "Chose \\(20 : 24\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled the first ratio by \\(4\\) (\\(5 × 4 = 20\\) and \\(6 × 4 = 24\\)) and stopped, writing cats to dogs; the birds term is still needed: \\(9 × 3 = 27\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Order from least to greatest: \\(\\frac{3}{5}\\) of \\(70\\); \\(55\\%\\) of \\(80\\); \\(0.4\\) of \\(120\\).",
    "options": [
      {
        "text": "\\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\). Took \\(55\\%\\) as \\(0.5\\), so \\(80 × 0.5 = 40\\), which put it first. But \\(55\\%\\) is \\(55 ÷ 100\\), and \\(80 × 55 ÷ 100 = 44\\), which is above \\(70 ÷ 5 × 3 = 42\\).",
        "misconceptionId": "G7-PERCENT:d8-A"
      },
      {
        "text": "\\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\). Listed the quantities from greatest to least instead of least to greatest. The values are \\(42\\), \\(44\\) and \\(48\\), so the least comes first.",
        "misconceptionId": "G7-WRONGOP:d8-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\). Took \\(55\\%\\) as \\(5.5\\), so \\(80 × 5.5 = 440\\), which put it last. But \\(55\\%\\) is \\(55 ÷ 100\\), and \\(80 × 55 ÷ 100 = 44\\), which is below \\(120 × 0.4 = 48\\).",
        "misconceptionId": "G7-PERCENT:d8-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\) of \\(70\\); \\(55\\%\\) of \\(80\\); \\(0.4\\) of \\(120\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{5}\\) of \\(70\\) is \\(70 ÷ 5 × 3 = 42\\), \\(55\\%\\) of \\(80\\) is \\(80 × 55 ÷ 100 = 44\\), and \\(0.4\\) of \\(120\\) is \\(120 × 0.4 = 48\\), so the order is \\(42\\), \\(44\\), \\(48\\)."
      }
    ],
    "backward": "No Stage 7 source covers ordering a fraction, a percentage and a decimal of different quantities; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d8-A",
        "description": "Chose \\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(55\\%\\) as \\(0.5\\), so \\(80 × 0.5 = 40\\), which put it first.",
        "remediation": "But \\(55\\%\\) is \\(55 ÷ 100\\), and \\(80 × 55 ÷ 100 = 44\\), which is above \\(70 ÷ 5 × 3 = 42\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d8-B",
        "description": "Chose \\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\); \\(\\frac{3}{5}\\) of \\(70\\)",
        "rootCause": "Wrong Operation Substituted — Listed the quantities from greatest to least instead of least to greatest.",
        "remediation": "The values are \\(42\\), \\(44\\) and \\(48\\), so the least comes first."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-C",
        "description": "Chose \\(\\frac{3}{5}\\) of \\(70\\); \\(0.4\\) of \\(120\\); \\(55\\%\\) of \\(80\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(55\\%\\) as \\(5.5\\), so \\(80 × 5.5 = 440\\), which put it last.",
        "remediation": "But \\(55\\%\\) is \\(55 ÷ 100\\), and \\(80 × 55 ÷ 100 = 44\\), which is below \\(120 × 0.4 = 48\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Asha, Binu and Chitra share ₹ \\(112\\) in the ratio \\(3 : 4 : 7\\). Asha gives ₹ \\(6\\) to Binu. What does each now have, in that order?",
    "options": [
      {
        "text": "₹ \\(30\\); ₹ \\(26\\); ₹ \\(56\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\); ₹ \\(26\\); ₹ \\(56\\). Moved the ₹ \\(6\\) the wrong way, \\(24 + 6 = 30\\) for Asha and \\(32 − 6 = 26\\) for Binu; Asha is the one who gives, so Asha has \\(24 − 6 = 18\\) and Binu \\(32 + 6 = 38\\).",
        "misconceptionId": "G7-SHIFT10:d9-A"
      },
      {
        "text": "₹ \\(24\\); ₹ \\(32\\); ₹ \\(56\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\); ₹ \\(32\\); ₹ \\(56\\). Shared ₹ \\(112\\) correctly, \\(112 ÷ 14 = 8\\) and then \\(3 × 8 = 24\\), \\(4 × 8 = 32\\) and \\(7 × 8 = 56\\), but left out the ₹ \\(6\\) that moves; Asha then has \\(24 − 6 = 18\\) and Binu \\(32 + 6 = 38\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-B"
      },
      {
        "text": "₹ \\(18\\); ₹ \\(32\\); ₹ \\(62\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(18\\); ₹ \\(32\\); ₹ \\(62\\). Took ₹ \\(6\\) from Asha, \\(24 − 6 = 18\\), but added it to Chitra's share, \\(56 + 6 = 62\\); Binu is the one who receives it, so Binu has \\(32 + 6 = 38\\).",
        "misconceptionId": "G7-RATIOPARTS:d9-C"
      },
      {
        "text": "₹ \\(18\\); ₹ \\(38\\); ₹ \\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 + 7 = 14\\) parts, \\(112 ÷ 14 = 8\\) for one part, so the shares are \\(24\\), \\(32\\) and \\(56\\); Asha gives \\(6\\), \\(24 − 6 = 18\\), Binu gets \\(6\\), \\(32 + 6 = 38\\), and Chitra keeps \\(56\\)."
      }
    ],
    "backward": "No Stage 7 source covers sharing in a three-part ratio; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d9-A",
        "description": "Chose ₹ \\(30\\); ₹ \\(26\\); ₹ \\(56\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the ₹ \\(6\\) the wrong way, \\(24 + 6 = 30\\) for Asha and \\(32 − 6 = 26\\) for Binu; Asha is the one who gives, so Asha has \\(24 − 6 = 18\\) and Binu \\(32 + 6 = 38\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-B",
        "description": "Chose ₹ \\(24\\); ₹ \\(32\\); ₹ \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared ₹ \\(112\\) correctly, \\(112 ÷ 14 = 8\\) and then \\(3 × 8 = 24\\), \\(4 × 8 = 32\\) and \\(7 × 8 = 56\\), but left out the ₹ \\(6\\) that moves; Asha then has \\(24 − 6 = 18\\) and Binu \\(32 + 6 = 38\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d9-C",
        "description": "Chose ₹ \\(18\\); ₹ \\(32\\); ₹ \\(62\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took ₹ \\(6\\) from Asha, \\(24 − 6 = 18\\), but added it to Chitra's share, \\(56 + 6 = 62\\); Binu is the one who receives it, so Binu has \\(32 + 6 = 38\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A price rises \\(20\\%\\), falls \\(5\\%\\), then rises \\(50\\%\\). Find the single multiplier.",
    "options": [
      {
        "text": "\\(1.65\\)",
        "correct": false,
        "feedback": "Chose \\(1.65\\). Added the percentages, \\(20 − 5 + 50 = 65\\), so \\(1.65\\); but each change applies to the new price, so the multipliers multiply: \\(1.2 × 0.95 × 1.5 = 1.71\\).",
        "misconceptionId": "G7-PERCENT:d10-A"
      },
      {
        "text": "\\(1.80\\)",
        "correct": false,
        "feedback": "Chose \\(1.80\\). Left out the fall: \\(1.2 × 1.5 = 1.8\\). The \\(5\\%\\) fall is a multiplier of \\(0.95\\), so \\(1.2 × 0.95 × 1.5 = 1.71\\).",
        "misconceptionId": "G7-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(1.71\\)",
        "correct": true,
        "feedback": "Correct. The rise is × \\(1.2\\), the fall is × \\(0.95\\) and the last rise is × \\(1.5\\), so \\(1.2 × 0.95 = 1.14\\) and \\(1.14 × 1.5 = 1.71\\)."
      },
      {
        "text": "\\(1.64\\)",
        "correct": false,
        "feedback": "Chose \\(1.64\\). Found \\(1.2 × 0.95 = 1.14\\) and then added \\(0.5\\) for the last rise: \\(1.14 + 0.5 = 1.64\\). The last rise multiplies by \\(1.5\\), so \\(1.14 × 1.5 = 1.71\\).",
        "misconceptionId": "G7-WRONGOP:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers the multiplier for a percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d10-A",
        "description": "Chose \\(1.65\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the percentages, \\(20 − 5 + 50 = 65\\), so \\(1.65\\); but each change applies to the new price, so the multipliers multiply: \\(1.2 × 0.95 × 1.5 = 1.71\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d10-B",
        "description": "Chose \\(1.80\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the fall: \\(1.2 × 1.5 = 1.8\\).",
        "remediation": "The \\(5\\%\\) fall is a multiplier of \\(0.95\\), so \\(1.2 × 0.95 × 1.5 = 1.71\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-D",
        "description": "Chose \\(1.64\\)",
        "rootCause": "Wrong Operation Substituted — Found \\(1.2 × 0.95 = 1.14\\) and then added \\(0.5\\) for the last rise: \\(1.14 + 0.5 = 1.64\\).",
        "remediation": "The last rise multiplies by \\(1.5\\), so \\(1.14 × 1.5 = 1.71\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Pens \\(3\\); \\(5\\); \\(8\\) cost ₹ \\(45\\); ₹ \\(75\\); ₹ \\(130\\). In direct proportion, and why?",
    "options": [
      {
        "text": "No, because \\(8\\) pens at ₹ \\(15\\) each cost ₹ \\(120\\), not ₹ \\(130\\)",
        "correct": true,
        "feedback": "Correct. \\(45 ÷ 3 = 15\\) and \\(75 ÷ 5 = 15\\), but \\(8\\) pens at ₹ \\(15\\) each cost \\(8 × 15 = 120\\), not ₹ \\(130\\)."
      },
      {
        "text": "Yes, because the cost rises as the pens rise",
        "correct": false,
        "feedback": "Chose Yes, because the cost rises as the pens rise. Checked only that \\(45\\), \\(75\\) and \\(130\\) grow when \\(3\\), \\(5\\) and \\(8\\) grow. Growing together is not enough; the cost per pen must stay fixed, and \\(45 ÷ 3 = 15\\) while \\(130 ÷ 8 = 16.25\\).",
        "misconceptionId": "G7-INCOMPLETE:d11-B"
      },
      {
        "text": "Yes, because the cost per pen is close to ₹ \\(15\\) each time",
        "correct": false,
        "feedback": "Chose Yes, because the cost per pen is close to ₹ \\(15\\) each time. Divided \\(130 ÷ 8 = 16.25\\) and rounded it to \\(15\\) to match the first two rows. Direct proportion needs exactly the same cost per pen, and \\(16.25\\) is not \\(15\\).",
        "misconceptionId": "G7-RATIO:d11-C"
      },
      {
        "text": "No, because the cost should drop as the pens rise",
        "correct": false,
        "feedback": "Chose No, because the cost should drop as the pens rise. Read direct proportion as one quantity falling while the other rises. In direct proportion both rise together at a fixed rate, ₹ \\(15\\) for each pen here, and the \\(8\\)-pen row breaks it: \\(8 × 15 = 120\\).",
        "misconceptionId": "G7-RATIO:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers the link between ratio and direct proportion; new at Stage 8.",
    "forward": "Level 4 D5 asks which list of costs is in direct proportion.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d11-B",
        "description": "Chose Yes, because the cost rises as the pens rise",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that \\(45\\), \\(75\\) and \\(130\\) grow when \\(3\\), \\(5\\) and \\(8\\) grow.",
        "remediation": "Growing together is not enough; the cost per pen must stay fixed, and \\(45 ÷ 3 = 15\\) while \\(130 ÷ 8 = 16.25\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d11-C",
        "description": "Chose Yes, because the cost per pen is close to ₹ \\(15\\) each time",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(130 ÷ 8 = 16.25\\) and rounded it to \\(15\\) to match the first two rows.",
        "remediation": "Direct proportion needs exactly the same cost per pen, and \\(16.25\\) is not \\(15\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d11-D",
        "description": "Chose No, because the cost should drop as the pens rise",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Read direct proportion as one quantity falling while the other rises.",
        "remediation": "In direct proportion both rise together at a fixed rate, ₹ \\(15\\) for each pen here, and the \\(8\\)-pen row breaks it: \\(8 × 15 = 120\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A bag marked ₹ \\(2400\\), sold at \\(15\\%\\) off, gives \\(20\\%\\) profit. Find the cost.",
    "options": [
      {
        "text": "₹ \\(1632\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1632\\). Took \\(20\\%\\) off the selling price: \\(2040 × 20 ÷ 100 = 408\\) and \\(2040 − 408 = 1632\\). The profit is \\(20\\%\\) of the cost, so the cost is \\(2040 ÷ 1.2 = 1700\\).",
        "misconceptionId": "G7-PERCENT:d12-A"
      },
      {
        "text": "₹ \\(1700\\)",
        "correct": true,
        "feedback": "Correct. The discount is \\(2400 × 15 ÷ 100 = 360\\), so the selling price is \\(2400 − 360 = 2040\\). The profit is \\(20\\%\\) of the cost, so \\(2040 ÷ 1.2 = 1700\\). Check: \\(1700 × 1.2 = 2040\\)."
      },
      {
        "text": "₹ \\(2000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2000\\). Left out the discount and divided the marked price: \\(2400 ÷ 1.2 = 2000\\). The bag sold at \\(2400 − 2400 × 15 ÷ 100 = 2040\\), so the cost is \\(2040 ÷ 1.2 = 1700\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-C"
      },
      {
        "text": "₹ \\(2448\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2448\\). Added \\(20\\%\\) to the selling price: \\(2040 × 120 ÷ 100 = 2448\\). The selling price already includes the profit, so the cost is \\(2040 ÷ 1.2 = 1700\\).",
        "misconceptionId": "G7-PERCENT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d12-A",
        "description": "Chose ₹ \\(1632\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off the selling price: \\(2040 × 20 ÷ 100 = 408\\) and \\(2040 − 408 = 1632\\).",
        "remediation": "The profit is \\(20\\%\\) of the cost, so the cost is \\(2040 ÷ 1.2 = 1700\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-C",
        "description": "Chose ₹ \\(2000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the discount and divided the marked price: \\(2400 ÷ 1.2 = 2000\\).",
        "remediation": "The bag sold at \\(2400 − 2400 × 15 ÷ 100 = 2040\\), so the cost is \\(2040 ÷ 1.2 = 1700\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d12-D",
        "description": "Chose ₹ \\(2448\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\%\\) to the selling price: \\(2040 × 120 ÷ 100 = 2448\\).",
        "remediation": "The selling price already includes the profit, so the cost is \\(2040 ÷ 1.2 = 1700\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Which step is first wrong for the ratio of \\(2\\) kg to \\(800\\) g? Step 1: Write \\(2\\) kg as \\(2000\\) g. Step 2: \\(2000 : 800 = 20 : 8\\). Step 3: \\(20 : 8 = 4 : 1\\).",
    "options": [
      {
        "text": "Step 1: Write \\(2\\) kg as \\(2000\\) g",
        "correct": false,
        "feedback": "Chose Step 1: Write \\(2\\) kg as \\(2000\\) g. Took \\(1\\) kg as \\(100\\) g and expected \\(200\\) g; but \\(1\\) kg = \\(1000\\) g, and \\(2 × 1000 = 2000\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 2: \\(2000 : 800 = 20 : 8\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(2000 : 800 = 20 : 8\\). Expected the terms to be divided by different numbers because \\(2000\\) and \\(800\\) differ in size; but \\(2000 ÷ 100 = 20\\) and \\(800 ÷ 100 = 8\\), so the same divisor was used and Step 2 is right.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 3: \\(20 : 8 = 4 : 1\\)",
        "correct": true,
        "feedback": "Correct. Step 3 divides \\(20\\) by \\(5\\) but \\(8\\) by \\(8\\) (\\(20 ÷ 5 = 4\\) and \\(8 ÷ 8 = 1\\)), so the terms are not divided alike; dividing both by \\(4\\) gives \\(20 ÷ 4 = 5\\) and \\(8 ÷ 4 = 2\\), so the ratio is \\(5 : 2\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked that \\(20 ÷ 5 = 4\\) and stopped, without testing the second term; \\(8 ÷ 5 = 1.6\\), not \\(1\\), so Step 3 is wrong.",
        "misconceptionId": "G7-STEP:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the first wrong step in a unit conversion; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 1: Write \\(2\\) kg as \\(2000\\) g",
        "rootCause": "Error Location Misidentified — Took \\(1\\) kg as \\(100\\) g and expected \\(200\\) g; but \\(1\\) kg = \\(1000\\) g, and \\(2 × 1000 = 2000\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 2: \\(2000 : 800 = 20 : 8\\)",
        "rootCause": "Error Location Misidentified — Expected the terms to be divided by different numbers because \\(2000\\) and \\(800\\) differ in size; but \\(2000 ÷ 100 = 20\\) and \\(800 ÷ 100 = 8\\), so the same divisor was used and Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked that \\(20 ÷ 5 = 4\\) and stopped, without testing the second term; \\(8 ÷ 5 = 1.6\\), not \\(1\\), so Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Sugar is \\(35\\%\\) of \\(800\\) g. What percentage of \\(2\\) kg is the sugar?",
    "options": [
      {
        "text": "\\(140\\%\\)",
        "correct": false,
        "feedback": "Chose \\(140\\%\\). Found \\(35\\%\\) of \\(800\\) \\(g = 280\\) g, then divided by \\(2\\) without changing kg to g, \\(280 ÷ 2 = 140\\). In grams \\(2\\) kg = \\(2000\\) g, and \\(280 ÷ 2000 = 0.14\\).",
        "misconceptionId": "G7-PERCENT:d14-A"
      },
      {
        "text": "\\(14\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(35\\%\\) of \\(800 = 280\\) g, \\(2\\) kg = \\(2000\\) g, and \\(280 ÷ 2000 = 0.14\\), so \\(14\\%\\)."
      },
      {
        "text": "\\(86\\%\\)",
        "correct": false,
        "feedback": "Chose \\(86\\%\\). Found the part of the \\(2\\) kg that is not sugar, \\(2000 − 280 = 1720\\) g, and \\(1720 ÷ 2000 = 0.86\\). The sugar itself is \\(280\\) g, and \\(280 ÷ 2000 = 0.14\\).",
        "misconceptionId": "G7-RATIOPARTS:d14-C"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Compared the \\(800\\) g itself with \\(2000\\) g, \\(800 ÷ 2000 = 0.4\\), and skipped the \\(35\\%\\). The sugar is \\(35\\%\\) of \\(800 = 280\\) g, and \\(280 ÷ 2000 = 0.14\\).",
        "misconceptionId": "G7-PERCENT:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers a percentage of a quantity that needs a unit change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d14-A",
        "description": "Chose \\(140\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(35\\%\\) of \\(800\\) \\(g = 280\\) g, then divided by \\(2\\) without changing kg to g, \\(280 ÷ 2 = 140\\).",
        "remediation": "In grams \\(2\\) kg = \\(2000\\) g, and \\(280 ÷ 2000 = 0.14\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d14-C",
        "description": "Chose \\(86\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the part of the \\(2\\) kg that is not sugar, \\(2000 − 280 = 1720\\) g, and \\(1720 ÷ 2000 = 0.86\\).",
        "remediation": "The sugar itself is \\(280\\) g, and \\(280 ÷ 2000 = 0.14\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d14-D",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the \\(800\\) g itself with \\(2000\\) g, \\(800 ÷ 2000 = 0.4\\), and skipped the \\(35\\%\\).",
        "remediation": "The sugar is \\(35\\%\\) of \\(800 = 280\\) g, and \\(280 ÷ 2000 = 0.14\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Shares \\(2 : 5 : 6\\); the largest exceeds the smallest by \\(12\\). Find the total.",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": true,
        "feedback": "Correct. \\(6 − 2 = 4\\) parts make \\(12\\), so one part is \\(12 ÷ 4 = 3\\), and the \\(2 + 5 + 6 = 13\\) parts total \\(13 × 3 = 39\\)."
      },
      {
        "text": "\\(156\\)",
        "correct": false,
        "feedback": "Chose \\(156\\). Treated the difference \\(12\\) as the worth of one part and took all \\(13\\) parts of it, \\(12 × 13 = 156\\); the \\(12\\) is really \\(4\\) parts, so one part is \\(12 ÷ 4 = 3\\) and the total is \\(13 × 3 = 39\\).",
        "misconceptionId": "G7-RATIOPARTS:d15-B"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Took the gap between the middle and smallest terms, \\(5 − 2 = 3\\), so one part came out \\(12 ÷ 3 = 4\\) and the total \\(13 × 4 = 52\\); the largest and smallest differ by \\(6 − 2 = 4\\) parts, so one part is \\(3\\).",
        "misconceptionId": "G7-RATIOPARTS:d15-C"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied the difference \\(12\\) by the \\(3\\) terms, \\(12 × 3 = 36\\), as if each term were worth \\(12\\); \\(4\\) parts make \\(12\\), so one part is \\(12 ÷ 4 = 3\\) and the \\(13\\) parts total \\(13 × 3 = 39\\).",
        "misconceptionId": "G7-RATIOPARTS:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers finding a share from the difference of two shares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:d15-B",
        "description": "Chose \\(156\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Treated the difference \\(12\\) as the worth of one part and took all \\(13\\) parts of it, \\(12 × 13 = 156\\); the \\(12\\) is really \\(4\\) parts, so one part is \\(12 ÷ 4 = 3\\) and the total is \\(13 × 3 = 39\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d15-C",
        "description": "Chose \\(52\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the gap between the middle and smallest terms, \\(5 − 2 = 3\\), so one part came out \\(12 ÷ 3 = 4\\) and the total \\(13 × 4 = 52\\); the largest and smallest differ by \\(6 − 2 = 4\\) parts, so one part is \\(3\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d15-D",
        "description": "Chose \\(36\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the difference \\(12\\) by the \\(3\\) terms, \\(12 × 3 = 36\\), as if each term were worth \\(12\\); \\(4\\) parts make \\(12\\), so one part is \\(12 ÷ 4 = 3\\) and the \\(13\\) parts total \\(13 × 3 = 39\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A price rises by \\(20\\%\\), then falls by \\(25\\%\\) to ₹ \\(630\\). Find the original.",
    "options": [
      {
        "text": "₹ \\(525\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(525\\). Divided \\(630\\) by \\(1.2\\), undoing only the rise: \\(630 ÷ 1.2 = 525\\). The fall must be undone as well, so divide by \\(1.2 × 0.75 = 0.9\\): \\(630 ÷ 0.9 = 700\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "₹ \\(567\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(567\\). Multiplied \\(630\\) by \\(0.9\\), running both changes forward instead of working back: \\(630 × 0.9 = 567\\). Working back divides: \\(630 ÷ 0.9 = 700\\).",
        "misconceptionId": "G7-WRONGOP:d16-B"
      },
      {
        "text": "₹ \\(840\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(840\\). Divided \\(630\\) by \\(0.75\\), undoing only the fall: \\(630 ÷ 0.75 = 840\\). The rise must be undone too: \\(630 ÷ 0.9 = 700\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-C"
      },
      {
        "text": "₹ \\(700\\)",
        "correct": true,
        "feedback": "Correct. The two changes multiply to \\(1.2 × 0.75 = 0.9\\), so the original is \\(630 ÷ 0.9 = 700\\). Check: \\(700 × 1.2 = 840\\) and \\(840 × 0.75 = 630\\)."
      }
    ],
    "backward": "No Stage 7 source covers a reverse percentage; new at Stage 8.",
    "forward": "Level 4 D20 works back from two changed prices.",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose ₹ \\(525\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(630\\) by \\(1.2\\), undoing only the rise: \\(630 ÷ 1.2 = 525\\).",
        "remediation": "The fall must be undone as well, so divide by \\(1.2 × 0.75 = 0.9\\): \\(630 ÷ 0.9 = 700\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d16-B",
        "description": "Chose ₹ \\(567\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(630\\) by \\(0.9\\), running both changes forward instead of working back: \\(630 × 0.9 = 567\\).",
        "remediation": "Working back divides: \\(630 ÷ 0.9 = 700\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-C",
        "description": "Chose ₹ \\(840\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(630\\) by \\(0.75\\), undoing only the fall: \\(630 ÷ 0.75 = 840\\).",
        "remediation": "The rise must be undone too: \\(630 ÷ 0.9 = 700\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Pens: \\(5\\) for ₹ \\(70\\) or \\(8\\) for ₹ \\(104\\). Cost of \\(10\\) at the better price?",
    "options": [
      {
        "text": "₹ \\(130\\)",
        "correct": true,
        "feedback": "Correct. \\(70 ÷ 5 = 14\\) and \\(104 ÷ 8 = 13\\) per pen, so \\(8\\) for ₹ \\(104\\) is cheaper; \\(10\\) pens cost \\(13 × 10 = 130\\)."
      },
      {
        "text": "₹ \\(1040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1040\\). Multiplied \\(104 × 10 = 1040\\) and did not divide by the \\(8\\) pens that ₹ \\(104\\) buys. Dividing first, \\(104 ÷ 8 = 13\\), and \\(13 × 10 = 130\\).",
        "misconceptionId": "G7-OTHER:d17-B"
      },
      {
        "text": "₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(140\\). Compared the pack prices \\(70\\) and \\(104\\) and took the pack costing less, then priced \\(10\\) pens at its ₹ \\(14\\) each, \\(14 × 10 = 140\\). Per pen, \\(104 ÷ 8 = 13\\) is less than \\(70 ÷ 5 = 14\\), so \\(10\\) pens cost \\(13 × 10 = 130\\).",
        "misconceptionId": "G7-COMPARE:d17-C"
      },
      {
        "text": "₹ \\(106\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(106\\). Added the \\(2\\) extra pens to \\(104\\), \\(104 + 2 = 106\\), treating each extra pen as ₹ \\(1\\). At ₹ \\(13\\) a pen the \\(2\\) extra cost \\(2 × 13 = 26\\), and \\(104 + 26 = 130\\).",
        "misconceptionId": "G7-OTHER:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing the better buy by unit price; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d17-B",
        "description": "Chose ₹ \\(1040\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(104 × 10 = 1040\\) and did not divide by the \\(8\\) pens that ₹ \\(104\\) buys.",
        "remediation": "Dividing first, \\(104 ÷ 8 = 13\\), and \\(13 × 10 = 130\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d17-C",
        "description": "Chose ₹ \\(140\\)",
        "rootCause": "Values Not Actually Compared — Compared the pack prices \\(70\\) and \\(104\\) and took the pack costing less, then priced \\(10\\) pens at its ₹ \\(14\\) each, \\(14 × 10 = 140\\).",
        "remediation": "Per pen, \\(104 ÷ 8 = 13\\) is less than \\(70 ÷ 5 = 14\\), so \\(10\\) pens cost \\(13 × 10 = 130\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d17-D",
        "description": "Chose ₹ \\(106\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the \\(2\\) extra pens to \\(104\\), \\(104 + 2 = 106\\), treating each extra pen as ₹ \\(1\\).",
        "remediation": "At ₹ \\(13\\) a pen the \\(2\\) extra cost \\(2 × 13 = 26\\), and \\(104 + 26 = 130\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Cost ₹ \\(1600\\), sold ₹ \\(2000\\). Which step is first wrong? Step 1: Profit = \\(2000 − 1600 = 400\\). Step 2: Profit percentage = \\(400 ÷ 2000 × 100\\). Step 3: = \\(20\\%\\).",
    "options": [
      {
        "text": "Step 3: = \\(20\\%\\)",
        "correct": false,
        "feedback": "Chose Step 3: = \\(20\\%\\). Blamed the last line because it gives the answer, but \\(400 ÷ 2000 × 100 = 20\\) is correct for what Step 2 wrote. The error is earlier: the percentage is taken of the cost price \\(1600\\), since \\(400 ÷ 1600 × 100 = 25\\).",
        "misconceptionId": "G7-STEP:d18-A"
      },
      {
        "text": "Step 1: Profit = \\(2000 − 1600 = 400\\)",
        "correct": false,
        "feedback": "Chose Step 1: Profit = \\(2000 − 1600 = 400\\). Doubted the subtraction without redoing it: \\(2000 − 1600 = 400\\) is right. The first wrong step is the next one, which divides by \\(2000\\) and not by the cost \\(1600\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-B"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line without asking what the percentage is taken of. Step 2 divides by the selling price \\(2000\\), but the cost price is the base: \\(400 ÷ 1600 × 100 = 25\\), not \\(20\\).",
        "misconceptionId": "G7-PERCENT:d18-C"
      },
      {
        "text": "Step 2: Profit percentage = \\(400 ÷ 2000 × 100\\)",
        "correct": true,
        "feedback": "Correct. Profit percentage is found on the cost price, so Step 2 should divide by \\(1600\\): \\(400 ÷ 1600 × 100 = 25\\). Dividing by the selling price \\(2000\\) gives \\(20\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d18-A",
        "description": "Chose Step 3: = \\(20\\%\\)",
        "rootCause": "Error Location Misidentified — Blamed the last line because it gives the answer, but \\(400 ÷ 2000 × 100 = 20\\) is correct for what Step 2 wrote.",
        "remediation": "The error is earlier: the percentage is taken of the cost price \\(1600\\), since \\(400 ÷ 1600 × 100 = 25\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d18-B",
        "description": "Chose Step 1: Profit = \\(2000 − 1600 = 400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Doubted the subtraction without redoing it: \\(2000 − 1600 = 400\\) is right.",
        "remediation": "The first wrong step is the next one, which divides by \\(2000\\) and not by the cost \\(1600\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d18-C",
        "description": "Chose No step is wrong",
        "rootCause": "Percentage Read as a Plain Number — Accepted every line without asking what the percentage is taken of.",
        "remediation": "Step 2 divides by the selling price \\(2000\\), but the cost price is the base: \\(400 ÷ 1600 × 100 = 25\\), not \\(20\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Boys to girls \\(3 : 4\\); girls to adults \\(2 : 1\\). What fraction are adults?",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Joined the ratios as \\(3 : 4 : 1\\) without scaling the girls' term, so the total was \\(3 + 4 + 1 = 8\\) and adults were \\(\\frac{1}{8}\\); but girls are \\(4\\) in one ratio and \\(2\\) in the other, so \\(2 : 1\\) must become \\(4 : 2\\).",
        "misconceptionId": "G7-RATIO:d19-A"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. Girls are \\(4\\) in the first ratio and \\(2\\) in the second, so scale \\(2 : 1\\) to \\(4 : 2\\). Then boys : girls : adults = \\(3 : 4 : 2\\), which is \\(3 + 4 + 2 = 9\\) parts, so adults are \\(\\frac{2}{9}\\)."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Used only girls to adults, \\(2 : 1\\), so adults were \\(1\\) of \\(2 + 1 = 3\\) parts, and ignored the boys; the whole group has \\(3 + 4 + 2 = 9\\) parts.",
        "misconceptionId": "G7-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Found the girls' share, \\(4\\) of the \\(3 + 4 + 2 = 9\\) parts, instead of the adults' share; adults are \\(2\\) of the \\(9\\) parts.",
        "misconceptionId": "G7-WRONGOP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers a share of the whole from a chain of ratios; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d19-A",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Joined the ratios as \\(3 : 4 : 1\\) without scaling the girls' term, so the total was \\(3 + 4 + 1 = 8\\) and adults were \\(\\frac{1}{8}\\); but girls are \\(4\\) in one ratio and \\(2\\) in the other, so \\(2 : 1\\) must become \\(4 : 2\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d19-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only girls to adults, \\(2 : 1\\), so adults were \\(1\\) of \\(2 + 1 = 3\\) parts, and ignored the boys; the whole group has \\(3 + 4 + 2 = 9\\) parts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGOP:d19-D",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Found the girls' share, \\(4\\) of the \\(3 + 4 + 2 = 9\\) parts, instead of the adults' share; adults are \\(2\\) of the \\(9\\) parts.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Which step is first wrong? \\(36\\%\\) of ☐ is \\(144\\). Step 1: \\(36\\) parts of every \\(100\\) make \\(144\\). Step 2: \\(1\\%\\) is \\(144 ÷ 36 = 4\\). Step 3: \\(100\\%\\) is \\(4 × 36 = 144\\). Step 4: So the number is \\(144\\).",
    "options": [
      {
        "text": "Step 1: \\(36\\) parts of every \\(100\\) make \\(144\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(36\\) parts of every \\(100\\) make \\(144\\). Doubted the setup. But \\(36\\%\\) of the number is \\(144\\) does mean \\(36\\) parts of every \\(100\\) make \\(144\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d20-A"
      },
      {
        "text": "Step 2: \\(1\\%\\) is \\(144 ÷ 36 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(1\\%\\) is \\(144 ÷ 36 = 4\\). Re-did \\(144 ÷ 36\\) and doubted it. But \\(36 × 4 = 144\\), so \\(1\\%\\) is \\(4\\) and Step 2 is right.",
        "misconceptionId": "G7-STEP:d20-B"
      },
      {
        "text": "Step 3: \\(100\\%\\) is \\(4 × 36 = 144\\)",
        "correct": true,
        "feedback": "Correct. \\(100\\%\\) needs \\(100\\) parts of \\(4\\), not \\(36\\) parts: \\(4 × 100 = 400\\), so Step 3 is wrong and the number is \\(400\\)."
      },
      {
        "text": "Step 4: So the number is \\(144\\)",
        "correct": false,
        "feedback": "Chose Step 4: So the number is \\(144\\). Blamed the answer because it repeats the \\(144\\) from the question. Step 4 only copies Step 3; the slip is earlier, where \\(4\\) was multiplied by \\(36\\).",
        "misconceptionId": "G7-STEP:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the whole from a percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d20-A",
        "description": "Chose Step 1: \\(36\\) parts of every \\(100\\) make \\(144\\)",
        "rootCause": "Error Location Misidentified — Doubted the setup.",
        "remediation": "But \\(36\\%\\) of the number is \\(144\\) does mean \\(36\\) parts of every \\(100\\) make \\(144\\), so Step 1 is right."
      },
      {
        "misconceptionId": "G7-STEP:d20-B",
        "description": "Chose Step 2: \\(1\\%\\) is \\(144 ÷ 36 = 4\\)",
        "rootCause": "Error Location Misidentified — Re-did \\(144 ÷ 36\\) and doubted it.",
        "remediation": "But \\(36 × 4 = 144\\), so \\(1\\%\\) is \\(4\\) and Step 2 is right."
      },
      {
        "misconceptionId": "G7-STEP:d20-D",
        "description": "Chose Step 4: So the number is \\(144\\)",
        "rootCause": "Error Location Misidentified — Blamed the answer because it repeats the \\(144\\) from the question.",
        "remediation": "Step 4 only copies Step 3; the slip is earlier, where \\(4\\) was multiplied by \\(36\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Share \\(126\\) in \\(2 : 3 : 4\\) among A, B, C. Which step is first wrong? Step 1: \\(2 + 3 + 4 = 9\\) parts in all. Step 2: \\(126 ÷ 9 = 14\\) for one part. Step 3: A gets \\(4 × 14 = 56\\). Step 4: So A's share is \\(56\\).",
    "options": [
      {
        "text": "Step 1: \\(2 + 3 + 4 = 9\\) parts in all",
        "correct": false,
        "feedback": "Chose Step 1: \\(2 + 3 + 4 = 9\\) parts in all. Re-added the terms and doubted the count of parts; \\(2 + 3 + 4 = 9\\), so Step 1 is right and the slip comes later.",
        "misconceptionId": "G7-STEP:d21-A"
      },
      {
        "text": "Step 3: A gets \\(4 × 14 = 56\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right: \\(9\\) parts and \\(126 ÷ 9 = 14\\). Step 3 gives A the term \\(4\\), but A's term is \\(2\\), so A gets \\(2 × 14 = 28\\), not \\(4 × 14 = 56\\)."
      },
      {
        "text": "Step 2: \\(126 ÷ 9 = 14\\) for one part",
        "correct": false,
        "feedback": "Chose Step 2: \\(126 ÷ 9 = 14\\) for one part. Re-did the division and doubted it; \\(9 × 14 = 126\\), so \\(126 ÷ 9 = 14\\) is right and the slip comes later.",
        "misconceptionId": "G7-ARITH:d21-C"
      },
      {
        "text": "Step 4: So A's share is \\(56\\)",
        "correct": false,
        "feedback": "Chose Step 4: So A's share is \\(56\\). Blamed the conclusion; Step 4 only repeats the amount from Step 3, \\(4 × 14 = 56\\), and the wrong term \\(4\\) came in at Step 3.",
        "misconceptionId": "G7-STEP:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers spotting the first wrong step in sharing; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d21-A",
        "description": "Chose Step 1: \\(2 + 3 + 4 = 9\\) parts in all",
        "rootCause": "Error Location Misidentified — Re-added the terms and doubted the count of parts; \\(2 + 3 + 4 = 9\\), so Step 1 is right and the slip comes later.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-ARITH:d21-C",
        "description": "Chose Step 2: \\(126 ÷ 9 = 14\\) for one part",
        "rootCause": "Computation Error — Re-did the division and doubted it; \\(9 × 14 = 126\\), so \\(126 ÷ 9 = 14\\) is right and the slip comes later.",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      },
      {
        "misconceptionId": "G7-STEP:d21-D",
        "description": "Chose Step 4: So A's share is \\(56\\)",
        "rootCause": "Error Location Misidentified — Blamed the conclusion; Step 4 only repeats the amount from Step 3, \\(4 × 14 = 56\\), and the wrong term \\(4\\) came in at Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Which step is first wrong? Percentage change from \\(560\\) to \\(700\\): Step 1: \\(700 − 560 = 140\\). Step 2: \\(140 ÷ 700 = 0.2\\). Step 3: \\(0.2 × 100 = 20\\). Step 4: So the price rose by \\(20\\%\\).",
    "options": [
      {
        "text": "Step 2: \\(140 ÷ 700 = 0.2\\)",
        "correct": true,
        "feedback": "Correct. Step 1 is right: \\(700 − 560 = 140\\). Step 2 divides by the new price \\(700\\), but the change is compared with the original \\(560\\): \\(140 ÷ 560 = 0.25\\). So Step 2 is the first wrong step, and the change is \\(25\\%\\), not \\(20\\%\\)."
      },
      {
        "text": "Step 3: \\(0.2 × 100 = 20\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(0.2 × 100 = 20\\). Re-did the multiplication and doubted turning a decimal into a percentage. Multiplying by \\(100\\) is the right move: \\(0.2 × 100 = 20\\), so Step 3 follows from Step 2 and the slip is earlier.",
        "misconceptionId": "G7-PERCENT:d22-B"
      },
      {
        "text": "Step 1: \\(700 − 560 = 140\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(700 − 560 = 140\\). Re-did the subtraction the other way, \\(560 − 700 = −140\\), and blamed the sign. The rise is the new value minus the old, \\(700 − 560 = 140\\), so Step 1 is right and the slip comes later.",
        "misconceptionId": "G7-DECCOMPARE:d22-C"
      },
      {
        "text": "Step 4: So the price rose by \\(20\\%\\)",
        "correct": false,
        "feedback": "Chose Step 4: So the price rose by \\(20\\%\\). Compared the last line with the \\(25\\%\\) that the right working gives, \\(140 ÷ 560 = 0.25\\), and blamed it. Step 4 correctly reports the \\(20\\) from Step 3; the wrong divisor came in Step 2.",
        "misconceptionId": "G7-PERCENT:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers checking a percentage change step by step; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d22-B",
        "description": "Chose Step 3: \\(0.2 × 100 = 20\\)",
        "rootCause": "Percentage Read as a Plain Number — Re-did the multiplication and doubted turning a decimal into a percentage.",
        "remediation": "Multiplying by \\(100\\) is the right move: \\(0.2 × 100 = 20\\), so Step 3 follows from Step 2 and the slip is earlier."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:d22-C",
        "description": "Chose Step 1: \\(700 − 560 = 140\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Re-did the subtraction the other way, \\(560 − 700 = −140\\), and blamed the sign.",
        "remediation": "The rise is the new value minus the old, \\(700 − 560 = 140\\), so Step 1 is right and the slip comes later."
      },
      {
        "misconceptionId": "G7-PERCENT:d22-D",
        "description": "Chose Step 4: So the price rose by \\(20\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the last line with the \\(25\\%\\) that the right working gives, \\(140 ÷ 560 = 0.25\\), and blamed it.",
        "remediation": "Step 4 correctly reports the \\(20\\) from Step 3; the wrong divisor came in Step 2."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A road is \\(3.4\\) km long. Its length on a \\(1 : 2000\\) map, in cm?",
    "options": [
      {
        "text": "\\(17\\) cm",
        "correct": false,
        "feedback": "Chose \\(17\\) cm. Changed \\(3.4\\) km to \\(340\\) m by taking \\(1\\) km as \\(100\\) m, then \\(340 ÷ 20 = 17\\). One km is \\(1000\\) m, so \\(3.4\\) km = \\(3400\\) m and \\(3400 ÷ 20 = 170\\).",
        "misconceptionId": "G7-UNITARY:d23-A"
      },
      {
        "text": "\\(152\\) cm",
        "correct": false,
        "feedback": "Chose \\(152\\) cm. Wrote \\(3.4\\) km as \\(3\\) km \\(40\\) \\(m = 3040\\) m, then \\(3040 ÷ 20 = 152\\). The \\(0.4\\) of a km is \\(400\\) m, so \\(3.4\\) km = \\(3400\\) m and \\(3400 ÷ 20 = 170\\).",
        "misconceptionId": "G7-UNITARY:d23-B"
      },
      {
        "text": "\\(170\\) cm",
        "correct": true,
        "feedback": "Correct. \\(1 : 2000\\) means \\(1\\) cm stands for \\(2000\\) cm = \\(20\\) m. The road is \\(3.4\\) km = \\(3400\\) m, so \\(3400 ÷ 20 = 170\\) cm."
      },
      {
        "text": "\\(1.7\\) cm",
        "correct": false,
        "feedback": "Chose \\(1.7\\) cm. Read \\(1 : 2000\\) as \\(1\\) cm for \\(2000\\) m, so \\(3400 ÷ 2000 = 1.7\\). The scale is \\(2000\\) cm for \\(1\\) cm, which is \\(20\\) m, so \\(3400 ÷ 20 = 170\\) cm.",
        "misconceptionId": "G7-UNITCONV:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a map scale that needs two unit changes; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITARY:d23-A",
        "description": "Chose \\(17\\) cm",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Changed \\(3.4\\) km to \\(340\\) m by taking \\(1\\) km as \\(100\\) m, then \\(340 ÷ 20 = 17\\).",
        "remediation": "One km is \\(1000\\) m, so \\(3.4\\) km = \\(3400\\) m and \\(3400 ÷ 20 = 170\\)."
      },
      {
        "misconceptionId": "G7-UNITARY:d23-B",
        "description": "Chose \\(152\\) cm",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Wrote \\(3.4\\) km as \\(3\\) km \\(40\\) \\(m = 3040\\) m, then \\(3040 ÷ 20 = 152\\).",
        "remediation": "The \\(0.4\\) of a km is \\(400\\) m, so \\(3.4\\) km = \\(3400\\) m and \\(3400 ÷ 20 = 170\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:d23-D",
        "description": "Chose \\(1.7\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Read \\(1 : 2000\\) as \\(1\\) cm for \\(2000\\) m, so \\(3400 ÷ 2000 = 1.7\\).",
        "remediation": "The scale is \\(2000\\) cm for \\(1\\) cm, which is \\(20\\) m, so \\(3400 ÷ 20 = 170\\) cm."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A \\(12\\%\\) gain on cost ₹ \\(4000\\) is shared \\(3 : 2\\). Find the larger share.",
    "options": [
      {
        "text": "₹ \\(192\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(192\\). Gave the smaller share: \\(480 ÷ 5 = 96\\) for one part, and \\(96 × 2 = 192\\). The larger share takes \\(3\\) parts: \\(96 × 3 = 288\\).",
        "misconceptionId": "G7-COMPARE:d24-A"
      },
      {
        "text": "₹ \\(2400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2400\\). Shared the cost, not the gain: \\(4000 ÷ 5 = 800\\) and \\(800 × 3 = 2400\\). The gain is \\(4000 × 12 ÷ 100 = 480\\), and \\(3\\) of the \\(5\\) parts is \\(480 ÷ 5 × 3 = 288\\).",
        "misconceptionId": "G7-RATIOPARTS:d24-B"
      },
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). Split the gain equally: \\(480 ÷ 2 = 240\\). A \\(3 : 2\\) ratio makes \\(5\\) parts of \\(480 ÷ 5 = 96\\), so the larger share is \\(96 × 3 = 288\\).",
        "misconceptionId": "G7-RATIOPARTS:d24-C"
      },
      {
        "text": "₹ \\(288\\)",
        "correct": true,
        "feedback": "Correct. The gain is \\(4000 × 12 ÷ 100 = 480\\); \\(3 + 2 = 5\\) parts, so one part is \\(480 ÷ 5 = 96\\) and the larger share is \\(96 × 3 = 288\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d24-A",
        "description": "Chose ₹ \\(192\\)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share: \\(480 ÷ 5 = 96\\) for one part, and \\(96 × 2 = 192\\).",
        "remediation": "The larger share takes \\(3\\) parts: \\(96 × 3 = 288\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d24-B",
        "description": "Chose ₹ \\(2400\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Shared the cost, not the gain: \\(4000 ÷ 5 = 800\\) and \\(800 × 3 = 2400\\).",
        "remediation": "The gain is \\(4000 × 12 ÷ 100 = 480\\), and \\(3\\) of the \\(5\\) parts is \\(480 ÷ 5 × 3 = 288\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d24-C",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Split the gain equally: \\(480 ÷ 2 = 240\\).",
        "remediation": "A \\(3 : 2\\) ratio makes \\(5\\) parts of \\(480 ÷ 5 = 96\\), so the larger share is \\(96 × 3 = 288\\)."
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
    "question": "Mix: rice to wheat \\(1 : 2\\), wheat to oats \\(4 : 5\\). Oats are what fraction?",
    "options": [
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Joined the ratios as \\(1 : 2 : 5\\) without scaling the wheat term, so the total was \\(1 + 2 + 5 = 8\\) and oats were \\(\\frac{5}{8}\\); but wheat is \\(2\\) in one ratio and \\(4\\) in the other, so \\(1 : 2\\) must become \\(2 : 4\\).",
        "misconceptionId": "G7-RATIO:r1-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Added all four numbers in the two ratios \\((1 + 2 + 4 + 5 = 12)\\) for the total, but the parts of one mix are counted once each: \\(2 + 4 + 5 = 11\\).",
        "misconceptionId": "G7-RATIO:r1-B"
      },
      {
        "text": "\\(\\frac{6}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{11}\\). Found the share of the rice and wheat together, \\(2 + 4 = 6\\) of the \\(11\\) parts, instead of the oats' share; oats are \\(5\\) of the \\(11\\) parts.",
        "misconceptionId": "G7-WRONGOP:r1-C"
      },
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": true,
        "feedback": "Correct. Wheat is \\(2\\) in the first ratio and \\(4\\) in the second, so scale \\(1 : 2\\) to \\(2 : 4\\). Then rice : wheat : oats = \\(2 : 4 : 5\\), which is \\(2 + 4 + 5 = 11\\) parts, so oats are \\(\\frac{5}{11}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a share of the whole from a chain of ratios.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:r1-A",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Joined the ratios as \\(1 : 2 : 5\\) without scaling the wheat term, so the total was \\(1 + 2 + 5 = 8\\) and oats were \\(\\frac{5}{8}\\); but wheat is \\(2\\) in one ratio and \\(4\\) in the other, so \\(1 : 2\\) must become \\(2 : 4\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:r1-B",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added all four numbers in the two ratios \\((1 + 2 + 4 + 5 = 12)\\) for the total, but the parts of one mix are counted once each: \\(2 + 4 + 5 = 11\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-WRONGOP:r1-C",
        "description": "Chose \\(\\frac{6}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Found the share of the rice and wheat together, \\(2 + 4 = 6\\) of the \\(11\\) parts, instead of the oats' share; oats are \\(5\\) of the \\(11\\) parts.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Which step is first wrong? \\(350\\) g as a percentage of \\(2\\) kg. Step 1: Write \\(2\\) kg as \\(200\\) g. Step 2: \\(350 ÷ 200 = 1.75\\). Step 3: \\(1.75 × 100 = 175\\). Step 4: So \\(350\\) g is \\(175\\%\\) of \\(2\\) kg.",
    "options": [
      {
        "text": "Step 2: \\(350 ÷ 200 = 1.75\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(350 ÷ 200 = 1.75\\). Re-did the division \\(350 ÷ 200\\) and doubted it. But \\(200 × 1.75 = 350\\), so the division is right for the numbers it was given.",
        "misconceptionId": "G7-STEP:r2-A"
      },
      {
        "text": "Step 1: Write \\(2\\) kg as \\(200\\) g",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg = \\(1000\\) g, so \\(2\\) kg = \\(2000\\) g, not \\(200\\) g. Then \\(350 ÷ 2000 = 0.175\\) and \\(0.175 × 100 = 17.5\\), so \\(17.5\\%\\)."
      },
      {
        "text": "Step 3: \\(1.75 × 100 = 175\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(1.75 × 100 = 175\\). Checked the change of \\(1.75\\) into a percentage and doubted it. But \\(1.75 × 100 = 175\\) is right, since a decimal becomes a percentage by multiplying by \\(100\\).",
        "misconceptionId": "G7-PERCENT:r2-C"
      },
      {
        "text": "Step 4: So \\(350\\) g is \\(175\\%\\) of \\(2\\) kg",
        "correct": false,
        "feedback": "Chose Step 4: So \\(350\\) g is \\(175\\%\\) of \\(2\\) kg. Blamed the answer for being above \\(100\\%\\). Step 4 only repeats Step 3; the slip came earlier, in the unit change.",
        "misconceptionId": "G7-PERCENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the first wrong step in a percentage calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r2-A",
        "description": "Chose Step 2: \\(350 ÷ 200 = 1.75\\)",
        "rootCause": "Error Location Misidentified — Re-did the division \\(350 ÷ 200\\) and doubted it.",
        "remediation": "But \\(200 × 1.75 = 350\\), so the division is right for the numbers it was given."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-C",
        "description": "Chose Step 3: \\(1.75 × 100 = 175\\)",
        "rootCause": "Percentage Read as a Plain Number — Checked the change of \\(1.75\\) into a percentage and doubted it.",
        "remediation": "But \\(1.75 × 100 = 175\\) is right, since a decimal becomes a percentage by multiplying by \\(100\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-D",
        "description": "Chose Step 4: So \\(350\\) g is \\(175\\%\\) of \\(2\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Blamed the answer for being above \\(100\\%\\).",
        "remediation": "Step 4 only repeats Step 3; the slip came earlier, in the unit change."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Share \\(144\\) in \\(3 : 4 : 5\\) among A, B, C. Which step is first wrong? Step 1: The ratio has \\(3\\) terms, so \\(3\\) parts in all. Step 2: \\(144 ÷ 3 = 48\\) for one part. Step 3: C's term is \\(5\\), so C gets \\(5 × 48 = 240\\). Step 4: A's term is \\(3\\), so A gets \\(3 × 48 = 144\\).",
    "options": [
      {
        "text": "Step 2: \\(144 ÷ 3 = 48\\) for one part",
        "correct": false,
        "feedback": "Chose Step 2: \\(144 ÷ 3 = 48\\) for one part. Checked the division on its own, \\(3 × 48 = 144\\), and doubted it; it is right for \\(3\\) parts, and the slip lies in Step 1's count of the parts.",
        "misconceptionId": "G7-STEP:r3-A"
      },
      {
        "text": "Step 3: C's term is \\(5\\), so C gets \\(5 × 48 = 240\\)",
        "correct": false,
        "feedback": "Chose Step 3: C's term is \\(5\\), so C gets \\(5 × 48 = 240\\). Saw that \\(240\\) is more than the whole \\(144\\) and blamed the multiplication; \\(5 × 48 = 240\\) is right for a part of \\(48\\), so the fault is the count of parts that made one part too big.",
        "misconceptionId": "G7-RATIOPARTS:r3-B"
      },
      {
        "text": "Step 1: The ratio has \\(3\\) terms, so \\(3\\) parts in all",
        "correct": true,
        "feedback": "Correct. The terms \\(3\\), \\(4\\) and \\(5\\) are \\(3 + 4 + 5 = 12\\) parts in all, not \\(3\\), so one part is \\(144 ÷ 12 = 12\\), not \\(144 ÷ 3 = 48\\)."
      },
      {
        "text": "Step 4: A's term is \\(3\\), so A gets \\(3 × 48 = 144\\)",
        "correct": false,
        "feedback": "Chose Step 4: A's term is \\(3\\), so A gets \\(3 × 48 = 144\\). Noticed that A alone gets the whole \\(144\\) and blamed the last line; \\(3 × 48 = 144\\) follows from the part \\(48\\), so the fault is earlier, in Step 1's count of parts.",
        "misconceptionId": "G7-STEP:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in sharing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r3-A",
        "description": "Chose Step 2: \\(144 ÷ 3 = 48\\) for one part",
        "rootCause": "Error Location Misidentified — Checked the division on its own, \\(3 × 48 = 144\\), and doubted it; it is right for \\(3\\) parts, and the slip lies in Step 1's count of the parts.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r3-B",
        "description": "Chose Step 3: C's term is \\(5\\), so C gets \\(5 × 48 = 240\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Saw that \\(240\\) is more than the whole \\(144\\) and blamed the multiplication; \\(5 × 48 = 240\\) is right for a part of \\(48\\), so the fault is the count of parts that made one part too big.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-STEP:r3-D",
        "description": "Chose Step 4: A's term is \\(3\\), so A gets \\(3 × 48 = 144\\)",
        "rootCause": "Error Location Misidentified — Noticed that A alone gets the whole \\(144\\) and blamed the last line; \\(3 × 48 = 144\\) follows from the part \\(48\\), so the fault is earlier, in Step 1's count of parts.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Which step is first wrong? Percentage fall from \\(640\\) to \\(480\\): Step 1: \\(640 − 480 = 160\\). Step 2: \\(160 ÷ 640 = 0.25\\). Step 3: \\(0.25 × 10 = 2.5\\). Step 4: So the price fell by \\(2.5\\%\\).",
    "options": [
      {
        "text": "Step 3: \\(0.25 × 10 = 2.5\\)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) and \\(2\\) are right: \\(640 − 480 = 160\\) and \\(160 ÷ 640 = 0.25\\). Step 3 multiplies by \\(10\\), but a decimal becomes a percentage when it is multiplied by \\(100\\): \\(0.25 × 100 = 25\\), so the fall is \\(25\\%\\), not \\(2.5\\%\\)."
      },
      {
        "text": "Step 1: \\(640 − 480 = 160\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(640 − 480 = 160\\). Doubted the order of the subtraction. For a fall the old value comes first: \\(640 − 480 = 160\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r4-B"
      },
      {
        "text": "Step 4: So the price fell by \\(2.5\\%\\)",
        "correct": false,
        "feedback": "Chose Step 4: So the price fell by \\(2.5\\%\\). Compared the last line with \\(25\\%\\) and blamed it. Step 4 correctly reports the \\(2.5\\) from Step 3; the slip is in Step 3, where \\(0.25 × 10\\) was used.",
        "misconceptionId": "G7-PERCENT:r4-C"
      },
      {
        "text": "Step 2: \\(160 ÷ 640 = 0.25\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(160 ÷ 640 = 0.25\\). Re-did the division and suspected the divisor. The fall is compared with the original \\(640\\): \\(160 ÷ 640 = 0.25\\), since \\(640 ÷ 4 = 160\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a percentage change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-B",
        "description": "Chose Step 1: \\(640 − 480 = 160\\)",
        "rootCause": "Error Location Misidentified — Doubted the order of the subtraction.",
        "remediation": "For a fall the old value comes first: \\(640 − 480 = 160\\), so Step 1 is right."
      },
      {
        "misconceptionId": "G7-PERCENT:r4-C",
        "description": "Chose Step 4: So the price fell by \\(2.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the last line with \\(25\\%\\) and blamed it.",
        "remediation": "Step 4 correctly reports the \\(2.5\\) from Step 3; the slip is in Step 3, where \\(0.25 × 10\\) was used."
      },
      {
        "misconceptionId": "G7-STEP:r4-D",
        "description": "Chose Step 2: \\(160 ÷ 640 = 0.25\\)",
        "rootCause": "Error Location Misidentified — Re-did the division and suspected the divisor.",
        "remediation": "The fall is compared with the original \\(640\\): \\(160 ÷ 640 = 0.25\\), since \\(640 ÷ 4 = 160\\), so Step 2 is right."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "On a \\(1 : 250\\) plan, a \\(0.36\\) km track is how many cm long?",
    "options": [
      {
        "text": "\\(144\\) cm",
        "correct": true,
        "feedback": "Correct. \\(1\\) cm stands for \\(250\\) cm = \\(2.5\\) m, and \\(0.36\\) km = \\(360\\) m, so \\(360 ÷ 2.5 = 144\\) cm."
      },
      {
        "text": "\\(180\\) cm",
        "correct": false,
        "feedback": "Chose \\(180\\) cm. Rounded \\(2.5\\) m down to \\(2\\) m for \\(1\\) cm and divided \\(360 ÷ 2 = 180\\). Each centimetre stands for exactly \\(2.5\\) m, so \\(360 ÷ 2.5 = 144\\).",
        "misconceptionId": "G7-ROUND:r5-B"
      },
      {
        "text": "\\(900\\) cm",
        "correct": false,
        "feedback": "Chose \\(900\\) cm. Multiplied \\(360 × 2.5 = 900\\) instead of dividing, as if the plan were larger than the track. A plan is smaller, so the number of centimetres is \\(360 ÷ 2.5 = 144\\).",
        "misconceptionId": "G7-OPSWAP:r5-C"
      },
      {
        "text": "\\(1440\\) cm",
        "correct": false,
        "feedback": "Chose \\(1440\\) cm. Read \\(1 : 250\\) as \\(1 : 25\\), so \\(1\\) cm stood for \\(0.25\\) m, and \\(360 ÷ 0.25 = 1440\\). The scale has \\(250\\), which is \\(2.5\\) m for \\(1\\) cm, so \\(360 ÷ 2.5 = 144\\).",
        "misconceptionId": "G7-UNITCONV:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a map scale with two unit changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r5-B",
        "description": "Chose \\(180\\) cm",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.5\\) m down to \\(2\\) m for \\(1\\) cm and divided \\(360 ÷ 2 = 180\\).",
        "remediation": "Each centimetre stands for exactly \\(2.5\\) m, so \\(360 ÷ 2.5 = 144\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-C",
        "description": "Chose \\(900\\) cm",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(360 × 2.5 = 900\\) instead of dividing, as if the plan were larger than the track.",
        "remediation": "A plan is smaller, so the number of centimetres is \\(360 ÷ 2.5 = 144\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:r5-D",
        "description": "Chose \\(1440\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Read \\(1 : 250\\) as \\(1 : 25\\), so \\(1\\) cm stood for \\(0.25\\) m, and \\(360 ÷ 0.25 = 1440\\).",
        "remediation": "The scale has \\(250\\), which is \\(2.5\\) m for \\(1\\) cm, so \\(360 ÷ 2.5 = 144\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A loss of \\(8\\%\\) on ₹ \\(4500\\) is shared \\(5 : 4\\). Find the larger share.",
    "options": [
      {
        "text": "₹ \\(72\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(72\\). Divided the loss by the larger term only: \\(360 ÷ 5 = 72\\). The parts are \\(5 + 4 = 9\\), so one part is \\(360 ÷ 9 = 40\\) and the larger share is \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-A"
      },
      {
        "text": "₹ \\(200\\)",
        "correct": true,
        "feedback": "Correct. The loss is \\(4500 × 8 ÷ 100 = 360\\); \\(5 + 4 = 9\\) parts, so one part is \\(360 ÷ 9 = 40\\) and the larger share is \\(40 × 5 = 200\\)."
      },
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). Gave the whole loss, \\(4500 × 8 ÷ 100 = 360\\), without sharing it. Shared \\(5 : 4\\) it makes \\(9\\) parts of \\(360 ÷ 9 = 40\\), and the larger share is \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "₹ \\(160\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(160\\). Gave the smaller share: \\(40 × 4 = 160\\) after finding one part, \\(360 ÷ 9 = 40\\). The larger share has \\(5\\) parts: \\(40 × 5 = 200\\).",
        "misconceptionId": "G7-COMPARE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a percentage gain or loss in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r6-A",
        "description": "Chose ₹ \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the loss by the larger term only: \\(360 ÷ 5 = 72\\).",
        "remediation": "The parts are \\(5 + 4 = 9\\), so one part is \\(360 ÷ 9 = 40\\) and the larger share is \\(40 × 5 = 200\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the whole loss, \\(4500 × 8 ÷ 100 = 360\\), without sharing it.",
        "remediation": "Shared \\(5 : 4\\) it makes \\(9\\) parts of \\(360 ÷ 9 = 40\\), and the larger share is \\(40 × 5 = 200\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r6-D",
        "description": "Chose ₹ \\(160\\)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share: \\(40 × 4 = 160\\) after finding one part, \\(360 ÷ 9 = 40\\).",
        "remediation": "The larger share has \\(5\\) parts: \\(40 × 5 = 200\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Which step is first wrong for the ratio of \\(3\\) l to \\(450\\) ml? Step 1: Write \\(3\\) l as \\(3000\\) ml. Step 2: \\(3000 : 450 = 30 : 5\\). Step 3: \\(30 : 5 = 6 : 1\\).",
    "options": [
      {
        "text": "Step 3: \\(30 : 5 = 6 : 1\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(30 : 5 = 6 : 1\\). Doubted that \\(6 : 1\\) can come from \\(30 : 5\\) because \\(5\\) is not a multiple of \\(6\\); but dividing both terms by \\(5\\) gives \\(30 ÷ 5 = 6\\) and \\(5 ÷ 5 = 1\\), so Step 3 follows correctly from Step 2.",
        "misconceptionId": "G7-STEP:r7-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted Step 2 because \\(3000 ÷ 100 = 30\\) looked right, without testing the second term; \\(450 ÷ 100 = 4.5\\), not \\(5\\), so Step 2 is wrong.",
        "misconceptionId": "G7-STEP:r7-B"
      },
      {
        "text": "Step 2: \\(3000 : 450 = 30 : 5\\)",
        "correct": true,
        "feedback": "Correct. Step 2 divides \\(3000\\) by \\(100\\) but \\(450\\) by \\(90\\) (\\(3000 ÷ 100 = 30\\) and \\(450 ÷ 90 = 5\\)), so the terms are not divided alike; dividing both by \\(150\\) gives \\(3000 ÷ 150 = 20\\) and \\(450 ÷ 150 = 3\\), so the ratio is \\(20 : 3\\)."
      },
      {
        "text": "Step 1: Write \\(3\\) l as \\(3000\\) ml",
        "correct": false,
        "feedback": "Chose Step 1: Write \\(3\\) l as \\(3000\\) ml. Expected the number to shrink when changing to a smaller unit; but a smaller unit needs more of them, and \\(3 × 1000 = 3000\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a unit conversion.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r7-A",
        "description": "Chose Step 3: \\(30 : 5 = 6 : 1\\)",
        "rootCause": "Error Location Misidentified — Doubted that \\(6 : 1\\) can come from \\(30 : 5\\) because \\(5\\) is not a multiple of \\(6\\); but dividing both terms by \\(5\\) gives \\(30 ÷ 5 = 6\\) and \\(5 ÷ 5 = 1\\), so Step 3 follows correctly from Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r7-B",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Accepted Step 2 because \\(3000 ÷ 100 = 30\\) looked right, without testing the second term; \\(450 ÷ 100 = 4.5\\), not \\(5\\), so Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r7-D",
        "description": "Chose Step 1: Write \\(3\\) l as \\(3000\\) ml",
        "rootCause": "Error Location Misidentified — Expected the number to shrink when changing to a smaller unit; but a smaller unit needs more of them, and \\(3 × 1000 = 3000\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A \\(500\\) ml jug is \\(40\\%\\) milk. What percentage of \\(2.5\\) l is that milk?",
    "options": [
      {
        "text": "\\(0.8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\%\\). Wrote \\(200\\) ml as \\(0.02\\) l, a place too far, so \\(0.02 ÷ 2.5 = 0.008\\) and \\(0.008 × 100 = 0.8\\). In fact \\(200\\) ml is \\(0.2\\) l, and \\(0.2 ÷ 2.5 = 0.08\\).",
        "misconceptionId": "G7-UNITCONV:r8-A"
      },
      {
        "text": "\\(92\\%\\)",
        "correct": false,
        "feedback": "Chose \\(92\\%\\). Found the rest of the \\(2.5\\) l instead of the milk, \\(2500 − 200 = 2300\\) ml, and \\(2300 ÷ 2500 = 0.92\\). The milk itself is \\(200\\) ml, and \\(200 ÷ 2500 = 0.08\\).",
        "misconceptionId": "G7-WRONGOP:r8-B"
      },
      {
        "text": "\\(12.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12.5\\%\\). Divided the whole by the milk, \\(2500 ÷ 200 = 12.5\\), the wrong way round. The milk is the part, so \\(200 ÷ 2500 = 0.08\\).",
        "misconceptionId": "G7-ROUND:r8-C"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(40\\%\\) of \\(500 = 200\\) ml, \\(2.5\\) \\(l = 2500\\) ml, and \\(200 ÷ 2500 = 0.08\\), so \\(8\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a percentage of a quantity and then one quantity as a percentage of another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:r8-A",
        "description": "Chose \\(0.8\\%\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(200\\) ml as \\(0.02\\) l, a place too far, so \\(0.02 ÷ 2.5 = 0.008\\) and \\(0.008 × 100 = 0.8\\).",
        "remediation": "In fact \\(200\\) ml is \\(0.2\\) l, and \\(0.2 ÷ 2.5 = 0.08\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r8-B",
        "description": "Chose \\(92\\%\\)",
        "rootCause": "Wrong Operation Substituted — Found the rest of the \\(2.5\\) l instead of the milk, \\(2500 − 200 = 2300\\) ml, and \\(2300 ÷ 2500 = 0.92\\).",
        "remediation": "The milk itself is \\(200\\) ml, and \\(200 ÷ 2500 = 0.08\\)."
      },
      {
        "misconceptionId": "G7-ROUND:r8-C",
        "description": "Chose \\(12.5\\%\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the whole by the milk, \\(2500 ÷ 200 = 12.5\\), the wrong way round.",
        "remediation": "The milk is the part, so \\(200 ÷ 2500 = 0.08\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Prizes \\(3 : 7 : 9\\); the top is ₹ \\(12\\) more than the least. Find the total.",
    "options": [
      {
        "text": "₹ \\(38\\)",
        "correct": true,
        "feedback": "Correct. \\(9 − 3 = 6\\) parts make \\(12\\), so one part is \\(12 ÷ 6 = 2\\), and the \\(3 + 7 + 9 = 19\\) parts total \\(19 × 2 = 38\\)."
      },
      {
        "text": "₹ \\(31\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(31\\). Added the ₹ \\(12\\) to the \\(19\\) parts, \\(12 + 19 = 31\\), mixing rupees with a count of parts; \\(6\\) parts make \\(12\\), so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "misconceptionId": "G7-RATIOPARTS:r9-B"
      },
      {
        "text": "₹ \\(57\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(57\\). Compared the prize \\(7\\) with the prize \\(3\\) instead of the top prize \\(9\\), \\(7 − 3 = 4\\) parts for ₹ \\(12\\), so one part is \\(12 ÷ 4 = 3\\) and \\(19 × 3 = 57\\); the top and least differ by \\(9 − 3 = 6\\) parts, so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "misconceptionId": "G7-WRONGOP:r9-C"
      },
      {
        "text": "₹ \\(76\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(76\\). Divided the ₹ \\(12\\) by \\(3\\), the number of prizes, \\(12 ÷ 3 = 4\\), and used that as one part, \\(19 × 4 = 76\\); \\(9 − 3 = 6\\) parts make \\(12\\), so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "misconceptionId": "G7-RATIOPARTS:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the total when the difference of two shares is given.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r9-B",
        "description": "Chose ₹ \\(31\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the ₹ \\(12\\) to the \\(19\\) parts, \\(12 + 19 = 31\\), mixing rupees with a count of parts; \\(6\\) parts make \\(12\\), so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-WRONGOP:r9-C",
        "description": "Chose ₹ \\(57\\)",
        "rootCause": "Wrong Operation Substituted — Compared the prize \\(7\\) with the prize \\(3\\) instead of the top prize \\(9\\), \\(7 − 3 = 4\\) parts for ₹ \\(12\\), so one part is \\(12 ÷ 4 = 3\\) and \\(19 × 3 = 57\\); the top and least differ by \\(9 − 3 = 6\\) parts, so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r9-D",
        "description": "Chose ₹ \\(76\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the ₹ \\(12\\) by \\(3\\), the number of prizes, \\(12 ÷ 3 = 4\\), and used that as one part, \\(19 × 4 = 76\\); \\(9 − 3 = 6\\) parts make \\(12\\), so one part is \\(12 ÷ 6 = 2\\) and the total is \\(19 × 2 = 38\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A mass falls by \\(10\\%\\), then rises by \\(40\\%\\) to \\(819\\) g. Find the original.",
    "options": [
      {
        "text": "\\(630\\) g",
        "correct": false,
        "feedback": "Chose \\(630\\) g. Added the changes, \\(−10\\) and +\\(40\\), to get +\\(30\\%\\), then divided \\(819\\) by \\(1.3\\): \\(819 ÷ 1.3 = 630\\). The changes multiply, since each acts on a new amount: \\(0.9 × 1.4 = 1.26\\), so \\(819 ÷ 1.26 = 650\\).",
        "misconceptionId": "G7-PERCENT:r10-A"
      },
      {
        "text": "\\(789\\) g",
        "correct": false,
        "feedback": "Chose \\(789\\) g. Added \\(10\\) and took away \\(40\\) as plain numbers: \\(819 + 10 − 40 = 789\\). The changes are percentages of the amount at each stage: \\(0.9 × 1.4 = 1.26\\), so \\(819 ÷ 1.26 = 650\\).",
        "misconceptionId": "G7-PERCENT:r10-B"
      },
      {
        "text": "\\(650\\) g",
        "correct": true,
        "feedback": "Correct. The changes multiply to \\(0.9 × 1.4 = 1.26\\), so the original is \\(819 ÷ 1.26 = 650\\) g. Check: \\(650 × 0.9 = 585\\) and \\(585 × 1.4 = 819\\)."
      },
      {
        "text": "\\(585\\) g",
        "correct": false,
        "feedback": "Chose \\(585\\) g. Divided \\(819\\) by \\(1.4\\), undoing only the rise: \\(819 ÷ 1.4 = 585\\). The fall must be undone too: \\(819 ÷ 1.26 = 650\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back through two changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r10-A",
        "description": "Chose \\(630\\) g",
        "rootCause": "Percentage Read as a Plain Number — Added the changes, \\(−10\\) and +\\(40\\), to get +\\(30\\%\\), then divided \\(819\\) by \\(1.3\\): \\(819 ÷ 1.3 = 630\\).",
        "remediation": "The changes multiply, since each acts on a new amount: \\(0.9 × 1.4 = 1.26\\), so \\(819 ÷ 1.26 = 650\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r10-B",
        "description": "Chose \\(789\\) g",
        "rootCause": "Percentage Read as a Plain Number — Added \\(10\\) and took away \\(40\\) as plain numbers: \\(819 + 10 − 40 = 789\\).",
        "remediation": "The changes are percentages of the amount at each stage: \\(0.9 × 1.4 = 1.26\\), so \\(819 ÷ 1.26 = 650\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-D",
        "description": "Chose \\(585\\) g",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(819\\) by \\(1.4\\), undoing only the rise: \\(819 ÷ 1.4 = 585\\).",
        "remediation": "The fall must be undone too: \\(819 ÷ 1.26 = 650\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Cost of \\(12\\) tins at the better price: \\(4\\) for ₹ \\(56\\) or \\(7\\) for ₹ \\(91\\)?",
    "options": [
      {
        "text": "₹ \\(13\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\). Divided \\(91 ÷ 7 = 13\\) for the cheaper price of one tin and stopped there. The question asks for \\(12\\) tins, so \\(13 × 12 = 156\\).",
        "misconceptionId": "G7-MULTISTEP:r11-A"
      },
      {
        "text": "₹ \\(156\\)",
        "correct": true,
        "feedback": "Correct. \\(56 ÷ 4 = 14\\) and \\(91 ÷ 7 = 13\\) per tin, so \\(7\\) for ₹ \\(91\\) is cheaper; \\(12\\) tins cost \\(13 × 12 = 156\\)."
      },
      {
        "text": "₹ \\(162\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(162\\). Averaged the two prices of one tin, \\((14 + 13) ÷ 2 = 13.5\\), and multiplied \\(13.5 × 12 = 162\\). Only the cheaper price of one tin counts at the better price: \\(13 × 12 = 156\\).",
        "misconceptionId": "G7-UNITARY:r11-C"
      },
      {
        "text": "₹ \\(168\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(168\\). Compared the pack prices \\(56\\) and \\(91\\), took the pack costing less and priced \\(12\\) tins at its ₹ \\(14\\) each, \\(14 × 12 = 168\\). Per tin, \\(91 ÷ 7 = 13\\) is less than \\(56 ÷ 4 = 14\\), so the answer is \\(13 × 12 = 156\\).",
        "misconceptionId": "G7-COMPARE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the better buy by unit price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:r11-A",
        "description": "Chose ₹ \\(13\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(91 ÷ 7 = 13\\) for the cheaper price of one tin and stopped there.",
        "remediation": "The question asks for \\(12\\) tins, so \\(13 × 12 = 156\\)."
      },
      {
        "misconceptionId": "G7-UNITARY:r11-C",
        "description": "Chose ₹ \\(162\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Averaged the two prices of one tin, \\((14 + 13) ÷ 2 = 13.5\\), and multiplied \\(13.5 × 12 = 162\\).",
        "remediation": "Only the cheaper price of one tin counts at the better price: \\(13 × 12 = 156\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r11-D",
        "description": "Chose ₹ \\(168\\)",
        "rootCause": "Values Not Actually Compared — Compared the pack prices \\(56\\) and \\(91\\), took the pack costing less and priced \\(12\\) tins at its ₹ \\(14\\) each, \\(14 × 12 = 168\\).",
        "remediation": "Per tin, \\(91 ÷ 7 = 13\\) is less than \\(56 ÷ 4 = 14\\), so the answer is \\(13 × 12 = 156\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Marked ₹ \\(2400\\), discount \\(15\\%\\). Which step is first wrong? Step 1: Discount = \\(2400 ÷ 15 = 160\\). Step 2: Price paid = \\(2400 − 160\\). Step 3: = \\(2240\\).",
    "options": [
      {
        "text": "Step 3: = \\(2240\\)",
        "correct": false,
        "feedback": "Chose Step 3: = \\(2240\\). Rechecked only the last subtraction: \\(2400 − 160 = 2240\\) is right for those numbers. The error is earlier, in how \\(160\\) was found: \\(15\\%\\) of \\(2400\\) is \\(2400 × 15 ÷ 100 = 360\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-A"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Trusted the lines because each calculation checks out on its own: \\(2400 ÷ 15 = 160\\). But \\(15\\%\\) means \\(15\\) hundredths, so the discount is \\(2400 × 15 ÷ 100 = 360\\).",
        "misconceptionId": "G7-PERCENT:r12-B"
      },
      {
        "text": "Step 2: Price paid = \\(2400 − 160\\)",
        "correct": false,
        "feedback": "Chose Step 2: Price paid = \\(2400 − 160\\). Added the discount to the price in mind, \\(2400 + 160 = 2560\\), and flagged the subtraction. A discount is taken off, so subtracting is right; the \\(160\\) is the error, since \\(2400 × 15 ÷ 100 = 360\\).",
        "misconceptionId": "G7-RATIOPARTS:r12-C"
      },
      {
        "text": "Step 1: Discount = \\(2400 ÷ 15 = 160\\)",
        "correct": true,
        "feedback": "Correct. Step 1 divides by the percentage; \\(15\\%\\) of \\(2400\\) is \\(2400 × 15 ÷ 100 = 360\\), so the price paid is \\(2400 − 360 = 2040\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a commercial calculation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r12-A",
        "description": "Chose Step 3: = \\(2240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Rechecked only the last subtraction: \\(2400 − 160 = 2240\\) is right for those numbers.",
        "remediation": "The error is earlier, in how \\(160\\) was found: \\(15\\%\\) of \\(2400\\) is \\(2400 × 15 ÷ 100 = 360\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r12-B",
        "description": "Chose No step is wrong",
        "rootCause": "Percentage Read as a Plain Number — Trusted the lines because each calculation checks out on its own: \\(2400 ÷ 15 = 160\\).",
        "remediation": "But \\(15\\%\\) means \\(15\\) hundredths, so the discount is \\(2400 × 15 ÷ 100 = 360\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r12-C",
        "description": "Chose Step 2: Price paid = \\(2400 − 160\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the discount to the price in mind, \\(2400 + 160 = 2560\\), and flagged the subtraction.",
        "remediation": "A discount is taken off, so subtracting is right; the \\(160\\) is the error, since \\(2400 × 15 ÷ 100 = 360\\)."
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
  title: "Ratio, Proportion and Percentages — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Writing, simplifying and comparing ratios, sharing in a ratio, the unitary method, direct proportion, rate and scale, percentages, percentage increase, decrease and the multiplier, and profit, loss, discount and simple interest — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, joining two or more changes into one, judging whether a statement is true, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a ratio is written with a colon, like 3 : 2, a percentage with a % sign, like 15%, a fraction with a slash, like 3/4, and money in rupees, like ₹ 45. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
