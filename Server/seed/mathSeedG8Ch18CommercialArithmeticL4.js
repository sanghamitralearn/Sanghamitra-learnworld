// Commercial Arithmetic — Grade 8, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-percentages-commercial-maths-level-4.json (v4 text bank) by seed/tools/convertG8Json.js.
// Run with: node seed/mathSeedG8Ch18CommercialArithmeticL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-8";
const GRADE_LABEL = "Grade 8";
const CHAPTER_SLUG = "ch-18-commercial-arithmetic";
const CHAPTER_NAME = "Commercial Arithmetic";
const LEVEL = 4;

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
    "tier": "H",
    "question": "The number of visitors to a museum rose by \\(40\\%\\) in one year and fell by \\(5\\%\\) in the next year. By what percent are visitors now above the number two years ago?",
    "options": [
      {
        "text": "\\(33\\%\\)",
        "correct": true,
        "feedback": "Correct. Take the number two years ago as \\(1\\). After the rise it is \\(1 × 1.4 = 1.4\\), and after the fall it is \\(1.4 × 0.95 = 1.33\\). Visitors are \\(33\\%\\) above the start."
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Subtracted the percents, \\(40\\% − 5\\% = 35\\%\\). The fall of \\(5\\%\\) is taken of the larger number after the rise, so it removes more than \\(5\\%\\) of the start. The multipliers give \\(1.4 × 0.95 = 1.33\\).",
        "misconceptionId": "G8-PERCENT:w1-B"
      },
      {
        "text": "\\(38\\%\\)",
        "correct": false,
        "feedback": "Chose \\(38\\%\\). Took the fall as \\(5\\%\\) of \\(40\\), which is \\(2\\), and worked out \\(40 − 2 = 38\\). The fall is \\(5\\%\\) of the number after the rise, which is \\(1.4\\) times the start, so \\(1.4 × 0.95 = 1.33\\).",
        "misconceptionId": "G8-PERCENT:w1-C"
      },
      {
        "text": "\\(47\\%\\)",
        "correct": false,
        "feedback": "Chose \\(47\\%\\). Treated the fall as a second rise and multiplied \\(1.4 × 1.05 = 1.47\\). A fall of \\(5\\%\\) uses the multiplier \\(0.95\\), so \\(1.4 × 0.95 = 1.33\\) and the visitors are \\(33\\%\\) above the start.",
        "misconceptionId": "G8-PERCENT:w1-D"
      }
    ],
    "retryHint": "Call the number two years ago \\(1\\), and work out the number after each change in turn before comparing it with \\(1\\).",
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w1-B",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percents, \\(40\\% − 5\\% = 35\\%\\).",
        "remediation": "The fall of \\(5\\%\\) is taken of the larger number after the rise, so it removes more than \\(5\\%\\) of the start. The multipliers give \\(1.4 × 0.95 = 1.33\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-C",
        "description": "Chose \\(38\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the fall as \\(5\\%\\) of \\(40\\), which is \\(2\\), and worked out \\(40 − 2 = 38\\).",
        "remediation": "The fall is \\(5\\%\\) of the number after the rise, which is \\(1.4\\) times the start, so \\(1.4 × 0.95 = 1.33\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w1-D",
        "description": "Chose \\(47\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Treated the fall as a second rise and multiplied \\(1.4 × 1.05 = 1.47\\).",
        "remediation": "A fall of \\(5\\%\\) uses the multiplier \\(0.95\\), so \\(1.4 × 0.95 = 1.33\\) and the visitors are \\(33\\%\\) above the start."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "tier": "C",
    "question": "A tailor's board says: take \\(50\\%\\) off, then \\(10\\%\\) off what is left. By how many rupees does this lower the price of cloth marked ₹ \\(700\\)?",
    "options": [
      {
        "text": "₹ \\(420\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(420\\). Added the two cuts, \\(50 + 10 = 60\\), and took \\(60\\%\\) of the cloth's price: \\(60\\%\\) of ₹ \\(700\\) = ₹ \\(420\\). The \\(10\\%\\) comes off the halved price, so it is worth less than \\(10\\%\\) of ₹ \\(700\\).",
        "misconceptionId": "G8-PERCENT:w2-A"
      },
      {
        "text": "₹ \\(385\\)",
        "correct": true,
        "feedback": "Correct. The price paid is ₹ \\(700 × 0.5 × 0.9\\) = ₹ \\(315\\), so the price is lowered by ₹ \\(700\\) − ₹ \\(315\\) = ₹ \\(385\\)."
      },
      {
        "text": "₹ \\(315\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(315\\). Stopped after finding what the customer pays, ₹ \\(700 × 0.5 × 0.9\\) = ₹ \\(315\\). The question asks how much the price falls, which is the part taken away: ₹ \\(700\\) − ₹ \\(315\\) = ₹ \\(385\\).",
        "misconceptionId": "G8-WRONGQ:w2-C"
      },
      {
        "text": "₹ \\(35\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(35\\). Multiplied the two cuts, \\(10\\%\\) of \\(50\\% = 5\\%\\), and took that share of the price: \\(5\\%\\) of ₹ \\(700\\) = ₹ \\(35\\). That leaves the first cut out, and the true fall is ₹ \\(385\\).",
        "misconceptionId": "G8-PERCENT:w2-D"
      }
    ],
    "retryHint": "Work out what fraction of the marked price is paid after each cut in turn.",
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; discount itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w2-A",
        "description": "Chose ₹ \\(420\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two cuts, \\(50 + 10 = 60\\), and took \\(60\\%\\) of the cloth's price: \\(60\\%\\) of ₹ \\(700\\) = ₹ \\(420\\).",
        "remediation": "The \\(10\\%\\) comes off the halved price, so it is worth less than \\(10\\%\\) of ₹ \\(700\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:w2-C",
        "description": "Chose ₹ \\(315\\)",
        "rootCause": "Wrong Value Reported — Stopped after finding what the customer pays, ₹ \\(700 × 0.5 × 0.9\\) = ₹ \\(315\\).",
        "remediation": "The question asks how much the price falls, which is the part taken away: ₹ \\(700\\) − ₹ \\(315\\) = ₹ \\(385\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w2-D",
        "description": "Chose ₹ \\(35\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied the two cuts, \\(10\\%\\) of \\(50\\% = 5\\%\\), and took that share of the price: \\(5\\%\\) of ₹ \\(700\\) = ₹ \\(35\\).",
        "remediation": "That leaves the first cut out, and the true fall is ₹ \\(385\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "tier": "H",
    "question": "A shop gives a \\(10\\%\\) discount on the marked price and then adds \\(5\\%\\) GST to the discounted price. A customer pays ₹ \\(4\\,158\\) in all. What was the marked price?",
    "options": [
      {
        "text": "₹ \\(3\\,960\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\,960\\). Worked ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\) to take off the GST, and read the result as the sticker price. The shop discounted the sticker price before charging GST, so ₹ \\(3\\,960\\) is still after the \\(10\\%\\) off; ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\).",
        "misconceptionId": "G8-PERCENT:w3-A"
      },
      {
        "text": "₹ \\(4\\,620\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,620\\). Reversed the discount straight away, ₹ \\(4\\,158 ÷ 0.9\\) = ₹ \\(4\\,620\\), though the GST was the last thing added to the bill. Undo the last step first, ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\), and then the discount, ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\).",
        "misconceptionId": "G8-DECCOMPARE:w3-B"
      },
      {
        "text": "₹ \\(4\\,400\\)",
        "correct": true,
        "feedback": "Correct. The total is the discounted price times \\(1.05\\), so the discounted price is ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\); that is \\(90\\%\\) of the marked price, so the marked price is ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\)."
      },
      {
        "text": "₹ \\(4\\,356\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,356\\). After ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\) the learner raised that figure by \\(10\\%\\), ₹ \\(3\\,960 × 1.1\\) = ₹ \\(4\\,356\\). But ₹ \\(3\\,960\\) is \\(90\\%\\) of the marked price, not the price that \\(10\\%\\) was taken from, so the marked price is ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\).",
        "misconceptionId": "G8-PERCENT:w3-D"
      }
    ],
    "retryHint": "Undo the last step of the bill first, then the one before it, one multiplier at a time.",
    "backward": "Stage 8 8Nf.05 covers the multiplier; working back from a total with GST is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w3-A",
        "description": "Chose ₹ \\(3\\,960\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\) to take off the GST, and read the result as the sticker price.",
        "remediation": "The shop discounted the sticker price before charging GST, so ₹ \\(3\\,960\\) is still after the \\(10\\%\\) off; ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\)."
      },
      {
        "misconceptionId": "G8-DECCOMPARE:w3-B",
        "description": "Chose ₹ \\(4\\,620\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Reversed the discount straight away, ₹ \\(4\\,158 ÷ 0.9\\) = ₹ \\(4\\,620\\), though the GST was the last thing added to the bill.",
        "remediation": "Undo the last step first, ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\), and then the discount, ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w3-D",
        "description": "Chose ₹ \\(4\\,356\\)",
        "rootCause": "Percentage Read as a Plain Number — After ₹ \\(4\\,158 ÷ 1.05\\) = ₹ \\(3\\,960\\) the learner raised that figure by \\(10\\%\\), ₹ \\(3\\,960 × 1.1\\) = ₹ \\(4\\,356\\).",
        "remediation": "But ₹ \\(3\\,960\\) is \\(90\\%\\) of the marked price, not the price that \\(10\\%\\) was taken from, so the marked price is ₹ \\(3\\,960 ÷ 0.9\\) = ₹ \\(4\\,400\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "tier": "H",
    "question": "Jaya puts ₹ \\(9\\,000\\) into a juice cart for \\(4\\) months and Kabir puts in ₹ \\(12\\,000\\) for \\(5\\) months. The profit is \\(12\\%\\) of the money they put in, shared by investment and time. How much does Kabir get?",
    "options": [
      {
        "text": "₹ \\(945\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(945\\). Gave Jaya's \\(3\\) parts, \\(3 × 315 = 945\\), instead of Kabir's \\(5\\) parts, so the figure belongs to the wrong partner.",
        "misconceptionId": "G8-WRONGOP:w4-A"
      },
      {
        "text": "₹ \\(1\\,400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,400\\). Shared the profit by the months only, \\(4 : 5\\), so \\(2\\,520 ÷ 9 = 280\\) and \\(5 × 280 = 1\\,400\\), and ignored the money.",
        "misconceptionId": "G8-INCOMPLETE:w4-B"
      },
      {
        "text": "₹ \\(1\\,440\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,440\\). Took \\(12\\%\\) of Kabir's own money, \\(12\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(1\\,440\\), as his share, instead of sharing the whole profit by money times months.",
        "misconceptionId": "G8-PERCENT:w4-C"
      },
      {
        "text": "₹ \\(1\\,575\\)",
        "correct": true,
        "feedback": "Correct. The money put in is \\(9\\,000 + 12\\,000 = 21\\,000\\), and \\(12\\%\\) of ₹ \\(21\\,000\\) = ₹ \\(2\\,520\\). Jaya has \\(9\\,000 × 4 = 36\\,000\\) and Kabir has \\(12\\,000 × 5 = 60\\,000\\), so the shares are \\(3 : 5\\), which is \\(8\\) parts. One part is \\(2\\,520 ÷ 8 = 315\\), so Kabir gets \\(5 × 315 = 1\\,575\\)."
      }
    ],
    "retryHint": "Find the profit first, then work out what each partner's money and months come to together before splitting the profit.",
    "backward": "Stage 8 8Nf.05 for the percentage of an amount; the share that depends on time is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:w4-A",
        "description": "Chose ₹ \\(945\\)",
        "rootCause": "Wrong Operation Substituted — Gave Jaya's \\(3\\) parts, \\(3 × 315 = 945\\), instead of Kabir's \\(5\\) parts, so the figure belongs to the wrong partner.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:w4-B",
        "description": "Chose ₹ \\(1\\,400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared the profit by the months only, \\(4 : 5\\), so \\(2\\,520 ÷ 9 = 280\\) and \\(5 × 280 = 1\\,400\\), and ignored the money.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-PERCENT:w4-C",
        "description": "Chose ₹ \\(1\\,440\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(12\\%\\) of Kabir's own money, \\(12\\%\\) of ₹ \\(12\\,000\\) = ₹ \\(1\\,440\\), as his share, instead of sharing the whole profit by money times months.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "tier": "H",
    "question": "A club deposits ₹ \\(20\\,000\\) for \\(1\\) year at \\(8\\%\\) a year, compounded half-yearly. The interest is divided between two sections in the ratio \\(1 : 2\\). How much does the section with the smaller share get?",
    "options": [
      {
        "text": "₹ \\(1\\,088\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,088\\). Gave the larger share, \\(2\\) × ₹ \\(544\\) = ₹ \\(1\\,088\\). The smaller section has \\(1\\) part of the \\(3\\), and ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\).",
        "misconceptionId": "G8-COMPARE:w5-A"
      },
      {
        "text": "₹ \\(816\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(816\\). Split the interest equally, ₹ \\(1\\,632 ÷ 2\\) = ₹ \\(816\\), which ignores the ratio. The ratio \\(1 : 2\\) has \\(3\\) parts, so ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\) is the smaller share.",
        "misconceptionId": "G8-RATIO:w5-B"
      },
      {
        "text": "₹ \\(1\\,632\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,632\\). Gave the whole interest instead of one section's share. That interest is ₹ \\(21\\,632\\) − ₹ \\(20\\,000\\) = ₹ \\(1\\,632\\) and it is shared by \\(3\\) parts, so the smaller share is ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\).",
        "misconceptionId": "G8-WRONGOP:w5-C"
      },
      {
        "text": "₹ \\(544\\)",
        "correct": true,
        "feedback": "Correct. Each half-year earns \\(4\\%\\): ₹ \\(20\\,000 × 1.04\\) = ₹ \\(20\\,800\\) and ₹ \\(20\\,800 × 1.04\\) = ₹ \\(21\\,632\\), so the interest is ₹ \\(1\\,632\\). The ratio \\(1 : 2\\) has \\(3\\) parts, and ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\) for the smaller share."
      }
    ],
    "retryHint": "Find the rate for one half-year, apply it for each half-year in turn, then share only the interest out in the ratio.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers half-yearly compounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-COMPARE:w5-A",
        "description": "Chose ₹ \\(1\\,088\\)",
        "rootCause": "Values Not Actually Compared — Gave the larger share, \\(2\\) × ₹ \\(544\\) = ₹ \\(1\\,088\\).",
        "remediation": "The smaller section has \\(1\\) part of the \\(3\\), and ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\)."
      },
      {
        "misconceptionId": "G8-RATIO:w5-B",
        "description": "Chose ₹ \\(816\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Split the interest equally, ₹ \\(1\\,632 ÷ 2\\) = ₹ \\(816\\), which ignores the ratio.",
        "remediation": "The ratio \\(1 : 2\\) has \\(3\\) parts, so ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\) is the smaller share."
      },
      {
        "misconceptionId": "G8-WRONGOP:w5-C",
        "description": "Chose ₹ \\(1\\,632\\)",
        "rootCause": "Wrong Operation Substituted — Gave the whole interest instead of one section's share.",
        "remediation": "That interest is ₹ \\(21\\,632\\) − ₹ \\(20\\,000\\) = ₹ \\(1\\,632\\) and it is shared by \\(3\\) parts, so the smaller share is ₹ \\(1\\,632 ÷ 3\\) = ₹ \\(544\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "tier": "H",
    "question": "A school buys a ₹ \\(1\\,000\\) set of books at \\(20\\%\\) off, and \\(5\\%\\) GST is added. Two classes share the bill in the ratio \\(2 : 1\\). How much does the class with the larger share pay?",
    "options": [
      {
        "text": "₹ \\(420\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(420\\). Divided the bill by the larger part only, ₹ \\(840 ÷ 2\\) = ₹ \\(420\\), which is not a share by the ratio \\(2 : 1\\). The bill is ₹ \\(840\\) over \\(2 + 1 = 3\\) parts, ₹ \\(280\\) a part, and the larger share is \\(2\\) × ₹ \\(280\\) = ₹ \\(560\\).",
        "misconceptionId": "G8-RATIO:w6-A"
      },
      {
        "text": "₹ \\(560\\)",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) of ₹ \\(1\\,000\\) = ₹ \\(200\\), so the price is ₹ \\(800\\). The GST is \\(5\\%\\) of ₹ \\(800\\) = ₹ \\(40\\), so the bill is ₹ \\(840\\). In the ratio \\(2 : 1\\) there are \\(3\\) parts, ₹ \\(840 ÷ 3\\) = ₹ \\(280\\) a part, and \\(2\\) × ₹ \\(280\\) = ₹ \\(560\\)."
      },
      {
        "text": "₹ \\(280\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(280\\). Gave the value of one part, ₹ \\(840 ÷ 3\\) = ₹ \\(280\\), which is the smaller share. The larger share has \\(2\\) parts: \\(2\\) × ₹ \\(280\\) = ₹ \\(560\\).",
        "misconceptionId": "G8-COMPARE:w6-C"
      },
      {
        "text": "₹ \\(700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(700\\). Left out the discount, so the bill was ₹ \\(1\\,000\\) plus \\(5\\%\\) = ₹ \\(1\\,050\\), and \\(2 × (\\)₹ \\(1\\,050 ÷ 3\\)) = ₹ \\(700\\). The discount comes first: ₹ \\(1\\,000\\) − ₹ \\(200\\) = ₹ \\(800\\).",
        "misconceptionId": "G8-PERCENT:w6-D"
      }
    ],
    "retryHint": "Work out the price after the discount, then the bill with GST on that price, and then share the bill part by part.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIO:w6-A",
        "description": "Chose ₹ \\(420\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided the bill by the larger part only, ₹ \\(840 ÷ 2\\) = ₹ \\(420\\), which is not a share by the ratio \\(2 : 1\\).",
        "remediation": "The bill is ₹ \\(840\\) over \\(2 + 1 = 3\\) parts, ₹ \\(280\\) a part, and the larger share is \\(2\\) × ₹ \\(280\\) = ₹ \\(560\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:w6-C",
        "description": "Chose ₹ \\(280\\)",
        "rootCause": "Values Not Actually Compared — Gave the value of one part, ₹ \\(840 ÷ 3\\) = ₹ \\(280\\), which is the smaller share.",
        "remediation": "The larger share has \\(2\\) parts: \\(2\\) × ₹ \\(280\\) = ₹ \\(560\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w6-D",
        "description": "Chose ₹ \\(700\\)",
        "rootCause": "Percentage Read as a Plain Number — Left out the discount, so the bill was ₹ \\(1\\,000\\) plus \\(5\\%\\) = ₹ \\(1\\,050\\), and \\(2 × (\\)₹ \\(1\\,050 ÷ 3\\)) = ₹ \\(700\\).",
        "remediation": "The discount comes first: ₹ \\(1\\,000\\) − ₹ \\(200\\) = ₹ \\(800\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "tier": "C",
    "question": "Last year \\(50\\%\\) of the households in a village had a cycle, and this year \\(74\\%\\) have one. By what percent has the share of households with a cycle itself risen?",
    "options": [
      {
        "text": "\\(48\\%\\)",
        "correct": true,
        "feedback": "Correct. The share rose by \\(74 − 50 = 24\\) percentage points, and \\(24 ÷ 50 = 0.48\\), so the share itself has risen by \\(48\\%\\)."
      },
      {
        "text": "\\(74\\%\\)",
        "correct": false,
        "feedback": "Chose \\(74\\%\\). Gave this year's share as the rise. The share went up by \\(74 − 50 = 24\\) points, and \\(24 ÷ 50 = 0.48\\), which is \\(48\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:w7-B"
      },
      {
        "text": "\\(24\\%\\)",
        "correct": false,
        "feedback": "Chose \\(24\\%\\). Subtracted \\(74 − 50 = 24\\) and called the \\(24\\) points a percent rise, without relating it to last year's \\(50\\%\\). The rise is compared with the old share: \\(24 ÷ 50 = 0.48\\), which is \\(48\\%\\).",
        "misconceptionId": "G8-PERCENT:w7-C"
      },
      {
        "text": "\\(148\\%\\)",
        "correct": false,
        "feedback": "Chose \\(148\\%\\). Divided \\(74\\) by \\(50\\), \\(74 ÷ 50 = 1.48\\), and did not take away the \\(100\\%\\). This year's share is \\(148\\%\\) of last year's, so the rise is \\(48\\%\\).",
        "misconceptionId": "G8-PERCENT:w7-D"
      }
    ],
    "retryHint": "Find how many points the share has gone up, and then ask what that rise is compared with.",
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers percentage points against a percent change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:w7-B",
        "description": "Chose \\(74\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave this year's share as the rise.",
        "remediation": "The share went up by \\(74 − 50 = 24\\) points, and \\(24 ÷ 50 = 0.48\\), which is \\(48\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-C",
        "description": "Chose \\(24\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(74 − 50 = 24\\) and called the \\(24\\) points a percent rise, without relating it to last year's \\(50\\%\\).",
        "remediation": "The rise is compared with the old share: \\(24 ÷ 50 = 0.48\\), which is \\(48\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:w7-D",
        "description": "Chose \\(148\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(74\\) by \\(50\\), \\(74 ÷ 50 = 1.48\\), and did not take away the \\(100\\%\\).",
        "remediation": "This year's share is \\(148\\%\\) of last year's, so the rise is \\(48\\%\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "tier": "H",
    "question": "Batches P and Q of grain weigh \\(40\\) kilograms altogether, in the ratio \\(4 : 1\\). In P, \\(8\\) kilograms are spoilt, and both batches together are spoilt at the same percent as P. What percent of all the spoilt grain is in Q?",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Gave the percent of P that is spoilt, \\(8 ÷ 32 = 0.25\\), which is the spoilt rate, not Q's share of all the spoilt grain. Q has \\(2\\) of the \\(10\\) spoilt kilograms, which is \\(20\\%\\).",
        "misconceptionId": "G8-PERCENT:w8-A"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Gave the share of the spoilt grain that is in P, \\(8 ÷ 10 = 0.8\\), instead of the share in Q. Q's share is \\(2 ÷ 10 = 0.2\\), which is \\(20\\%\\).",
        "misconceptionId": "G8-WRONGOP:w8-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The ratio \\(4 : 1\\) splits \\(40\\) into \\(32\\) and \\(8\\). In P, \\(8 ÷ 32 = 0.25\\), so \\(25\\%\\) is spoilt, and Q is spoilt at \\(25\\%\\) too: \\(25\\%\\) of \\(8 = 2\\). Altogether \\(8 + 2 = 10\\) kilograms are spoilt, and \\(2 ÷ 10 = 0.2\\), which is \\(20\\%\\)."
      },
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). Divided the spoilt kilograms in Q by all the grain, \\(2 ÷ 40 = 0.05\\), but the question is about all the spoilt grain. The base is the \\(10\\) spoilt kilograms: \\(2 ÷ 10 = 0.2\\).",
        "misconceptionId": "G8-UNITCONV:w8-D"
      }
    ],
    "retryHint": "Find how much grain each batch holds, work out the percent spoilt in P, and use that percent for Q.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:w8-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the percent of P that is spoilt, \\(8 ÷ 32 = 0.25\\), which is the spoilt rate, not Q's share of all the spoilt grain.",
        "remediation": "Q has \\(2\\) of the \\(10\\) spoilt kilograms, which is \\(20\\%\\)."
      },
      {
        "misconceptionId": "G8-WRONGOP:w8-B",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Operation Substituted — Gave the share of the spoilt grain that is in P, \\(8 ÷ 10 = 0.8\\), instead of the share in Q.",
        "remediation": "Q's share is \\(2 ÷ 10 = 0.2\\), which is \\(20\\%\\)."
      },
      {
        "misconceptionId": "G8-UNITCONV:w8-D",
        "description": "Chose \\(5\\%\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided the spoilt kilograms in Q by all the grain, \\(2 ÷ 40 = 0.05\\), but the question is about all the spoilt grain.",
        "remediation": "The base is the \\(10\\) spoilt kilograms: \\(2 ÷ 10 = 0.2\\)."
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
    "tier": "S",
    "question": "A laptop's price fell by \\(20\\%\\) to ₹ \\(36\\,000\\). What was its price before the fall?",
    "options": [
      {
        "text": "₹ \\(28\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(28\\,800\\). Took \\(20\\%\\) off ₹ \\(36\\,000\\), as if the fall were taken of the new price. \\(20\\%\\) of ₹ \\(36\\,000\\) = ₹ \\(7\\,200\\) and ₹ \\(36\\,000\\) − ₹ \\(7\\,200\\) = ₹ \\(28\\,800\\), but the fall was \\(20\\%\\) of the old price. The old price is ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\).",
        "misconceptionId": "G8-PERCENT:d1-A"
      },
      {
        "text": "₹ \\(30\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\,000\\). Divided ₹ \\(36\\,000\\) by \\(1.2\\), which is the multiplier for a rise, but the price fell. A fall of \\(20\\%\\) leaves \\(80\\%\\) of the old price, so the old price is ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\).",
        "misconceptionId": "G8-PCTCHANGE:d1-B"
      },
      {
        "text": "₹ \\(43\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(43\\,200\\). Multiplied ₹ \\(36\\,000\\) by \\(1.2\\), which adds a rise of \\(20\\%\\) to a price that has already fallen. The old price is found by dividing: ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\).",
        "misconceptionId": "G8-PERCENT:d1-C"
      },
      {
        "text": "₹ \\(45\\,000\\)",
        "correct": true,
        "feedback": "Correct. A fall of \\(20\\%\\) leaves \\(80\\%\\) of the old price, so the old price is ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\). Check: ₹ \\(45\\,000 × 0.8\\) = ₹ \\(36\\,000\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers finding the original value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d1-A",
        "description": "Chose ₹ \\(28\\,800\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off ₹ \\(36\\,000\\), as if the fall were taken of the new price.",
        "remediation": "\\(20\\%\\) of ₹ \\(36\\,000\\) = ₹ \\(7\\,200\\) and ₹ \\(36\\,000\\) − ₹ \\(7\\,200\\) = ₹ \\(28\\,800\\), but the fall was \\(20\\%\\) of the old price. The old price is ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d1-B",
        "description": "Chose ₹ \\(30\\,000\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided ₹ \\(36\\,000\\) by \\(1.2\\), which is the multiplier for a rise, but the price fell.",
        "remediation": "A fall of \\(20\\%\\) leaves \\(80\\%\\) of the old price, so the old price is ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d1-C",
        "description": "Chose ₹ \\(43\\,200\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied ₹ \\(36\\,000\\) by \\(1.2\\), which adds a rise of \\(20\\%\\) to a price that has already fallen.",
        "remediation": "The old price is found by dividing: ₹ \\(36\\,000 ÷ 0.8\\) = ₹ \\(45\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "tier": "C",
    "question": "A trader buys a water purifier for ₹ \\(6\\,600\\) and spends some money on repairs and carriage. He sells it for ₹ \\(7\\,700\\), a profit of \\(10\\%\\) on his total cost. How much did he spend on repairs and carriage?",
    "options": [
      {
        "text": "₹ \\(400\\)",
        "correct": true,
        "feedback": "Correct. The selling price is \\(110\\%\\) of the total cost, so the total cost is ₹ \\(7\\,700 ÷ 1.1\\) = ₹ \\(7\\,000\\), and the repairs and carriage are ₹ \\(7\\,000\\) − ₹ \\(6\\,600\\) = ₹ \\(400\\)."
      },
      {
        "text": "₹ \\(1\\,100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,100\\). Took the whole gain, ₹ \\(7\\,700\\) − ₹ \\(6\\,600\\) = ₹ \\(1\\,100\\), as the spending, so the profit was left out. The profit is \\(10\\%\\) of ₹ \\(7\\,000\\) = ₹ \\(700\\), and the spending is ₹ \\(1\\,100\\) − ₹ \\(700\\) = ₹ \\(400\\).",
        "misconceptionId": "G8-INCOMPLETE:d2-B"
      },
      {
        "text": "₹ \\(330\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(330\\). Took \\(10\\%\\) off the selling price to find the total cost: \\(10\\%\\) of ₹ \\(7\\,700\\) = ₹ \\(770\\), and ₹ \\(7\\,700\\) − ₹ \\(770\\) = ₹ \\(6\\,930\\), then ₹ \\(6\\,930\\) − ₹ \\(6\\,600\\) = ₹ \\(330\\). The profit is \\(10\\%\\) of the total cost, so the selling price is \\(110\\%\\) of it: ₹ \\(7\\,700 ÷ 1.1\\) = ₹ \\(7\\,000\\).",
        "misconceptionId": "G8-PERCENT:d2-C"
      },
      {
        "text": "₹ \\(7\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\,000\\). Found the total cost and stopped: ₹ \\(7\\,700 ÷ 1.1\\) = ₹ \\(7\\,000\\). That is everything he spent, including the ₹ \\(6\\,600\\) for the purifier, so the repairs and carriage are ₹ \\(7\\,000\\) − ₹ \\(6\\,600\\) = ₹ \\(400\\).",
        "misconceptionId": "G8-MULTISTEP:d2-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers overheads in the cost price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d2-B",
        "description": "Chose ₹ \\(1\\,100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the whole gain, ₹ \\(7\\,700\\) − ₹ \\(6\\,600\\) = ₹ \\(1\\,100\\), as the spending, so the profit was left out.",
        "remediation": "The profit is \\(10\\%\\) of ₹ \\(7\\,000\\) = ₹ \\(700\\), and the spending is ₹ \\(1\\,100\\) − ₹ \\(700\\) = ₹ \\(400\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d2-C",
        "description": "Chose ₹ \\(330\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) off the selling price to find the total cost: \\(10\\%\\) of ₹ \\(7\\,700\\) = ₹ \\(770\\), and ₹ \\(7\\,700\\) − ₹ \\(770\\) = ₹ \\(6\\,930\\), then ₹ \\(6\\,930\\) − ₹ \\(6\\,600\\) = ₹ \\(330\\).",
        "remediation": "The profit is \\(10\\%\\) of the total cost, so the selling price is \\(110\\%\\) of it: ₹ \\(7\\,700 ÷ 1.1\\) = ₹ \\(7\\,000\\)."
      },
      {
        "misconceptionId": "G8-MULTISTEP:d2-D",
        "description": "Chose ₹ \\(7\\,000\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Found the total cost and stopped: ₹ \\(7\\,700 ÷ 1.1\\) = ₹ \\(7\\,000\\).",
        "remediation": "That is everything he spent, including the ₹ \\(6\\,600\\) for the purifier, so the repairs and carriage are ₹ \\(7\\,000\\) − ₹ \\(6\\,600\\) = ₹ \\(400\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "tier": "T",
    "question": "A phone's bill shows ₹ \\(16\\,520\\), and GST of \\(18\\%\\) is already included in this amount. What was the price of the phone before GST?",
    "options": [
      {
        "text": "₹ \\(13\\,546.40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\,546.40\\). Took \\(18\\%\\) off the total, ₹ \\(16\\,520 × 0.82\\) = ₹ \\(13\\,546.40\\). The \\(18\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.18\\): ₹ \\(16\\,520 ÷ 1.18\\) = ₹ \\(14\\,000\\).",
        "misconceptionId": "G8-PERCENT:d3-A"
      },
      {
        "text": "₹ \\(14\\,000\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(1.18\\) times the price, so the price is ₹ \\(16\\,520 ÷ 1.18\\) = ₹ \\(14\\,000\\). Check: ₹ \\(14\\,000 × 1.18\\) = ₹ \\(16\\,520\\)."
      },
      {
        "text": "₹ \\(2\\,520\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,520\\). Found the GST in the bill, ₹ \\(16\\,520\\) − ₹ \\(14\\,000\\) = ₹ \\(2\\,520\\), and gave it as the price. That is the tax; the price before GST is ₹ \\(14\\,000\\).",
        "misconceptionId": "G8-OTHER:d3-C"
      },
      {
        "text": "₹ \\(16\\,520\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(16\\,520\\). Took the printed total as the price, with no GST removed. The bill already includes GST, so the price is ₹ \\(16\\,520 ÷ 1.18\\) = ₹ \\(14\\,000\\).",
        "misconceptionId": "G8-OTHER:d3-D"
      }
    ],
    "backward": "Stage 8 8Nf.05 covers the multiplier; working back from a total with GST is extended here beyond Stage 9, as no Stage 8 or \\(9\\) objective covers tax and GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d3-A",
        "description": "Chose ₹ \\(13\\,546.40\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(18\\%\\) off the total, ₹ \\(16\\,520 × 0.82\\) = ₹ \\(13\\,546.40\\).",
        "remediation": "The \\(18\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.18\\): ₹ \\(16\\,520 ÷ 1.18\\) = ₹ \\(14\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-C",
        "description": "Chose ₹ \\(2\\,520\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Found the GST in the bill, ₹ \\(16\\,520\\) − ₹ \\(14\\,000\\) = ₹ \\(2\\,520\\), and gave it as the price.",
        "remediation": "That is the tax; the price before GST is ₹ \\(14\\,000\\)."
      },
      {
        "misconceptionId": "G8-OTHER:d3-D",
        "description": "Chose ₹ \\(16\\,520\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Took the printed total as the price, with no GST removed.",
        "remediation": "The bill already includes GST, so the price is ₹ \\(16\\,520 ÷ 1.18\\) = ₹ \\(14\\,000\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "tier": "S",
    "question": "What is the compound ratio of \\(6 : 25\\) and \\(15 : 8\\), in lowest terms?",
    "options": [
      {
        "text": "\\(7 : 11\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 11\\). Added the first terms \\(6 + 15 = 21\\) and the second terms \\(25 + 8 = 33\\), then reduced \\(21 : 33\\) to \\(7 : 11\\). A compound ratio multiplies each pair of terms.",
        "misconceptionId": "G8-RATIOPARTS:d4-A"
      },
      {
        "text": "\\(20 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(20 : 9\\). Found the compound ratio \\(9 : 20\\) correctly and then wrote it the wrong way round. The terms of \\(6 : 25\\) come first, so the ratio is \\(9 : 20\\).",
        "misconceptionId": "G8-RATIO:d4-B"
      },
      {
        "text": "\\(9 : 20\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 15 = 90\\) and \\(25 × 8 = 200\\), so the ratio is \\(90 : 200\\), which is \\(9 : 20\\) in lowest terms."
      },
      {
        "text": "\\(30 : 11\\)",
        "correct": false,
        "feedback": "Chose \\(30 : 11\\). Multiplied the first terms \\(6 × 15 = 90\\) but added the second terms \\(25 + 8 = 33\\), then reduced \\(90 : 33\\) to \\(30 : 11\\). The second terms must be multiplied too.",
        "misconceptionId": "G8-RATIOPARTS:d4-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers the compound ratio.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d4-A",
        "description": "Chose \\(7 : 11\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the first terms \\(6 + 15 = 21\\) and the second terms \\(25 + 8 = 33\\), then reduced \\(21 : 33\\) to \\(7 : 11\\).",
        "remediation": "A compound ratio multiplies each pair of terms."
      },
      {
        "misconceptionId": "G8-RATIO:d4-B",
        "description": "Chose \\(20 : 9\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Found the compound ratio \\(9 : 20\\) correctly and then wrote it the wrong way round.",
        "remediation": "The terms of \\(6 : 25\\) come first, so the ratio is \\(9 : 20\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d4-D",
        "description": "Chose \\(30 : 11\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the first terms \\(6 × 15 = 90\\) but added the second terms \\(25 + 8 = 33\\), then reduced \\(90 : 33\\) to \\(30 : 11\\).",
        "remediation": "The second terms must be multiplied too."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "tier": "C",
    "question": "Nandini deposits ₹ \\(20\\,000\\) at \\(10\\%\\) a year, and each year's interest is added to the account. How much interest does the account earn in the second year alone?",
    "options": [
      {
        "text": "₹ \\(2\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,000\\). Took \\(10\\%\\) of the original ₹ \\(20\\,000\\) for the second year as well, which is the first year's interest again. After year \\(1\\) the account holds ₹ \\(22\\,000\\), and \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\).",
        "misconceptionId": "G8-PERCENT:d5-A"
      },
      {
        "text": "₹ \\(2\\,200\\)",
        "correct": true,
        "feedback": "Correct. After year \\(1\\) the account holds ₹ \\(20\\,000 × 1.1\\) = ₹ \\(22\\,000\\), and the second year earns \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\)."
      },
      {
        "text": "₹ \\(24\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\,200\\). Gave the amount in the account after \\(2\\) years, ₹ \\(22\\,000\\) + ₹ \\(2\\,200\\) = ₹ \\(24\\,200\\), which includes the deposit and the first year's interest. The second year's interest is \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\).",
        "misconceptionId": "G8-RATIOPARTS:d5-C"
      },
      {
        "text": "₹ \\(4\\,200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,200\\). Added the interest of both years, ₹ \\(2\\,000\\) + ₹ \\(2\\,200\\) = ₹ \\(4\\,200\\), but the question asks for the second year alone. That year's interest is \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\).",
        "misconceptionId": "G8-WRONGQ:d5-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; compound interest itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d5-A",
        "description": "Chose ₹ \\(2\\,000\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the original ₹ \\(20\\,000\\) for the second year as well, which is the first year's interest again.",
        "remediation": "After year \\(1\\) the account holds ₹ \\(22\\,000\\), and \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d5-C",
        "description": "Chose ₹ \\(24\\,200\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the amount in the account after \\(2\\) years, ₹ \\(22\\,000\\) + ₹ \\(2\\,200\\) = ₹ \\(24\\,200\\), which includes the deposit and the first year's interest.",
        "remediation": "The second year's interest is \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d5-D",
        "description": "Chose ₹ \\(4\\,200\\)",
        "rootCause": "Wrong Value Reported — Added the interest of both years, ₹ \\(2\\,000\\) + ₹ \\(2\\,200\\) = ₹ \\(4\\,200\\), but the question asks for the second year alone.",
        "remediation": "That year's interest is \\(10\\%\\) of ₹ \\(22\\,000\\) = ₹ \\(2\\,200\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "tier": "H",
    "question": "A learner finds a bill with ₹ \\(4\\,000\\) of goods at \\(5\\%\\) GST and ₹ \\(2\\,500\\) of goods at \\(18\\%\\) GST, then shares the total equally among \\(4\\) people. Which line contains the first mistake? Line \\(1\\): \\(5\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(200\\) Line \\(2\\): \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(540\\) Line \\(3\\): ₹ \\(4\\,000\\) + ₹ \\(2\\,500\\) + ₹ \\(200\\) + ₹ \\(540\\) = ₹ \\(7\\,240\\) Line \\(4\\): ₹ \\(7\\,240 ÷ 4\\) = ₹ \\(1\\,810\\)",
    "options": [
      {
        "text": "Line \\(1\\) (\\(5\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(200\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (\\(5\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(200\\)). Doubted the \\(5\\%\\) slab, but \\(5\\%\\) of ₹ \\(4\\,000\\) is one twentieth of it, ₹ \\(200\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERCENT:d6-A"
      },
      {
        "text": "Line \\(4\\) (₹ \\(7\\,240 ÷ 4\\) = ₹ \\(1\\,810\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (₹ \\(7\\,240 ÷ 4\\) = ₹ \\(1\\,810\\)). Doubted the division, but \\(4\\) × ₹ \\(1\\,810\\) = ₹ \\(7\\,240\\), so Line \\(4\\) is right for the total in Line \\(3\\).",
        "misconceptionId": "G8-OTHER:d6-B"
      },
      {
        "text": "Line \\(3\\) (₹ \\(4\\,000\\) + ₹ \\(2\\,500\\) + ₹ \\(200\\) + ₹ \\(540\\) = ₹ \\(7\\,240\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (₹ \\(4\\,000\\) + ₹ \\(2\\,500\\) + ₹ \\(200\\) + ₹ \\(540\\) = ₹ \\(7\\,240\\)). Blamed the total because it is a long sum, but \\(4\\,000 + 2\\,500 + 200 + 540 = 7\\,240\\) is right for the tax in Line \\(2\\). The wrong tax was already written in Line \\(2\\).",
        "misconceptionId": "G8-OTHER:d6-C"
      },
      {
        "text": "Line \\(2\\) (\\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(540\\))",
        "correct": true,
        "feedback": "Correct. \\(18\\%\\) of ₹ \\(2\\,500\\) = ₹ \\(450\\), not ₹ \\(540\\), since \\(10\\%\\) is ₹ \\(250\\) and \\(8\\%\\) is ₹ \\(200\\). Line \\(2\\) has the digits swapped, and it is the first false line."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a bill with two tax slabs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d6-A",
        "description": "Chose Line \\(1\\) (\\(5\\%\\) of ₹ \\(4\\,000\\) = ₹ \\(200\\))",
        "rootCause": "Percentage Read as a Plain Number — Doubted the \\(5\\%\\) slab, but \\(5\\%\\) of ₹ \\(4\\,000\\) is one twentieth of it, ₹ \\(200\\), so Line \\(1\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-OTHER:d6-B",
        "description": "Chose Line \\(4\\) (₹ \\(7\\,240 ÷ 4\\) = ₹ \\(1\\,810\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Doubted the division, but \\(4\\) × ₹ \\(1\\,810\\) = ₹ \\(7\\,240\\), so Line \\(4\\) is right for the total in Line \\(3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G8-OTHER:d6-C",
        "description": "Chose Line \\(3\\) (₹ \\(4\\,000\\) + ₹ \\(2\\,500\\) + ₹ \\(200\\) + ₹ \\(540\\) = ₹ \\(7\\,240\\))",
        "rootCause": "Not Yet Grouped (Grade 8) — Blamed the total because it is a long sum, but \\(4\\,000 + 2\\,500 + 200 + 540 = 7\\,240\\) is right for the tax in Line \\(2\\).",
        "remediation": "The wrong tax was already written in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "tier": "C",
    "question": "In a village, \\(70\\%\\) of the families own a phone, and \\(60\\%\\) of those families have an internet connection. What percent of all the families have an internet connection?",
    "options": [
      {
        "text": "\\(42\\%\\)",
        "correct": true,
        "feedback": "Correct. The families with internet are \\(60\\%\\) of the \\(70\\%\\) who own a phone, so \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\) of all the families."
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Subtracted \\(60\\%\\) from \\(70\\%\\), as if one group were taken away from the other. The \\(60\\%\\) is a part of the phone owners, so \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\) of all the families.",
        "misconceptionId": "G8-PERCENT:d7-B"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Took the \\(60\\%\\) from the stem as the answer, but it is a percent of the phone owners only and not of all the families. The share of all the families is \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\).",
        "misconceptionId": "G8-PERCENT:d7-C"
      },
      {
        "text": "\\(130\\%\\)",
        "correct": false,
        "feedback": "Chose \\(130\\%\\). Added \\(70\\%\\) and \\(60\\%\\), but the second group lies inside the first, so the percents cannot be added. The share of all the families is \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\).",
        "misconceptionId": "G8-PERCENT:d7-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a percentage of a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d7-B",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(60\\%\\) from \\(70\\%\\), as if one group were taken away from the other.",
        "remediation": "The \\(60\\%\\) is a part of the phone owners, so \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\) of all the families."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-C",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(60\\%\\) from the stem as the answer, but it is a percent of the phone owners only and not of all the families.",
        "remediation": "The share of all the families is \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d7-D",
        "description": "Chose \\(130\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(70\\%\\) and \\(60\\%\\), but the second group lies inside the first, so the percents cannot be added.",
        "remediation": "The share of all the families is \\(0.6 × 0.7 = 0.42\\), which is \\(42\\%\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "tier": "C",
    "question": "In a clearance sale a bookshop takes \\(20\\%\\) off the marked price and then another \\(20\\%\\) off the reduced price. What percent of the marked price does a customer pay?",
    "options": [
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Added the two discounts to make \\(40\\%\\) off, so \\(60\\%\\) is paid. The second \\(20\\%\\) comes off the reduced price, which is less than the marked price, so it takes off less than \\(20\\%\\) of the marked price: \\(0.8 × 0.8 = 0.64\\).",
        "misconceptionId": "G8-PERCENT:d8-A"
      },
      {
        "text": "\\(36\\%\\)",
        "correct": false,
        "feedback": "Chose \\(36\\%\\). Found the total discount, \\(100 − 64 = 36\\), and gave it as the part paid. The question asks for the part paid, which is \\(0.64 = 64\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:d8-B"
      },
      {
        "text": "\\(64\\%\\)",
        "correct": true,
        "feedback": "Correct. After the first discount \\(0.8\\) of the marked price is left, and after the second \\(0.8 × 0.8 = 0.64\\), so the customer pays \\(64\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Applied the first discount only: \\(0.8\\) is \\(80\\%\\) of the marked price. The second discount multiplies again: \\(0.8 × 0.8 = 0.64\\), which is \\(64\\%\\).",
        "misconceptionId": "G8-PERCENT:d8-D"
      }
    ],
    "backward": "Stage 9 Chapter 3, the multiplier applied twice in a row; discount itself is extended here beyond Stage 9, where no Stage 8 or \\(9\\) objective covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d8-A",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the two discounts to make \\(40\\%\\) off, so \\(60\\%\\) is paid.",
        "remediation": "The second \\(20\\%\\) comes off the reduced price, which is less than the marked price, so it takes off less than \\(20\\%\\) of the marked price: \\(0.8 × 0.8 = 0.64\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d8-B",
        "description": "Chose \\(36\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the total discount, \\(100 − 64 = 36\\), and gave it as the part paid.",
        "remediation": "The question asks for the part paid, which is \\(0.64 = 64\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d8-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Applied the first discount only: \\(0.8\\) is \\(80\\%\\) of the marked price.",
        "remediation": "The second discount multiplies again: \\(0.8 × 0.8 = 0.64\\), which is \\(64\\%\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "tier": "S",
    "question": "The GST on a bill is ₹ \\(1\\,372\\), shared equally between CGST and SGST. What is the CGST?",
    "options": [
      {
        "text": "₹ \\(1\\,372\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,372\\). Gave the whole GST as the CGST. The GST is shared equally, so the CGST is ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\).",
        "misconceptionId": "G8-RATIOPARTS:d9-A"
      },
      {
        "text": "₹ \\(686\\)",
        "correct": true,
        "feedback": "Correct. The GST is split equally between CGST and SGST, so the CGST is ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\)."
      },
      {
        "text": "₹ \\(2\\,744\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,744\\). Doubled the GST, ₹ \\(1\\,372 × 2\\) = ₹ \\(2\\,744\\), as if the two taxes were added on top of it. They split it: ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\).",
        "misconceptionId": "G8-HALFDOUBLE:d9-C"
      },
      {
        "text": "₹ \\(343\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(343\\). Halved the CGST a second time, ₹ \\(686 ÷ 2\\) = ₹ \\(343\\), as if the CGST were half of one half. It is half of the whole GST: ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\).",
        "misconceptionId": "G8-HALFDOUBLE:d9-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers CGST and SGST; Telangana Class VIII Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:d9-A",
        "description": "Chose ₹ \\(1\\,372\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the whole GST as the CGST.",
        "remediation": "The GST is shared equally, so the CGST is ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:d9-C",
        "description": "Chose ₹ \\(2\\,744\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the GST, ₹ \\(1\\,372 × 2\\) = ₹ \\(2\\,744\\), as if the two taxes were added on top of it.",
        "remediation": "They split it: ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\)."
      },
      {
        "misconceptionId": "G8-HALFDOUBLE:d9-D",
        "description": "Chose ₹ \\(343\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the CGST a second time, ₹ \\(686 ÷ 2\\) = ₹ \\(343\\), as if the CGST were half of one half.",
        "remediation": "It is half of the whole GST: ₹ \\(1\\,372 ÷ 2\\) = ₹ \\(686\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "tier": "C",
    "question": "A stall ran for \\(10\\) months. Dev put in ₹ \\(5\\,000\\) at the start and Esha joined after \\(4\\) months with ₹ \\(6\\,000\\). They share the profit by investment and time. In lowest terms, what is the ratio of Dev's share to Esha's?",
    "options": [
      {
        "text": "\\(25 : 18\\)",
        "correct": true,
        "feedback": "Correct. Dev is in for \\(10\\) months, \\(5\\,000 × 10 = 50\\,000\\). Esha is in for \\(10 − 4 = 6\\) months, \\(6\\,000 × 6 = 36\\,000\\). So the shares are \\(50\\,000 : 36\\,000\\), which is \\(25 : 18\\)."
      },
      {
        "text": "\\(5 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 6\\). Compared the money only, \\(5\\,000 : 6\\,000\\), and ignored the months. Dev is in for \\(10\\) months but Esha for only \\(6\\).",
        "misconceptionId": "G8-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(5 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 4\\). Took a \\(12\\)-month year for both partners, \\(5\\,000 × 12 = 60\\,000\\) and \\(6\\,000 × 8 = 48\\,000\\), so \\(60\\,000 : 48\\,000\\) reduces to \\(5 : 4\\). This stall ran for only \\(10\\) months.",
        "misconceptionId": "G8-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(25 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(25 : 12\\). Used Esha's \\(4\\) months of absence as her time, \\(6\\,000 × 4 = 24\\,000\\) against Dev's \\(50\\,000\\), and reduced \\(50\\,000 : 24\\,000\\) to \\(25 : 12\\). She was in the stall for the other \\(10 − 4 = 6\\) months.",
        "misconceptionId": "G8-OTHER:d10-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a partner who joins late.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:d10-B",
        "description": "Chose \\(5 : 6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the money only, \\(5\\,000 : 6\\,000\\), and ignored the months.",
        "remediation": "Dev is in for \\(10\\) months but Esha for only \\(6\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d10-C",
        "description": "Chose \\(5 : 4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took a \\(12\\)-month year for both partners, \\(5\\,000 × 12 = 60\\,000\\) and \\(6\\,000 × 8 = 48\\,000\\), so \\(60\\,000 : 48\\,000\\) reduces to \\(5 : 4\\).",
        "remediation": "This stall ran for only \\(10\\) months."
      },
      {
        "misconceptionId": "G8-OTHER:d10-D",
        "description": "Chose \\(25 : 12\\)",
        "rootCause": "Not Yet Grouped (Grade 8) — Used Esha's \\(4\\) months of absence as her time, \\(6\\,000 × 4 = 24\\,000\\) against Dev's \\(50\\,000\\), and reduced \\(50\\,000 : 24\\,000\\) to \\(25 : 12\\).",
        "remediation": "She was in the stall for the other \\(10 − 4 = 6\\) months."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "tier": "C",
    "question": "A deposit of ₹ \\(12\\,500\\) earns \\(8\\%\\) a year, compounded half-yearly. How much interest is added at the end of the second half-year?",
    "options": [
      {
        "text": "₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(500\\). Gave the first half-year's interest, \\(4\\%\\) of ₹ \\(12\\,500\\) = ₹ \\(500\\), for the second half-year too. By then the account holds ₹ \\(12\\,500\\) + ₹ \\(500\\) = ₹ \\(13\\,000\\), and \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\).",
        "misconceptionId": "G8-PERCENT:d11-A"
      },
      {
        "text": "₹ \\(1\\,020\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,020\\). Added the interest of both half-years, ₹ \\(500\\) + ₹ \\(520\\) = ₹ \\(1\\,020\\), but the question asks only for the second one. The second half-year adds \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\).",
        "misconceptionId": "G8-WRONGQ:d11-B"
      },
      {
        "text": "₹ \\(1\\,080\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,080\\). Used the whole \\(8\\%\\) in each half-year: \\(8\\%\\) of ₹ \\(12\\,500\\) = ₹ \\(1\\,000\\) gives ₹ \\(13\\,500\\), and \\(8\\%\\) of ₹ \\(13\\,500\\) = ₹ \\(1\\,080\\). Half a year earns half the rate, \\(4\\%\\), so the second half-year adds \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\).",
        "misconceptionId": "G8-PERCENT:d11-C"
      },
      {
        "text": "₹ \\(520\\)",
        "correct": true,
        "feedback": "Correct. Half a year earns \\(8\\% ÷ 2 = 4\\%\\). After the first half-year the account holds ₹ \\(12\\,500 × 1.04\\) = ₹ \\(13\\,000\\), and the second half-year adds \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers half-yearly compounding.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d11-A",
        "description": "Chose ₹ \\(500\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the first half-year's interest, \\(4\\%\\) of ₹ \\(12\\,500\\) = ₹ \\(500\\), for the second half-year too.",
        "remediation": "By then the account holds ₹ \\(12\\,500\\) + ₹ \\(500\\) = ₹ \\(13\\,000\\), and \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\)."
      },
      {
        "misconceptionId": "G8-WRONGQ:d11-B",
        "description": "Chose ₹ \\(1\\,020\\)",
        "rootCause": "Wrong Value Reported — Added the interest of both half-years, ₹ \\(500\\) + ₹ \\(520\\) = ₹ \\(1\\,020\\), but the question asks only for the second one.",
        "remediation": "The second half-year adds \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d11-C",
        "description": "Chose ₹ \\(1\\,080\\)",
        "rootCause": "Percentage Read as a Plain Number — Used the whole \\(8\\%\\) in each half-year: \\(8\\%\\) of ₹ \\(12\\,500\\) = ₹ \\(1\\,000\\) gives ₹ \\(13\\,500\\), and \\(8\\%\\) of ₹ \\(13\\,500\\) = ₹ \\(1\\,080\\).",
        "remediation": "Half a year earns half the rate, \\(4\\%\\), so the second half-year adds \\(4\\%\\) of ₹ \\(13\\,000\\) = ₹ \\(520\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "tier": "H",
    "question": "A sum is invested at \\(10\\%\\) a year compound interest for \\(3\\) years. Which ONE statement is true for every sum invested?",
    "options": [
      {
        "text": "The interest earned is the same in each of the three years",
        "correct": false,
        "feedback": "Chose The interest earned is the same in each of the three years. Took the interest to be \\(10\\%\\) of the same sum every year, as in simple interest, but compounding takes \\(10\\%\\) of a larger amount each year. For ₹ \\(1\\,000\\) the interest is ₹ \\(100\\), then ₹ \\(110\\), then ₹ \\(121\\).",
        "misconceptionId": "G8-PERCENT:d12-A"
      },
      {
        "text": "The interest after \\(3\\) years is exactly \\(30\\%\\) of the sum invested",
        "correct": false,
        "feedback": "Chose The interest after \\(3\\) years is exactly \\(30\\%\\) of the sum invested. Added \\(10\\%\\) three times, \\(10 + 10 + 10 = 30\\), which leaves out the interest earned on interest. For ₹ \\(1\\,000\\) the interest is ₹ \\(331\\), which is \\(33.1\\%\\).",
        "misconceptionId": "G8-PERCENT:d12-B"
      },
      {
        "text": "The amount after \\(3\\) years is the sum invested times the multiplier \\(1.331\\)",
        "correct": true,
        "feedback": "Correct. Each year multiplies by \\(1.1\\), so \\(3\\) years multiply by \\(1.1 × 1.1 × 1.1 = 1.331\\), the multiplier for \\(3\\) years, whatever the sum. The amount is the sum times the multiplier \\(1.331\\)."
      },
      {
        "text": "The interest in the third year is exactly \\(10\\%\\) of the sum invested",
        "correct": false,
        "feedback": "Chose The interest in the third year is exactly \\(10\\%\\) of the sum invested. Took the third year's interest on the original sum, but the third year starts from ₹ \\(1\\,210\\) for a sum of ₹ \\(1\\,000\\), and \\(10\\%\\) of ₹ \\(1\\,210\\) = ₹ \\(121\\), which is more than ₹ \\(100\\).",
        "misconceptionId": "G8-PERCENT:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers compound interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d12-A",
        "description": "Chose The interest earned is the same in each of the three years",
        "rootCause": "Percentage Read as a Plain Number — Took the interest to be \\(10\\%\\) of the same sum every year, as in simple interest, but compounding takes \\(10\\%\\) of a larger amount each year.",
        "remediation": "For ₹ \\(1\\,000\\) the interest is ₹ \\(100\\), then ₹ \\(110\\), then ₹ \\(121\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d12-B",
        "description": "Chose The interest after \\(3\\) years is exactly \\(30\\%\\) of the sum invested",
        "rootCause": "Percentage Read as a Plain Number — Added \\(10\\%\\) three times, \\(10 + 10 + 10 = 30\\), which leaves out the interest earned on interest.",
        "remediation": "For ₹ \\(1\\,000\\) the interest is ₹ \\(331\\), which is \\(33.1\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d12-D",
        "description": "Chose The interest in the third year is exactly \\(10\\%\\) of the sum invested",
        "rootCause": "Percentage Read as a Plain Number — Took the third year's interest on the original sum, but the third year starts from ₹ \\(1\\,210\\) for a sum of ₹ \\(1\\,000\\), and \\(10\\%\\) of ₹ \\(1\\,210\\) = ₹ \\(121\\), which is more than ₹ \\(100\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "tier": "T",
    "question": "A bank raises its interest rate from \\(4\\%\\) to \\(7\\%\\) a year. By what percent has the interest rate itself increased?",
    "options": [
      {
        "text": "\\(3\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3\\%\\). Subtracted \\(4\\) from \\(7\\) and gave the \\(3\\) percentage points as a percent change. The \\(3\\) points must be compared with the old rate of \\(4\\): \\(3 ÷ 4 = 0.75\\), which is \\(75\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-A"
      },
      {
        "text": "\\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7\\%\\). Gave the new rate as the increase. The rise is \\(7 − 4 = 3\\) points, and \\(3 ÷ 4 = 0.75\\), so the rate itself has increased by \\(75\\%\\).",
        "misconceptionId": "G8-UNITARY:d13-B"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": true,
        "feedback": "Correct. The rate rises by \\(7 − 4 = 3\\) percentage points, and \\(3 ÷ 4 = 0.75\\), so the interest rate itself has increased by \\(75\\%\\)."
      },
      {
        "text": "\\(175\\%\\)",
        "correct": false,
        "feedback": "Chose \\(175\\%\\). Divided \\(7\\) by \\(4\\), \\(7 ÷ 4 = 1.75\\), and did not take away the \\(100\\%\\). The new rate is \\(175\\%\\) of the old rate, so the increase is \\(75\\%\\).",
        "misconceptionId": "G8-PERCENT:d13-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers percentage points against a percent change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d13-A",
        "description": "Chose \\(3\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(4\\) from \\(7\\) and gave the \\(3\\) percentage points as a percent change.",
        "remediation": "The \\(3\\) points must be compared with the old rate of \\(4\\): \\(3 ÷ 4 = 0.75\\), which is \\(75\\%\\)."
      },
      {
        "misconceptionId": "G8-UNITARY:d13-B",
        "description": "Chose \\(7\\%\\)",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Gave the new rate as the increase.",
        "remediation": "The rise is \\(7 − 4 = 3\\) points, and \\(3 ÷ 4 = 0.75\\), so the rate itself has increased by \\(75\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d13-D",
        "description": "Chose \\(175\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(7\\) by \\(4\\), \\(7 ÷ 4 = 1.75\\), and did not take away the \\(100\\%\\).",
        "remediation": "The new rate is \\(175\\%\\) of the old rate, so the increase is \\(75\\%\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "tier": "T",
    "question": "A trader sells two cupboards for ₹ \\(2\\,400\\) each, one at a profit of \\(20\\%\\) on its cost price and the other at a loss of \\(20\\%\\) on its cost price. What is his overall result?",
    "options": [
      {
        "text": "A loss of ₹ \\(200\\)",
        "correct": true,
        "feedback": "Correct. The first cost is ₹ \\(2\\,400 ÷ 1.2\\) = ₹ \\(2\\,000\\), a gain of ₹ \\(400\\). The second cost is ₹ \\(2\\,400 ÷ 0.8\\) = ₹ \\(3\\,000\\), a loss of ₹ \\(600\\). The loss is bigger than the gain by ₹ \\(600\\) − ₹ \\(400\\) = ₹ \\(200\\), so he loses ₹ \\(200\\) overall."
      },
      {
        "text": "A loss of ₹ \\(600\\)",
        "correct": false,
        "feedback": "Chose A loss of ₹ \\(600\\). Counted only the cupboard sold at a loss: ₹ \\(3\\,000\\) − ₹ \\(2\\,400\\) = ₹ \\(600\\), and left out the gain. The gain of ₹ \\(400\\) on the other cupboard takes ₹ \\(400\\) off the loss.",
        "misconceptionId": "G8-DECALIGN:d14-B"
      },
      {
        "text": "No gain and no loss",
        "correct": false,
        "feedback": "Chose No gain and no loss. Took the \\(20\\%\\) gain and the \\(20\\%\\) loss as cancelling out. They are \\(20\\%\\) of different costs, ₹ \\(2\\,000\\) and ₹ \\(3\\,000\\), so they are ₹ \\(400\\) and ₹ \\(600\\) and do not cancel.",
        "misconceptionId": "G8-PERCENT:d14-C"
      },
      {
        "text": "A gain of ₹ \\(400\\)",
        "correct": false,
        "feedback": "Chose A gain of ₹ \\(400\\). Counted only the cupboard sold at a profit: ₹ \\(2\\,400\\) − ₹ \\(2\\,000\\) = ₹ \\(400\\), and left out the one sold at a loss. Both count, and the loss on the other cupboard is ₹ \\(600\\).",
        "misconceptionId": "G8-DECALIGN:d14-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers two articles sold at one price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-DECALIGN:d14-B",
        "description": "Chose A loss of ₹ \\(600\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted only the cupboard sold at a loss: ₹ \\(3\\,000\\) − ₹ \\(2\\,400\\) = ₹ \\(600\\), and left out the gain.",
        "remediation": "The gain of ₹ \\(400\\) on the other cupboard takes ₹ \\(400\\) off the loss."
      },
      {
        "misconceptionId": "G8-PERCENT:d14-C",
        "description": "Chose No gain and no loss",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(20\\%\\) gain and the \\(20\\%\\) loss as cancelling out.",
        "remediation": "They are \\(20\\%\\) of different costs, ₹ \\(2\\,000\\) and ₹ \\(3\\,000\\), so they are ₹ \\(400\\) and ₹ \\(600\\) and do not cancel."
      },
      {
        "misconceptionId": "G8-DECALIGN:d14-D",
        "description": "Chose A gain of ₹ \\(400\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted only the cupboard sold at a profit: ₹ \\(2\\,400\\) − ₹ \\(2\\,000\\) = ₹ \\(400\\), and left out the one sold at a loss.",
        "remediation": "Both count, and the loss on the other cupboard is ₹ \\(600\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "tier": "T",
    "question": "Shop A takes \\(20\\%\\) off a marked price of ₹ \\(3\\,500\\) and then adds \\(5\\%\\) GST. Shop B adds \\(5\\%\\) GST to ₹ \\(3\\,500\\) and then takes ₹ \\(700\\) off the bill, which is \\(20\\%\\) of the marked price. How much more does Shop B charge than Shop A?",
    "options": [
      {
        "text": "₹ \\(0\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(0\\). Assumed a discount and GST can be taken in either order, which holds when both are percentages of the running amount. Shop B takes a fixed ₹ \\(700\\) off after GST: ₹ \\(2\\,975\\) − ₹ \\(2\\,940\\) = ₹ \\(35\\).",
        "misconceptionId": "G8-PERCENT:d15-A"
      },
      {
        "text": "₹ \\(175\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(175\\). Gave the GST on the marked price, \\(5\\%\\) of ₹ \\(3\\,500\\) = ₹ \\(175\\), as the difference. Both shops charge GST; the difference is ₹ \\(2\\,975\\) − ₹ \\(2\\,940\\) = ₹ \\(35\\).",
        "misconceptionId": "G8-PERCENT:d15-B"
      },
      {
        "text": "₹ \\(20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\). Took the discount rate \\(20\\) as a number of rupees and gave it as the difference. The difference is the GST that Shop A avoids on ₹ \\(700\\): ₹ \\(700 × 0.05\\) = ₹ \\(35\\).",
        "misconceptionId": "G8-RATIOPARTS:d15-C"
      },
      {
        "text": "₹ \\(35\\)",
        "correct": true,
        "feedback": "Correct. Shop A: ₹ \\(3\\,500 × 0.8\\) = ₹ \\(2\\,800\\), and ₹ \\(2\\,800 × 1.05\\) = ₹ \\(2\\,940\\). Shop B: ₹ \\(3\\,500 × 1.05\\) = ₹ \\(3\\,675\\), and ₹ \\(3\\,675\\) − ₹ \\(700\\) = ₹ \\(2\\,975\\). The difference is ₹ \\(2\\,975\\) − ₹ \\(2\\,940\\) = ₹ \\(35\\)."
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a discount and tax in either order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d15-A",
        "description": "Chose ₹ \\(0\\)",
        "rootCause": "Percentage Read as a Plain Number — Assumed a discount and GST can be taken in either order, which holds when both are percentages of the running amount.",
        "remediation": "Shop B takes a fixed ₹ \\(700\\) off after GST: ₹ \\(2\\,975\\) − ₹ \\(2\\,940\\) = ₹ \\(35\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d15-B",
        "description": "Chose ₹ \\(175\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the GST on the marked price, \\(5\\%\\) of ₹ \\(3\\,500\\) = ₹ \\(175\\), as the difference.",
        "remediation": "Both shops charge GST; the difference is ₹ \\(2\\,975\\) − ₹ \\(2\\,940\\) = ₹ \\(35\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:d15-C",
        "description": "Chose ₹ \\(20\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the discount rate \\(20\\) as a number of rupees and gave it as the difference.",
        "remediation": "The difference is the GST that Shop A avoids on ₹ \\(700\\): ₹ \\(700 × 0.05\\) = ₹ \\(35\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "tier": "H",
    "question": "Mohan put in ₹ \\(8\\,000\\) for \\(9\\) months and Nalini put in her money for \\(6\\) months. They shared the profit by investment and time in the ratio \\(4 : 5\\), Mohan to Nalini. How much did Nalini put in?",
    "options": [
      {
        "text": "₹ \\(9\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(9\\,600\\). Turned the shares round to \\(5 : 4\\), so Nalini's product became \\(72\\,000 ÷ 5 × 4 = 57\\,600\\) and \\(57\\,600 ÷ 6 = 9\\,600\\). Mohan has the smaller share, \\(4\\) parts.",
        "misconceptionId": "G8-ROUND:d16-A"
      },
      {
        "text": "₹ \\(15\\,000\\)",
        "correct": true,
        "feedback": "Correct. Mohan's money times months is \\(8\\,000 × 9 = 72\\,000\\), which is \\(4\\) parts, so one part is \\(72\\,000 ÷ 4 = 18\\,000\\). Nalini's \\(5\\) parts are \\(5 × 18\\,000 = 90\\,000\\), and \\(90\\,000 ÷ 6 = 15\\,000\\)."
      },
      {
        "text": "₹ \\(10\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,000\\). Ignored the months, so \\(8\\,000 ÷ 4 = 2\\,000\\) and \\(5 × 2\\,000 = 10\\,000\\), as if both partners had put their money in for the same time.",
        "misconceptionId": "G8-INCOMPLETE:d16-C"
      },
      {
        "text": "₹ \\(12\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\,000\\). Gave Nalini the same product as Mohan, \\(8\\,000 × 9 = 72\\,000\\), and divided by her \\(6\\) months, \\(72\\,000 ÷ 6 = 12\\,000\\), which ignores the shares \\(4 : 5\\).",
        "misconceptionId": "G8-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a share that depends on time; working back to an investment is extended here beyond Stage 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-ROUND:d16-A",
        "description": "Chose ₹ \\(9\\,600\\)",
        "rootCause": "Rounding or Significant Figures Error — Turned the shares round to \\(5 : 4\\), so Nalini's product became \\(72\\,000 ÷ 5 × 4 = 57\\,600\\) and \\(57\\,600 ÷ 6 = 9\\,600\\).",
        "remediation": "Mohan has the smaller share, \\(4\\) parts."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-C",
        "description": "Chose ₹ \\(10\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the months, so \\(8\\,000 ÷ 4 = 2\\,000\\) and \\(5 × 2\\,000 = 10\\,000\\), as if both partners had put their money in for the same time.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d16-D",
        "description": "Chose ₹ \\(12\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Nalini the same product as Mohan, \\(8\\,000 × 9 = 72\\,000\\), and divided by her \\(6\\) months, \\(72\\,000 ÷ 6 = 12\\,000\\), which ignores the shares \\(4 : 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "tier": "H",
    "question": "Isha and Hasan each invest ₹ \\(40\\,000\\) for \\(3\\) years at \\(10\\%\\) a year. Isha is paid simple interest and Hasan compound interest. How much more interest does Hasan earn than Isha?",
    "options": [
      {
        "text": "₹ \\(1\\,240\\)",
        "correct": true,
        "feedback": "Correct. Hasan: ₹ \\(40\\,000 × 1.1\\) = ₹ \\(44\\,000\\), ₹ \\(44\\,000 × 1.1\\) = ₹ \\(48\\,400\\) and ₹ \\(48\\,400 × 1.1\\) = ₹ \\(53\\,240\\), so his interest is ₹ \\(53\\,240\\) − ₹ \\(40\\,000\\) = ₹ \\(13\\,240\\). Isha: \\(3\\) × ₹ \\(4\\,000\\) = ₹ \\(12\\,000\\). The difference is ₹ \\(13\\,240\\) − ₹ \\(12\\,000\\) = ₹ \\(1\\,240\\)."
      },
      {
        "text": "₹ \\(4\\,840\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,840\\). Found only Hasan's third-year interest, \\(10\\%\\) of ₹ \\(48\\,400\\) = ₹ \\(4\\,840\\), and gave it as the extra. Over the \\(3\\) years Hasan earns ₹ \\(13\\,240\\) and Isha ₹ \\(12\\,000\\), so he earns ₹ \\(1\\,240\\) more.",
        "misconceptionId": "G8-PERCENT:d17-B"
      },
      {
        "text": "₹ \\(400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(400\\). Compared the two plans after \\(2\\) years only, ₹ \\(8\\,400\\) − ₹ \\(8\\,000\\) = ₹ \\(400\\), and stopped a year early. After \\(3\\) years the compound interest is ₹ \\(13\\,240\\) and the simple interest ₹ \\(12\\,000\\), a difference of ₹ \\(1\\,240\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-C"
      },
      {
        "text": "₹ \\(13\\,240\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(13\\,240\\). Gave Hasan's compound interest as the difference, ₹ \\(53\\,240\\) − ₹ \\(40\\,000\\) = ₹ \\(13\\,240\\), without taking off Isha's ₹ \\(12\\,000\\). The difference is ₹ \\(13\\,240\\) − ₹ \\(12\\,000\\) = ₹ \\(1\\,240\\).",
        "misconceptionId": "G8-INCOMPLETE:d17-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers comparing compound and simple interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d17-B",
        "description": "Chose ₹ \\(4\\,840\\)",
        "rootCause": "Percentage Read as a Plain Number — Found only Hasan's third-year interest, \\(10\\%\\) of ₹ \\(48\\,400\\) = ₹ \\(4\\,840\\), and gave it as the extra.",
        "remediation": "Over the \\(3\\) years Hasan earns ₹ \\(13\\,240\\) and Isha ₹ \\(12\\,000\\), so he earns ₹ \\(1\\,240\\) more."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-C",
        "description": "Chose ₹ \\(400\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the two plans after \\(2\\) years only, ₹ \\(8\\,400\\) − ₹ \\(8\\,000\\) = ₹ \\(400\\), and stopped a year early.",
        "remediation": "After \\(3\\) years the compound interest is ₹ \\(13\\,240\\) and the simple interest ₹ \\(12\\,000\\), a difference of ₹ \\(1\\,240\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:d17-D",
        "description": "Chose ₹ \\(13\\,240\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Hasan's compound interest as the difference, ₹ \\(53\\,240\\) − ₹ \\(40\\,000\\) = ₹ \\(13\\,240\\), without taking off Isha's ₹ \\(12\\,000\\).",
        "remediation": "The difference is ₹ \\(13\\,240\\) − ₹ \\(12\\,000\\) = ₹ \\(1\\,240\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis and contest slice",
    "tier": "H",
    "question": "How many litres of milk with \\(50\\%\\) cream must be added to \\(10\\) litres of milk with \\(20\\%\\) cream so that the mixture is \\(30\\%\\) cream?",
    "options": [
      {
        "text": "\\(20\\) litres",
        "correct": false,
        "feedback": "Chose \\(20\\) litres. Turned the balance upside down, so that \\(10\\) litres of the \\(20\\%\\) milk met \\(20\\) litres of the \\(50\\%\\) milk: \\(2 + 10 = 12\\) litres of cream in \\(30\\) litres, which is \\(40\\%\\), not \\(30\\%\\).",
        "misconceptionId": "G8-PERCENT:d18-A"
      },
      {
        "text": "\\(10\\) litres",
        "correct": false,
        "feedback": "Chose \\(10\\) litres. Added equal amounts, \\(10\\) litres of each, but then the cream is \\(2 + 5 = 7\\) litres in \\(20\\) litres, which is \\(35\\%\\), not \\(30\\%\\). The \\(50\\%\\) milk must be less than the \\(20\\%\\) milk.",
        "misconceptionId": "G8-PERCENT:d18-B"
      },
      {
        "text": "\\(5\\) litres",
        "correct": true,
        "feedback": "Correct. The \\(20\\%\\) milk is \\(10\\) below the target \\(30\\%\\), and the \\(50\\%\\) milk is \\(20\\) above it. The \\(50\\%\\) milk is twice as far away, so only half as much is needed: \\(10 ÷ 2 = 5\\), which is \\(5\\) litres. Check: \\(2 + 2.5 = 4.5\\) litres of cream in \\(15\\) litres, which is \\(30\\%\\)."
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Gave the amount of the mixture, \\(10 + 5 = 15\\), instead of the amount that was added. The milk added is \\(5\\) litres.",
        "misconceptionId": "G8-WRONGOP:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers balancing a mixture.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d18-A",
        "description": "Chose \\(20\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Turned the balance upside down, so that \\(10\\) litres of the \\(20\\%\\) milk met \\(20\\) litres of the \\(50\\%\\) milk: \\(2 + 10 = 12\\) litres of cream in \\(30\\) litres, which is \\(40\\%\\), not \\(30\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PERCENT:d18-B",
        "description": "Chose \\(10\\) litres",
        "rootCause": "Percentage Read as a Plain Number — Added equal amounts, \\(10\\) litres of each, but then the cream is \\(2 + 5 = 7\\) litres in \\(20\\) litres, which is \\(35\\%\\), not \\(30\\%\\).",
        "remediation": "The \\(50\\%\\) milk must be less than the \\(20\\%\\) milk."
      },
      {
        "misconceptionId": "G8-WRONGOP:d18-D",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Wrong Operation Substituted — Gave the amount of the mixture, \\(10 + 5 = 15\\), instead of the amount that was added.",
        "remediation": "The milk added is \\(5\\) litres."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Percent change and chains",
    "tier": "H",
    "question": "The stock of rice in a shop fell by \\(20\\%\\) on Monday, rose by \\(15\\%\\) on Tuesday and then fell by \\(50\\%\\) on Wednesday. By what percent is Wednesday's stock less than the stock before Monday's fall?",
    "options": [
      {
        "text": "\\(46\\%\\)",
        "correct": false,
        "feedback": "Chose \\(46\\%\\). Stopped at the stock that is left, \\(0.46\\) of the start, and gave it as the fall. The stock left is \\(46\\%\\) of the start, so the fall is \\(100\\% − 46\\% = 54\\%\\).",
        "misconceptionId": "G8-WORKBACK:d19-A"
      },
      {
        "text": "\\(66\\%\\)",
        "correct": false,
        "feedback": "Chose \\(66\\%\\). Treated Tuesday's rise as a fall and multiplied \\(0.8 × 0.85 × 0.5 = 0.34\\). A rise of \\(15\\%\\) uses the multiplier \\(1.15\\), so \\(0.8 × 1.15 × 0.5 = 0.46\\) and the fall is \\(54\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-B"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). Added the signed changes, \\(−20\\% + 15\\% − 50\\% = −55\\%\\). Each change is taken of the stock at that moment, so the multipliers are multiplied: \\(0.8 × 1.15 × 0.5 = 0.46\\), which is a fall of \\(54\\%\\).",
        "misconceptionId": "G8-PERCENT:d19-C"
      },
      {
        "text": "\\(54\\%\\)",
        "correct": true,
        "feedback": "Correct. Take the stock before Monday as \\(1\\). Then \\(1 × 0.8 = 0.8\\), \\(0.8 × 1.15 = 0.92\\) and \\(0.92 × 0.5 = 0.46\\). Wednesday's stock is \\(46\\%\\) of the start, so it is \\(54\\%\\) less than the start."
      }
    ],
    "backward": "Stage 9 Chapter 3, repeated percentage change by multipliers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:d19-A",
        "description": "Chose \\(46\\%\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Stopped at the stock that is left, \\(0.46\\) of the start, and gave it as the fall.",
        "remediation": "The stock left is \\(46\\%\\) of the start, so the fall is \\(100\\% − 46\\% = 54\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-B",
        "description": "Chose \\(66\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Treated Tuesday's rise as a fall and multiplied \\(0.8 × 0.85 × 0.5 = 0.34\\).",
        "remediation": "A rise of \\(15\\%\\) uses the multiplier \\(1.15\\), so \\(0.8 × 1.15 × 0.5 = 0.46\\) and the fall is \\(54\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d19-C",
        "description": "Chose \\(55\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the signed changes, \\(−20\\% + 15\\% − 50\\% = −55\\%\\).",
        "remediation": "Each change is taken of the stock at that moment, so the multipliers are multiplied: \\(0.8 × 1.15 × 0.5 = 0.46\\), which is a fall of \\(54\\%\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "tier": "H",
    "question": "A trader buys a sewing machine for ₹ \\(3\\,000\\) and spends ₹ \\(400\\) on carriage. He marks it so that, after a \\(25\\%\\) discount, he still makes a \\(20\\%\\) profit on his total cost. What is the marked price?",
    "options": [
      {
        "text": "₹ \\(4\\,080\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,080\\). Stopped at the selling price, ₹ \\(3\\,400 × 1.2\\) = ₹ \\(4\\,080\\), so the \\(25\\%\\) discount was never allowed for. The selling price is \\(75\\%\\) of the marked price, so the marked price is ₹ \\(4\\,080 ÷ 0.75\\) = ₹ \\(5\\,440\\).",
        "misconceptionId": "G8-PERCENT:d20-A"
      },
      {
        "text": "₹ \\(5\\,440\\)",
        "correct": true,
        "feedback": "Correct. The total cost is ₹ \\(3\\,000\\) + ₹ \\(400\\) = ₹ \\(3\\,400\\). The selling price is ₹ \\(3\\,400 × 1.2\\) = ₹ \\(4\\,080\\), which is \\(75\\%\\) of the marked price, so the marked price is ₹ \\(4\\,080 ÷ 0.75\\) = ₹ \\(5\\,440\\)."
      },
      {
        "text": "₹ \\(4\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,800\\). Left the carriage out of the cost: ₹ \\(3\\,000 × 1.2\\) = ₹ \\(3\\,600\\), and ₹ \\(3\\,600 ÷ 0.75\\) = ₹ \\(4\\,800\\). The carriage was spent too, so the cost is ₹ \\(3\\,400\\) and the marked price is ₹ \\(5\\,440\\).",
        "misconceptionId": "G8-PCTCHANGE:d20-C"
      },
      {
        "text": "₹ \\(4\\,930\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,930\\). Added the profit and the discount, \\(20 + 25 = 45\\), and raised the total cost by \\(45\\%\\): ₹ \\(3\\,400 × 1.45\\) = ₹ \\(4\\,930\\). The discount comes off the marked price, not the cost, so ₹ \\(4\\,080\\) is divided by \\(0.75\\).",
        "misconceptionId": "G8-PERCENT:d20-D"
      }
    ],
    "backward": "Extended here beyond Stage 9; no Stage 8 or \\(9\\) objective covers a marked price for a stated profit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:d20-A",
        "description": "Chose ₹ \\(4\\,080\\)",
        "rootCause": "Percentage Read as a Plain Number — Stopped at the selling price, ₹ \\(3\\,400 × 1.2\\) = ₹ \\(4\\,080\\), so the \\(25\\%\\) discount was never allowed for.",
        "remediation": "The selling price is \\(75\\%\\) of the marked price, so the marked price is ₹ \\(4\\,080 ÷ 0.75\\) = ₹ \\(5\\,440\\)."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:d20-C",
        "description": "Chose ₹ \\(4\\,800\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Left the carriage out of the cost: ₹ \\(3\\,000 × 1.2\\) = ₹ \\(3\\,600\\), and ₹ \\(3\\,600 ÷ 0.75\\) = ₹ \\(4\\,800\\).",
        "remediation": "The carriage was spent too, so the cost is ₹ \\(3\\,400\\) and the marked price is ₹ \\(5\\,440\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:d20-D",
        "description": "Chose ₹ \\(4\\,930\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the profit and the discount, \\(20 + 25 = 45\\), and raised the total cost by \\(45\\%\\): ₹ \\(3\\,400 × 1.45\\) = ₹ \\(4\\,930\\).",
        "remediation": "The discount comes off the marked price, not the cost, so ₹ \\(4\\,080\\) is divided by \\(0.75\\)."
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
    "question": "The share of students who passed a test fell from \\(50\\%\\) to \\(20\\%\\). By what percent has the pass share itself fallen?",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Took \\(50 − 20 = 30\\) and gave the gap in percentage points as the percent change. The fall of \\(30\\) points must be compared with the starting share of \\(50\\): \\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\).",
        "misconceptionId": "G8-PERCENT:r1-A"
      },
      {
        "text": "\\(150\\%\\)",
        "correct": false,
        "feedback": "Chose \\(150\\%\\). Divided the fall of \\(30\\) points by the new share of \\(20\\), \\(30 ÷ 20 = 1.5\\), but a change is compared with the starting share of \\(50\\). \\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\).",
        "misconceptionId": "G8-COMPARE:r1-B"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": true,
        "feedback": "Correct. The share falls by \\(50 − 20 = 30\\) percentage points, and \\(30 ÷ 50 = 0.6\\), so the pass share itself has fallen by \\(60\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Took the share who did not pass this term, \\(100 − 20 = 80\\), as the fall. That is a share of all the students, not the change in the pass share: the fall is \\(50 − 20 = 30\\) points, and \\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\).",
        "misconceptionId": "G8-RATIOPARTS:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for percentage points against a percent change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r1-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(50 − 20 = 30\\) and gave the gap in percentage points as the percent change.",
        "remediation": "The fall of \\(30\\) points must be compared with the starting share of \\(50\\): \\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\)."
      },
      {
        "misconceptionId": "G8-COMPARE:r1-B",
        "description": "Chose \\(150\\%\\)",
        "rootCause": "Values Not Actually Compared — Divided the fall of \\(30\\) points by the new share of \\(20\\), \\(30 ÷ 20 = 1.5\\), but a change is compared with the starting share of \\(50\\).",
        "remediation": "\\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\)."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r1-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the share who did not pass this term, \\(100 − 20 = 80\\), as the fall.",
        "remediation": "That is a share of all the students, not the change in the pass share: the fall is \\(50 − 20 = 30\\) points, and \\(30 ÷ 50 = 0.6\\), which is \\(60\\%\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A shopkeeper sold a table for ₹ \\(3\\,000\\) and a chair for ₹ \\(2\\,400\\). On the table he gained \\(20\\%\\) of its cost, and on the chair he lost \\(20\\%\\) of its cost. Taking both sales together, what happened?",
    "options": [
      {
        "text": "A gain of ₹ \\(120\\)",
        "correct": false,
        "feedback": "Chose A gain of ₹ \\(120\\). Took each percent on the selling price: \\(20\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(600\\) gain and \\(20\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(480\\) loss, so ₹ \\(600\\) − ₹ \\(480\\) = ₹ \\(120\\). A gain or loss percent is on the cost price, which is ₹ \\(2\\,500\\) for the table and ₹ \\(3\\,000\\) for the chair.",
        "misconceptionId": "G8-PERCENT:r2-A"
      },
      {
        "text": "A loss of ₹ \\(350\\)",
        "correct": false,
        "feedback": "Chose A loss of ₹ \\(350\\). Used the loss multiplier on the table and the gain multiplier on the chair: ₹ \\(3\\,000 ÷ 0.8\\) = ₹ \\(3\\,750\\) and ₹ \\(2\\,400 ÷ 1.2\\) = ₹ \\(2\\,000\\), a cost of ₹ \\(5\\,750\\). A gain needs ÷ \\(1.2\\) and a loss needs ÷ \\(0.8\\), so the costs are ₹ \\(2\\,500\\) and ₹ \\(3\\,000\\).",
        "misconceptionId": "G8-PCTCHANGE:r2-B"
      },
      {
        "text": "No gain and no loss",
        "correct": false,
        "feedback": "Chose No gain and no loss. Took the equal \\(20\\%\\) gain and \\(20\\%\\) loss as cancelling out. They are \\(20\\%\\) of different costs, ₹ \\(2\\,500\\) and ₹ \\(3\\,000\\), so the gain is ₹ \\(500\\), the loss is ₹ \\(600\\) and they do not cancel.",
        "misconceptionId": "G8-PERCENT:r2-C"
      },
      {
        "text": "A loss of ₹ \\(100\\)",
        "correct": true,
        "feedback": "Correct. The table cost ₹ \\(3\\,000 ÷ 1.2\\) = ₹ \\(2\\,500\\) and the chair cost ₹ \\(2\\,400 ÷ 0.8\\) = ₹ \\(3\\,000\\), a total of ₹ \\(5\\,500\\). He received ₹ \\(3\\,000\\) + ₹ \\(2\\,400\\) = ₹ \\(5\\,400\\), so he lost ₹ \\(5\\,500\\) − ₹ \\(5\\,400\\) = ₹ \\(100\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two articles sold at one price.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r2-A",
        "description": "Chose A gain of ₹ \\(120\\)",
        "rootCause": "Percentage Read as a Plain Number — Took each percent on the selling price: \\(20\\%\\) of ₹ \\(3\\,000\\) = ₹ \\(600\\) gain and \\(20\\%\\) of ₹ \\(2\\,400\\) = ₹ \\(480\\) loss, so ₹ \\(600\\) − ₹ \\(480\\) = ₹ \\(120\\).",
        "remediation": "A gain or loss percent is on the cost price, which is ₹ \\(2\\,500\\) for the table and ₹ \\(3\\,000\\) for the chair."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r2-B",
        "description": "Chose A loss of ₹ \\(350\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Used the loss multiplier on the table and the gain multiplier on the chair: ₹ \\(3\\,000 ÷ 0.8\\) = ₹ \\(3\\,750\\) and ₹ \\(2\\,400 ÷ 1.2\\) = ₹ \\(2\\,000\\), a cost of ₹ \\(5\\,750\\).",
        "remediation": "A gain needs ÷ \\(1.2\\) and a loss needs ÷ \\(0.8\\), so the costs are ₹ \\(2\\,500\\) and ₹ \\(3\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r2-C",
        "description": "Chose No gain and no loss",
        "rootCause": "Percentage Read as a Plain Number — Took the equal \\(20\\%\\) gain and \\(20\\%\\) loss as cancelling out.",
        "remediation": "They are \\(20\\%\\) of different costs, ₹ \\(2\\,500\\) and ₹ \\(3\\,000\\), so the gain is ₹ \\(500\\), the loss is ₹ \\(600\\) and they do not cancel."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "A bill of ₹ \\(8\\,400\\) for edible oil is the price plus \\(5\\%\\) GST on the price. What was the price before GST?",
    "options": [
      {
        "text": "₹ \\(8\\,000\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(1.05\\) times the price, so the price is ₹ \\(8\\,400 ÷ 1.05\\) = ₹ \\(8\\,000\\). Check: ₹ \\(8\\,000 × 1.05\\) = ₹ \\(8\\,400\\)."
      },
      {
        "text": "₹ \\(8\\,820\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\,820\\). Treated the bill as the price and put the GST on top: \\(5\\%\\) of ₹ \\(8\\,400\\) = ₹ \\(420\\), and ₹ \\(8\\,400\\) + ₹ \\(420\\) = ₹ \\(8\\,820\\). The GST is already inside the ₹ \\(8\\,400\\), so the price is the bill divided by \\(1.05\\): ₹ \\(8\\,000\\).",
        "misconceptionId": "G8-PERCENT:r3-B"
      },
      {
        "text": "₹ \\(5\\,600\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,600\\). Divided by \\(1.5\\) instead of \\(1.05\\), ₹ \\(8\\,400 ÷ 1.5\\) = ₹ \\(5\\,600\\), reading \\(5\\%\\) as \\(0.5\\). Five percent is \\(0.05\\), so the multiplier is \\(1.05\\) and ₹ \\(8\\,400 ÷ 1.05\\) = ₹ \\(8\\,000\\).",
        "misconceptionId": "G8-PERCENT:r3-C"
      },
      {
        "text": "₹ \\(7\\,980\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(7\\,980\\). Took \\(5\\%\\) off the total, ₹ \\(8\\,400 × 0.95\\) = ₹ \\(7\\,980\\). The \\(5\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.05\\): ₹ \\(8\\,400 ÷ 1.05\\) = ₹ \\(8\\,000\\).",
        "misconceptionId": "G8-PERCENT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the price before GST from a tax-inclusive total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r3-B",
        "description": "Chose ₹ \\(8\\,820\\)",
        "rootCause": "Percentage Read as a Plain Number — Treated the bill as the price and put the GST on top: \\(5\\%\\) of ₹ \\(8\\,400\\) = ₹ \\(420\\), and ₹ \\(8\\,400\\) + ₹ \\(420\\) = ₹ \\(8\\,820\\).",
        "remediation": "The GST is already inside the ₹ \\(8\\,400\\), so the price is the bill divided by \\(1.05\\): ₹ \\(8\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r3-C",
        "description": "Chose ₹ \\(5\\,600\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided by \\(1.5\\) instead of \\(1.05\\), ₹ \\(8\\,400 ÷ 1.5\\) = ₹ \\(5\\,600\\), reading \\(5\\%\\) as \\(0.5\\).",
        "remediation": "Five percent is \\(0.05\\), so the multiplier is \\(1.05\\) and ₹ \\(8\\,400 ÷ 1.05\\) = ₹ \\(8\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r3-D",
        "description": "Chose ₹ \\(7\\,980\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(5\\%\\) off the total, ₹ \\(8\\,400 × 0.95\\) = ₹ \\(7\\,980\\).",
        "remediation": "The \\(5\\%\\) was worked on the price before GST, not on the total, so divide by \\(1.05\\): ₹ \\(8\\,400 ÷ 1.05\\) = ₹ \\(8\\,000\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C3",
    "clusterName": "Tax and bills",
    "question": "Mira's bill came to ₹ \\(2\\,060\\). It was found by adding \\(18\\%\\) GST to the marked price and then taking off a voucher worth \\(15\\%\\) of the marked price. What would she have paid if the voucher had come off the marked price first and the GST been added after?",
    "options": [
      {
        "text": "₹ \\(2\\,060\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,060\\). Assumed the order makes no difference and gave her bill again. The voucher is \\(15\\%\\) of the marked price, so before GST it also saves the GST on it, and the total changes.",
        "misconceptionId": "G8-WORKBACK:r4-A"
      },
      {
        "text": "₹ \\(2\\,006\\)",
        "correct": true,
        "feedback": "Correct. Her bill is the marked price × \\(1.18\\) − the marked price × \\(0.15\\) = marked price × \\(1.03\\), so the marked price is ₹ \\(2\\,060 ÷ 1.03\\) = ₹ \\(2\\,000\\). With the voucher first: ₹ \\(2\\,000 × 0.85\\) = ₹ \\(1\\,700\\), and ₹ \\(1\\,700 × 1.18\\) = ₹ \\(2\\,006\\)."
      },
      {
        "text": "₹ \\(2\\,066.18\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\,066.18\\). Took ₹ \\(2\\,060\\) as the marked price and worked ₹ \\(2\\,060 × 0.85 × 1.18\\) = ₹ \\(2\\,066.18\\). The ₹ \\(2\\,060\\) is her final bill, not the marked price; the marked price is ₹ \\(2\\,060 ÷ 1.03\\) = ₹ \\(2\\,000\\).",
        "misconceptionId": "G8-PCTCHANGE:r4-C"
      },
      {
        "text": "₹ \\(1\\,700\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,700\\). Found the marked price ₹ \\(2\\,000\\) and took the voucher off, ₹ \\(2\\,000\\) − ₹ \\(300\\) = ₹ \\(1\\,700\\), but left out the GST. The GST is added after: ₹ \\(1\\,700 × 1.18\\) = ₹ \\(2\\,006\\).",
        "misconceptionId": "G8-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a coupon taken before and after GST.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WORKBACK:r4-A",
        "description": "Chose ₹ \\(2\\,060\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Assumed the order makes no difference and gave her bill again.",
        "remediation": "The voucher is \\(15\\%\\) of the marked price, so before GST it also saves the GST on it, and the total changes."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r4-C",
        "description": "Chose ₹ \\(2\\,066.18\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Took ₹ \\(2\\,060\\) as the marked price and worked ₹ \\(2\\,060 × 0.85 × 1.18\\) = ₹ \\(2\\,066.18\\).",
        "remediation": "The ₹ \\(2\\,060\\) is her final bill, not the marked price; the marked price is ₹ \\(2\\,060 ÷ 1.03\\) = ₹ \\(2\\,000\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r4-D",
        "description": "Chose ₹ \\(1\\,700\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the marked price ₹ \\(2\\,000\\) and took the voucher off, ₹ \\(2\\,000\\) − ₹ \\(300\\) = ₹ \\(1\\,700\\), but left out the GST.",
        "remediation": "The GST is added after: ₹ \\(1\\,700 × 1.18\\) = ₹ \\(2\\,006\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Compound ratio and partnership",
    "question": "Rakesh put in ₹ \\(7\\,000\\) for \\(6\\) months and Sudha put in her money for \\(5\\) months. Rakesh's share of the profit was ₹ \\(1\\,260\\) and Sudha's was ₹ \\(1\\,890\\). How much did Sudha put in?",
    "options": [
      {
        "text": "₹ \\(1\\,890\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\,890\\). Gave Sudha's ₹ \\(1\\,890\\) share of the profit as her investment, but a share of the profit is a different quantity from the money put in: her money times \\(5\\) months is \\(63\\,000\\), so she put in \\(63\\,000 ÷ 5 = 12\\,600\\).",
        "misconceptionId": "G8-WRONGOP:r5-A"
      },
      {
        "text": "₹ \\(10\\,500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(10\\,500\\). Scaled Rakesh's ₹ \\(7\\,000\\) by the profit ratio \\(1\\,890 ÷ 1\\,260 = 1.5\\) and stopped at \\(7\\,000 × 1.5 = 10\\,500\\), so the \\(6\\) months and \\(5\\) months never entered. Money times months has to be compared.",
        "misconceptionId": "G8-RATIO:r5-B"
      },
      {
        "text": "₹ \\(63\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(63\\,000\\). Found Sudha's money times months, \\(42\\,000 × 1.5 = 63\\,000\\), and gave it as her investment without dividing by her \\(5\\) months.",
        "misconceptionId": "G8-INCOMPLETE:r5-C"
      },
      {
        "text": "₹ \\(12\\,600\\)",
        "correct": true,
        "feedback": "Correct. Rakesh's money times months is \\(7\\,000 × 6 = 42\\,000\\). Sudha's share is \\(1\\,890 ÷ 1\\,260 = 1.5\\) times his, so her product is \\(42\\,000 × 1.5 = 63\\,000\\), and \\(63\\,000 ÷ 5 = 12\\,600\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to an investment from profit shares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-WRONGOP:r5-A",
        "description": "Chose ₹ \\(1\\,890\\)",
        "rootCause": "Wrong Operation Substituted — Gave Sudha's ₹ \\(1\\,890\\) share of the profit as her investment, but a share of the profit is a different quantity from the money put in: her money times \\(5\\) months is \\(63\\,000\\), so she put in \\(63\\,000 ÷ 5 = 12\\,600\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G8-RATIO:r5-B",
        "description": "Chose ₹ \\(10\\,500\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled Rakesh's ₹ \\(7\\,000\\) by the profit ratio \\(1\\,890 ÷ 1\\,260 = 1.5\\) and stopped at \\(7\\,000 × 1.5 = 10\\,500\\), so the \\(6\\) months and \\(5\\) months never entered.",
        "remediation": "Money times months has to be compared."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r5-C",
        "description": "Chose ₹ \\(63\\,000\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Sudha's money times months, \\(42\\,000 × 1.5 = 63\\,000\\), and gave it as her investment without dividing by her \\(5\\) months.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Farida and Gopal each save ₹ \\(32\\,000\\) for \\(3\\) years at \\(5\\%\\) a year. Farida's interest stays in her account each year, but Gopal withdraws his interest every year. After \\(3\\) years, how much more interest has Farida earned than Gopal?",
    "options": [
      {
        "text": "₹ \\(5\\,044\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,044\\). Gave Farida's whole interest as the difference, ₹ \\(37\\,044\\) − ₹ \\(32\\,000\\) = ₹ \\(5\\,044\\), without taking off Gopal's ₹ \\(4\\,800\\). The difference is ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-A"
      },
      {
        "text": "₹ \\(244\\)",
        "correct": true,
        "feedback": "Correct. Farida: ₹ \\(32\\,000 × 1.05\\) = ₹ \\(33\\,600\\), ₹ \\(33\\,600 × 1.05\\) = ₹ \\(35\\,280\\) and ₹ \\(35\\,280 × 1.05\\) = ₹ \\(37\\,044\\), so her interest is ₹ \\(37\\,044\\) − ₹ \\(32\\,000\\) = ₹ \\(5\\,044\\). Gopal: \\(3\\) × ₹ \\(1\\,600\\) = ₹ \\(4\\,800\\). The difference is ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\)."
      },
      {
        "text": "₹ \\(164\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(164\\). Compared the third year's interest with the first year's, \\(5\\%\\) of ₹ \\(35\\,280\\) = ₹ \\(1\\,764\\) and ₹ \\(1\\,764\\) − ₹ \\(1\\,600\\) = ₹ \\(164\\), and stopped at that. The extra over \\(3\\) years is the whole difference of the two totals, ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\).",
        "misconceptionId": "G8-PERCENT:r6-C"
      },
      {
        "text": "₹ \\(4\\,800\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\,800\\). Gave Gopal's interest, \\(3\\) × ₹ \\(1\\,600\\) = ₹ \\(4\\,800\\), which is what Farida earns without any interest on interest. The extra she earns is ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\).",
        "misconceptionId": "G8-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the difference between compound and simple interest over \\(3\\) years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-INCOMPLETE:r6-A",
        "description": "Chose ₹ \\(5\\,044\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Farida's whole interest as the difference, ₹ \\(37\\,044\\) − ₹ \\(32\\,000\\) = ₹ \\(5\\,044\\), without taking off Gopal's ₹ \\(4\\,800\\).",
        "remediation": "The difference is ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r6-C",
        "description": "Chose ₹ \\(164\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the third year's interest with the first year's, \\(5\\%\\) of ₹ \\(35\\,280\\) = ₹ \\(1\\,764\\) and ₹ \\(1\\,764\\) − ₹ \\(1\\,600\\) = ₹ \\(164\\), and stopped at that.",
        "remediation": "The extra over \\(3\\) years is the whole difference of the two totals, ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\)."
      },
      {
        "misconceptionId": "G8-INCOMPLETE:r6-D",
        "description": "Chose ₹ \\(4\\,800\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Gopal's interest, \\(3\\) × ₹ \\(1\\,600\\) = ₹ \\(4\\,800\\), which is what Farida earns without any interest on interest.",
        "remediation": "The extra she earns is ₹ \\(5\\,044\\) − ₹ \\(4\\,800\\) = ₹ \\(244\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A learner finds the amount on ₹ \\(5\\,000\\) at \\(10\\%\\) a year compound interest for \\(2\\) years, then the interest, then the interest as a percent of the sum. Which line contains the first mistake? Line \\(1\\): ₹ \\(5\\,000\\) increased by \\(10\\%\\) is ₹ \\(5\\,500\\) Line \\(2\\): ₹ \\(5\\,500\\) increased by \\(10\\%\\) is ₹ \\(6\\,050\\) Line \\(3\\): ₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\) Line \\(4\\): \\(20\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\)",
    "options": [
      {
        "text": "Line \\(4\\) (\\(20\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\))",
        "correct": true,
        "feedback": "Correct. The interest ₹ \\(1\\,050\\) is \\(21\\%\\) of ₹ \\(5\\,000\\), not \\(20\\%\\), since \\(20\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(1\\,000\\). Line \\(4\\) added the two rates, \\(10 + 10 = 20\\), and left out the interest earned on interest."
      },
      {
        "text": "Line \\(2\\) (₹ \\(5\\,500\\) increased by \\(10\\%\\) is ₹ \\(6\\,050\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (₹ \\(5\\,500\\) increased by \\(10\\%\\) is ₹ \\(6\\,050\\)). Expected another ₹ \\(500\\), but compounding takes \\(10\\%\\) of ₹ \\(5\\,500\\): \\(10\\%\\) of ₹ \\(5\\,500\\) = ₹ \\(550\\) and ₹ \\(5\\,500\\) + ₹ \\(550\\) = ₹ \\(6\\,050\\), so Line \\(2\\) is correct.",
        "misconceptionId": "G8-PERCENT:r7-B"
      },
      {
        "text": "Line \\(3\\) (₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\)). Doubted taking the sum away from the amount, but the interest is the amount less the principal, and ₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\) is right.",
        "misconceptionId": "G8-PCTCHANGE:r7-C"
      },
      {
        "text": "Line \\(1\\) (₹ \\(5\\,000\\) increased by \\(10\\%\\) is ₹ \\(5\\,500\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (₹ \\(5\\,000\\) increased by \\(10\\%\\) is ₹ \\(5\\,500\\)). Doubted the first year, but \\(10\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(500\\) and ₹ \\(5\\,000\\) + ₹ \\(500\\) = ₹ \\(5\\,500\\), so Line \\(1\\) is correct.",
        "misconceptionId": "G8-PERCENT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a bill with two tax slabs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r7-B",
        "description": "Chose Line \\(2\\) (₹ \\(5\\,500\\) increased by \\(10\\%\\) is ₹ \\(6\\,050\\))",
        "rootCause": "Percentage Read as a Plain Number — Expected another ₹ \\(500\\), but compounding takes \\(10\\%\\) of ₹ \\(5\\,500\\): \\(10\\%\\) of ₹ \\(5\\,500\\) = ₹ \\(550\\) and ₹ \\(5\\,500\\) + ₹ \\(550\\) = ₹ \\(6\\,050\\), so Line \\(2\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G8-PCTCHANGE:r7-C",
        "description": "Chose Line \\(3\\) (₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\))",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Doubted taking the sum away from the amount, but the interest is the amount less the principal, and ₹ \\(6\\,050\\) − ₹ \\(5\\,000\\) = ₹ \\(1\\,050\\) is right.",
        "remediation": "Percentage change = change ÷ original × 100. Profit and loss percentages are taken of the cost price; a reverse percentage divides by the multiplier."
      },
      {
        "misconceptionId": "G8-PERCENT:r7-D",
        "description": "Chose Line \\(1\\) (₹ \\(5\\,000\\) increased by \\(10\\%\\) is ₹ \\(5\\,500\\))",
        "rootCause": "Percentage Read as a Plain Number — Doubted the first year, but \\(10\\%\\) of ₹ \\(5\\,000\\) = ₹ \\(500\\) and ₹ \\(5\\,000\\) + ₹ \\(500\\) = ₹ \\(5\\,500\\), so Line \\(1\\) is correct.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "A machine loses \\(20\\%\\) of its value each year, taken on its value at the start of that year. Which ONE statement is true for every starting value after \\(2\\) years?",
    "options": [
      {
        "text": "It has lost \\(40\\%\\) of its starting value",
        "correct": false,
        "feedback": "Chose It has lost \\(40\\%\\) of its starting value. Added the two losses, \\(20 + 20 = 40\\), but the second loss is \\(20\\%\\) of a smaller value. For ₹ \\(1\\,000\\) the value is ₹ \\(800\\) and then ₹ \\(640\\), a loss of \\(36\\%\\).",
        "misconceptionId": "G8-PERCENT:r8-A"
      },
      {
        "text": "It is worth \\(80\\%\\) of its starting value",
        "correct": false,
        "feedback": "Chose It is worth \\(80\\%\\) of its starting value. Applied the \\(20\\%\\) loss once only and stopped, which is the value after one year. A second year takes \\(20\\%\\) off ₹ \\(800\\) = ₹ \\(160\\), leaving ₹ \\(640\\) for a start of ₹ \\(1\\,000\\).",
        "misconceptionId": "G8-PERCENT:r8-B"
      },
      {
        "text": "It is worth \\(64\\%\\) of its starting value",
        "correct": true,
        "feedback": "Correct. Each year multiplies by \\(0.8\\), so \\(2\\) years multiply by \\(0.8 × 0.8 = 0.64\\), and the value is \\(64\\%\\) of the starting value, whatever it was."
      },
      {
        "text": "It has lost the same number of rupees in each of the two years",
        "correct": false,
        "feedback": "Chose It has lost the same number of rupees in each of the two years. Took the loss to be \\(20\\%\\) of the starting value both years, but the second loss is \\(20\\%\\) of a smaller value. For ₹ \\(1\\,000\\) the losses are ₹ \\(200\\) and then ₹ \\(160\\).",
        "misconceptionId": "G8-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the net effect of repeated percentage changes on compound interest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r8-A",
        "description": "Chose It has lost \\(40\\%\\) of its starting value",
        "rootCause": "Percentage Read as a Plain Number — Added the two losses, \\(20 + 20 = 40\\), but the second loss is \\(20\\%\\) of a smaller value.",
        "remediation": "For ₹ \\(1\\,000\\) the value is ₹ \\(800\\) and then ₹ \\(640\\), a loss of \\(36\\%\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-B",
        "description": "Chose It is worth \\(80\\%\\) of its starting value",
        "rootCause": "Percentage Read as a Plain Number — Applied the \\(20\\%\\) loss once only and stopped, which is the value after one year.",
        "remediation": "A second year takes \\(20\\%\\) off ₹ \\(800\\) = ₹ \\(160\\), leaving ₹ \\(640\\) for a start of ₹ \\(1\\,000\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r8-D",
        "description": "Chose It has lost the same number of rupees in each of the two years",
        "rootCause": "Percentage Read as a Plain Number — Took the loss to be \\(20\\%\\) of the starting value both years, but the second loss is \\(20\\%\\) of a smaller value.",
        "remediation": "For ₹ \\(1\\,000\\) the losses are ₹ \\(200\\) and then ₹ \\(160\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Discount, profit and loss with overheads",
    "question": "A stationery shop gives a coupon of \\(40\\%\\) off the marked price and then a second coupon of \\(25\\%\\) off the reduced price. What single discount on the marked price is the same?",
    "options": [
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Added the two discounts, \\(40 + 25 = 65\\), as if both came off the marked price. The second coupon comes off the reduced price, so it takes off less: \\(0.6 × 0.75 = 0.45\\) is paid.",
        "misconceptionId": "G8-RATIOPARTS:r9-A"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": true,
        "feedback": "Correct. The price paid is \\(0.6 × 0.75 = 0.45\\) of the marked price, so the single discount is \\(100 − 45 = 55\\), that is \\(55\\%\\)."
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). Used the rule for two successive rises, \\(40 + 25 + 10 = 75\\), where \\(10\\) is \\(40 × 25 ÷ 100\\), on two discounts. For discounts the part paid is \\(0.6 × 0.75 = 0.45\\), so the discount is \\(100 − 45 = 55\\).",
        "misconceptionId": "G8-RATIOPARTS:r9-C"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Took the second discount off the amount already taken off: \\(25\\%\\) of \\(40\\% = 10\\%\\), so \\(40 + 10 = 50\\). The second coupon is \\(25\\%\\) of the reduced price, which is \\(60\\%\\) of the marked price: \\(0.6 × 0.75 = 0.45\\) is paid.",
        "misconceptionId": "G8-PERCENT:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for two successive discounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-RATIOPARTS:r9-A",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the two discounts, \\(40 + 25 = 65\\), as if both came off the marked price.",
        "remediation": "The second coupon comes off the reduced price, so it takes off less: \\(0.6 × 0.75 = 0.45\\) is paid."
      },
      {
        "misconceptionId": "G8-RATIOPARTS:r9-C",
        "description": "Chose \\(75\\%\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Used the rule for two successive rises, \\(40 + 25 + 10 = 75\\), where \\(10\\) is \\(40 × 25 ÷ 100\\), on two discounts.",
        "remediation": "For discounts the part paid is \\(0.6 × 0.75 = 0.45\\), so the discount is \\(100 − 45 = 55\\)."
      },
      {
        "misconceptionId": "G8-PERCENT:r9-D",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the second discount off the amount already taken off: \\(25\\%\\) of \\(40\\% = 10\\%\\), so \\(40 + 10 = 50\\).",
        "remediation": "The second coupon is \\(25\\%\\) of the reduced price, which is \\(60\\%\\) of the marked price: \\(0.6 × 0.75 = 0.45\\) is paid."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Interest and growth",
    "question": "Karan owes ₹ \\(5\\,000\\) on a loan at \\(10\\%\\) a year, with each year's interest added to what he owes. After \\(2\\) years he owes ₹ \\(6\\,050\\). How much interest was added in the second year alone?",
    "options": [
      {
        "text": "₹ \\(500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(500\\). Took \\(10\\%\\) of the original ₹ \\(5\\,000\\) for the second year, which is the first year's interest. After year \\(1\\) he owes ₹ \\(5\\,500\\), and the second year adds \\(10\\%\\) of ₹ \\(5\\,500\\) = ₹ \\(550\\).",
        "misconceptionId": "G8-PERCENT:r10-A"
      },
      {
        "text": "₹ \\(605\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(605\\). Found a tenth of the closing balance, ₹ \\(6\\,050 ÷ 10\\) = ₹ \\(605\\). A year's interest is charged on the balance at the start of that year, not the end: he owed ₹ \\(5\\,500\\) then, so the interest is ₹ \\(550\\).",
        "misconceptionId": "G8-DECPLACE:r10-B"
      },
      {
        "text": "₹ \\(550\\)",
        "correct": true,
        "feedback": "Correct. After year \\(1\\) he owes ₹ \\(5\\,000 × 1.1\\) = ₹ \\(5\\,500\\), and the second year adds \\(10\\%\\) of ₹ \\(5\\,500\\) = ₹ \\(550\\). Check: ₹ \\(5\\,500\\) + ₹ \\(550\\) = ₹ \\(6\\,050\\)."
      },
      {
        "text": "₹ \\(5\\,500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(5\\,500\\). Stopped at the balance after year \\(1\\), ₹ \\(5\\,000\\) + ₹ \\(500\\) = ₹ \\(5\\,500\\). That is what he owes, not the interest; the second year adds ₹ \\(5\\,500 ÷ 10\\) = ₹ \\(550\\).",
        "misconceptionId": "G8-MULTISTEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the interest of the second year alone.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G8-PERCENT:r10-A",
        "description": "Chose ₹ \\(500\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the original ₹ \\(5\\,000\\) for the second year, which is the first year's interest.",
        "remediation": "After year \\(1\\) he owes ₹ \\(5\\,500\\), and the second year adds \\(10\\%\\) of ₹ \\(5\\,500\\) = ₹ \\(550\\)."
      },
      {
        "misconceptionId": "G8-DECPLACE:r10-B",
        "description": "Chose ₹ \\(605\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Found a tenth of the closing balance, ₹ \\(6\\,050 ÷ 10\\) = ₹ \\(605\\).",
        "remediation": "A year's interest is charged on the balance at the start of that year, not the end: he owed ₹ \\(5\\,500\\) then, so the interest is ₹ \\(550\\)."
      },
      {
        "misconceptionId": "G8-MULTISTEP:r10-D",
        "description": "Chose ₹ \\(5\\,500\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Stopped at the balance after year \\(1\\), ₹ \\(5\\,000\\) + ₹ \\(500\\) = ₹ \\(5\\,500\\).",
        "remediation": "That is what he owes, not the interest; the second year adds ₹ \\(5\\,500 ÷ 10\\) = ₹ \\(550\\)."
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
  title: "Commercial Arithmetic — Speed & Strategy",
  subtitle: "Grade 8 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every commercial arithmetic cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from a total; finding the first mistake in a worked tax or interest calculation; and deciding which statement about percentages is true. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. The timed block is a stretch: finishing every question in the time is not expected. ₹ means rupees. A percentage such as 15% means 15 out of every 100. A multiplier such as 1.05 stands for an increase of 5%. A ratio is written like 3 : 4. A ☐ in a question is an empty box for the number that fits. Numbers of four digits or more have commas, for example ₹ 10,200. Every answer is exact: nothing is rounded. You do not need a calculator, and you may not use one.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
