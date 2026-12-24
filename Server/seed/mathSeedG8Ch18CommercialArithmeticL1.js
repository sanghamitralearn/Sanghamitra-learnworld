// Commercial Arithmetic — Grade 8, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-percentages-commercial-maths-level-1.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch18CommercialArithmeticL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-18-commercial-arithmetic";
const CHAPTER_NAME = "Commercial Arithmetic";
const LEVEL = 1;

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
    "question": "What is \\(25\\%\\) of ₹ \\(480\\)?",
    "options": [
      {
        "text": "₹ \\(360\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(360\\). Subtracted \\(25\\%\\) of ₹ \\(480\\) from ₹ \\(480\\), which gives the amount left over and not the amount asked for. \\(25\\%\\) of ₹ \\(480\\) = ₹ \\(120\\), and ₹ \\(480\\) − ₹ \\(120\\) = ₹ \\(360\\) is what remains.",
        "misconceptionId": "G8-PERCENT:w1-A"
      },
      {
        "text": "₹ \\(19.20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(19.20\\). Divided ₹ \\(480\\) by \\(25\\), as if the percent sign meant dividing by the number in front of it. Here \\(25\\%\\) means \\(25\\) out of every \\(100\\), so the amount is ₹ \\(480 × 25 ÷ 100\\) = ₹ \\(120\\).",
        "misconceptionId": "G8-PERCENT:w1-B"
      },
      {
        "text": "₹ \\(120\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is a quarter, so a quarter of ₹ \\(480\\) is ₹ \\(480 ÷ 4\\) = ₹ \\(120\\)."
      },
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Worked out ₹ \\(480 × 25 ÷ 1\\,000\\) = ₹ \\(12\\), which puts the decimal point one place too far left. A percent means out of \\(100\\), so the amount is ₹ \\(480 × 25 ÷ 100\\) = ₹ \\(120\\).",
        "misconceptionId": "G8-SHIFT10:w1-D"
      }
    ],
    "retryHint": "Think of how many equal parts of the amount make up \\(25\\) out of every \\(100\\), and work out one such part first.",
    "backward": "Stage 8 8Nf.05, finding a percentage of an amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w1-A",
        "description": "Chose ₹ \\(360\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(25\\%\\) of ₹ \\(480\\) from ₹ \\(480\\), which gives the amount left over and not the amount asked for.",
        "remediation": "\\(25\\%\\) of ₹ \\(480\\) = ₹ \\(120\\), and ₹ \\(480\\) − ₹ \\(120\\) = ₹ \\(360\\) is what remains."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-B",
        "description": "Chose ₹ \\(19.20\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided ₹ \\(480\\) by \\(25\\), as if the percent sign meant dividing by the number in front of it.",
        "remediation": "Here \\(25\\%\\) means \\(25\\) out of every \\(100\\), so the amount is ₹ \\(480 × 25 ÷ 100\\) = ₹ \\(120\\)."
      },
      {
        "misconceptionId": "G8-SHIFT10:w1-D",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Worked out ₹ \\(480 × 25 ÷ 1\\,000\\) = ₹ \\(12\\), which puts the decimal point one place too far left.",
        "remediation": "A percent means out of \\(100\\), so the amount is ₹ \\(480 × 25 ÷ 100\\) = ₹ \\(120\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper takes \\(25\\%\\) off a pair of sandals priced ₹ \\(520\\). How many rupees does he take off the price?",
    "options": [
      {
        "text": "₹ \\(390\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(390\\). Took the amount off the price and gave the price paid instead of the amount taken off. The amount taken off is \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\), and ₹ \\(520\\) − ₹ \\(130\\) = ₹ \\(390\\) is what the customer pays.",
        "misconceptionId": "G8-WRONGOP:w2-A"
      },
      {
        "text": "₹ \\(130\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is one quarter, so the amount taken off is ₹ \\(520 ÷ 4\\) = ₹ \\(130\\)."
      },
      {
        "text": "₹ \\(495\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(495\\). Took a flat \\(25\\) off the price as if the sign \\(\\%\\) meant rupees, so no share of the price was ever found. The amount taken off is a share of ₹ \\(520\\): \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\).",
        "misconceptionId": "G8-PERCENT:w2-C"
      },
      {
        "text": "₹ \\(650\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(650\\). Added \\(25\\%\\) to the price, since ₹ \\(520 × 1.25\\) = ₹ \\(650\\) is a price raised by a quarter. Taking off means finding the part itself: \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\).",
        "misconceptionId": "G8-PERCENT:w2-D"
      }
    ],
    "retryHint": "Find what \\(1\\%\\) of the price is by dividing by \\(100\\), then scale up to the percent in the question.",
    "backward": "Stage 8 8Nf.05, finding a percentage of an amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w2-A",
        "description": "Chose ₹ \\(390\\)",
        "rootCause": "Wrong Operation Substituted — Took the amount off the price and gave the price paid instead of the amount taken off.",
        "remediation": "The amount taken off is \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\), and ₹ \\(520\\) − ₹ \\(130\\) = ₹ \\(390\\) is what the customer pays."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-C",
        "description": "Chose ₹ \\(495\\)",
        "rootCause": "Percentage Read as a Plain Number — Took a flat \\(25\\) off the price as if the sign \\(\\%\\) meant rupees, so no share of the price was ever found.",
        "remediation": "The amount taken off is a share of ₹ \\(520\\): \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-D",
        "description": "Chose ₹ \\(650\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(25\\%\\) to the price, since ₹ \\(520 × 1.25\\) = ₹ \\(650\\) is a price raised by a quarter.",
        "remediation": "Taking off means finding the part itself: \\(25\\%\\) of ₹ \\(520\\) = ₹ \\(130\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A shopkeeper charges \\(5\\%\\) tax on a ₹ \\(340\\) stool. How much tax is charged?",
    "options": [
      {
        "text": "₹ \\(17\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) of ₹ \\(340\\) = ₹ \\(34\\), and \\(5\\%\\) is half of that, ₹ \\(34 ÷ 2\\) = ₹ \\(17\\)."
      },
      {
        "text": "₹ \\(357\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(357\\). Put the tax with the price, ₹ \\(340\\) + ₹ \\(17\\) = ₹ \\(357\\), and gave the total as the tax. The tax alone is \\(5\\%\\) of ₹ \\(340\\) = ₹ \\(17\\).",
        "misconceptionId": "G8-PERCENT:w3-B"
      },
      {
        "text": "₹ \\(34\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(34\\). Took \\(10\\%\\) of the price, ₹ \\(340 ÷ 10\\) = ₹ \\(34\\), instead of \\(5\\%\\). Five percent is half of ten percent, so ₹ \\(34 ÷ 2\\) = ₹ \\(17\\).",
        "misconceptionId": "G8-PERCENT:w3-C"
      },
      {
        "text": "₹ \\(3.40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3.40\\). Cut the price into hundredths, ₹ \\(340 ÷ 100\\) = ₹ \\(3.40\\), and gave one hundredth as the answer. The tax is \\(5\\) hundredths of the price, so ₹ \\(3.40 × 5\\) = ₹ \\(17\\).",
        "misconceptionId": "G8-DECPLACE:w3-D"
      }
    ],
    "retryHint": "Find what \\(10\\%\\) of the price is first, then decide how \\(5\\%\\) compares with it.",
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount; the tax wording is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w3-B",
        "description": "Chose ₹ \\(357\\)",
        "rootCause": "Percentage Read as a Plain Number — Put the tax with the price, ₹ \\(340\\) + ₹ \\(17\\) = ₹ \\(357\\), and gave the total as the tax.",
        "remediation": "The tax alone is \\(5\\%\\) of ₹ \\(340\\) = ₹ \\(17\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w3-C",
        "description": "Chose ₹ \\(34\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the price, ₹ \\(340 ÷ 10\\) = ₹ \\(34\\), instead of \\(5\\%\\).",
        "remediation": "Five percent is half of ten percent, so ₹ \\(34 ÷ 2\\) = ₹ \\(17\\)."
      },
      {
        "misconceptionId": "G8-DECPLACE:w3-D",
        "description": "Chose ₹ \\(3.40\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Cut the price into hundredths, ₹ \\(340 ÷ 100\\) = ₹ \\(3.40\\), and gave one hundredth as the answer.",
        "remediation": "The tax is \\(5\\) hundredths of the price, so ₹ \\(3.40 × 5\\) = ₹ \\(17\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "In one class the ratio of boys to girls is \\(3 : 4\\), and in another it is \\(2 : 5\\). What is the compound ratio of these two, in lowest terms?",
    "options": [
      {
        "text": "\\(5 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 9\\). Combined the ratios by summing, \\(3 + 2 = 5\\) and \\(4 + 5 = 9\\), which joins them like a total. Here each term of the answer comes from a product, so the first term is \\(3 × 2 = 6\\) and the second is \\(4 × 5 = 20\\).",
        "misconceptionId": "G8-RATIO:w4-A"
      },
      {
        "text": "\\(2 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\). The first term was a product, \\(3 × 2 = 6\\), but the second came from a sum, \\(4 + 5 = 9\\), so the answer \\(6 : 9\\) reduced to \\(2 : 3\\). Treating the two terms differently breaks the rule, and \\(4 × 5 = 20\\) is needed.",
        "misconceptionId": "G8-RATIOPARTS:w4-B"
      },
      {
        "text": "\\(15 : 8\\)",
        "correct": false,
        "feedback": "Chose \\(15 : 8\\). Multiplied crosswise, \\(3 × 5 = 15\\) and \\(4 × 2 = 8\\), as when comparing fractions, but a compound ratio multiplies the first terms together, \\(3 × 2 = 6\\), and the second terms together, \\(4 × 5 = 20\\).",
        "misconceptionId": "G8-RATIO:w4-C"
      },
      {
        "text": "\\(3 : 10\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 2 = 6\\) and \\(4 × 5 = 20\\), so the compound ratio is \\(6 : 20\\), which is \\(3 : 10\\) in lowest terms."
      }
    ],
    "retryHint": "Write down the two first terms and the two second terms, work out one new first term and one new second term from them, then reduce the result.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:w4-A",
        "description": "Chose \\(5 : 9\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Combined the ratios by summing, \\(3 + 2 = 5\\) and \\(4 + 5 = 9\\), which joins them like a total.",
        "remediation": "Here each term of the answer comes from a product, so the first term is \\(3 × 2 = 6\\) and the second is \\(4 × 5 = 20\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:w4-B",
        "description": "Chose \\(2 : 3\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — The first term was a product, \\(3 × 2 = 6\\), but the second came from a sum, \\(4 + 5 = 9\\), so the answer \\(6 : 9\\) reduced to \\(2 : 3\\).",
        "remediation": "Treating the two terms differently breaks the rule, and \\(4 × 5 = 20\\) is needed."
      },
      {
        "misconceptionId": "G8-RATIO:w4-C",
        "description": "Chose \\(15 : 8\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied crosswise, \\(3 × 5 = 15\\) and \\(4 × 2 = 8\\), as when comparing fractions, but a compound ratio multiplies the first terms together, \\(3 × 2 = 6\\), and the second terms together, \\(4 × 5 = 20\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "What is \\(5\\%\\) of ₹ \\(2\\,000\\)?",
    "options": [
      {
        "text": "₹ \\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,000\\). Multiplied ₹ \\(2\\,000\\) by \\(5\\), which gives five times the whole amount, far more than a small part of it. Since ₹ \\(2\\,000 × 5\\) = ₹ \\(10\\,000\\), the answer is too big; \\(5\\%\\) of ₹ \\(2\\,000\\) is ₹ \\(100\\).",
        "misconceptionId": "G8-WRONGOP:w5-A"
      },
      {
        "text": "₹ \\(100\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(2\\,000 ÷ 100\\) = ₹ \\(20\\) for each \\(1\\%\\), and \\(5\\) × ₹ \\(20\\) = ₹ \\(100\\), so \\(5\\%\\) of ₹ \\(2\\,000\\) = ₹ \\(100\\)."
      },
      {
        "text": "₹ \\(400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(400\\). Divided ₹ \\(2\\,000\\) by \\(5\\), which finds one fifth of the amount, and one fifth is \\(20\\%\\). Indeed ₹ \\(2\\,000 ÷ 5\\) = ₹ \\(400\\) is \\(20\\%\\) of ₹ \\(2\\,000\\), while \\(5\\%\\) needs \\(5\\) × ₹ \\(20\\) = ₹ \\(100\\).",
        "misconceptionId": "G8-PERCENT:w5-C"
      },
      {
        "text": "₹ \\(2\\,100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,100\\). Added the \\(5\\%\\) to the whole amount, giving ₹ \\(2\\,000\\) + ₹ \\(100\\) = ₹ \\(2\\,100\\), which is the amount after a \\(5\\%\\) rise. The question asks only for the \\(5\\%\\) itself, which is ₹ \\(100\\).",
        "misconceptionId": "G8-PERCENT:w5-D"
      }
    ],
    "retryHint": "Work out how much one percent of the amount is, then find how many of those one percents are needed.",
    "backward": "Stage 8 8Nf.05, finding a percentage of an amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w5-A",
        "description": "Chose ₹ \\(10\\,000\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied ₹ \\(2\\,000\\) by \\(5\\), which gives five times the whole amount, far more than a small part of it.",
        "remediation": "Since ₹ \\(2\\,000 × 5\\) = ₹ \\(10\\,000\\), the answer is too big; \\(5\\%\\) of ₹ \\(2\\,000\\) is ₹ \\(100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w5-C",
        "description": "Chose ₹ \\(400\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided ₹ \\(2\\,000\\) by \\(5\\), which finds one fifth of the amount, and one fifth is \\(20\\%\\).",
        "remediation": "Indeed ₹ \\(2\\,000 ÷ 5\\) = ₹ \\(400\\) is \\(20\\%\\) of ₹ \\(2\\,000\\), while \\(5\\%\\) needs \\(5\\) × ₹ \\(20\\) = ₹ \\(100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w5-D",
        "description": "Chose ₹ \\(2\\,100\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the \\(5\\%\\) to the whole amount, giving ₹ \\(2\\,000\\) + ₹ \\(100\\) = ₹ \\(2\\,100\\), which is the amount after a \\(5\\%\\) rise.",
        "remediation": "The question asks only for the \\(5\\%\\) itself, which is ₹ \\(100\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A group of \\(11\\) students has a mean mark of \\(46\\). What is the total of their marks?",
    "options": [
      {
        "text": "\\(57\\) marks",
        "correct": false,
        "feedback": "Chose \\(57\\) marks. Added the number of students to the mean, \\(11 + 46 = 57\\), but a mean is a total shared out equally, so the total is the mean taken once for each student: \\(11 × 46 = 506\\).",
        "misconceptionId": "G8-RATIOPARTS:w6-A"
      },
      {
        "text": "\\(440\\) marks",
        "correct": false,
        "feedback": "Chose \\(440\\) marks. Multiplied \\(11\\) by the tens digit only, \\(11 × 40 = 440\\), and left out the units digit. The \\(6\\) counts too: \\(11 × 6 = 66\\), and \\(440 + 66 = 506\\).",
        "misconceptionId": "G8-INCOMPLETE:w6-B"
      },
      {
        "text": "\\(506\\) marks",
        "correct": true,
        "feedback": "Correct. A mean is the total shared out over the students, so the total is the mean once for each student: \\(11 × 46 = 506\\), which is \\(506\\) marks."
      },
      {
        "text": "\\(35\\) marks",
        "correct": false,
        "feedback": "Chose \\(35\\) marks. Subtracted the number of students from the mean, \\(46 − 11 = 35\\), but the total comes from multiplying, not subtracting: \\(11 × 46 = 506\\).",
        "misconceptionId": "G8-OTHER:w6-D"
      }
    ],
    "retryHint": "Think of the mean as the mark each student would have if the total were shared out equally, and undo that sharing.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:w6-A",
        "description": "Chose \\(57\\) marks",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the number of students to the mean, \\(11 + 46 = 57\\), but a mean is a total shared out equally, so the total is the mean taken once for each student: \\(11 × 46 = 506\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w6-B",
        "description": "Chose \\(440\\) marks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(11\\) by the tens digit only, \\(11 × 40 = 440\\), and left out the units digit.",
        "remediation": "The \\(6\\) counts too: \\(11 × 6 = 66\\), and \\(440 + 66 = 506\\)."
      },
      {
        "misconceptionId": "G8-OTHER:w6-D",
        "description": "Chose \\(35\\) marks",
        "rootCause": "Not Yet Grouped (Grade 8) — Subtracted the number of students from the mean, \\(46 − 11 = 35\\), but the total comes from multiplying, not subtracting: \\(11 × 46 = 506\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "Write \\(27\\) out of \\(30\\) as a percent.",
    "options": [
      {
        "text": "\\(27\\%\\)",
        "correct": false,
        "feedback": "Chose \\(27\\%\\). Read the \\(27\\) as the percent without comparing it with the whole of \\(30\\). A part is compared with its whole: \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\).",
        "misconceptionId": "G8-PERCENT:w7-A"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Found the part left over, \\(30 − 27 = 3\\), and wrote \\(3\\) out of \\(30\\) as the percent. The question is about the \\(27\\) that are counted, and \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\).",
        "misconceptionId": "G8-PERCENT:w7-B"
      },
      {
        "text": "\\(3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3\\%\\). Subtracted \\(27\\) from \\(30\\) and wrote the \\(3\\) that is left as the percent. The percent compares the part \\(27\\) with the whole \\(30\\), and \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\).",
        "misconceptionId": "G8-PERCENT:w7-C"
      },
      {
        "text": "\\(90\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(27\\) out of \\(30\\) is \\(27 ÷ 30 = 0.9\\), and \\(0.9\\) is \\(90\\) out of every \\(100\\), so it is \\(90\\%\\)."
      }
    ],
    "retryHint": "Write the part over the whole, divide, and then ask how many hundredths that answer makes.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers writing a part as a percent of a whole.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w7-A",
        "description": "Chose \\(27\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read the \\(27\\) as the percent without comparing it with the whole of \\(30\\).",
        "remediation": "A part is compared with its whole: \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-B",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the part left over, \\(30 − 27 = 3\\), and wrote \\(3\\) out of \\(30\\) as the percent.",
        "remediation": "The question is about the \\(27\\) that are counted, and \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-C",
        "description": "Chose \\(3\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(27\\) from \\(30\\) and wrote the \\(3\\) that is left as the percent.",
        "remediation": "The percent compares the part \\(27\\) with the whole \\(30\\), and \\(27 ÷ 30 = 0.9\\), which is \\(90\\) out of every \\(100\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Ritu and Sana start a stall, and Sana puts in three times as much money as Ritu. They share a profit of ₹ \\(8\\,400\\) by investment. What is Ritu's share?",
    "options": [
      {
        "text": "₹ \\(2\\,100\\)",
        "correct": true,
        "feedback": "Correct. Ritu : Sana is \\(1 : 3\\), which is \\(4\\) parts, so one part is \\(8\\,400 ÷ 4 = 2\\,100\\) and Ritu's \\(1\\) part is ₹ \\(2\\,100\\)."
      },
      {
        "text": "₹ \\(4\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,200\\). Halved the profit, \\(8\\,400 ÷ 2 = 4\\,200\\), as if the partners had put in the same amount. Sana put in more, so the shares differ.",
        "misconceptionId": "G8-HALFDOUBLE:w8-B"
      },
      {
        "text": "₹ \\(6\\,300\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\,300\\). Found the parts correctly, \\(8\\,400 ÷ 4 = 2\\,100\\), but multiplied by Sana's \\(3\\) parts, \\(3 × 2\\,100 = 6\\,300\\), which is her share rather than Ritu's.",
        "misconceptionId": "G8-WRONGQ:w8-C"
      },
      {
        "text": "₹ \\(2\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,800\\). Divided the profit by \\(3\\), the multiple in the stem, \\(8\\,400 ÷ 3 = 2\\,800\\), but the shares come in \\(1 + 3 = 4\\) parts, not \\(3\\).",
        "misconceptionId": "G8-RATIOPARTS:w8-D"
      }
    ],
    "retryHint": "Turn the sentence about the money into a ratio, count the parts it makes, and find what one part of the profit is worth.",
    "backward": "Stage 8 8Nf.10 and 8Nf.11, dividing an amount in a ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-HALFDOUBLE:w8-B",
        "description": "Chose ₹ \\(4\\,200\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the profit, \\(8\\,400 ÷ 2 = 4\\,200\\), as if the partners had put in the same amount.",
        "remediation": "Sana put in more, so the shares differ."
      },
      {
        "misconceptionId": "G8-WRONGQ:w8-C",
        "description": "Chose ₹ \\(6\\,300\\)",
        "rootCause": "Wrong Value Reported — Found the parts correctly, \\(8\\,400 ÷ 4 = 2\\,100\\), but multiplied by Sana's \\(3\\) parts, \\(3 × 2\\,100 = 6\\,300\\), which is her share rather than Ritu's.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:w8-D",
        "description": "Chose ₹ \\(2\\,800\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the profit by \\(3\\), the multiple in the stem, \\(8\\,400 ÷ 3 = 2\\,800\\), but the shares come in \\(1 + 3 = 4\\) parts, not \\(3\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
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
    "question": "A school bag costs ₹ \\(1\\,200\\). Its price is increased by \\(15\\%\\). What is the new price?",
    "options": [
      {
        "text": "₹ \\(180\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(180\\). Found \\(15\\%\\) of ₹ \\(1\\,200\\) and stopped, so only the rise was given and not the new price. \\(15\\%\\) of ₹ \\(1\\,200\\) = ₹ \\(180\\), and the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\).",
        "misconceptionId": "G8-PERCENT:d1-A"
      },
      {
        "text": "₹ \\(1\\,380\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of ₹ \\(1\\,200\\) = ₹ \\(180\\), so the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\). The same result comes from the multiplier: ₹ \\(1\\,200 × 1.15\\) = ₹ \\(1\\,380\\)."
      },
      {
        "text": "₹ \\(1\\,020\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,020\\). Subtracted \\(15\\%\\) of ₹ \\(1\\,200\\) from the price, which treats the increase as a decrease. The price goes up, so the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\).",
        "misconceptionId": "G8-PERCENT:d1-C"
      },
      {
        "text": "₹ \\(1\\,215\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,215\\). Added \\(15\\) rupees to the price, as if the \\(15\\) in \\(15\\%\\) were rupees. The rise is \\(15\\%\\) of ₹ \\(1\\,200\\) = ₹ \\(180\\), so the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\).",
        "misconceptionId": "G8-PERCENT:d1-D"
      }
    ],
    "backward": "Stage 8 8Nf.05, increasing an amount by a percentage with the multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d1-A",
        "description": "Chose ₹ \\(180\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(15\\%\\) of ₹ \\(1\\,200\\) and stopped, so only the rise was given and not the new price.",
        "remediation": "\\(15\\%\\) of ₹ \\(1\\,200\\) = ₹ \\(180\\), and the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-C",
        "description": "Chose ₹ \\(1\\,020\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(15\\%\\) of ₹ \\(1\\,200\\) from the price, which treats the increase as a decrease.",
        "remediation": "The price goes up, so the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-D",
        "description": "Chose ₹ \\(1\\,215\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(15\\) rupees to the price, as if the \\(15\\) in \\(15\\%\\) were rupees.",
        "remediation": "The rise is \\(15\\%\\) of ₹ \\(1\\,200\\) = ₹ \\(180\\), so the new price is ₹ \\(1\\,200\\) + ₹ \\(180\\) = ₹ \\(1\\,380\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A school bag is marked ₹ \\(1\\,360\\). The shop allows a \\(15\\%\\) discount on the marked price. What price does a customer pay?",
    "options": [
      {
        "text": "₹ \\(204\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(204\\). Found \\(15\\%\\) of the marked price and stopped, giving the discount as the price paid. \\(15\\%\\) of ₹ \\(1\\,360\\) = ₹ \\(204\\) is the amount taken off, so the price paid is ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\).",
        "misconceptionId": "G8-PERCENT:d2-A"
      },
      {
        "text": "₹ \\(1\\,564\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,564\\). Added the discount to the marked price instead of taking it off: ₹ \\(1\\,360\\) + ₹ \\(204\\) = ₹ \\(1\\,564\\). A discount lowers the price, so ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\).",
        "misconceptionId": "G8-WRONGOP:d2-B"
      },
      {
        "text": "₹ \\(1\\,345\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,345\\). Deducted a flat ₹ \\(15\\) because the sign \\(\\%\\) was read as rupees. The discount is a share of the marked price, \\(15\\%\\) of ₹ \\(1\\,360\\) = ₹ \\(204\\), so the price paid is ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\).",
        "misconceptionId": "G8-PERCENT:d2-C"
      },
      {
        "text": "₹ \\(1\\,156\\)",
        "correct": true,
        "feedback": "Correct. \\(15\\%\\) of ₹ \\(1\\,360\\) = ₹ \\(204\\), so ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\); or in one step ₹ \\(1\\,360 × 0.85\\) = ₹ \\(1\\,156\\)."
      }
    ],
    "backward": "Stage 8 8Nf.05, decreasing an amount by a percentage with the multiplier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d2-A",
        "description": "Chose ₹ \\(204\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(15\\%\\) of the marked price and stopped, giving the discount as the price paid.",
        "remediation": "\\(15\\%\\) of ₹ \\(1\\,360\\) = ₹ \\(204\\) is the amount taken off, so the price paid is ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:d2-B",
        "description": "Chose ₹ \\(1\\,564\\)",
        "rootCause": "Wrong Operation Substituted — Added the discount to the marked price instead of taking it off: ₹ \\(1\\,360\\) + ₹ \\(204\\) = ₹ \\(1\\,564\\).",
        "remediation": "A discount lowers the price, so ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d2-C",
        "description": "Chose ₹ \\(1\\,345\\)",
        "rootCause": "Percentage Read as a Plain Number — Deducted a flat ₹ \\(15\\) because the sign \\(\\%\\) was read as rupees.",
        "remediation": "The discount is a share of the marked price, \\(15\\%\\) of ₹ \\(1\\,360\\) = ₹ \\(204\\), so the price paid is ₹ \\(1\\,360\\) − ₹ \\(204\\) = ₹ \\(1\\,156\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A school bag costs ₹ \\(800\\) before tax. GST of \\(18\\%\\) is added to the price. What is the total price including GST?",
    "options": [
      {
        "text": "₹ \\(1\\,440\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,440\\). Read \\(18\\%\\) as the multiplier \\(1.8\\) and worked out ₹ \\(800 × 1.8\\) = ₹ \\(1\\,440\\). The multiplier for \\(18\\%\\) is \\(1 + 0.18 = 1.18\\), so ₹ \\(800 × 1.18\\) = ₹ \\(944\\).",
        "misconceptionId": "G8-PERCENT:d3-A"
      },
      {
        "text": "₹ \\(144\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(144\\). Worked out the GST, ₹ \\(800 × 0.18\\) = ₹ \\(144\\), and gave it as the total. The bill is the price and the GST together: ₹ \\(800\\) + ₹ \\(144\\) = ₹ \\(944\\).",
        "misconceptionId": "G8-OTHER:d3-B"
      },
      {
        "text": "₹ \\(944\\)",
        "correct": true,
        "feedback": "Correct. \\(18\\%\\) of ₹ \\(800\\) = ₹ \\(144\\), so the total is ₹ \\(800\\) + ₹ \\(144\\) = ₹ \\(944\\); the same result comes from ₹ \\(800 × 1.18\\) = ₹ \\(944\\)."
      },
      {
        "text": "₹ \\(656\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(656\\). Took the GST away from the price, ₹ \\(800\\) − ₹ \\(144\\) = ₹ \\(656\\), as if tax lowered the bill. GST is added: ₹ \\(800\\) + ₹ \\(144\\) = ₹ \\(944\\).",
        "misconceptionId": "G8-OTHER:d3-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount and the multiplier; adding GST to a bill is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d3-A",
        "description": "Chose ₹ \\(1\\,440\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(18\\%\\) as the multiplier \\(1.8\\) and worked out ₹ \\(800 × 1.8\\) = ₹ \\(1\\,440\\).",
        "remediation": "The multiplier for \\(18\\%\\) is \\(1 + 0.18 = 1.18\\), so ₹ \\(800 × 1.18\\) = ₹ \\(944\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-B",
        "description": "Chose ₹ \\(144\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Worked out the GST, ₹ \\(800 × 0.18\\) = ₹ \\(144\\), and gave it as the total.",
        "remediation": "The bill is the price and the GST together: ₹ \\(800\\) + ₹ \\(144\\) = ₹ \\(944\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-D",
        "description": "Chose ₹ \\(656\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the GST away from the price, ₹ \\(800\\) − ₹ \\(144\\) = ₹ \\(656\\), as if tax lowered the bill.",
        "remediation": "GST is added: ₹ \\(800\\) + ₹ \\(144\\) = ₹ \\(944\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "What is the compound ratio of \\(2 : 5\\) and \\(3 : 7\\)? Give the answer in lowest terms.",
    "options": [
      {
        "text": "\\(6 : 35\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 3 = 6\\) and \\(5 × 7 = 35\\), so the compound ratio is \\(6 : 35\\), and \\(6\\) and \\(35\\) have no common factor."
      },
      {
        "text": "\\(35 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(35 : 6\\). Multiplied both pairs correctly, \\(2 × 3 = 6\\) and \\(5 × 7 = 35\\), then wrote the answer the wrong way round. The first terms come first, so the ratio is \\(6 : 35\\).",
        "misconceptionId": "G8-ROUND:d4-B"
      },
      {
        "text": "\\(5 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 12\\). Added the first terms \\(2 + 3 = 5\\) and the second terms \\(5 + 7 = 12\\), but a compound ratio combines each pair of terms by multiplying, so \\(2 × 3 = 6\\) and \\(5 × 7 = 35\\).",
        "misconceptionId": "G8-RATIO:d4-C"
      },
      {
        "text": "\\(1 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 2\\). Multiplied the first terms \\(2 × 3 = 6\\) but added the second terms \\(5 + 7 = 12\\), then reduced \\(6 : 12\\) to \\(1 : 2\\). The second terms must be multiplied too, \\(5 × 7 = 35\\).",
        "misconceptionId": "G8-RATIOPARTS:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:d4-B",
        "description": "Chose \\(35 : 6\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied both pairs correctly, \\(2 × 3 = 6\\) and \\(5 × 7 = 35\\), then wrote the answer the wrong way round.",
        "remediation": "The first terms come first, so the ratio is \\(6 : 35\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d4-C",
        "description": "Chose \\(5 : 12\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the first terms \\(2 + 3 = 5\\) and the second terms \\(5 + 7 = 12\\), but a compound ratio combines each pair of terms by multiplying, so \\(2 × 3 = 6\\) and \\(5 × 7 = 35\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d4-D",
        "description": "Chose \\(1 : 2\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the first terms \\(2 × 3 = 6\\) but added the second terms \\(5 + 7 = 12\\), then reduced \\(6 : 12\\) to \\(1 : 2\\).",
        "remediation": "The second terms must be multiplied too, \\(5 × 7 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Meena deposits ₹ \\(6\\,400\\) for \\(2\\) years at \\(5\\%\\) simple interest a year. What is the interest only, not the amount?",
    "options": [
      {
        "text": "₹ \\(7\\,040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\,040\\). Added the interest to the deposit and gave the amount, but the question asks for the interest only. Since ₹ \\(6\\,400\\) + ₹ \\(640\\) = ₹ \\(7\\,040\\), the interest is ₹ \\(640\\).",
        "misconceptionId": "G8-WRONGQ:d5-A"
      },
      {
        "text": "₹ \\(320\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(320\\). Found one year's interest and stopped, ignoring the second year. \\(5\\%\\) of ₹ \\(6\\,400\\) = ₹ \\(320\\) for one year, and simple interest repeats it, so \\(2\\) × ₹ \\(320\\) = ₹ \\(640\\).",
        "misconceptionId": "G8-INCOMPLETE:d5-B"
      },
      {
        "text": "₹ \\(656\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(656\\). Worked out the second year's \\(5\\%\\) on ₹ \\(6\\,720\\), which treats the interest as compound. Since \\(5\\%\\) of ₹ \\(6\\,720\\) = ₹ \\(336\\) and ₹ \\(320\\) + ₹ \\(336\\) = ₹ \\(656\\), the answer is too big; simple interest uses \\(5\\%\\) of ₹ \\(6\\,400\\) = ₹ \\(320\\) each year, so ₹ \\(640\\).",
        "misconceptionId": "G8-PERCENT:d5-C"
      },
      {
        "text": "₹ \\(640\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) of ₹ \\(6\\,400\\) = ₹ \\(320\\) for one year, and simple interest is the same every year, so ₹ \\(320 × 2\\) = ₹ \\(640\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers simple interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d5-A",
        "description": "Chose ₹ \\(7\\,040\\)",
        "rootCause": "Wrong Value Reported — Added the interest to the deposit and gave the amount, but the question asks for the interest only.",
        "remediation": "Since ₹ \\(6\\,400\\) + ₹ \\(640\\) = ₹ \\(7\\,040\\), the interest is ₹ \\(640\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d5-B",
        "description": "Chose ₹ \\(320\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found one year's interest and stopped, ignoring the second year.",
        "remediation": "\\(5\\%\\) of ₹ \\(6\\,400\\) = ₹ \\(320\\) for one year, and simple interest repeats it, so \\(2\\) × ₹ \\(320\\) = ₹ \\(640\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d5-C",
        "description": "Chose ₹ \\(656\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the second year's \\(5\\%\\) on ₹ \\(6\\,720\\), which treats the interest as compound.",
        "remediation": "Since \\(5\\%\\) of ₹ \\(6\\,720\\) = ₹ \\(336\\) and ₹ \\(320\\) + ₹ \\(336\\) = ₹ \\(656\\), the answer is too big; simple interest uses \\(5\\%\\) of ₹ \\(6\\,400\\) = ₹ \\(320\\) each year, so ₹ \\(640\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Two classes have numbers of students in the ratio \\(1 : 3\\). Their mean marks are \\(50\\) and \\(70\\). What is the mean mark of both classes together?",
    "options": [
      {
        "text": "\\(60\\) marks",
        "correct": false,
        "feedback": "Chose \\(60\\) marks. Took the plain mean of \\(50\\) and \\(70\\), \\((50 + 70) ÷ 2 = 60\\), which gives both classes the same weight although the second class has three times as many students. Weighting by size gives \\((1 × 50 + 3 × 70) ÷ 4 = 65\\).",
        "misconceptionId": "G8-WRONGOP:d6-A"
      },
      {
        "text": "\\(65\\) marks",
        "correct": true,
        "feedback": "Correct. Take \\(1\\) part at \\(50\\) and \\(3\\) parts at \\(70\\): \\(1 × 50 = 50\\) and \\(3 × 70 = 210\\), which add to \\(260\\) over \\(1 + 3 = 4\\) parts, and \\(260 ÷ 4 = 65\\), so \\(65\\) marks."
      },
      {
        "text": "\\(55\\) marks",
        "correct": false,
        "feedback": "Chose \\(55\\) marks. Used the weights the wrong way round, \\(3 × 50 + 1 × 70 = 220\\) and \\(220 ÷ 4 = 55\\), so the smaller class counted three times. The larger class carries \\(3\\) parts: \\(260 ÷ 4 = 65\\).",
        "misconceptionId": "G8-ROUND:d6-C"
      },
      {
        "text": "\\(70\\) marks",
        "correct": false,
        "feedback": "Chose \\(70\\) marks. Gave the mean of the larger class alone because it has most students, but the smaller class still pulls the mean down a little: \\(260 ÷ 4 = 65\\).",
        "misconceptionId": "G8-COMPARE:d6-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a mean of two groups of different sizes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:d6-A",
        "description": "Chose \\(60\\) marks",
        "rootCause": "Wrong Operation Substituted — Took the plain mean of \\(50\\) and \\(70\\), \\((50 + 70) ÷ 2 = 60\\), which gives both classes the same weight although the second class has three times as many students.",
        "remediation": "Weighting by size gives \\((1 × 50 + 3 × 70) ÷ 4 = 65\\)."
      },
      {
        "misconceptionId": "G8-ROUND:d6-C",
        "description": "Chose \\(55\\) marks",
        "rootCause": "Rounding or Significant Figures Error — Used the weights the wrong way round, \\(3 × 50 + 1 × 70 = 220\\) and \\(220 ÷ 4 = 55\\), so the smaller class counted three times.",
        "remediation": "The larger class carries \\(3\\) parts: \\(260 ÷ 4 = 65\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:d6-D",
        "description": "Chose \\(70\\) marks",
        "rootCause": "Values Not Actually Compared — Gave the mean of the larger class alone because it has most students, but the smaller class still pulls the mean down a little: \\(260 ÷ 4 = 65\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A shop lowers a price by \\(40\\%\\). Which multiplier gives the new price from the old price?",
    "options": [
      {
        "text": "\\(0.6\\)",
        "correct": true,
        "feedback": "Correct. A fall of \\(40\\%\\) leaves \\(100\\% − 40\\% = 60\\%\\) of the price, and \\(60\\%\\) as a decimal is \\(0.6\\), so the multiplier is \\(1 − 0.4 = 0.6\\)."
      },
      {
        "text": "\\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\). Wrote \\(40\\%\\) as a decimal and stopped, which is the part taken away and not the part left. The part left is \\(1 − 0.4 = 0.6\\), so the multiplier is \\(0.6\\).",
        "misconceptionId": "G8-PERCENT:d7-B"
      },
      {
        "text": "\\(1.4\\)",
        "correct": false,
        "feedback": "Chose \\(1.4\\). Added \\(0.4\\) to \\(1\\), as for an increase, but the price goes down. A fall of \\(40\\%\\) leaves \\(100\\% − 40\\% = 60\\%\\) of the price, so the multiplier is \\(0.6\\).",
        "misconceptionId": "G8-PERCENT:d7-C"
      },
      {
        "text": "\\(0.96\\)",
        "correct": false,
        "feedback": "Chose \\(0.96\\). Wrote \\(40\\%\\) as \\(0.04\\) by moving the point one place too far, and then worked out \\(1 − 0.04 = 0.96\\). As a decimal \\(40\\%\\) is \\(0.4\\), so the multiplier is \\(1 − 0.4 = 0.6\\).",
        "misconceptionId": "G8-PERCENT:d7-D"
      }
    ],
    "backward": "Stage 8 8Nf.05, the multiplier for a percentage decrease.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d7-B",
        "description": "Chose \\(0.4\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(40\\%\\) as a decimal and stopped, which is the part taken away and not the part left.",
        "remediation": "The part left is \\(1 − 0.4 = 0.6\\), so the multiplier is \\(0.6\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-C",
        "description": "Chose \\(1.4\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(0.4\\) to \\(1\\), as for an increase, but the price goes down.",
        "remediation": "A fall of \\(40\\%\\) leaves \\(100\\% − 40\\% = 60\\%\\) of the price, so the multiplier is \\(0.6\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-D",
        "description": "Chose \\(0.96\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(40\\%\\) as \\(0.04\\) by moving the point one place too far, and then worked out \\(1 − 0.04 = 0.96\\).",
        "remediation": "As a decimal \\(40\\%\\) is \\(0.4\\), so the multiplier is \\(1 − 0.4 = 0.6\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A pair of shoes marked ₹ \\(1\\,000\\) is sold for ₹ \\(600\\). The discount is what percent of the marked price?",
    "options": [
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Compared the price paid with the marked price: ₹ \\(600\\) ÷ ₹ \\(1\\,000 = 0.6\\), which is the part still paid. The discount is the part taken off: ₹ \\(1\\,000\\) − ₹ \\(600\\) = ₹ \\(400\\), and ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\).",
        "misconceptionId": "G8-COMPARE:d8-A"
      },
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Divided the discount ₹ \\(400\\) by \\(100\\) and called the answer a percent. ₹ \\(400 ÷ 100 = 4\\) does not compare the discount with the marked price: ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\).",
        "misconceptionId": "G8-PERCENT:d8-B"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": true,
        "feedback": "Correct. The discount is ₹ \\(1\\,000\\) − ₹ \\(600\\) = ₹ \\(400\\), and ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), so it is \\(40\\%\\) of the marked price."
      },
      {
        "text": "\\(2.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2.5\\%\\). Divided the marked price by the discount, the wrong way up: ₹ \\(1\\,000\\) ÷ ₹ \\(400 = 2.5\\). The discount is the part and the marked price is the whole, so ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:d8-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a discount percent from the marked and the paid price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:d8-A",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Values Not Actually Compared — Compared the price paid with the marked price: ₹ \\(600\\) ÷ ₹ \\(1\\,000 = 0.6\\), which is the part still paid.",
        "remediation": "The discount is the part taken off: ₹ \\(1\\,000\\) − ₹ \\(600\\) = ₹ \\(400\\), and ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d8-B",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the discount ₹ \\(400\\) by \\(100\\) and called the answer a percent.",
        "remediation": "₹ \\(400 ÷ 100 = 4\\) does not compare the discount with the marked price: ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d8-D",
        "description": "Chose \\(2.5\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the marked price by the discount, the wrong way up: ₹ \\(1\\,000\\) ÷ ₹ \\(400 = 2.5\\).",
        "remediation": "The discount is the part and the marked price is the whole, so ₹ \\(400\\) ÷ ₹ \\(1\\,000 = 0.4\\), which is \\(40\\%\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A restaurant bill is ₹ \\(1\\,250\\) before tax, and GST of \\(5\\%\\) is charged on that price. How much GST is charged, in rupees?",
    "options": [
      {
        "text": "₹ \\(1\\,312.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,312.50\\). Put the tax with the price, ₹ \\(1\\,250\\) + ₹ \\(62.50\\) = ₹ \\(1\\,312.50\\), and gave the total as the tax. The tax alone is \\(5\\%\\) of ₹ \\(1\\,250\\) = ₹ \\(62.50\\).",
        "misconceptionId": "G8-PERCENT:d9-A"
      },
      {
        "text": "₹ \\(625\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(625\\). Wrote \\(5\\%\\) as \\(0.5\\) and multiplied, ₹ \\(1\\,250 × 0.5\\) = ₹ \\(625\\). Five percent is \\(0.05\\), so ₹ \\(1\\,250 × 0.05\\) = ₹ \\(62.50\\).",
        "misconceptionId": "G8-PERCENT:d9-B"
      },
      {
        "text": "₹ \\(62.50\\)",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) of ₹ \\(1\\,250\\) = ₹ \\(125\\), and \\(5\\%\\) is half of that, ₹ \\(125 ÷ 2\\) = ₹ \\(62.50\\); also ₹ \\(1\\,250 × 0.05\\) = ₹ \\(62.50\\)."
      },
      {
        "text": "₹ \\(12.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12.50\\). Took \\(1\\%\\) of the price, ₹ \\(1\\,250 ÷ 100\\) = ₹ \\(12.50\\), and stopped there. Five percent is five of those: ₹ \\(12.50 × 5\\) = ₹ \\(62.50\\).",
        "misconceptionId": "G8-PERCENT:d9-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount; the tax wording is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d9-A",
        "description": "Chose ₹ \\(1\\,312.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Put the tax with the price, ₹ \\(1\\,250\\) + ₹ \\(62.50\\) = ₹ \\(1\\,312.50\\), and gave the total as the tax.",
        "remediation": "The tax alone is \\(5\\%\\) of ₹ \\(1\\,250\\) = ₹ \\(62.50\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d9-B",
        "description": "Chose ₹ \\(625\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(5\\%\\) as \\(0.5\\) and multiplied, ₹ \\(1\\,250 × 0.5\\) = ₹ \\(625\\).",
        "remediation": "Five percent is \\(0.05\\), so ₹ \\(1\\,250 × 0.05\\) = ₹ \\(62.50\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d9-D",
        "description": "Chose ₹ \\(12.50\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(1\\%\\) of the price, ₹ \\(1\\,250 ÷ 100\\) = ₹ \\(12.50\\), and stopped there.",
        "remediation": "Five percent is five of those: ₹ \\(12.50 × 5\\) = ₹ \\(62.50\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "The compound ratio of \\(3 : 8\\) and \\(4 : 5\\) is \\(18\\) : ☐. What number goes in the box?",
    "options": [
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied the second terms \\(8 × 5 = 40\\) and stopped, but the first terms give \\(3 × 4 = 12\\), not \\(18\\). The ratio \\(12 : 40\\) must be scaled up by \\(18 ÷ 12 = 1.5\\), so \\(40 × 1.5 = 60\\).",
        "misconceptionId": "G8-RATIOPARTS:d10-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Scaled the first ratio only, \\(18 ÷ 3 = 6\\) and \\(8 × 6 = 48\\), and left the second ratio \\(4 : 5\\) out of the working. Both ratios must be compounded first.",
        "misconceptionId": "G8-RATIO:d10-B"
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). Added the second terms \\(8 + 5 = 13\\) and scaled by \\(18 ÷ 3 = 6\\) to get \\(13 × 6 = 78\\), but a compound ratio multiplies its terms, \\(8 × 5 = 40\\).",
        "misconceptionId": "G8-RATIO:d10-C"
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 4 = 12\\) and \\(8 × 5 = 40\\), so the compound ratio is \\(12 : 40\\). Since \\(18 ÷ 12 = 1.5\\), the missing term is \\(40 × 1.5 = 60\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d10-A",
        "description": "Chose \\(40\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the second terms \\(8 × 5 = 40\\) and stopped, but the first terms give \\(3 × 4 = 12\\), not \\(18\\).",
        "remediation": "The ratio \\(12 : 40\\) must be scaled up by \\(18 ÷ 12 = 1.5\\), so \\(40 × 1.5 = 60\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d10-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled the first ratio only, \\(18 ÷ 3 = 6\\) and \\(8 × 6 = 48\\), and left the second ratio \\(4 : 5\\) out of the working.",
        "remediation": "Both ratios must be compounded first."
      },
      {
        "misconceptionId": "G8-RATIO:d10-C",
        "description": "Chose \\(78\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the second terms \\(8 + 5 = 13\\) and scaled by \\(18 ÷ 3 = 6\\) to get \\(13 × 6 = 78\\), but a compound ratio multiplies its terms, \\(8 × 5 = 40\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Ravi puts ₹ \\(4\\,000\\) in a bank at \\(10\\%\\) a year, compounded annually. What is the amount after \\(2\\) years?",
    "options": [
      {
        "text": "₹ \\(840\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(840\\). Found the interest earned, ₹ \\(4\\,840\\) − ₹ \\(4\\,000\\) = ₹ \\(840\\), but the question asks for the amount, which includes the ₹ \\(4\\,000\\). So ₹ \\(4\\,000\\) + ₹ \\(840\\) = ₹ \\(4\\,840\\).",
        "misconceptionId": "G8-WRONGQ:d11-A"
      },
      {
        "text": "₹ \\(4\\,840\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(4\\,000 × 1.1\\) = ₹ \\(4\\,400\\) after year \\(1\\), then ₹ \\(4\\,400 × 1.1\\) = ₹ \\(4\\,840\\) after year \\(2\\)."
      },
      {
        "text": "₹ \\(4\\,400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,400\\). Applied the \\(10\\%\\) for one year only, ₹ \\(4\\,000 × 1.1\\) = ₹ \\(4\\,400\\), which is the amount after year \\(1\\). The second year multiplies again, ₹ \\(4\\,400 × 1.1\\) = ₹ \\(4\\,840\\).",
        "misconceptionId": "G8-PERCENT:d11-C"
      },
      {
        "text": "₹ \\(4\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,800\\). Took the second year's \\(10\\%\\) on the original ₹ \\(4\\,000\\) again, so each year added ₹ \\(400\\). But the second year's interest is \\(10\\%\\) of ₹ \\(4\\,400\\) = ₹ \\(440\\), and ₹ \\(4\\,400\\) + ₹ \\(440\\) = ₹ \\(4\\,840\\).",
        "misconceptionId": "G8-PERCENT:d11-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; compound interest itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGQ:d11-A",
        "description": "Chose ₹ \\(840\\)",
        "rootCause": "Wrong Value Reported — Found the interest earned, ₹ \\(4\\,840\\) − ₹ \\(4\\,000\\) = ₹ \\(840\\), but the question asks for the amount, which includes the ₹ \\(4\\,000\\).",
        "remediation": "So ₹ \\(4\\,000\\) + ₹ \\(840\\) = ₹ \\(4\\,840\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d11-C",
        "description": "Chose ₹ \\(4\\,400\\)",
        "rootCause": "Percentage Read as a Plain Number — Applied the \\(10\\%\\) for one year only, ₹ \\(4\\,000 × 1.1\\) = ₹ \\(4\\,400\\), which is the amount after year \\(1\\).",
        "remediation": "The second year multiplies again, ₹ \\(4\\,400 × 1.1\\) = ₹ \\(4\\,840\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d11-D",
        "description": "Chose ₹ \\(4\\,800\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the second year's \\(10\\%\\) on the original ₹ \\(4\\,000\\) again, so each year added ₹ \\(400\\).",
        "remediation": "But the second year's interest is \\(10\\%\\) of ₹ \\(4\\,400\\) = ₹ \\(440\\), and ₹ \\(4\\,400\\) + ₹ \\(440\\) = ₹ \\(4\\,840\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Which of these is closest to \\(15\\%\\) of ₹ \\(538.20\\)?",
    "options": [
      {
        "text": "₹ \\(80\\)",
        "correct": true,
        "feedback": "Correct. Round ₹ \\(538.20\\) to ₹ \\(540\\). Then \\(10\\%\\) of ₹ \\(540\\) = ₹ \\(54\\) and \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\), and ₹ \\(54\\) + ₹ \\(27\\) = ₹ \\(81\\), which is nearest to ₹ \\(80\\)."
      },
      {
        "text": "₹ \\(108\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(108\\). Used \\(20\\%\\) of ₹ \\(540\\) = ₹ \\(108\\) in place of \\(15\\%\\). That is \\(5\\%\\) too much, and \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\), so \\(15\\%\\) is about ₹ \\(81\\), near ₹ \\(80\\).",
        "misconceptionId": "G8-PERCENT:d12-B"
      },
      {
        "text": "₹ \\(54\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(54\\). Found \\(10\\%\\) of ₹ \\(540\\) = ₹ \\(54\\) and stopped, leaving out the other \\(5\\%\\) that makes up \\(15\\%\\). Adding \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\) gives ₹ \\(81\\), which is near ₹ \\(80\\).",
        "misconceptionId": "G8-PERCENT:d12-C"
      },
      {
        "text": "₹ \\(27\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\). Found \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\) and stopped, leaving out the \\(10\\%\\) part. Adding \\(10\\%\\) of ₹ \\(540\\) = ₹ \\(54\\) gives ₹ \\(81\\), which is near ₹ \\(80\\).",
        "misconceptionId": "G8-PERCENT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers estimating to choose between options.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d12-B",
        "description": "Chose ₹ \\(108\\)",
        "rootCause": "Percentage Read as a Plain Number — Used \\(20\\%\\) of ₹ \\(540\\) = ₹ \\(108\\) in place of \\(15\\%\\).",
        "remediation": "That is \\(5\\%\\) too much, and \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\), so \\(15\\%\\) is about ₹ \\(81\\), near ₹ \\(80\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d12-C",
        "description": "Chose ₹ \\(54\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) of ₹ \\(540\\) = ₹ \\(54\\) and stopped, leaving out the other \\(5\\%\\) that makes up \\(15\\%\\).",
        "remediation": "Adding \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\) gives ₹ \\(81\\), which is near ₹ \\(80\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d12-D",
        "description": "Chose ₹ \\(27\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(5\\%\\) of ₹ \\(540\\) = ₹ \\(27\\) and stopped, leaving out the \\(10\\%\\) part.",
        "remediation": "Adding \\(10\\%\\) of ₹ \\(540\\) = ₹ \\(54\\) gives ₹ \\(81\\), which is near ₹ \\(80\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "A club had \\(40\\) members last year and has \\(58\\) this year. By what percent has the number of members increased?",
    "options": [
      {
        "text": "\\(18\\%\\)",
        "correct": false,
        "feedback": "Chose \\(18\\%\\). Found the rise, \\(58 − 40 = 18\\), and wrote it as the percent without comparing it with last year's \\(40\\). The rise is compared with the old number: \\(18 ÷ 40 = 0.45\\), which is \\(45\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-A"
      },
      {
        "text": "\\(145\\%\\)",
        "correct": false,
        "feedback": "Chose \\(145\\%\\). Divided \\(58\\) by \\(40\\), which gives this year's members as a percent of last year's, and did not take away the \\(100\\%\\). \\(58 ÷ 40 = 1.45\\), so the members are \\(145\\%\\) of last year's and the increase is \\(145\\% − 100\\% = 45\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-B"
      },
      {
        "text": "\\(58\\%\\)",
        "correct": false,
        "feedback": "Chose \\(58\\%\\). Read this year's \\(58\\) members as the percent. The percent compares the rise of \\(18\\) with last year's \\(40\\), and \\(18 ÷ 40 = 0.45\\), so the increase is \\(45\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-C"
      },
      {
        "text": "\\(45\\%\\)",
        "correct": true,
        "feedback": "Correct. The rise is \\(58 − 40 = 18\\), and \\(18 ÷ 40 = 0.45\\), so the number of members has increased by \\(45\\%\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a percent change found from two values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d13-A",
        "description": "Chose \\(18\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the rise, \\(58 − 40 = 18\\), and wrote it as the percent without comparing it with last year's \\(40\\).",
        "remediation": "The rise is compared with the old number: \\(18 ÷ 40 = 0.45\\), which is \\(45\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-B",
        "description": "Chose \\(145\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(58\\) by \\(40\\), which gives this year's members as a percent of last year's, and did not take away the \\(100\\%\\).",
        "remediation": "\\(58 ÷ 40 = 1.45\\), so the members are \\(145\\%\\) of last year's and the increase is \\(145\\% − 100\\% = 45\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-C",
        "description": "Chose \\(58\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read this year's \\(58\\) members as the percent.",
        "remediation": "The percent compares the rise of \\(18\\) with last year's \\(40\\), and \\(18 ÷ 40 = 0.45\\), so the increase is \\(45\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper buys a mixer grinder for ₹ \\(1\\,200\\) and sells it for ₹ \\(1\\,500\\). What is his profit as a percent of the cost price?",
    "options": [
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). Divided the profit by the selling price: ₹ \\(300\\) ÷ ₹ \\(1\\,500 = 0.2\\). The question measures the profit on the cost price, so ₹ \\(300\\) ÷ ₹ \\(1\\,200 = 0.25\\), which is \\(25\\%\\).",
        "misconceptionId": "G8-PCTCHANGE:d14-A"
      },
      {
        "text": "\\(25\\%\\)",
        "correct": true,
        "feedback": "Correct. The profit is ₹ \\(1\\,500\\) − ₹ \\(1\\,200\\) = ₹ \\(300\\), and ₹ \\(300\\) ÷ ₹ \\(1\\,200 = 0.25\\), so the profit is \\(25\\%\\) of the cost price."
      },
      {
        "text": "\\(4\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4\\%\\). Divided the cost price by the profit, the wrong way up: ₹ \\(1\\,200\\) ÷ ₹ \\(300 = 4\\). The profit is the part and the cost is the whole, so ₹ \\(300\\) ÷ ₹ \\(1\\,200 × 100 = 25\\), so \\(25\\%\\).",
        "misconceptionId": "G8-PCTCHANGE:d14-C"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Divided the cost price by the selling price: ₹ \\(1\\,200\\) ÷ ₹ \\(1\\,500 = 0.8\\), which is the share of the selling price that is cost. The profit percent compares the profit ₹ \\(300\\) with the cost: ₹ \\(300\\) ÷ ₹ \\(1\\,200 × 100 = 25\\), so \\(25\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers profit percent on the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PCTCHANGE:d14-A",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the profit by the selling price: ₹ \\(300\\) ÷ ₹ \\(1\\,500 = 0.2\\).",
        "remediation": "The question measures the profit on the cost price, so ₹ \\(300\\) ÷ ₹ \\(1\\,200 = 0.25\\), which is \\(25\\%\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d14-C",
        "description": "Chose \\(4\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the cost price by the profit, the wrong way up: ₹ \\(1\\,200\\) ÷ ₹ \\(300 = 4\\).",
        "remediation": "The profit is the part and the cost is the whole, so ₹ \\(300\\) ÷ ₹ \\(1\\,200 × 100 = 25\\), so \\(25\\%\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d14-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided the cost price by the selling price: ₹ \\(1\\,200\\) ÷ ₹ \\(1\\,500 = 0.8\\), which is the share of the selling price that is cost.",
        "remediation": "The profit percent compares the profit ₹ \\(300\\) with the cost: ₹ \\(300\\) ÷ ₹ \\(1\\,200 × 100 = 25\\), so \\(25\\%\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A shop's rule is that goods priced ₹ \\(1\\,000\\) or less carry \\(5\\%\\) GST, and goods above ₹ \\(1\\,000\\) carry \\(18\\%\\) GST. Sandals are priced ₹ \\(950\\). Which GST applies?",
    "options": [
      {
        "text": "\\(5\\%\\) GST",
        "correct": true,
        "feedback": "Correct. The rule gives \\(5\\%\\) for goods priced ₹ \\(1\\,000\\) or less, and ₹ \\(950\\) is less than ₹ \\(1\\,000\\), so \\(5\\%\\) GST applies."
      },
      {
        "text": "\\(11.5\\%\\) GST",
        "correct": false,
        "feedback": "Chose \\(11.5\\%\\) GST. Averaged the two slabs, \\((5\\% + 18\\%) ÷ 2 = 11.5\\%\\), as if the bill took a mix. The rule picks one slab, and ₹ \\(950\\) is less than ₹ \\(1\\,000\\), so \\(5\\%\\) applies.",
        "misconceptionId": "G8-PERCENT:d15-B"
      },
      {
        "text": "\\(23\\%\\) GST",
        "correct": false,
        "feedback": "Chose \\(23\\%\\) GST. Added the two slabs, \\(5\\% + 18\\% = 23\\%\\), as if both applied to one bill. Only one slab applies, and for ₹ \\(950\\) it is \\(5\\%\\).",
        "misconceptionId": "G8-PERCENT:d15-C"
      },
      {
        "text": "\\(18\\%\\) GST",
        "correct": false,
        "feedback": "Chose \\(18\\%\\) GST. Treated ₹ \\(950\\) as a price above ₹ \\(1\\,000\\) and took the higher slab, which puts the slab the wrong way round. ₹ \\(950\\) is less than ₹ \\(1\\,000\\), so the lower slab of \\(5\\%\\) applies.",
        "misconceptionId": "G8-ROUND:d15-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers GST slabs; Telangana Class VIII Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d15-B",
        "description": "Chose \\(11.5\\%\\) GST",
        "rootCause": "Percentage Read as a Plain Number — Averaged the two slabs, \\((5\\% + 18\\%) ÷ 2 = 11.5\\%\\), as if the bill took a mix.",
        "remediation": "The rule picks one slab, and ₹ \\(950\\) is less than ₹ \\(1\\,000\\), so \\(5\\%\\) applies."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-C",
        "description": "Chose \\(23\\%\\) GST",
        "rootCause": "Percentage Read as a Plain Number — Added the two slabs, \\(5\\% + 18\\% = 23\\%\\), as if both applied to one bill.",
        "remediation": "Only one slab applies, and for ₹ \\(950\\) it is \\(5\\%\\)."
      },
      {
        "misconceptionId": "G8-ROUND:d15-D",
        "description": "Chose \\(18\\%\\) GST",
        "rootCause": "Rounding or Significant Figures Error — Treated ₹ \\(950\\) as a price above ₹ \\(1\\,000\\) and took the higher slab, which puts the slab the wrong way round.",
        "remediation": "₹ \\(950\\) is less than ₹ \\(1\\,000\\), so the lower slab of \\(5\\%\\) applies."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Anil, Bala and Chitra put ₹ \\(2\\,000\\), ₹ \\(3\\,000\\) and ₹ \\(5\\,000\\) into a stall. The profit of ₹ \\(9\\,000\\) is shared by investment. How much does Bala get?",
    "options": [
      {
        "text": "₹ \\(900\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(900\\). Found the value of one part, \\(9\\,000 ÷ 10 = 900\\), and stopped, but Bala has \\(3\\) parts, so he gets \\(3 × 900 = 2\\,700\\).",
        "misconceptionId": "G8-RATIOPARTS:d16-A"
      },
      {
        "text": "₹ \\(3\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,000\\). Divided the profit equally among the three partners, \\(9\\,000 ÷ 3 = 3\\,000\\), although they put in different amounts. Equal shares ignore the investments.",
        "misconceptionId": "G8-INCOMPLETE:d16-B"
      },
      {
        "text": "₹ \\(2\\,700\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\,000 : 3\\,000 : 5\\,000\\) is \\(2 : 3 : 5\\), which is \\(2 + 3 + 5 = 10\\) parts, so one part is \\(9\\,000 ÷ 10 = 900\\) and Bala's \\(3\\) parts are \\(3 × 900 = 2\\,700\\)."
      },
      {
        "text": "₹ \\(1\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,800\\). Took Anil's \\(2\\) parts, \\(2 × 900 = 1\\,800\\), instead of Bala's \\(3\\) parts, so the figure belongs to the wrong partner.",
        "misconceptionId": "G8-WRONGOP:d16-D"
      }
    ],
    "backward": "Stage 8 8Nf.10 and 8Nf.11, dividing an amount in a ratio of three parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d16-A",
        "description": "Chose ₹ \\(900\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the value of one part, \\(9\\,000 ÷ 10 = 900\\), and stopped, but Bala has \\(3\\) parts, so he gets \\(3 × 900 = 2\\,700\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-B",
        "description": "Chose ₹ \\(3\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the profit equally among the three partners, \\(9\\,000 ÷ 3 = 3\\,000\\), although they put in different amounts.",
        "remediation": "Equal shares ignore the investments."
      },
      {
        "misconceptionId": "G8-WRONGOP:d16-D",
        "description": "Chose ₹ \\(1\\,800\\)",
        "rootCause": "Wrong Operation Substituted — Took Anil's \\(2\\) parts, \\(2 × 900 = 1\\,800\\), instead of Bala's \\(3\\) parts, so the figure belongs to the wrong partner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A village has \\(12\\,500\\) people. Its population grows by \\(4\\%\\) in one year. How many people live there after the year?",
    "options": [
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). Found \\(4\\%\\) of \\(12\\,500\\) and stopped, so this is only the increase. Since \\(4\\%\\) of \\(12\\,500 = 500\\), the people now living there number \\(12\\,500 + 500 = 13\\,000\\).",
        "misconceptionId": "G8-PERCENT:d17-A"
      },
      {
        "text": "\\(12\\,504\\)",
        "correct": false,
        "feedback": "Chose \\(12\\,504\\). Added the rate \\(4\\) to the number of people, as if \\(4\\%\\) meant \\(4\\) more people. Since \\(12\\,500 + 4 = 12\\,504\\), that adds almost nothing, but \\(4\\%\\) of \\(12\\,500 = 500\\), so \\(12\\,500 + 500 = 13\\,000\\).",
        "misconceptionId": "G8-PERCENT:d17-B"
      },
      {
        "text": "\\(12\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(12\\,000\\). Took the \\(4\\%\\) away instead of adding it, which treats growth as a fall. Indeed \\(12\\,500 − 500 = 12\\,000\\), but growth adds: \\(12\\,500 + 500 = 13\\,000\\).",
        "misconceptionId": "G8-PERCENT:d17-C"
      },
      {
        "text": "\\(13\\,000\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\%\\) of \\(12\\,500 = 500\\), so \\(12\\,500 + 500 = 13\\,000\\); the same result comes from \\(12\\,500 × 1.04 = 13\\,000\\)."
      }
    ],
    "backward": "Stage 8 8Nf.05, increasing an amount by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d17-A",
        "description": "Chose \\(500\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(4\\%\\) of \\(12\\,500\\) and stopped, so this is only the increase.",
        "remediation": "Since \\(4\\%\\) of \\(12\\,500 = 500\\), the people now living there number \\(12\\,500 + 500 = 13\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d17-B",
        "description": "Chose \\(12\\,504\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the rate \\(4\\) to the number of people, as if \\(4\\%\\) meant \\(4\\) more people.",
        "remediation": "Since \\(12\\,500 + 4 = 12\\,504\\), that adds almost nothing, but \\(4\\%\\) of \\(12\\,500 = 500\\), so \\(12\\,500 + 500 = 13\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d17-C",
        "description": "Chose \\(12\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(4\\%\\) away instead of adding it, which treats growth as a fall.",
        "remediation": "Indeed \\(12\\,500 − 500 = 12\\,000\\), but growth adds: \\(12\\,500 + 500 = 13\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A canteen mixes \\(2\\) litres of juice that is \\(20\\%\\) pulp with \\(3\\) litres that is \\(40\\%\\) pulp. What percent of the mixture is pulp?",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Took the plain mean of \\(20\\%\\) and \\(40\\%\\), \\((20 + 40) ÷ 2 = 30\\), but the two juices are not in equal amounts. The \\(3\\) litres counts for more, which gives \\(32\\%\\).",
        "misconceptionId": "G8-PERCENT:d18-A"
      },
      {
        "text": "\\(28\\%\\)",
        "correct": false,
        "feedback": "Chose \\(28\\%\\). Reversed the amounts, so that \\(40\\%\\) went with \\(2\\) litres and \\(20\\%\\) with \\(3\\) litres: \\(40\\%\\) of \\(2 = 0.8\\) and \\(20\\%\\) of \\(3 = 0.6\\) litres and \\(0.8 + 0.6 = 1.4\\) in \\(5\\), which is \\(28\\%\\). The \\(40\\%\\) juice is the \\(3\\) litres.",
        "misconceptionId": "G8-PERCENT:d18-B"
      },
      {
        "text": "\\(32\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) of \\(2 = 0.4\\) and \\(40\\%\\) of \\(3 = 1.2\\) litres, so the pulp is \\(0.4 + 1.2 = 1.6\\) litres in \\(2 + 3 = 5\\) litres. Then \\(1.6 ÷ 5 = 0.32\\), which is \\(32\\%\\)."
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Added the two percentages, \\(20 + 40 = 60\\), but a mixture can never be richer than its richest part, which is \\(40\\%\\).",
        "misconceptionId": "G8-PERCENT:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a mixture of two percentages.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d18-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the plain mean of \\(20\\%\\) and \\(40\\%\\), \\((20 + 40) ÷ 2 = 30\\), but the two juices are not in equal amounts.",
        "remediation": "The \\(3\\) litres counts for more, which gives \\(32\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d18-B",
        "description": "Chose \\(28\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Reversed the amounts, so that \\(40\\%\\) went with \\(2\\) litres and \\(20\\%\\) with \\(3\\) litres: \\(40\\%\\) of \\(2 = 0.8\\) and \\(20\\%\\) of \\(3 = 0.6\\) litres and \\(0.8 + 0.6 = 1.4\\) in \\(5\\), which is \\(28\\%\\).",
        "remediation": "The \\(40\\%\\) juice is the \\(3\\) litres."
      },
      {
        "misconceptionId": "G8-PERCENT:d18-D",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two percentages, \\(20 + 40 = 60\\), but a mixture can never be richer than its richest part, which is \\(40\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "After a \\(20\\%\\) rise, a school bag costs ₹ \\(900\\). What did it cost before the rise?",
    "options": [
      {
        "text": "₹ \\(720\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(720\\). Cut ₹ \\(900\\) by \\(20\\%\\), believing the same percent in the other direction brings back the start. But a \\(20\\%\\) rise added a fifth of the smaller old price, so \\(20\\%\\) of ₹ \\(900\\) = ₹ \\(180\\) removes too much and gives ₹ \\(900\\) − ₹ \\(180\\) = ₹ \\(720\\). Dividing is right: ₹ \\(900 ÷ 1.2\\) = ₹ \\(750\\).",
        "misconceptionId": "G8-PERCENT:d19-A"
      },
      {
        "text": "₹ \\(750\\)",
        "correct": true,
        "feedback": "Correct. After a \\(20\\%\\) rise the price is \\(120\\%\\) of the old price, so the old price is ₹ \\(900 ÷ 1.2\\) = ₹ \\(750\\). Check: ₹ \\(750 × 1.2\\) = ₹ \\(900\\)."
      },
      {
        "text": "₹ \\(880\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(880\\). Subtracted \\(20\\) rupees from ₹ \\(900\\), as if the \\(20\\) in \\(20\\%\\) were rupees. The rise is \\(20\\%\\) of the old price, so ₹ \\(900\\) is \\(120\\%\\) of it and the old price is ₹ \\(900 ÷ 1.2\\) = ₹ \\(750\\).",
        "misconceptionId": "G8-PERCENT:d19-C"
      },
      {
        "text": "₹ \\(1\\,080\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,080\\). Worked forward, ₹ \\(900 × 1.2\\) = ₹ \\(1\\,080\\), treating ₹ \\(900\\) as the starting price. The ₹ \\(900\\) is already the result of the rise, so the way back is to divide by \\(1.2\\), which gives ₹ \\(750\\).",
        "misconceptionId": "G8-WORKBACK:d19-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 gives the multiplier; dividing by it is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers finding the original value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d19-A",
        "description": "Chose ₹ \\(720\\)",
        "rootCause": "Percentage Read as a Plain Number — Cut ₹ \\(900\\) by \\(20\\%\\), believing the same percent in the other direction brings back the start.",
        "remediation": "But a \\(20\\%\\) rise added a fifth of the smaller old price, so \\(20\\%\\) of ₹ \\(900\\) = ₹ \\(180\\) removes too much and gives ₹ \\(900\\) − ₹ \\(180\\) = ₹ \\(720\\). Dividing is right: ₹ \\(900 ÷ 1.2\\) = ₹ \\(750\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-C",
        "description": "Chose ₹ \\(880\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(20\\) rupees from ₹ \\(900\\), as if the \\(20\\) in \\(20\\%\\) were rupees.",
        "remediation": "The rise is \\(20\\%\\) of the old price, so ₹ \\(900\\) is \\(120\\%\\) of it and the old price is ₹ \\(900 ÷ 1.2\\) = ₹ \\(750\\)."
      },
      {
        "misconceptionId": "G8-WORKBACK:d19-D",
        "description": "Chose ₹ \\(1\\,080\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Worked forward, ₹ \\(900 × 1.2\\) = ₹ \\(1\\,080\\), treating ₹ \\(900\\) as the starting price.",
        "remediation": "The ₹ \\(900\\) is already the result of the rise, so the way back is to divide by \\(1.2\\), which gives ₹ \\(750\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper sells a ceiling fan for ₹ \\(2\\,240\\), which is a profit of \\(40\\%\\) on the cost price. What did the fan cost him?",
    "options": [
      {
        "text": "₹ \\(1\\,600\\)",
        "correct": true,
        "feedback": "Correct. A profit of \\(40\\%\\) makes the selling price \\(140\\%\\) of the cost, so cost × \\(1.4\\) = ₹ \\(2\\,240\\) and the cost is ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\). Check: \\(40\\%\\) of ₹ \\(1\\,600\\) = ₹ \\(640\\) and ₹ \\(1\\,600\\) + ₹ \\(640\\) = ₹ \\(2\\,240\\)."
      },
      {
        "text": "₹ \\(896\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(896\\). Found \\(40\\%\\) of the selling price and stopped there: \\(40\\%\\) of ₹ \\(2\\,240\\) = ₹ \\(896\\). That is not the cost. The selling price is \\(140\\%\\) of the cost, so the cost is ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\).",
        "misconceptionId": "G8-PERCENT:d20-B"
      },
      {
        "text": "₹ \\(1\\,344\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,344\\). Took \\(40\\%\\) of the selling price off the selling price: \\(40\\%\\) of ₹ \\(2\\,240\\) = ₹ \\(896\\), and ₹ \\(2\\,240\\) − ₹ \\(896\\) = ₹ \\(1\\,344\\). The \\(40\\%\\) is a part of the cost, so the selling price is \\(140\\%\\) of the cost and the cost is ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\).",
        "misconceptionId": "G8-PERCENT:d20-C"
      },
      {
        "text": "₹ \\(3\\,136\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,136\\). Added \\(40\\%\\) of the selling price to the selling price: ₹ \\(2\\,240\\) + ₹ \\(896\\) = ₹ \\(3\\,136\\). A profit means the cost is lower than the selling price, and ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\).",
        "misconceptionId": "G8-PERCENT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding a cost price from a selling price and a profit percent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d20-B",
        "description": "Chose ₹ \\(896\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(40\\%\\) of the selling price and stopped there: \\(40\\%\\) of ₹ \\(2\\,240\\) = ₹ \\(896\\).",
        "remediation": "That is not the cost. The selling price is \\(140\\%\\) of the cost, so the cost is ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-C",
        "description": "Chose ₹ \\(1\\,344\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(40\\%\\) of the selling price off the selling price: \\(40\\%\\) of ₹ \\(2\\,240\\) = ₹ \\(896\\), and ₹ \\(2\\,240\\) − ₹ \\(896\\) = ₹ \\(1\\,344\\).",
        "remediation": "The \\(40\\%\\) is a part of the cost, so the selling price is \\(140\\%\\) of the cost and the cost is ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-D",
        "description": "Chose ₹ \\(3\\,136\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(40\\%\\) of the selling price to the selling price: ₹ \\(2\\,240\\) + ₹ \\(896\\) = ₹ \\(3\\,136\\).",
        "remediation": "A profit means the cost is lower than the selling price, and ₹ \\(2\\,240 ÷ 1.4\\) = ₹ \\(1\\,600\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A bill for packed tea is ₹ \\(1\\,760\\) before tax and carries \\(5\\%\\) GST, split equally into CGST and SGST. What is the CGST?",
    "options": [
      {
        "text": "₹ \\(22\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(22\\). Halved the CGST a second time, ₹ \\(44 ÷ 2\\) = ₹ \\(22\\), as if CGST were half of one half. CGST is half of the whole GST: ₹ \\(88 ÷ 2\\) = ₹ \\(44\\).",
        "misconceptionId": "G8-HALFDOUBLE:d21-A"
      },
      {
        "text": "₹ \\(88\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(88\\). Worked out the whole GST, \\(5\\%\\) of ₹ \\(1\\,760\\) = ₹ \\(88\\), and gave it as the CGST. The GST is split equally, so the CGST is ₹ \\(88 ÷ 2\\) = ₹ \\(44\\).",
        "misconceptionId": "G8-PERCENT:d21-B"
      },
      {
        "text": "₹ \\(44\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) of ₹ \\(1\\,760\\) = ₹ \\(88\\) is the GST, and the CGST is half of it, ₹ \\(88 ÷ 2\\) = ₹ \\(44\\)."
      },
      {
        "text": "₹ \\(176\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(176\\). Doubled the GST, ₹ \\(88 × 2\\) = ₹ \\(176\\), as if CGST and SGST were each added on top of it. They share the GST between them: ₹ \\(88 ÷ 2\\) = ₹ \\(44\\).",
        "misconceptionId": "G8-HALFDOUBLE:d21-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers finding a percentage of an amount; CGST and SGST are extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers them.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-HALFDOUBLE:d21-A",
        "description": "Chose ₹ \\(22\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the CGST a second time, ₹ \\(44 ÷ 2\\) = ₹ \\(22\\), as if CGST were half of one half.",
        "remediation": "CGST is half of the whole GST: ₹ \\(88 ÷ 2\\) = ₹ \\(44\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d21-B",
        "description": "Chose ₹ \\(88\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the whole GST, \\(5\\%\\) of ₹ \\(1\\,760\\) = ₹ \\(88\\), and gave it as the CGST.",
        "remediation": "The GST is split equally, so the CGST is ₹ \\(88 ÷ 2\\) = ₹ \\(44\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:d21-D",
        "description": "Chose ₹ \\(176\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the GST, ₹ \\(88 × 2\\) = ₹ \\(176\\), as if CGST and SGST were each added on top of it.",
        "remediation": "They share the GST between them: ₹ \\(88 ÷ 2\\) = ₹ \\(44\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "What is the compound ratio of \\(2 : 3\\) and the inverse of \\(7 : 4\\)? Give the answer in lowest terms.",
    "options": [
      {
        "text": "\\(7 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 6\\). Skipped the turning over and took \\(7 : 4\\) exactly as printed, so \\(2 × 7 = 14\\) and \\(3 × 4 = 12\\), which reduce to \\(7 : 6\\). The word inverse means the terms swap first, giving \\(4 : 7\\).",
        "misconceptionId": "G8-MULTISTEP:d22-A"
      },
      {
        "text": "\\(21 : 8\\)",
        "correct": false,
        "feedback": "Chose \\(21 : 8\\). Turned the first ratio over to \\(3 : 2\\) instead of \\(7 : 4\\), then multiplied \\(3 × 7 = 21\\) and \\(2 × 4 = 8\\). Only the ratio named as the inverse is turned over.",
        "misconceptionId": "G8-RATIO:d22-B"
      },
      {
        "text": "\\(3 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\). Turned \\(7 : 4\\) over to \\(4 : 7\\) correctly but then added the terms, \\(2 + 4 = 6\\) and \\(3 + 7 = 10\\), and reduced \\(6 : 10\\) to \\(3 : 5\\). A compound ratio multiplies its terms.",
        "misconceptionId": "G8-RATIOPARTS:d22-C"
      },
      {
        "text": "\\(8 : 21\\)",
        "correct": true,
        "feedback": "Correct. The inverse of \\(7 : 4\\) is \\(4 : 7\\), so \\(2 × 4 = 8\\) and \\(3 × 7 = 21\\) give the compound ratio \\(8 : 21\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the inverse ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-MULTISTEP:d22-A",
        "description": "Chose \\(7 : 6\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Skipped the turning over and took \\(7 : 4\\) exactly as printed, so \\(2 × 7 = 14\\) and \\(3 × 4 = 12\\), which reduce to \\(7 : 6\\).",
        "remediation": "The word inverse means the terms swap first, giving \\(4 : 7\\)."
      },
      {
        "misconceptionId": "G8-RATIO:d22-B",
        "description": "Chose \\(21 : 8\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Turned the first ratio over to \\(3 : 2\\) instead of \\(7 : 4\\), then multiplied \\(3 × 7 = 21\\) and \\(2 × 4 = 8\\).",
        "remediation": "Only the ratio named as the inverse is turned over."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d22-C",
        "description": "Chose \\(3 : 5\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Turned \\(7 : 4\\) over to \\(4 : 7\\) correctly but then added the terms, \\(2 + 4 = 6\\) and \\(3 + 7 = 10\\), and reduced \\(6 : 10\\) to \\(3 : 5\\).",
        "remediation": "A compound ratio multiplies its terms."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Kavya buys a laptop for ₹ \\(32\\,000\\). Its value falls by \\(5\\%\\) in the first year. What is it worth after that year?",
    "options": [
      {
        "text": "₹ \\(30\\,400\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(1\\,600\\), so the value is ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\); the same result comes from ₹ \\(32\\,000 × 0.95\\) = ₹ \\(30\\,400\\)."
      },
      {
        "text": "₹ \\(33\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(33\\,600\\). Added the \\(5\\%\\) instead of taking it off, treating the fall as growth. Indeed ₹ \\(32\\,000\\) + ₹ \\(1\\,600\\) = ₹ \\(33\\,600\\), but a fall subtracts: ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\).",
        "misconceptionId": "G8-PERCENT:d23-B"
      },
      {
        "text": "₹ \\(31\\,995\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(31\\,995\\). Took away the number \\(5\\) from ₹ \\(32\\,000\\), as if \\(5\\%\\) meant ₹ \\(5\\). Since ₹ \\(32\\,000\\) − ₹ \\(5\\) = ₹ \\(31\\,995\\), that takes off almost nothing; \\(5\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(1\\,600\\), so ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\).",
        "misconceptionId": "G8-PERCENT:d23-C"
      },
      {
        "text": "₹ \\(1\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,600\\). Found \\(5\\%\\) of ₹ \\(32\\,000\\) and stopped, which is the fall in value and not the new value. Since ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\), the laptop is worth ₹ \\(30\\,400\\).",
        "misconceptionId": "G8-PERCENT:d23-D"
      }
    ],
    "backward": "Stage 8 8Nf.05, decreasing an amount by a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d23-B",
        "description": "Chose ₹ \\(33\\,600\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the \\(5\\%\\) instead of taking it off, treating the fall as growth.",
        "remediation": "Indeed ₹ \\(32\\,000\\) + ₹ \\(1\\,600\\) = ₹ \\(33\\,600\\), but a fall subtracts: ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d23-C",
        "description": "Chose ₹ \\(31\\,995\\)",
        "rootCause": "Percentage Read as a Plain Number — Took away the number \\(5\\) from ₹ \\(32\\,000\\), as if \\(5\\%\\) meant ₹ \\(5\\).",
        "remediation": "Since ₹ \\(32\\,000\\) − ₹ \\(5\\) = ₹ \\(31\\,995\\), that takes off almost nothing; \\(5\\%\\) of ₹ \\(32\\,000\\) = ₹ \\(1\\,600\\), so ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d23-D",
        "description": "Chose ₹ \\(1\\,600\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(5\\%\\) of ₹ \\(32\\,000\\) and stopped, which is the fall in value and not the new value.",
        "remediation": "Since ₹ \\(32\\,000\\) − ₹ \\(1\\,600\\) = ₹ \\(30\\,400\\), the laptop is worth ₹ \\(30\\,400\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Class A had \\(12\\) passes from \\(30\\) students. Class B has \\(35\\) students, and both classes together pass at the same percent as A. How many in B passed?",
    "options": [
      {
        "text": "\\(12\\) students",
        "correct": false,
        "feedback": "Chose \\(12\\) students. Copied the number who passed in A, reading \"the same percent\" as the same count, but the same percent of a larger class is a different count: \\(40\\%\\) of \\(35 = 14\\).",
        "misconceptionId": "G8-PERCENT:d24-A"
      },
      {
        "text": "\\(14\\) students",
        "correct": true,
        "feedback": "Correct. In A, \\(12 ÷ 30 = 0.4\\), which is \\(40\\%\\). For both classes together to pass at \\(40\\%\\), B must also pass at \\(40\\%\\), and \\(40\\%\\) of \\(35 = 14\\), so \\(14\\) students."
      },
      {
        "text": "\\(21\\) students",
        "correct": false,
        "feedback": "Chose \\(21\\) students. Found that \\(40\\%\\) of \\(35 = 14\\) passed, and then gave the \\(35 − 14 = 21\\) who did not pass, but the question asks how many passed.",
        "misconceptionId": "G8-PERCENT:d24-C"
      },
      {
        "text": "\\(23\\) students",
        "correct": false,
        "feedback": "Chose \\(23\\) students. Subtracted the passes in A from the size of B, \\(35 − 12 = 23\\), which mixes two different groups. The percent that passed in A is \\(40\\%\\), and \\(40\\%\\) of \\(35 = 14\\).",
        "misconceptionId": "G8-PERCENT:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers an equal overall percent from unequal parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d24-A",
        "description": "Chose \\(12\\) students",
        "rootCause": "Percentage Read as a Plain Number — Copied the number who passed in A, reading \"the same percent\" as the same count, but the same percent of a larger class is a different count: \\(40\\%\\) of \\(35 = 14\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d24-C",
        "description": "Chose \\(21\\) students",
        "rootCause": "Percentage Read as a Plain Number — Found that \\(40\\%\\) of \\(35 = 14\\) passed, and then gave the \\(35 − 14 = 21\\) who did not pass, but the question asks how many passed.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d24-D",
        "description": "Chose \\(23\\) students",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the passes in A from the size of B, \\(35 − 12 = 23\\), which mixes two different groups.",
        "remediation": "The percent that passed in A is \\(40\\%\\), and \\(40\\%\\) of \\(35 = 14\\)."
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
    "question": "A supplier multiplies every old price by \\(1.06\\) to get the new price. By what percent has each price risen?",
    "options": [
      {
        "text": "\\(94\\%\\)",
        "correct": false,
        "feedback": "Chose \\(94\\%\\). Worked out \\(100\\% − 6\\%\\), as if the multiplier were for a fall, but \\(1.06\\) is more than \\(1\\) and so the prices go up. The extra \\(0.06\\) of the old price is \\(6\\%\\), so the rise is \\(6\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-A"
      },
      {
        "text": "\\(106\\%\\)",
        "correct": false,
        "feedback": "Chose \\(106\\%\\). Wrote the multiplier \\(1.06\\) as a percent and stopped, which is the new price as a percent of the old price. The rise is the part above \\(100\\%\\), so \\(106\\% − 100\\% = 6\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-B"
      },
      {
        "text": "\\(1.06\\%\\)",
        "correct": false,
        "feedback": "Chose \\(1.06\\%\\). Put a percent sign after \\(1.06\\) without changing the number. A multiplier becomes a percent by \\(1.06 × 100 = 106\\), which is \\(106\\%\\) of the old price, so the rise is \\(6\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-C"
      },
      {
        "text": "\\(6\\%\\)",
        "correct": true,
        "feedback": "Correct. The multiplier \\(1.06\\) is \\(1 + 0.06\\), and \\(0.06\\) is \\(6\\%\\), so each price has risen by \\(6\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the multiplier of a percentage change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r1-A",
        "description": "Chose \\(94\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out \\(100\\% − 6\\%\\), as if the multiplier were for a fall, but \\(1.06\\) is more than \\(1\\) and so the prices go up.",
        "remediation": "The extra \\(0.06\\) of the old price is \\(6\\%\\), so the rise is \\(6\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r1-B",
        "description": "Chose \\(106\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the multiplier \\(1.06\\) as a percent and stopped, which is the new price as a percent of the old price.",
        "remediation": "The rise is the part above \\(100\\%\\), so \\(106\\% − 100\\% = 6\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r1-C",
        "description": "Chose \\(1.06\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Put a percent sign after \\(1.06\\) without changing the number.",
        "remediation": "A multiplier becomes a percent by \\(1.06 × 100 = 106\\), which is \\(106\\%\\) of the old price, so the rise is \\(6\\%\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "Anil paid ₹ \\(180\\) for a rain jacket after the shop cut its price tag by ₹ \\(70\\). The cut is what percent of the original price tag?",
    "options": [
      {
        "text": "\\(72\\%\\)",
        "correct": false,
        "feedback": "Chose \\(72\\%\\). Compared the price paid with the original: ₹ \\(180\\) ÷ ₹ \\(250 = 0.72\\), which is the part still paid. The cut is the part taken off: ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), which is \\(28\\%\\).",
        "misconceptionId": "G8-COMPARE:r2-A"
      },
      {
        "text": "\\(28\\%\\)",
        "correct": true,
        "feedback": "Correct. The original tag was ₹ \\(180\\) + ₹ \\(70\\) = ₹ \\(250\\), and ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), so the cut is \\(28\\%\\)."
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Used the ₹ \\(70\\) itself as the percent, without comparing it with the original price. ₹ \\(70\\) out of ₹ \\(250\\) is ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), which is \\(28\\%\\).",
        "misconceptionId": "G8-PERCENT:r2-C"
      },
      {
        "text": "\\(0.28\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.28\\%\\). Divided the cut by the original price tag, ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), and then put a \\(\\%\\) sign straight after it. That leaves the fraction unconverted: \\(0.28\\) out of \\(1\\) is \\(28\\) out of \\(100\\), so the answer is \\(28\\%\\).",
        "misconceptionId": "G8-PERCENT:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a discount percent from the marked and the paid price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:r2-A",
        "description": "Chose \\(72\\%\\)",
        "rootCause": "Values Not Actually Compared — Compared the price paid with the original: ₹ \\(180\\) ÷ ₹ \\(250 = 0.72\\), which is the part still paid.",
        "remediation": "The cut is the part taken off: ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), which is \\(28\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r2-C",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the ₹ \\(70\\) itself as the percent, without comparing it with the original price.",
        "remediation": "₹ \\(70\\) out of ₹ \\(250\\) is ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), which is \\(28\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r2-D",
        "description": "Chose \\(0.28\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the cut by the original price tag, ₹ \\(70\\) ÷ ₹ \\(250 = 0.28\\), and then put a \\(\\%\\) sign straight after it.",
        "remediation": "That leaves the fraction unconverted: \\(0.28\\) out of \\(1\\) is \\(28\\) out of \\(100\\), so the answer is \\(28\\%\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A school's tea order costs ₹ \\(940\\) before tax. The supplier adds \\(5\\) paise of GST for every rupee of the price. How much GST is added, in rupees?",
    "options": [
      {
        "text": "₹ \\(47\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) paise on each rupee is \\(5\\) out of \\(100\\), which is \\(5\\%\\), so the GST is \\(5\\%\\) of ₹ \\(940\\) = ₹ \\(47\\)."
      },
      {
        "text": "₹ \\(94\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(94\\). Divided the price by \\(10\\), ₹ \\(940 ÷ 10\\) = ₹ \\(94\\), which is \\(10\\) paise on every rupee. The GST is \\(5\\) paise, half of that: ₹ \\(94 ÷ 2\\) = ₹ \\(47\\).",
        "misconceptionId": "G8-UNITCONV:r3-B"
      },
      {
        "text": "₹ \\(893\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(893\\). Took the GST off the price, ₹ \\(940\\) − ₹ \\(47\\) = ₹ \\(893\\), and gave that. The question asks for the GST itself: \\(5\\) paise on each of \\(940\\) rupees is \\(940 × 5 = 4\\,700\\) paise, which is ₹ \\(47\\).",
        "misconceptionId": "G8-WRONGQ:r3-C"
      },
      {
        "text": "₹ \\(4\\,700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,700\\). Multiplied the price by \\(5\\) and kept the rupees, ₹ \\(940 × 5\\) = ₹ \\(4\\,700\\), although the \\(5\\) is paise. In rupees that is ₹ \\(4\\,700 ÷ 100\\) = ₹ \\(47\\).",
        "misconceptionId": "G8-UNITCONV:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the amount of tax on a price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITCONV:r3-B",
        "description": "Chose ₹ \\(94\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided the price by \\(10\\), ₹ \\(940 ÷ 10\\) = ₹ \\(94\\), which is \\(10\\) paise on every rupee.",
        "remediation": "The GST is \\(5\\) paise, half of that: ₹ \\(94 ÷ 2\\) = ₹ \\(47\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:r3-C",
        "description": "Chose ₹ \\(893\\)",
        "rootCause": "Wrong Value Reported — Took the GST off the price, ₹ \\(940\\) − ₹ \\(47\\) = ₹ \\(893\\), and gave that.",
        "remediation": "The question asks for the GST itself: \\(5\\) paise on each of \\(940\\) rupees is \\(940 × 5 = 4\\,700\\) paise, which is ₹ \\(47\\)."
      },
      {
        "misconceptionId": "G8-UNITCONV:r3-D",
        "description": "Chose ₹ \\(4\\,700\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied the price by \\(5\\) and kept the rupees, ₹ \\(940 × 5\\) = ₹ \\(4\\,700\\), although the \\(5\\) is paise.",
        "remediation": "In rupees that is ₹ \\(4\\,700 ÷ 100\\) = ₹ \\(47\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Two ratios are \\(3 : 4\\) and \\(8\\) : ☐. Their compound ratio is \\(24 : 108\\). What number goes in the box?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Divided \\(108\\) by \\(3\\), the first ratio's first term, instead of by its second term \\(4\\), so \\(108 ÷ 3 = 36\\). The second terms multiply, so \\(4\\) times the missing number is \\(108\\).",
        "misconceptionId": "G8-RATIO:r4-A"
      },
      {
        "text": "\\(104\\)",
        "correct": false,
        "feedback": "Chose \\(104\\). Took the product \\(108\\) and removed \\(4\\) from it, \\(108 − 4 = 104\\), treating the link as a subtraction. The second terms of a compound ratio are multiplied, so the box is found by dividing: \\(108 ÷ 4 = 27\\).",
        "misconceptionId": "G8-RATIOLINK:r4-B"
      },
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 8 = 24\\) matches the first term, so the second terms give \\(4\\) times the missing number equal to \\(108\\), and \\(108 ÷ 4 = 27\\)."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). Copied the second term of the answer into the box, but the \\(108\\) includes the \\(4\\) from the first ratio. Removing that factor gives \\(108 ÷ 4 = 27\\).",
        "misconceptionId": "G8-RATIO:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing term of a compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:r4-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(108\\) by \\(3\\), the first ratio's first term, instead of by its second term \\(4\\), so \\(108 ÷ 3 = 36\\).",
        "remediation": "The second terms multiply, so \\(4\\) times the missing number is \\(108\\)."
      },
      {
        "misconceptionId": "G8-RATIOLINK:r4-B",
        "description": "Chose \\(104\\)",
        "rootCause": "Ratios Linked Without Matching the Middle Term (Ratio Chain) — Took the product \\(108\\) and removed \\(4\\) from it, \\(108 − 4 = 104\\), treating the link as a subtraction.",
        "remediation": "The second terms of a compound ratio are multiplied, so the box is found by dividing: \\(108 ÷ 4 = 27\\)."
      },
      {
        "misconceptionId": "G8-RATIO:r4-D",
        "description": "Chose \\(108\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Copied the second term of the answer into the box, but the \\(108\\) includes the \\(4\\) from the first ratio.",
        "remediation": "Removing that factor gives \\(108 ÷ 4 = 27\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A school fund of ₹ \\(6\\,250\\) earns \\(4\\%\\) interest a year, and each year's interest is added to the fund. What is the fund after \\(2\\) years?",
    "options": [
      {
        "text": "₹ \\(260\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(260\\). Found only the second year's interest, \\(4\\%\\) of ₹ \\(6\\,500\\) = ₹ \\(260\\), and gave that as the fund. The fund also holds the ₹ \\(6\\,500\\) from before, so ₹ \\(6\\,500\\) + ₹ \\(260\\) = ₹ \\(6\\,760\\).",
        "misconceptionId": "G8-PERCENT:r5-A"
      },
      {
        "text": "₹ \\(6\\,760\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(6\\,250 × 1.04\\) = ₹ \\(6\\,500\\) after year \\(1\\), and ₹ \\(6\\,500 × 1.04\\) = ₹ \\(6\\,760\\) after year \\(2\\)."
      },
      {
        "text": "₹ \\(6\\,750\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\,750\\). Added the first year's ₹ \\(250\\) twice, so the second year's interest was taken on the original ₹ \\(6\\,250\\). But it is earned on ₹ \\(6\\,500\\): \\(4\\%\\) of ₹ \\(6\\,500\\) = ₹ \\(260\\), so ₹ \\(6\\,500\\) + ₹ \\(260\\) = ₹ \\(6\\,760\\).",
        "misconceptionId": "G8-DOUBLE:r5-C"
      },
      {
        "text": "₹ \\(13\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\,000\\). Doubled the amount after one year instead of adding \\(4\\%\\) a second time. Indeed ₹ \\(6\\,250 × 1.04\\) = ₹ \\(6\\,500\\) and ₹ \\(6\\,500 × 2\\) = ₹ \\(13\\,000\\), but year \\(2\\) only adds \\(4\\%\\): ₹ \\(6\\,500 × 1.04\\) = ₹ \\(6\\,760\\).",
        "misconceptionId": "G8-PERCENT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the amount after \\(2\\) years of yearly compounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r5-A",
        "description": "Chose ₹ \\(260\\)",
        "rootCause": "Percentage Read as a Plain Number — Found only the second year's interest, \\(4\\%\\) of ₹ \\(6\\,500\\) = ₹ \\(260\\), and gave that as the fund.",
        "remediation": "The fund also holds the ₹ \\(6\\,500\\) from before, so ₹ \\(6\\,500\\) + ₹ \\(260\\) = ₹ \\(6\\,760\\)."
      },
      {
        "misconceptionId": "G8-DOUBLE:r5-C",
        "description": "Chose ₹ \\(6\\,750\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the first year's ₹ \\(250\\) twice, so the second year's interest was taken on the original ₹ \\(6\\,250\\).",
        "remediation": "But it is earned on ₹ \\(6\\,500\\): \\(4\\%\\) of ₹ \\(6\\,500\\) = ₹ \\(260\\), so ₹ \\(6\\,500\\) + ₹ \\(260\\) = ₹ \\(6\\,760\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r5-D",
        "description": "Chose ₹ \\(13\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Doubled the amount after one year instead of adding \\(4\\%\\) a second time.",
        "remediation": "Indeed ₹ \\(6\\,250 × 1.04\\) = ₹ \\(6\\,500\\) and ₹ \\(6\\,500 × 2\\) = ₹ \\(13\\,000\\), but year \\(2\\) only adds \\(4\\%\\): ₹ \\(6\\,500 × 1.04\\) = ₹ \\(6\\,760\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "A bag marked ₹ \\(523.40\\) is sold at a \\(20\\%\\) discount. Which of these is closest to the price paid?",
    "options": [
      {
        "text": "₹ \\(104\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(104\\). Found the discount, \\(20\\%\\) of ₹ \\(520\\) = ₹ \\(104\\), and gave it as the price paid. The price paid is what is left: ₹ \\(520\\) − ₹ \\(104\\) = ₹ \\(416\\).",
        "misconceptionId": "G8-PERCENT:r6-A"
      },
      {
        "text": "₹ \\(468\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(468\\). Took off only \\(10\\%\\) of ₹ \\(520\\) = ₹ \\(52\\), so ₹ \\(520\\) − ₹ \\(52\\) = ₹ \\(468\\), and forgot that the discount is \\(20\\%\\), which is twice that. Taking off ₹ \\(104\\) leaves ₹ \\(416\\).",
        "misconceptionId": "G8-PERCENT:r6-B"
      },
      {
        "text": "₹ \\(624\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(624\\). Added the discount instead of taking it away, ₹ \\(520\\) + ₹ \\(104\\) = ₹ \\(624\\), as if the price had gone up. A discount lowers the price: ₹ \\(520\\) − ₹ \\(104\\) = ₹ \\(416\\).",
        "misconceptionId": "G8-OPSWAP:r6-C"
      },
      {
        "text": "₹ \\(416\\)",
        "correct": true,
        "feedback": "Correct. Round ₹ \\(523.40\\) to ₹ \\(520\\). Then \\(10\\%\\) of ₹ \\(520\\) = ₹ \\(52\\) and \\(20\\%\\) of ₹ \\(520\\) = ₹ \\(104\\), so the price paid is about ₹ \\(520\\) − ₹ \\(104\\) = ₹ \\(416\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a percentage of an amount by rounding first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r6-A",
        "description": "Chose ₹ \\(104\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the discount, \\(20\\%\\) of ₹ \\(520\\) = ₹ \\(104\\), and gave it as the price paid.",
        "remediation": "The price paid is what is left: ₹ \\(520\\) − ₹ \\(104\\) = ₹ \\(416\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r6-B",
        "description": "Chose ₹ \\(468\\)",
        "rootCause": "Percentage Read as a Plain Number — Took off only \\(10\\%\\) of ₹ \\(520\\) = ₹ \\(52\\), so ₹ \\(520\\) − ₹ \\(52\\) = ₹ \\(468\\), and forgot that the discount is \\(20\\%\\), which is twice that.",
        "remediation": "Taking off ₹ \\(104\\) leaves ₹ \\(416\\)."
      },
      {
        "misconceptionId": "G8-OPSWAP:r6-C",
        "description": "Chose ₹ \\(624\\)",
        "rootCause": "Wrong Operation Substituted — Added the discount instead of taking it away, ₹ \\(520\\) + ₹ \\(104\\) = ₹ \\(624\\), as if the price had gone up.",
        "remediation": "A discount lowers the price: ₹ \\(520\\) − ₹ \\(104\\) = ₹ \\(416\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "question": "The number of pupils in a hostel fell by \\(25\\%\\) and is now \\(4\\,500\\). How many pupils were there before the fall?",
    "options": [
      {
        "text": "\\(3\\,600\\)",
        "correct": false,
        "feedback": "Chose \\(3\\,600\\). Divided \\(4\\,500\\) by \\(1.25\\), which is the multiplier for a rise, but the number fell. A fall of \\(25\\%\\) leaves \\(75\\%\\) of the old number, so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\).",
        "misconceptionId": "G8-PCTCHANGE:r7-A"
      },
      {
        "text": "\\(5\\,625\\)",
        "correct": false,
        "feedback": "Chose \\(5\\,625\\). Multiplied \\(4\\,500\\) by \\(1.25\\), as if \\(4\\,500\\) were the old number and it had risen by \\(25\\%\\). The \\(4\\,500\\) is what is left after the fall, so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\).",
        "misconceptionId": "G8-PERCENT:r7-B"
      },
      {
        "text": "\\(6\\,000\\)",
        "correct": true,
        "feedback": "Correct. After a fall of \\(25\\%\\) the number is \\(75\\%\\) of the old number, so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\). Check: \\(6\\,000 × 0.75 = 4\\,500\\)."
      },
      {
        "text": "\\(18\\,000\\)",
        "correct": false,
        "feedback": "Chose \\(18\\,000\\). Divided \\(4\\,500\\) by \\(0.25\\), using the \\(25\\%\\) itself as the multiplier. The pupils left are \\(75\\%\\) of the old number, not \\(25\\%\\), so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\).",
        "misconceptionId": "G8-PERCENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the original value after a percentage rise.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PCTCHANGE:r7-A",
        "description": "Chose \\(3\\,600\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided \\(4\\,500\\) by \\(1.25\\), which is the multiplier for a rise, but the number fell.",
        "remediation": "A fall of \\(25\\%\\) leaves \\(75\\%\\) of the old number, so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-B",
        "description": "Chose \\(5\\,625\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(4\\,500\\) by \\(1.25\\), as if \\(4\\,500\\) were the old number and it had risen by \\(25\\%\\).",
        "remediation": "The \\(4\\,500\\) is what is left after the fall, so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-D",
        "description": "Chose \\(18\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(4\\,500\\) by \\(0.25\\), using the \\(25\\%\\) itself as the multiplier.",
        "remediation": "The pupils left are \\(75\\%\\) of the old number, not \\(25\\%\\), so the old number is \\(4\\,500 ÷ 0.75 = 6\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A trader sold a table lamp at a loss of \\(20\\%\\) on its cost price and received ₹ \\(1\\,040\\). How much had the lamp cost him?",
    "options": [
      {
        "text": "₹ \\(1\\,300\\)",
        "correct": true,
        "feedback": "Correct. A loss of \\(20\\%\\) leaves \\(80\\%\\) of the cost, so cost × \\(0.8\\) = ₹ \\(1\\,040\\) and the cost is ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\)."
      },
      {
        "text": "₹ \\(1\\,248\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,248\\). Added \\(20\\%\\) of the selling price to the selling price: \\(20\\%\\) of ₹ \\(1\\,040\\) = ₹ \\(208\\), and ₹ \\(1\\,040\\) + ₹ \\(208\\) = ₹ \\(1\\,248\\). The \\(20\\%\\) belongs to the cost, and ₹ \\(1\\,040\\) is \\(80\\%\\) of the cost: ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\).",
        "misconceptionId": "G8-PERCENT:r8-B"
      },
      {
        "text": "₹ \\(1\\,040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,040\\). Took the selling price as the cost price, so the loss was never undone. A loss means the cost was higher than the selling price: ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\).",
        "misconceptionId": "G8-INCOMPLETE:r8-C"
      },
      {
        "text": "₹ \\(1\\,060\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,060\\). Added \\(20\\) rupees to the selling price, reading \\(20\\%\\) as \\(20\\) rupees. A loss of \\(20\\%\\) of the cost leaves \\(80\\%\\) of the cost, so ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\).",
        "misconceptionId": "G8-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a cost price from a selling price and a percent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r8-B",
        "description": "Chose ₹ \\(1\\,248\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\%\\) of the selling price to the selling price: \\(20\\%\\) of ₹ \\(1\\,040\\) = ₹ \\(208\\), and ₹ \\(1\\,040\\) + ₹ \\(208\\) = ₹ \\(1\\,248\\).",
        "remediation": "The \\(20\\%\\) belongs to the cost, and ₹ \\(1\\,040\\) is \\(80\\%\\) of the cost: ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r8-C",
        "description": "Chose ₹ \\(1\\,040\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the selling price as the cost price, so the loss was never undone.",
        "remediation": "A loss means the cost was higher than the selling price: ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-D",
        "description": "Chose ₹ \\(1\\,060\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\) rupees to the selling price, reading \\(20\\%\\) as \\(20\\) rupees.",
        "remediation": "A loss of \\(20\\%\\) of the cost leaves \\(80\\%\\) of the cost, so ₹ \\(1\\,040 ÷ 0.8\\) = ₹ \\(1\\,300\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A bill with \\(5\\%\\) GST shows an SGST of ₹ \\(65\\), and the GST is split equally between CGST and SGST. What was the price before GST?",
    "options": [
      {
        "text": "₹ \\(1\\,300\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,300\\). Took the SGST as the whole GST and divided by the rate, ₹ \\(65 ÷ 0.05\\) = ₹ \\(1\\,300\\). The SGST is only half of the GST: ₹ \\(65 × 2\\) = ₹ \\(130\\), and ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\).",
        "misconceptionId": "G8-UNITARY:r9-A"
      },
      {
        "text": "₹ \\(5\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,200\\). Doubled the GST to ₹ \\(130\\) and then divided by half the rate, ₹ \\(130 ÷ 0.025\\) = ₹ \\(5\\,200\\). The \\(5\\%\\) is the rate for the whole GST, so ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\).",
        "misconceptionId": "G8-HALFDOUBLE:r9-B"
      },
      {
        "text": "₹ \\(2\\,600\\)",
        "correct": true,
        "feedback": "Correct. The GST is twice the SGST, ₹ \\(65 × 2\\) = ₹ \\(130\\), and it is \\(5\\%\\) of the price, so the price is ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\)."
      },
      {
        "text": "₹ \\(130\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(130\\). Found the whole GST, ₹ \\(65 × 2\\) = ₹ \\(130\\), and stopped there. That is the tax, not the price; the price is ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\).",
        "misconceptionId": "G8-MULTISTEP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for CGST and SGST as halves of the GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-UNITARY:r9-A",
        "description": "Chose ₹ \\(1\\,300\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Took the SGST as the whole GST and divided by the rate, ₹ \\(65 ÷ 0.05\\) = ₹ \\(1\\,300\\).",
        "remediation": "The SGST is only half of the GST: ₹ \\(65 × 2\\) = ₹ \\(130\\), and ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:r9-B",
        "description": "Chose ₹ \\(5\\,200\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the GST to ₹ \\(130\\) and then divided by half the rate, ₹ \\(130 ÷ 0.025\\) = ₹ \\(5\\,200\\).",
        "remediation": "The \\(5\\%\\) is the rate for the whole GST, so ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\)."
      },
      {
        "misconceptionId": "G8-MULTISTEP:r9-D",
        "description": "Chose ₹ \\(130\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Found the whole GST, ₹ \\(65 × 2\\) = ₹ \\(130\\), and stopped there.",
        "remediation": "That is the tax, not the price; the price is ₹ \\(130 ÷ 0.05\\) = ₹ \\(2\\,600\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "The ratio of apples to mangoes is \\(5 : 7\\) and of guavas to mangoes is \\(3 : 4\\). What is the ratio of apples to guavas, in lowest terms?",
    "options": [
      {
        "text": "\\(15 : 28\\)",
        "correct": false,
        "feedback": "Chose \\(15 : 28\\). Multiplied \\(5 : 7\\) by \\(3 : 4\\) as they stand, \\(5 × 3 = 15\\) and \\(7 × 4 = 28\\), without turning the guava ratio over. Mangoes are the shared term, so \\(3 : 4\\) must be turned to \\(4 : 3\\) first.",
        "misconceptionId": "G8-RATIO:r10-A"
      },
      {
        "text": "\\(20 : 21\\)",
        "correct": true,
        "feedback": "Correct. The ratio of mangoes to guavas is the inverse of \\(3 : 4\\), which is \\(4 : 3\\), so \\(5 × 4 = 20\\) and \\(7 × 3 = 21\\) give \\(20 : 21\\)."
      },
      {
        "text": "\\(5 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 3\\). Compared the first terms only, \\(5\\) for apples and \\(3\\) for guavas, and ignored the mangoes that link the ratios. The mango terms \\(7\\) and \\(4\\) differ, so \\(5 : 3\\) cannot be right.",
        "misconceptionId": "G8-RATIO:r10-C"
      },
      {
        "text": "\\(7 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 4\\). Compared the two mango terms \\(7\\) and \\(4\\), which gives the ratio of the mangoes in the two ratios, not the ratio of apples to guavas.",
        "misconceptionId": "G8-RATIO:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for compounding a ratio with an inverse ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:r10-A",
        "description": "Chose \\(15 : 28\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(5 : 7\\) by \\(3 : 4\\) as they stand, \\(5 × 3 = 15\\) and \\(7 × 4 = 28\\), without turning the guava ratio over.",
        "remediation": "Mangoes are the shared term, so \\(3 : 4\\) must be turned to \\(4 : 3\\) first."
      },
      {
        "misconceptionId": "G8-RATIO:r10-C",
        "description": "Chose \\(5 : 3\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Compared the first terms only, \\(5\\) for apples and \\(3\\) for guavas, and ignored the mangoes that link the ratios.",
        "remediation": "The mango terms \\(7\\) and \\(4\\) differ, so \\(5 : 3\\) cannot be right."
      },
      {
        "misconceptionId": "G8-RATIO:r10-D",
        "description": "Chose \\(7 : 4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Compared the two mango terms \\(7\\) and \\(4\\), which gives the ratio of the mangoes in the two ratios, not the ratio of apples to guavas.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A pump bought for ₹ \\(14\\,000\\) is worth \\(8\\%\\) less one year later. What is it worth after that year?",
    "options": [
      {
        "text": "₹ \\(1\\,288\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,288\\). Used the multiplier \\(0.092\\) for the \\(92\\%\\) that is kept, a tenth of the right size: ₹ \\(14\\,000 × 0.092\\) = ₹ \\(1\\,288\\). The multiplier is \\(0.92\\), so ₹ \\(14\\,000 × 0.92\\) = ₹ \\(12\\,880\\).",
        "misconceptionId": "G8-PERCENT:r11-A"
      },
      {
        "text": "₹ \\(13\\,908\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\,908\\). Turned the \\(8\\%\\) less into \\(92\\) and took that number away, ₹ \\(14\\,000\\) − ₹ \\(92\\) = ₹ \\(13\\,908\\). The \\(92\\) stands for \\(92\\%\\), not ₹ \\(92\\); \\(8\\%\\) of ₹ \\(14\\,000\\) = ₹ \\(1\\,120\\), so ₹ \\(14\\,000\\) − ₹ \\(1\\,120\\) = ₹ \\(12\\,880\\).",
        "misconceptionId": "G8-PERCENT:r11-B"
      },
      {
        "text": "₹ \\(1\\,120\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,120\\). Found \\(8\\%\\) of ₹ \\(14\\,000\\) and stopped, which is the fall in value and not the new value. Since ₹ \\(14\\,000\\) − ₹ \\(1\\,120\\) = ₹ \\(12\\,880\\), the pump is worth ₹ \\(12\\,880\\).",
        "misconceptionId": "G8-PERCENT:r11-C"
      },
      {
        "text": "₹ \\(12\\,880\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\%\\) of ₹ \\(14\\,000\\) = ₹ \\(1\\,120\\), so the value is ₹ \\(14\\,000\\) − ₹ \\(1\\,120\\) = ₹ \\(12\\,880\\); the same result comes from ₹ \\(14\\,000 × 0.92\\) = ₹ \\(12\\,880\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the value after a fall of some percent in one year.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r11-A",
        "description": "Chose ₹ \\(1\\,288\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the multiplier \\(0.092\\) for the \\(92\\%\\) that is kept, a tenth of the right size: ₹ \\(14\\,000 × 0.092\\) = ₹ \\(1\\,288\\).",
        "remediation": "The multiplier is \\(0.92\\), so ₹ \\(14\\,000 × 0.92\\) = ₹ \\(12\\,880\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-B",
        "description": "Chose ₹ \\(13\\,908\\)",
        "rootCause": "Percentage Read as a Plain Number — Turned the \\(8\\%\\) less into \\(92\\) and took that number away, ₹ \\(14\\,000\\) − ₹ \\(92\\) = ₹ \\(13\\,908\\).",
        "remediation": "The \\(92\\) stands for \\(92\\%\\), not ₹ \\(92\\); \\(8\\%\\) of ₹ \\(14\\,000\\) = ₹ \\(1\\,120\\), so ₹ \\(14\\,000\\) − ₹ \\(1\\,120\\) = ₹ \\(12\\,880\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r11-C",
        "description": "Chose ₹ \\(1\\,120\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(8\\%\\) of ₹ \\(14\\,000\\) and stopped, which is the fall in value and not the new value.",
        "remediation": "Since ₹ \\(14\\,000\\) − ₹ \\(1\\,120\\) = ₹ \\(12\\,880\\), the pump is worth ₹ \\(12\\,880\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "question": "Lot A is \\(40\\) kilograms, with \\(6\\) spoilt. Lot B is \\(60\\) kilograms, and both lots together are spoilt at A's percent. How many kilograms of B are spoilt?",
    "options": [
      {
        "text": "\\(9\\) kilograms",
        "correct": true,
        "feedback": "Correct. In A, \\(6 ÷ 40 = 0.15\\), which is \\(15\\%\\) spoilt. For both lots together to be spoilt at \\(15\\%\\), B must also be spoilt at \\(15\\%\\), and \\(15\\%\\) of \\(60 = 9\\), so \\(9\\) kilograms."
      },
      {
        "text": "\\(24\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(24\\) kilograms. Used A's weight as the percent, \\(40\\%\\) of \\(60 = 24\\), instead of the percent that is spoilt. In A, \\(6 ÷ 40 = 0.15\\), which is \\(15\\%\\), and \\(15\\%\\) of \\(60 = 9\\).",
        "misconceptionId": "G8-PERCENT:r12-B"
      },
      {
        "text": "\\(6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6\\) kilograms. Copied the spoilt kilograms of A, reading \"the same percent\" as the same weight. The same percent of a heavier lot is a different weight: \\(15\\%\\) of \\(60 = 9\\).",
        "misconceptionId": "G8-PERCENT:r12-C"
      },
      {
        "text": "\\(15\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(15\\) kilograms. Gave the percent, \\(15\\), as the number of kilograms. The percent is only the rate: \\(15\\%\\) of \\(60 = 9\\) kilograms.",
        "misconceptionId": "G8-PERCENT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for an equal overall percent from unequal parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r12-B",
        "description": "Chose \\(24\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Used A's weight as the percent, \\(40\\%\\) of \\(60 = 24\\), instead of the percent that is spoilt.",
        "remediation": "In A, \\(6 ÷ 40 = 0.15\\), which is \\(15\\%\\), and \\(15\\%\\) of \\(60 = 9\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r12-C",
        "description": "Chose \\(6\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Copied the spoilt kilograms of A, reading \"the same percent\" as the same weight.",
        "remediation": "The same percent of a heavier lot is a different weight: \\(15\\%\\) of \\(60 = 9\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r12-D",
        "description": "Chose \\(15\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Gave the percent, \\(15\\), as the number of kilograms.",
        "remediation": "The percent is only the rate: \\(15\\%\\) of \\(60 = 9\\) kilograms."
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
  title: "Commercial Arithmetic — Core Fluency",
  subtitle: "Grade 8 · Level 1 · Core Fluency",
  description: "Percentage change and chains, discount, profit and loss with overheads, tax and GST bills, compound ratio and partnership, simple and compound interest, growth and depreciation, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: percentage change and successive changes, discount, profit and loss, tax and GST on a bill, compound ratio and sharing a profit between partners, simple and compound interest with growth and depreciation, and problems that mix these. Write your working on paper before you choose. ₹ means rupees. A percentage such as 15% means 15 out of every 100. A multiplier such as 1.05 stands for an increase of 5%. A ratio is written like 3 : 4. A ☐ in a question is an empty box for the number that fits. Numbers of four digits or more have commas, for example ₹ 10,200. Every answer is exact: nothing is rounded. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
