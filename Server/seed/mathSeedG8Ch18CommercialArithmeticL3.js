// Commercial Arithmetic — Grade 8, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-percentages-commercial-maths-level-3.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch18CommercialArithmeticL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-18-commercial-arithmetic";
const CHAPTER_NAME = "Commercial Arithmetic";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Percent change and chains",
  "C2": "Discount, profit and loss with overheads",
  "C3": "Tax and bills",
  "C4": "Compound ratio and partnership",
  "C5": "Interest and growth",
  "C6": "Synthesis and contest slice"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A shop had \\(200\\) umbrellas on Monday and \\(158\\) on Friday. By what percent did its stock fall?",
    "options": [
      {
        "text": "\\(79\\%\\)",
        "correct": false,
        "feedback": "Chose \\(79\\%\\). Divided \\(158\\) by \\(200\\), which gives Friday's stock as a percent of Monday's, and did not take that away from \\(100\\%\\). \\(158 ÷ 200 = 0.79\\), so the stock left is \\(79\\%\\) and the fall is \\(100\\% − 79\\% = 21\\%\\).",
        "misconceptionId": "G8-PERCENT:w1-A"
      },
      {
        "text": "\\(42\\%\\)",
        "correct": false,
        "feedback": "Chose \\(42\\%\\). Subtracted \\(158\\) from \\(200\\) and wrote the fall of \\(42\\) as the percent without comparing it with Monday's \\(200\\). The fall is compared with the starting stock: \\(42 ÷ 200 = 0.21\\), which is \\(21\\%\\).",
        "misconceptionId": "G8-PERCENT:w1-B"
      },
      {
        "text": "\\(21\\%\\)",
        "correct": true,
        "feedback": "Correct. The fall is \\(200 − 158 = 42\\), and \\(42 ÷ 200 = 0.21\\), so the stock fell by \\(21\\%\\)."
      },
      {
        "text": "\\(158\\%\\)",
        "correct": false,
        "feedback": "Chose \\(158\\%\\). Read Friday's \\(158\\) umbrellas as the percent. The percent compares the fall of \\(42\\) with Monday's \\(200\\), and \\(42 ÷ 200 = 0.21\\), so the fall is \\(21\\%\\).",
        "misconceptionId": "G8-PERCENT:w1-D"
      }
    ],
    "retryHint": "Find how many fewer umbrellas there are, and then ask what that number is compared with.",
    "backward": "Stage 8 8Nf.05, the size of a percentage change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w1-A",
        "description": "Chose \\(79\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(158\\) by \\(200\\), which gives Friday's stock as a percent of Monday's, and did not take that away from \\(100\\%\\).",
        "remediation": "\\(158 ÷ 200 = 0.79\\), so the stock left is \\(79\\%\\) and the fall is \\(100\\% − 79\\% = 21\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-B",
        "description": "Chose \\(42\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(158\\) from \\(200\\) and wrote the fall of \\(42\\) as the percent without comparing it with Monday's \\(200\\).",
        "remediation": "The fall is compared with the starting stock: \\(42 ÷ 200 = 0.21\\), which is \\(21\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-D",
        "description": "Chose \\(158\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read Friday's \\(158\\) umbrellas as the percent.",
        "remediation": "The percent compares the fall of \\(42\\) with Monday's \\(200\\), and \\(42 ÷ 200 = 0.21\\), so the fall is \\(21\\%\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A dealer buys a school bench for ₹ \\(2\\,000\\) and has to sell it for ₹ \\(1\\,560\\). What is his loss as a percent of the cost price?",
    "options": [
      {
        "text": "\\(78\\%\\)",
        "correct": false,
        "feedback": "Chose \\(78\\%\\). Compared the selling price with the cost: ₹ \\(1\\,560\\) ÷ ₹ \\(2\\,000 = 0.78\\), which is the share that came back. The loss is the share that did not: ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\), which is \\(22\\%\\).",
        "misconceptionId": "G8-COMPARE:w2-A"
      },
      {
        "text": "\\(4.4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4.4\\%\\). Divided the loss ₹ \\(440\\) by \\(100\\) and called the result a percent. ₹ \\(440 ÷ 100 = 4.4\\) does not compare the loss with the cost: ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\).",
        "misconceptionId": "G8-PERCENT:w2-B"
      },
      {
        "text": "\\(0.22\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.22\\%\\). Stopped at the decimal from the division, ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\), and attached the sign \\(\\%\\) to it unchanged. To read a decimal as a percent it is scaled up, so \\(0.22\\) is \\(22\\%\\).",
        "misconceptionId": "G8-PERCENT:w2-C"
      },
      {
        "text": "\\(22\\%\\)",
        "correct": true,
        "feedback": "Correct. The loss is ₹ \\(2\\,000\\) − ₹ \\(1\\,560\\) = ₹ \\(440\\), and ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\), so the loss is \\(22\\%\\) of the cost price."
      }
    ],
    "retryHint": "Find the loss in rupees first, then ask what it is a part of.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers loss percent on the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:w2-A",
        "description": "Chose \\(78\\%\\)",
        "rootCause": "Values Not Actually Compared — Compared the selling price with the cost: ₹ \\(1\\,560\\) ÷ ₹ \\(2\\,000 = 0.78\\), which is the share that came back.",
        "remediation": "The loss is the share that did not: ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\), which is \\(22\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-B",
        "description": "Chose \\(4.4\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the loss ₹ \\(440\\) by \\(100\\) and called the result a percent.",
        "remediation": "₹ \\(440 ÷ 100 = 4.4\\) does not compare the loss with the cost: ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-C",
        "description": "Chose \\(0.22\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped at the decimal from the division, ₹ \\(440\\) ÷ ₹ \\(2\\,000 = 0.22\\), and attached the sign \\(\\%\\) to it unchanged.",
        "remediation": "To read a decimal as a percent it is scaled up, so \\(0.22\\) is \\(22\\%\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "Under the older slabs of the textbook, goods priced ₹ \\(800\\) or less carry \\(12\\%\\) GST and goods above ₹ \\(800\\) carry \\(28\\%\\) GST. A table lamp is priced ₹ \\(950\\) before GST. How much GST is charged?",
    "options": [
      {
        "text": "₹ \\(266\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(950\\) is above ₹ \\(800\\), so the \\(28\\%\\) slab applies: \\(28\\%\\) of ₹ \\(950\\) = ₹ \\(266\\)."
      },
      {
        "text": "₹ \\(190\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(190\\). Averaged the two slabs, \\((12\\% + 28\\%) ÷ 2 = 20\\%\\), and took \\(20\\%\\) of ₹ \\(950\\) = ₹ \\(190\\). Only one slab applies, \\(28\\%\\), and ₹ \\(950 × 0.28\\) = ₹ \\(266\\).",
        "misconceptionId": "G8-PERCENT:w3-B"
      },
      {
        "text": "₹ \\(1\\,216\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,216\\). Put the GST with the price, ₹ \\(950\\) + ₹ \\(266\\) = ₹ \\(1\\,216\\), and gave the total as the GST. The GST alone is \\(28\\%\\) of ₹ \\(950\\) = ₹ \\(266\\).",
        "misconceptionId": "G8-PERCENT:w3-C"
      },
      {
        "text": "₹ \\(114\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(114\\). Used the lower slab, \\(12\\%\\) of ₹ \\(950\\) = ₹ \\(114\\), which puts the slab the wrong way round. The price is above ₹ \\(800\\), so the \\(28\\%\\) slab applies: ₹ \\(950 × 0.28\\) = ₹ \\(266\\).",
        "misconceptionId": "G8-PERCENT:w3-D"
      }
    ],
    "retryHint": "Compare the price with the limit in the rule to pick the slab, then take that percent of the price.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers GST slabs; the \\(28\\%\\) slab is the textbook's older slab, Telangana Class VIII Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w3-B",
        "description": "Chose ₹ \\(190\\)",
        "rootCause": "Percentage Read as a Plain Number — Averaged the two slabs, \\((12\\% + 28\\%) ÷ 2 = 20\\%\\), and took \\(20\\%\\) of ₹ \\(950\\) = ₹ \\(190\\).",
        "remediation": "Only one slab applies, \\(28\\%\\), and ₹ \\(950 × 0.28\\) = ₹ \\(266\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w3-C",
        "description": "Chose ₹ \\(1\\,216\\)",
        "rootCause": "Percentage Read as a Plain Number — Put the GST with the price, ₹ \\(950\\) + ₹ \\(266\\) = ₹ \\(1\\,216\\), and gave the total as the GST.",
        "remediation": "The GST alone is \\(28\\%\\) of ₹ \\(950\\) = ₹ \\(266\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w3-D",
        "description": "Chose ₹ \\(114\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the lower slab, \\(12\\%\\) of ₹ \\(950\\) = ₹ \\(114\\), which puts the slab the wrong way round.",
        "remediation": "The price is above ₹ \\(800\\), so the \\(28\\%\\) slab applies: ₹ \\(950 × 0.28\\) = ₹ \\(266\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Kabir puts in ₹ \\(5\\,000\\) and Lalit puts in ₹ \\(9\\,000\\). They share a profit of ₹ \\(8\\,400\\) by investment. How much more than Kabir does Lalit get?",
    "options": [
      {
        "text": "₹ \\(600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(600\\). Found the value of one part, \\(8\\,400 ÷ 14 = 600\\), and stopped, but Lalit has \\(4\\) parts more than Kabir, so the gap is \\(4 × 600 = 2\\,400\\).",
        "misconceptionId": "G8-RATIOPARTS:w4-A"
      },
      {
        "text": "₹ \\(2\\,400\\)",
        "correct": true,
        "feedback": "Correct. \\(5 + 9 = 14\\) parts, so one part is \\(8\\,400 ÷ 14 = 600\\). Lalit has \\(9 − 5 = 4\\) more parts, and \\(4 × 600 = 2\\,400\\)."
      },
      {
        "text": "₹ \\(5\\,400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,400\\). Gave Lalit's whole share, \\(9 × 600 = 5\\,400\\), instead of the amount by which it exceeds Kabir's share of \\(5 × 600 = 3\\,000\\).",
        "misconceptionId": "G8-WRONGOP:w4-C"
      },
      {
        "text": "₹ \\(4\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,000\\). Subtracted the investments, \\(9\\,000 − 5\\,000 = 4\\,000\\), which ignores how the profit is shared. The gap in the profit is \\(4\\) parts of \\(600\\).",
        "misconceptionId": "G8-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Write the investments as a ratio, count the parts, and decide how many parts the gap between the two shares covers.",
    "backward": "Stage 8 8Nf.10 and 8Nf.11, dividing an amount in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:w4-A",
        "description": "Chose ₹ \\(600\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the value of one part, \\(8\\,400 ÷ 14 = 600\\), and stopped, but Lalit has \\(4\\) parts more than Kabir, so the gap is \\(4 × 600 = 2\\,400\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-WRONGOP:w4-C",
        "description": "Chose ₹ \\(5\\,400\\)",
        "rootCause": "Wrong Operation Substituted — Gave Lalit's whole share, \\(9 × 600 = 5\\,400\\), instead of the amount by which it exceeds Kabir's share of \\(5 × 600 = 3\\,000\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-D",
        "description": "Chose ₹ \\(4\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the investments, \\(9\\,000 − 5\\,000 = 4\\,000\\), which ignores how the profit is shared.",
        "remediation": "The gap in the profit is \\(4\\) parts of \\(600\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A district has \\(40\\,000\\) people and its population grows by \\(3\\%\\) each year. How many people live there after \\(2\\) years?",
    "options": [
      {
        "text": "\\(2\\,436\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,436\\). Found the total growth, \\(42\\,436 − 40\\,000 = 2\\,436\\), but the question asks how many people live there. So \\(40\\,000 + 2\\,436 = 42\\,436\\).",
        "misconceptionId": "G8-WRONGQ:w5-A"
      },
      {
        "text": "\\(41\\,200\\)",
        "correct": false,
        "feedback": "Chose \\(41\\,200\\). Stopped after the first year: \\(40\\,000 × 1.03 = 41\\,200\\) is only where the district stood a year earlier. One more year of \\(3\\%\\) growth is still to come, and \\(41\\,200 × 1.03 = 42\\,436\\).",
        "misconceptionId": "G8-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(42\\,436\\)",
        "correct": true,
        "feedback": "Correct. Year \\(1\\) turns \\(40\\,000\\) into \\(40\\,000 × 1.03 = 41\\,200\\), and year \\(2\\) grows that new number: \\(41\\,200 × 1.03 = 42\\,436\\)."
      },
      {
        "text": "\\(42\\,400\\)",
        "correct": false,
        "feedback": "Chose \\(42\\,400\\). Used the same ₹ \\(1\\,200\\) for both years \\((40\\,000 + 1\\,200 + 1\\,200 = 42\\,400)\\), but the second year's \\(3\\%\\) is worked on \\(41\\,200\\), which is \\(1\\,236\\), so the total is \\(42\\,436\\).",
        "misconceptionId": "G8-PERCENT:w5-D"
      }
    ],
    "retryHint": "Work out one year at a time, and think about which number the second year's growth is taken from.",
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:w5-A",
        "description": "Chose \\(2\\,436\\)",
        "rootCause": "Wrong Value Reported — Found the total growth, \\(42\\,436 − 40\\,000 = 2\\,436\\), but the question asks how many people live there.",
        "remediation": "So \\(40\\,000 + 2\\,436 = 42\\,436\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-B",
        "description": "Chose \\(41\\,200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after the first year: \\(40\\,000 × 1.03 = 41\\,200\\) is only where the district stood a year earlier.",
        "remediation": "One more year of \\(3\\%\\) growth is still to come, and \\(41\\,200 × 1.03 = 42\\,436\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w5-D",
        "description": "Chose \\(42\\,400\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the same ₹ \\(1\\,200\\) for both years \\((40\\,000 + 1\\,200 + 1\\,200 = 42\\,400)\\), but the second year's \\(3\\%\\) is worked on \\(41\\,200\\), which is \\(1\\,236\\), so the total is \\(42\\,436\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A shop mixes \\(4\\) kilograms of mix with \\(20\\%\\) nuts and \\(1\\) kilogram of mix with \\(50\\%\\) nuts. What percent of the mixture is nuts?",
    "options": [
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Took the plain mean of \\(20\\%\\) and \\(50\\%\\), \\((20 + 50) ÷ 2 = 35\\), which ignores that there are \\(4\\) kilograms of the first mix and only \\(1\\) kilogram of the second.",
        "misconceptionId": "G8-PERCENT:w6-A"
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Added the two percentages, \\(20 + 50 = 70\\), but a mixture cannot hold a bigger percent of nuts than its richest part, which is \\(50\\%\\).",
        "misconceptionId": "G8-PERCENT:w6-B"
      },
      {
        "text": "\\(44\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44\\%\\). Swapped the amounts, so \\(4\\) kilograms had \\(50\\%\\) and \\(1\\) kilogram had \\(20\\%\\): \\(2 + 0.2 = 2.2\\) in \\(5\\) kilograms, which is \\(44\\%\\). The \\(4\\) kilograms is the \\(20\\%\\) mix.",
        "misconceptionId": "G8-PERCENT:w6-C"
      },
      {
        "text": "\\(26\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) of \\(4 = 0.8\\) and \\(50\\%\\) of \\(1 = 0.5\\) kilograms, so the nuts are \\(0.8 + 0.5 = 1.3\\) kilograms in \\(4 + 1 = 5\\) kilograms. Then \\(1.3 ÷ 5 = 0.26\\), which is \\(26\\%\\)."
      }
    ],
    "retryHint": "Find the nuts in each part separately, add them, then compare that with the whole weight of the mixture.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w6-A",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the plain mean of \\(20\\%\\) and \\(50\\%\\), \\((20 + 50) ÷ 2 = 35\\), which ignores that there are \\(4\\) kilograms of the first mix and only \\(1\\) kilogram of the second.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:w6-B",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two percentages, \\(20 + 50 = 70\\), but a mixture cannot hold a bigger percent of nuts than its richest part, which is \\(50\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:w6-C",
        "description": "Chose \\(44\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Swapped the amounts, so \\(4\\) kilograms had \\(50\\%\\) and \\(1\\) kilogram had \\(20\\%\\): \\(2 + 0.2 = 2.2\\) in \\(5\\) kilograms, which is \\(44\\%\\).",
        "remediation": "The \\(4\\) kilograms is the \\(20\\%\\) mix."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A pack of goods has a pre-tax price of ₹ \\(2\\,000\\). With a small local tax added, the bill comes to ₹ \\(2\\,050\\). What percent of the pre-tax price is the tax?",
    "options": [
      {
        "text": "\\(2.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The tax is ₹ \\(2\\,050\\) − ₹ \\(2\\,000\\) = ₹ \\(50\\), and ₹ \\(50\\) out of ₹ \\(2\\,000\\) is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\)."
      },
      {
        "text": "\\(0.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\%\\). Found the tax in rupees, ₹ \\(2\\,050\\) − ₹ \\(2\\,000\\) = ₹ \\(50\\), and divided it by \\(100\\) instead of by the price, \\(50 ÷ 100 = 0.5\\). The rate is the tax over the price: ₹ \\(50\\) out of ₹ \\(2\\,000\\) is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\).",
        "misconceptionId": "G8-WRONGOP:w7-B"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Divided the pre-tax price by the tax, ₹ \\(2\\,000\\) ÷ ₹ \\(50 = 40\\), the wrong way round. The tax is compared with the price: ₹ \\(50\\) out of ₹ \\(2\\,000\\) is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\).",
        "misconceptionId": "G8-ROUND:w7-C"
      },
      {
        "text": "\\(0.25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.25\\%\\). Found that the tax is \\(2.5\\) out of every \\(100\\) but wrote \\(0.25\\%\\), moving the decimal point one place the wrong way. The rate is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\).",
        "misconceptionId": "G8-PERCENT:w7-D"
      }
    ],
    "retryHint": "Work out the tax in rupees first, then ask what part of the pre-tax price it is.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding a tax rate from a bill.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w7-B",
        "description": "Chose \\(0.5\\%\\)",
        "rootCause": "Wrong Operation Substituted — Found the tax in rupees, ₹ \\(2\\,050\\) − ₹ \\(2\\,000\\) = ₹ \\(50\\), and divided it by \\(100\\) instead of by the price, \\(50 ÷ 100 = 0.5\\).",
        "remediation": "The rate is the tax over the price: ₹ \\(50\\) out of ₹ \\(2\\,000\\) is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\)."
      },
      {
        "misconceptionId": "G8-ROUND:w7-C",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the pre-tax price by the tax, ₹ \\(2\\,000\\) ÷ ₹ \\(50 = 40\\), the wrong way round.",
        "remediation": "The tax is compared with the price: ₹ \\(50\\) out of ₹ \\(2\\,000\\) is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-D",
        "description": "Chose \\(0.25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found that the tax is \\(2.5\\) out of every \\(100\\) but wrote \\(0.25\\%\\), moving the decimal point one place the wrong way.",
        "remediation": "The rate is \\(2.5\\) out of every \\(100\\), which is \\(2.5\\%\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Basket P holds \\(25\\) kilograms of fruit, and \\(5\\) kilograms are bruised. Basket Q holds \\(30\\) kilograms, and both baskets together are bruised at the same percent as P. How many kilograms are bruised altogether?",
    "options": [
      {
        "text": "\\(35\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(35\\) kilograms. Added the bruised kilograms of P to the weight of Q, \\(5 + 30 = 35\\), which mixes a bruised weight with a whole weight. Bruised fruit is \\(20\\%\\) of \\(55 = 11\\).",
        "misconceptionId": "G8-UNITARY:w8-A"
      },
      {
        "text": "\\(11\\) kilograms",
        "correct": true,
        "feedback": "Correct. In P, \\(5 ÷ 25 = 0.2\\), which is \\(20\\%\\). Both baskets hold \\(25 + 30 = 55\\) kilograms, bruised at the same \\(20\\%\\), and \\(20\\%\\) of \\(55 = 11\\), so \\(11\\) kilograms."
      },
      {
        "text": "\\(55\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(55\\) kilograms. Gave the weight of fruit in both baskets, \\(25 + 30 = 55\\), instead of the part of it that is bruised. The bruised part is \\(20\\%\\) of \\(55 = 11\\).",
        "misconceptionId": "G8-WRONGOP:w8-C"
      },
      {
        "text": "\\(6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6\\) kilograms. Found the bruised fruit in Q only, \\(20\\%\\) of \\(30 = 6\\), and left out the \\(5\\) kilograms already bruised in P. Together they come to \\(5 + 6 = 11\\).",
        "misconceptionId": "G8-PERCENT:w8-D"
      }
    ],
    "retryHint": "Find the percent bruised in basket P first, then use it for all of the fruit in both baskets.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITARY:w8-A",
        "description": "Chose \\(35\\) kilograms",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added the bruised kilograms of P to the weight of Q, \\(5 + 30 = 35\\), which mixes a bruised weight with a whole weight.",
        "remediation": "Bruised fruit is \\(20\\%\\) of \\(55 = 11\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w8-C",
        "description": "Chose \\(55\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Gave the weight of fruit in both baskets, \\(25 + 30 = 55\\), instead of the part of it that is bruised.",
        "remediation": "The bruised part is \\(20\\%\\) of \\(55 = 11\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w8-D",
        "description": "Chose \\(6\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Found the bruised fruit in Q only, \\(20\\%\\) of \\(30 = 6\\), and left out the \\(5\\) kilograms already bruised in P.",
        "remediation": "Together they come to \\(5 + 6 = 11\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A shopkeeper marks a bag \\(60\\%\\) above its cost price and allows a \\(25\\%\\) discount on the marked price. The customer pays \\(5\\%\\) GST on the discounted price, and the bill is ₹ \\(1\\,890\\). What was the cost price?",
    "options": [
      {
        "text": "₹ \\(900\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(900\\). Treated the discount as a third rise and multiplied \\(1.6 × 1.25 × 1.05 = 2.1\\), then divided ₹ \\(1\\,890 ÷ 2.1\\) = ₹ \\(900\\). The discount lowers the price and uses \\(0.75\\), so the multiplier is \\(1.6 × 0.75 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\).",
        "misconceptionId": "G8-RATIOPARTS:d1-A"
      },
      {
        "text": "₹ \\(1\\,500\\)",
        "correct": true,
        "feedback": "Correct. The cost is multiplied by \\(1.6\\) for the mark-up, by \\(0.75\\) for the discount and by \\(1.05\\) for the GST: \\(1.6 × 0.75 = 1.2\\) and \\(1.2 × 1.05 = 1.26\\). So the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\). Check: ₹ \\(1\\,500 × 1.26\\) = ₹ \\(1\\,890\\)."
      },
      {
        "text": "₹ \\(1\\,350\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,350\\). Combined the changes by adding the percents, \\(60\\% − 25\\% + 5\\% = 40\\%\\), and divided ₹ \\(1\\,890 ÷ 1.4\\) = ₹ \\(1\\,350\\). Each change is taken of a different price, so the multipliers are multiplied: \\(1.6 × 0.75 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\).",
        "misconceptionId": "G8-PERCENT:d1-C"
      },
      {
        "text": "₹ \\(1\\,575\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,575\\). Left the GST out of the working and divided ₹ \\(1\\,890 ÷ 1.2\\) = ₹ \\(1\\,575\\). The bill includes \\(5\\%\\) GST on the discounted price, so the multiplier is \\(1.2 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\).",
        "misconceptionId": "G8-PERCENT:d1-D"
      }
    ],
    "backward": "Stage 9 Chapter 3 gives repeated multipliers; dividing back, GST, profit and discount are extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d1-A",
        "description": "Chose ₹ \\(900\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Treated the discount as a third rise and multiplied \\(1.6 × 1.25 × 1.05 = 2.1\\), then divided ₹ \\(1\\,890 ÷ 2.1\\) = ₹ \\(900\\).",
        "remediation": "The discount lowers the price and uses \\(0.75\\), so the multiplier is \\(1.6 × 0.75 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-C",
        "description": "Chose ₹ \\(1\\,350\\)",
        "rootCause": "Percentage Read as a Plain Number — Combined the changes by adding the percents, \\(60\\% − 25\\% + 5\\% = 40\\%\\), and divided ₹ \\(1\\,890 ÷ 1.4\\) = ₹ \\(1\\,350\\).",
        "remediation": "Each change is taken of a different price, so the multipliers are multiplied: \\(1.6 × 0.75 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-D",
        "description": "Chose ₹ \\(1\\,575\\)",
        "rootCause": "Percentage Read as a Plain Number — Left the GST out of the working and divided ₹ \\(1\\,890 ÷ 1.2\\) = ₹ \\(1\\,575\\).",
        "remediation": "The bill includes \\(5\\%\\) GST on the discounted price, so the multiplier is \\(1.2 × 1.05 = 1.26\\) and the cost is ₹ \\(1\\,890 ÷ 1.26\\) = ₹ \\(1\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A mixer-grinder marked ₹ \\(2\\,500\\) gets a \\(20\\%\\) discount, and then a further \\(20\\%\\) off the reduced price. \\(18\\%\\) GST is then charged on the final price. What is the bill?",
    "options": [
      {
        "text": "₹ \\(1\\,888\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(2\\,500 × 0.8\\) = ₹ \\(2\\,000\\), then ₹ \\(2\\,000 × 0.8\\) = ₹ \\(1\\,600\\). The GST is \\(18\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(288\\), so the bill is ₹ \\(1\\,600\\) + ₹ \\(288\\) = ₹ \\(1\\,888\\)."
      },
      {
        "text": "₹ \\(1\\,770\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,770\\). Added the two discounts to make \\(40\\%\\) and took that off ₹ \\(2\\,500\\): ₹ \\(2\\,500 × 0.6\\) = ₹ \\(1\\,500\\), then ₹ \\(1\\,500 × 1.18\\) = ₹ \\(1\\,770\\). The second \\(20\\%\\) comes off the reduced price ₹ \\(2\\,000\\), so after both discounts the price is ₹ \\(1\\,600\\).",
        "misconceptionId": "G8-PERCENT:d2-B"
      },
      {
        "text": "₹ \\(1\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,600\\). Stopped after the two discounts and left the GST out: ₹ \\(2\\,500 × 0.8 × 0.8\\) = ₹ \\(1\\,600\\). The bill includes the GST, which is \\(18\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(288\\).",
        "misconceptionId": "G8-RATIOPARTS:d2-C"
      },
      {
        "text": "₹ \\(2\\,050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,050\\). Charged the GST on the marked price: \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(450\\), and ₹ \\(1\\,600\\) + ₹ \\(450\\) = ₹ \\(2\\,050\\). GST is charged on the price actually paid, ₹ \\(1\\,600\\), so it is ₹ \\(288\\).",
        "misconceptionId": "G8-PERCENT:d2-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; discount and GST are extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d2-B",
        "description": "Chose ₹ \\(1\\,770\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two discounts to make \\(40\\%\\) and took that off ₹ \\(2\\,500\\): ₹ \\(2\\,500 × 0.6\\) = ₹ \\(1\\,500\\), then ₹ \\(1\\,500 × 1.18\\) = ₹ \\(1\\,770\\).",
        "remediation": "The second \\(20\\%\\) comes off the reduced price ₹ \\(2\\,000\\), so after both discounts the price is ₹ \\(1\\,600\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d2-C",
        "description": "Chose ₹ \\(1\\,600\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Stopped after the two discounts and left the GST out: ₹ \\(2\\,500 × 0.8 × 0.8\\) = ₹ \\(1\\,600\\).",
        "remediation": "The bill includes the GST, which is \\(18\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(288\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d2-D",
        "description": "Chose ₹ \\(2\\,050\\)",
        "rootCause": "Percentage Read as a Plain Number — Charged the GST on the marked price: \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(450\\), and ₹ \\(1\\,600\\) + ₹ \\(450\\) = ₹ \\(2\\,050\\).",
        "remediation": "GST is charged on the price actually paid, ₹ \\(1\\,600\\), so it is ₹ \\(288\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A shop gives a \\(20\\%\\) discount on the marked price and then adds \\(18\\%\\) GST to the discounted price. A customer pays ₹ \\(3\\,304\\) in all. What was the marked price?",
    "options": [
      {
        "text": "₹ \\(3\\,360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,360\\). Divided by \\(1.18\\) to get ₹ \\(2\\,800\\) and then added \\(20\\%\\) of that back, ₹ \\(2\\,800 × 1.2\\) = ₹ \\(3\\,360\\). The \\(20\\%\\) was taken off the marked price, so divide by \\(0.8\\): ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\).",
        "misconceptionId": "G8-PERCENT:d3-A"
      },
      {
        "text": "₹ \\(2\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,800\\). Removed the GST, ₹ \\(3\\,304 ÷ 1.18\\) = ₹ \\(2\\,800\\), and stopped there. That is the discounted price, not the marked price; ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\).",
        "misconceptionId": "G8-SHIFT10:d3-B"
      },
      {
        "text": "₹ \\(4\\,130\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,130\\). Divided by \\(0.8\\) to undo the discount, ₹ \\(3\\,304 ÷ 0.8\\) = ₹ \\(4\\,130\\), but left the GST in. The GST must come out first: ₹ \\(3\\,304 ÷ 1.18\\) = ₹ \\(2\\,800\\), and ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\).",
        "misconceptionId": "G8-INVERSE:d3-C"
      },
      {
        "text": "₹ \\(3\\,500\\)",
        "correct": true,
        "feedback": "Correct. The total is the discounted price times \\(1.18\\), so the discounted price is ₹ \\(3\\,304 ÷ 1.18\\) = ₹ \\(2\\,800\\); that is \\(80\\%\\) of the marked price, so the marked price is ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\)."
      }
    ],
    "backward": "Stage 8 8Nf.05 covers the multiplier; working back from a total with GST is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d3-A",
        "description": "Chose ₹ \\(3\\,360\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(1.18\\) to get ₹ \\(2\\,800\\) and then added \\(20\\%\\) of that back, ₹ \\(2\\,800 × 1.2\\) = ₹ \\(3\\,360\\).",
        "remediation": "The \\(20\\%\\) was taken off the marked price, so divide by \\(0.8\\): ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\)."
      },
      {
        "misconceptionId": "G8-SHIFT10:d3-B",
        "description": "Chose ₹ \\(2\\,800\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Removed the GST, ₹ \\(3\\,304 ÷ 1.18\\) = ₹ \\(2\\,800\\), and stopped there.",
        "remediation": "That is the discounted price, not the marked price; ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\)."
      },
      {
        "misconceptionId": "G8-INVERSE:d3-C",
        "description": "Chose ₹ \\(4\\,130\\)",
        "rootCause": "Inverse Operation Not Used to Check — Divided by \\(0.8\\) to undo the discount, ₹ \\(3\\,304 ÷ 0.8\\) = ₹ \\(4\\,130\\), but left the GST in.",
        "remediation": "The GST must come out first: ₹ \\(3\\,304 ÷ 1.18\\) = ₹ \\(2\\,800\\), and ₹ \\(2\\,800 ÷ 0.8\\) = ₹ \\(3\\,500\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Gita puts ₹ \\(8\\,000\\) into a stall for \\(9\\) months and Hari puts in ₹ \\(6\\,000\\) for \\(3\\) months. The profit is \\(12\\%\\) of the total money they put in, shared by investment and time. How much does Gita get?",
    "options": [
      {
        "text": "₹ \\(960\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(960\\). Shared the profit by the money only, \\(8\\,000 : 6\\,000\\) is \\(4 : 3\\), so \\(1\\,680 ÷ 7 = 240\\) and \\(4 × 240 = 960\\), and ignored the months.",
        "misconceptionId": "G8-INCOMPLETE:d4-A"
      },
      {
        "text": "₹ \\(1\\,260\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,260\\). Shared the profit by the months only, \\(9 : 3\\) is \\(3 : 1\\), so \\(1\\,680 ÷ 4 = 420\\) and \\(3 × 420 = 1\\,260\\), and ignored the money.",
        "misconceptionId": "G8-INCOMPLETE:d4-B"
      },
      {
        "text": "₹ \\(1\\,344\\)",
        "correct": true,
        "feedback": "Correct. The money put in is \\(8\\,000 + 6\\,000 = 14\\,000\\), and \\(12\\%\\) of ₹ \\(14\\,000\\) = ₹ \\(1\\,680\\). Gita has \\(8\\,000 × 9 = 72\\,000\\) and Hari has \\(6\\,000 × 3 = 18\\,000\\), so the shares are \\(4 : 1\\), which is \\(5\\) parts. One part is \\(1\\,680 ÷ 5 = 336\\), so Gita gets \\(4 × 336 = 1\\,344\\)."
      },
      {
        "text": "₹ \\(336\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(336\\). Found the value of one part of the profit, \\(1\\,680 ÷ 5 = 336\\), and gave it as Gita's share, but she has \\(4\\) parts, so she gets \\(4 × 336 = 1\\,344\\).",
        "misconceptionId": "G8-RATIOPARTS:d4-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 for the percentage of an amount; the share that depends on time is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-A",
        "description": "Chose ₹ \\(960\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the profit by the money only, \\(8\\,000 : 6\\,000\\) is \\(4 : 3\\), so \\(1\\,680 ÷ 7 = 240\\) and \\(4 × 240 = 960\\), and ignored the months.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d4-B",
        "description": "Chose ₹ \\(1\\,260\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the profit by the months only, \\(9 : 3\\) is \\(3 : 1\\), so \\(1\\,680 ÷ 4 = 420\\) and \\(3 × 420 = 1\\,260\\), and ignored the money.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d4-D",
        "description": "Chose ₹ \\(336\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the value of one part of the profit, \\(1\\,680 ÷ 5 = 336\\), and gave it as Gita's share, but she has \\(4\\) parts, so she gets \\(4 × 336 = 1\\,344\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Ritu and Sana deposit ₹ \\(16\\,000\\) for \\(1\\) year at \\(10\\%\\) a year, compounded half-yearly. The interest is shared between them in the ratio \\(1 : 4\\). How much does Sana, who gets the larger share, receive?",
    "options": [
      {
        "text": "₹ \\(328\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(328\\). Gave one part of the ratio, ₹ \\(1\\,640 ÷ 5\\) = ₹ \\(328\\), which is Ritu's smaller share. Sana has \\(4\\) of the \\(5\\) parts, and \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\).",
        "misconceptionId": "G8-RATIO:d5-A"
      },
      {
        "text": "₹ \\(1\\,280\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,280\\). Took \\(10\\%\\) of ₹ \\(16\\,000\\) = ₹ \\(1\\,600\\) as the year's interest, with no interest on interest, and shared it: ₹ \\(1\\,600 ÷ 5\\) = ₹ \\(320\\) and \\(4\\) × ₹ \\(320\\) = ₹ \\(1\\,280\\). The second half-year earns on ₹ \\(16\\,800\\), so the interest is ₹ \\(1\\,640\\) and Sana gets \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\).",
        "misconceptionId": "G8-PERCENT:d5-B"
      },
      {
        "text": "₹ \\(1\\,312\\)",
        "correct": true,
        "feedback": "Correct. Each half-year earns \\(5\\%\\): ₹ \\(16\\,000 × 1.05\\) = ₹ \\(16\\,800\\) and ₹ \\(16\\,800 × 1.05\\) = ₹ \\(17\\,640\\), so the interest is ₹ \\(17\\,640\\) − ₹ \\(16\\,000\\) = ₹ \\(1\\,640\\). The ratio \\(1 : 4\\) has \\(5\\) parts, ₹ \\(1\\,640 ÷ 5\\) = ₹ \\(328\\), so Sana gets \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\)."
      },
      {
        "text": "₹ \\(14\\,112\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\,112\\). Shared the whole amount instead of the interest: ₹ \\(17\\,640 ÷ 5\\) = ₹ \\(3\\,528\\) and \\(4\\) × ₹ \\(3\\,528\\) = ₹ \\(14\\,112\\). Only the interest of ₹ \\(1\\,640\\) is shared, so Sana gets \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\).",
        "misconceptionId": "G8-WRONGOP:d5-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers half-yearly compounding; Stage 8 8Nf.10 and 8Nf.11 cover sharing an amount in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:d5-A",
        "description": "Chose ₹ \\(328\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Gave one part of the ratio, ₹ \\(1\\,640 ÷ 5\\) = ₹ \\(328\\), which is Ritu's smaller share.",
        "remediation": "Sana has \\(4\\) of the \\(5\\) parts, and \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d5-B",
        "description": "Chose ₹ \\(1\\,280\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of ₹ \\(16\\,000\\) = ₹ \\(1\\,600\\) as the year's interest, with no interest on interest, and shared it: ₹ \\(1\\,600 ÷ 5\\) = ₹ \\(320\\) and \\(4\\) × ₹ \\(320\\) = ₹ \\(1\\,280\\).",
        "remediation": "The second half-year earns on ₹ \\(16\\,800\\), so the interest is ₹ \\(1\\,640\\) and Sana gets \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d5-D",
        "description": "Chose ₹ \\(14\\,112\\)",
        "rootCause": "Wrong Operation Substituted — Shared the whole amount instead of the interest: ₹ \\(17\\,640 ÷ 5\\) = ₹ \\(3\\,528\\) and \\(4\\) × ₹ \\(3\\,528\\) = ₹ \\(14\\,112\\).",
        "remediation": "Only the interest of ₹ \\(1\\,640\\) is shared, so Sana gets \\(4\\) × ₹ \\(328\\) = ₹ \\(1\\,312\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A learner finds the compound interest on ₹ \\(8\\,000\\) at \\(5\\%\\) a year for \\(2\\) years, then shares it equally between \\(2\\) children. Which line contains the first mistake? Line \\(1\\): ₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\) Line \\(2\\): ₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\) Line \\(3\\): ₹ \\(8\\,820\\) − ₹ \\(8\\,000\\) = ₹ \\(920\\) Line \\(4\\): ₹ \\(920 ÷ 2\\) = ₹ \\(460\\)",
    "options": [
      {
        "text": "Line \\(3\\) (₹ \\(8\\,820\\) − ₹ \\(8\\,000\\) = ₹ \\(920\\))",
        "correct": true,
        "feedback": "Correct. The interest is the amount minus the principal, ₹ \\(8\\,820\\) − ₹ \\(8\\,000\\) = ₹ \\(820\\), not ₹ \\(920\\). Line \\(3\\) is the first false line, and Line \\(4\\) then halves the wrong figure correctly."
      },
      {
        "text": "Line \\(2\\) (₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\)). Thought the second year should use ₹ \\(8\\,000\\) again, but compounding takes \\(5\\%\\) of ₹ \\(8\\,400\\): \\(5\\%\\) of ₹ \\(8\\,400\\) = ₹ \\(420\\) and ₹ \\(8\\,400\\) + ₹ \\(420\\) = ₹ \\(8\\,820\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-PERCENT:d6-B"
      },
      {
        "text": "Line \\(1\\) (₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\)). Doubted the multiplier \\(1.05\\), but \\(5\\%\\) of ₹ \\(8\\,000\\) = ₹ \\(400\\) and ₹ \\(8\\,000\\) + ₹ \\(400\\) = ₹ \\(8\\,400\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERCENT:d6-C"
      },
      {
        "text": "Line \\(4\\) (₹ \\(920 ÷ 2\\) = ₹ \\(460\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (₹ \\(920 ÷ 2\\) = ₹ \\(460\\)). Blamed the last line because the shares look odd, but ₹ \\(920 ÷ 2\\) = ₹ \\(460\\) is right for the interest in Line \\(3\\). The wrong interest was already written in Line \\(3\\).",
        "misconceptionId": "G8-RATIOPARTS:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers compound interest worked as an amount less the principal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d6-B",
        "description": "Chose Line \\(2\\) (₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\))",
        "rootCause": "Percentage Read as a Plain Number — Thought the second year should use ₹ \\(8\\,000\\) again, but compounding takes \\(5\\%\\) of ₹ \\(8\\,400\\): \\(5\\%\\) of ₹ \\(8\\,400\\) = ₹ \\(420\\) and ₹ \\(8\\,400\\) + ₹ \\(420\\) = ₹ \\(8\\,820\\), so Line \\(2\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d6-C",
        "description": "Chose Line \\(1\\) (₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\))",
        "rootCause": "Percentage Read as a Plain Number — Doubted the multiplier \\(1.05\\), but \\(5\\%\\) of ₹ \\(8\\,000\\) = ₹ \\(400\\) and ₹ \\(8\\,000\\) + ₹ \\(400\\) = ₹ \\(8\\,400\\), so Line \\(1\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d6-D",
        "description": "Chose Line \\(4\\) (₹ \\(920 ÷ 2\\) = ₹ \\(460\\))",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Blamed the last line because the shares look odd, but ₹ \\(920 ÷ 2\\) = ₹ \\(460\\) is right for the interest in Line \\(3\\).",
        "remediation": "The wrong interest was already written in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A jacket is marked ₹ \\(2\\,000\\) and sold at a \\(50\\%\\) discount. GST at \\(18\\%\\) is then charged on the discounted price. The GST charged is what percent of the marked price?",
    "options": [
      {
        "text": "\\(18\\%\\)",
        "correct": false,
        "feedback": "Chose \\(18\\%\\). Gave the GST rate as the answer, but the \\(18\\%\\) is taken of the discounted price and not of the marked price. The GST is ₹ \\(180\\), and ₹ \\(180\\) ÷ ₹ \\(2\\,000 = 0.09\\), which is \\(9\\%\\).",
        "misconceptionId": "G8-PERCENT:d7-A"
      },
      {
        "text": "\\(9\\%\\)",
        "correct": true,
        "feedback": "Correct. The discounted price is ₹ \\(2\\,000 × 0.5\\) = ₹ \\(1\\,000\\). The GST is \\(18\\%\\) of ₹ \\(1\\,000\\) = ₹ \\(180\\), and ₹ \\(180\\) ÷ ₹ \\(2\\,000 = 0.09\\), which is \\(9\\%\\) of the marked price."
      },
      {
        "text": "\\(59\\%\\)",
        "correct": false,
        "feedback": "Chose \\(59\\%\\). Found the whole bill, \\(1.18 × 0.5 = 0.59\\), and gave it as a percent of the marked price. That is the price plus the GST, but only the GST is asked for: \\(0.59 − 0.5 = 0.09\\), which is \\(9\\%\\).",
        "misconceptionId": "G8-PERCENT:d7-C"
      },
      {
        "text": "\\(68\\%\\)",
        "correct": false,
        "feedback": "Chose \\(68\\%\\). Added the discount and the GST rate, \\(50\\% + 18\\% = 68\\%\\), as if both were taken of the same price. The GST is \\(18\\%\\) of the discounted ₹ \\(1\\,000\\), which is ₹ \\(180\\), and ₹ \\(180\\) is \\(9\\%\\) of ₹ \\(2\\,000\\).",
        "misconceptionId": "G8-PERCENT:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a percentage of a percentage or GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d7-A",
        "description": "Chose \\(18\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the GST rate as the answer, but the \\(18\\%\\) is taken of the discounted price and not of the marked price.",
        "remediation": "The GST is ₹ \\(180\\), and ₹ \\(180\\) ÷ ₹ \\(2\\,000 = 0.09\\), which is \\(9\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-C",
        "description": "Chose \\(59\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the whole bill, \\(1.18 × 0.5 = 0.59\\), and gave it as a percent of the marked price.",
        "remediation": "That is the price plus the GST, but only the GST is asked for: \\(0.59 − 0.5 = 0.09\\), which is \\(9\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-D",
        "description": "Chose \\(68\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the discount and the GST rate, \\(50\\% + 18\\% = 68\\%\\), as if both were taken of the same price.",
        "remediation": "The GST is \\(18\\%\\) of the discounted ₹ \\(1\\,000\\), which is ₹ \\(180\\), and ₹ \\(180\\) is \\(9\\%\\) of ₹ \\(2\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A dealer buys a bicycle for ₹ \\(9\\,000\\), pays \\(5\\%\\) GST on that price and ₹ \\(500\\) for carriage. He sells it at a profit of \\(10\\%\\) on his total cost. What is the selling price?",
    "options": [
      {
        "text": "₹ \\(10\\,850\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,850\\). Took the \\(10\\%\\) profit on the purchase price only: \\(10\\%\\) of ₹ \\(9\\,000\\) = ₹ \\(900\\), and ₹ \\(9\\,950\\) + ₹ \\(900\\) = ₹ \\(10\\,850\\). The profit is on the total cost: \\(10\\%\\) of ₹ \\(9\\,950\\) = ₹ \\(995\\).",
        "misconceptionId": "G8-PERCENT:d8-A"
      },
      {
        "text": "₹ \\(10\\,450\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,450\\). Left the GST out of the cost: ₹ \\(9\\,500 × 1.1\\) = ₹ \\(10\\,450\\). The GST of ₹ \\(450\\) was paid by the dealer, so it is part of the cost: ₹ \\(9\\,950 × 1.1\\) = ₹ \\(10\\,945\\).",
        "misconceptionId": "G8-RATIOPARTS:d8-B"
      },
      {
        "text": "₹ \\(10\\,395\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,395\\). Left the carriage out of the cost: ₹ \\(9\\,450 × 1.1\\) = ₹ \\(10\\,395\\). The ₹ \\(500\\) was spent too, so the cost is ₹ \\(9\\,950\\) and ₹ \\(9\\,950 × 1.1\\) = ₹ \\(10\\,945\\).",
        "misconceptionId": "G8-OTHER:d8-C"
      },
      {
        "text": "₹ \\(10\\,945\\)",
        "correct": true,
        "feedback": "Correct. GST is \\(5\\%\\) of ₹ \\(9\\,000\\) = ₹ \\(450\\), so the total cost is ₹ \\(9\\,000\\) + ₹ \\(450\\) + ₹ \\(500\\) = ₹ \\(9\\,950\\). With a \\(10\\%\\) profit the selling price is ₹ \\(9\\,950 × 1.1\\) = ₹ \\(10\\,945\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers overheads and GST in a cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d8-A",
        "description": "Chose ₹ \\(10\\,850\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(10\\%\\) profit on the purchase price only: \\(10\\%\\) of ₹ \\(9\\,000\\) = ₹ \\(900\\), and ₹ \\(9\\,950\\) + ₹ \\(900\\) = ₹ \\(10\\,850\\).",
        "remediation": "The profit is on the total cost: \\(10\\%\\) of ₹ \\(9\\,950\\) = ₹ \\(995\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d8-B",
        "description": "Chose ₹ \\(10\\,450\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Left the GST out of the cost: ₹ \\(9\\,500 × 1.1\\) = ₹ \\(10\\,450\\).",
        "remediation": "The GST of ₹ \\(450\\) was paid by the dealer, so it is part of the cost: ₹ \\(9\\,950 × 1.1\\) = ₹ \\(10\\,945\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d8-C",
        "description": "Chose ₹ \\(10\\,395\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Left the carriage out of the cost: ₹ \\(9\\,450 × 1.1\\) = ₹ \\(10\\,395\\).",
        "remediation": "The ₹ \\(500\\) was spent too, so the cost is ₹ \\(9\\,950\\) and ₹ \\(9\\,950 × 1.1\\) = ₹ \\(10\\,945\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A canteen bill has ₹ \\(2\\,000\\) of snacks taxed at \\(5\\%\\) and ₹ \\(1\\,400\\) of lunch boxes taxed at \\(18\\%\\). Two classes share the total bill in the ratio \\(5 : 3\\). What does the class with the larger share pay?",
    "options": [
      {
        "text": "₹ \\(3\\,752\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,752\\). Found the total bill, ₹ \\(2\\,100\\) + ₹ \\(1\\,652\\) = ₹ \\(3\\,752\\), and did not share it. The larger share is \\(5\\) of \\(8\\) equal parts: ₹ \\(3\\,752 ÷ 8 × 5\\) = ₹ \\(2\\,345\\).",
        "misconceptionId": "G8-RATIOPARTS:d9-A"
      },
      {
        "text": "₹ \\(1\\,407\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,407\\). Took the smaller share, ₹ \\(3\\,752 ÷ 8 × 3\\) = ₹ \\(1\\,407\\), when the larger share was asked. The larger share is \\(5\\) parts: ₹ \\(469 × 5\\) = ₹ \\(2\\,345\\).",
        "misconceptionId": "G8-COMPARE:d9-B"
      },
      {
        "text": "₹ \\(2\\,507.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,507.50\\). Applied the larger slab to the whole bill, ₹ \\(3\\,400 × 1.18\\) = ₹ \\(4\\,012\\), and then took \\(5\\) of \\(8\\) parts, ₹ \\(4\\,012 ÷ 8 × 5\\) = ₹ \\(2\\,507.50\\). Each lot has its own slab: ₹ \\(2\\,100\\) + ₹ \\(1\\,652\\) = ₹ \\(3\\,752\\).",
        "misconceptionId": "G8-WRONGQ:d9-C"
      },
      {
        "text": "₹ \\(2\\,345\\)",
        "correct": true,
        "feedback": "Correct. The snacks cost ₹ \\(2\\,000 × 1.05\\) = ₹ \\(2\\,100\\) and the lunch boxes ₹ \\(1\\,400 × 1.18\\) = ₹ \\(1\\,652\\), so the bill is ₹ \\(3\\,752\\). The ratio \\(5 : 3\\) has \\(8\\) parts, ₹ \\(3\\,752 ÷ 8\\) = ₹ \\(469\\) a part, so the larger share is ₹ \\(469 × 5\\) = ₹ \\(2\\,345\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a bill with two slabs; sharing in a ratio is Stage 8 8Nf.10 and 8Nf.11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d9-A",
        "description": "Chose ₹ \\(3\\,752\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the total bill, ₹ \\(2\\,100\\) + ₹ \\(1\\,652\\) = ₹ \\(3\\,752\\), and did not share it.",
        "remediation": "The larger share is \\(5\\) of \\(8\\) equal parts: ₹ \\(3\\,752 ÷ 8 × 5\\) = ₹ \\(2\\,345\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d9-B",
        "description": "Chose ₹ \\(1\\,407\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller share, ₹ \\(3\\,752 ÷ 8 × 3\\) = ₹ \\(1\\,407\\), when the larger share was asked.",
        "remediation": "The larger share is \\(5\\) parts: ₹ \\(469 × 5\\) = ₹ \\(2\\,345\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d9-C",
        "description": "Chose ₹ \\(2\\,507.50\\)",
        "rootCause": "Wrong Value Reported — Applied the larger slab to the whole bill, ₹ \\(3\\,400 × 1.18\\) = ₹ \\(4\\,012\\), and then took \\(5\\) of \\(8\\) parts, ₹ \\(4\\,012 ÷ 8 × 5\\) = ₹ \\(2\\,507.50\\).",
        "remediation": "Each lot has its own slab: ₹ \\(2\\,100\\) + ₹ \\(1\\,652\\) = ₹ \\(3\\,752\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Ravi starts a shop with ₹ \\(7\\,000\\). After \\(3\\) months Seema joins with ₹ \\(12\\,000\\). At the year's end the profit is \\(8\\%\\) of the total money put in, shared by investment and time. How much does Seema get?",
    "options": [
      {
        "text": "₹ \\(456\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(456\\). Used Seema's \\(3\\) months of absence as her time. Counting money in thousands, Ravi is \\(7 × 12 = 84\\) and Seema is \\(12 × 3 = 36\\), so the ratio \\(84 : 36\\) is \\(7 : 3\\), and \\(1\\,520 ÷ 10 = 152\\) and \\(3 × 152 = 456\\).",
        "misconceptionId": "G8-RATIO:d10-A"
      },
      {
        "text": "₹ \\(665\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(665\\). Gave Ravi's share, \\(7 × 95 = 665\\), instead of Seema's \\(9\\) parts of \\(95\\). The ratio of the two products has \\(7\\) parts for Ravi and \\(9\\) for Seema.",
        "misconceptionId": "G8-WRONGOP:d10-B"
      },
      {
        "text": "₹ \\(855\\)",
        "correct": true,
        "feedback": "Correct. The money put in is \\(7\\,000 + 12\\,000 = 19\\,000\\), and \\(8\\%\\) of ₹ \\(19\\,000\\) = ₹ \\(1\\,520\\). Counting money in thousands, Ravi is \\(7 × 12 = 84\\) and Seema is in for \\(12 − 3 = 9\\) months, \\(12 × 9 = 108\\). So \\(84 : 108\\) is \\(7 : 9\\), which is \\(16\\) parts. One part is \\(1\\,520 ÷ 16 = 95\\), so Seema gets \\(9 × 95 = 855\\)."
      },
      {
        "text": "₹ \\(960\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(960\\). Took \\(8\\%\\) of Seema's own money, \\(8\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(960\\), as her share. The profit is \\(8\\%\\) of all the money put in, and it must then be shared by money times months.",
        "misconceptionId": "G8-PERCENT:d10-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 for the percentage of an amount; the share of a partner who joins late is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:d10-A",
        "description": "Chose ₹ \\(456\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Used Seema's \\(3\\) months of absence as her time.",
        "remediation": "Counting money in thousands, Ravi is \\(7 × 12 = 84\\) and Seema is \\(12 × 3 = 36\\), so the ratio \\(84 : 36\\) is \\(7 : 3\\), and \\(1\\,520 ÷ 10 = 152\\) and \\(3 × 152 = 456\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d10-B",
        "description": "Chose ₹ \\(665\\)",
        "rootCause": "Wrong Operation Substituted — Gave Ravi's share, \\(7 × 95 = 665\\), instead of Seema's \\(9\\) parts of \\(95\\).",
        "remediation": "The ratio of the two products has \\(7\\) parts for Ravi and \\(9\\) for Seema."
      },
      {
        "misconceptionId": "G8-PERCENT:d10-D",
        "description": "Chose ₹ \\(960\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(8\\%\\) of Seema's own money, \\(8\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(960\\), as her share.",
        "remediation": "The profit is \\(8\\%\\) of all the money put in, and it must then be shared by money times months."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Hema deposits ₹ \\(10\\,000\\) for \\(3\\) years at \\(10\\%\\) a year, compounded annually. She then pays for a tablet marked ₹ \\(16\\,000\\), with a \\(30\\%\\) discount, out of the amount. How much money is left?",
    "options": [
      {
        "text": "₹ \\(2\\,110\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(10\\,000 × 1.1\\) = ₹ \\(11\\,000\\), ₹ \\(11\\,000 × 1.1\\) = ₹ \\(12\\,100\\) and ₹ \\(12\\,100 × 1.1\\) = ₹ \\(13\\,310\\). The discount is \\(30\\%\\) of ₹ \\(16\\,000\\) = ₹ \\(4\\,800\\), so the price is ₹ \\(16\\,000\\) − ₹ \\(4\\,800\\) = ₹ \\(11\\,200\\), and ₹ \\(13\\,310\\) − ₹ \\(11\\,200\\) = ₹ \\(2\\,110\\)."
      },
      {
        "text": "₹ \\(2\\,690\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,690\\). Compared the amount with the marked price and ignored the discount: ₹ \\(16\\,000\\) − ₹ \\(13\\,310\\) = ₹ \\(2\\,690\\). With \\(30\\%\\) off the price is ₹ \\(11\\,200\\), so ₹ \\(13\\,310\\) − ₹ \\(11\\,200\\) = ₹ \\(2\\,110\\) is left.",
        "misconceptionId": "G8-INCOMPLETE:d11-B"
      },
      {
        "text": "₹ \\(1\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,800\\). Used simple interest, \\(3\\) × ₹ \\(1\\,000\\) = ₹ \\(3\\,000\\), so the amount ₹ \\(13\\,000\\), and ₹ \\(13\\,000\\) − ₹ \\(11\\,200\\) = ₹ \\(1\\,800\\). Interest is added to the growing amount, which reaches ₹ \\(13\\,310\\), so ₹ \\(2\\,110\\) is left.",
        "misconceptionId": "G8-PCTCHANGE:d11-C"
      },
      {
        "text": "₹ \\(8\\,510\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\,510\\). Took the discount itself, \\(30\\%\\) of ₹ \\(16\\,000\\) = ₹ \\(4\\,800\\), as the price paid, so ₹ \\(13\\,310\\) − ₹ \\(4\\,800\\) = ₹ \\(8\\,510\\). The price paid is ₹ \\(16\\,000\\) − ₹ \\(4\\,800\\) = ₹ \\(11\\,200\\), which leaves ₹ \\(2\\,110\\).",
        "misconceptionId": "G8-PERCENT:d11-D"
      }
    ],
    "backward": "Stage 9 Chapter 3 covers the multiplier applied repeatedly and Stage 8 8Nf.05 the percentage of an amount; extended here beyond Stage 9 for compound interest, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d11-B",
        "description": "Chose ₹ \\(2\\,690\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the amount with the marked price and ignored the discount: ₹ \\(16\\,000\\) − ₹ \\(13\\,310\\) = ₹ \\(2\\,690\\).",
        "remediation": "With \\(30\\%\\) off the price is ₹ \\(11\\,200\\), so ₹ \\(13\\,310\\) − ₹ \\(11\\,200\\) = ₹ \\(2\\,110\\) is left."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d11-C",
        "description": "Chose ₹ \\(1\\,800\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Used simple interest, \\(3\\) × ₹ \\(1\\,000\\) = ₹ \\(3\\,000\\), so the amount ₹ \\(13\\,000\\), and ₹ \\(13\\,000\\) − ₹ \\(11\\,200\\) = ₹ \\(1\\,800\\).",
        "remediation": "Interest is added to the growing amount, which reaches ₹ \\(13\\,310\\), so ₹ \\(2\\,110\\) is left."
      },
      {
        "misconceptionId": "G8-PERCENT:d11-D",
        "description": "Chose ₹ \\(8\\,510\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the discount itself, \\(30\\%\\) of ₹ \\(16\\,000\\) = ₹ \\(4\\,800\\), as the price paid, so ₹ \\(13\\,310\\) − ₹ \\(4\\,800\\) = ₹ \\(8\\,510\\).",
        "remediation": "The price paid is ₹ \\(16\\,000\\) − ₹ \\(4\\,800\\) = ₹ \\(11\\,200\\), which leaves ₹ \\(2\\,110\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A shopkeeper marks an article \\(40\\%\\) above its cost price and then gives a \\(30\\%\\) discount on the marked price. Which ONE statement about the sale is true for every cost price?",
    "options": [
      {
        "text": "The shopkeeper gains \\(10\\%\\) on the cost price",
        "correct": false,
        "feedback": "Chose The shopkeeper gains \\(10\\%\\) on the cost price. Took \\(40 − 30 = 10\\) as the net gain, but the discount is taken on the marked price, which is already higher than the cost. For a cost of ₹ \\(100\\) the marked price is ₹ \\(140\\), the discount is \\(30\\%\\) of ₹ \\(140\\) = ₹ \\(42\\), and the sale is at ₹ \\(98\\).",
        "misconceptionId": "G8-RATIOPARTS:d12-A"
      },
      {
        "text": "The shopkeeper loses \\(2\\%\\) on the cost price",
        "correct": true,
        "feedback": "Correct. The marked price is \\(1.4\\) times the cost, and the sale is \\(0.7\\) times the marked price, so the sale is \\(1.4 × 0.7 = 0.98\\) of the cost. That is \\(98\\%\\) of the cost price, a loss of \\(2\\%\\), whatever the cost."
      },
      {
        "text": "The shopkeeper gains \\(2\\%\\) on the cost price",
        "correct": false,
        "feedback": "Chose The shopkeeper gains \\(2\\%\\) on the cost price. Found the multiplier \\(1.4 × 0.7 = 0.98\\) but read the \\(2\\) as a gain, though \\(0.98\\) is less than \\(1\\). For a cost of ₹ \\(100\\) the sale is at ₹ \\(98\\), which is below the cost.",
        "misconceptionId": "G8-PCTCHANGE:d12-C"
      },
      {
        "text": "The shopkeeper loses \\(2\\%\\) on the cost price only when the cost price is ₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose The shopkeeper loses \\(2\\%\\) on the cost price only when the cost price is ₹ \\(100\\). Tried ₹ \\(100\\) only, found a sale at ₹ \\(98\\), and took ₹ \\(100\\) to be special. For a cost of ₹ \\(200\\) the marked price is ₹ \\(280\\), the discount is \\(30\\%\\) of ₹ \\(280\\) = ₹ \\(84\\), and the sale at ₹ \\(196\\) is also \\(2\\%\\) below the cost.",
        "misconceptionId": "G8-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a mark-up followed by a discount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d12-A",
        "description": "Chose The shopkeeper gains \\(10\\%\\) on the cost price",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took \\(40 − 30 = 10\\) as the net gain, but the discount is taken on the marked price, which is already higher than the cost.",
        "remediation": "For a cost of ₹ \\(100\\) the marked price is ₹ \\(140\\), the discount is \\(30\\%\\) of ₹ \\(140\\) = ₹ \\(42\\), and the sale is at ₹ \\(98\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d12-C",
        "description": "Chose The shopkeeper gains \\(2\\%\\) on the cost price",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Found the multiplier \\(1.4 × 0.7 = 0.98\\) but read the \\(2\\) as a gain, though \\(0.98\\) is less than \\(1\\).",
        "remediation": "For a cost of ₹ \\(100\\) the sale is at ₹ \\(98\\), which is below the cost."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d12-D",
        "description": "Chose The shopkeeper loses \\(2\\%\\) on the cost price only when the cost price is ₹ \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried ₹ \\(100\\) only, found a sale at ₹ \\(98\\), and took ₹ \\(100\\) to be special.",
        "remediation": "For a cost of ₹ \\(200\\) the marked price is ₹ \\(280\\), the discount is \\(30\\%\\) of ₹ \\(280\\) = ₹ \\(84\\), and the sale at ₹ \\(196\\) is also \\(2\\%\\) below the cost."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A bank raises the yearly rate of simple interest from \\(8\\%\\) to \\(9\\%\\). The interest on ₹ \\(4\\,000\\) for one year rises by what percent?",
    "options": [
      {
        "text": "\\(1\\%\\)",
        "correct": false,
        "feedback": "Chose \\(1\\%\\). Gave the rise in the rate, \\(9\\% − 8\\% = 1\\%\\), as the percent change in the interest. The rate rose by \\(1\\) percentage point, but compared with the old rate of \\(8\\) that is \\(1 ÷ 8 × 100 = 12.5\\), so the interest rises by \\(12.5\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-A"
      },
      {
        "text": "\\(9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(9\\%\\). Took the new rate as the rise in the interest. The interest rises from ₹ \\(320\\) to ₹ \\(360\\), a rise of ₹ \\(40\\), and ₹ \\(40\\) ÷ ₹ \\(320 × 100 = 12.5\\), so the rise is \\(12.5\\%\\).",
        "misconceptionId": "G8-UNITARY:d13-B"
      },
      {
        "text": "\\(12.5\\%\\)",
        "correct": true,
        "feedback": "Correct. At \\(8\\%\\) the interest for one year is \\(8\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(320\\), and at \\(9\\%\\) it is \\(9\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(360\\). The rise is ₹ \\(360\\) − ₹ \\(320\\) = ₹ \\(40\\), and ₹ \\(40\\) ÷ ₹ \\(320 × 100 = 12.5\\), which is \\(12.5\\%\\)."
      },
      {
        "text": "\\(112.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(112.5\\%\\). Divided the new interest by the old, ₹ \\(360\\) ÷ ₹ \\(320 × 100 = 112.5\\), and gave that as the rise without taking away the \\(100\\%\\). The new interest is \\(112.5\\%\\) of the old, so the rise is \\(12.5\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers percentage points against a percent change or simple interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d13-A",
        "description": "Chose \\(1\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the rise in the rate, \\(9\\% − 8\\% = 1\\%\\), as the percent change in the interest.",
        "remediation": "The rate rose by \\(1\\) percentage point, but compared with the old rate of \\(8\\) that is \\(1 ÷ 8 × 100 = 12.5\\), so the interest rises by \\(12.5\\%\\)."
      },
      {
        "misconceptionId": "G8-UNITARY:d13-B",
        "description": "Chose \\(9\\%\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Took the new rate as the rise in the interest.",
        "remediation": "The interest rises from ₹ \\(320\\) to ₹ \\(360\\), a rise of ₹ \\(40\\), and ₹ \\(40\\) ÷ ₹ \\(320 × 100 = 12.5\\), so the rise is \\(12.5\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-D",
        "description": "Chose \\(112.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the new interest by the old, ₹ \\(360\\) ÷ ₹ \\(320 × 100 = 112.5\\), and gave that as the rise without taking away the \\(100\\%\\).",
        "remediation": "The new interest is \\(112.5\\%\\) of the old, so the rise is \\(12.5\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper sells two ovens for ₹ \\(1\\,800\\) each: one at a \\(12.5\\%\\) profit and the other at a \\(25\\%\\) loss, both on cost price. The net loss is what percent of the total cost price?",
    "options": [
      {
        "text": "\\(12.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12.5\\%\\). Subtracted the two percents, \\(25 − 12.5 = 12.5\\), as if the gain and the loss were on the same cost. They are on different costs, ₹ \\(1\\,600\\) and ₹ \\(2\\,400\\), so the net loss ₹ \\(400\\) is compared with the total cost ₹ \\(4\\,000\\).",
        "misconceptionId": "G8-PERCENT:d14-A"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": true,
        "feedback": "Correct. The costs are ₹ \\(1\\,800 ÷ 1.125\\) = ₹ \\(1\\,600\\) and ₹ \\(1\\,800 ÷ 0.75\\) = ₹ \\(2\\,400\\), a total of ₹ \\(4\\,000\\). He received \\(2\\) × ₹ \\(1\\,800\\) = ₹ \\(3\\,600\\), a net loss of ₹ \\(400\\), and ₹ \\(400\\) ÷ ₹ \\(4\\,000 = 0.1\\), which is \\(10\\%\\)."
      },
      {
        "text": "\\(90\\%\\)",
        "correct": false,
        "feedback": "Chose \\(90\\%\\). Found what part of the total cost came back: ₹ \\(3\\,600\\) ÷ ₹ \\(4\\,000 = 0.9\\). The question asks for the part lost: \\(100 − 90 = 10\\), so \\(10\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:d14-C"
      },
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Divided the net loss ₹ \\(400\\) by \\(100\\) and called the result a percent. ₹ \\(400 ÷ 100 = 4\\) does not compare the loss with the total cost: ₹ \\(400\\) ÷ ₹ \\(4\\,000 = 0.1\\).",
        "misconceptionId": "G8-PERCENT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers two articles sold at one price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d14-A",
        "description": "Chose \\(12.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the two percents, \\(25 − 12.5 = 12.5\\), as if the gain and the loss were on the same cost.",
        "remediation": "They are on different costs, ₹ \\(1\\,600\\) and ₹ \\(2\\,400\\), so the net loss ₹ \\(400\\) is compared with the total cost ₹ \\(4\\,000\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d14-C",
        "description": "Chose \\(90\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found what part of the total cost came back: ₹ \\(3\\,600\\) ÷ ₹ \\(4\\,000 = 0.9\\).",
        "remediation": "The question asks for the part lost: \\(100 − 90 = 10\\), so \\(10\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d14-D",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the net loss ₹ \\(400\\) by \\(100\\) and called the result a percent.",
        "remediation": "₹ \\(400 ÷ 100 = 4\\) does not compare the loss with the total cost: ₹ \\(400\\) ÷ ₹ \\(4\\,000 = 0.1\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "An item priced ₹ \\(2\\,500\\) carries \\(18\\%\\) GST. Shop A takes a ₹ \\(130\\) coupon off the price and then adds GST. Shop B adds GST and then takes the ₹ \\(130\\) coupon off the bill. How much more does Shop B charge?",
    "options": [
      {
        "text": "₹ \\(23.40\\)",
        "correct": true,
        "feedback": "Correct. Shop A: (₹ \\(2\\,500\\) − ₹ \\(130) × 1.18\\) = ₹ \\(2\\,370 × 1.18\\) = ₹ \\(2\\,796.60\\). Shop B: ₹ \\(2\\,500 × 1.18\\) = ₹ \\(2\\,950\\), and ₹ \\(2\\,950\\) − ₹ \\(130\\) = ₹ \\(2\\,820\\). The difference is ₹ \\(2\\,820\\) − ₹ \\(2\\,796.60\\) = ₹ \\(23.40\\)."
      },
      {
        "text": "₹ \\(18\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(18\\). Took the rate \\(18\\) as a number of rupees and gave it as the difference between the shops. The difference is the GST on the coupon, \\(18\\%\\) of ₹ \\(130\\) = ₹ \\(23.40\\) and ₹ \\(2\\,820\\) − ₹ \\(2\\,796.60\\) = ₹ \\(23.40\\).",
        "misconceptionId": "G8-UNITARY:d15-B"
      },
      {
        "text": "₹ \\(153.40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(153.40\\). Added the GST to the coupon, ₹ \\(130 × 1.18\\) = ₹ \\(153.40\\), and gave that. The difference is only the GST on the coupon, \\(18\\%\\) of ₹ \\(130\\) = ₹ \\(23.40\\).",
        "misconceptionId": "G8-PERCENT:d15-C"
      },
      {
        "text": "₹ \\(0\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(0\\). Assumed the order makes no difference, as it does for a percentage discount. A fixed ₹ \\(130\\) coupon is different: taken before GST it also saves the GST on it, and ₹ \\(130 × 0.18\\) = ₹ \\(23.40\\).",
        "misconceptionId": "G8-PERCENT:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a discount and tax in either order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITARY:d15-B",
        "description": "Chose ₹ \\(18\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Took the rate \\(18\\) as a number of rupees and gave it as the difference between the shops.",
        "remediation": "The difference is the GST on the coupon, \\(18\\%\\) of ₹ \\(130\\) = ₹ \\(23.40\\) and ₹ \\(2\\,820\\) − ₹ \\(2\\,796.60\\) = ₹ \\(23.40\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-C",
        "description": "Chose ₹ \\(153.40\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the GST to the coupon, ₹ \\(130 × 1.18\\) = ₹ \\(153.40\\), and gave that.",
        "remediation": "The difference is only the GST on the coupon, \\(18\\%\\) of ₹ \\(130\\) = ₹ \\(23.40\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-D",
        "description": "Chose ₹ \\(0\\)",
        "rootCause": "Percentage Read as a Plain Number — Assumed the order makes no difference, as it does for a percentage discount.",
        "remediation": "A fixed ₹ \\(130\\) coupon is different: taken before GST it also saves the GST on it, and ₹ \\(130 × 0.18\\) = ₹ \\(23.40\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Meena and Nisha invest for the same year and share a profit of ₹ \\(2\\,160\\) in the ratio \\(5 : 4\\). The profit is \\(25\\%\\) of the money they invested together. How much did Nisha invest?",
    "options": [
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). Took \\(25\\%\\) of the profit, \\(25\\%\\) of ₹ \\(2\\,160\\) = ₹ \\(540\\), as the money invested instead of working back, then shared \\(540 ÷ 9 = 60\\) and \\(4 × 60 = 240\\). The money invested is larger than the profit.",
        "misconceptionId": "G8-PERCENT:d16-A"
      },
      {
        "text": "₹ \\(960\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(960\\). Gave Nisha's share of the profit, \\(2\\,160 ÷ 9 = 240\\) and \\(4 × 240 = 960\\), instead of the money she invested.",
        "misconceptionId": "G8-WRONGOP:d16-B"
      },
      {
        "text": "₹ \\(4\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,800\\). Gave Meena's investment, \\(5 × 960 = 4\\,800\\), instead of Nisha's \\(4\\) parts, so the figure belongs to the wrong partner.",
        "misconceptionId": "G8-WRONGOP:d16-C"
      },
      {
        "text": "₹ \\(3\\,840\\)",
        "correct": true,
        "feedback": "Correct. The profit is \\(25\\%\\) of the money invested, so the money is \\(4 × 2\\,160 = 8\\,640\\). In the ratio \\(5 : 4\\) there are \\(9\\) parts, so one part is \\(8\\,640 ÷ 9 = 960\\) and Nisha's \\(4\\) parts are \\(4 × 960 = 3\\,840\\)."
      }
    ],
    "backward": "Stage 8 8Nf.05 for the percentage; working back to an investment from profit shares is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d16-A",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the profit, \\(25\\%\\) of ₹ \\(2\\,160\\) = ₹ \\(540\\), as the money invested instead of working back, then shared \\(540 ÷ 9 = 60\\) and \\(4 × 60 = 240\\).",
        "remediation": "The money invested is larger than the profit."
      },
      {
        "misconceptionId": "G8-WRONGOP:d16-B",
        "description": "Chose ₹ \\(960\\)",
        "rootCause": "Wrong Operation Substituted — Gave Nisha's share of the profit, \\(2\\,160 ÷ 9 = 240\\) and \\(4 × 240 = 960\\), instead of the money she invested.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-WRONGOP:d16-C",
        "description": "Chose ₹ \\(4\\,800\\)",
        "rootCause": "Wrong Operation Substituted — Gave Meena's investment, \\(5 × 960 = 4\\,800\\), instead of Nisha's \\(4\\) parts, so the figure belongs to the wrong partner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Meera lends ₹ \\(5\\,000\\) at \\(14\\%\\) a year for \\(2\\) years. The extra that compound interest earns over simple interest is shared between her two children in the ratio \\(2 : 5\\). How much does the child with the larger share receive?",
    "options": [
      {
        "text": "₹ \\(70\\)",
        "correct": true,
        "feedback": "Correct. Compound: ₹ \\(5\\,000 × 1.14\\) = ₹ \\(5\\,700\\) and ₹ \\(5\\,700 × 1.14\\) = ₹ \\(6\\,498\\), so the interest is ₹ \\(1\\,498\\). Simple: \\(2\\) × ₹ \\(700\\) = ₹ \\(1\\,400\\). The extra is ₹ \\(1\\,498\\) − ₹ \\(1\\,400\\) = ₹ \\(98\\); the ratio \\(2 : 5\\) has \\(7\\) parts and ₹ \\(98 ÷ 7\\) = ₹ \\(14\\), so the larger share is \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\)."
      },
      {
        "text": "₹ \\(1\\,070\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,070\\). Shared the whole compound interest instead of only the extra: ₹ \\(1\\,498 ÷ 7\\) = ₹ \\(214\\) and \\(5\\) × ₹ \\(214\\) = ₹ \\(1\\,070\\). The extra is ₹ \\(1\\,498\\) − ₹ \\(1\\,400\\) = ₹ \\(98\\), so the larger share is \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-B"
      },
      {
        "text": "₹ \\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,000\\). Shared the simple interest instead of the extra: ₹ \\(1\\,400 ÷ 7\\) = ₹ \\(200\\) and \\(5\\) × ₹ \\(200\\) = ₹ \\(1\\,000\\). The extra is ₹ \\(98\\), so the larger share is \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\).",
        "misconceptionId": "G8-WRONGOP:d17-C"
      },
      {
        "text": "₹ \\(28\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(28\\). Gave the smaller share, \\(2\\) × ₹ \\(14\\) = ₹ \\(28\\). The child with the larger share has \\(5\\) of the \\(7\\) parts, and \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\).",
        "misconceptionId": "G8-COMPARE:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers comparing compound and simple interest; Stage 8 8Nf.10 and 8Nf.11 cover sharing an amount in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d17-B",
        "description": "Chose ₹ \\(1\\,070\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the whole compound interest instead of only the extra: ₹ \\(1\\,498 ÷ 7\\) = ₹ \\(214\\) and \\(5\\) × ₹ \\(214\\) = ₹ \\(1\\,070\\).",
        "remediation": "The extra is ₹ \\(1\\,498\\) − ₹ \\(1\\,400\\) = ₹ \\(98\\), so the larger share is \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d17-C",
        "description": "Chose ₹ \\(1\\,000\\)",
        "rootCause": "Wrong Operation Substituted — Shared the simple interest instead of the extra: ₹ \\(1\\,400 ÷ 7\\) = ₹ \\(200\\) and \\(5\\) × ₹ \\(200\\) = ₹ \\(1\\,000\\).",
        "remediation": "The extra is ₹ \\(98\\), so the larger share is \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d17-D",
        "description": "Chose ₹ \\(28\\)",
        "rootCause": "Values Not Actually Compared — Gave the smaller share, \\(2\\) × ₹ \\(14\\) = ₹ \\(28\\).",
        "remediation": "The child with the larger share has \\(5\\) of the \\(7\\) parts, and \\(5\\) × ₹ \\(14\\) = ₹ \\(70\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A bag marked ₹ \\(2\\,500\\) gets a \\(20\\%\\) discount, then \\(18\\%\\) GST is added. Two friends share the final bill in the ratio \\(5 : 3\\). How much does the larger share pay?",
    "options": [
      {
        "text": "₹ \\(1\\,250\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,250\\). Left out the GST, so the bill was only the discounted price ₹ \\(2\\,000\\), and ₹ \\(2\\,000 ÷ 8\\) = ₹ \\(250\\) and \\(5\\) × ₹ \\(250\\) = ₹ \\(1\\,250\\). The GST makes the bill ₹ \\(2\\,360\\), and the larger share is ₹ \\(1\\,475\\).",
        "misconceptionId": "G8-INCOMPLETE:d18-A"
      },
      {
        "text": "₹ \\(1\\,531.25\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,531.25\\). Took the GST on the marked price, \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(450\\), and added it to the discounted price, ₹ \\(2\\,000\\) + ₹ \\(450\\) = ₹ \\(2\\,450\\), so \\(5 × (\\)₹ \\(2\\,450 ÷ 8\\)) = ₹ \\(1\\,531.25\\). The GST is on the discounted price: \\(18\\%\\) of ₹ \\(2\\,000\\) = ₹ \\(360\\).",
        "misconceptionId": "G8-PERCENT:d18-B"
      },
      {
        "text": "₹ \\(885\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(885\\). Found the smaller share, \\(3\\) × ₹ \\(295\\) = ₹ \\(885\\), but the question asks for the larger share, which takes \\(5\\) parts: \\(5\\) × ₹ \\(295\\) = ₹ \\(1\\,475\\).",
        "misconceptionId": "G8-WRONGQ:d18-C"
      },
      {
        "text": "₹ \\(1\\,475\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(500\\), so the price is ₹ \\(2\\,500\\) − ₹ \\(500\\) = ₹ \\(2\\,000\\). The GST is \\(18\\%\\) of ₹ \\(2\\,000\\) = ₹ \\(360\\), so the bill is ₹ \\(2\\,360\\). In the ratio \\(5 : 3\\) there are \\(8\\) parts, ₹ \\(2\\,360 ÷ 8\\) = ₹ \\(295\\) a part, and \\(5\\) × ₹ \\(295\\) = ₹ \\(1\\,475\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a discount, tax and a ratio share in one bill.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d18-A",
        "description": "Chose ₹ \\(1\\,250\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the GST, so the bill was only the discounted price ₹ \\(2\\,000\\), and ₹ \\(2\\,000 ÷ 8\\) = ₹ \\(250\\) and \\(5\\) × ₹ \\(250\\) = ₹ \\(1\\,250\\).",
        "remediation": "The GST makes the bill ₹ \\(2\\,360\\), and the larger share is ₹ \\(1\\,475\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d18-B",
        "description": "Chose ₹ \\(1\\,531.25\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the GST on the marked price, \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(450\\), and added it to the discounted price, ₹ \\(2\\,000\\) + ₹ \\(450\\) = ₹ \\(2\\,450\\), so \\(5 × (\\)₹ \\(2\\,450 ÷ 8\\)) = ₹ \\(1\\,531.25\\).",
        "remediation": "The GST is on the discounted price: \\(18\\%\\) of ₹ \\(2\\,000\\) = ₹ \\(360\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d18-C",
        "description": "Chose ₹ \\(885\\)",
        "rootCause": "Wrong Value Reported — Found the smaller share, \\(3\\) × ₹ \\(295\\) = ₹ \\(885\\), but the question asks for the larger share, which takes \\(5\\) parts: \\(5\\) × ₹ \\(295\\) = ₹ \\(1\\,475\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A cooler's price was raised by \\(25\\%\\) to ₹ \\(4\\,250\\). A sale discount then restores the price before the rise. The shop paid ₹ \\(2\\,500\\) for it. What is the profit as a percent of the cost price?",
    "options": [
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). Found the discount that undoes the rise and gave it as the profit. A rise of \\(25\\%\\) is undone by a fall of \\(20\\%\\), which is ₹ \\(4\\,250 × 0.8\\) = ₹ \\(3\\,400\\), and the profit on the cost is ₹ \\(3\\,400\\) − ₹ \\(2\\,500\\) = ₹ \\(900\\), and ₹ \\(900\\) ÷ ₹ \\(2\\,500 = 0.36\\), which is \\(36\\%\\).",
        "misconceptionId": "G8-INVERSE:d19-A"
      },
      {
        "text": "\\(36\\%\\)",
        "correct": true,
        "feedback": "Correct. The price before the rise is ₹ \\(4\\,250 ÷ 1.25\\) = ₹ \\(3\\,400\\), so the cooler is sold for ₹ \\(3\\,400\\). The profit is ₹ \\(3\\,400\\) − ₹ \\(2\\,500\\) = ₹ \\(900\\), and ₹ \\(900\\) ÷ ₹ \\(2\\,500 = 0.36\\), which is \\(36\\%\\)."
      },
      {
        "text": "\\(27.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(27.5\\%\\). Took off \\(25\\%\\) of ₹ \\(4\\,250\\), as if a fall of \\(25\\%\\) undoes a rise of \\(25\\%\\). ₹ \\(4\\,250 × 0.75\\) = ₹ \\(3\\,187.50\\) and the profit is ₹ \\(687.50\\) on ₹ \\(2\\,500\\), which is \\(27.5\\%\\). But a fall of \\(25\\%\\) is taken of the larger price and does not restore ₹ \\(3\\,400\\), so the profit is \\(36\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-C"
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Used the raised price ₹ \\(4\\,250\\) as the selling price, so the profit would be ₹ \\(4\\,250\\) − ₹ \\(2\\,500\\) = ₹ \\(1\\,750\\), and ₹ \\(1\\,750\\) ÷ ₹ \\(2\\,500 = 0.7\\). The shop sells at the restored price of ₹ \\(3\\,400\\), so the profit is ₹ \\(900\\), which is \\(36\\%\\).",
        "misconceptionId": "G8-PCTCHANGE:d19-D"
      }
    ],
    "backward": "Stage 9 Chapter 3 gives the multiplier; the change that undoes a rise and the profit percent are extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INVERSE:d19-A",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Inverse Operation Not Used to Check — Found the discount that undoes the rise and gave it as the profit.",
        "remediation": "A rise of \\(25\\%\\) is undone by a fall of \\(20\\%\\), which is ₹ \\(4\\,250 × 0.8\\) = ₹ \\(3\\,400\\), and the profit on the cost is ₹ \\(3\\,400\\) − ₹ \\(2\\,500\\) = ₹ \\(900\\), and ₹ \\(900\\) ÷ ₹ \\(2\\,500 = 0.36\\), which is \\(36\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-C",
        "description": "Chose \\(27.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took off \\(25\\%\\) of ₹ \\(4\\,250\\), as if a fall of \\(25\\%\\) undoes a rise of \\(25\\%\\).",
        "remediation": "₹ \\(4\\,250 × 0.75\\) = ₹ \\(3\\,187.50\\) and the profit is ₹ \\(687.50\\) on ₹ \\(2\\,500\\), which is \\(27.5\\%\\). But a fall of \\(25\\%\\) is taken of the larger price and does not restore ₹ \\(3\\,400\\), so the profit is \\(36\\%\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d19-D",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Used the raised price ₹ \\(4\\,250\\) as the selling price, so the profit would be ₹ \\(4\\,250\\) − ₹ \\(2\\,500\\) = ₹ \\(1\\,750\\), and ₹ \\(1\\,750\\) ÷ ₹ \\(2\\,500 = 0.7\\).",
        "remediation": "The shop sells at the restored price of ₹ \\(3\\,400\\), so the profit is ₹ \\(900\\), which is \\(36\\%\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A trader paid ₹ \\(4\\,410\\) for a carton of tea, which includes \\(5\\%\\) GST. He wants a profit of \\(10\\%\\) on the cost without GST, after giving a \\(25\\%\\) discount on the marked price. What price should he mark?",
    "options": [
      {
        "text": "₹ \\(4\\,620\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,620\\). Stopped at the selling price: ₹ \\(4\\,200 × 1.1\\) = ₹ \\(4\\,620\\), so the \\(25\\%\\) discount was never allowed for. The selling price is the marked price after \\(25\\%\\) off, so it is \\(75\\%\\) of the marked price: ₹ \\(4\\,620 ÷ 0.75\\) = ₹ \\(6\\,160\\).",
        "misconceptionId": "G8-PERCENT:d20-A"
      },
      {
        "text": "₹ \\(5\\,670\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,670\\). Added the profit and the discount, \\(10 + 25 = 35\\), and raised the cost by \\(35\\%\\): ₹ \\(4\\,200 × 1.35\\) = ₹ \\(5\\,670\\). The discount comes off the marked price, not the cost, so the selling price ₹ \\(4\\,620\\) is divided by \\(0.75\\).",
        "misconceptionId": "G8-PERCENT:d20-B"
      },
      {
        "text": "₹ \\(6\\,160\\)",
        "correct": true,
        "feedback": "Correct. The cost without GST is ₹ \\(4\\,410 ÷ 1.05\\) = ₹ \\(4\\,200\\). The selling price is ₹ \\(4\\,200 × 1.1\\) = ₹ \\(4\\,620\\), which is \\(75\\%\\) of the marked price, so the marked price is ₹ \\(4\\,620 ÷ 0.75\\) = ₹ \\(6\\,160\\)."
      },
      {
        "text": "₹ \\(6\\,468\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\,468\\). Left the GST in the cost: ₹ \\(4\\,410 × 1.1\\) = ₹ \\(4\\,851\\), and ₹ \\(4\\,851 ÷ 0.75\\) = ₹ \\(6\\,468\\). The ₹ \\(4\\,410\\) includes \\(5\\%\\) GST, so the cost without GST is ₹ \\(4\\,410 ÷ 1.05\\) = ₹ \\(4\\,200\\).",
        "misconceptionId": "G8-PERCENT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a marked price for a stated profit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d20-A",
        "description": "Chose ₹ \\(4\\,620\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped at the selling price: ₹ \\(4\\,200 × 1.1\\) = ₹ \\(4\\,620\\), so the \\(25\\%\\) discount was never allowed for.",
        "remediation": "The selling price is the marked price after \\(25\\%\\) off, so it is \\(75\\%\\) of the marked price: ₹ \\(4\\,620 ÷ 0.75\\) = ₹ \\(6\\,160\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-B",
        "description": "Chose ₹ \\(5\\,670\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the profit and the discount, \\(10 + 25 = 35\\), and raised the cost by \\(35\\%\\): ₹ \\(4\\,200 × 1.35\\) = ₹ \\(5\\,670\\).",
        "remediation": "The discount comes off the marked price, not the cost, so the selling price ₹ \\(4\\,620\\) is divided by \\(0.75\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-D",
        "description": "Chose ₹ \\(6\\,468\\)",
        "rootCause": "Percentage Read as a Plain Number — Left the GST in the cost: ₹ \\(4\\,410 × 1.1\\) = ₹ \\(4\\,851\\), and ₹ \\(4\\,851 ÷ 0.75\\) = ₹ \\(6\\,468\\).",
        "remediation": "The ₹ \\(4\\,410\\) includes \\(5\\%\\) GST, so the cost without GST is ₹ \\(4\\,410 ÷ 1.05\\) = ₹ \\(4\\,200\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A trader's bill for stock shows ₹ \\(2\\,000\\) before GST and ₹ \\(2\\,100\\) in all. He sells the stock for ₹ \\(2\\,898\\), which includes GST at the same rate. What is his profit percent on the pre-tax cost price?",
    "options": [
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). Found the GST rate from the first bill, ₹ \\(100\\) ÷ ₹ \\(2\\,000 = 0.05\\), which is \\(5\\%\\), and stopped there. The question asks for the profit percent, which needs the selling price before GST.",
        "misconceptionId": "G8-PERCENT:d21-A"
      },
      {
        "text": "\\(38\\%\\)",
        "correct": true,
        "feedback": "Correct. The rate is ₹ \\(100\\) ÷ ₹ \\(2\\,000 = 0.05\\), which is \\(5\\%\\). The selling price before GST is ₹ \\(2\\,898 ÷ 1.05\\) = ₹ \\(2\\,760\\), so the profit is ₹ \\(2\\,760\\) − ₹ \\(2\\,000\\) = ₹ \\(760\\), and ₹ \\(760\\) ÷ ₹ \\(2\\,000 = 0.38\\), which is \\(38\\%\\)."
      },
      {
        "text": "\\(44.9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44.9\\%\\). Left the GST in the selling price, so the profit looked like ₹ \\(2\\,898\\) − ₹ \\(2\\,000\\) = ₹ \\(898\\), and ₹ \\(898\\) over ₹ \\(2\\,000\\) is \\(44.9\\%\\). The selling price before GST is ₹ \\(2\\,898 ÷ 1.05\\) = ₹ \\(2\\,760\\), giving \\(38\\%\\).",
        "misconceptionId": "G8-PERCENT:d21-C"
      },
      {
        "text": "\\(39.9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(39.9\\%\\). Took the profit as ₹ \\(2\\,898\\) − ₹ \\(2\\,100\\) = ₹ \\(798\\), mixing a GST-inclusive profit with the pre-tax cost, and ₹ \\(798\\) over ₹ \\(2\\,000\\) is \\(39.9\\%\\). Both prices must be before GST: ₹ \\(760\\) ÷ ₹ \\(2\\,000 = 0.38\\), which is \\(38\\%\\).",
        "misconceptionId": "G8-PERCENT:d21-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding a tax rate from a bill or profit on a cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d21-A",
        "description": "Chose \\(5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the GST rate from the first bill, ₹ \\(100\\) ÷ ₹ \\(2\\,000 = 0.05\\), which is \\(5\\%\\), and stopped there.",
        "remediation": "The question asks for the profit percent, which needs the selling price before GST."
      },
      {
        "misconceptionId": "G8-PERCENT:d21-C",
        "description": "Chose \\(44.9\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Left the GST in the selling price, so the profit looked like ₹ \\(2\\,898\\) − ₹ \\(2\\,000\\) = ₹ \\(898\\), and ₹ \\(898\\) over ₹ \\(2\\,000\\) is \\(44.9\\%\\).",
        "remediation": "The selling price before GST is ₹ \\(2\\,898 ÷ 1.05\\) = ₹ \\(2\\,760\\), giving \\(38\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d21-D",
        "description": "Chose \\(39.9\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the profit as ₹ \\(2\\,898\\) − ₹ \\(2\\,100\\) = ₹ \\(798\\), mixing a GST-inclusive profit with the pre-tax cost, and ₹ \\(798\\) over ₹ \\(2\\,000\\) is \\(39.9\\%\\).",
        "remediation": "Both prices must be before GST: ₹ \\(760\\) ÷ ₹ \\(2\\,000 = 0.38\\), which is \\(38\\%\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "A school keeps \\(25\\%\\) of a ₹ \\(21\\,000\\) fund for prizes and shares it between two houses in the compound ratio of \\(9 : 4\\) and the inverse of \\(3 : 2\\). How much does the first house get?",
    "options": [
      {
        "text": "₹ \\(3\\,150\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of ₹ \\(21\\,000\\) = ₹ \\(5\\,250\\). The inverse of \\(3 : 2\\) is \\(2 : 3\\), so \\(9 × 2 = 18\\) and \\(4 × 3 = 12\\) give \\(18 : 12\\), which is \\(3 : 2\\), or \\(5\\) parts. One part is \\(5\\,250 ÷ 5 = 1\\,050\\), so the first house gets \\(3 × 1\\,050 = 3\\,150\\)."
      },
      {
        "text": "₹ \\(2\\,100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,100\\). Found the two shares correctly but gave the second house's \\(2\\) parts, \\(2 × 1\\,050 = 2\\,100\\), as the first house's share.",
        "misconceptionId": "G8-RATIOPARTS:d22-B"
      },
      {
        "text": "₹ \\(4\\,050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,050\\). Did not turn \\(3 : 2\\) over, so \\(9 × 3 = 27\\) and \\(4 × 2 = 8\\) give \\(27 : 8\\), which is \\(35\\) parts, and \\(5\\,250 ÷ 35 = 150\\) and \\(27 × 150 = 4\\,050\\).",
        "misconceptionId": "G8-RATIOPARTS:d22-C"
      },
      {
        "text": "₹ \\(12\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\,600\\). Shared the whole fund instead of the \\(25\\%\\) kept for prizes, so one part is \\(21\\,000 ÷ 5 = 4\\,200\\) and \\(3 × 4\\,200 = 12\\,600\\).",
        "misconceptionId": "G8-PERCENT:d22-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 for the percentage of an amount; the inverse compound ratio is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d22-B",
        "description": "Chose ₹ \\(2\\,100\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the two shares correctly but gave the second house's \\(2\\) parts, \\(2 × 1\\,050 = 2\\,100\\), as the first house's share.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d22-C",
        "description": "Chose ₹ \\(4\\,050\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Did not turn \\(3 : 2\\) over, so \\(9 × 3 = 27\\) and \\(4 × 2 = 8\\) give \\(27 : 8\\), which is \\(35\\) parts, and \\(5\\,250 ÷ 35 = 150\\) and \\(27 × 150 = 4\\,050\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-PERCENT:d22-D",
        "description": "Chose ₹ \\(12\\,600\\)",
        "rootCause": "Percentage Read as a Plain Number — Shared the whole fund instead of the \\(25\\%\\) kept for prizes, so one part is \\(21\\,000 ÷ 5 = 4\\,200\\) and \\(3 × 4\\,200 = 12\\,600\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A machine bought for ₹ \\(26\\,000\\) loses \\(5\\%\\) of its value each year. After \\(2\\) years it is sold at a loss of \\(20\\%\\) on its value at that time. What is the selling price?",
    "options": [
      {
        "text": "₹ \\(23\\,465\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(23\\,465\\). Found the value after \\(2\\) years, ₹ \\(26\\,000 × 0.95\\) = ₹ \\(24\\,700\\) and ₹ \\(24\\,700 × 0.95\\) = ₹ \\(23\\,465\\), and stopped before the sale. A sale at a loss of \\(20\\%\\) brings in \\(80\\%\\) of that: ₹ \\(23\\,465 × 0.8\\) = ₹ \\(18\\,772\\).",
        "misconceptionId": "G8-MULTISTEP:d23-A"
      },
      {
        "text": "₹ \\(20\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\,800\\). Took the \\(20\\%\\) loss on the original price, ₹ \\(26\\,000 × 0.8\\) = ₹ \\(20\\,800\\), and ignored the depreciation. The loss is on the value at the time of sale, ₹ \\(23\\,465\\), and ₹ \\(23\\,465 × 0.8\\) = ₹ \\(18\\,772\\).",
        "misconceptionId": "G8-PERCENT:d23-B"
      },
      {
        "text": "₹ \\(18\\,772\\)",
        "correct": true,
        "feedback": "Correct. Value after year \\(1\\): ₹ \\(26\\,000 × 0.95\\) = ₹ \\(24\\,700\\); after year \\(2\\): ₹ \\(24\\,700 × 0.95\\) = ₹ \\(23\\,465\\). The loss is \\(20\\%\\) of ₹ \\(23\\,465\\) = ₹ \\(4\\,693\\), so the selling price is ₹ \\(23\\,465\\) − ₹ \\(4\\,693\\) = ₹ \\(18\\,772\\)."
      },
      {
        "text": "₹ \\(18\\,720\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(18\\,720\\). Took \\(5\\%\\) off the original price in each year, \\(10\\%\\) of ₹ \\(26\\,000\\) = ₹ \\(2\\,600\\), so the value is ₹ \\(23\\,400\\), then took \\(20\\%\\) off that: ₹ \\(23\\,400 × 0.8\\) = ₹ \\(18\\,720\\). Year \\(2\\)'s fall is \\(5\\%\\) of ₹ \\(24\\,700\\), so the value is ₹ \\(23\\,465\\) and the price ₹ \\(18\\,772\\).",
        "misconceptionId": "G8-PERCENT:d23-D"
      }
    ],
    "backward": "Stage 9 Chapter 3 covers the multiplier applied repeatedly; extended here beyond Stage 9 for depreciation and for a loss percent, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:d23-A",
        "description": "Chose ₹ \\(23\\,465\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Found the value after \\(2\\) years, ₹ \\(26\\,000 × 0.95\\) = ₹ \\(24\\,700\\) and ₹ \\(24\\,700 × 0.95\\) = ₹ \\(23\\,465\\), and stopped before the sale.",
        "remediation": "A sale at a loss of \\(20\\%\\) brings in \\(80\\%\\) of that: ₹ \\(23\\,465 × 0.8\\) = ₹ \\(18\\,772\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d23-B",
        "description": "Chose ₹ \\(20\\,800\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(20\\%\\) loss on the original price, ₹ \\(26\\,000 × 0.8\\) = ₹ \\(20\\,800\\), and ignored the depreciation.",
        "remediation": "The loss is on the value at the time of sale, ₹ \\(23\\,465\\), and ₹ \\(23\\,465 × 0.8\\) = ₹ \\(18\\,772\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d23-D",
        "description": "Chose ₹ \\(18\\,720\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(5\\%\\) off the original price in each year, \\(10\\%\\) of ₹ \\(26\\,000\\) = ₹ \\(2\\,600\\), so the value is ₹ \\(23\\,400\\), then took \\(20\\%\\) off that: ₹ \\(23\\,400 × 0.8\\) = ₹ \\(18\\,720\\).",
        "remediation": "Year \\(2\\)'s fall is \\(5\\%\\) of ₹ \\(24\\,700\\), so the value is ₹ \\(23\\,465\\) and the price ₹ \\(18\\,772\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Classes A and B, in the ratio \\(1 : 4\\), have \\(75\\) students. In A, \\(9\\) students passed, and both classes together pass at the same percent as A. What percent of all who passed are in B?",
    "options": [
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Gave the percent of each class that passed, \\(9 ÷ 15 = 0.6\\), which is the pass rate, not B's share of the students who passed. B has \\(36\\) of the \\(45\\) who passed, which is \\(80\\%\\).",
        "misconceptionId": "G8-PERCENT:d24-A"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). Gave the share of the passers who are in A, \\(9 ÷ 45 = 0.2\\), instead of the share in B. B's share is the rest: \\(36 ÷ 45 = 0.8\\), which is \\(80\\%\\).",
        "misconceptionId": "G8-WRONGOP:d24-B"
      },
      {
        "text": "\\(48\\%\\)",
        "correct": false,
        "feedback": "Chose \\(48\\%\\). Divided the passes in B by all the students, \\(36 ÷ 75 = 0.48\\), but the question is about all who passed. The base is the \\(45\\) who passed, and \\(36 ÷ 45 = 0.8\\).",
        "misconceptionId": "G8-PERCENT:d24-C"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": true,
        "feedback": "Correct. The ratio \\(1 : 4\\) splits \\(75\\) into \\(15\\) and \\(60\\), since \\(75 ÷ 5 = 15\\). In A, \\(9 ÷ 15 = 0.6\\), so \\(60\\%\\) passed, and B passes at \\(60\\%\\) too: \\(60\\%\\) of \\(60 = 36\\). Altogether \\(9 + 36 = 45\\) passed, and \\(36 ÷ 45 = 0.8\\), which is \\(80\\%\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an equal overall percent shared by a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d24-A",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the percent of each class that passed, \\(9 ÷ 15 = 0.6\\), which is the pass rate, not B's share of the students who passed.",
        "remediation": "B has \\(36\\) of the \\(45\\) who passed, which is \\(80\\%\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d24-B",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Wrong Operation Substituted — Gave the share of the passers who are in A, \\(9 ÷ 45 = 0.2\\), instead of the share in B.",
        "remediation": "B's share is the rest: \\(36 ÷ 45 = 0.8\\), which is \\(80\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d24-C",
        "description": "Chose \\(48\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the passes in B by all the students, \\(36 ÷ 75 = 0.48\\), but the question is about all who passed.",
        "remediation": "The base is the \\(45\\) who passed, and \\(36 ÷ 45 = 0.8\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A club has ₹ \\(5\\,000\\). It gives \\(60\\%\\) of this to a project, and the project spends \\(45\\%\\) of its share on books. The books cost what percent of the club's ₹ \\(5\\,000\\)?",
    "options": [
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). Subtracted the percents, \\(60\\% − 45\\% = 15\\%\\). The \\(45\\%\\) is taken of the project's ₹ \\(3\\,000\\) and not of the club's ₹ \\(5\\,000\\), so the books cost ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-A"
      },
      {
        "text": "\\(105\\%\\)",
        "correct": false,
        "feedback": "Chose \\(105\\%\\). Added \\(60\\%\\) and \\(45\\%\\), but the books cost only a part of the project's share. \\(45\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-B"
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Gave the share of the project's money spent on books as if it were a share of the club's ₹ \\(5\\,000\\). The books cost \\(45\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\) of the club's money.",
        "misconceptionId": "G8-RATIOPARTS:r1-C"
      },
      {
        "text": "\\(27\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(60\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(3\\,000\\) goes to the project, and \\(45\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(1\\,350\\) is spent on books. Then ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\) of the club's money."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage of a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r1-A",
        "description": "Chose \\(15\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percents, \\(60\\% − 45\\% = 15\\%\\).",
        "remediation": "The \\(45\\%\\) is taken of the project's ₹ \\(3\\,000\\) and not of the club's ₹ \\(5\\,000\\), so the books cost ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r1-B",
        "description": "Chose \\(105\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(60\\%\\) and \\(45\\%\\), but the books cost only a part of the project's share.",
        "remediation": "\\(45\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r1-C",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the share of the project's money spent on books as if it were a share of the club's ₹ \\(5\\,000\\).",
        "remediation": "The books cost \\(45\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(1\\,350\\), and ₹ \\(1\\,350\\) ÷ ₹ \\(5\\,000 = 0.27\\), which is \\(27\\%\\) of the club's money."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A dealer sold a stove for ₹ \\(5\\,300\\), a profit of \\(25\\%\\) on his total cost. The cost was ₹ \\(3\\,000\\) for the stove, \\(18\\%\\) GST on that, and some carriage. How much was the carriage?",
    "options": [
      {
        "text": "₹ \\(435\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(435\\). Took \\(25\\%\\) off the selling price to find the cost: \\(25\\%\\) of ₹ \\(5\\,300\\) = ₹ \\(1\\,325\\), and ₹ \\(5\\,300\\) − ₹ \\(1\\,325\\) = ₹ \\(3\\,975\\), then ₹ \\(3\\,975\\) − ₹ \\(3\\,000\\) − ₹ \\(540\\) = ₹ \\(435\\). The profit is \\(25\\%\\) of the cost, so the selling price is \\(125\\%\\) of it: ₹ \\(5\\,300 ÷ 1.25\\) = ₹ \\(4\\,240\\).",
        "misconceptionId": "G8-PERCENT:r2-A"
      },
      {
        "text": "₹ \\(700\\)",
        "correct": true,
        "feedback": "Correct. The total cost is ₹ \\(5\\,300 ÷ 1.25\\) = ₹ \\(4\\,240\\). The GST is \\(18\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(540\\), so the carriage is ₹ \\(4\\,240\\) − ₹ \\(3\\,000\\) − ₹ \\(540\\) = ₹ \\(700\\)."
      },
      {
        "text": "₹ \\(1\\,240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,240\\). Left the GST out of the sum and took everything above ₹ \\(3\\,000\\) as carriage: ₹ \\(4\\,240\\) − ₹ \\(3\\,000\\) = ₹ \\(1\\,240\\). The GST is \\(18\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(540\\) and is part of that ₹ \\(1\\,240\\), so the carriage is ₹ \\(1\\,240\\) − ₹ \\(540\\) = ₹ \\(700\\).",
        "misconceptionId": "G8-PERCENT:r2-C"
      },
      {
        "text": "₹ \\(1\\,760\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,760\\). Left the profit out and took everything above the price and the GST as carriage: ₹ \\(5\\,300\\) − ₹ \\(3\\,000\\) − ₹ \\(540\\) = ₹ \\(1\\,760\\). The ₹ \\(5\\,300\\) already includes the profit, so the cost is only ₹ \\(4\\,240\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a cost price made of a price, GST and carriage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r2-A",
        "description": "Chose ₹ \\(435\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) off the selling price to find the cost: \\(25\\%\\) of ₹ \\(5\\,300\\) = ₹ \\(1\\,325\\), and ₹ \\(5\\,300\\) − ₹ \\(1\\,325\\) = ₹ \\(3\\,975\\), then ₹ \\(3\\,975\\) − ₹ \\(3\\,000\\) − ₹ \\(540\\) = ₹ \\(435\\).",
        "remediation": "The profit is \\(25\\%\\) of the cost, so the selling price is \\(125\\%\\) of it: ₹ \\(5\\,300 ÷ 1.25\\) = ₹ \\(4\\,240\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r2-C",
        "description": "Chose ₹ \\(1\\,240\\)",
        "rootCause": "Percentage Read as a Plain Number — Left the GST out of the sum and took everything above ₹ \\(3\\,000\\) as carriage: ₹ \\(4\\,240\\) − ₹ \\(3\\,000\\) = ₹ \\(1\\,240\\).",
        "remediation": "The GST is \\(18\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(540\\) and is part of that ₹ \\(1\\,240\\), so the carriage is ₹ \\(1\\,240\\) − ₹ \\(540\\) = ₹ \\(700\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-D",
        "description": "Chose ₹ \\(1\\,760\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the profit out and took everything above the price and the GST as carriage: ₹ \\(5\\,300\\) − ₹ \\(3\\,000\\) − ₹ \\(540\\) = ₹ \\(1\\,760\\).",
        "remediation": "The ₹ \\(5\\,300\\) already includes the profit, so the cost is only ₹ \\(4\\,240\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A hall's bill has ₹ \\(2\\,500\\) of decorations taxed at \\(5\\%\\) and ₹ \\(1\\,600\\) of lighting taxed at \\(18\\%\\). Only the GST is shared by two clubs in the ratio \\(4 : 3\\). What does the club with the larger share pay?",
    "options": [
      {
        "text": "₹ \\(288\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(288\\). Worked out the GST on the lighting only, ₹ \\(1\\,600 × 0.18\\) = ₹ \\(288\\), and left out the GST on the decorations. The GST is ₹ \\(125\\) + ₹ \\(288\\) = ₹ \\(413\\), and the larger share is ₹ \\(413 ÷ 7 × 4\\) = ₹ \\(236\\).",
        "misconceptionId": "G8-RATIO:r3-A"
      },
      {
        "text": "₹ \\(177\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(177\\). Took the smaller share, ₹ \\(59 × 3\\) = ₹ \\(177\\), when the larger share was asked. The larger share is \\(4\\) parts: ₹ \\(59 × 4\\) = ₹ \\(236\\).",
        "misconceptionId": "G8-COMPARE:r3-B"
      },
      {
        "text": "₹ \\(236\\)",
        "correct": true,
        "feedback": "Correct. The GST is ₹ \\(2\\,500 × 0.05\\) = ₹ \\(125\\) and ₹ \\(1\\,600 × 0.18\\) = ₹ \\(288\\), together ₹ \\(413\\). The ratio \\(4 : 3\\) has \\(7\\) parts, ₹ \\(413 ÷ 7\\) = ₹ \\(59\\) a part, so the larger share is ₹ \\(59 × 4\\) = ₹ \\(236\\)."
      },
      {
        "text": "₹ \\(309.75\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(309.75\\). Took the second ratio term over the first, \\(3 ÷ 4\\) of the GST, ₹ \\(413 × 0.75\\) = ₹ \\(309.75\\). The larger share is \\(4\\) out of \\(7\\) parts: ₹ \\(413 ÷ 7 × 4\\) = ₹ \\(236\\).",
        "misconceptionId": "G8-RATIO:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a bill with two slabs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:r3-A",
        "description": "Chose ₹ \\(288\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Worked out the GST on the lighting only, ₹ \\(1\\,600 × 0.18\\) = ₹ \\(288\\), and left out the GST on the decorations.",
        "remediation": "The GST is ₹ \\(125\\) + ₹ \\(288\\) = ₹ \\(413\\), and the larger share is ₹ \\(413 ÷ 7 × 4\\) = ₹ \\(236\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r3-B",
        "description": "Chose ₹ \\(177\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller share, ₹ \\(59 × 3\\) = ₹ \\(177\\), when the larger share was asked.",
        "remediation": "The larger share is \\(4\\) parts: ₹ \\(59 × 4\\) = ₹ \\(236\\)."
      },
      {
        "misconceptionId": "G8-RATIO:r3-D",
        "description": "Chose ₹ \\(309.75\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took the second ratio term over the first, \\(3 ÷ 4\\) of the GST, ₹ \\(413 × 0.75\\) = ₹ \\(309.75\\).",
        "remediation": "The larger share is \\(4\\) out of \\(7\\) parts: ₹ \\(413 ÷ 7 × 4\\) = ₹ \\(236\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Tara puts ₹ \\(2\\,000\\) into a stall at the start, and Umesh joins after \\(4\\) months with ₹ \\(7\\,000\\). Goods bought with the money sell for ₹ \\(10\\,350\\) at the year's end. They share the profit by investment and time. How much of the profit does Umesh get?",
    "options": [
      {
        "text": "₹ \\(945\\)",
        "correct": true,
        "feedback": "Correct. The cost is \\(2\\,000 + 7\\,000 = 9\\,000\\), so the profit is \\(10\\,350 − 9\\,000 = 1\\,350\\). Tara has \\(2\\,000 × 12 = 24\\,000\\) and Umesh, in for \\(12 − 4 = 8\\) months, has \\(7\\,000 × 8 = 56\\,000\\). So \\(24\\,000 : 56\\,000\\) is \\(3 : 7\\), which is \\(10\\) parts. One part is \\(1\\,350 ÷ 10 = 135\\), so Umesh gets \\(7 × 135 = 945\\)."
      },
      {
        "text": "₹ \\(405\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(405\\). Gave Tara's \\(3\\) parts, \\(3 × 135 = 405\\), instead of Umesh's \\(7\\) parts, so the figure belongs to the wrong partner.",
        "misconceptionId": "G8-WRONGOP:r4-B"
      },
      {
        "text": "₹ \\(7\\,245\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\,245\\). Shared the whole selling price instead of the profit, so one part is \\(10\\,350 ÷ 10 = 1\\,035\\) and \\(7 × 1\\,035 = 7\\,245\\). The profit is the selling price less the cost.",
        "misconceptionId": "G8-WRONGOP:r4-C"
      },
      {
        "text": "₹ \\(1\\,350\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,350\\). Gave the whole profit, \\(10\\,350 − 9\\,000 = 1\\,350\\), as Umesh's share. The profit is shared between the two partners, and Umesh has \\(7\\) of the \\(10\\) parts: \\(7 × 135 = 945\\).",
        "misconceptionId": "G8-RATIOPARTS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a partner who joins late.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r4-B",
        "description": "Chose ₹ \\(405\\)",
        "rootCause": "Wrong Operation Substituted — Gave Tara's \\(3\\) parts, \\(3 × 135 = 405\\), instead of Umesh's \\(7\\) parts, so the figure belongs to the wrong partner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-WRONGOP:r4-C",
        "description": "Chose ₹ \\(7\\,245\\)",
        "rootCause": "Wrong Operation Substituted — Shared the whole selling price instead of the profit, so one part is \\(10\\,350 ÷ 10 = 1\\,035\\) and \\(7 × 1\\,035 = 7\\,245\\).",
        "remediation": "The profit is the selling price less the cost."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r4-D",
        "description": "Chose ₹ \\(1\\,350\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the whole profit, \\(10\\,350 − 9\\,000 = 1\\,350\\), as Umesh's share.",
        "remediation": "The profit is shared between the two partners, and Umesh has \\(7\\) of the \\(10\\) parts: \\(7 × 135 = 945\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A deposit of ₹ \\(16\\,000\\) is kept for \\(3\\) years at \\(5\\%\\) a year, compounded annually. It then pays a bill of ₹ \\(15\\,500\\) before \\(18\\%\\) GST is added. How much money is left after the bill is paid with its GST?",
    "options": [
      {
        "text": "₹ \\(232\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(16\\,000 × 1.05\\) = ₹ \\(16\\,800\\), ₹ \\(16\\,800 × 1.05\\) = ₹ \\(17\\,640\\) and ₹ \\(17\\,640 × 1.05\\) = ₹ \\(18\\,522\\). The GST is \\(18\\%\\) of ₹ \\(15\\,500\\) = ₹ \\(2\\,790\\), so the bill is ₹ \\(15\\,500\\) + ₹ \\(2\\,790\\) = ₹ \\(18\\,290\\), and ₹ \\(18\\,522\\) − ₹ \\(18\\,290\\) = ₹ \\(232\\)."
      },
      {
        "text": "₹ \\(650\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(650\\). Used the amount after \\(2\\) years, ₹ \\(17\\,640\\), and found its gap to the bill, ₹ \\(18\\,290\\) − ₹ \\(17\\,640\\) = ₹ \\(650\\). The deposit runs \\(3\\) years, so it reaches ₹ \\(17\\,640 × 1.05\\) = ₹ \\(18\\,522\\) and ₹ \\(232\\) is left.",
        "misconceptionId": "G8-OTHER:r5-B"
      },
      {
        "text": "₹ \\(3\\,004\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,004\\). Added the number \\(18\\) to the bill instead of \\(18\\%\\) of it, ₹ \\(15\\,500\\) + ₹ \\(18\\) = ₹ \\(15\\,518\\), so ₹ \\(18\\,522\\) − ₹ \\(15\\,518\\) = ₹ \\(3\\,004\\). The GST is \\(18\\%\\) of ₹ \\(15\\,500\\) = ₹ \\(2\\,790\\), so the bill is ₹ \\(18\\,290\\) and ₹ \\(232\\) is left.",
        "misconceptionId": "G8-PERCENT:r5-C"
      },
      {
        "text": "₹ \\(3\\,022\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,022\\). Left the GST out and paid only the ₹ \\(15\\,500\\), so ₹ \\(18\\,522\\) − ₹ \\(15\\,500\\) = ₹ \\(3\\,022\\). The GST is \\(18\\%\\) of ₹ \\(15\\,500\\) = ₹ \\(2\\,790\\), which makes the bill ₹ \\(18\\,290\\) and leaves ₹ \\(232\\).",
        "misconceptionId": "G8-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for compound interest over \\(3\\) years followed by a purchase.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r5-B",
        "description": "Chose ₹ \\(650\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Used the amount after \\(2\\) years, ₹ \\(17\\,640\\), and found its gap to the bill, ₹ \\(18\\,290\\) − ₹ \\(17\\,640\\) = ₹ \\(650\\).",
        "remediation": "The deposit runs \\(3\\) years, so it reaches ₹ \\(17\\,640 × 1.05\\) = ₹ \\(18\\,522\\) and ₹ \\(232\\) is left."
      },
      {
        "misconceptionId": "G8-PERCENT:r5-C",
        "description": "Chose ₹ \\(3\\,004\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the number \\(18\\) to the bill instead of \\(18\\%\\) of it, ₹ \\(15\\,500\\) + ₹ \\(18\\) = ₹ \\(15\\,518\\), so ₹ \\(18\\,522\\) − ₹ \\(15\\,518\\) = ₹ \\(3\\,004\\).",
        "remediation": "The GST is \\(18\\%\\) of ₹ \\(15\\,500\\) = ₹ \\(2\\,790\\), so the bill is ₹ \\(18\\,290\\) and ₹ \\(232\\) is left."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-D",
        "description": "Chose ₹ \\(3\\,022\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the GST out and paid only the ₹ \\(15\\,500\\), so ₹ \\(18\\,522\\) − ₹ \\(15\\,500\\) = ₹ \\(3\\,022\\).",
        "remediation": "The GST is \\(18\\%\\) of ₹ \\(15\\,500\\) = ₹ \\(2\\,790\\), which makes the bill ₹ \\(18\\,290\\) and leaves ₹ \\(232\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A learner finds the selling price of a table bought for ₹ \\(2\\,400\\), with ₹ \\(100\\) spent on transport, sold at a \\(20\\%\\) profit on the total cost, then shares it equally between \\(2\\) partners. Which line contains the first mistake? Line \\(1\\): ₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\) Line \\(2\\): \\(20\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(480\\) Line \\(3\\): ₹ \\(2\\,500\\) + ₹ \\(480\\) = ₹ \\(2\\,980\\) Line \\(4\\): ₹ \\(2\\,980 ÷ 2\\) = ₹ \\(1\\,490\\)",
    "options": [
      {
        "text": "Line \\(1\\) (₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\)). Doubted adding the transport to the cost, but overheads belong in the cost price, and ₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\) is right.",
        "misconceptionId": "G8-PCTCHANGE:r6-A"
      },
      {
        "text": "Line \\(2\\) (\\(20\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(480\\))",
        "correct": true,
        "feedback": "Correct. The profit is on the total cost ₹ \\(2\\,500\\), and \\(20\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(500\\), not ₹ \\(480\\). Line \\(2\\) took the \\(20\\%\\) on ₹ \\(2\\,400\\), the cost without the transport, since \\(20\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(480\\). Later lines are right for the ₹ \\(480\\) it wrote."
      },
      {
        "text": "Line \\(3\\) (₹ \\(2\\,500\\) + ₹ \\(480\\) = ₹ \\(2\\,980\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (₹ \\(2\\,500\\) + ₹ \\(480\\) = ₹ \\(2\\,980\\)). Doubted adding the profit to the cost, but the selling price is the cost plus the profit, and \\(2\\,500 + 480 = 2\\,980\\) is right for the profit in Line \\(2\\).",
        "misconceptionId": "G8-PCTCHANGE:r6-C"
      },
      {
        "text": "Line \\(4\\) (₹ \\(2\\,980 ÷ 2\\) = ₹ \\(1\\,490\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (₹ \\(2\\,980 ÷ 2\\) = ₹ \\(1\\,490\\)). Blamed the sharing because the amount is large, but \\(2\\) × ₹ \\(1\\,490\\) = ₹ \\(2\\,980\\), so Line \\(4\\) is right for the price in Line \\(3\\).",
        "misconceptionId": "G8-RATIOPARTS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a compound interest chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PCTCHANGE:r6-A",
        "description": "Chose Line \\(1\\) (₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\))",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Doubted adding the transport to the cost, but overheads belong in the cost price, and ₹ \\(2\\,400\\) + ₹ \\(100\\) = ₹ \\(2\\,500\\) is right.",
        "remediation": "Percentage change = change ÷ original × 100. Profit and loss percentages are taken of the cost price; a reverse percentage divides by the multiplier."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r6-C",
        "description": "Chose Line \\(3\\) (₹ \\(2\\,500\\) + ₹ \\(480\\) = ₹ \\(2\\,980\\))",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Doubted adding the profit to the cost, but the selling price is the cost plus the profit, and \\(2\\,500 + 480 = 2\\,980\\) is right for the profit in Line \\(2\\).",
        "remediation": "Percentage change = change ÷ original × 100. Profit and loss percentages are taken of the cost price; a reverse percentage divides by the multiplier."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r6-D",
        "description": "Chose Line \\(4\\) (₹ \\(2\\,980 ÷ 2\\) = ₹ \\(1\\,490\\))",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Blamed the sharing because the amount is large, but \\(2\\) × ₹ \\(1\\,490\\) = ₹ \\(2\\,980\\), so Line \\(4\\) is right for the price in Line \\(3\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "In the rains a tea stall's weekly takings fell by \\(20\\%\\) to ₹ \\(2\\,600\\). When the rains end, the takings return to the earlier amount. The weekly cost is ₹ \\(2\\,500\\). What is the profit as a percent of the cost?",
    "options": [
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Used the rainy-week takings as if they were the normal takings, so the profit would be ₹ \\(2\\,600\\) − ₹ \\(2\\,500\\) = ₹ \\(100\\), and ₹ \\(100\\) ÷ ₹ \\(2\\,500 = 0.04\\). The takings return to the earlier amount, ₹ \\(2\\,600 ÷ 0.8\\) = ₹ \\(3\\,250\\), so the profit is ₹ \\(750\\) and the percent is \\(30\\%\\).",
        "misconceptionId": "G8-PERCENT:r7-A"
      },
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Stopped after finding the rise that restores the takings, ₹ \\(3\\,250\\) − ₹ \\(2\\,600\\) = ₹ \\(650\\), and ₹ \\(650\\) ÷ ₹ \\(2\\,600 = 0.25\\). That rise is not the profit; the profit is ₹ \\(3\\,250\\) − ₹ \\(2\\,500\\) = ₹ \\(750\\), and ₹ \\(750\\) ÷ ₹ \\(2\\,500 = 0.3\\), which is \\(30\\%\\).",
        "misconceptionId": "G8-PERCENT:r7-B"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": true,
        "feedback": "Correct. The takings after the fall are \\(80\\%\\) of the earlier amount, so the earlier amount is ₹ \\(2\\,600 ÷ 0.8\\) = ₹ \\(3\\,250\\). The profit is ₹ \\(3\\,250\\) − ₹ \\(2\\,500\\) = ₹ \\(750\\), and ₹ \\(750\\) ÷ ₹ \\(2\\,500 = 0.3\\), which is \\(30\\%\\)."
      },
      {
        "text": "\\(130\\%\\)",
        "correct": false,
        "feedback": "Chose \\(130\\%\\). Divided the restored takings by the cost, ₹ \\(3\\,250\\) ÷ ₹ \\(2\\,500 = 1.3\\), and gave that as the profit without taking away the \\(100\\%\\). The takings are \\(130\\%\\) of the cost, so the profit is \\(30\\%\\).",
        "misconceptionId": "G8-PERCENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the change that undoes a change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r7-A",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the rainy-week takings as if they were the normal takings, so the profit would be ₹ \\(2\\,600\\) − ₹ \\(2\\,500\\) = ₹ \\(100\\), and ₹ \\(100\\) ÷ ₹ \\(2\\,500 = 0.04\\).",
        "remediation": "The takings return to the earlier amount, ₹ \\(2\\,600 ÷ 0.8\\) = ₹ \\(3\\,250\\), so the profit is ₹ \\(750\\) and the percent is \\(30\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-B",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped after finding the rise that restores the takings, ₹ \\(3\\,250\\) − ₹ \\(2\\,600\\) = ₹ \\(650\\), and ₹ \\(650\\) ÷ ₹ \\(2\\,600 = 0.25\\).",
        "remediation": "That rise is not the profit; the profit is ₹ \\(3\\,250\\) − ₹ \\(2\\,500\\) = ₹ \\(750\\), and ₹ \\(750\\) ÷ ₹ \\(2\\,500 = 0.3\\), which is \\(30\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-D",
        "description": "Chose \\(130\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the restored takings by the cost, ₹ \\(3\\,250\\) ÷ ₹ \\(2\\,500 = 1.3\\), and gave that as the profit without taking away the \\(100\\%\\).",
        "remediation": "The takings are \\(130\\%\\) of the cost, so the profit is \\(30\\%\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper marks a refrigerator at ₹ \\(15\\,000\\) and gives a \\(20\\%\\) discount. He still earns a \\(20\\%\\) profit on his cost without GST, and he paid \\(18\\%\\) GST on that cost. How much did he pay in all?",
    "options": [
      {
        "text": "₹ \\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,000\\). Found the cost without GST and stopped there, forgetting the \\(18\\%\\) GST paid on top: ₹ \\(12\\,000 ÷ 1.2\\) = ₹ \\(10\\,000\\). The GST is added: ₹ \\(10\\,000 × 1.18\\) = ₹ \\(11\\,800\\).",
        "misconceptionId": "G8-PERCENT:r8-A"
      },
      {
        "text": "₹ \\(14\\,750\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\,750\\). Left the discount out and worked from the marked price: ₹ \\(15\\,000 ÷ 1.2\\) = ₹ \\(12\\,500\\), and ₹ \\(12\\,500 × 1.18\\) = ₹ \\(14\\,750\\). He sells at ₹ \\(15\\,000 × 0.8\\) = ₹ \\(12\\,000\\), so that is the price the profit comes from.",
        "misconceptionId": "G8-RATIOPARTS:r8-B"
      },
      {
        "text": "₹ \\(11\\,328\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(11\\,328\\). Took \\(20\\%\\) off the selling price to find the cost without GST: \\(20\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(2\\,400\\), and ₹ \\(12\\,000\\) − ₹ \\(2\\,400\\) = ₹ \\(9\\,600\\), then ₹ \\(9\\,600 × 1.18\\) = ₹ \\(11\\,328\\). The profit is \\(20\\%\\) of the cost, so the cost is ₹ \\(12\\,000 ÷ 1.2\\) = ₹ \\(10\\,000\\).",
        "misconceptionId": "G8-PERCENT:r8-C"
      },
      {
        "text": "₹ \\(11\\,800\\)",
        "correct": true,
        "feedback": "Correct. The selling price is ₹ \\(15\\,000 × 0.8\\) = ₹ \\(12\\,000\\). The cost without GST is ₹ \\(12\\,000 ÷ 1.2\\) = ₹ \\(10\\,000\\), and with \\(18\\%\\) GST he paid ₹ \\(10\\,000 × 1.18\\) = ₹ \\(11\\,800\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a marked price, a discount and a stated profit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r8-A",
        "description": "Chose ₹ \\(10\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the cost without GST and stopped there, forgetting the \\(18\\%\\) GST paid on top: ₹ \\(12\\,000 ÷ 1.2\\) = ₹ \\(10\\,000\\).",
        "remediation": "The GST is added: ₹ \\(10\\,000 × 1.18\\) = ₹ \\(11\\,800\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r8-B",
        "description": "Chose ₹ \\(14\\,750\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Left the discount out and worked from the marked price: ₹ \\(15\\,000 ÷ 1.2\\) = ₹ \\(12\\,500\\), and ₹ \\(12\\,500 × 1.18\\) = ₹ \\(14\\,750\\).",
        "remediation": "He sells at ₹ \\(15\\,000 × 0.8\\) = ₹ \\(12\\,000\\), so that is the price the profit comes from."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-C",
        "description": "Chose ₹ \\(11\\,328\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off the selling price to find the cost without GST: \\(20\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(2\\,400\\), and ₹ \\(12\\,000\\) − ₹ \\(2\\,400\\) = ₹ \\(9\\,600\\), then ₹ \\(9\\,600 × 1.18\\) = ₹ \\(11\\,328\\).",
        "remediation": "The profit is \\(20\\%\\) of the cost, so the cost is ₹ \\(12\\,000 ÷ 1.2\\) = ₹ \\(10\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A ₹ \\(1\\,150\\) coat carries \\(18\\%\\) GST, and there is a ₹ \\(200\\) voucher. Shop X adds GST and then takes the voucher off. Shop Y takes the voucher off and then adds GST. What does the customer pay at the cheaper shop?",
    "options": [
      {
        "text": "₹ \\(1\\,121\\)",
        "correct": true,
        "feedback": "Correct. Shop X charges ₹ \\(1\\,150 × 1.18\\) = ₹ \\(1\\,357\\), less ₹ \\(200\\), which is ₹ \\(1\\,157\\). Shop Y charges ₹ \\(1\\,150\\) − ₹ \\(200\\) = ₹ \\(950\\), and ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\). The cheaper bill is ₹ \\(1\\,121\\)."
      },
      {
        "text": "₹ \\(950\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(950\\). Took the voucher off the price, ₹ \\(1\\,150\\) − ₹ \\(200\\) = ₹ \\(950\\), and left out the GST. The GST is still added after the voucher: ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\).",
        "misconceptionId": "G8-INCOMPLETE:r9-B"
      },
      {
        "text": "₹ \\(1\\,357\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,357\\). Added the GST, ₹ \\(1\\,150 × 1.18\\) = ₹ \\(1\\,357\\), and left out the voucher. The voucher comes off as well, and Shop Y charges ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\).",
        "misconceptionId": "G8-INCOMPLETE:r9-C"
      },
      {
        "text": "₹ \\(1\\,157\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,157\\). Gave the bill at Shop X, ₹ \\(1\\,150 × 1.18\\) − ₹ \\(200\\) = ₹ \\(1\\,157\\), which is the dearer one. Shop Y charges (₹ \\(1\\,150\\) − ₹ \\(200) × 1.18\\) = ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\).",
        "misconceptionId": "G8-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a coupon taken before and after GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r9-B",
        "description": "Chose ₹ \\(950\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the voucher off the price, ₹ \\(1\\,150\\) − ₹ \\(200\\) = ₹ \\(950\\), and left out the GST.",
        "remediation": "The GST is still added after the voucher: ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r9-C",
        "description": "Chose ₹ \\(1\\,357\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the GST, ₹ \\(1\\,150 × 1.18\\) = ₹ \\(1\\,357\\), and left out the voucher.",
        "remediation": "The voucher comes off as well, and Shop Y charges ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\)."
      },
      {
        "misconceptionId": "G8-OTHER:r9-D",
        "description": "Chose ₹ \\(1\\,157\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Gave the bill at Shop X, ₹ \\(1\\,150 × 1.18\\) − ₹ \\(200\\) = ₹ \\(1\\,157\\), which is the dearer one.",
        "remediation": "Shop Y charges (₹ \\(1\\,150\\) − ₹ \\(200) × 1.18\\) = ₹ \\(950 × 1.18\\) = ₹ \\(1\\,121\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Two classes collect money for a trip in the compound ratio of \\(3 : 2\\) and the inverse of \\(2 : 7\\). What percent of all the money does the first class collect?",
    "options": [
      {
        "text": "\\(21\\%\\)",
        "correct": false,
        "feedback": "Chose \\(21\\%\\). Used the ratio part \\(21\\) as the percent without dividing by the \\(25\\) parts in all. The first class has \\(21\\) of \\(25\\) parts, and \\(21 ÷ 25 × 100 = 84\\).",
        "misconceptionId": "G8-PERCENT:r10-A"
      },
      {
        "text": "\\(16\\%\\)",
        "correct": false,
        "feedback": "Chose \\(16\\%\\). Turned the first ratio over to \\(2 : 3\\) instead of \\(2 : 7\\), so \\(2 × 2 = 4\\) and \\(3 × 7 = 21\\) give \\(4 : 21\\), and \\(4\\) of the \\(25\\) parts is \\(16\\%\\).",
        "misconceptionId": "G8-PERCENT:r10-B"
      },
      {
        "text": "\\(84\\%\\)",
        "correct": true,
        "feedback": "Correct. The inverse of \\(2 : 7\\) is \\(7 : 2\\), so \\(3 × 7 = 21\\) and \\(2 × 2 = 4\\) give \\(21 : 4\\), which is \\(25\\) parts. The first class has \\(21\\) of the \\(25\\) parts, and \\(21 ÷ 25 × 100 = 84\\), so \\(84\\%\\)."
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Turned both ratios over, \\(2 : 3\\) and \\(7 : 2\\), so \\(2 × 7 = 14\\) and \\(3 × 2 = 6\\) give \\(14 : 6\\), which is \\(7 : 3\\), and \\(7\\) of \\(10\\) parts is \\(70\\%\\).",
        "misconceptionId": "G8-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for compounding a ratio with an inverse ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r10-A",
        "description": "Chose \\(21\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the ratio part \\(21\\) as the percent without dividing by the \\(25\\) parts in all.",
        "remediation": "The first class has \\(21\\) of \\(25\\) parts, and \\(21 ÷ 25 × 100 = 84\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r10-B",
        "description": "Chose \\(16\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Turned the first ratio over to \\(2 : 3\\) instead of \\(2 : 7\\), so \\(2 × 2 = 4\\) and \\(3 × 7 = 21\\) give \\(4 : 21\\), and \\(4\\) of the \\(25\\) parts is \\(16\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:r10-D",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Turned both ratios over, \\(2 : 3\\) and \\(7 : 2\\), so \\(2 × 7 = 14\\) and \\(3 × 2 = 6\\) give \\(14 : 6\\), which is \\(7 : 3\\), and \\(7\\) of \\(10\\) parts is \\(70\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A van bought for ₹ \\(50\\,000\\) loses \\(20\\%\\) of its value each year. After \\(2\\) years it is sold for ₹ \\(27\\,840\\). The loss is what percent of its value at the time of the sale?",
    "options": [
      {
        "text": "\\(87\\%\\)",
        "correct": false,
        "feedback": "Chose \\(87\\%\\). Found what percent the selling price is of the value, \\(87\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(27\\,840\\), which is the part recovered and not the loss. The loss is ₹ \\(32\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(4\\,160\\), which is \\(13\\%\\) of ₹ \\(32\\,000\\).",
        "misconceptionId": "G8-PERCENT:r11-A"
      },
      {
        "text": "\\(13\\%\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(50\\,000 × 0.8\\) = ₹ \\(40\\,000\\) after year \\(1\\) and ₹ \\(40\\,000 × 0.8\\) = ₹ \\(32\\,000\\) after year \\(2\\). The loss is ₹ \\(32\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(4\\,160\\), and \\(13\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(4\\,160\\)."
      },
      {
        "text": "\\(44.32\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44.32\\%\\). Compared the drop from the original price, ₹ \\(50\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(22\\,160\\), with ₹ \\(50\\,000\\), and \\(44.32\\%\\) of ₹ \\(50\\,000\\) = ₹ \\(22\\,160\\). That drop includes the depreciation; the sale loss is ₹ \\(32\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(4\\,160\\), which is \\(13\\%\\) of ₹ \\(32\\,000\\).",
        "misconceptionId": "G8-PERCENT:r11-C"
      },
      {
        "text": "\\(8.32\\%\\)",
        "correct": false,
        "feedback": "Chose \\(8.32\\%\\). Compared the loss of ₹ \\(4\\,160\\) with the original price instead of with the value at the sale, and \\(8.32\\%\\) of ₹ \\(50\\,000\\) = ₹ \\(4\\,160\\). The question asks for the percent of the value ₹ \\(32\\,000\\), and \\(13\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(4\\,160\\).",
        "misconceptionId": "G8-PERCENT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a machine sold at a loss after depreciation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r11-A",
        "description": "Chose \\(87\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found what percent the selling price is of the value, \\(87\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(27\\,840\\), which is the part recovered and not the loss.",
        "remediation": "The loss is ₹ \\(32\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(4\\,160\\), which is \\(13\\%\\) of ₹ \\(32\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-C",
        "description": "Chose \\(44.32\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the drop from the original price, ₹ \\(50\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(22\\,160\\), with ₹ \\(50\\,000\\), and \\(44.32\\%\\) of ₹ \\(50\\,000\\) = ₹ \\(22\\,160\\).",
        "remediation": "That drop includes the depreciation; the sale loss is ₹ \\(32\\,000\\) − ₹ \\(27\\,840\\) = ₹ \\(4\\,160\\), which is \\(13\\%\\) of ₹ \\(32\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-D",
        "description": "Chose \\(8.32\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the loss of ₹ \\(4\\,160\\) with the original price instead of with the value at the sale, and \\(8.32\\%\\) of ₹ \\(50\\,000\\) = ₹ \\(4\\,160\\).",
        "remediation": "The question asks for the percent of the value ₹ \\(32\\,000\\), and \\(13\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(4\\,160\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A bag is marked down by \\(20\\%\\), then a festival offer takes off \\(25\\%\\) of the reduced price, and then \\(5\\%\\) GST is added. Which ONE statement is true for every marked price?",
    "options": [
      {
        "text": "The final bill is \\(40\\%\\) below the marked price",
        "correct": false,
        "feedback": "Chose The final bill is \\(40\\%\\) below the marked price. Left out the GST: \\(0.8 × 0.75 = 0.6\\), which is \\(40\\%\\) below, but the \\(5\\%\\) GST is then added and lifts the bill to \\(0.63\\) of the marked price.",
        "misconceptionId": "G8-PERCENT:r12-A"
      },
      {
        "text": "The final bill is \\(45\\%\\) below the marked price",
        "correct": false,
        "feedback": "Chose The final bill is \\(45\\%\\) below the marked price. Added the two discounts, \\(20 + 25 = 45\\), which ignores that the \\(25\\%\\) is taken on the reduced price and that GST is added. For ₹ \\(1\\,000\\) the bill is ₹ \\(630\\).",
        "misconceptionId": "G8-PERCENT:r12-B"
      },
      {
        "text": "The final bill is \\(35\\%\\) below the marked price",
        "correct": false,
        "feedback": "Chose The final bill is \\(35\\%\\) below the marked price. Added \\(5\\) points of GST on the marked price to the \\(0.6\\), so \\(0.6 + 0.05 = 0.65\\). The GST is \\(5\\%\\) of the reduced price \\(0.6\\), which is \\(0.03\\).",
        "misconceptionId": "G8-PCTCHANGE:r12-C"
      },
      {
        "text": "The final bill is \\(37\\%\\) below the marked price",
        "correct": true,
        "feedback": "Correct. The multipliers are \\(0.8\\), \\(0.75\\) and \\(1.05\\), and \\(0.8 × 0.75 = 0.6\\) and \\(0.6 × 1.05 = 0.63\\), so the bill is \\(63\\%\\) of the marked price, which is \\(37\\%\\) below, for every marked price."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for settling a claim about a mark-up followed by a discount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r12-A",
        "description": "Chose The final bill is \\(40\\%\\) below the marked price",
        "rootCause": "Percentage Read as a Plain Number — Left out the GST: \\(0.8 × 0.75 = 0.6\\), which is \\(40\\%\\) below, but the \\(5\\%\\) GST is then added and lifts the bill to \\(0.63\\) of the marked price.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:r12-B",
        "description": "Chose The final bill is \\(45\\%\\) below the marked price",
        "rootCause": "Percentage Read as a Plain Number — Added the two discounts, \\(20 + 25 = 45\\), which ignores that the \\(25\\%\\) is taken on the reduced price and that GST is added.",
        "remediation": "For ₹ \\(1\\,000\\) the bill is ₹ \\(630\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r12-C",
        "description": "Chose The final bill is \\(35\\%\\) below the marked price",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added \\(5\\) points of GST on the marked price to the \\(0.6\\), so \\(0.6 + 0.05 = 0.65\\).",
        "remediation": "The GST is \\(5\\%\\) of the reduced price \\(0.6\\), which is \\(0.03\\)."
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
  title: "Commercial Arithmetic — Synthesis",
  subtitle: "Grade 8 · Level 3 · Synthesis",
  description: "Percentage change and chains, discount, profit and loss with overheads, tax and GST bills, compound ratio and partnership, simple and compound interest, growth and depreciation, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including working back from a total; finding the first mistake in a worked tax or interest calculation; and deciding which statement about percentages is true. Many questions join two ideas, so write your working before you choose. It is untimed. ₹ means rupees. A percentage such as 15% means 15 out of every 100. A multiplier such as 1.05 stands for an increase of 5%. A ratio is written like 3 : 4. A ☐ in a question is an empty box for the number that fits. Numbers of four digits or more have commas, for example ₹ 10,200. Every answer is exact: nothing is rounded. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
