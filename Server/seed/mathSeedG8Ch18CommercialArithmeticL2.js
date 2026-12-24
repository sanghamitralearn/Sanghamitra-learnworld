// Commercial Arithmetic — Grade 8, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-percentages-commercial-maths-level-2.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch18CommercialArithmeticL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-18-commercial-arithmetic";
const CHAPTER_NAME = "Commercial Arithmetic";
const LEVEL = 2;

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
    "question": "A plumber's visit fee is ₹ \\(750\\). The fee goes up by \\(12\\%\\). What is the new fee?",
    "options": [
      {
        "text": "₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(90\\). Found \\(12\\%\\) of ₹ \\(750\\) and gave that as the fee, but it is only the rise. \\(12\\%\\) of ₹ \\(750\\) = ₹ \\(90\\), so the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\).",
        "misconceptionId": "G8-PERCENT:w1-A"
      },
      {
        "text": "₹ \\(660\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(660\\). Subtracted the \\(12\\%\\) from the fee, although the fee goes up. ₹ \\(750\\) − ₹ \\(90\\) = ₹ \\(660\\) is a fall, and the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\).",
        "misconceptionId": "G8-PERCENT:w1-B"
      },
      {
        "text": "₹ \\(840\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\%\\) of ₹ \\(750\\) = ₹ \\(90\\), so the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\)."
      },
      {
        "text": "₹ \\(762\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(762\\). Added \\(12\\) rupees to the fee, as if the \\(12\\) in \\(12\\%\\) were rupees. The rise is \\(12\\%\\) of ₹ \\(750\\) = ₹ \\(90\\), so the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\).",
        "misconceptionId": "G8-PERCENT:w1-D"
      }
    ],
    "retryHint": "Work out \\(12\\%\\) of the old fee first, and then ask yourself whether a rise makes the fee larger or smaller.",
    "backward": "Stage 8 8Nf.05, increasing an amount by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w1-A",
        "description": "Chose ₹ \\(90\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(12\\%\\) of ₹ \\(750\\) and gave that as the fee, but it is only the rise.",
        "remediation": "\\(12\\%\\) of ₹ \\(750\\) = ₹ \\(90\\), so the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-B",
        "description": "Chose ₹ \\(660\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the \\(12\\%\\) from the fee, although the fee goes up.",
        "remediation": "₹ \\(750\\) − ₹ \\(90\\) = ₹ \\(660\\) is a fall, and the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-D",
        "description": "Chose ₹ \\(762\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(12\\) rupees to the fee, as if the \\(12\\) in \\(12\\%\\) were rupees.",
        "remediation": "The rise is \\(12\\%\\) of ₹ \\(750\\) = ₹ \\(90\\), so the new fee is ₹ \\(750\\) + ₹ \\(90\\) = ₹ \\(840\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "Imran uses a coupon worth \\(30\\%\\) of the label price of a cricket bat, and the label says ₹ \\(1\\,120\\). How many rupees does he hand over at the counter?",
    "options": [
      {
        "text": "₹ \\(784\\)",
        "correct": true,
        "feedback": "Correct. \\(30\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(336\\), so ₹ \\(1\\,120\\) − ₹ \\(336\\) = ₹ \\(784\\); or ₹ \\(1\\,120 × 0.7\\) = ₹ \\(784\\)."
      },
      {
        "text": "₹ \\(336\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(336\\). Found \\(30\\%\\) of the marked price and gave it as the price paid. \\(30\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(336\\) is the amount taken off, so the price paid is ₹ \\(1\\,120\\) − ₹ \\(336\\) = ₹ \\(784\\).",
        "misconceptionId": "G8-PERCENT:w2-B"
      },
      {
        "text": "₹ \\(1\\,090\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,090\\). Knocked ₹ \\(30\\) off the label as though the percent sign stood for rupees. The reduction must be \\(30\\) out of every \\(100\\) of the label, which is \\(30\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(336\\).",
        "misconceptionId": "G8-PERCENT:w2-C"
      },
      {
        "text": "₹ \\(1\\,456\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,456\\). Added the \\(30\\%\\) to the marked price: ₹ \\(1\\,120\\) + ₹ \\(336\\) = ₹ \\(1\\,456\\). Taking a percent off lowers the price: ₹ \\(1\\,120\\) − ₹ \\(336\\) = ₹ \\(784\\).",
        "misconceptionId": "G8-PERCENT:w2-D"
      }
    ],
    "retryHint": "Work out the amount of the reduction first, then decide what the question asks for.",
    "backward": "Stage 8 8Nf.05, decreasing an amount by a percentage with the multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w2-B",
        "description": "Chose ₹ \\(336\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(30\\%\\) of the marked price and gave it as the price paid.",
        "remediation": "\\(30\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(336\\) is the amount taken off, so the price paid is ₹ \\(1\\,120\\) − ₹ \\(336\\) = ₹ \\(784\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-C",
        "description": "Chose ₹ \\(1\\,090\\)",
        "rootCause": "Percentage Read as a Plain Number — Knocked ₹ \\(30\\) off the label as though the percent sign stood for rupees.",
        "remediation": "The reduction must be \\(30\\) out of every \\(100\\) of the label, which is \\(30\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(336\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-D",
        "description": "Chose ₹ \\(1\\,456\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the \\(30\\%\\) to the marked price: ₹ \\(1\\,120\\) + ₹ \\(336\\) = ₹ \\(1\\,456\\).",
        "remediation": "Taking a percent off lowers the price: ₹ \\(1\\,120\\) − ₹ \\(336\\) = ₹ \\(784\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A tailor charges ₹ \\(650\\) to stitch a school uniform. The bill adds \\(18\\%\\) GST to this charge. What is the total on the bill?",
    "options": [
      {
        "text": "₹ \\(117\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(117\\). Worked out the GST, \\(18\\%\\) of ₹ \\(650\\) = ₹ \\(117\\), and gave it as the total. The bill holds the charge and the GST: ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\).",
        "misconceptionId": "G8-PERCENT:w3-A"
      },
      {
        "text": "₹ \\(668\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(668\\). Added \\(18\\) rupees instead of \\(18\\) percent, ₹ \\(650\\) + ₹ \\(18\\) = ₹ \\(668\\). The GST is \\(18\\%\\) of the charge, ₹ \\(117\\), so the total is ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\).",
        "misconceptionId": "G8-PERCENT:w3-B"
      },
      {
        "text": "₹ \\(533\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(533\\). Took the GST off the charge, ₹ \\(650\\) − ₹ \\(117\\) = ₹ \\(533\\), as if GST lowered the bill. GST is added: ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\).",
        "misconceptionId": "G8-OTHER:w3-C"
      },
      {
        "text": "₹ \\(767\\)",
        "correct": true,
        "feedback": "Correct. \\(18\\%\\) of ₹ \\(650\\) = ₹ \\(117\\), so the total is ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\)."
      }
    ],
    "retryHint": "Work out \\(18\\%\\) of the charge in rupees first, then decide what the customer pays altogether.",
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount; adding GST is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w3-A",
        "description": "Chose ₹ \\(117\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the GST, \\(18\\%\\) of ₹ \\(650\\) = ₹ \\(117\\), and gave it as the total.",
        "remediation": "The bill holds the charge and the GST: ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w3-B",
        "description": "Chose ₹ \\(668\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(18\\) rupees instead of \\(18\\) percent, ₹ \\(650\\) + ₹ \\(18\\) = ₹ \\(668\\).",
        "remediation": "The GST is \\(18\\%\\) of the charge, ₹ \\(117\\), so the total is ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w3-C",
        "description": "Chose ₹ \\(533\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the GST off the charge, ₹ \\(650\\) − ₹ \\(117\\) = ₹ \\(533\\), as if GST lowered the bill.",
        "remediation": "GST is added: ₹ \\(650\\) + ₹ \\(117\\) = ₹ \\(767\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "In the first class the ratio of pens to pencils is \\(3 : 4\\), and in the second it is \\(7 : 5\\). What is the compound ratio of these two?",
    "options": [
      {
        "text": "\\(10 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(10 : 9\\). Added the first terms \\(3 + 7 = 10\\) and the second terms \\(4 + 5 = 9\\), but a compound ratio combines each pair of terms by multiplying, \\(3 × 7 = 21\\) and \\(4 × 5 = 20\\).",
        "misconceptionId": "G8-RATIO:w4-A"
      },
      {
        "text": "\\(21 : 20\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 7 = 21\\) and \\(4 × 5 = 20\\), so the compound ratio is \\(21 : 20\\)."
      },
      {
        "text": "\\(1 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 2\\). Added the first terms \\(3 + 7 = 10\\) but multiplied the second terms \\(4 × 5 = 20\\), then reduced \\(10 : 20\\) to \\(1 : 2\\). The first terms must be multiplied too, \\(3 × 7 = 21\\).",
        "misconceptionId": "G8-RATIOPARTS:w4-C"
      },
      {
        "text": "\\(7 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 3\\). Got the first term of the answer right, \\(3 × 7 = 21\\), but made the second term \\(4 + 5 = 9\\) by adding, and \\(21 : 9\\) reduces to \\(7 : 3\\). Both terms need the same operation, so the second is \\(4 × 5 = 20\\).",
        "misconceptionId": "G8-RATIOPARTS:w4-D"
      }
    ],
    "retryHint": "Look at the two first terms and the two second terms separately, and decide how each pair becomes one term of the answer.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:w4-A",
        "description": "Chose \\(10 : 9\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the first terms \\(3 + 7 = 10\\) and the second terms \\(4 + 5 = 9\\), but a compound ratio combines each pair of terms by multiplying, \\(3 × 7 = 21\\) and \\(4 × 5 = 20\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:w4-C",
        "description": "Chose \\(1 : 2\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the first terms \\(3 + 7 = 10\\) but multiplied the second terms \\(4 × 5 = 20\\), then reduced \\(10 : 20\\) to \\(1 : 2\\).",
        "remediation": "The first terms must be multiplied too, \\(3 × 7 = 21\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:w4-D",
        "description": "Chose \\(7 : 3\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Got the first term of the answer right, \\(3 × 7 = 21\\), but made the second term \\(4 + 5 = 9\\) by adding, and \\(21 : 9\\) reduces to \\(7 : 3\\).",
        "remediation": "Both terms need the same operation, so the second is \\(4 × 5 = 20\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A cooperative society lends ₹ \\(3\\,200\\) at \\(5\\%\\) simple interest a year for \\(2\\) years. What is the total to repay, interest included?",
    "options": [
      {
        "text": "₹ \\(320\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(320\\). Stopped at the interest for \\(2\\) years, \\(2\\) × ₹ \\(160\\) = ₹ \\(320\\), and did not add the loan itself. The total to repay is ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\).",
        "misconceptionId": "G8-MULTISTEP:w5-A"
      },
      {
        "text": "₹ \\(3\\,360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,360\\). Added the interest for one year only, ₹ \\(3\\,200\\) + ₹ \\(160\\) = ₹ \\(3\\,360\\), and left out the second year. Two years give \\(2\\) × ₹ \\(160\\) = ₹ \\(320\\), so ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\).",
        "misconceptionId": "G8-INCOMPLETE:w5-B"
      },
      {
        "text": "₹ \\(3\\,528\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,528\\). Worked out the second year's \\(5\\%\\) on the larger amount, ₹ \\(3\\,360 × 1.05\\) = ₹ \\(3\\,528\\), which makes the interest compound. Simple interest stays at \\(5\\%\\) of ₹ \\(3\\,200\\) = ₹ \\(160\\) each year, so the total is ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\).",
        "misconceptionId": "G8-PERCENT:w5-C"
      },
      {
        "text": "₹ \\(3\\,520\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) of ₹ \\(3\\,200\\) = ₹ \\(160\\) a year, so \\(2\\) years give \\(2\\) × ₹ \\(160\\) = ₹ \\(320\\), and ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\)."
      }
    ],
    "retryHint": "Find the interest for one year, then use the number of years, and think about what the society needs back in all.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers simple interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:w5-A",
        "description": "Chose ₹ \\(320\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Stopped at the interest for \\(2\\) years, \\(2\\) × ₹ \\(160\\) = ₹ \\(320\\), and did not add the loan itself.",
        "remediation": "The total to repay is ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w5-B",
        "description": "Chose ₹ \\(3\\,360\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the interest for one year only, ₹ \\(3\\,200\\) + ₹ \\(160\\) = ₹ \\(3\\,360\\), and left out the second year.",
        "remediation": "Two years give \\(2\\) × ₹ \\(160\\) = ₹ \\(320\\), so ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w5-C",
        "description": "Chose ₹ \\(3\\,528\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the second year's \\(5\\%\\) on the larger amount, ₹ \\(3\\,360 × 1.05\\) = ₹ \\(3\\,528\\), which makes the interest compound.",
        "remediation": "Simple interest stays at \\(5\\%\\) of ₹ \\(3\\,200\\) = ₹ \\(160\\) each year, so the total is ₹ \\(3\\,200\\) + ₹ \\(320\\) = ₹ \\(3\\,520\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A seller mixes two teas in the ratio \\(3 : 2\\) by weight. They cost ₹ \\(40\\) and ₹ \\(65\\) a kilogram. What does a kilogram of the mixture cost?",
    "options": [
      {
        "text": "₹ \\(52.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(52.50\\). Took the plain mean of the two prices, \\((40 + 65) ÷ 2 = 52.5\\), which treats the teas as equal in weight although there is more of the cheaper one. Weighting by the ratio gives ₹ \\(50\\).",
        "misconceptionId": "G8-RATIO:w6-A"
      },
      {
        "text": "₹ \\(55\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(55\\). Swapped the weights, so \\(2\\) parts cost ₹ \\(40\\) and \\(3\\) parts cost ₹ \\(65\\): \\(2 × 40 + 3 × 65 = 275\\) and \\(275 ÷ 5 = 55\\). The cheaper tea has \\(3\\) parts: \\(3 × 40 + 2 × 65 = 250\\) and \\(250 ÷ 5 = 50\\).",
        "misconceptionId": "G8-RATIOORDER:w6-B"
      },
      {
        "text": "₹ \\(50\\)",
        "correct": true,
        "feedback": "Correct. Of every \\(5\\) kilograms, \\(3\\) cost \\(3 × 40 = 120\\) and \\(2\\) cost \\(2 × 65 = 130\\), so \\(5\\) kilograms cost \\(120 + 130 = 250\\) and one kilogram costs \\(250 ÷ 5 = 50\\), which is ₹ \\(50\\)."
      },
      {
        "text": "₹ \\(105\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(105\\). Added the two prices, \\(40 + 65 = 105\\), which would be the cost of a kilogram of each, not of one kilogram of the mixture.",
        "misconceptionId": "G8-UNITCONV:w6-D"
      }
    ],
    "retryHint": "Find what each tea in one lot costs, add the two costs, then share that total over every kilogram in the lot.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:w6-A",
        "description": "Chose ₹ \\(52.50\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took the plain mean of the two prices, \\((40 + 65) ÷ 2 = 52.5\\), which treats the teas as equal in weight although there is more of the cheaper one.",
        "remediation": "Weighting by the ratio gives ₹ \\(50\\)."
      },
      {
        "misconceptionId": "G8-RATIOORDER:w6-B",
        "description": "Chose ₹ \\(55\\)",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the weights, so \\(2\\) parts cost ₹ \\(40\\) and \\(3\\) parts cost ₹ \\(65\\): \\(2 × 40 + 3 × 65 = 275\\) and \\(275 ÷ 5 = 55\\).",
        "remediation": "The cheaper tea has \\(3\\) parts: \\(3 × 40 + 2 × 65 = 250\\) and \\(250 ÷ 5 = 50\\)."
      },
      {
        "misconceptionId": "G8-UNITCONV:w6-D",
        "description": "Chose ₹ \\(105\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Added the two prices, \\(40 + 65 = 105\\), which would be the cost of a kilogram of each, not of one kilogram of the mixture.",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A stationer collects ₹ \\(860\\) from selling a carton of pens that cost her ₹ \\(800\\). The profit is what percent of that cost?",
    "options": [
      {
        "text": "\\(7.5\\%\\)",
        "correct": true,
        "feedback": "Correct. The profit is ₹ \\(860\\) − ₹ \\(800\\) = ₹ \\(60\\), and ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so the profit is \\(7.5\\%\\) of the cost price."
      },
      {
        "text": "\\(6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(6\\%\\). Divided the profit ₹ \\(60\\) by \\(10\\) instead of by the cost price. ₹ \\(60 ÷ 10 = 6\\) does not compare the profit with ₹ \\(800\\): ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\).",
        "misconceptionId": "G8-WRONGOP:w7-B"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Used the profit in rupees as the percent, without comparing it with the cost. The profit is ₹ \\(860\\) − ₹ \\(800\\) = ₹ \\(60\\), and ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\).",
        "misconceptionId": "G8-PERCENT:w7-C"
      },
      {
        "text": "\\(0.6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\%\\). Divided the profit ₹ \\(60\\) by \\(100\\) and wrote the answer as a percent. ₹ \\(60 ÷ 100 = 0.6\\) compares the profit with \\(100\\) rupees: ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\).",
        "misconceptionId": "G8-PERCENT:w7-D"
      }
    ],
    "retryHint": "Find the profit in rupees first, then ask what it is a part of.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers profit percent on the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w7-B",
        "description": "Chose \\(6\\%\\)",
        "rootCause": "Wrong Operation Substituted — Divided the profit ₹ \\(60\\) by \\(10\\) instead of by the cost price.",
        "remediation": "₹ \\(60 ÷ 10 = 6\\) does not compare the profit with ₹ \\(800\\): ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-C",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the profit in rupees as the percent, without comparing it with the cost.",
        "remediation": "The profit is ₹ \\(860\\) − ₹ \\(800\\) = ₹ \\(60\\), and ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-D",
        "description": "Chose \\(0.6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the profit ₹ \\(60\\) by \\(100\\) and wrote the answer as a percent.",
        "remediation": "₹ \\(60 ÷ 100 = 0.6\\) compares the profit with \\(100\\) rupees: ₹ \\(60\\) ÷ ₹ \\(800 × 100 = 7.5\\), so \\(7.5\\%\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A town library has \\(2\\,500\\) members. The number of members grows by \\(6\\%\\) in a year. How many members does it have after the year?",
    "options": [
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). Found \\(6\\%\\) of \\(2\\,500\\) and stopped, so this is only the increase. Since \\(6\\%\\) of \\(2\\,500 = 150\\), the library now has \\(2\\,500 + 150 = 2\\,650\\) members.",
        "misconceptionId": "G8-PERCENT:w8-A"
      },
      {
        "text": "\\(2\\,650\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\%\\) of \\(2\\,500 = 150\\), so \\(2\\,500 + 150 = 2\\,650\\); the same result comes from \\(2\\,500 × 1.06 = 2\\,650\\)."
      },
      {
        "text": "\\(2\\,506\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,506\\). Read \\(6\\%\\) as six extra members and tacked it onto the count, \\(2\\,500 + 6 = 2\\,506\\). A percent is a share of the \\(2\\,500\\), so the rise is \\(6\\%\\) of \\(2\\,500 = 150\\), and the library has \\(2\\,500 + 150 = 2\\,650\\).",
        "misconceptionId": "G8-PERCENT:w8-C"
      },
      {
        "text": "\\(2\\,350\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,350\\). Subtracted the increase when the number of members rose. Subtracting gives \\(2\\,500 − 150 = 2\\,350\\), a smaller club, whereas a rise of \\(6\\%\\) means \\(2\\,500 + 150 = 2\\,650\\).",
        "misconceptionId": "G8-PERCENT:w8-D"
      }
    ],
    "retryHint": "Find the part of the starting number that the percent stands for, then decide whether it is added or taken away.",
    "backward": "Stage 8 8Nf.05, increasing an amount by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w8-A",
        "description": "Chose \\(150\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(6\\%\\) of \\(2\\,500\\) and stopped, so this is only the increase.",
        "remediation": "Since \\(6\\%\\) of \\(2\\,500 = 150\\), the library now has \\(2\\,500 + 150 = 2\\,650\\) members."
      },
      {
        "misconceptionId": "G8-PERCENT:w8-C",
        "description": "Chose \\(2\\,506\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(6\\%\\) as six extra members and tacked it onto the count, \\(2\\,500 + 6 = 2\\,506\\).",
        "remediation": "A percent is a share of the \\(2\\,500\\), so the rise is \\(6\\%\\) of \\(2\\,500 = 150\\), and the library has \\(2\\,500 + 150 = 2\\,650\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w8-D",
        "description": "Chose \\(2\\,350\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the increase when the number of members rose.",
        "remediation": "Subtracting gives \\(2\\,500 − 150 = 2\\,350\\), a smaller club, whereas a rise of \\(6\\%\\) means \\(2\\,500 + 150 = 2\\,650\\)."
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
    "question": "A canteen sold \\(50\\) samosas on Monday and \\(41\\) on Tuesday. By what percent did the sales fall from Monday to Tuesday?",
    "options": [
      {
        "text": "\\(9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(9\\%\\). Subtracted \\(41\\) from \\(50\\) and wrote the fall of \\(9\\) as the percent without comparing it with Monday's \\(50\\). The fall is compared with the starting number: \\(9 ÷ 50 = 0.18\\), which is \\(18\\%\\).",
        "misconceptionId": "G8-PERCENT:d1-A"
      },
      {
        "text": "\\(41\\%\\)",
        "correct": false,
        "feedback": "Chose \\(41\\%\\). Read Tuesday's \\(41\\) samosas as the percent. The percent compares the fall of \\(9\\) with Monday's \\(50\\), and \\(9 ÷ 50 = 0.18\\), so the fall is \\(18\\%\\).",
        "misconceptionId": "G8-PERCENT:d1-B"
      },
      {
        "text": "\\(18\\%\\)",
        "correct": true,
        "feedback": "Correct. The fall is \\(50 − 41 = 9\\), and \\(9 ÷ 50 = 0.18\\), so the sales fell by \\(18\\%\\)."
      },
      {
        "text": "\\(82\\%\\)",
        "correct": false,
        "feedback": "Chose \\(82\\%\\). Divided \\(41\\) by \\(50\\), which gives Tuesday's sales as a percent of Monday's, and did not take that away from \\(100\\%\\). \\(41 ÷ 50 = 0.82\\), so Tuesday's sales are \\(82\\%\\) of Monday's and the fall is \\(100\\% − 82\\% = 18\\%\\).",
        "misconceptionId": "G8-PERCENT:d1-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a percent change found from two values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d1-A",
        "description": "Chose \\(9\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(41\\) from \\(50\\) and wrote the fall of \\(9\\) as the percent without comparing it with Monday's \\(50\\).",
        "remediation": "The fall is compared with the starting number: \\(9 ÷ 50 = 0.18\\), which is \\(18\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-B",
        "description": "Chose \\(41\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read Tuesday's \\(41\\) samosas as the percent.",
        "remediation": "The percent compares the fall of \\(9\\) with Monday's \\(50\\), and \\(9 ÷ 50 = 0.18\\), so the fall is \\(18\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-D",
        "description": "Chose \\(82\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(41\\) by \\(50\\), which gives Tuesday's sales as a percent of Monday's, and did not take that away from \\(100\\%\\).",
        "remediation": "\\(41 ÷ 50 = 0.82\\), so Tuesday's sales are \\(82\\%\\) of Monday's and the fall is \\(100\\% − 82\\% = 18\\%\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A trader buys a table fan for ₹ \\(1\\,250\\) and has to sell it for ₹ \\(1\\,050\\). What is his loss as a percent of the cost price?",
    "options": [
      {
        "text": "\\(84\\%\\)",
        "correct": false,
        "feedback": "Chose \\(84\\%\\). Compared the selling price with the cost: ₹ \\(1\\,050\\) ÷ ₹ \\(1\\,250 = 0.84\\), which is the share of the cost that came back. The loss is the share that did not: ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\), which is \\(16\\%\\).",
        "misconceptionId": "G8-COMPARE:d2-A"
      },
      {
        "text": "\\(16\\%\\)",
        "correct": true,
        "feedback": "Correct. The loss is ₹ \\(1\\,250\\) − ₹ \\(1\\,050\\) = ₹ \\(200\\), and ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\), so the loss is \\(16\\%\\) of the cost price."
      },
      {
        "text": "\\(2\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2\\%\\). Divided the loss ₹ \\(200\\) by \\(100\\) and called the result a percent. ₹ \\(200 ÷ 100 = 2\\) does not compare the loss with the cost: ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\), which is \\(16\\%\\).",
        "misconceptionId": "G8-PERCENT:d2-C"
      },
      {
        "text": "\\(0.16\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.16\\%\\). Worked out ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\) and wrote it with a percent sign without multiplying by \\(100\\). The decimal \\(0.16\\) is \\(16\\%\\).",
        "misconceptionId": "G8-PERCENT:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers loss percent on the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d2-A",
        "description": "Chose \\(84\\%\\)",
        "rootCause": "Values Not Actually Compared — Compared the selling price with the cost: ₹ \\(1\\,050\\) ÷ ₹ \\(1\\,250 = 0.84\\), which is the share of the cost that came back.",
        "remediation": "The loss is the share that did not: ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\), which is \\(16\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d2-C",
        "description": "Chose \\(2\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the loss ₹ \\(200\\) by \\(100\\) and called the result a percent.",
        "remediation": "₹ \\(200 ÷ 100 = 2\\) does not compare the loss with the cost: ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\), which is \\(16\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d2-D",
        "description": "Chose \\(0.16\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out ₹ \\(200\\) ÷ ₹ \\(1\\,250 = 0.16\\) and wrote it with a percent sign without multiplying by \\(100\\).",
        "remediation": "The decimal \\(0.16\\) is \\(16\\%\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "Under the older slabs of the textbook, garments priced ₹ \\(1\\,000\\) or less carry \\(5\\%\\) GST and garments above ₹ \\(1\\,000\\) carry \\(12\\%\\) GST. A school blazer is priced ₹ \\(1\\,320\\) before GST. How much GST is charged?",
    "options": [
      {
        "text": "₹ \\(224.40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(224.40\\). Added the two slabs, \\(5\\% + 12\\% = 17\\%\\), and took \\(17\\%\\) of the price, ₹ \\(1\\,320 × 0.17\\) = ₹ \\(224.40\\). Only one slab applies, and for a price above ₹ \\(1\\,000\\) it is \\(12\\%\\).",
        "misconceptionId": "G8-PERCENT:d3-A"
      },
      {
        "text": "₹ \\(112.20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(112.20\\). Averaged the slabs, \\((5\\% + 12\\%) ÷ 2 = 8.5\\%\\), and took \\(8.5\\%\\) of ₹ \\(1\\,320\\) = ₹ \\(112.20\\). The rule picks one slab, \\(12\\%\\), and ₹ \\(1\\,320 × 0.12\\) = ₹ \\(158.40\\).",
        "misconceptionId": "G8-PERCENT:d3-B"
      },
      {
        "text": "₹ \\(66\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(66\\). Used the lower slab, \\(5\\%\\) of ₹ \\(1\\,320\\) = ₹ \\(66\\), which puts the slab the wrong way round. The price is above ₹ \\(1\\,000\\), so the \\(12\\%\\) slab gives ₹ \\(1\\,320 × 0.12\\) = ₹ \\(158.40\\).",
        "misconceptionId": "G8-PERCENT:d3-C"
      },
      {
        "text": "₹ \\(158.40\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(1\\,320\\) is above ₹ \\(1\\,000\\), so the \\(12\\%\\) slab applies: \\(12\\%\\) of ₹ \\(1\\,320\\) = ₹ \\(158.40\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers GST slabs; the \\(12\\%\\) slab is the textbook's older slab, Telangana Class VIII Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d3-A",
        "description": "Chose ₹ \\(224.40\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two slabs, \\(5\\% + 12\\% = 17\\%\\), and took \\(17\\%\\) of the price, ₹ \\(1\\,320 × 0.17\\) = ₹ \\(224.40\\).",
        "remediation": "Only one slab applies, and for a price above ₹ \\(1\\,000\\) it is \\(12\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d3-B",
        "description": "Chose ₹ \\(112.20\\)",
        "rootCause": "Percentage Read as a Plain Number — Averaged the slabs, \\((5\\% + 12\\%) ÷ 2 = 8.5\\%\\), and took \\(8.5\\%\\) of ₹ \\(1\\,320\\) = ₹ \\(112.20\\).",
        "remediation": "The rule picks one slab, \\(12\\%\\), and ₹ \\(1\\,320 × 0.12\\) = ₹ \\(158.40\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d3-C",
        "description": "Chose ₹ \\(66\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the lower slab, \\(5\\%\\) of ₹ \\(1\\,320\\) = ₹ \\(66\\), which puts the slab the wrong way round.",
        "remediation": "The price is above ₹ \\(1\\,000\\), so the \\(12\\%\\) slab gives ₹ \\(1\\,320 × 0.12\\) = ₹ \\(158.40\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Divya puts in ₹ \\(7\\,000\\) and Eesha puts in ₹ \\(5\\,000\\). They share a profit of ₹ \\(9\\,900\\) by investment. How much more than Eesha does Divya get?",
    "options": [
      {
        "text": "₹ \\(1\\,650\\)",
        "correct": true,
        "feedback": "Correct. \\(7 : 5\\) is \\(7 + 5 = 12\\) parts, so one part is \\(9\\,900 ÷ 12 = 825\\). Divya has \\(7 − 5 = 2\\) more parts, and \\(2 × 825 = 1\\,650\\)."
      },
      {
        "text": "₹ \\(2\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,000\\). Subtracted the investments, \\(7\\,000 − 5\\,000 = 2\\,000\\), which ignores how the profit is shared. The gap in the profit is \\(2\\) parts of \\(825\\), which is \\(1\\,650\\).",
        "misconceptionId": "G8-INCOMPLETE:d4-B"
      },
      {
        "text": "₹ \\(825\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(825\\). Found the value of one part, \\(9\\,900 ÷ 12 = 825\\), and stopped, but Divya has \\(2\\) parts more than Eesha, so the gap is \\(2 × 825 = 1\\,650\\).",
        "misconceptionId": "G8-RATIOPARTS:d4-C"
      },
      {
        "text": "₹ \\(5\\,775\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,775\\). Gave Divya's whole share, \\(7 × 825 = 5\\,775\\), instead of the amount by which it exceeds Eesha's share of \\(5 × 825 = 4\\,125\\).",
        "misconceptionId": "G8-WRONGOP:d4-D"
      }
    ],
    "backward": "Stage 8 8Nf.10 and 8Nf.11, dividing an amount in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d4-B",
        "description": "Chose ₹ \\(2\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the investments, \\(7\\,000 − 5\\,000 = 2\\,000\\), which ignores how the profit is shared.",
        "remediation": "The gap in the profit is \\(2\\) parts of \\(825\\), which is \\(1\\,650\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d4-C",
        "description": "Chose ₹ \\(825\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the value of one part, \\(9\\,900 ÷ 12 = 825\\), and stopped, but Divya has \\(2\\) parts more than Eesha, so the gap is \\(2 × 825 = 1\\,650\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-WRONGOP:d4-D",
        "description": "Chose ₹ \\(5\\,775\\)",
        "rootCause": "Wrong Operation Substituted — Gave Divya's whole share, \\(7 × 825 = 5\\,775\\), instead of the amount by which it exceeds Eesha's share of \\(5 × 825 = 4\\,125\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A town has \\(25\\,000\\) people and its population grows by \\(4\\%\\) every year. How many people live there after \\(2\\) years?",
    "options": [
      {
        "text": "\\(2\\,040\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,040\\). Found the total growth, \\(27\\,040 − 25\\,000 = 2\\,040\\), but the question asks how many people live there, not how many were added. So \\(25\\,000 + 2\\,040 = 27\\,040\\).",
        "misconceptionId": "G8-WRONGQ:d5-A"
      },
      {
        "text": "\\(26\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(26\\,000\\). Applied the \\(4\\%\\) for one year only, \\(25\\,000 × 1.04 = 26\\,000\\), which is the population after year \\(1\\). The second year multiplies again: \\(26\\,000 × 1.04 = 27\\,040\\).",
        "misconceptionId": "G8-PERCENT:d5-B"
      },
      {
        "text": "\\(27\\,040\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\,000 × 1.04 = 26\\,000\\) after year \\(1\\), then \\(26\\,000 × 1.04 = 27\\,040\\) after year \\(2\\)."
      },
      {
        "text": "\\(27\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(27\\,000\\). Took \\(4\\%\\) of the original \\(25\\,000\\) for each year, adding \\(1\\,000\\) twice, as if \\(4\\%\\) for \\(2\\) years were \\(8\\%\\). But year \\(2\\)'s growth is \\(4\\%\\) of \\(26\\,000 = 1\\,040\\), so \\(26\\,000 + 1\\,040 = 27\\,040\\).",
        "misconceptionId": "G8-PERCENT:d5-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d5-A",
        "description": "Chose \\(2\\,040\\)",
        "rootCause": "Wrong Value Reported — Found the total growth, \\(27\\,040 − 25\\,000 = 2\\,040\\), but the question asks how many people live there, not how many were added.",
        "remediation": "So \\(25\\,000 + 2\\,040 = 27\\,040\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d5-B",
        "description": "Chose \\(26\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Applied the \\(4\\%\\) for one year only, \\(25\\,000 × 1.04 = 26\\,000\\), which is the population after year \\(1\\).",
        "remediation": "The second year multiplies again: \\(26\\,000 × 1.04 = 27\\,040\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d5-D",
        "description": "Chose \\(27\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(4\\%\\) of the original \\(25\\,000\\) for each year, adding \\(1\\,000\\) twice, as if \\(4\\%\\) for \\(2\\) years were \\(8\\%\\).",
        "remediation": "But year \\(2\\)'s growth is \\(4\\%\\) of \\(26\\,000 = 1\\,040\\), so \\(26\\,000 + 1\\,040 = 27\\,040\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A dairy mixes \\(6\\) litres of milk with \\(15\\%\\) cream and \\(4\\) litres of milk with \\(35\\%\\) cream. What percent of the mixture is cream?",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Took the plain mean of \\(15\\%\\) and \\(35\\%\\), \\((15 + 35) ÷ 2 = 25\\), which ignores that there are \\(6\\) litres of the thinner milk and only \\(4\\) litres of the richer one. Weighting gives \\(23\\%\\).",
        "misconceptionId": "G8-PERCENT:d6-A"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Added the two percentages, \\(15 + 35 = 50\\), but a mixture cannot hold more cream than its richest part, which is \\(35\\%\\).",
        "misconceptionId": "G8-PERCENT:d6-B"
      },
      {
        "text": "\\(27\\%\\)",
        "correct": false,
        "feedback": "Chose \\(27\\%\\). Reversed the amounts, so that \\(4\\) litres had \\(15\\%\\) and \\(6\\) litres had \\(35\\%\\): \\(15\\%\\) of \\(4 = 0.6\\) and \\(35\\%\\) of \\(6 = 2.1\\) litres, and \\(0.6 + 2.1 = 2.7\\) in \\(10\\) litres, which is \\(27\\%\\). The \\(6\\) litres is the \\(15\\%\\) milk.",
        "misconceptionId": "G8-PERCENT:d6-C"
      },
      {
        "text": "\\(23\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of \\(6 = 0.9\\) and \\(35\\%\\) of \\(4 = 1.4\\) litres, so the cream is \\(0.9 + 1.4 = 2.3\\) litres in \\(6 + 4 = 10\\) litres. Then \\(2.3 ÷ 10 = 0.23\\), which is \\(23\\%\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a mixture of two percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d6-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the plain mean of \\(15\\%\\) and \\(35\\%\\), \\((15 + 35) ÷ 2 = 25\\), which ignores that there are \\(6\\) litres of the thinner milk and only \\(4\\) litres of the richer one.",
        "remediation": "Weighting gives \\(23\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d6-B",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two percentages, \\(15 + 35 = 50\\), but a mixture cannot hold more cream than its richest part, which is \\(35\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d6-C",
        "description": "Chose \\(27\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Reversed the amounts, so that \\(4\\) litres had \\(15\\%\\) and \\(6\\) litres had \\(35\\%\\): \\(15\\%\\) of \\(4 = 0.6\\) and \\(35\\%\\) of \\(6 = 2.1\\) litres, and \\(0.6 + 2.1 = 2.7\\) in \\(10\\) litres, which is \\(27\\%\\).",
        "remediation": "The \\(6\\) litres is the \\(15\\%\\) milk."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "After a \\(25\\%\\) rise, a bicycle costs ₹ \\(12\\,000\\). What did the bicycle cost before the rise?",
    "options": [
      {
        "text": "₹ \\(9\\,600\\)",
        "correct": true,
        "feedback": "Correct. After a \\(25\\%\\) rise the price is \\(125\\%\\) of the old price, so the old price is ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\). Check: ₹ \\(9\\,600 × 1.25\\) = ₹ \\(12\\,000\\)."
      },
      {
        "text": "₹ \\(9\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(9\\,000\\). Took \\(25\\%\\) off ₹ \\(12\\,000\\), as if a fall of \\(25\\%\\) undoes a rise of \\(25\\%\\). \\(25\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(3\\,000\\) and ₹ \\(12\\,000\\) − ₹ \\(3\\,000\\) = ₹ \\(9\\,000\\), but the rise was \\(25\\%\\) of the old price, not of ₹ \\(12\\,000\\). The old price is ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\).",
        "misconceptionId": "G8-PERCENT:d7-B"
      },
      {
        "text": "₹ \\(15\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15\\,000\\). Multiplied ₹ \\(12\\,000\\) by \\(1.25\\), which adds a second \\(25\\%\\) rise to a price that has already risen. The old price is found by dividing: ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\).",
        "misconceptionId": "G8-PERCENT:d7-C"
      },
      {
        "text": "₹ \\(48\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(48\\,000\\). Divided ₹ \\(12\\,000\\) by \\(0.25\\), using the \\(25\\%\\) itself as the multiplier. The new price is \\(125\\%\\) of the old price, not \\(25\\%\\), so the old price is ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\).",
        "misconceptionId": "G8-PERCENT:d7-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 gives the multiplier; dividing by it is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers finding the original value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d7-B",
        "description": "Chose ₹ \\(9\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) off ₹ \\(12\\,000\\), as if a fall of \\(25\\%\\) undoes a rise of \\(25\\%\\).",
        "remediation": "\\(25\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(3\\,000\\) and ₹ \\(12\\,000\\) − ₹ \\(3\\,000\\) = ₹ \\(9\\,000\\), but the rise was \\(25\\%\\) of the old price, not of ₹ \\(12\\,000\\). The old price is ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-C",
        "description": "Chose ₹ \\(15\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied ₹ \\(12\\,000\\) by \\(1.25\\), which adds a second \\(25\\%\\) rise to a price that has already risen.",
        "remediation": "The old price is found by dividing: ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-D",
        "description": "Chose ₹ \\(48\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided ₹ \\(12\\,000\\) by \\(0.25\\), using the \\(25\\%\\) itself as the multiplier.",
        "remediation": "The new price is \\(125\\%\\) of the old price, not \\(25\\%\\), so the old price is ₹ \\(12\\,000 ÷ 1.25\\) = ₹ \\(9\\,600\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "Six notebooks are sold together for ₹ \\(216\\) at a loss of \\(10\\%\\) on the cost price. What did one notebook cost?",
    "options": [
      {
        "text": "₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\). Divided the selling price by \\(6\\) and stopped, so the loss was never undone. ₹ \\(216 ÷ 6\\) = ₹ \\(36\\) is what one notebook sold for. The ₹ \\(216\\) is \\(90\\%\\) of the cost, so the cost of all six is ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) and one costs ₹ \\(40\\).",
        "misconceptionId": "G8-INCOMPLETE:d8-A"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": true,
        "feedback": "Correct. A loss of \\(10\\%\\) leaves \\(90\\%\\) of the cost, so the cost of all six is ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\), and one notebook cost ₹ \\(240 ÷ 6\\) = ₹ \\(40\\)."
      },
      {
        "text": "₹ \\(39.60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39.60\\). Added \\(10\\%\\) of the selling price to it before dividing: \\(10\\%\\) of ₹ \\(216\\) = ₹ \\(21.60\\). Then ₹ \\(216\\) + ₹ \\(21.60\\) = ₹ \\(237.60\\) and ₹ \\(237.60 ÷ 6\\) = ₹ \\(39.60\\). The \\(10\\%\\) belongs to the cost, so ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) comes first.",
        "misconceptionId": "G8-PERCENT:d8-C"
      },
      {
        "text": "₹ \\(240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(240\\). Found the cost of all six and stopped, without dividing by \\(6\\). ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) is the cost of the six together, so one notebook cost ₹ \\(240 ÷ 6\\) = ₹ \\(40\\).",
        "misconceptionId": "G8-INCOMPLETE:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding a cost price from a selling price and a loss.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d8-A",
        "description": "Chose ₹ \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the selling price by \\(6\\) and stopped, so the loss was never undone.",
        "remediation": "₹ \\(216 ÷ 6\\) = ₹ \\(36\\) is what one notebook sold for. The ₹ \\(216\\) is \\(90\\%\\) of the cost, so the cost of all six is ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) and one costs ₹ \\(40\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d8-C",
        "description": "Chose ₹ \\(39.60\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(10\\%\\) of the selling price to it before dividing: \\(10\\%\\) of ₹ \\(216\\) = ₹ \\(21.60\\).",
        "remediation": "Then ₹ \\(216\\) + ₹ \\(21.60\\) = ₹ \\(237.60\\) and ₹ \\(237.60 ÷ 6\\) = ₹ \\(39.60\\). The \\(10\\%\\) belongs to the cost, so ₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) comes first."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d8-D",
        "description": "Chose ₹ \\(240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the cost of all six and stopped, without dividing by \\(6\\).",
        "remediation": "₹ \\(216 ÷ 0.9\\) = ₹ \\(240\\) is the cost of the six together, so one notebook cost ₹ \\(240 ÷ 6\\) = ₹ \\(40\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A mobile repair costs ₹ \\(1\\,260\\) before tax. GST at \\(18\\%\\) is charged and split equally between CGST and SGST. What is the SGST?",
    "options": [
      {
        "text": "₹ \\(113.40\\)",
        "correct": true,
        "feedback": "Correct. \\(18\\%\\) of ₹ \\(1\\,260\\) = ₹ \\(226.80\\) is the GST, and the SGST is half of it, ₹ \\(226.80 ÷ 2\\) = ₹ \\(113.40\\); the same as \\(9\\%\\) of ₹ \\(1\\,260\\) = ₹ \\(113.40\\)."
      },
      {
        "text": "₹ \\(1\\,134\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,134\\). Wrote \\(9\\%\\) as \\(0.9\\) and multiplied, ₹ \\(1\\,260 × 0.9\\) = ₹ \\(1\\,134\\). Nine percent is \\(0.09\\), so ₹ \\(1\\,260 × 0.09\\) = ₹ \\(113.40\\).",
        "misconceptionId": "G8-PERCENT:d9-B"
      },
      {
        "text": "₹ \\(226.80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(226.80\\). Worked out the whole GST, \\(18\\%\\) of ₹ \\(1\\,260\\) = ₹ \\(226.80\\) and gave it as the SGST. The SGST is half of it: ₹ \\(226.80 ÷ 2\\) = ₹ \\(113.40\\).",
        "misconceptionId": "G8-PERCENT:d9-C"
      },
      {
        "text": "₹ \\(56.70\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(56.70\\). Halved the SGST a second time, ₹ \\(113.40 ÷ 2\\) = ₹ \\(56.70\\), as if the SGST were half of one half. It is half of the whole GST: ₹ \\(226.80 ÷ 2\\) = ₹ \\(113.40\\).",
        "misconceptionId": "G8-HALFDOUBLE:d9-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount; CGST and SGST are extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d9-B",
        "description": "Chose ₹ \\(1\\,134\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(9\\%\\) as \\(0.9\\) and multiplied, ₹ \\(1\\,260 × 0.9\\) = ₹ \\(1\\,134\\).",
        "remediation": "Nine percent is \\(0.09\\), so ₹ \\(1\\,260 × 0.09\\) = ₹ \\(113.40\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d9-C",
        "description": "Chose ₹ \\(226.80\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the whole GST, \\(18\\%\\) of ₹ \\(1\\,260\\) = ₹ \\(226.80\\) and gave it as the SGST.",
        "remediation": "The SGST is half of it: ₹ \\(226.80 ÷ 2\\) = ₹ \\(113.40\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:d9-D",
        "description": "Chose ₹ \\(56.70\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the SGST a second time, ₹ \\(113.40 ÷ 2\\) = ₹ \\(56.70\\), as if the SGST were half of one half.",
        "remediation": "It is half of the whole GST: ₹ \\(226.80 ÷ 2\\) = ₹ \\(113.40\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "What is the compound ratio of \\(5 : 6\\) and the inverse of \\(15 : 8\\), in lowest terms?",
    "options": [
      {
        "text": "\\(25 : 16\\)",
        "correct": false,
        "feedback": "Chose \\(25 : 16\\). Multiplied \\(5 : 6\\) by \\(15 : 8\\) without turning \\(15 : 8\\) over, \\(5 × 15 = 75\\) and \\(6 × 8 = 48\\), then reduced \\(75 : 48\\) to \\(25 : 16\\). The inverse of \\(15 : 8\\) is \\(8 : 15\\).",
        "misconceptionId": "G8-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(4 : 9\\)",
        "correct": true,
        "feedback": "Correct. The inverse of \\(15 : 8\\) is \\(8 : 15\\), so \\(5 × 8 = 40\\) and \\(6 × 15 = 90\\) give \\(40 : 90\\), which is \\(4 : 9\\) in lowest terms."
      },
      {
        "text": "\\(9 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 4\\). Turned the first ratio over to \\(6 : 5\\) instead of \\(15 : 8\\), then multiplied \\(6 × 15 = 90\\) and \\(5 × 8 = 40\\) and reduced \\(90 : 40\\) to \\(9 : 4\\). The ratio named as the inverse is the second one.",
        "misconceptionId": "G8-RATIO:d10-C"
      },
      {
        "text": "\\(13 : 21\\)",
        "correct": false,
        "feedback": "Chose \\(13 : 21\\). Turned \\(15 : 8\\) over to \\(8 : 15\\) correctly but then added the terms, \\(5 + 8 = 13\\) and \\(6 + 15 = 21\\). A compound ratio multiplies its terms.",
        "misconceptionId": "G8-RATIOPARTS:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the inverse ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d10-A",
        "description": "Chose \\(25 : 16\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 : 6\\) by \\(15 : 8\\) without turning \\(15 : 8\\) over, \\(5 × 15 = 75\\) and \\(6 × 8 = 48\\), then reduced \\(75 : 48\\) to \\(25 : 16\\).",
        "remediation": "The inverse of \\(15 : 8\\) is \\(8 : 15\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d10-C",
        "description": "Chose \\(9 : 4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Turned the first ratio over to \\(6 : 5\\) instead of \\(15 : 8\\), then multiplied \\(6 × 15 = 90\\) and \\(5 × 8 = 40\\) and reduced \\(90 : 40\\) to \\(9 : 4\\).",
        "remediation": "The ratio named as the inverse is the second one."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d10-D",
        "description": "Chose \\(13 : 21\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Turned \\(15 : 8\\) over to \\(8 : 15\\) correctly but then added the terms, \\(5 + 8 = 13\\) and \\(6 + 15 = 21\\).",
        "remediation": "A compound ratio multiplies its terms."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A machine bought for ₹ \\(25\\,000\\) loses \\(20\\%\\) of its value each year. What is its value after \\(2\\) years?",
    "options": [
      {
        "text": "₹ \\(15\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15\\,000\\). Took \\(20\\%\\) of the original ₹ \\(25\\,000\\) off in each year, \\(2\\) × ₹ \\(5\\,000\\) = ₹ \\(10\\,000\\), so ₹ \\(25\\,000\\) − ₹ \\(10\\,000\\) = ₹ \\(15\\,000\\). But year \\(2\\)'s loss is \\(20\\%\\) of ₹ \\(20\\,000\\) = ₹ \\(4\\,000\\), so the value is ₹ \\(20\\,000\\) − ₹ \\(4\\,000\\) = ₹ \\(16\\,000\\).",
        "misconceptionId": "G8-PERCENT:d11-A"
      },
      {
        "text": "₹ \\(20\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\,000\\). Applied the fall for one year only, ₹ \\(25\\,000 × 0.8\\) = ₹ \\(20\\,000\\). The second year takes \\(20\\%\\) off again: ₹ \\(20\\,000 × 0.8\\) = ₹ \\(16\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:d11-B"
      },
      {
        "text": "₹ \\(36\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(36\\,000\\). Treated the fall as growth and multiplied by \\(1.2\\) twice. Indeed ₹ \\(25\\,000 × 1.2\\) = ₹ \\(30\\,000\\) and ₹ \\(30\\,000 × 1.2\\) = ₹ \\(36\\,000\\), but a fall multiplies by \\(0.8\\), which gives ₹ \\(20\\,000\\) and then ₹ \\(16\\,000\\).",
        "misconceptionId": "G8-DOUBLE:d11-C"
      },
      {
        "text": "₹ \\(16\\,000\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(25\\,000 × 0.8\\) = ₹ \\(20\\,000\\) after year \\(1\\), and ₹ \\(20\\,000 × 0.8\\) = ₹ \\(16\\,000\\) after year \\(2\\)."
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; depreciation itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d11-A",
        "description": "Chose ₹ \\(15\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) of the original ₹ \\(25\\,000\\) off in each year, \\(2\\) × ₹ \\(5\\,000\\) = ₹ \\(10\\,000\\), so ₹ \\(25\\,000\\) − ₹ \\(10\\,000\\) = ₹ \\(15\\,000\\).",
        "remediation": "But year \\(2\\)'s loss is \\(20\\%\\) of ₹ \\(20\\,000\\) = ₹ \\(4\\,000\\), so the value is ₹ \\(20\\,000\\) − ₹ \\(4\\,000\\) = ₹ \\(16\\,000\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d11-B",
        "description": "Chose ₹ \\(20\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Applied the fall for one year only, ₹ \\(25\\,000 × 0.8\\) = ₹ \\(20\\,000\\).",
        "remediation": "The second year takes \\(20\\%\\) off again: ₹ \\(20\\,000 × 0.8\\) = ₹ \\(16\\,000\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:d11-C",
        "description": "Chose ₹ \\(36\\,000\\)",
        "rootCause": "Number Counted Twice or Left Out — Treated the fall as growth and multiplied by \\(1.2\\) twice.",
        "remediation": "Indeed ₹ \\(25\\,000 × 1.2\\) = ₹ \\(30\\,000\\) and ₹ \\(30\\,000 × 1.2\\) = ₹ \\(36\\,000\\), but a fall multiplies by \\(0.8\\), which gives ₹ \\(20\\,000\\) and then ₹ \\(16\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "In section A, \\(8\\) of \\(20\\) students play chess. Section B has \\(45\\) students, and the percent playing chess in both sections together is the same as in A. How many students play chess in both sections together?",
    "options": [
      {
        "text": "\\(18\\) students",
        "correct": false,
        "feedback": "Chose \\(18\\) students. Found the players in B only, \\(40\\%\\) of \\(45 = 18\\), and stopped. The question asks for both sections together, so the \\(8\\) in A must be added: \\(8 + 18 = 26\\).",
        "misconceptionId": "G8-PERCENT:d12-A"
      },
      {
        "text": "\\(16\\) students",
        "correct": false,
        "feedback": "Chose \\(16\\) students. Took the same number of players in B as in A, \\(8 + 8 = 16\\), reading \"the same percent\" as the same count. The percent is the same, not the count: \\(40\\%\\) of \\(65 = 26\\).",
        "misconceptionId": "G8-PERCENT:d12-B"
      },
      {
        "text": "\\(26\\) students",
        "correct": true,
        "feedback": "Correct. In A, \\(8 ÷ 20 = 0.4\\), which is \\(40\\%\\). Both sections together have \\(20 + 45 = 65\\) students and play at the same \\(40\\%\\), and \\(40\\%\\) of \\(65 = 26\\), so \\(26\\) students."
      },
      {
        "text": "\\(65\\) students",
        "correct": false,
        "feedback": "Chose \\(65\\) students. Gave the number of students in both sections, \\(20 + 45 = 65\\), instead of the share of them who play chess. That share is \\(40\\%\\), and \\(40\\%\\) of \\(65 = 26\\).",
        "misconceptionId": "G8-WRONGOP:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an equal overall percent from unequal parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d12-A",
        "description": "Chose \\(18\\) students",
        "rootCause": "Percentage Read as a Plain Number — Found the players in B only, \\(40\\%\\) of \\(45 = 18\\), and stopped.",
        "remediation": "The question asks for both sections together, so the \\(8\\) in A must be added: \\(8 + 18 = 26\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d12-B",
        "description": "Chose \\(16\\) students",
        "rootCause": "Percentage Read as a Plain Number — Took the same number of players in B as in A, \\(8 + 8 = 16\\), reading \"the same percent\" as the same count.",
        "remediation": "The percent is the same, not the count: \\(40\\%\\) of \\(65 = 26\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d12-D",
        "description": "Chose \\(65\\) students",
        "rootCause": "Wrong Operation Substituted — Gave the number of students in both sections, \\(20 + 45 = 65\\), instead of the share of them who play chess.",
        "remediation": "That share is \\(40\\%\\), and \\(40\\%\\) of \\(65 = 26\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "The number of visitors at a fair rose by \\(40\\%\\) from Friday to Saturday and then fell by \\(20\\%\\) from Saturday to Sunday. Sunday's number is what percent more than Friday's?",
    "options": [
      {
        "text": "\\(8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(8\\%\\). Took \\(20\\%\\) of \\(40\\%\\), since \\(20 × 40 ÷ 100 = 8\\), and gave it as the net change. The two changes are taken of different numbers, so the multipliers are multiplied: \\(1.4 × 0.8 = 1.12\\), which is \\(12\\%\\) more.",
        "misconceptionId": "G8-PERCENT:d13-A"
      },
      {
        "text": "\\(68\\%\\)",
        "correct": false,
        "feedback": "Chose \\(68\\%\\). Treated the fall as a second rise and multiplied \\(1.4 × 1.2 = 1.68\\). A fall of \\(20\\%\\) uses the multiplier \\(0.8\\), so \\(1.4 × 0.8 = 1.12\\) and Sunday's number is \\(12\\%\\) more.",
        "misconceptionId": "G8-PERCENT:d13-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). Added the two percents, \\(40\\% − 20\\% = 20\\%\\). The fall of \\(20\\%\\) is taken of Saturday's larger number, so it removes more than \\(20\\%\\) of Friday's. The multipliers give \\(1.4 × 0.8 = 1.12\\), which is \\(12\\%\\) more.",
        "misconceptionId": "G8-PERCENT:d13-C"
      },
      {
        "text": "\\(12\\%\\)",
        "correct": true,
        "feedback": "Correct. Friday's number is multiplied by \\(1.4\\) and then by \\(0.8\\): \\(1.4 × 0.8 = 1.12\\). Sunday's number is \\(112\\%\\) of Friday's, which is \\(12\\%\\) more."
      }
    ],
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d13-A",
        "description": "Chose \\(8\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) of \\(40\\%\\), since \\(20 × 40 ÷ 100 = 8\\), and gave it as the net change.",
        "remediation": "The two changes are taken of different numbers, so the multipliers are multiplied: \\(1.4 × 0.8 = 1.12\\), which is \\(12\\%\\) more."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-B",
        "description": "Chose \\(68\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Treated the fall as a second rise and multiplied \\(1.4 × 1.2 = 1.68\\).",
        "remediation": "A fall of \\(20\\%\\) uses the multiplier \\(0.8\\), so \\(1.4 × 0.8 = 1.12\\) and Sunday's number is \\(12\\%\\) more."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-C",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two percents, \\(40\\% − 20\\% = 20\\%\\).",
        "remediation": "The fall of \\(20\\%\\) is taken of Saturday's larger number, so it removes more than \\(20\\%\\) of Friday's. The multipliers give \\(1.4 × 0.8 = 1.12\\), which is \\(12\\%\\) more."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A dealer buys a bookshelf for ₹ \\(3\\,400\\) and spends ₹ \\(600\\) on polish and carriage. He sells it for ₹ \\(4\\,760\\). What is his profit as a percent of the total cost?",
    "options": [
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Left the ₹ \\(600\\) out of the cost and took the profit as ₹ \\(4\\,760\\) − ₹ \\(3\\,400\\) = ₹ \\(1\\,360\\), then ₹ \\(1\\,360\\) ÷ ₹ \\(3\\,400 = 0.4\\). The cost includes the ₹ \\(600\\), so it is ₹ \\(4\\,000\\) and the profit is ₹ \\(760\\).",
        "misconceptionId": "G8-PERCENT:d14-A"
      },
      {
        "text": "\\(34\\%\\)",
        "correct": false,
        "feedback": "Chose \\(34\\%\\). Counted the ₹ \\(600\\) in the cost but not in the profit: ₹ \\(1\\,360\\) ÷ ₹ \\(4\\,000 = 0.34\\). The profit is what is left after all the cost: ₹ \\(4\\,760\\) − ₹ \\(4\\,000\\) = ₹ \\(760\\), and ₹ \\(760\\) ÷ ₹ \\(4\\,000 = 0.19\\).",
        "misconceptionId": "G8-COUNT:d14-B"
      },
      {
        "text": "\\(19\\%\\)",
        "correct": true,
        "feedback": "Correct. The total cost is ₹ \\(3\\,400\\) + ₹ \\(600\\) = ₹ \\(4\\,000\\), the profit is ₹ \\(4\\,760\\) − ₹ \\(4\\,000\\) = ₹ \\(760\\), and ₹ \\(760\\) ÷ ₹ \\(4\\,000 = 0.19\\), so \\(19\\%\\) of the total cost."
      },
      {
        "text": "\\(119\\%\\)",
        "correct": false,
        "feedback": "Chose \\(119\\%\\). Read the selling price as a percent of the total cost: ₹ \\(4\\,760\\) ÷ ₹ \\(4\\,000 = 1.19\\). That includes the cost itself. The profit is only the part above it: ₹ \\(760\\) ÷ ₹ \\(4\\,000 = 0.19\\), which is \\(19\\%\\).",
        "misconceptionId": "G8-PERCENT:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers overheads in the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d14-A",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Left the ₹ \\(600\\) out of the cost and took the profit as ₹ \\(4\\,760\\) − ₹ \\(3\\,400\\) = ₹ \\(1\\,360\\), then ₹ \\(1\\,360\\) ÷ ₹ \\(3\\,400 = 0.4\\).",
        "remediation": "The cost includes the ₹ \\(600\\), so it is ₹ \\(4\\,000\\) and the profit is ₹ \\(760\\)."
      },
      {
        "misconceptionId": "G8-COUNT:d14-B",
        "description": "Chose \\(34\\%\\)",
        "rootCause": "Counting Off-By-One — Counted the ₹ \\(600\\) in the cost but not in the profit: ₹ \\(1\\,360\\) ÷ ₹ \\(4\\,000 = 0.34\\).",
        "remediation": "The profit is what is left after all the cost: ₹ \\(4\\,760\\) − ₹ \\(4\\,000\\) = ₹ \\(760\\), and ₹ \\(760\\) ÷ ₹ \\(4\\,000 = 0.19\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d14-D",
        "description": "Chose \\(119\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read the selling price as a percent of the total cost: ₹ \\(4\\,760\\) ÷ ₹ \\(4\\,000 = 1.19\\).",
        "remediation": "That includes the cost itself. The profit is only the part above it: ₹ \\(760\\) ÷ ₹ \\(4\\,000 = 0.19\\), which is \\(19\\%\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A school bag's bill, with \\(18\\%\\) GST included, comes to ₹ \\(1\\,298\\). What was the price of the bag before GST?",
    "options": [
      {
        "text": "₹ \\(1\\,100\\)",
        "correct": true,
        "feedback": "Correct. The total is the price plus \\(18\\%\\) of the price, which is \\(1.18\\) times the price, so the price is ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\). Check: ₹ \\(1\\,100 × 1.18\\) = ₹ \\(1\\,298\\)."
      },
      {
        "text": "₹ \\(1\\,280\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,280\\). Subtracted \\(18\\) rupees from the total, ₹ \\(1\\,298\\) − ₹ \\(18\\) = ₹ \\(1\\,280\\), as if the GST were a fixed ₹ \\(18\\). The total is \\(118\\%\\) of the price: ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\).",
        "misconceptionId": "G8-PERCENT:d15-B"
      },
      {
        "text": "₹ \\(233.64\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(233.64\\). Took \\(18\\%\\) of the total, ₹ \\(1\\,298 × 0.18\\) = ₹ \\(233.64\\), and gave that as the price. It is not the price, and \\(18\\%\\) of the total is not the GST either; the price is ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\).",
        "misconceptionId": "G8-PERCENT:d15-C"
      },
      {
        "text": "₹ \\(1\\,064.36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,064.36\\). Took \\(18\\%\\) off the total, ₹ \\(1\\,298 × 0.82\\) = ₹ \\(1\\,064.36\\). But the \\(18\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.18\\): ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\).",
        "misconceptionId": "G8-PERCENT:d15-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers the multiplier; working back from a total with GST is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d15-B",
        "description": "Chose ₹ \\(1\\,280\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(18\\) rupees from the total, ₹ \\(1\\,298\\) − ₹ \\(18\\) = ₹ \\(1\\,280\\), as if the GST were a fixed ₹ \\(18\\).",
        "remediation": "The total is \\(118\\%\\) of the price: ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-C",
        "description": "Chose ₹ \\(233.64\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(18\\%\\) of the total, ₹ \\(1\\,298 × 0.18\\) = ₹ \\(233.64\\), and gave that as the price.",
        "remediation": "It is not the price, and \\(18\\%\\) of the total is not the GST either; the price is ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-D",
        "description": "Chose ₹ \\(1\\,064.36\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(18\\%\\) off the total, ₹ \\(1\\,298 × 0.82\\) = ₹ \\(1\\,064.36\\).",
        "remediation": "But the \\(18\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.18\\): ₹ \\(1\\,298 ÷ 1.18\\) = ₹ \\(1\\,100\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Mira puts ₹ \\(5\\,000\\) into a shop for \\(7\\) months and Naveen puts ₹ \\(4\\,000\\) in for \\(9\\) months. The profit is shared by investment and time. In lowest terms, what is the ratio of Mira's share to Naveen's?",
    "options": [
      {
        "text": "\\(5 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 4\\). Compared the money only, \\(5\\,000 : 4\\,000\\), and ignored the months. The shares depend on both, \\(5\\,000 × 7 = 35\\,000\\) and \\(4\\,000 × 9 = 36\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(35 : 36\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\,000 × 7 = 35\\,000\\) and \\(4\\,000 × 9 = 36\\,000\\), so the shares are in the ratio \\(35\\,000 : 36\\,000\\), which is \\(35 : 36\\) in lowest terms."
      },
      {
        "text": "\\(45 : 28\\)",
        "correct": false,
        "feedback": "Chose \\(45 : 28\\). Multiplied each investment by the other partner's months, \\(5\\,000 × 9 = 45\\,000\\) and \\(4\\,000 × 7 = 28\\,000\\), and reduced \\(45\\,000 : 28\\,000\\) to \\(45 : 28\\). Each investment goes with its own months.",
        "misconceptionId": "G8-OTHER:d16-C"
      },
      {
        "text": "\\(7 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 9\\). Compared the months only, \\(7 : 9\\), and ignored how much money each partner put in. The shares depend on both, \\(5\\,000 × 7 = 35\\,000\\) and \\(4\\,000 × 9 = 36\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a share that depends on time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d16-A",
        "description": "Chose \\(5 : 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the money only, \\(5\\,000 : 4\\,000\\), and ignored the months.",
        "remediation": "The shares depend on both, \\(5\\,000 × 7 = 35\\,000\\) and \\(4\\,000 × 9 = 36\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d16-C",
        "description": "Chose \\(45 : 28\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Multiplied each investment by the other partner's months, \\(5\\,000 × 9 = 45\\,000\\) and \\(4\\,000 × 7 = 28\\,000\\), and reduced \\(45\\,000 : 28\\,000\\) to \\(45 : 28\\).",
        "remediation": "Each investment goes with its own months."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-D",
        "description": "Chose \\(7 : 9\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the months only, \\(7 : 9\\), and ignored how much money each partner put in.",
        "remediation": "The shares depend on both, \\(5\\,000 × 7 = 35\\,000\\) and \\(4\\,000 × 9 = 36\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "₹ \\(10\\,000\\) is deposited at \\(12\\%\\) a year, with the interest added every half-year (compounded half-yearly). What is the amount, not the interest, after \\(1\\) year?",
    "options": [
      {
        "text": "₹ \\(12\\,544\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\,544\\). Used the whole \\(12\\%\\) for each half-year instead of \\(6\\%\\), compounding twice: ₹ \\(10\\,000 × 1.12\\) = ₹ \\(11\\,200\\) and ₹ \\(11\\,200 × 1.12\\) = ₹ \\(12\\,544\\). Half a year earns half of the yearly rate, \\(6\\%\\), which gives ₹ \\(11\\,236\\).",
        "misconceptionId": "G8-PERCENT:d17-A"
      },
      {
        "text": "₹ \\(10\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,600\\). Halved the rate to \\(6\\%\\) but compounded only once, ₹ \\(10\\,000 × 1.06\\) = ₹ \\(10\\,600\\). A year holds \\(2\\) half-years, so the \\(6\\%\\) is applied twice: ₹ \\(10\\,600 × 1.06\\) = ₹ \\(11\\,236\\).",
        "misconceptionId": "G8-PERCENT:d17-B"
      },
      {
        "text": "₹ \\(1\\,236\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,236\\). Gave the interest, ₹ \\(11\\,236\\) − ₹ \\(10\\,000\\) = ₹ \\(1\\,236\\), but the question asks for the amount. Adding the deposit back gives ₹ \\(10\\,000\\) + ₹ \\(1\\,236\\) = ₹ \\(11\\,236\\).",
        "misconceptionId": "G8-WRONGQ:d17-C"
      },
      {
        "text": "₹ \\(11\\,236\\)",
        "correct": true,
        "feedback": "Correct. Half a year earns \\(6\\%\\) and a year has \\(2\\) half-years, so ₹ \\(10\\,000 × 1.06\\) = ₹ \\(10\\,600\\) and ₹ \\(10\\,600 × 1.06\\) = ₹ \\(11\\,236\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers half-yearly compounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d17-A",
        "description": "Chose ₹ \\(12\\,544\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the whole \\(12\\%\\) for each half-year instead of \\(6\\%\\), compounding twice: ₹ \\(10\\,000 × 1.12\\) = ₹ \\(11\\,200\\) and ₹ \\(11\\,200 × 1.12\\) = ₹ \\(12\\,544\\).",
        "remediation": "Half a year earns half of the yearly rate, \\(6\\%\\), which gives ₹ \\(11\\,236\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d17-B",
        "description": "Chose ₹ \\(10\\,600\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the rate to \\(6\\%\\) but compounded only once, ₹ \\(10\\,000 × 1.06\\) = ₹ \\(10\\,600\\).",
        "remediation": "A year holds \\(2\\) half-years, so the \\(6\\%\\) is applied twice: ₹ \\(10\\,600 × 1.06\\) = ₹ \\(11\\,236\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d17-C",
        "description": "Chose ₹ \\(1\\,236\\)",
        "rootCause": "Wrong Value Reported — Gave the interest, ₹ \\(11\\,236\\) − ₹ \\(10\\,000\\) = ₹ \\(1\\,236\\), but the question asks for the amount.",
        "remediation": "Adding the deposit back gives ₹ \\(10\\,000\\) + ₹ \\(1\\,236\\) = ₹ \\(11\\,236\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A learner finds the bill for a ₹ \\(2\\,400\\) article after a \\(10\\%\\) discount and \\(5\\%\\) GST. Which line contains the first mistake? Line \\(1\\): \\(10\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(240\\) Line \\(2\\): ₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\) Line \\(3\\): \\(5\\%\\) of ₹ \\(2\\,160\\) = ₹ \\(10.80\\) Line \\(4\\): ₹ \\(2\\,160\\) + ₹ \\(10.80\\) = ₹ \\(2\\,170.80\\)",
    "options": [
      {
        "text": "Line \\(1\\) (\\(10\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(240\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(10\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(240\\)). Doubted the discount, but \\(10\\%\\) of ₹ \\(2\\,400\\) is one tenth of it, ₹ \\(240\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERCENT:d18-A"
      },
      {
        "text": "Line \\(3\\) (\\(5\\%\\) of ₹ \\(2\\,160\\) = ₹ \\(10.80\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) gives ₹ \\(2\\,160\\), so the GST is \\(5\\%\\) of ₹ \\(2\\,160\\) = ₹ \\(108\\), not ₹ \\(10.80\\). Line \\(3\\) treated \\(5\\%\\) as \\(0.5\\%\\), which is ten times too small."
      },
      {
        "text": "Line \\(2\\) (₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\)). Doubted taking the discount off, but ₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\) is right, and the GST is added to this reduced price.",
        "misconceptionId": "G8-RATIOPARTS:d18-C"
      },
      {
        "text": "Line \\(4\\) (₹ \\(2\\,160\\) + ₹ \\(10.80\\) = ₹ \\(2\\,170.80\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (₹ \\(2\\,160\\) + ₹ \\(10.80\\) = ₹ \\(2\\,170.80\\)). Blamed the last line because the final bill looks too small, but the addition is right for the tax in Line \\(3\\). The wrong tax was already written in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers tax and discount in one bill.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d18-A",
        "description": "Chose Line \\(1\\) (\\(10\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(240\\))",
        "rootCause": "Percentage Read as a Plain Number — Doubted the discount, but \\(10\\%\\) of ₹ \\(2\\,400\\) is one tenth of it, ₹ \\(240\\), so Line \\(1\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d18-C",
        "description": "Chose Line \\(2\\) (₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\))",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Doubted taking the discount off, but ₹ \\(2\\,400\\) − ₹ \\(240\\) = ₹ \\(2\\,160\\) is right, and the GST is added to this reduced price.",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-OTHER:d18-D",
        "description": "Chose Line \\(4\\) (₹ \\(2\\,160\\) + ₹ \\(10.80\\) = ₹ \\(2\\,170.80\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Blamed the last line because the final bill looks too small, but the addition is right for the tax in Line \\(3\\).",
        "remediation": "The wrong tax was already written in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A school has \\(800\\) pupils. \\(60\\%\\) of them are in the junior classes, and \\(25\\%\\) of the junior pupils are in the choir. What percent of all the pupils are junior pupils in the choir?",
    "options": [
      {
        "text": "\\(15\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(60\\%\\) of \\(800 = 480\\) junior pupils, and \\(25\\%\\) of \\(480 = 120\\) of them are in the choir. Out of all \\(800\\) pupils that is \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\)."
      },
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Took the \\(25\\%\\) from the stem as the answer, but it is a percent of the junior pupils only and not of all \\(800\\). The choir has \\(25\\%\\) of \\(480 = 120\\) pupils, and \\(120 ÷ 800 = 0.15\\), so the answer is \\(15\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-B"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Subtracted \\(25\\) from \\(60\\), as if one group were taken away from the other. The \\(25\\%\\) is a percent of the \\(60\\%\\) group, so there are \\(120\\) choir pupils, and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-C"
      },
      {
        "text": "\\(85\\%\\)",
        "correct": false,
        "feedback": "Chose \\(85\\%\\). Added \\(60\\%\\) and \\(25\\%\\), as if the choir pupils came from two separate groups. The \\(25\\%\\) is taken of the \\(480\\) junior pupils, so the choir has \\(120\\) pupils, and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a percentage of a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d19-B",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(25\\%\\) from the stem as the answer, but it is a percent of the junior pupils only and not of all \\(800\\).",
        "remediation": "The choir has \\(25\\%\\) of \\(480 = 120\\) pupils, and \\(120 ÷ 800 = 0.15\\), so the answer is \\(15\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-C",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(25\\) from \\(60\\), as if one group were taken away from the other.",
        "remediation": "The \\(25\\%\\) is a percent of the \\(60\\%\\) group, so there are \\(120\\) choir pupils, and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-D",
        "description": "Chose \\(85\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(60\\%\\) and \\(25\\%\\), as if the choir pupils came from two separate groups.",
        "remediation": "The \\(25\\%\\) is taken of the \\(480\\) junior pupils, so the choir has \\(120\\) pupils, and \\(120 ÷ 800 = 0.15\\), which is \\(15\\%\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A pressure cooker is marked ₹ \\(1\\,250\\). The shop takes \\(20\\%\\) off, and then a further \\(15\\%\\) off the reduced price. What does a customer pay?",
    "options": [
      {
        "text": "₹ \\(1\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,000\\). Took off the first discount only and left out the second: ₹ \\(1\\,250 × 0.8\\) = ₹ \\(1\\,000\\). The further \\(15\\%\\) off ₹ \\(1\\,000\\) gives ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\).",
        "misconceptionId": "G8-INCOMPLETE:d20-A"
      },
      {
        "text": "₹ \\(812.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(812.50\\). Added the two discounts to make \\(35\\%\\) and took \\(35\\%\\) off the marked price: ₹ \\(1\\,250 × 0.65\\) = ₹ \\(812.50\\). The second \\(15\\%\\) comes off the reduced price ₹ \\(1\\,000\\), not off ₹ \\(1\\,250\\): ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\).",
        "misconceptionId": "G8-PERCENT:d20-B"
      },
      {
        "text": "₹ \\(850\\)",
        "correct": true,
        "feedback": "Correct. After the first discount ₹ \\(1\\,250 × 0.8\\) = ₹ \\(1\\,000\\), and after the second ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\)."
      },
      {
        "text": "₹ \\(1\\,150\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,150\\). Added the second \\(15\\%\\) to the reduced price instead of taking it off: ₹ \\(1\\,000 × 1.15\\) = ₹ \\(1\\,150\\). A discount lowers the price: ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\).",
        "misconceptionId": "G8-PERCENT:d20-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; discount itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d20-A",
        "description": "Chose ₹ \\(1\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took off the first discount only and left out the second: ₹ \\(1\\,250 × 0.8\\) = ₹ \\(1\\,000\\).",
        "remediation": "The further \\(15\\%\\) off ₹ \\(1\\,000\\) gives ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-B",
        "description": "Chose ₹ \\(812.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two discounts to make \\(35\\%\\) and took \\(35\\%\\) off the marked price: ₹ \\(1\\,250 × 0.65\\) = ₹ \\(812.50\\).",
        "remediation": "The second \\(15\\%\\) comes off the reduced price ₹ \\(1\\,000\\), not off ₹ \\(1\\,250\\): ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-D",
        "description": "Chose ₹ \\(1\\,150\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the second \\(15\\%\\) to the reduced price instead of taking it off: ₹ \\(1\\,000 × 1.15\\) = ₹ \\(1\\,150\\).",
        "remediation": "A discount lowers the price: ₹ \\(1\\,000 × 0.85\\) = ₹ \\(850\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A pair of shoes has a pre-tax price of ₹ \\(1\\,250\\). With a state tax added, the bill comes to ₹ \\(1\\,350\\). What percent of the pre-tax price is the tax?",
    "options": [
      {
        "text": "\\(12.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12.5\\%\\). Divided the pre-tax price by the tax, ₹ \\(1\\,250\\) ÷ ₹ \\(100 = 12.5\\), the wrong way round. The tax is compared with the price: ₹ \\(100\\) ÷ ₹ \\(1\\,250 = 0.08\\), and \\(0.08\\) is \\(8\\%\\).",
        "misconceptionId": "G8-ROUND:d21-A"
      },
      {
        "text": "\\(0.8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.8\\%\\). Found \\(100 ÷ 1\\,250 = 0.08\\) but then shifted the decimal point only one place, to \\(0.8\\), and wrote \\(0.8\\%\\). A decimal needs two places for a percent: \\(0.08\\) is \\(8\\%\\).",
        "misconceptionId": "G8-PERCENT:d21-B"
      },
      {
        "text": "\\(100\\%\\)",
        "correct": false,
        "feedback": "Chose \\(100\\%\\). Found the tax in rupees, ₹ \\(1\\,350\\) − ₹ \\(1\\,250\\) = ₹ \\(100\\), and wrote the number \\(100\\) with a percent sign. The rate is the tax over the price: ₹ \\(100\\) ÷ ₹ \\(1\\,250 = 0.08\\), and \\(0.08\\) is \\(8\\%\\).",
        "misconceptionId": "G8-PERCENT:d21-C"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": true,
        "feedback": "Correct. The tax is ₹ \\(1\\,350\\) − ₹ \\(1\\,250\\) = ₹ \\(100\\), and ₹ \\(100\\) ÷ ₹ \\(1\\,250 = 0.08\\), and \\(0.08\\) is \\(8\\%\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding a tax rate from a bill.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:d21-A",
        "description": "Chose \\(12.5\\%\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the pre-tax price by the tax, ₹ \\(1\\,250\\) ÷ ₹ \\(100 = 12.5\\), the wrong way round.",
        "remediation": "The tax is compared with the price: ₹ \\(100\\) ÷ ₹ \\(1\\,250 = 0.08\\), and \\(0.08\\) is \\(8\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d21-B",
        "description": "Chose \\(0.8\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(100 ÷ 1\\,250 = 0.08\\) but then shifted the decimal point only one place, to \\(0.8\\), and wrote \\(0.8\\%\\).",
        "remediation": "A decimal needs two places for a percent: \\(0.08\\) is \\(8\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d21-C",
        "description": "Chose \\(100\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the tax in rupees, ₹ \\(1\\,350\\) − ₹ \\(1\\,250\\) = ₹ \\(100\\), and wrote the number \\(100\\) with a percent sign.",
        "remediation": "The rate is the tax over the price: ₹ \\(100\\) ÷ ₹ \\(1\\,250 = 0.08\\), and \\(0.08\\) is \\(8\\%\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Asha starts a business with ₹ \\(5\\,000\\). After \\(5\\) months Bimal joins with ₹ \\(8\\,000\\). They share the year's profit by investment and time. In lowest terms, what is the ratio of Asha's share to Bimal's?",
    "options": [
      {
        "text": "\\(5 : 8\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 8\\). Compared the money only, \\(5\\,000 : 8\\,000\\), and ignored the months. Asha is in for \\(12\\) months but Bimal for only \\(7\\), so the months change the shares.",
        "misconceptionId": "G8-INCOMPLETE:d22-A"
      },
      {
        "text": "\\(3 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 2\\). Used Bimal's \\(5\\) months of absence as his time, \\(8\\,000 × 5 = 40\\,000\\) against Asha's \\(60\\,000\\), and reduced \\(60\\,000 : 40\\,000\\) to \\(3 : 2\\). He is in the business for the other \\(12 − 5 = 7\\) months.",
        "misconceptionId": "G8-OTHER:d22-B"
      },
      {
        "text": "\\(15 : 14\\)",
        "correct": true,
        "feedback": "Correct. Asha is in for \\(12\\) months, \\(5\\,000 × 12 = 60\\,000\\). Bimal is in for \\(12 − 5 = 7\\) months, \\(8\\,000 × 7 = 56\\,000\\). So the shares are \\(60\\,000 : 56\\,000\\), which is \\(15 : 14\\)."
      },
      {
        "text": "\\(35 : 96\\)",
        "correct": false,
        "feedback": "Chose \\(35 : 96\\). Swapped the months, giving Asha \\(7\\) and Bimal \\(12\\), so \\(5\\,000 × 7 = 35\\,000\\) and \\(8\\,000 × 12 = 96\\,000\\) reduce to \\(35 : 96\\). Asha is in all \\(12\\) months and Bimal only \\(7\\).",
        "misconceptionId": "G8-RATIOORDER:d22-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a partner who joins late.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d22-A",
        "description": "Chose \\(5 : 8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the money only, \\(5\\,000 : 8\\,000\\), and ignored the months.",
        "remediation": "Asha is in for \\(12\\) months but Bimal for only \\(7\\), so the months change the shares."
      },
      {
        "misconceptionId": "G8-OTHER:d22-B",
        "description": "Chose \\(3 : 2\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Used Bimal's \\(5\\) months of absence as his time, \\(8\\,000 × 5 = 40\\,000\\) against Asha's \\(60\\,000\\), and reduced \\(60\\,000 : 40\\,000\\) to \\(3 : 2\\).",
        "remediation": "He is in the business for the other \\(12 − 5 = 7\\) months."
      },
      {
        "misconceptionId": "G8-RATIOORDER:d22-D",
        "description": "Chose \\(35 : 96\\)",
        "rootCause": "Ratio Written in the Wrong Order — Swapped the months, giving Asha \\(7\\) and Bimal \\(12\\), so \\(5\\,000 × 7 = 35\\,000\\) and \\(8\\,000 × 12 = 96\\,000\\) reduce to \\(35 : 96\\).",
        "remediation": "Asha is in all \\(12\\) months and Bimal only \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Sunita invests ₹ \\(8\\,000\\) for \\(3\\) years at \\(5\\%\\) a year, compounded annually. What is the compound interest, the interest only, not the amount?",
    "options": [
      {
        "text": "₹ \\(1\\,261\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\), ₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\) and ₹ \\(8\\,820 × 1.05\\) = ₹ \\(9\\,261\\), so the interest is ₹ \\(9\\,261\\) − ₹ \\(8\\,000\\) = ₹ \\(1\\,261\\)."
      },
      {
        "text": "₹ \\(1\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,200\\). Took \\(5\\%\\) of the original ₹ \\(8\\,000\\), which is ₹ \\(400\\), and multiplied by \\(3\\) years, treating the interest as simple. Indeed \\(3\\) × ₹ \\(400\\) = ₹ \\(1\\,200\\), but each year's interest is earned on a bigger amount, so the total is ₹ \\(1\\,261\\).",
        "misconceptionId": "G8-PERCENT:d23-B"
      },
      {
        "text": "₹ \\(820\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(820\\). Stopped after \\(2\\) years: ₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\) and ₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\), so the interest so far is ₹ \\(820\\). There are \\(3\\) years, and ₹ \\(8\\,820 × 1.05\\) = ₹ \\(9\\,261\\) makes the interest ₹ \\(1\\,261\\).",
        "misconceptionId": "G8-PCTCHANGE:d23-C"
      },
      {
        "text": "₹ \\(9\\,261\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(9\\,261\\). Gave the amount after \\(3\\) years, but the question asks for the interest only. Since ₹ \\(9\\,261\\) − ₹ \\(8\\,000\\) = ₹ \\(1\\,261\\), the interest is ₹ \\(1\\,261\\).",
        "misconceptionId": "G8-WRONGQ:d23-D"
      }
    ],
    "backward": "Stage 9 Chapter 3 covers the multiplier applied repeatedly; extended here beyond Stage 9 for compound interest, which no Stage 8 or \\(9\\) objective covers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d23-B",
        "description": "Chose ₹ \\(1\\,200\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(5\\%\\) of the original ₹ \\(8\\,000\\), which is ₹ \\(400\\), and multiplied by \\(3\\) years, treating the interest as simple.",
        "remediation": "Indeed \\(3\\) × ₹ \\(400\\) = ₹ \\(1\\,200\\), but each year's interest is earned on a bigger amount, so the total is ₹ \\(1\\,261\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d23-C",
        "description": "Chose ₹ \\(820\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Stopped after \\(2\\) years: ₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\) and ₹ \\(8\\,400 × 1.05\\) = ₹ \\(8\\,820\\), so the interest so far is ₹ \\(820\\).",
        "remediation": "There are \\(3\\) years, and ₹ \\(8\\,820 × 1.05\\) = ₹ \\(9\\,261\\) makes the interest ₹ \\(1\\,261\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d23-D",
        "description": "Chose ₹ \\(9\\,261\\)",
        "rootCause": "Wrong Value Reported — Gave the amount after \\(3\\) years, but the question asks for the interest only.",
        "remediation": "Since ₹ \\(9\\,261\\) − ₹ \\(8\\,000\\) = ₹ \\(1\\,261\\), the interest is ₹ \\(1\\,261\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A shop raises a price by \\(20\\%\\) and later cuts the new price by \\(20\\%\\). Which ONE statement is true for every starting price?",
    "options": [
      {
        "text": "The final price is the same as the starting price",
        "correct": false,
        "feedback": "Chose The final price is the same as the starting price. Took a \\(20\\%\\) rise and a \\(20\\%\\) fall as cancelling, but the fall is taken on the larger new price: for ₹ \\(500\\), ₹ \\(500 × 1.2\\) = ₹ \\(600\\) and ₹ \\(600 × 0.8\\) = ₹ \\(480\\), which is not ₹ \\(500\\).",
        "misconceptionId": "G8-PERCENT:d24-A"
      },
      {
        "text": "The final price is \\(4\\%\\) below the starting price",
        "correct": true,
        "feedback": "Correct. A rise of \\(20\\%\\) multiplies by \\(1.2\\) and a fall of \\(20\\%\\) multiplies by \\(0.8\\), and \\(1.2 × 0.8 = 0.96\\), so the final price is \\(96\\%\\) of the starting price, which is \\(4\\%\\) below."
      },
      {
        "text": "The final price is \\(4\\%\\) above the starting price",
        "correct": false,
        "feedback": "Chose The final price is \\(4\\%\\) above the starting price. Added \\(20\\%\\) of \\(20\\% = 4\\%\\) on top, as if the fall were another rise. For ₹ \\(500\\) the final price is ₹ \\(480\\), which is below the starting price.",
        "misconceptionId": "G8-PERCENT:d24-C"
      },
      {
        "text": "The final price is below the starting price by the same number of rupees whatever the starting price",
        "correct": false,
        "feedback": "Chose The final price is below the starting price by the same number of rupees whatever the starting price. Tried only ₹ \\(500\\), where the fall is ₹ \\(20\\), and assumed it is always ₹ \\(20\\). For ₹ \\(1\\,000\\) the final price is ₹ \\(960\\), a fall of ₹ \\(40\\).",
        "misconceptionId": "G8-INCOMPLETE:d24-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d24-A",
        "description": "Chose The final price is the same as the starting price",
        "rootCause": "Percentage Read as a Plain Number — Took a \\(20\\%\\) rise and a \\(20\\%\\) fall as cancelling, but the fall is taken on the larger new price: for ₹ \\(500\\), ₹ \\(500 × 1.2\\) = ₹ \\(600\\) and ₹ \\(600 × 0.8\\) = ₹ \\(480\\), which is not ₹ \\(500\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d24-C",
        "description": "Chose The final price is \\(4\\%\\) above the starting price",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\%\\) of \\(20\\% = 4\\%\\) on top, as if the fall were another rise.",
        "remediation": "For ₹ \\(500\\) the final price is ₹ \\(480\\), which is below the starting price."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d24-D",
        "description": "Chose The final price is below the starting price by the same number of rupees whatever the starting price",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only ₹ \\(500\\), where the fall is ₹ \\(20\\), and assumed it is always ₹ \\(20\\).",
        "remediation": "For ₹ \\(1\\,000\\) the final price is ₹ \\(960\\), a fall of ₹ \\(40\\)."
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
    "question": "This year a farmer's wheat harvest is \\(20\\%\\) less than last year's and weighs \\(2\\,400\\) kg. How many kg did last year's harvest weigh?",
    "options": [
      {
        "text": "\\(2\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,000\\). Divided \\(2\\,400\\) by \\(1.2\\), the multiplier for a rise, although this year's harvest is less. Being \\(20\\%\\) less leaves \\(80\\%\\) of last year's, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\).",
        "misconceptionId": "G8-PCTCHANGE:r1-A"
      },
      {
        "text": "\\(3\\,000\\)",
        "correct": true,
        "feedback": "Correct. Being \\(20\\%\\) less means this year's harvest is \\(80\\%\\) of last year's, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\). Check: \\(3\\,000 × 0.8 = 2\\,400\\)."
      },
      {
        "text": "\\(2\\,880\\)",
        "correct": false,
        "feedback": "Chose \\(2\\,880\\). Increased \\(2\\,400\\) by \\(20\\%\\), working out \\(2\\,400 × 1.2 = 2\\,880\\), as if \\(20\\%\\) of this year's harvest had been lost. The \\(20\\%\\) is taken of last year's larger harvest, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\).",
        "misconceptionId": "G8-PERCENT:r1-C"
      },
      {
        "text": "\\(1\\,920\\)",
        "correct": false,
        "feedback": "Chose \\(1\\,920\\). Took \\(20\\%\\) off this year's harvest, \\(2\\,400 × 0.8 = 1\\,920\\), applying the \\(20\\%\\) to the wrong year. This year's harvest is \\(80\\%\\) of last year's, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\).",
        "misconceptionId": "G8-PERCENT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the original value after a percentage rise.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PCTCHANGE:r1-A",
        "description": "Chose \\(2\\,000\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided \\(2\\,400\\) by \\(1.2\\), the multiplier for a rise, although this year's harvest is less.",
        "remediation": "Being \\(20\\%\\) less leaves \\(80\\%\\) of last year's, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r1-C",
        "description": "Chose \\(2\\,880\\)",
        "rootCause": "Percentage Read as a Plain Number — Increased \\(2\\,400\\) by \\(20\\%\\), working out \\(2\\,400 × 1.2 = 2\\,880\\), as if \\(20\\%\\) of this year's harvest had been lost.",
        "remediation": "The \\(20\\%\\) is taken of last year's larger harvest, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r1-D",
        "description": "Chose \\(1\\,920\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off this year's harvest, \\(2\\,400 × 0.8 = 1\\,920\\), applying the \\(20\\%\\) to the wrong year.",
        "remediation": "This year's harvest is \\(80\\%\\) of last year's, so last year's was \\(2\\,400 ÷ 0.8 = 3\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A trader sells \\(8\\) steel bottles together for ₹ \\(1\\,120\\) at a profit of \\(25\\%\\) on the cost price. What did one bottle cost him?",
    "options": [
      {
        "text": "₹ \\(105\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(105\\). Took \\(25\\%\\) of the selling price off it to find the cost: \\(25\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(280\\), and ₹ \\(1\\,120\\) − ₹ \\(280\\) = ₹ \\(840\\), then ₹ \\(840 ÷ 8\\) = ₹ \\(105\\). The \\(25\\%\\) is a part of the cost, so the selling price is \\(125\\%\\) of it: ₹ \\(1\\,120 ÷ 1.25\\) = ₹ \\(896\\).",
        "misconceptionId": "G8-PERCENT:r2-A"
      },
      {
        "text": "₹ \\(140\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(140\\). Divided the selling price by \\(8\\) and stopped, so the profit was never taken out. ₹ \\(1\\,120 ÷ 8\\) = ₹ \\(140\\) is what one bottle sold for, and the cost is ₹ \\(896 ÷ 8\\) = ₹ \\(112\\).",
        "misconceptionId": "G8-INCOMPLETE:r2-B"
      },
      {
        "text": "₹ \\(115\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(115\\). Divided ₹ \\(1\\,120\\) by \\(8\\) to get ₹ \\(140\\) and then took away \\(25\\) rupees, reading \\(25\\%\\) as \\(25\\) rupees: ₹ \\(140\\) − ₹ \\(25\\) = ₹ \\(115\\). The profit is \\(25\\%\\) of the cost, which is ₹ \\(896 ÷ 8\\) = ₹ \\(112\\) for one bottle.",
        "misconceptionId": "G8-PERCENT:r2-C"
      },
      {
        "text": "₹ \\(112\\)",
        "correct": true,
        "feedback": "Correct. A profit of \\(25\\%\\) makes the selling price \\(125\\%\\) of the cost, so the cost of all \\(8\\) is ₹ \\(1\\,120 ÷ 1.25\\) = ₹ \\(896\\), and one bottle cost ₹ \\(896 ÷ 8\\) = ₹ \\(112\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a cost price from a selling price and a percent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r2-A",
        "description": "Chose ₹ \\(105\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the selling price off it to find the cost: \\(25\\%\\) of ₹ \\(1\\,120\\) = ₹ \\(280\\), and ₹ \\(1\\,120\\) − ₹ \\(280\\) = ₹ \\(840\\), then ₹ \\(840 ÷ 8\\) = ₹ \\(105\\).",
        "remediation": "The \\(25\\%\\) is a part of the cost, so the selling price is \\(125\\%\\) of it: ₹ \\(1\\,120 ÷ 1.25\\) = ₹ \\(896\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r2-B",
        "description": "Chose ₹ \\(140\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the selling price by \\(8\\) and stopped, so the profit was never taken out.",
        "remediation": "₹ \\(1\\,120 ÷ 8\\) = ₹ \\(140\\) is what one bottle sold for, and the cost is ₹ \\(896 ÷ 8\\) = ₹ \\(112\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r2-C",
        "description": "Chose ₹ \\(115\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided ₹ \\(1\\,120\\) by \\(8\\) to get ₹ \\(140\\) and then took away \\(25\\) rupees, reading \\(25\\%\\) as \\(25\\) rupees: ₹ \\(140\\) − ₹ \\(25\\) = ₹ \\(115\\).",
        "remediation": "The profit is \\(25\\%\\) of the cost, which is ₹ \\(896 ÷ 8\\) = ₹ \\(112\\) for one bottle."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A bill shows a CGST of ₹ \\(63.90\\). GST is \\(18\\%\\) of the pre-tax price, split equally between CGST and SGST. What was the pre-tax price?",
    "options": [
      {
        "text": "₹ \\(355\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(355\\). Took the CGST as the whole GST and divided by the full rate, ₹ \\(63.90 ÷ 0.18\\) = ₹ \\(355\\). The CGST is only half of the GST, so the CGST is \\(9\\%\\) of the price: ₹ \\(63.90 ÷ 0.09\\) = ₹ \\(710\\).",
        "misconceptionId": "G8-UNITARY:r3-A"
      },
      {
        "text": "₹ \\(127.80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(127.80\\). Doubled the CGST to get the whole GST, ₹ \\(63.90 × 2\\) = ₹ \\(127.80\\), and gave that as the price. It is the GST, not the price; the price is ₹ \\(127.80 ÷ 0.18\\) = ₹ \\(710\\).",
        "misconceptionId": "G8-HALFDOUBLE:r3-B"
      },
      {
        "text": "₹ \\(710\\)",
        "correct": true,
        "feedback": "Correct. The GST is twice the CGST, ₹ \\(63.90 × 2\\) = ₹ \\(127.80\\), and it is \\(18\\%\\) of the price, so the price is ₹ \\(127.80 ÷ 0.18\\) = ₹ \\(710\\)."
      },
      {
        "text": "₹ \\(7.10\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7.10\\). Divided the CGST by \\(9\\) instead of by \\(9\\%\\), ₹ \\(63.90 ÷ 9\\) = ₹ \\(7.10\\). Nine percent is \\(0.09\\), so ₹ \\(63.90 ÷ 0.09\\) = ₹ \\(710\\).",
        "misconceptionId": "G8-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for CGST and SGST as halves of the GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITARY:r3-A",
        "description": "Chose ₹ \\(355\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Took the CGST as the whole GST and divided by the full rate, ₹ \\(63.90 ÷ 0.18\\) = ₹ \\(355\\).",
        "remediation": "The CGST is only half of the GST, so the CGST is \\(9\\%\\) of the price: ₹ \\(63.90 ÷ 0.09\\) = ₹ \\(710\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:r3-B",
        "description": "Chose ₹ \\(127.80\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the CGST to get the whole GST, ₹ \\(63.90 × 2\\) = ₹ \\(127.80\\), and gave that as the price.",
        "remediation": "It is the GST, not the price; the price is ₹ \\(127.80 ÷ 0.18\\) = ₹ \\(710\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r3-D",
        "description": "Chose ₹ \\(7.10\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the CGST by \\(9\\) instead of by \\(9\\%\\), ₹ \\(63.90 ÷ 9\\) = ₹ \\(7.10\\).",
        "remediation": "Nine percent is \\(0.09\\), so ₹ \\(63.90 ÷ 0.09\\) = ₹ \\(710\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "The compound ratio of \\(9 : 4\\) and the inverse of ☐ : \\(5\\) is \\(45 : 84\\). What number goes in the box?",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. Turning the second ratio over puts \\(5\\) first, so the first terms are \\(9 × 5 = 45\\), which matches. The second terms give \\(4\\) times the missing number equal to \\(84\\), and \\(84 ÷ 4 = 21\\)."
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Subtracted \\(4\\) from \\(84\\) to get \\(80\\), but the second terms are multiplied, so the missing number is \\(84 ÷ 4\\), not \\(84 − 4\\).",
        "misconceptionId": "G8-RATIOPARTS:r4-B"
      },
      {
        "text": "\\(336\\)",
        "correct": false,
        "feedback": "Chose \\(336\\). Multiplied \\(84\\) by \\(4\\) instead of dividing, \\(84 × 4 = 336\\), but \\(84\\) is \\(4\\) times the missing number, so the missing number is \\(84 ÷ 4 = 21\\).",
        "misconceptionId": "G8-OPSWAP:r4-C"
      },
      {
        "text": "\\(84\\)",
        "correct": false,
        "feedback": "Chose \\(84\\). Read the second term of the compound ratio as the missing number, but \\(84\\) is the product of \\(4\\) and the missing number, so the missing number is \\(84 ÷ 4 = 21\\).",
        "misconceptionId": "G8-RATIO:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for compounding a ratio with an inverse ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:r4-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted \\(4\\) from \\(84\\) to get \\(80\\), but the second terms are multiplied, so the missing number is \\(84 ÷ 4\\), not \\(84 − 4\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-OPSWAP:r4-C",
        "description": "Chose \\(336\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(84\\) by \\(4\\) instead of dividing, \\(84 × 4 = 336\\), but \\(84\\) is \\(4\\) times the missing number, so the missing number is \\(84 ÷ 4 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-RATIO:r4-D",
        "description": "Chose \\(84\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Read the second term of the compound ratio as the missing number, but \\(84\\) is the product of \\(4\\) and the missing number, so the missing number is \\(84 ÷ 4 = 21\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A refrigerator costing ₹ \\(20\\,000\\) loses \\(15\\%\\) of its value in the first year and \\(5\\%\\) of its remaining value in the second year. What is its value after \\(2\\) years?",
    "options": [
      {
        "text": "₹ \\(16\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(16\\,000\\). Took both percents off the original ₹ \\(20\\,000\\) together, \\(15\\% + 5\\% = 20\\%\\) and \\(20\\%\\) of ₹ \\(20\\,000\\) = ₹ \\(4\\,000\\), so ₹ \\(20\\,000\\) − ₹ \\(4\\,000\\) = ₹ \\(16\\,000\\). The \\(5\\%\\) is taken from the ₹ \\(17\\,000\\) left after year \\(1\\): \\(5\\%\\) of ₹ \\(17\\,000\\) = ₹ \\(850\\), so ₹ \\(17\\,000\\) − ₹ \\(850\\) = ₹ \\(16\\,150\\).",
        "misconceptionId": "G8-PERCENT:r5-A"
      },
      {
        "text": "₹ \\(16\\,150\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of the value is lost in year \\(1\\), so ₹ \\(20\\,000 × 0.85\\) = ₹ \\(17\\,000\\); then \\(5\\%\\) is lost, so ₹ \\(17\\,000 × 0.95\\) = ₹ \\(16\\,150\\)."
      },
      {
        "text": "₹ \\(3\\,850\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,850\\). Added the two losses, ₹ \\(3\\,000\\) + ₹ \\(850\\) = ₹ \\(3\\,850\\), and gave the value lost instead of the value left. The value left is ₹ \\(20\\,000\\) − ₹ \\(3\\,850\\) = ₹ \\(16\\,150\\).",
        "misconceptionId": "G8-WRONGOP:r5-C"
      },
      {
        "text": "₹ \\(14\\,450\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\,450\\). Used the \\(15\\%\\) for the second year as well, ₹ \\(20\\,000 × 0.85\\) = ₹ \\(17\\,000\\) and ₹ \\(17\\,000 × 0.85\\) = ₹ \\(14\\,450\\). The second year's loss is \\(5\\%\\), so ₹ \\(17\\,000 × 0.95\\) = ₹ \\(16\\,150\\).",
        "misconceptionId": "G8-PERCENT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value after \\(2\\) years of yearly depreciation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r5-A",
        "description": "Chose ₹ \\(16\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took both percents off the original ₹ \\(20\\,000\\) together, \\(15\\% + 5\\% = 20\\%\\) and \\(20\\%\\) of ₹ \\(20\\,000\\) = ₹ \\(4\\,000\\), so ₹ \\(20\\,000\\) − ₹ \\(4\\,000\\) = ₹ \\(16\\,000\\).",
        "remediation": "The \\(5\\%\\) is taken from the ₹ \\(17\\,000\\) left after year \\(1\\): \\(5\\%\\) of ₹ \\(17\\,000\\) = ₹ \\(850\\), so ₹ \\(17\\,000\\) − ₹ \\(850\\) = ₹ \\(16\\,150\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:r5-C",
        "description": "Chose ₹ \\(3\\,850\\)",
        "rootCause": "Wrong Operation Substituted — Added the two losses, ₹ \\(3\\,000\\) + ₹ \\(850\\) = ₹ \\(3\\,850\\), and gave the value lost instead of the value left.",
        "remediation": "The value left is ₹ \\(20\\,000\\) − ₹ \\(3\\,850\\) = ₹ \\(16\\,150\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r5-D",
        "description": "Chose ₹ \\(14\\,450\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the \\(15\\%\\) for the second year as well, ₹ \\(20\\,000 × 0.85\\) = ₹ \\(17\\,000\\) and ₹ \\(17\\,000 × 0.85\\) = ₹ \\(14\\,450\\).",
        "remediation": "The second year's loss is \\(5\\%\\), so ₹ \\(17\\,000 × 0.95\\) = ₹ \\(16\\,150\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A learner finds the price with \\(5\\%\\) GST of an article bought for ₹ \\(1\\,600\\) and sold at a \\(15\\%\\) profit. Which line contains the first mistake? Line \\(1\\): ₹ \\(1\\,600\\) increased by \\(15\\%\\) is ₹ \\(1\\,840\\) Line \\(2\\): \\(5\\%\\) of ₹ \\(1\\,840\\) = ₹ \\(80\\) Line \\(3\\): ₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\) Line \\(4\\): ₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\)",
    "options": [
      {
        "text": "Line \\(2\\) (\\(5\\%\\) of ₹ \\(1\\,840\\) = ₹ \\(80\\))",
        "correct": true,
        "feedback": "Correct. The GST is charged on the selling price ₹ \\(1\\,840\\), and \\(5\\%\\) of ₹ \\(1\\,840\\) = ₹ \\(92\\), not ₹ \\(80\\). Line \\(2\\) took the \\(5\\%\\) on the cost ₹ \\(1\\,600\\), since \\(5\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(80\\), which is the wrong base. Lines \\(3\\) and \\(4\\) are right for the ₹ \\(80\\) it wrote."
      },
      {
        "text": "Line \\(1\\) (₹ \\(1\\,600\\) increased by \\(15\\%\\) is ₹ \\(1\\,840\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (₹ \\(1\\,600\\) increased by \\(15\\%\\) is ₹ \\(1\\,840\\)). Doubted taking the profit on the cost price, but a profit percent is on the cost, and \\(15\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(240\\) and ₹ \\(1\\,600\\) + ₹ \\(240\\) = ₹ \\(1\\,840\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERCENT:r6-B"
      },
      {
        "text": "Line \\(3\\) (₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\)). Doubted adding the GST to the selling price, but the bill is the price plus the tax, and ₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\) is right for the tax in Line \\(2\\). The wrong tax was already written.",
        "misconceptionId": "G8-PCTCHANGE:r6-C"
      },
      {
        "text": "Line \\(4\\) (₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\)). Blamed this last line because ₹ \\(320\\) looks large, but ₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\) is right for the bill in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a discount and tax chain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r6-B",
        "description": "Chose Line \\(1\\) (₹ \\(1\\,600\\) increased by \\(15\\%\\) is ₹ \\(1\\,840\\))",
        "rootCause": "Percentage Read as a Plain Number — Doubted taking the profit on the cost price, but a profit percent is on the cost, and \\(15\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(240\\) and ₹ \\(1\\,600\\) + ₹ \\(240\\) = ₹ \\(1\\,840\\), so Line \\(1\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r6-C",
        "description": "Chose Line \\(3\\) (₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\))",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Doubted adding the GST to the selling price, but the bill is the price plus the tax, and ₹ \\(1\\,840\\) + ₹ \\(80\\) = ₹ \\(1\\,920\\) is right for the tax in Line \\(2\\).",
        "remediation": "The wrong tax was already written."
      },
      {
        "misconceptionId": "G8-OTHER:r6-D",
        "description": "Chose Line \\(4\\) (₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Blamed this last line because ₹ \\(320\\) looks large, but ₹ \\(1\\,920\\) − ₹ \\(1\\,600\\) = ₹ \\(320\\) is right for the bill in Line \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A box has \\(600\\) beads. \\(50\\%\\) of them are red, and \\(40\\%\\) of the red beads are large. How many of the \\(600\\) beads are not large red beads?",
    "options": [
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). Found the large red beads, \\(40\\%\\) of \\(300 = 120\\), and stopped, but the question asks for all the other beads. The beads that are not large red are \\(600 − 120 = 480\\).",
        "misconceptionId": "G8-PERCENT:r7-A"
      },
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). Subtracted the large red beads from the red beads only, \\(300 − 120 = 180\\), which counts just the small red beads. The question is about all \\(600\\) beads, so \\(600 − 120 = 480\\).",
        "misconceptionId": "G8-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). Took \\(40\\%\\) of all \\(600\\) beads as the large red beads, \\(40\\%\\) of \\(600 = 240\\), and subtracted from \\(600\\). The \\(40\\%\\) belongs to the \\(300\\) red beads only, so the large red beads are \\(120\\) and \\(600 − 120 = 480\\).",
        "misconceptionId": "G8-PERCENT:r7-C"
      },
      {
        "text": "\\(480\\)",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) of \\(600 = 300\\) red beads, and \\(40\\%\\) of \\(300 = 120\\) of them are large. The beads that are not large red are \\(600 − 120 = 480\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a percentage of a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r7-A",
        "description": "Chose \\(120\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the large red beads, \\(40\\%\\) of \\(300 = 120\\), and stopped, but the question asks for all the other beads.",
        "remediation": "The beads that are not large red are \\(600 − 120 = 480\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r7-B",
        "description": "Chose \\(180\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the large red beads from the red beads only, \\(300 − 120 = 180\\), which counts just the small red beads.",
        "remediation": "The question is about all \\(600\\) beads, so \\(600 − 120 = 480\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-C",
        "description": "Chose \\(360\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(40\\%\\) of all \\(600\\) beads as the large red beads, \\(40\\%\\) of \\(600 = 240\\), and subtracted from \\(600\\).",
        "remediation": "The \\(40\\%\\) belongs to the \\(300\\) red beads only, so the large red beads are \\(120\\) and \\(600 − 120 = 480\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "After a \\(25\\%\\) discount and then a further \\(20\\%\\) off the reduced price, an electric kettle costs ₹ \\(1\\,050\\). What was its marked price?",
    "options": [
      {
        "text": "₹ \\(1\\,312.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,312.50\\). Raised the price paid by \\(25\\%\\) once and forgot the second discount: ₹ \\(1\\,050 × 1.25\\) = ₹ \\(1\\,312.50\\). Both discounts must be undone: the price paid is \\(0.75 × 0.8 = 0.6\\) of the marked price, so ₹ \\(1\\,050 ÷ 0.6\\) = ₹ \\(1\\,750\\).",
        "misconceptionId": "G8-PERCENT:r8-A"
      },
      {
        "text": "₹ \\(1\\,522.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,522.50\\). Added the two discounts to make \\(45\\%\\) and raised the price paid by \\(45\\%\\): ₹ \\(1\\,050 × 1.45\\) = ₹ \\(1\\,522.50\\). The discounts are taken one after the other, so the multipliers multiply: \\(0.75 × 0.8 = 0.6\\) and ₹ \\(1\\,050 ÷ 0.6\\) = ₹ \\(1\\,750\\).",
        "misconceptionId": "G8-PERCENT:r8-B"
      },
      {
        "text": "₹ \\(1\\,750\\)",
        "correct": true,
        "feedback": "Correct. The price paid is the marked price × \\(0.75 × 0.8\\) = the marked price × \\(0.6\\), so the marked price is ₹ \\(1\\,050 ÷ 0.6\\) = ₹ \\(1\\,750\\). Check: ₹ \\(1\\,750 × 0.75\\) = ₹ \\(1\\,312.50\\) and ₹ \\(1\\,312.50 × 0.8\\) = ₹ \\(1\\,050\\)."
      },
      {
        "text": "₹ \\(1\\,575\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,575\\). Raised the price paid by \\(25\\%\\) and then by \\(20\\%\\): ₹ \\(1\\,050 × 1.25 × 1.2\\) = ₹ \\(1\\,575\\). Undoing a discount means dividing by its multiplier, not adding the percent back: ₹ \\(1\\,050 ÷ 0.8 ÷ 0.75\\) = ₹ \\(1\\,750\\).",
        "misconceptionId": "G8-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two successive discounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r8-A",
        "description": "Chose ₹ \\(1\\,312.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Raised the price paid by \\(25\\%\\) once and forgot the second discount: ₹ \\(1\\,050 × 1.25\\) = ₹ \\(1\\,312.50\\).",
        "remediation": "Both discounts must be undone: the price paid is \\(0.75 × 0.8 = 0.6\\) of the marked price, so ₹ \\(1\\,050 ÷ 0.6\\) = ₹ \\(1\\,750\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-B",
        "description": "Chose ₹ \\(1\\,522.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two discounts to make \\(45\\%\\) and raised the price paid by \\(45\\%\\): ₹ \\(1\\,050 × 1.45\\) = ₹ \\(1\\,522.50\\).",
        "remediation": "The discounts are taken one after the other, so the multipliers multiply: \\(0.75 × 0.8 = 0.6\\) and ₹ \\(1\\,050 ÷ 0.6\\) = ₹ \\(1\\,750\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-D",
        "description": "Chose ₹ \\(1\\,575\\)",
        "rootCause": "Percentage Read as a Plain Number — Raised the price paid by \\(25\\%\\) and then by \\(20\\%\\): ₹ \\(1\\,050 × 1.25 × 1.2\\) = ₹ \\(1\\,575\\).",
        "remediation": "Undoing a discount means dividing by its multiplier, not adding the percent back: ₹ \\(1\\,050 ÷ 0.8 ÷ 0.75\\) = ₹ \\(1\\,750\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "Four identical school bags are bought on one bill that comes to ₹ \\(6\\,608\\), with \\(18\\%\\) GST included. What was the price of one bag before GST?",
    "options": [
      {
        "text": "₹ \\(1\\,652\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,652\\). Divided the bill by \\(4\\) and left the GST in, ₹ \\(6\\,608 ÷ 4\\) = ₹ \\(1\\,652\\). The GST must come out as well: ₹ \\(1\\,652 ÷ 1.18\\) = ₹ \\(1\\,400\\).",
        "misconceptionId": "G8-OTHER:r9-A"
      },
      {
        "text": "₹ \\(5\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,600\\). Removed the GST, ₹ \\(6\\,608 ÷ 1.18\\) = ₹ \\(5\\,600\\), and stopped there. That is the price of all four bags; one bag is ₹ \\(5\\,600 ÷ 4\\) = ₹ \\(1\\,400\\).",
        "misconceptionId": "G8-SHIFT10:r9-B"
      },
      {
        "text": "₹ \\(1\\,354.64\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,354.64\\). Took \\(18\\%\\) off the bill, ₹ \\(6\\,608 × 0.82\\) = ₹ \\(5\\,418.56\\), and shared that by \\(4\\), ₹ \\(5\\,418.56 ÷ 4\\) = ₹ \\(1\\,354.64\\). The \\(18\\%\\) was worked on the price before GST, so divide by \\(1.18\\) instead.",
        "misconceptionId": "G8-PERCENT:r9-C"
      },
      {
        "text": "₹ \\(1\\,400\\)",
        "correct": true,
        "feedback": "Correct. The bill is \\(1.18\\) times the price of the four bags, so they cost ₹ \\(6\\,608 ÷ 1.18\\) = ₹ \\(5\\,600\\) before GST, and one bag costs ₹ \\(5\\,600 ÷ 4\\) = ₹ \\(1\\,400\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the price before GST from a tax-inclusive total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-OTHER:r9-A",
        "description": "Chose ₹ \\(1\\,652\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Divided the bill by \\(4\\) and left the GST in, ₹ \\(6\\,608 ÷ 4\\) = ₹ \\(1\\,652\\).",
        "remediation": "The GST must come out as well: ₹ \\(1\\,652 ÷ 1.18\\) = ₹ \\(1\\,400\\)."
      },
      {
        "misconceptionId": "G8-SHIFT10:r9-B",
        "description": "Chose ₹ \\(5\\,600\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Removed the GST, ₹ \\(6\\,608 ÷ 1.18\\) = ₹ \\(5\\,600\\), and stopped there.",
        "remediation": "That is the price of all four bags; one bag is ₹ \\(5\\,600 ÷ 4\\) = ₹ \\(1\\,400\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r9-C",
        "description": "Chose ₹ \\(1\\,354.64\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(18\\%\\) off the bill, ₹ \\(6\\,608 × 0.82\\) = ₹ \\(5\\,418.56\\), and shared that by \\(4\\), ₹ \\(5\\,418.56 ÷ 4\\) = ₹ \\(1\\,354.64\\).",
        "remediation": "The \\(18\\%\\) was worked on the price before GST, so divide by \\(1.18\\) instead."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Rani puts ₹ \\(6\\,000\\) into a business for the whole year. Seema puts in ₹ \\(9\\,000\\) and joins later. They share the year's profit by investment and time, and their shares are equal. After how many months does Seema join?",
    "options": [
      {
        "text": "\\(8\\) months",
        "correct": false,
        "feedback": "Chose \\(8\\) months. Found how long Seema's money was in the business, \\(72\\,000 ÷ 9\\,000 = 8\\), and stopped. The question asks when she joined, which is \\(12 − 8\\) months into the year.",
        "misconceptionId": "G8-MULTISTEP:r10-A"
      },
      {
        "text": "\\(6\\) months",
        "correct": false,
        "feedback": "Chose \\(6\\) months. Took the extra money \\(9\\,000 − 6\\,000 = 3\\,000\\) as half of Rani's \\(6\\,000\\) and so took half of the \\(12\\) months, \\(12 ÷ 2 = 6\\), instead of comparing the money times the months of the two partners.",
        "misconceptionId": "G8-WRONGOP:r10-B"
      },
      {
        "text": "\\(4\\) months",
        "correct": true,
        "feedback": "Correct. Rani's money times months is \\(6\\,000 × 12 = 72\\,000\\). Equal shares need \\(9\\,000\\) times Seema's months to equal \\(72\\,000\\), so she is in for \\(72\\,000 ÷ 9\\,000 = 8\\) months and joined after \\(12 − 8 = 4\\) months."
      },
      {
        "text": "\\(18\\) months",
        "correct": false,
        "feedback": "Chose \\(18\\) months. Multiplied \\(12\\) by \\(9\\,000 ÷ 6\\,000 = 1.5\\) instead of dividing, \\(12 × 1.5 = 18\\), which is longer than the whole year. Seema put in more money, so she needs fewer months.",
        "misconceptionId": "G8-DECCOMPARE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a partner who joins late.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:r10-A",
        "description": "Chose \\(8\\) months",
        "rootCause": "Multi-Step Problem Stopped Early — Found how long Seema's money was in the business, \\(72\\,000 ÷ 9\\,000 = 8\\), and stopped.",
        "remediation": "The question asks when she joined, which is \\(12 − 8\\) months into the year."
      },
      {
        "misconceptionId": "G8-WRONGOP:r10-B",
        "description": "Chose \\(6\\) months",
        "rootCause": "Wrong Operation Substituted — Took the extra money \\(9\\,000 − 6\\,000 = 3\\,000\\) as half of Rani's \\(6\\,000\\) and so took half of the \\(12\\) months, \\(12 ÷ 2 = 6\\), instead of comparing the money times the months of the two partners.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-DECCOMPARE:r10-D",
        "description": "Chose \\(18\\) months",
        "rootCause": "Decimals Compared as Whole Numbers — Multiplied \\(12\\) by \\(9\\,000 ÷ 6\\,000 = 1.5\\) instead of dividing, \\(12 × 1.5 = 18\\), which is longer than the whole year.",
        "remediation": "Seema put in more money, so she needs fewer months."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Ketan borrows ₹ \\(7\\,000\\) for \\(3\\) years at \\(10\\%\\) a year, compounded annually, and repays everything at the end. How much more than the ₹ \\(7\\,000\\) does he repay?",
    "options": [
      {
        "text": "₹ \\(16\\,100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(16\\,100\\). Multiplied the multiplier by \\(3\\), \\(1.1 × 3 = 3.3\\) and ₹ \\(7\\,000 × 3.3\\) = ₹ \\(23\\,100\\), then took off the ₹ \\(7\\,000\\). The \\(10\\%\\) is applied year after year: ₹ \\(7\\,000 × 1.1\\) = ₹ \\(7\\,700\\), ₹ \\(7\\,700 × 1.1\\) = ₹ \\(8\\,470\\) and ₹ \\(8\\,470 × 1.1\\) = ₹ \\(9\\,317\\), so the extra is ₹ \\(2\\,317\\).",
        "misconceptionId": "G8-PCTCHANGE:r11-A"
      },
      {
        "text": "₹ \\(2\\,317\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(7\\,000 × 1.1\\) = ₹ \\(7\\,700\\), ₹ \\(7\\,700 × 1.1\\) = ₹ \\(8\\,470\\) and ₹ \\(8\\,470 × 1.1\\) = ₹ \\(9\\,317\\), so he repays ₹ \\(9\\,317\\) − ₹ \\(7\\,000\\) = ₹ \\(2\\,317\\) more."
      },
      {
        "text": "₹ \\(2\\,100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,100\\). Took \\(10\\%\\) of the original ₹ \\(7\\,000\\), which is ₹ \\(700\\), in each of \\(3\\) years, \\(3\\) × ₹ \\(700\\) = ₹ \\(2\\,100\\). Later years earn interest on the larger amount, so the extra is ₹ \\(2\\,317\\).",
        "misconceptionId": "G8-PERCENT:r11-C"
      },
      {
        "text": "₹ \\(847\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(847\\). Gave just the last year's \\(10\\%\\) of ₹ \\(8\\,470\\) = ₹ \\(847\\) as the extra, as if the first two years cost nothing. All \\(3\\) years count: ₹ \\(9\\,317\\) − ₹ \\(7\\,000\\) = ₹ \\(2\\,317\\).",
        "misconceptionId": "G8-PERCENT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for compound interest over \\(3\\) years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PCTCHANGE:r11-A",
        "description": "Chose ₹ \\(16\\,100\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Multiplied the multiplier by \\(3\\), \\(1.1 × 3 = 3.3\\) and ₹ \\(7\\,000 × 3.3\\) = ₹ \\(23\\,100\\), then took off the ₹ \\(7\\,000\\).",
        "remediation": "The \\(10\\%\\) is applied year after year: ₹ \\(7\\,000 × 1.1\\) = ₹ \\(7\\,700\\), ₹ \\(7\\,700 × 1.1\\) = ₹ \\(8\\,470\\) and ₹ \\(8\\,470 × 1.1\\) = ₹ \\(9\\,317\\), so the extra is ₹ \\(2\\,317\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-C",
        "description": "Chose ₹ \\(2\\,100\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the original ₹ \\(7\\,000\\), which is ₹ \\(700\\), in each of \\(3\\) years, \\(3\\) × ₹ \\(700\\) = ₹ \\(2\\,100\\).",
        "remediation": "Later years earn interest on the larger amount, so the extra is ₹ \\(2\\,317\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-D",
        "description": "Chose ₹ \\(847\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave just the last year's \\(10\\%\\) of ₹ \\(8\\,470\\) = ₹ \\(847\\) as the extra, as if the first two years cost nothing.",
        "remediation": "All \\(3\\) years count: ₹ \\(9\\,317\\) − ₹ \\(7\\,000\\) = ₹ \\(2\\,317\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A shop raised a price by \\(10\\%\\) and later cut the new price by \\(10\\%\\), and it now sells at ₹ \\(990\\). Which ONE statement is true?",
    "options": [
      {
        "text": "The starting price was ₹ \\(1\\,000\\)",
        "correct": true,
        "feedback": "Correct. A rise of \\(10\\%\\) and then a fall of \\(10\\%\\) multiply by \\(1.1 × 0.9 = 0.99\\), so ₹ \\(990\\) is \\(99\\%\\) of the starting price. Then ₹ \\(990 ÷ 0.99\\) = ₹ \\(1\\,000\\)."
      },
      {
        "text": "The starting price was ₹ \\(1\\,100\\)",
        "correct": false,
        "feedback": "Chose The starting price was ₹ \\(1\\,100\\). Undid the fall only, ₹ \\(990 ÷ 0.9\\) = ₹ \\(1\\,100\\), which is the price after the rise. The rise must be undone too: ₹ \\(1\\,100 ÷ 1.1\\) = ₹ \\(1\\,000\\).",
        "misconceptionId": "G8-INCOMPLETE:r12-B"
      },
      {
        "text": "The starting price was ₹ \\(990\\)",
        "correct": false,
        "feedback": "Chose The starting price was ₹ \\(990\\). Took the rise and the fall as cancelling, so that the end price equals the start, but the fall is taken on the larger price: ₹ \\(990 × 1.1\\) = ₹ \\(1\\,089\\) and ₹ \\(1\\,089 × 0.9\\) = ₹ \\(980.10\\), which is not ₹ \\(990\\).",
        "misconceptionId": "G8-COMPARE:r12-C"
      },
      {
        "text": "The starting price was ₹ \\(891\\)",
        "correct": false,
        "feedback": "Chose The starting price was ₹ \\(891\\). Took \\(10\\%\\) off the end price, ₹ \\(990 × 0.9\\) = ₹ \\(891\\), working forward again instead of back to the start. Going back divides by the net multiplier: ₹ \\(990 ÷ 0.99\\) = ₹ \\(1\\,000\\).",
        "misconceptionId": "G8-PERCENT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the net effect of two successive percentage changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r12-B",
        "description": "Chose The starting price was ₹ \\(1\\,100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Undid the fall only, ₹ \\(990 ÷ 0.9\\) = ₹ \\(1\\,100\\), which is the price after the rise.",
        "remediation": "The rise must be undone too: ₹ \\(1\\,100 ÷ 1.1\\) = ₹ \\(1\\,000\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r12-C",
        "description": "Chose The starting price was ₹ \\(990\\)",
        "rootCause": "Values Not Actually Compared — Took the rise and the fall as cancelling, so that the end price equals the start, but the fall is taken on the larger price: ₹ \\(990 × 1.1\\) = ₹ \\(1\\,089\\) and ₹ \\(1\\,089 × 0.9\\) = ₹ \\(980.10\\), which is not ₹ \\(990\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G8-PERCENT:r12-D",
        "description": "Chose The starting price was ₹ \\(891\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) off the end price, ₹ \\(990 × 0.9\\) = ₹ \\(891\\), working forward again instead of back to the start.",
        "remediation": "Going back divides by the net multiplier: ₹ \\(990 ÷ 0.99\\) = ₹ \\(1\\,000\\)."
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
  title: "Commercial Arithmetic — Advanced Core",
  subtitle: "Grade 8 · Level 2 · Advanced Core",
  description: "Percentage change and chains, discount, profit and loss with overheads, tax and GST bills, compound ratio and partnership, simple and compound interest, growth and depreciation, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. ₹ means rupees. A percentage such as 15% means 15 out of every 100. A multiplier such as 1.05 stands for an increase of 5%. A ratio is written like 3 : 4. A ☐ in a question is an empty box for the number that fits. Numbers of four digits or more have commas, for example ₹ 10,200. Every answer is exact: nothing is rounded. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
