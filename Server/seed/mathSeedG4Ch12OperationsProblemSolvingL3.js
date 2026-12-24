// Order of Operations and Problem Solving — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch12-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch12OperationsProblemSolvingL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-12-operations-problem-solving";
const CHAPTER_NAME = "Order of Operations and Problem Solving";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Brackets and the order of operations",
  "C2": "One-step and two-step word problems",
  "C3": "Multi-step problems with money and measures",
  "C4": "Strategies and systems",
  "C5": "Checking",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Kavya's quiz sheet has brackets round \\(6\\), a missing sign and \\(3\\). The bracket is then taken away from \\(20\\) to give \\(11\\). Which sign is missing?",
    "options": [
      {
        "text": "×",
        "correct": false,
        "feedback": "Chose ×. Tried \\(20 − (6 × 3) = 2\\), which is less than \\(11\\), because multiplying makes the bracket too big.",
        "misconceptionId": "G4-BRACKETS:w1-A"
      },
      {
        "text": "−",
        "correct": false,
        "feedback": "Chose −. Tried \\(20 − (6 − 3) = 17\\), which is more than \\(11\\), because taking away makes the bracket too small.",
        "misconceptionId": "G4-BRACKETS:w1-B"
      },
      {
        "text": "+",
        "correct": true,
        "feedback": "Correct. \\(20 − 11 = 9\\), so the bracket must be worth \\(9\\), and \\(6 + 3 = 9\\); check \\(20 − (6 + 3) = 11\\)."
      },
      {
        "text": "÷",
        "correct": false,
        "feedback": "Chose ÷. Tried \\(20 − (6 ÷ 3) = 18\\), which is far more than \\(11\\), because dividing makes the bracket too small.",
        "misconceptionId": "G4-BRACKETS:w1-D"
      }
    ],
    "retryHint": "Take \\(11\\) away from \\(20\\) to find what the bracket must be worth, and then see which sign turns \\(6\\) and \\(3\\) into it.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:w1-A",
        "description": "Chose ×",
        "rootCause": "Brackets Not Worked First (Order of Working) — Tried \\(20 − (6 × 3) = 2\\), which is less than \\(11\\), because multiplying makes the bracket too big.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-B",
        "description": "Chose −",
        "rootCause": "Brackets Not Worked First (Order of Working) — Tried \\(20 − (6 − 3) = 17\\), which is more than \\(11\\), because taking away makes the bracket too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:w1-D",
        "description": "Chose ÷",
        "rootCause": "Brackets Not Worked First (Order of Working) — Tried \\(20 − (6 ÷ 3) = 18\\), which is far more than \\(11\\), because dividing makes the bracket too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Sana scored \\(9\\) runs. Ishaan scored \\(4\\) more runs than Sana. The club pays ₹ \\(5\\) for each run. How much does the club pay for both children?",
    "options": [
      {
        "text": "₹ \\(65\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(65\\). Paid only for Ishaan's \\(13\\) runs, \\(13 × 5 = 65\\), and left Sana's runs out.",
        "misconceptionId": "G4-INCOMPLETE:w2-A"
      },
      {
        "text": "₹ \\(45\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(45\\). Paid only for Sana's \\(9\\) runs, \\(9 × 5 = 45\\), and left Ishaan's runs out.",
        "misconceptionId": "G4-INCOMPLETE:w2-B"
      },
      {
        "text": "₹ \\(130\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(130\\). Counted the \\(4\\) more runs as a third lot, \\(9 + 13 + 4 = 26\\), and then \\(26 × 5 = 130\\).",
        "misconceptionId": "G4-COUNT:w2-C"
      },
      {
        "text": "₹ \\(110\\)",
        "correct": true,
        "feedback": "Correct. Ishaan scored \\(9 + 4 = 13\\) runs, together they scored \\(9 + 13 = 22\\) runs, and \\(22 × 5 = 110\\) rupees."
      }
    ],
    "retryHint": "Find Ishaan's runs first, then the runs of both, then the money.",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w2-A",
        "description": "Chose ₹ \\(65\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid only for Ishaan's \\(13\\) runs, \\(13 × 5 = 65\\), and left Sana's runs out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w2-B",
        "description": "Chose ₹ \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid only for Sana's \\(9\\) runs, \\(9 × 5 = 45\\), and left Ishaan's runs out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COUNT:w2-C",
        "description": "Chose ₹ \\(130\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(4\\) more runs as a third lot, \\(9 + 13 + 4 = 26\\), and then \\(26 × 5 = 130\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Priya buys \\(3\\) bus tickets at ₹ \\(35\\) each and pays with ₹ \\(250\\). How much change does she get?",
    "options": [
      {
        "text": "₹ \\(145\\)",
        "correct": true,
        "feedback": "Correct. The tickets cost \\(3 × 35 = 105\\) rupees, and the change is \\(250 − 105 = 145\\) rupees."
      },
      {
        "text": "₹ \\(215\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(215\\). Paid for one ticket only, \\(250 − 35 = 215\\), though \\(3\\) tickets were bought.",
        "misconceptionId": "G4-INCOMPLETE:w3-B"
      },
      {
        "text": "₹ \\(105\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(105\\). Found the cost of the tickets, \\(3 × 35 = 105\\), and gave it as the change.",
        "misconceptionId": "G4-OTHER:w3-C"
      },
      {
        "text": "₹ \\(160\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(160\\). Rounded \\(35\\) down to \\(30\\), worked \\(3 × 30 = 90\\), and \\(250 − 90 = 160\\), giving the estimate as the exact change.",
        "misconceptionId": "G4-ROUND:w3-D"
      }
    ],
    "retryHint": "Find what all the tickets cost, then see how much of the note is left.",
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w3-B",
        "description": "Chose ₹ \\(215\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paid for one ticket only, \\(250 − 35 = 215\\), though \\(3\\) tickets were bought.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w3-C",
        "description": "Chose ₹ \\(105\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Found the cost of the tickets, \\(3 × 35 = 105\\), and gave it as the change.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-ROUND:w3-D",
        "description": "Chose ₹ \\(160\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(35\\) down to \\(30\\), worked \\(3 × 30 = 90\\), and \\(250 − 90 = 160\\), giving the estimate as the exact change.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Priya's farm has \\(4\\) sacks of \\(38\\) kilograms each. Rounding \\(38\\) to the nearest ten first, about how many kilograms is that?",
    "options": [
      {
        "text": "\\(120\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(120\\) kilograms. Rounded \\(38\\) down to \\(30\\) instead of up to \\(40\\), so \\(4 × 30 = 120\\).",
        "misconceptionId": "G4-ROUND:w4-A"
      },
      {
        "text": "\\(160\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(38\\) rounds to \\(40\\), so \\(4 × 40 = 160\\) kilograms."
      },
      {
        "text": "\\(42\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(42\\) kilograms. Added \\(4\\) and \\(38\\) instead of multiplying them, so \\(4 + 38 = 42\\).",
        "misconceptionId": "G4-OPSWAP:w4-C"
      },
      {
        "text": "\\(152\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(152\\) kilograms. Multiplied the exact numbers, \\(4 × 38 = 152\\), but the question asks for an estimate with \\(38\\) rounded first.",
        "misconceptionId": "G4-ESTIMATE:w4-D"
      }
    ],
    "retryHint": "Round \\(38\\) to the nearest ten first, then multiply the rounded number by \\(4\\).",
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w4-A",
        "description": "Chose \\(120\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(38\\) down to \\(30\\) instead of up to \\(40\\), so \\(4 × 30 = 120\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OPSWAP:w4-C",
        "description": "Chose \\(42\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) and \\(38\\) instead of multiplying them, so \\(4 + 38 = 42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-ESTIMATE:w4-D",
        "description": "Chose \\(152\\) kilograms",
        "rootCause": "Estimate and Exact Answer Mixed Up — Multiplied the exact numbers, \\(4 × 38 = 152\\), but the question asks for an estimate with \\(38\\) rounded first.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "A milk can holds \\(40\\) litres. Ravi pours out \\(2\\) buckets of \\(7\\) litres each. How many litres are left in the can?",
    "options": [
      {
        "text": "\\(33\\) litres",
        "correct": false,
        "feedback": "Chose \\(33\\) litres. Took away one bucket only, \\(40 − 7 = 33\\), and did not take away the second bucket.",
        "misconceptionId": "G4-STOPPED:w5-A"
      },
      {
        "text": "\\(54\\) litres",
        "correct": false,
        "feedback": "Chose \\(54\\) litres. Added the milk poured out to the can, \\(14 + 40 = 54\\), where the milk left must be less than \\(40\\) litres.",
        "misconceptionId": "G4-JOINTAKE:w5-B"
      },
      {
        "text": "\\(26\\) litres",
        "correct": true,
        "feedback": "Correct. The buckets hold \\(2 × 7 = 14\\) litres, so \\(40 − 14 = 26\\) litres are left."
      },
      {
        "text": "\\(14\\) litres",
        "correct": false,
        "feedback": "Chose \\(14\\) litres. Multiplied \\(2 × 7 = 14\\) for the milk poured out and gave that as the milk left.",
        "misconceptionId": "G4-OTHER:w5-D"
      }
    ],
    "retryHint": "First find how much milk the buckets take out, then think about what is left in the can.",
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w5-A",
        "description": "Chose \\(33\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away one bucket only, \\(40 − 7 = 33\\), and did not take away the second bucket.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-JOINTAKE:w5-B",
        "description": "Chose \\(54\\) litres",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the milk poured out to the can, \\(14 + 40 = 54\\), where the milk left must be less than \\(40\\) litres.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-OTHER:w5-D",
        "description": "Chose \\(14\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied \\(2 × 7 = 14\\) for the milk poured out and gave that as the milk left.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Asha's maths exam lasts \\(95\\) minutes. How long is that in hours and minutes?",
    "options": [
      {
        "text": "\\(9\\) hours \\(5\\) minutes",
        "correct": false,
        "feedback": "Chose \\(9\\) hours \\(5\\) minutes. Read the digits \\(9\\) and \\(5\\) of the number \\(95\\) as separate hours and minutes.",
        "misconceptionId": "G4-TIME:w6-A"
      },
      {
        "text": "\\(1\\) hour \\(5\\) minutes",
        "correct": false,
        "feedback": "Chose \\(1\\) hour \\(5\\) minutes. Took \\(90\\) minutes away as if an hour had \\(90\\) minutes, \\(95 − 90 = 5\\), so the minutes left are wrong.",
        "misconceptionId": "G4-TIME:w6-B"
      },
      {
        "text": "\\(2\\) hours \\(35\\) minutes",
        "correct": false,
        "feedback": "Chose \\(2\\) hours \\(35\\) minutes. Counted the \\(35\\) leftover minutes as a second hour as well as keeping the \\(35\\) minutes, \\(1 + 1 = 2\\) hours.",
        "misconceptionId": "G4-COUNT:w6-C"
      },
      {
        "text": "\\(1\\) hour \\(35\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(60\\) minutes make \\(1\\) hour, and \\(95 − 60 = 35\\) minutes are left, so \\(95\\) minutes is \\(1\\) hour \\(35\\) minutes."
      }
    ],
    "retryHint": "Take away one whole hour of \\(60\\) minutes and see what is left over.",
    "backward": "Time and the calendar, from Chapter 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TIME:w6-A",
        "description": "Chose \\(9\\) hours \\(5\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Read the digits \\(9\\) and \\(5\\) of the number \\(95\\) as separate hours and minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G4-TIME:w6-B",
        "description": "Chose \\(1\\) hour \\(5\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(90\\) minutes away as if an hour had \\(90\\) minutes, \\(95 − 90 = 5\\), so the minutes left are wrong.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G4-COUNT:w6-C",
        "description": "Chose \\(2\\) hours \\(35\\) minutes",
        "rootCause": "Counting Off-By-One — Counted the \\(35\\) leftover minutes as a second hour as well as keeping the \\(35\\) minutes, \\(1 + 1 = 2\\) hours.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Meera's school play starts at \\(4{:}30\\) p.m. The first act lasts \\(25\\) minutes and the second act lasts \\(35\\) minutes. At what time does the play end?",
    "options": [
      {
        "text": "\\(5{:}30\\) p.m.",
        "correct": true,
        "feedback": "Correct. The acts take \\(25 + 35 = 60\\) minutes, which is \\(1\\) hour, so the play ends \\(1\\) hour after \\(4{:}30\\) p.m., at \\(5{:}30\\) p.m."
      },
      {
        "text": "\\(5{:}05\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}05\\) p.m. Added the second act only, \\(35\\) minutes, and did not add the first act's \\(25\\) minutes.",
        "misconceptionId": "G4-STOPPED:w7-B"
      },
      {
        "text": "\\(5{:}20\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}20\\) p.m. Counted the first act twice, \\(25 + 25 = 50\\) minutes, instead of adding the \\(35\\) minutes of the second act.",
        "misconceptionId": "G4-OPSWAP:w7-C"
      },
      {
        "text": "\\(4{:}55\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(4{:}55\\) p.m. Added the first act only, \\(25\\) minutes, and did not add the second act's \\(35\\) minutes.",
        "misconceptionId": "G4-STOPPED:w7-D"
      }
    ],
    "retryHint": "Add the two acts in minutes first, then count that time on from the start of the play.",
    "backward": "Time and the calendar, from Chapter 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w7-B",
        "description": "Chose \\(5{:}05\\) p.m.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the second act only, \\(35\\) minutes, and did not add the first act's \\(25\\) minutes.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OPSWAP:w7-C",
        "description": "Chose \\(5{:}20\\) p.m.",
        "rootCause": "Wrong Operation Substituted — Counted the first act twice, \\(25 + 25 = 50\\) minutes, instead of adding the \\(35\\) minutes of the second act.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:w7-D",
        "description": "Chose \\(4{:}55\\) p.m.",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the first act only, \\(25\\) minutes, and did not add the second act's \\(35\\) minutes.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Meera measures a floor that is \\(8\\) metres long and \\(5\\) metres wide. How far is it once all the way round the floor?",
    "options": [
      {
        "text": "\\(13\\) metres",
        "correct": false,
        "feedback": "Chose \\(13\\) metres. Added the length and the width, \\(8 + 5 = 13\\), and never doubled it for the other two sides.",
        "misconceptionId": "G4-STOPPED:w8-A"
      },
      {
        "text": "\\(26\\) metres",
        "correct": true,
        "feedback": "Correct. The two sides added are \\((8 + 5) = 13\\) metres, and both pairs of sides make \\(13 × 2 = 26\\) metres."
      },
      {
        "text": "\\(18\\) metres",
        "correct": false,
        "feedback": "Chose \\(18\\) metres. Ignored the brackets, \\(5 × 2 = 10\\) and \\(8 + 10 = 18\\), so the length was counted only once.",
        "misconceptionId": "G4-BRACKETS:w8-C"
      },
      {
        "text": "\\(40\\) metres",
        "correct": false,
        "feedback": "Chose \\(40\\) metres. Multiplied the length by the width, \\(8 × 5 = 40\\), which is the area and not a distance round the floor.",
        "misconceptionId": "G4-ROUND:w8-D"
      }
    ],
    "retryHint": "Go round the floor side by side and think how many lengths and how many widths you pass.",
    "backward": "Perimeter and area, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w8-A",
        "description": "Chose \\(13\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the length and the width, \\(8 + 5 = 13\\), and never doubled it for the other two sides.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-BRACKETS:w8-C",
        "description": "Chose \\(18\\) metres",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(5 × 2 = 10\\) and \\(8 + 10 = 18\\), so the length was counted only once.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-ROUND:w8-D",
        "description": "Chose \\(40\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the length by the width, \\(8 × 5 = 40\\), which is the area and not a distance round the floor.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Sneha's notebook has \\((7 + 5) × 4\\) for the cost of four sets of items. Which calculation has the same value?",
    "options": [
      {
        "text": "\\(7 × 4 + 5\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 4 + 5\\). Multiplied only the \\(7\\) by \\(4\\), \\(7 × 4 = 28\\), and then added \\(5\\), \\(28 + 5 = 33\\), so the \\(5\\) never gets multiplied by \\(4\\).",
        "misconceptionId": "G4-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(7 × 4 + 5 × 4\\)",
        "correct": true,
        "feedback": "Correct. \\((7 + 5) × 4 = 48\\), and sharing the \\(4\\) between the two numbers, \\(7 × 4 = 28\\) and \\(5 × 4 = 20\\), gives \\(28 + 20 = 48\\)."
      },
      {
        "text": "\\(7 + 5 × 4\\)",
        "correct": false,
        "feedback": "Chose \\(7 + 5 × 4\\). Dropped the brackets, so \\(5 × 4 = 20\\) is worked first and \\(7 + 20 = 27\\), which is not \\(48\\).",
        "misconceptionId": "G4-BRACKETS:d1-C"
      },
      {
        "text": "\\(7 × 5 + 4\\)",
        "correct": false,
        "feedback": "Chose \\(7 × 5 + 4\\). Multiplied the two numbers that were inside the bracket, \\(7 × 5 = 35\\), and then added the \\(4\\), \\(35 + 4 = 39\\).",
        "misconceptionId": "G4-BRACKETS:d1-D"
      }
    ],
    "backward": "Multiples and factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d1-A",
        "description": "Chose \\(7 × 4 + 5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the \\(7\\) by \\(4\\), \\(7 × 4 = 28\\), and then added \\(5\\), \\(28 + 5 = 33\\), so the \\(5\\) never gets multiplied by \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-C",
        "description": "Chose \\(7 + 5 × 4\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Dropped the brackets, so \\(5 × 4 = 20\\) is worked first and \\(7 + 20 = 27\\), which is not \\(48\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d1-D",
        "description": "Chose \\(7 × 5 + 4\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Multiplied the two numbers that were inside the bracket, \\(7 × 5 = 35\\), and then added the \\(4\\), \\(35 + 4 = 39\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Asha's library had some books. It bought as many again, gave \\(8\\) books to a school and then received \\(5\\) books. Now it has \\(51\\) books. How many books did it start with?",
    "options": [
      {
        "text": "\\(27\\) books",
        "correct": true,
        "feedback": "Correct. Undo in the reverse order: take away \\(5\\), \\(51 − 5 = 46\\), add back \\(8\\), \\(46 + 8 = 54\\), then halve, \\(54 ÷ 2 = 27\\) books."
      },
      {
        "text": "\\(46\\) books",
        "correct": false,
        "feedback": "Chose \\(46\\) books. Undid only the last step, \\(51 − 5 = 46\\), and stopped there.",
        "misconceptionId": "G4-STOPPED:d2-B"
      },
      {
        "text": "\\(19\\) books",
        "correct": false,
        "feedback": "Chose \\(19\\) books. Took away the \\(8\\) instead of adding it back, \\(46 − 8 = 38\\), and then halved, \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G4-OPSWAP:d2-C"
      },
      {
        "text": "\\(54\\) books",
        "correct": false,
        "feedback": "Chose \\(54\\) books. Undid the last two steps, \\(51 − 5 = 46\\) and \\(46 + 8 = 54\\), and never halved to undo buying as many again.",
        "misconceptionId": "G4-STOPPED:d2-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d2-B",
        "description": "Chose \\(46\\) books",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Undid only the last step, \\(51 − 5 = 46\\), and stopped there.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OPSWAP:d2-C",
        "description": "Chose \\(19\\) books",
        "rootCause": "Wrong Operation Substituted — Took away the \\(8\\) instead of adding it back, \\(46 − 8 = 38\\), and then halved, \\(38 ÷ 2 = 19\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d2-D",
        "description": "Chose \\(54\\) books",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Undid the last two steps, \\(51 − 5 = 46\\) and \\(46 + 8 = 54\\), and never halved to undo buying as many again.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "The canteen has \\(5\\) boxes of \\(12\\) laddus. It sells \\(9\\) laddus in the morning and \\(7\\) in the evening. Ananya writes \\(5 × 12 − 9 + 7\\) for the laddus left. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because \\(5 × 12\\) is worked first and then the laddus are taken away",
        "correct": false,
        "feedback": "Chose Yes, because \\(5 × 12\\) is worked first. Worked \\(5 × 12 = 60\\), then \\(60 − 9 = 51\\) and \\(51 + 7 = 58\\), so the \\(7\\) sold laddus were added back.",
        "misconceptionId": "G4-OTHER:d3-A"
      },
      {
        "text": "No, because \\(5 × 12\\) must be worked last",
        "correct": false,
        "feedback": "Chose No, because \\(5 × 12\\) must be worked last. Worked the take-aways first, \\(12 − 9 = 3\\) and \\(3 + 7 = 10\\), then \\(5 × 10 = 50\\), which is not the \\(44\\) left either.",
        "misconceptionId": "G4-OTHER:d3-B"
      },
      {
        "text": "Yes, because the laddus sold are taken away one after the other",
        "correct": false,
        "feedback": "Chose Yes, because the laddus sold are taken away one after the other. Took \\(9\\) away and then \\(7\\) away in the story, but her sentence adds the \\(7\\), and \\(60 − 9 + 7 = 58\\) is not the \\(44\\) left.",
        "misconceptionId": "G4-STORY:d3-C"
      },
      {
        "text": "No, because the \\(9\\) and the \\(7\\) sold must be added first, as \\((9 + 7)\\)",
        "correct": true,
        "feedback": "Correct. Both sales are taken away, so the sentence is \\(5 × 12 − (9 + 7) = 44\\), while hers gives \\(60 − 9 + 7 = 58\\)."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d3-A",
        "description": "Chose Yes, because \\(5 × 12\\) is worked first and then the laddus are taken away",
        "rootCause": "Not Yet Grouped (Grade 4) — Because \\(5 × 12\\) is worked first.",
        "remediation": "Worked \\(5 × 12 = 60\\), then \\(60 − 9 = 51\\) and \\(51 + 7 = 58\\), so the \\(7\\) sold laddus were added back."
      },
      {
        "misconceptionId": "G4-OTHER:d3-B",
        "description": "Chose No, because \\(5 × 12\\) must be worked last",
        "rootCause": "Not Yet Grouped (Grade 4) — Worked the take-aways first, \\(12 − 9 = 3\\) and \\(3 + 7 = 10\\), then \\(5 × 10 = 50\\), which is not the \\(44\\) left either.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STORY:d3-C",
        "description": "Chose Yes, because the laddus sold are taken away one after the other",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Took \\(9\\) away and then \\(7\\) away in the story, but her sentence adds the \\(7\\), and \\(60 − 9 + 7 = 58\\) is not the \\(44\\) left.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Meera sells \\(38\\) tickets at ₹ \\(52\\) each and says the fair earns about ₹ \\(200\\). Is she right, and why?",
    "options": [
      {
        "text": "Yes, because \\(4 × 5 = 20\\) and a zero makes it \\(200\\)",
        "correct": false,
        "feedback": "Chose Yes, with \\(4 × 5 = 20\\). Rounded to \\(4\\) tens and \\(5\\) tens, multiplied \\(4 × 5 = 20\\) and added one zero, but \\(40 × 50\\) has two zeros after the \\(20\\), so it is \\(2\\),\\(000\\).",
        "misconceptionId": "G4-ROUND:d4-A"
      },
      {
        "text": "Yes, because \\(40 × 5 = 200\\)",
        "correct": false,
        "feedback": "Chose Yes, with \\(40 × 5\\). Used \\(5\\) in place of \\(52\\) instead of the rounded \\(50\\), so \\(40 × 5 = 200\\) came out ten times too small.",
        "misconceptionId": "G4-ROUND:d4-B"
      },
      {
        "text": "No, because \\(40 × 50 = 2\\),\\(000\\), which is far more than ₹ \\(200\\)",
        "correct": true,
        "feedback": "Correct. \\(38\\) rounds to \\(40\\) and \\(52\\) rounds to \\(50\\), so \\(40 × 50 = 2\\),\\(000\\), which is far more than ₹ \\(200\\)."
      },
      {
        "text": "No, because \\(30 × 50 = 1\\),\\(500\\), so about ₹ \\(1\\),\\(500\\) is earned",
        "correct": false,
        "feedback": "Chose No, with \\(30 × 50\\). Rounded \\(38\\) down to \\(30\\) instead of up to \\(40\\), so the estimate came to \\(30 × 50 = 1\\),\\(500\\); rounding to \\(40\\) gives \\(2\\),\\(000\\).",
        "misconceptionId": "G4-ROUND:d4-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d4-A",
        "description": "Chose Yes, because \\(4 × 5 = 20\\) and a zero makes it \\(200\\)",
        "rootCause": "Rounding or Significant Figures Error — With \\(4 × 5 = 20\\).",
        "remediation": "Rounded to \\(4\\) tens and \\(5\\) tens, multiplied \\(4 × 5 = 20\\) and added one zero, but \\(40 × 50\\) has two zeros after the \\(20\\), so it is \\(2\\),\\(000\\)."
      },
      {
        "misconceptionId": "G4-ROUND:d4-B",
        "description": "Chose Yes, because \\(40 × 5 = 200\\)",
        "rootCause": "Rounding or Significant Figures Error — With \\(40 × 5\\).",
        "remediation": "Used \\(5\\) in place of \\(52\\) instead of the rounded \\(50\\), so \\(40 × 5 = 200\\) came out ten times too small."
      },
      {
        "misconceptionId": "G4-ROUND:d4-D",
        "description": "Chose No, because \\(30 × 50 = 1\\),\\(500\\), so about ₹ \\(1\\),\\(500\\) is earned",
        "rootCause": "Rounding or Significant Figures Error — With \\(30 × 50\\).",
        "remediation": "Rounded \\(38\\) down to \\(30\\) instead of up to \\(40\\), so the estimate came to \\(30 × 50 = 1\\),\\(500\\); rounding to \\(40\\) gives \\(2\\),\\(000\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Rohan has a drum of \\(220\\) litres of milk. He fills \\(3\\) cans of \\(20\\) litres each. He pours the rest into bottles of \\(2\\) litres. How many bottles does he fill?",
    "options": [
      {
        "text": "\\(160\\) bottles",
        "correct": false,
        "feedback": "Chose \\(160\\) bottles. Found the milk left, \\(220 − 60 = 160\\) litres, and gave the litres as the number of bottles without dividing by \\(2\\).",
        "misconceptionId": "G4-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(110\\) bottles",
        "correct": false,
        "feedback": "Chose \\(110\\) bottles. Divided the whole drum into bottles, \\(220 ÷ 2 = 110\\), and forgot the milk that went into the cans.",
        "misconceptionId": "G4-OTHER:d5-B"
      },
      {
        "text": "\\(80\\) bottles",
        "correct": true,
        "feedback": "Correct. The cans take \\(3 × 20 = 60\\) litres, the rest is \\(220 − 60 = 160\\) litres, and \\(160 ÷ 2 = 80\\) bottles."
      },
      {
        "text": "\\(100\\) bottles",
        "correct": false,
        "feedback": "Chose \\(100\\) bottles. Took out one can only, \\(220 − 20 = 200\\), and then \\(200 ÷ 2 = 100\\), which forgets the other two cans.",
        "misconceptionId": "G4-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d5-A",
        "description": "Chose \\(160\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the milk left, \\(220 − 60 = 160\\) litres, and gave the litres as the number of bottles without dividing by \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d5-B",
        "description": "Chose \\(110\\) bottles",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the whole drum into bottles, \\(220 ÷ 2 = 110\\), and forgot the milk that went into the cans.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-D",
        "description": "Chose \\(100\\) bottles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took out one can only, \\(220 − 20 = 200\\), and then \\(200 ÷ 2 = 100\\), which forgets the other two cans.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "At school, Ravi's bell rings every \\(6\\) minutes and Asha's bell rings every \\(9\\) minutes. They ring together at \\(9{:}00\\) a.m. How many more times do they ring together in the next \\(100\\) minutes?",
    "options": [
      {
        "text": "\\(5\\) times",
        "correct": true,
        "feedback": "Correct. The multiples of \\(6\\) and \\(9\\) first meet at \\(18\\), and the multiples of \\(18\\) up to \\(100\\) are \\(18\\), \\(36\\), \\(54\\), \\(72\\) and \\(90\\), which is \\(5\\) times."
      },
      {
        "text": "\\(27\\) times",
        "correct": false,
        "feedback": "Chose \\(27\\) times. Added the rings of the two bells, \\(16 + 11 = 27\\), which counts each bell separately and not the times they ring together.",
        "misconceptionId": "G4-WRONGOP:d6-B"
      },
      {
        "text": "\\(16\\) times",
        "correct": false,
        "feedback": "Chose \\(16\\) times. Listed only the multiples of \\(6\\) up to \\(100\\), \\(6\\), \\(12\\), \\(18\\) and so on to \\(96\\), which is \\(16\\) numbers, and ignored the other bell.",
        "misconceptionId": "G4-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(1\\) time",
        "correct": false,
        "feedback": "Chose \\(1\\) time. Multiplied \\(6 × 9 = 54\\) and took it as the first time they ring together, so only the \\(54\\) fits within \\(100\\) minutes.",
        "misconceptionId": "G4-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Multiples and factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d6-B",
        "description": "Chose \\(27\\) times",
        "rootCause": "Wrong Operation Substituted — Added the rings of the two bells, \\(16 + 11 = 27\\), which counts each bell separately and not the times they ring together.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-C",
        "description": "Chose \\(16\\) times",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Listed only the multiples of \\(6\\) up to \\(100\\), \\(6\\), \\(12\\), \\(18\\) and so on to \\(96\\), which is \\(16\\) numbers, and ignored the other bell.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d6-D",
        "description": "Chose \\(1\\) time",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6 × 9 = 54\\) and took it as the first time they ring together, so only the \\(54\\) fits within \\(100\\) minutes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Ananya says \\(20 − (8 − 3)\\) gives the same answer as \\((20 − 8) − 3\\). Is she right, and why?",
    "options": [
      {
        "text": "Yes, because both use the same numbers and signs.",
        "correct": false,
        "feedback": "Chose Yes. Compared only the numbers and signs and never worked out either answer, but \\(20 − 5 = 15\\) and \\(12 − 3 = 9\\) are different.",
        "misconceptionId": "G4-INCOMPLETE:d7-A"
      },
      {
        "text": "No, because the first gives \\(15\\) and the second gives \\(9\\).",
        "correct": true,
        "feedback": "Correct. In the first, \\(8 − 3 = 5\\) and \\(20 − 5 = 15\\); in the second, \\(20 − 8 = 12\\) and \\(12 − 3 = 9\\); \\(15\\) is not \\(9\\)."
      },
      {
        "text": "No, because the first gives \\(9\\) and the second gives \\(15\\).",
        "correct": false,
        "feedback": "Chose No, with the answers swapped. Worked \\(20 − 5 = 15\\) and \\(12 − 3 = 9\\) correctly, but wrote \\(9\\) against the first calculation and \\(15\\) against the second.",
        "misconceptionId": "G4-OTHER:d7-C"
      },
      {
        "text": "Yes, because both give \\(9\\).",
        "correct": false,
        "feedback": "Chose Yes. Dropped the brackets and subtracted from the left, \\(20 − 8 = 12\\) and \\(12 − 3 = 9\\), so the first calculation was also given \\(9\\) instead of \\(20 − 5\\).",
        "misconceptionId": "G4-BRACKETS:d7-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d7-A",
        "description": "Chose Yes, because both use the same numbers and signs.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the numbers and signs and never worked out either answer, but \\(20 − 5 = 15\\) and \\(12 − 3 = 9\\) are different.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d7-C",
        "description": "Chose No, because the first gives \\(9\\) and the second gives \\(15\\).",
        "rootCause": "Not Yet Grouped (Grade 4) — With the answers swapped.",
        "remediation": "Worked \\(20 − 5 = 15\\) and \\(12 − 3 = 9\\) correctly, but wrote \\(9\\) against the first calculation and \\(15\\) against the second."
      },
      {
        "misconceptionId": "G4-BRACKETS:d7-D",
        "description": "Chose Yes, because both give \\(9\\).",
        "rootCause": "Brackets Not Worked First (Order of Working) — Dropped the brackets and subtracted from the left, \\(20 − 8 = 12\\) and \\(12 − 3 = 9\\), so the first calculation was also given \\(9\\) instead of \\(20 − 5\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Aarav scored \\(24\\) runs. Kabir scored \\(9\\) more than Aarav. The team made \\(102\\) runs, and the other \\(3\\) batters shared the rest equally. How many runs did each of them score?",
    "options": [
      {
        "text": "\\(26\\) runs",
        "correct": false,
        "feedback": "Chose \\(26\\) runs. Used only Aarav's score, \\(102 − 24 = 78\\) and \\(78 ÷ 3 = 26\\), and forgot Kabir's runs.",
        "misconceptionId": "G4-INCOMPLETE:d8-A"
      },
      {
        "text": "\\(45\\) runs",
        "correct": false,
        "feedback": "Chose \\(45\\) runs. Found the runs that were left, \\(102 − 57 = 45\\), and forgot to share them among the \\(3\\) batters.",
        "misconceptionId": "G4-STOPPED:d8-B"
      },
      {
        "text": "\\(12\\) runs",
        "correct": false,
        "feedback": "Chose \\(12\\) runs. Counted the \\(9\\) more as a third score, \\(24 + 33 + 9 = 66\\), and then \\(102 − 66 = 36\\) and \\(36 ÷ 3 = 12\\).",
        "misconceptionId": "G4-COUNT:d8-C"
      },
      {
        "text": "\\(15\\) runs",
        "correct": true,
        "feedback": "Correct. Kabir scored \\(24 + 9 = 33\\), the two together \\(24 + 33 = 57\\), the rest \\(102 − 57 = 45\\), and \\(45 ÷ 3 = 15\\) runs each."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d8-A",
        "description": "Chose \\(26\\) runs",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only Aarav's score, \\(102 − 24 = 78\\) and \\(78 ÷ 3 = 26\\), and forgot Kabir's runs.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d8-B",
        "description": "Chose \\(45\\) runs",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the runs that were left, \\(102 − 57 = 45\\), and forgot to share them among the \\(3\\) batters.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-COUNT:d8-C",
        "description": "Chose \\(12\\) runs",
        "rootCause": "Counting Off-By-One — Counted the \\(9\\) more as a third score, \\(24 + 33 + 9 = 66\\), and then \\(102 − 66 = 36\\) and \\(36 ÷ 3 = 12\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "At a cricket camp, Kabir counts \\(4\\) teams of \\(11\\) players. Then \\(6\\) players leave and \\(9\\) new players join. Each player pays ₹ \\(50\\) a day. Which number is not needed to find how many players are at the camp now?",
    "options": [
      {
        "text": "the \\(4\\) teams",
        "correct": false,
        "feedback": "Chose the \\(4\\) teams. Multiplied the teams by the \\(11\\) players in each, \\(4 × 11 = 44\\), so the number of teams is needed.",
        "misconceptionId": "G4-OTHER:d9-A"
      },
      {
        "text": "the \\(6\\) players who leave",
        "correct": false,
        "feedback": "Chose the \\(6\\) players who leave. Took them away from the \\(44\\) players, \\(44 − 6 = 38\\), so they are needed.",
        "misconceptionId": "G4-OTHER:d9-B"
      },
      {
        "text": "the \\(9\\) new players",
        "correct": false,
        "feedback": "Chose the \\(9\\) new players. Added them to the \\(38\\) players who stay, \\(38 + 9 = 47\\), so they are needed.",
        "misconceptionId": "G4-OTHER:d9-C"
      },
      {
        "text": "the ₹ \\(50\\) each player pays",
        "correct": true,
        "feedback": "Correct. The players are \\(4 × 11 = 44\\), then \\(44 − 6 = 38\\), and \\(38 + 9 = 47\\), and the ₹ \\(50\\) is never used."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d9-A",
        "description": "Chose the \\(4\\) teams",
        "rootCause": "Not Yet Grouped (Grade 4) — Multiplied the teams by the \\(11\\) players in each, \\(4 × 11 = 44\\), so the number of teams is needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d9-B",
        "description": "Chose the \\(6\\) players who leave",
        "rootCause": "Not Yet Grouped (Grade 4) — Took them away from the \\(44\\) players, \\(44 − 6 = 38\\), so they are needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d9-C",
        "description": "Chose the \\(9\\) new players",
        "rootCause": "Not Yet Grouped (Grade 4) — Added them to the \\(38\\) players who stay, \\(38 + 9 = 47\\), so they are needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Dev works out his savings after \\(3\\) weeks in rupees as \\((45 − 15) × 3 + 20\\). Step 1: \\(45 − 15 = 30\\). Step 2: \\(30 + 20 = 50\\). Step 3: \\(50 × 3 = 150\\). Which step is wrong?",
    "options": [
      {
        "text": "Step 1, where \\(45 − 15\\) is worked",
        "correct": false,
        "feedback": "Chose Step 1. The bracket is worked first and \\(45 − 15 = 30\\) is right, so this step is not the error.",
        "misconceptionId": "G4-BRACKETS:d10-A"
      },
      {
        "text": "Step 3, where \\(50 × 3\\) is worked",
        "correct": false,
        "feedback": "Chose Step 3. Found the answer \\(150\\) too large and blamed the last line, yet \\(50 × 3 = 150\\) is true; the fault is in the step before it.",
        "misconceptionId": "G4-STEP:d10-B"
      },
      {
        "text": "Step 2, where \\(30 + 20\\) is worked",
        "correct": true,
        "feedback": "Correct. Step 2 adds \\(20\\) before multiplying by \\(3\\), but multiplying comes before adding: \\(30 × 3 = 90\\) and \\(90 + 20 = 110\\), so the answer is \\(110\\) and not \\(150\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Tested that each line is a true sum but not the order in which they are worked; \\((45 − 15) × 3 + 20 = 110\\) needs the multiplying before the adding.",
        "misconceptionId": "G4-OTHER:d10-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d10-A",
        "description": "Chose Step 1, where \\(45 − 15\\) is worked",
        "rootCause": "Brackets Not Worked First (Order of Working) — The bracket is worked first and \\(45 − 15 = 30\\) is right, so this step is not the error.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STEP:d10-B",
        "description": "Chose Step 3, where \\(50 × 3\\) is worked",
        "rootCause": "Error Location Misidentified — Found the answer \\(150\\) too large and blamed the last line, yet \\(50 × 3 = 150\\) is true; the fault is in the step before it.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G4-OTHER:d10-D",
        "description": "Chose No step is wrong",
        "rootCause": "Not Yet Grouped (Grade 4) — Tested that each line is a true sum but not the order in which they are worked; \\((45 − 15) × 3 + 20 = 110\\) needs the multiplying before the adding.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Meera bought \\(3\\) kilograms of tomatoes at ₹ \\(25\\) a kilogram and \\(2\\) kilograms of beans at ₹ \\(32\\) a kilogram. She has ₹ \\(43\\) left. How much money did she start with?",
    "options": [
      {
        "text": "₹ \\(182\\)",
        "correct": true,
        "feedback": "Correct. Working back, the tomatoes cost \\(3 × 25 = 75\\) and the beans \\(2 × 32 = 64\\), so \\(75 + 64 + 43 = 182\\) rupees at the start."
      },
      {
        "text": "₹ \\(118\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(118\\). Left out the beans, \\(3 × 25 = 75\\) and \\(75 + 43 = 118\\), so the cost of the beans was never added back.",
        "misconceptionId": "G4-STOPPED:d11-B"
      },
      {
        "text": "₹ \\(105\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(105\\). Added every number in the story, \\(3 + 25 + 2 + 32 + 43 = 105\\), instead of finding the cost of each vegetable first.",
        "misconceptionId": "G4-STORY:d11-C"
      },
      {
        "text": "₹ \\(139\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(139\\). Added the cost of the vegetables, \\(75 + 64 = 139\\), and did not add the ₹ \\(43\\) that was left.",
        "misconceptionId": "G4-STOPPED:d11-D"
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d11-B",
        "description": "Chose ₹ \\(118\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Left out the beans, \\(3 × 25 = 75\\) and \\(75 + 43 = 118\\), so the cost of the beans was never added back.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-STORY:d11-C",
        "description": "Chose ₹ \\(105\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added every number in the story, \\(3 + 25 + 2 + 32 + 43 = 105\\), instead of finding the cost of each vegetable first.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-STOPPED:d11-D",
        "description": "Chose ₹ \\(139\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the cost of the vegetables, \\(75 + 64 = 139\\), and did not add the ₹ \\(43\\) that was left.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Ravi buys \\(3\\) tickets at ₹ \\(40\\) each and \\(3\\) snacks at ₹ \\(15\\) each for a sports day match. Kabir says \\((40 + 15) × 3\\) and \\(40 + 15 × 3\\) give the same total. Is Kabir right, and why?",
    "options": [
      {
        "text": "Yes, because both add \\(40\\) and \\(15\\) first and then multiply, so both give ₹ \\(165\\).",
        "correct": false,
        "feedback": "Chose Yes with ₹ \\(165\\). Worked \\(40 + 15 × 3\\) from left to right, \\(40 + 15 = 55\\) and \\(55 × 3 = 165\\), though multiplying comes before adding when there are no brackets.",
        "misconceptionId": "G4-BRACKETS:d12-A"
      },
      {
        "text": "No, because \\((40 + 15) × 3 = 165\\) but \\(40 + 15 × 3 = 40 + 45 = 85\\).",
        "correct": true,
        "feedback": "Correct. The bracket makes \\((40 + 15) = 55\\) first and \\(55 × 3 = 165\\), but without brackets \\(15 × 3 = 45\\) comes first and \\(40 + 45 = 85\\)."
      },
      {
        "text": "Yes, because both multiply \\(15\\) by \\(3\\) first and then add \\(40\\), so both give ₹ \\(85\\).",
        "correct": false,
        "feedback": "Chose Yes with ₹ \\(85\\). Ignored the brackets in the first one, \\(15 × 3 = 45\\) and \\(40 + 45 = 85\\), so it looked the same as the second.",
        "misconceptionId": "G4-BRACKETS:d12-C"
      },
      {
        "text": "No, because \\((40 + 15)\\) is only \\(55\\), while \\(40 + 15 × 3 = 40 + 45 = 85\\).",
        "correct": false,
        "feedback": "Chose No with ₹ \\(55\\). Worked the bracket, \\((40 + 15) = 55\\), but never multiplied it by the \\(3\\) tickets and snacks.",
        "misconceptionId": "G4-BRACKETS:d12-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d12-A",
        "description": "Chose Yes, because both add \\(40\\) and \\(15\\) first and then multiply, so both give ₹ \\(165\\).",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked \\(40 + 15 × 3\\) from left to right, \\(40 + 15 = 55\\) and \\(55 × 3 = 165\\), though multiplying comes before adding when there are no brackets.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d12-C",
        "description": "Chose Yes, because both multiply \\(15\\) by \\(3\\) first and then add \\(40\\), so both give ₹ \\(85\\).",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets in the first one, \\(15 × 3 = 45\\) and \\(40 + 45 = 85\\), so it looked the same as the second.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d12-D",
        "description": "Chose No, because \\((40 + 15)\\) is only \\(55\\), while \\(40 + 15 × 3 = 40 + 45 = 85\\).",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\((40 + 15) = 55\\), but never multiplied it by the \\(3\\) tickets and snacks.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Dev's scoreboard shows \\(3 + 8 × 6 − 4\\). He wants it to equal \\(62\\). Which way of putting in one pair of brackets works?",
    "options": [
      {
        "text": "\\(3 + 8 × (6 − 4)\\)",
        "correct": false,
        "feedback": "Chose \\(3 + 8 × (6 − 4)\\). Worked the bracket, \\(6 − 4 = 2\\), then \\(8 × 2 = 16\\) and \\(3 + 16 = 19\\), which is far below \\(62\\).",
        "misconceptionId": "G4-BRACKETS:d13-A"
      },
      {
        "text": "\\(3 + (8 × 6) − 4\\)",
        "correct": false,
        "feedback": "Chose \\(3 + (8 × 6) − 4\\). Put the bracket round the multiplication, which is worked first anyway, so \\(3 + 48 − 4 = 47\\) and nothing changes.",
        "misconceptionId": "G4-BRACKETS:d13-B"
      },
      {
        "text": "\\((3 + 8) × 6 − 4\\)",
        "correct": true,
        "feedback": "Correct. Work the bracket first, \\(3 + 8 = 11\\), then multiply, \\(11 × 6 = 66\\), and take away \\(4\\), \\(66 − 4 = 62\\)."
      },
      {
        "text": "\\((3 + 8) × (6 − 4)\\)",
        "correct": false,
        "feedback": "Chose \\((3 + 8) × (6 − 4)\\). Used two pairs of brackets where the question allows one, and \\(11 × 2 = 22\\) is too small.",
        "misconceptionId": "G4-BRACKETS:d13-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d13-A",
        "description": "Chose \\(3 + 8 × (6 − 4)\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(6 − 4 = 2\\), then \\(8 × 2 = 16\\) and \\(3 + 16 = 19\\), which is far below \\(62\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d13-B",
        "description": "Chose \\(3 + (8 × 6) − 4\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Put the bracket round the multiplication, which is worked first anyway, so \\(3 + 48 − 4 = 47\\) and nothing changes.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d13-D",
        "description": "Chose \\((3 + 8) × (6 − 4)\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Used two pairs of brackets where the question allows one, and \\(11 × 2 = 22\\) is too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Tara and Imran have ₹ \\(20\\) together. When their two amounts are multiplied, the answer is \\(96\\). Tara has more than Imran. How much more does Tara have?",
    "options": [
      {
        "text": "₹ \\(12\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(12\\). Found the pair \\(8\\) and \\(12\\) and gave the larger amount, Tara's, without finding the difference.",
        "misconceptionId": "G4-INCOMPLETE:d14-A"
      },
      {
        "text": "₹ \\(4\\)",
        "correct": true,
        "feedback": "Correct. Try pairs that make \\(20\\): \\(7\\) and \\(13\\) give \\(91\\), \\(8\\) and \\(12\\) give \\(96\\). Tara has \\(12\\) and Imran has \\(8\\), so Tara has \\(12 − 8 = 4\\) rupees more."
      },
      {
        "text": "₹ \\(8\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8\\). Found the pair \\(8\\) and \\(12\\) and gave the smaller amount, Imran's, without finding the difference.",
        "misconceptionId": "G4-INCOMPLETE:d14-C"
      },
      {
        "text": "₹ \\(6\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(6\\). Stopped at \\(7\\) and \\(13\\) because \\(7 × 13 = 91\\) is close to \\(96\\), and gave their difference, \\(13 − 7 = 6\\).",
        "misconceptionId": "G4-STOPPED:d14-D"
      }
    ],
    "backward": "Multiples and factors, from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d14-A",
        "description": "Chose ₹ \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the pair \\(8\\) and \\(12\\) and gave the larger amount, Tara's, without finding the difference.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d14-C",
        "description": "Chose ₹ \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the pair \\(8\\) and \\(12\\) and gave the smaller amount, Imran's, without finding the difference.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d14-D",
        "description": "Chose ₹ \\(6\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped at \\(7\\) and \\(13\\) because \\(7 × 13 = 91\\) is close to \\(96\\), and gave their difference, \\(13 − 7 = 6\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Asha writes \\((60 − 12) ÷ 4 + 7\\). Which story matches her sentence?",
    "options": [
      {
        "text": "She has \\(60\\) oranges and gives away \\(12\\). She shares the rest equally among \\(4\\) baskets, then puts \\(7\\) more oranges in each basket.",
        "correct": true,
        "feedback": "Correct. \\(60 − 12 = 48\\) oranges are shared into \\(4\\) baskets, \\(48 ÷ 4 = 12\\), and \\(12 + 7 = 19\\) oranges in a basket."
      },
      {
        "text": "She has \\(60\\) oranges and gives away \\(12\\). She shares the rest equally among \\(4\\) baskets.",
        "correct": false,
        "feedback": "Chose the story that stops after the sharing. Worked \\((60 − 12) ÷ 4 = 12\\) and left out the \\(7\\) more oranges, so the last step is missing.",
        "misconceptionId": "G4-INCOMPLETE:d15-B"
      },
      {
        "text": "She puts \\(60\\) oranges equally into \\(4\\) baskets, takes \\(12\\) oranges out of one basket and puts \\(7\\) oranges in.",
        "correct": false,
        "feedback": "Chose the story that shares \\(60\\) into \\(4\\) baskets first. Worked \\(60 ÷ 4 = 15\\), then \\(15 − 12 = 3\\) and \\(3 + 7 = 10\\), which is the sentence \\(60 ÷ 4 − 12 + 7\\), not hers.",
        "misconceptionId": "G4-STORY:d15-C"
      },
      {
        "text": "She has \\(60\\) oranges and her aunt gives her \\(12\\) more. She shares all of them equally among \\(4\\) baskets, then puts \\(7\\) more oranges in each basket.",
        "correct": false,
        "feedback": "Chose the story with \\(12\\) oranges given to her. Added the \\(12\\) oranges where they were taken away, \\((60 + 12) ÷ 4 = 18\\) and then \\(18 + 7 = 25\\).",
        "misconceptionId": "G4-STORY:d15-D"
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d15-B",
        "description": "Chose She has \\(60\\) oranges and gives away \\(12\\). She shares the rest equally among \\(4\\) baskets.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked \\((60 − 12) ÷ 4 = 12\\) and left out the \\(7\\) more oranges, so the last step is missing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STORY:d15-C",
        "description": "Chose She puts \\(60\\) oranges equally into \\(4\\) baskets, takes \\(12\\) oranges out of one basket and puts \\(7\\) oranges in.",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Worked \\(60 ÷ 4 = 15\\), then \\(15 − 12 = 3\\) and \\(3 + 7 = 10\\), which is the sentence \\(60 ÷ 4 − 12 + 7\\), not hers.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-STORY:d15-D",
        "description": "Chose She has \\(60\\) oranges and her aunt gives her \\(12\\) more. She shares all of them equally among \\(4\\) baskets, then puts \\(7\\) more oranges in each basket.",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added the \\(12\\) oranges where they were taken away, \\((60 + 12) ÷ 4 = 18\\) and then \\(18 + 7 = 25\\).",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Sneha buys \\(4\\) notebooks at ₹ \\(25\\) each and \\(2\\) pens at ₹ \\(9\\) each. She pays ₹ \\(200\\) and writes ₹ \\(118\\) as her change. What should her change be?",
    "options": [
      {
        "text": "₹ \\(64\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(64\\). Took the pens off twice, \\(200 − 100 = 100\\), \\(100 − 18 = 82\\) and \\(82 − 18 = 64\\), though the pens are paid for once.",
        "misconceptionId": "G4-DOUBLE:d16-A"
      },
      {
        "text": "₹ \\(118\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(118\\). Stopped after adding the cost of the notebooks and the pens, \\(100 + 18 = 118\\), and gave the bill as the change; the last step takes it from ₹ \\(200\\).",
        "misconceptionId": "G4-STOPPED:d16-B"
      },
      {
        "text": "₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(100\\). Took only the notebooks from the ₹ \\(200\\), \\(200 − 100 = 100\\), and left the pens out of the bill.",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "₹ \\(82\\)",
        "correct": true,
        "feedback": "Correct. Notebooks \\(4 × 25 = 100\\), pens \\(2 × 9 = 18\\), bill \\(100 + 18 = 118\\), change \\(200 − 118 = 82\\)."
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d16-A",
        "description": "Chose ₹ \\(64\\)",
        "rootCause": "Number Counted Twice or Left Out — Took the pens off twice, \\(200 − 100 = 100\\), \\(100 − 18 = 82\\) and \\(82 − 18 = 64\\), though the pens are paid for once.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-STOPPED:d16-B",
        "description": "Chose ₹ \\(118\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped after adding the cost of the notebooks and the pens, \\(100 + 18 = 118\\), and gave the bill as the change; the last step takes it from ₹ \\(200\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose ₹ \\(100\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the notebooks from the ₹ \\(200\\), \\(200 − 100 = 100\\), and left the pens out of the bill.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Arjun's train leaves at \\(9{:}40\\) a.m. It halts \\(4\\) times for \\(8\\) minutes each and runs for \\(3\\) hours \\(5\\) minutes. At what time does it arrive?",
    "options": [
      {
        "text": "\\(1{:}17\\) p.m.",
        "correct": true,
        "feedback": "Correct. The halts take \\(4 × 8 = 32\\) minutes and the run is \\(185\\) minutes, so the journey is \\(32 + 185 = 217\\) minutes, which is \\(3\\) hours \\(37\\) minutes, and \\(9{:}40\\) a.m. plus that is \\(1{:}17\\) p.m."
      },
      {
        "text": "\\(12{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(12{:}45\\) p.m. Counted only the run of \\(185\\) minutes, which is \\(3\\) hours \\(5\\) minutes, and left out the four halts.",
        "misconceptionId": "G4-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(12{:}53\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(12{:}53\\) p.m. Counted one halt only, \\(8 + 185 = 193\\) minutes, where the train halts \\(4\\) times.",
        "misconceptionId": "G4-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(3{:}17\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(3{:}17\\) p.m. Took \\(3\\) hours as \\(300\\) minutes, so the journey was \\(300 + 5 + 32 = 337\\) minutes, which is \\(5\\) hours \\(37\\) minutes.",
        "misconceptionId": "G4-TIME:d17-D"
      }
    ],
    "backward": "Time and the calendar, from Chapter 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d17-B",
        "description": "Chose \\(12{:}45\\) p.m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the run of \\(185\\) minutes, which is \\(3\\) hours \\(5\\) minutes, and left out the four halts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-C",
        "description": "Chose \\(12{:}53\\) p.m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted one halt only, \\(8 + 185 = 193\\) minutes, where the train halts \\(4\\) times.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-TIME:d17-D",
        "description": "Chose \\(3{:}17\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(3\\) hours as \\(300\\) minutes, so the journey was \\(300 + 5 + 32 = 337\\) minutes, which is \\(5\\) hours \\(37\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A wedding snack stall lists: dosa ₹ \\(35\\), vada ₹ \\(20\\), tea ₹ \\(10\\). Meera buys a dosa and a vada for each of \\(5\\) cousins. How much does she pay?",
    "options": [
      {
        "text": "₹ \\(135\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(135\\). Ignored the brackets, \\(20 × 5 = 100\\) and \\(35 + 100 = 135\\), so only the vadas were counted for all \\(5\\) cousins.",
        "misconceptionId": "G4-BRACKETS:d18-A"
      },
      {
        "text": "₹ \\(55\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(55\\). Added a dosa and a vada, \\((35 + 20) = 55\\), which pays for one cousin and never multiplied by the \\(5\\).",
        "misconceptionId": "G4-STOPPED:d18-B"
      },
      {
        "text": "₹ \\(325\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(325\\). Added the tea price as well, \\(35 + 20 = 55\\) and \\(55 + 10 = 65\\), then \\(65 × 5 = 325\\), though no tea was bought.",
        "misconceptionId": "G4-OTHER:d18-C"
      },
      {
        "text": "₹ \\(275\\)",
        "correct": true,
        "feedback": "Correct. From the list, one dosa and one vada cost \\((35 + 20) = 55\\) rupees, and \\(5\\) cousins cost \\(55 × 5 = 275\\) rupees."
      }
    ],
    "backward": "Reading a table, from Chapter 11.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d18-A",
        "description": "Chose ₹ \\(135\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(20 × 5 = 100\\) and \\(35 + 100 = 135\\), so only the vadas were counted for all \\(5\\) cousins.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STOPPED:d18-B",
        "description": "Chose ₹ \\(55\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added a dosa and a vada, \\((35 + 20) = 55\\), which pays for one cousin and never multiplied by the \\(5\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d18-C",
        "description": "Chose ₹ \\(325\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the tea price as well, \\(35 + 20 = 55\\) and \\(55 + 10 = 65\\), then \\(65 × 5 = 325\\), though no tea was bought.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Sana's canteen sheet has brackets round \\(12\\), a missing sign and \\(4\\). The bracket is then multiplied by \\(3\\) to give \\(24\\). Which sign is missing?",
    "options": [
      {
        "text": "+, because \\((12 + 4) × 3 = 24\\)",
        "correct": false,
        "feedback": "Chose +. Worked \\((12 + 4) × 3\\) as \\(16 × 3 = 48\\), which is twice \\(24\\), so adding makes the bracket too big.",
        "misconceptionId": "G4-BRACKETS:d19-A"
      },
      {
        "text": "−, because \\((12 − 4) × 3 = 24\\)",
        "correct": true,
        "feedback": "Correct. \\(24 ÷ 3 = 8\\), so the bracket must be worth \\(8\\), and \\(12 − 4 = 8\\); check \\((12 − 4) × 3 = 24\\)."
      },
      {
        "text": "×, because \\((12 × 4) × 3 = 24\\)",
        "correct": false,
        "feedback": "Chose ×. Worked \\((12 × 4) × 3\\) as \\(48 × 3 = 144\\), which is far more than \\(24\\), so multiplying makes the bracket much too big.",
        "misconceptionId": "G4-BRACKETS:d19-C"
      },
      {
        "text": "÷, because \\((12 ÷ 4) × 3 = 24\\)",
        "correct": false,
        "feedback": "Chose ÷. Worked \\((12 ÷ 4) × 3\\) as \\(3 × 3 = 9\\), which is less than \\(24\\), so dividing makes the bracket too small.",
        "misconceptionId": "G4-BRACKETS:d19-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d19-A",
        "description": "Chose +, because \\((12 + 4) × 3 = 24\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked \\((12 + 4) × 3\\) as \\(16 × 3 = 48\\), which is twice \\(24\\), so adding makes the bracket too big.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d19-C",
        "description": "Chose ×, because \\((12 × 4) × 3 = 24\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked \\((12 × 4) × 3\\) as \\(48 × 3 = 144\\), which is far more than \\(24\\), so multiplying makes the bracket much too big.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:d19-D",
        "description": "Chose ÷, because \\((12 ÷ 4) × 3 = 24\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked \\((12 ÷ 4) × 3\\) as \\(3 × 3 = 9\\), which is less than \\(24\\), so dividing makes the bracket too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "A wedding hall has \\(4\\) tables with \\(12\\) chairs each. Then \\(5\\) chairs are taken away from the hall altogether. Dev plans to find the chairs left with \\((12 − 5) × 4\\). Is his plan right, and why?",
    "options": [
      {
        "text": "Yes, the bracket \\((12 − 5)\\) shows the chairs left, which is \\(7\\)",
        "correct": false,
        "feedback": "Chose Yes with \\(7\\) chairs. Worked the bracket, \\(12 − 5 = 7\\), and gave its value as the answer, forgetting the plan also multiplies by \\(4\\) tables.",
        "misconceptionId": "G4-BRACKETS:d20-A"
      },
      {
        "text": "No, the \\(5\\) chairs are added to each table, \\((12 + 5) × 4 = 68\\)",
        "correct": false,
        "feedback": "Chose No with \\(68\\) chairs. Added the \\(5\\) chairs to each table, \\(12 + 5 = 17\\) and \\(17 × 4 = 68\\), where the story takes chairs away.",
        "misconceptionId": "G4-STORY:d20-B"
      },
      {
        "text": "No, the \\(5\\) chairs come off all \\(48\\) chairs, so \\(4 × 12 = 48\\) and \\(48 − 5 = 43\\)",
        "correct": true,
        "feedback": "Correct. The \\(5\\) chairs come off the whole hall, so find the chairs first, \\(4 × 12 = 48\\), and then take away \\(5\\), \\(48 − 5 = 43\\) chairs."
      },
      {
        "text": "Yes, the \\(5\\) chairs leave every table, so \\((12 − 5) × 4 = 28\\)",
        "correct": false,
        "feedback": "Chose Yes with \\(28\\) chairs. Took \\(5\\) chairs from every table, \\((12 − 5) × 4 = 28\\), but only \\(5\\) chairs leave the whole hall.",
        "misconceptionId": "G4-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:d20-A",
        "description": "Chose Yes, the bracket \\((12 − 5)\\) shows the chairs left, which is \\(7\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked the bracket, \\(12 − 5 = 7\\), and gave its value as the answer, forgetting the plan also multiplies by \\(4\\) tables.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-STORY:d20-B",
        "description": "Chose No, the \\(5\\) chairs are added to each table, \\((12 + 5) × 4 = 68\\)",
        "rootCause": "Word Problem Matched to a Number Sentence That Does Not Fit — Added the \\(5\\) chairs to each table, \\(12 + 5 = 17\\) and \\(17 × 4 = 68\\), where the story takes chairs away.",
        "remediation": "Say what each number in the story stands for and what is being found, then write the sentence that does exactly that."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d20-D",
        "description": "Chose Yes, the \\(5\\) chairs leave every table, so \\((12 − 5) × 4 = 28\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took \\(5\\) chairs from every table, \\((12 − 5) × 4 = 28\\), but only \\(5\\) chairs leave the whole hall.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Aarav's wedding feast has \\(9\\) tables with \\(8\\) guests at each table. Tara's feast has \\(5\\) tables with \\(7\\) guests at each table. How many more guests does Aarav's feast have?",
    "options": [
      {
        "text": "\\(32\\) guests",
        "correct": false,
        "feedback": "Chose \\(32\\) guests. Subtracted the tables first, \\(9 − 5 = 4\\), and multiplied by Aarav's \\(8\\) guests, \\(4 × 8 = 32\\), which mixes the two feasts.",
        "misconceptionId": "G4-OTHER:d21-A"
      },
      {
        "text": "\\(37\\) guests",
        "correct": true,
        "feedback": "Correct. Aarav has \\(9 × 8 = 72\\) guests and Tara has \\(5 × 7 = 35\\) guests, so \\(72 − 35 = 37\\) more."
      },
      {
        "text": "\\(72\\) guests",
        "correct": false,
        "feedback": "Chose \\(72\\) guests. Found Aarav's guests, \\(9 × 8 = 72\\), and gave them as the difference without taking away Tara's.",
        "misconceptionId": "G4-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(107\\) guests",
        "correct": false,
        "feedback": "Chose \\(107\\) guests. Added the guests of the two feasts, \\(72 + 35 = 107\\), where the difference is needed.",
        "misconceptionId": "G4-OTHER:d21-D"
      }
    ],
    "backward": "Word problems, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d21-A",
        "description": "Chose \\(32\\) guests",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the tables first, \\(9 − 5 = 4\\), and multiplied by Aarav's \\(8\\) guests, \\(4 × 8 = 32\\), which mixes the two feasts.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d21-C",
        "description": "Chose \\(72\\) guests",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found Aarav's guests, \\(9 × 8 = 72\\), and gave them as the difference without taking away Tara's.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:d21-D",
        "description": "Chose \\(107\\) guests",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the guests of the two feasts, \\(72 + 35 = 107\\), where the difference is needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Aarav adds the school's attendance for three days: \\(48 + 45 + 39 = 132\\). Which check would catch a wrong total of \\(132\\)?",
    "options": [
      {
        "text": "Take \\(39\\), then \\(45\\), then \\(48\\) away from \\(132\\) and see whether nothing is left",
        "correct": true,
        "feedback": "Correct. Taking away undoes the adding: \\(132 − 39 = 93\\), \\(93 − 45 = 48\\) and \\(48 − 48 = 0\\), so nothing is left and the total holds."
      },
      {
        "text": "Add \\(48 + 45 + 39\\) again, in the same order",
        "correct": false,
        "feedback": "Chose adding again. Repeated the same sum in the same order, so a wrong working would be repeated too and nothing is proved.",
        "misconceptionId": "G4-CHECKMETHOD:d22-B"
      },
      {
        "text": "Round to \\(50 + 50 + 40 = 140\\) and see whether that matches \\(132\\)",
        "correct": false,
        "feedback": "Chose rounding. Added the rounded numbers, \\(50 + 50 + 40 = 140\\), but an estimate only shows the size and would not match \\(132\\) even when the total is right.",
        "misconceptionId": "G4-ESTIMATE:d22-C"
      },
      {
        "text": "Take \\(39\\) away from \\(132\\) and see whether \\(48\\) is left",
        "correct": false,
        "feedback": "Chose taking away \\(39\\) only. Took away just the last number, \\(132 − 39 = 93\\), and looked for \\(48\\), but \\(93\\) is what is left when the total is right.",
        "misconceptionId": "G4-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHECKMETHOD:d22-B",
        "description": "Chose Add \\(48 + 45 + 39\\) again, in the same order",
        "rootCause": "Check That Proves Nothing (Same Working Repeated) — Repeated the same sum in the same order, so a wrong working would be repeated too and nothing is proved.",
        "remediation": "Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying."
      },
      {
        "misconceptionId": "G4-ESTIMATE:d22-C",
        "description": "Chose Round to \\(50 + 50 + 40 = 140\\) and see whether that matches \\(132\\)",
        "rootCause": "Estimate and Exact Answer Mixed Up — Added the rounded numbers, \\(50 + 50 + 40 = 140\\), but an estimate only shows the size and would not match \\(132\\) even when the total is right.",
        "remediation": "An estimate rounds every number first and gives the size; an exact answer uses the numbers as given."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d22-D",
        "description": "Chose Take \\(39\\) away from \\(132\\) and see whether \\(48\\) is left",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away just the last number, \\(132 − 39 = 93\\), and looked for \\(48\\), but \\(93\\) is what is left when the total is right.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Tara, a tailor, has \\(60\\) metres of lace. She uses \\(2\\) pieces of \\(6\\) metres on sleeves and \\(2\\) pieces of \\(8\\) metres on a border. How much lace is left?",
    "options": [
      {
        "text": "\\(28\\) metres",
        "correct": false,
        "feedback": "Chose \\(28\\) metres. Added up the lace used, \\(12 + 16 = 28\\), and gave that as the lace left instead of taking it from the \\(60\\) metres.",
        "misconceptionId": "G4-WRONGOP:d23-A"
      },
      {
        "text": "\\(48\\) metres",
        "correct": false,
        "feedback": "Chose \\(48\\) metres. Took away only the \\(6\\)-metre pieces, \\(60 − 12 = 48\\), and did not take away the two \\(8\\)-metre pieces.",
        "misconceptionId": "G4-STOPPED:d23-B"
      },
      {
        "text": "\\(32\\) metres",
        "correct": true,
        "feedback": "Correct. The pieces use \\(2 × 6 = 12\\) and \\(2 × 8 = 16\\) metres, which is \\(28\\) metres, so \\(60 − 28 = 32\\) metres are left."
      },
      {
        "text": "\\(44\\) metres",
        "correct": false,
        "feedback": "Chose \\(44\\) metres. Took \\(16\\) metres off the \\(60\\), \\(60 − 16 = 44\\), so the \\(12\\) metres on the sleeves stayed in the lace left.",
        "misconceptionId": "G4-OTHER:d23-D"
      }
    ],
    "backward": "Length, mass and capacity, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d23-A",
        "description": "Chose \\(28\\) metres",
        "rootCause": "Wrong Operation Substituted — Added up the lace used, \\(12 + 16 = 28\\), and gave that as the lace left instead of taking it from the \\(60\\) metres.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d23-B",
        "description": "Chose \\(48\\) metres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Took away only the \\(6\\)-metre pieces, \\(60 − 12 = 48\\), and did not take away the two \\(8\\)-metre pieces.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-OTHER:d23-D",
        "description": "Chose \\(44\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took \\(16\\) metres off the \\(60\\), \\(60 − 16 = 44\\), so the \\(12\\) metres on the sleeves stayed in the lace left.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Rohan books vans for a wedding. \\(30\\) guests from the bride's side and \\(12\\) from the groom's side travel to the hall. Each van seats \\(6\\) and costs ₹ \\(425\\). Tolls cost ₹ \\(600\\). How much does Rohan pay in all?",
    "options": [
      {
        "text": "₹ \\(2\\),\\(975\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(975\\). Found the cost of the vans, \\(7 × 425 = 2\\),\\(975\\), and stopped there without adding the tolls.",
        "misconceptionId": "G4-STOPPED:d24-A"
      },
      {
        "text": "₹ \\(2\\),\\(725\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2\\),\\(725\\). Counted only the bride's side, \\(30 ÷ 6 = 5\\) vans and \\(5 × 425 = 2\\),\\(125\\), then added the tolls, \\(2\\),\\(125 + 600 = 2\\),\\(725\\).",
        "misconceptionId": "G4-INCOMPLETE:d24-B"
      },
      {
        "text": "₹ \\(14\\),\\(200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(14\\),\\(200\\). Ignored the brackets, \\(12 ÷ 6 = 2\\) and \\(30 + 2 = 32\\) vans, so \\(32 × 425 = 13\\),\\(600\\) and \\(13\\),\\(600 + 600 = 14\\),\\(200\\).",
        "misconceptionId": "G4-BRACKETS:d24-C"
      },
      {
        "text": "₹ \\(3\\),\\(575\\)",
        "correct": true,
        "feedback": "Correct. All guests first: \\((30 + 12) = 42\\), \\(42 ÷ 6 = 7\\) vans, \\(7 × 425 = 2\\),\\(975\\) rupees, and \\(2\\),\\(975 + 600 = 3\\),\\(575\\) rupees."
      }
    ],
    "backward": "Multiplying and dividing, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d24-A",
        "description": "Chose ₹ \\(2\\),\\(975\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the cost of the vans, \\(7 × 425 = 2\\),\\(975\\), and stopped there without adding the tolls.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d24-B",
        "description": "Chose ₹ \\(2\\),\\(725\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the bride's side, \\(30 ÷ 6 = 5\\) vans and \\(5 × 425 = 2\\),\\(125\\), then added the tolls, \\(2\\),\\(125 + 600 = 2\\),\\(725\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-BRACKETS:d24-C",
        "description": "Chose ₹ \\(14\\),\\(200\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(12 ÷ 6 = 2\\) and \\(30 + 2 = 32\\) vans, so \\(32 × 425 = 13\\),\\(600\\) and \\(13\\),\\(600 + 600 = 14\\),\\(200\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "Diya's marks card reads \\(24 + 12 ÷ 3 × 4\\). For a total of \\(25\\), where does the one pair of brackets go?",
    "options": [
      {
        "text": "\\((24 + 12) ÷ (3 × 4)\\)",
        "correct": false,
        "feedback": "Chose \\((24 + 12) ÷ (3 × 4)\\). Worked two brackets, \\(36\\) and \\(12\\), and divided, \\(36 ÷ 12 = 3\\); only one pair is allowed.",
        "misconceptionId": "G4-BRACKETS:r1-A"
      },
      {
        "text": "\\((24 + 12) ÷ 3 × 4\\)",
        "correct": false,
        "feedback": "Chose \\((24 + 12) ÷ 3 × 4\\). Added \\(24 + 12 = 36\\) inside the bracket and then went left to right, \\(36 ÷ 3 = 12\\) and \\(12 × 4 = 48\\), so the total is \\(48\\) and not \\(25\\).",
        "misconceptionId": "G4-BRACKETS:r1-B"
      },
      {
        "text": "\\(24 + (12 ÷ 3) × 4\\)",
        "correct": false,
        "feedback": "Chose \\(24 + (12 ÷ 3) × 4\\). Wrapped \\(12 ÷ 3\\) in the bracket, but dividing already comes before adding, so \\(4 × 4 = 16\\) and \\(24 + 16 = 40\\) as before.",
        "misconceptionId": "G4-BRACKETS:r1-C"
      },
      {
        "text": "\\(24 + 12 ÷ (3 × 4)\\)",
        "correct": true,
        "feedback": "Correct. Work the bracket first, \\(3 × 4 = 12\\), then divide, \\(12 ÷ 12 = 1\\), and add, \\(24 + 1 = 25\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding where one pair of brackets makes a statement true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r1-A",
        "description": "Chose \\((24 + 12) ÷ (3 × 4)\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Worked two brackets, \\(36\\) and \\(12\\), and divided, \\(36 ÷ 12 = 3\\); only one pair is allowed.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r1-B",
        "description": "Chose \\((24 + 12) ÷ 3 × 4\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added \\(24 + 12 = 36\\) inside the bracket and then went left to right, \\(36 ÷ 3 = 12\\) and \\(12 × 4 = 48\\), so the total is \\(48\\) and not \\(25\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r1-C",
        "description": "Chose \\(24 + (12 ÷ 3) × 4\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Wrapped \\(12 ÷ 3\\) in the bracket, but dividing already comes before adding, so \\(4 × 4 = 16\\) and \\(24 + 16 = 40\\) as before.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Meera saved ₹ \\(45\\). Sneha saved ₹ \\(12\\) less than Meera. They put their money together, spend ₹ \\(18\\) on a gift and share the rest equally among \\(3\\) friends. How much does each friend get?",
    "options": [
      {
        "text": "₹ \\(28\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(28\\). Added the \\(12\\) to Meera's savings instead of taking it away, \\(45 + 57 = 102\\), then \\(102 − 18 = 84\\) and \\(84 ÷ 3 = 28\\).",
        "misconceptionId": "G4-OPSWAP:r2-A"
      },
      {
        "text": "₹ \\(20\\)",
        "correct": true,
        "feedback": "Correct. Sneha saved \\(45 − 12 = 33\\), together \\(45 + 33 = 78\\), after the gift \\(78 − 18 = 60\\), and \\(60 ÷ 3 = 20\\) rupees each."
      },
      {
        "text": "₹ \\(26\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(26\\). Forgot the gift, \\(45 + 33 = 78\\), and shared the whole amount, \\(78 ÷ 3 = 26\\).",
        "misconceptionId": "G4-OTHER:r2-C"
      },
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Found the money left after the gift, \\(78 − 18 = 60\\), and forgot to share it among the \\(3\\) friends.",
        "misconceptionId": "G4-STOPPED:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one person's amount from a clue and then sharing what is left.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OPSWAP:r2-A",
        "description": "Chose ₹ \\(28\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(12\\) to Meera's savings instead of taking it away, \\(45 + 57 = 102\\), then \\(102 − 18 = 84\\) and \\(84 ÷ 3 = 28\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r2-C",
        "description": "Chose ₹ \\(26\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Forgot the gift, \\(45 + 33 = 78\\), and shared the whole amount, \\(78 ÷ 3 = 26\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:r2-D",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the money left after the gift, \\(78 − 18 = 60\\), and forgot to share it among the \\(3\\) friends.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "A caterer pays ₹ \\(120\\) for flowers and ₹ \\(40\\) for lights. Four families share this cost equally, and each also pays ₹ \\(15\\) for sweets. Sana writes \\(120 + 40 ÷ 4 + 15\\) for each family's cost. Is she right, and why?",
    "options": [
      {
        "text": "Yes, because the ₹ \\(120\\) and the ₹ \\(15\\) are both added to the share",
        "correct": false,
        "feedback": "Chose Yes, because the ₹ \\(120\\) and the ₹ \\(15\\) are both added to the share. Shared only the lights, \\(40 ÷ 4 = 10\\), then \\(120 + 10 = 130\\) and \\(130 + 15 = 145\\), though the flowers are shared too.",
        "misconceptionId": "G4-INCOMPLETE:r3-A"
      },
      {
        "text": "Yes, because adding is worked before dividing",
        "correct": false,
        "feedback": "Chose Yes, because adding is worked before dividing. Put the order the wrong way round, since dividing is worked before adding, so \\(40 ÷ 4 = 10\\) comes first in her sentence.",
        "misconceptionId": "G4-ROUND:r3-B"
      },
      {
        "text": "No, because \\(120 + 40\\) must be added first, as \\((120 + 40)\\), before the sharing",
        "correct": true,
        "feedback": "Correct. The flowers and lights are added before sharing, so \\((120 + 40) ÷ 4 = 40\\) and \\(40 + 15 = 55\\), while hers gives \\(120 + 40 ÷ 4 + 15 = 145\\)."
      },
      {
        "text": "No, because the ₹ \\(15\\) must be taken away",
        "correct": false,
        "feedback": "Chose No, because the ₹ \\(15\\) must be taken away. Subtracted the sweets from the share, \\((120 + 40) ÷ 4 = 40\\) and \\(40 − 15 = 25\\), but every family pays for the sweets as well.",
        "misconceptionId": "G4-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a child's number sentence where the things taken away need brackets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r3-A",
        "description": "Chose Yes, because the ₹ \\(120\\) and the ₹ \\(15\\) are both added to the share",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Shared only the lights, \\(40 ÷ 4 = 10\\), then \\(120 + 10 = 130\\) and \\(130 + 15 = 145\\), though the flowers are shared too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:r3-B",
        "description": "Chose Yes, because adding is worked before dividing",
        "rootCause": "Rounding or Significant Figures Error — Put the order the wrong way round, since dividing is worked before adding, so \\(40 ÷ 4 = 10\\) comes first in her sentence.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-OTHER:r3-D",
        "description": "Chose No, because the ₹ \\(15\\) must be taken away",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted the sweets from the share, \\((120 + 40) ÷ 4 = 40\\) and \\(40 − 15 = 25\\), but every family pays for the sweets as well.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Anil buys \\(3\\) bus tickets at ₹ \\(48\\) each and \\(2\\) at ₹ \\(44\\) each. Four friends share the cost equally. He writes ₹ \\(232\\) as each friend's share. What should each share be?",
    "options": [
      {
        "text": "₹ \\(58\\)",
        "correct": true,
        "feedback": "Correct. Tickets \\(3 × 48 = 144\\) and \\(2 × 44 = 88\\), total \\(144 + 88 = 232\\), share \\(232 ÷ 4 = 58\\)."
      },
      {
        "text": "₹ \\(116\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(116\\). Divided the total by \\(2\\) instead of by \\(4\\), so \\(232 ÷ 2 = 116\\), which is twice the share.",
        "misconceptionId": "G4-WRONGOP:r4-B"
      },
      {
        "text": "₹ \\(47\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(47\\). Counted only one of the \\(2\\) tickets at ₹ \\(44\\), so \\(144 + 44 = 188\\) and \\(188 ÷ 4 = 47\\).",
        "misconceptionId": "G4-INCOMPLETE:r4-C"
      },
      {
        "text": "₹ \\(232\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(232\\). Added the ticket costs, \\(144 + 88 = 232\\), and stopped without sharing the total among the four friends.",
        "misconceptionId": "G4-STOPPED:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a wrong answer by redoing every step of a bill.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r4-B",
        "description": "Chose ₹ \\(116\\)",
        "rootCause": "Wrong Operation Substituted — Divided the total by \\(2\\) instead of by \\(4\\), so \\(232 ÷ 2 = 116\\), which is twice the share.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r4-C",
        "description": "Chose ₹ \\(47\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only one of the \\(2\\) tickets at ₹ \\(44\\), so \\(144 + 44 = 188\\) and \\(188 ÷ 4 = 47\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:r4-D",
        "description": "Chose ₹ \\(232\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the ticket costs, \\(144 + 88 = 232\\), and stopped without sharing the total among the four friends.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Imran paid his share of a ₹ \\(96\\) auto fare, split equally among \\(4\\) friends. He then bought \\(3\\) mugs at ₹ \\(45\\) each and has ₹ \\(53\\) left. How much did he start with?",
    "options": [
      {
        "text": "₹ \\(212\\)",
        "correct": true,
        "feedback": "Correct. The share is \\(96 ÷ 4 = 24\\) and the mugs cost \\(3 × 45 = 135\\), so working back \\(24 + 135 + 53 = 212\\) rupees at the start."
      },
      {
        "text": "₹ \\(77\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(77\\). Added the share and the money left, \\(24 + 53 = 77\\), and left out the cost of the mugs.",
        "misconceptionId": "G4-INCOMPLETE:r5-B"
      },
      {
        "text": "₹ \\(164\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(164\\). Took the share away from the mugs, \\(135 − 24 = 111\\), instead of adding it, and then \\(111 + 53 = 164\\).",
        "misconceptionId": "G4-OPSWAP:r5-C"
      },
      {
        "text": "₹ \\(284\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(284\\). Used the whole fare instead of his share, \\(96 + 135 = 231\\), and then \\(231 + 53 = 284\\).",
        "misconceptionId": "G4-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the money left to the money at the start.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r5-B",
        "description": "Chose ₹ \\(77\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the share and the money left, \\(24 + 53 = 77\\), and left out the cost of the mugs.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r5-C",
        "description": "Chose ₹ \\(164\\)",
        "rootCause": "Wrong Operation Substituted — Took the share away from the mugs, \\(135 − 24 = 111\\), instead of adding it, and then \\(111 + 53 = 164\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r5-D",
        "description": "Chose ₹ \\(284\\)",
        "rootCause": "Wrong Operation Substituted — Used the whole fare instead of his share, \\(96 + 135 = 231\\), and then \\(231 + 53 = 284\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Two buses leave the market stand, one every \\(10\\) minutes and one every \\(15\\) minutes. Ishaan sees them leave together at \\(7{:}00\\) a.m. How many more times do they leave together in the next \\(100\\) minutes?",
    "options": [
      {
        "text": "\\(16\\) times",
        "correct": false,
        "feedback": "Chose \\(16\\) times. Counted the departures of each bus, \\(10\\) and \\(6\\), and added them, \\(10 + 6 = 16\\), which is not the times they leave together.",
        "misconceptionId": "G4-WRONGOP:r6-A"
      },
      {
        "text": "\\(3\\) times",
        "correct": true,
        "feedback": "Correct. The multiples of \\(10\\) and \\(15\\) first meet at \\(30\\), and the multiples of \\(30\\) up to \\(100\\) are \\(30\\), \\(60\\) and \\(90\\), which is \\(3\\) times."
      },
      {
        "text": "\\(4\\) times",
        "correct": false,
        "feedback": "Chose \\(4\\) times. Listed the multiples of \\(30\\) as \\(30\\), \\(60\\), \\(90\\) and \\(120\\), and counted \\(120\\) although it is past the \\(100\\) minutes.",
        "misconceptionId": "G4-COUNT:r6-C"
      },
      {
        "text": "\\(1\\) time",
        "correct": false,
        "feedback": "Chose \\(1\\) time. Found the first common multiple, \\(30\\), and stopped there without counting \\(60\\) and \\(90\\).",
        "misconceptionId": "G4-STOPPED:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first common multiple of two times and counting its multiples in a period.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r6-A",
        "description": "Chose \\(16\\) times",
        "rootCause": "Wrong Operation Substituted — Counted the departures of each bus, \\(10\\) and \\(6\\), and added them, \\(10 + 6 = 16\\), which is not the times they leave together.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-COUNT:r6-C",
        "description": "Chose \\(4\\) times",
        "rootCause": "Counting Off-By-One — Listed the multiples of \\(30\\) as \\(30\\), \\(60\\), \\(90\\) and \\(120\\), and counted \\(120\\) although it is past the \\(100\\) minutes.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-STOPPED:r6-D",
        "description": "Chose \\(1\\) time",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the first common multiple, \\(30\\), and stopped there without counting \\(60\\) and \\(90\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Brackets and the order of operations",
    "question": "On Imran's team card, \\(9\\) is added to a bracket round \\(12\\), a missing sign and \\(3\\). The total comes to \\(45\\). Which sign is missing?",
    "options": [
      {
        "text": "+, because \\((12 + 3) + 9 = 45\\)",
        "correct": false,
        "feedback": "Chose +. Added \\(12 + 3 = 15\\) for the bracket, so the line came to \\(15 + 9 = 24\\), which is less than \\(45\\), and adding gives a bracket that is too small.",
        "misconceptionId": "G4-BRACKETS:r7-A"
      },
      {
        "text": "−, because \\((12 − 3) + 9 = 45\\)",
        "correct": false,
        "feedback": "Chose −. Took \\(3\\) from \\(12\\), \\(12 − 3 = 9\\), so the line came to \\(9 + 9 = 18\\), far below \\(45\\), and taking away makes the bracket too small.",
        "misconceptionId": "G4-BRACKETS:r7-B"
      },
      {
        "text": "×, because \\((12 × 3) + 9 = 45\\)",
        "correct": true,
        "feedback": "Correct. \\(45 − 9 = 36\\), so the bracket must be worth \\(36\\), and \\(12 × 3 = 36\\); check \\((12 × 3) + 9 = 45\\)."
      },
      {
        "text": "÷, because \\((12 ÷ 3) + 9 = 45\\)",
        "correct": false,
        "feedback": "Chose ÷. Divided \\(12 ÷ 3 = 4\\), so the line came to \\(4 + 9 = 13\\), far below \\(45\\), and dividing shrinks the bracket.",
        "misconceptionId": "G4-BRACKETS:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing sign in a bracket.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BRACKETS:r7-A",
        "description": "Chose +, because \\((12 + 3) + 9 = 45\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Added \\(12 + 3 = 15\\) for the bracket, so the line came to \\(15 + 9 = 24\\), which is less than \\(45\\), and adding gives a bracket that is too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-B",
        "description": "Chose −, because \\((12 − 3) + 9 = 45\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Took \\(3\\) from \\(12\\), \\(12 − 3 = 9\\), so the line came to \\(9 + 9 = 18\\), far below \\(45\\), and taking away makes the bracket too small.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-BRACKETS:r7-D",
        "description": "Chose ÷, because \\((12 ÷ 3) + 9 = 45\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Divided \\(12 ÷ 3 = 4\\), so the line came to \\(4 + 9 = 13\\), far below \\(45\\), and dividing shrinks the bracket.",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Strategies and systems",
    "question": "Ananya packs two library boxes with \\(28\\) books together. Multiplying the two numbers of books gives \\(187\\). The box with more books gives \\(6\\) books to a class. How many books does that box now hold?",
    "options": [
      {
        "text": "\\(17\\) books",
        "correct": false,
        "feedback": "Chose \\(17\\) books. Found the larger box, \\(11 × 17 = 187\\), and forgot to take away the \\(6\\) books it gives.",
        "misconceptionId": "G4-STOPPED:r8-A"
      },
      {
        "text": "\\(23\\) books",
        "correct": false,
        "feedback": "Chose \\(23\\) books. Found the larger box of \\(17\\) books and added the \\(6\\) books instead of taking them away, \\(17 + 6 = 23\\).",
        "misconceptionId": "G4-WRONGOP:r8-B"
      },
      {
        "text": "\\(22\\) books",
        "correct": false,
        "feedback": "Chose \\(22\\) books. Took the \\(6\\) books from the total of \\(28\\), \\(28 − 6 = 22\\), instead of from the box with more books.",
        "misconceptionId": "G4-WRONGOP:r8-C"
      },
      {
        "text": "\\(11\\) books",
        "correct": true,
        "feedback": "Correct. Try pairs that make \\(28\\): \\(10\\) and \\(18\\) give \\(180\\), \\(11\\) and \\(17\\) give \\(187\\). The box with more has \\(17\\), and \\(17 − 6 = 11\\) books."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding two numbers from their sum and product by trial and improvement.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r8-A",
        "description": "Chose \\(17\\) books",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found the larger box, \\(11 × 17 = 187\\), and forgot to take away the \\(6\\) books it gives.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-B",
        "description": "Chose \\(23\\) books",
        "rootCause": "Wrong Operation Substituted — Found the larger box of \\(17\\) books and added the \\(6\\) books instead of taking them away, \\(17 + 6 = 23\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-C",
        "description": "Chose \\(22\\) books",
        "rootCause": "Wrong Operation Substituted — Took the \\(6\\) books from the total of \\(28\\), \\(28 − 6 = 22\\), instead of from the box with more books.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "One-step and two-step word problems",
    "question": "Rohan's cricket club has \\(5\\) junior teams and \\(3\\) senior teams of \\(11\\) players each. Imran's club has \\(69\\) players. How many more players does Rohan's club have?",
    "options": [
      {
        "text": "\\(19\\) players",
        "correct": true,
        "feedback": "Correct. All the teams first, \\((5 + 3) = 8\\) teams, and \\(8 × 11 = 88\\) players, so \\(88 − 69 = 19\\) more."
      },
      {
        "text": "\\(88\\) players",
        "correct": false,
        "feedback": "Chose \\(88\\) players. Found Rohan's players, \\(8 × 11 = 88\\), and stopped before comparing with Imran's \\(69\\).",
        "misconceptionId": "G4-STOPPED:r9-B"
      },
      {
        "text": "\\(31\\) players",
        "correct": false,
        "feedback": "Chose \\(31\\) players. Ignored the brackets and multiplied first, \\(3 × 11 = 33\\), so \\(5 + 33 = 38\\), and then took \\(69 − 38 = 31\\).",
        "misconceptionId": "G4-BRACKETS:r9-C"
      },
      {
        "text": "\\(18\\) players",
        "correct": false,
        "feedback": "Chose \\(18\\) players. Rounded \\(69\\) up to \\(70\\) and took \\(88 − 70 = 18\\), giving the estimate as the exact difference.",
        "misconceptionId": "G4-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more by working out two totals and subtracting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r9-B",
        "description": "Chose \\(88\\) players",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Found Rohan's players, \\(8 × 11 = 88\\), and stopped before comparing with Imran's \\(69\\).",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-BRACKETS:r9-C",
        "description": "Chose \\(31\\) players",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets and multiplied first, \\(3 × 11 = 33\\), so \\(5 + 33 = 38\\), and then took \\(69 − 38 = 31\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
      },
      {
        "misconceptionId": "G4-ROUND:r9-D",
        "description": "Chose \\(18\\) players",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(69\\) up to \\(70\\) and took \\(88 − 70 = 18\\), giving the estimate as the exact difference.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Checking",
    "question": "Arjun puts ₹ \\(35\\) in his savings box each week for \\(6\\) weeks and works \\(6 × 35 = 210\\). Which check would catch a wrong answer of ₹ \\(210\\)?",
    "options": [
      {
        "text": "Work out \\(6 × 35\\) again, the same way",
        "correct": false,
        "feedback": "Chose working it again. Repeated the same multiplication the same way, so the same error would appear again and nothing is proved.",
        "misconceptionId": "G4-CHECKMETHOD:r10-A"
      },
      {
        "text": "Divide \\(210\\) by \\(35\\) and see whether \\(5\\) comes out",
        "correct": false,
        "feedback": "Chose dividing by \\(35\\). Divided by \\(35\\) but looked for \\(5\\) weeks, whereas \\(210 ÷ 35 = 6\\), so this check would fail even a right answer.",
        "misconceptionId": "G4-OTHER:r10-B"
      },
      {
        "text": "Divide \\(210\\) by \\(6\\) and see whether \\(35\\) comes out",
        "correct": true,
        "feedback": "Correct. Multiplying is undone by dividing, and \\(210 ÷ 6 = 35\\) gives back the weekly saving, so the answer holds."
      },
      {
        "text": "Multiply \\(210\\) by \\(6\\) and see whether \\(35\\) comes out",
        "correct": false,
        "feedback": "Chose multiplying again. Multiplied \\(210\\) by \\(6\\) instead of dividing, so \\(210 × 6 = 1\\),\\(260\\), which is never \\(35\\), right answer or not.",
        "misconceptionId": "G4-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the check that can catch a wrong total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHECKMETHOD:r10-A",
        "description": "Chose Work out \\(6 × 35\\) again, the same way",
        "rootCause": "Check That Proves Nothing (Same Working Repeated) — Repeated the same multiplication the same way, so the same error would appear again and nothing is proved.",
        "remediation": "Check with a different calculation, usually the inverse: check a subtraction by adding, a division by multiplying."
      },
      {
        "misconceptionId": "G4-OTHER:r10-B",
        "description": "Chose Divide \\(210\\) by \\(35\\) and see whether \\(5\\) comes out",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided by \\(35\\) but looked for \\(5\\) weeks, whereas \\(210 ÷ 35 = 6\\), so this check would fail even a right answer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:r10-D",
        "description": "Chose Multiply \\(210\\) by \\(6\\) and see whether \\(35\\) comes out",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(210\\) by \\(6\\) instead of dividing, so \\(210 × 6 = 1\\),\\(260\\), which is never \\(35\\), right answer or not.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Multi-step problems with money and measures",
    "question": "Ananya leaves home at \\(4{:}25\\) p.m. She walks for \\(15\\) minutes, waits \\(12\\) minutes for each of \\(2\\) buses and rides for \\(1\\) hour \\(10\\) minutes in all. At what time does she arrive?",
    "options": [
      {
        "text": "\\(5{:}34\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}34\\) p.m. Read the \\(109\\) minutes as \\(1\\) hour \\(9\\) minutes, writing the minutes beside the hour, and so added only \\(69\\) minutes.",
        "misconceptionId": "G4-INCOMPLETE:r11-A"
      },
      {
        "text": "\\(6{:}14\\) p.m.",
        "correct": true,
        "feedback": "Correct. The waits take \\(2 × 12 = 24\\) minutes and the ride is \\(70\\) minutes, so the journey is \\(15 + 24 + 70 = 109\\) minutes, which is \\(1\\) hour \\(49\\) minutes, and \\(4{:}25\\) p.m. plus that is \\(6{:}14\\) p.m."
      },
      {
        "text": "\\(6{:}54\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}54\\) p.m. Took \\(1\\) hour \\(10\\) minutes as \\(110\\) minutes, so the journey was \\(15 + 24 + 110 = 149\\) minutes.",
        "misconceptionId": "G4-TIME:r11-C"
      },
      {
        "text": "\\(6{:}02\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}02\\) p.m. Counted one wait of \\(12\\) minutes only, so the journey was \\(15 + 12 + 70 = 97\\) minutes, where she waits for \\(2\\) buses.",
        "misconceptionId": "G4-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding halts and journey time in minutes to a starting clock time.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r11-A",
        "description": "Chose \\(5{:}34\\) p.m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the \\(109\\) minutes as \\(1\\) hour \\(9\\) minutes, writing the minutes beside the hour, and so added only \\(69\\) minutes.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-TIME:r11-C",
        "description": "Chose \\(6{:}54\\) p.m.",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Took \\(1\\) hour \\(10\\) minutes as \\(110\\) minutes, so the journey was \\(15 + 24 + 110 = 149\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r11-D",
        "description": "Chose \\(6{:}02\\) p.m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted one wait of \\(12\\) minutes only, so the journey was \\(15 + 12 + 70 = 97\\) minutes, where she waits for \\(2\\) buses.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Dev takes \\(32\\) workers and \\(8\\) supervisors to a building site in lorries. Each lorry seats \\(8\\) and costs ₹ \\(550\\). A ₹ \\(300\\) discount is taken off the total. How much does Dev pay?",
    "options": [
      {
        "text": "₹ \\(1\\),\\(250\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1\\),\\(250\\). Took the discount off the price of one lorry, \\((550 − 300) = 250\\), and then multiplied by the \\(5\\) lorries, \\(250 × 5 = 1\\),\\(250\\).",
        "misconceptionId": "G4-OTHER:r12-A"
      },
      {
        "text": "₹ \\(3\\),\\(050\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3\\),\\(050\\). Found the lorries' cost, \\(5 × 550 = 2\\),\\(750\\), and added the discount instead of taking it off, \\(2\\),\\(750 + 300 = 3\\),\\(050\\).",
        "misconceptionId": "G4-WRONGOP:r12-B"
      },
      {
        "text": "₹ \\(17\\),\\(850\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(17\\),\\(850\\). Ignored the brackets, \\(8 ÷ 8 = 1\\) and \\(32 + 1 = 33\\) lorries, so \\(33 × 550 = 18\\),\\(150\\) and \\(18\\),\\(150 − 300 = 17\\),\\(850\\).",
        "misconceptionId": "G4-BRACKETS:r12-C"
      },
      {
        "text": "₹ \\(2\\),\\(450\\)",
        "correct": true,
        "feedback": "Correct. All people first: \\((32 + 8) = 40\\), \\(40 ÷ 8 = 5\\) lorries, \\(5 × 550 = 2\\),\\(750\\) rupees, and \\(2\\),\\(750 − 300 = 2\\),\\(450\\) rupees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two groups first, then finding the vehicles and the cost.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r12-A",
        "description": "Chose ₹ \\(1\\),\\(250\\)",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the discount off the price of one lorry, \\((550 − 300) = 250\\), and then multiplied by the \\(5\\) lorries, \\(250 × 5 = 1\\),\\(250\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGOP:r12-B",
        "description": "Chose ₹ \\(3\\),\\(050\\)",
        "rootCause": "Wrong Operation Substituted — Found the lorries' cost, \\(5 × 550 = 2\\),\\(750\\), and added the discount instead of taking it off, \\(2\\),\\(750 + 300 = 3\\),\\(050\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-BRACKETS:r12-C",
        "description": "Chose ₹ \\(17\\),\\(850\\)",
        "rootCause": "Brackets Not Worked First (Order of Working) — Ignored the brackets, \\(8 ÷ 8 = 1\\) and \\(32 + 1 = 33\\) lorries, so \\(33 × 550 = 18\\),\\(150\\) and \\(18\\),\\(150 − 300 = 17\\),\\(850\\).",
        "remediation": "Work out brackets first, then multiply and divide, then add and subtract from left to right."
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
  title: "Order of Operations and Problem Solving — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Brackets and the order of operations, one-step and two-step word problems, multi-step problems with money and measures, strategies and systems, and checking answers — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from an answer, using ideas from earlier chapters in one problem, finding the step where a solution goes wrong, and testing whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. Brackets are written round a calculation, like (3 + 4) × 2, and you work the bracket first. Every number is a whole number, money is in whole rupees, and every question is described in words: there are no pictures.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
